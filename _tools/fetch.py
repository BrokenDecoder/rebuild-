#!/usr/bin/env python3
"""Resumable, hash-verifying downloader for the nousai.site/team/voidy front-end.

Writes every file to a temp name, checks magic bytes / content-type / length,
then renames. Re-running skips files whose hash already matches.
"""
import hashlib
import json
import os
import sys
import time
import urllib.error
import urllib.request
from datetime import datetime, timezone
from pathlib import Path

BASE = "https://nousai.site"
ROOT = Path(__file__).resolve().parent.parent
UA = ("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
      "(KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36")

# url path -> local path under ROOT
FILES = []
for c in """0bqaeok8cmffb 0cz1d0mv5g_q7 0f5_9kes3osf8 0gdm15nz48elq 0n76-cxl-oo9p
0yrdleb5_-rb9 17fms_jsrb1ne 1qhg6h9y9z7pf 25rpo4smdaw7l 2892tcr__wmyj
2_1mc84f1ajcg 32xt5rln63u0f 37iqnemg7s-h5 3_jbz8l9yn99y 3m2e-q72nfv-s
3wfyej2-qmr9z 421c_el12128q turbopack-077hmtqrhcoji""".split():
    FILES.append((f"/_next/static/chunks/{c}.js", f"_next/static/chunks/{c}.js"))

for c in ["0zjbg4lhc22s8", "1_pmcyslnejg-", "1pb8j7m_v2ak-"]:
    FILES.append((f"/_next/static/chunks/{c}.css", f"_next/static/chunks/{c}.css"))

for m in """07935285219a259d-s.1qq4vpdcun5oj 07a39a8a4660cc7c-s.p.0r6juujl39pe6
2a04751c893bf294-s.1rgnod-3esatf 2bb852295097cd96-s.2dbetqa9o8jxf
4f6667dd39116621-s.3p2_lha1f2xer 605ce01b664af129-s.p.0wgildi0cnwt9
6e342921ee4dcd9d-s.2tuy5pz7dlieh 77814b00d5ca94a4-s.21jp631_3pja2
8bcddb47c8219945-s.1spbknb88wd48 9eb5a876700c0028-s.1uyisp29ctx0d
GeistSerifVF-s.p.1d65i84q932xo b0c6b664fd57c2c6-s.31988l_ccedte
c0680f1bdb3a2e90-s.p.1gsd1jahc5dg_ f58031ded4338640-s.390ncx5urfkfu""".split():
    FILES.append((f"/_next/static/media/{m}.woff2", f"_next/static/media/{m}.woff2"))

for a in ["/voidy/nous-promo.mp4", "/voidy/nous-promo.jpg",
          "/voidy/worlds/temple.webp", "/voidy/sky/stars.bin",
          "/landing/hero-acropolis.webp", "/landing/paper.webp",
          "/favicon.ico", "/icon.png", "/apple-icon.png"]:
    FILES.append((a, a.lstrip("/")))

# pages are handled separately (already saved raw)
MANIFEST = ROOT / "_tools" / "manifest.json"
STATE = ROOT / "_tools" / "state.json"
DEBUG = ROOT / "_tools" / "download-debug.log"

MAGIC = {
    ".woff2": b"wOF2",
    ".bin": None,
    ".webp": b"RIFF",
    ".jpg": b"\xff\xd8\xff",
    ".png": b"\x89PNG",
    ".mp4": None,
    ".ico": None,
}


def log(msg):
    line = f"[{datetime.now(timezone.utc).isoformat(timespec='seconds')}] {msg}"
    print(line, flush=True)
    with DEBUG.open("a", encoding="utf-8") as f:
        f.write(line + "\n")


def sha256(b):
    return hashlib.sha256(b).hexdigest()


def load_json(p, default):
    try:
        return json.loads(p.read_text(encoding="utf-8"))
    except Exception:
        return default


def save_json(p, obj):
    p.parent.mkdir(parents=True, exist_ok=True)
    tmp = p.with_suffix(p.suffix + ".tmp")
    tmp.write_text(json.dumps(obj, indent=2), encoding="utf-8")
    tmp.replace(p)


