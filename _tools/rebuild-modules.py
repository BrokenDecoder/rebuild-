#!/usr/bin/env python3
"""Turn the captured turbopack module factories into plain ESM files.

Each factory has the shape  (ctx) => { ... ctx.i(id) ... ctx.s([...exports]) }
We wrap every one in a real module that imports its dependencies by id and
re-exports exactly what the factory declared via ctx.s(...).

The result runs in a browser with no bundler and no Next.js: plain <script type=module>.
"""
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "_tools" / "_all-modules.json"
OUT = ROOT / "rebuilt" / "modules"
OUT.mkdir(parents=True, exist_ok=True)

factories = {int(k): v for k, v in json.loads(SRC.read_text(encoding="utf-8")).items()}

# Sanity: find the quoted export payload at the end of each factory: ctx.s([...], id)
EXPORT_RE = re.compile(r"\.s\(\[(.*?)\],\s*(\d+)\s*\)\s*$", re.S)
DEP_RE = re.compile(r"\.i\((\d+)\)")


def strip_arrow_head(src: str) -> tuple[str, str]:
    """Split 'e=>{' / '(e,t,n)=>' off the front, returning (params, body)."""
    m = re.match(r"\s*(\([^)]*\)|[A-Za-z_$][\w$]*)\s*=>\s*", src)
    if m:
        params = m.group(1).strip()
        return params, src[m.end():]
    m = re.match(r"\s*function\s*\w*\s*(\([^)]*\))\s*", src)
    if m:
        return m.group(1).strip(), src[m.end():]
    return "", src


def parse_exports(payload: str) -> list[tuple[str, str]]:
    """payload looks like:  "start",0,function(...){...}   or   "a",0,x,"b",0,y"""
    out = []
    i = 0
    n = len(payload)
    while i < n:
        while i < n and payload[i] in " ,\n":
            i += 1
        m = re.match(r'"([^"\\]+)"', payload[i:])
        if not m:
            break
        name = m.group(1)
        i += m.end()
        while i < n and payload[i] in " ,":
            i += 1
        if i < n and payload[i].isdigit():
            tag = payload[i]
            while i < n and payload[i] in "0123456789":
                i += 1
            while i < n and payload[i] in ", ":
                i += 1
            # now a value expression: function(...) or identifier
            start = i
            depth = 0
            in_str = None
            while i < n:
                ch = payload[i]
                if in_str:
                    if ch == "\\":
                        i += 2
                        continue
                    if ch == in_str:
                        in_str = None
                    i += 1
                    continue
                if ch in "\"'`":
                    in_str = ch
                    i += 1
                    continue
                if ch in "([{":
                    depth += 1
                elif ch in ")]}":
                    depth -= 1
                    if depth < 0:
                        break
                elif ch == "," and depth == 0:
                    break
                i += 1
            out.append((name, payload[start:i].strip()))
    return out


written = 0
skipped = 0
manifest = []

for mod_id, src in sorted(factories.items()):
    params, body = strip_arrow_head(src)
    if not body:
        skipped += 1
        continue
    m = EXPORT_RE.search(body)
    exports = parse_exports(m.group(1)) if m else []
    deps = sorted({int(d) for d in DEP_RE.findall(body)})

    lines = ["// module %d — extracted from the shipped turbopack factory" % mod_id]
    for d in deps:
        lines.append(f'import * as __m{d} from "./{d}.js";')

    lines.append("")
    lines.append("const __registry = {")
    for d in deps:
        lines.append(f"  {d}: __m{d},")
    lines.append("};")
    lines.append("")
    lines.append("const ctx = {")
    lines.append("  i: (id) => { const m = __registry[id]; if (!m) throw new Error('missing module ' + id); return m; },")
    lines.append("  r: (id) => __registry[id],")
    lines.append("  n: (id) => __registry[id],")
    lines.append("};")
    lines.append("")
    lines.append("const __out = {};")
    lines.append("ctx.s = (payload) => {")
    lines.append("  for (let i = 0; i < payload.length; i += 3) {")
    lines.append("    const [name, tag, value] = [payload[i], payload[i + 1], payload[i + 2]];")
    lines.append("    if (typeof name === 'string') __out[name] = value;")
    lines.append("  }")
    lines.append("  return __out;")
    lines.append("};")
    lines.append("ctx.e = ctx.s;")
    lines.append("")
    lines.append("(function () {")
    lines.append(body)
    lines.append("})();")
    lines.append("")

    for name, value in exports:
        if name == "default":
            lines.append("export default __out['default'];")
        else:
            lines.append(f"export const {name} = __out[{name!r}];".replace('"', "'"))

    (OUT / f"{mod_id}.js").write_text("\n".join(lines) + "\n", encoding="utf-8")
    manifest.append({"id": mod_id, "deps": deps, "exports": [n for n, _ in exports],
                     "bytes": len(src)})
    written += 1

(ROOT / "rebuilt" / "module-graph.json").write_text(
    json.dumps(manifest, indent=2), encoding="utf-8")
print(f"wrote {written} modules, skipped {skipped}")
apps = [m for m in manifest if 636682 in m["deps"] or m["id"] == 636682]
print("page module:", [m["id"] for m in manifest if m["id"] == 636682])
for m in manifest:
    if m["id"] == 636682:
        print("  deps:", m["deps"], "exports:", m["exports"])
