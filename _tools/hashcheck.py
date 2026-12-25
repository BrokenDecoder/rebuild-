#!/usr/bin/env python3
"""Re-fetch every saved URL and compare SHA-256 against the manifest."""
import hashlib
import json
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path

BASE = "https://nousai.site"
ROOT = Path(__file__).resolve().parent.parent
UA = ("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
      "(KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36")
manifest = json.loads((ROOT / "_tools" / "manifest.json").read_text(encoding="utf-8"))


def get(url):
    req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "*/*",
                                               "Referer": BASE + "/team/voidy"})
    with urllib.request.urlopen(req, timeout=90) as r:
        return r.read()


rows = []
match = checked = 0
for path, rec in sorted(manifest.items()):
    if rec.get("status") != "saved":
        continue
    checked += 1
    try:
        body = get(BASE + path)
        h = hashlib.sha256(body).hexdigest()
        ok = h == rec["sha256"]
        match += 1 if ok else 0
        rows.append({"url": path, "match": ok, "local": rec["sha256"], "remote": h,
                     "bytes": len(body)})
        print(("MATCH " if ok else "DIFF  ") + path)
    except urllib.error.HTTPError as e:
        rows.append({"url": path, "match": False, "error": f"HTTP {e.code}"})
        print(f"ERR   {path} HTTP {e.code}")
    except Exception as e:
        rows.append({"url": path, "match": False, "error": str(e)})
        print(f"ERR   {path} {e}")
    time.sleep(0.2)

out = ROOT / "_tools" / "hash-check.json"
out.write_text(json.dumps({"match": match, "checked": checked, "rows": rows}, indent=2),
               encoding="utf-8")
print(f"\nHASH RESULT: {match} / {checked}")
sys.exit(0 if match == checked else 1)