def fetch(url, retries=3):
    """Return (status, headers, body). Retries network errors only."""
    waits = [1, 4, 10]
    last = None
    for attempt in range(retries + 1):
        req = urllib.request.Request(url, headers={
            "User-Agent": UA,
            "Accept": "*/*",
            "Accept-Language": "en-GB,en;q=0.9",
            "Referer": BASE + "/team/voidy",
        })
        try:
            with urllib.request.urlopen(req, timeout=60) as r:
                return r.status, dict(r.headers), r.read()
        except urllib.error.HTTPError as e:
            if e.code in (401, 403, 404, 410):
                return e.code, dict(e.headers or {}), b""
            last = e
        except Exception as e:
            last = e
        if attempt < retries:
            time.sleep(waits[min(attempt, len(waits) - 1)])
    raise RuntimeError(f"fetch failed after {retries + 1} tries: {last}")


def check(path, ctype, body):
    """Return (ok, reason)."""
    ext = Path(path).suffix.lower()
    if not body:
        return False, "empty"
    head = body[:512].lstrip().lower()
    if ext in (".js", ".css") and (head.startswith(b"<!doctype") or head.startswith(b"<html")):
        return False, "spa-fallback"
    want = MAGIC.get(ext, "skip")
    if want not in (None, "skip"):
        if not body.startswith(want):
            return False, f"bad-magic:{body[:8]!r}"
    if ext == ".bin" and len(body) != 149856:
        # stars.bin has a known size; a different size means the format changed
        return False, f"unexpected-size:{len(body)}"
    if ext in (".js", ".css") and ctype and "html" in ctype:
        return False, f"html-content-type:{ctype}"
    return True, None


def main():
    manifest = load_json(MANIFEST, {})
    state = load_json(STATE, {"phase": 2, "done": [], "finished": False})
    ok = fail = skip = 0
    download = [x for x in FILES]
    if len(sys.argv) > 1:
        only = set(sys.argv[1].split(","))
        download = [x for x in FILES if Path(x[1]).name in only]

    log(f"plan: {len(download)} files")
    for url_path, local in download:
        dest = ROOT / local
        url = BASE + url_path
        prev = manifest.get(url_path)
        if prev and dest.exists() and sha256(dest.read_bytes()) == prev["sha256"]:
            log(f"SKIP  {local}  (hash match)")
            skip += 1
            continue
        try:
            status, headers, body = fetch(url)
        except RuntimeError as e:
            log(f"FAIL  {local}  {e}")
            manifest[url_path] = {"url": url, "local": local, "status": "network-error",
                                  "reason": str(e)}
            fail += 1
            save_json(MANIFEST, manifest)
            continue
        if status in (401, 403):
            log(f"LOCK  {local}  {status}")
            manifest[url_path] = {"url": url, "local": local, "status": "locked", "code": status}
            save_json(MANIFEST, manifest)
            fail += 1
            continue
        if status != 200:
            log(f"MISS  {local}  {status}")
            manifest[url_path] = {"url": url, "local": local, "status": "missing", "code": status}
            save_json(MANIFEST, manifest)
            fail += 1
            continue
        ctype = headers.get("Content-Type", "")
        good, reason = check(local, ctype, body)
        if not good:
            log(f"BAD   {local}  {reason}")
            manifest[url_path] = {"url": url, "local": local, "status": "rejected",
                                  "reason": reason, "bytes": len(body)}
            save_json(MANIFEST, manifest)
            fail += 1
            continue
        dest.parent.mkdir(parents=True, exist_ok=True)
        tmp = dest.with_suffix(dest.suffix + ".part")
        tmp.write_bytes(body)
        tmp.replace(dest)
        digest = sha256(body)
        manifest[url_path] = {
            "url": url, "local": local, "status": "saved", "bytes": len(body),
            "sha256": digest, "contentType": ctype,
            "fetched": datetime.now(timezone.utc).isoformat(timespec="seconds"),
            "declaredLength": headers.get("Content-Length"),
        }
        log(f"OK    {local}  {len(body)}B  {digest[:16]}")
        ok += 1
        save_json(MANIFEST, manifest)
        time.sleep(0.15)

    state.setdefault("done", [])
    state["done"] = sorted(set(state["done"]) | {x[1] for x in download})
    save_json(STATE, state)
    save_json(MANIFEST, manifest)
    log(f"SUMMARY saved={ok} skipped={skip} failed={fail} total={len(download)}")
    return 0 if fail == 0 else 1


if __name__ == "__main__":
    sys.exit(main())
