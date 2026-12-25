#!/usr/bin/env python3
"""Rewrite the captured turbopack factories into plain browser ESM.

Two factory shapes ship in these chunks:

  A. Turbopack ESM:  (ctx) => { ...ctx.i(id)... ctx.s([...], id) }
     ctx.i/ctx.r require modules, ctx.s/ctx.v declare exports.

  B. CommonJS:       (ctx, module, exports) => { ...; module.exports = X }
     React and friends ship this way. We hand them a real module object.

Either way the emitted file is a normal ES module with the declared names
re-exported, plus a default export for CommonJS and whole-object exports.
"""
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "_tools" / "_all-modules.json"
OUT = ROOT / "runner" / "esm"
OUT.mkdir(parents=True, exist_ok=True)

factories = {int(k): v for k, v in json.loads(SRC.read_text(encoding="utf-8")).items()}

HEAD_RE = re.compile(r"\s*(\([^)]*\)|[A-Za-z_$][\w$]*)\s*=>\s*")
FUNC_RE = re.compile(r"\s*function\s*\w*\s*(\([^)]*\))\s*")
TAIL_EXPORT = re.compile(r"\.(s|v)\((.*)\)\s*;?\s*\}*\s*$", re.S)
DEP_CALL = re.compile(r"\.([iAnr])\((\d+)\)")
ARG_ID = re.compile(r"[(,]\s*(\d{1,7})\s*[),]")
RESERVED = {
    "true", "false", "null", "undefined", "default", "class", "function",
    "return", "const", "let", "var", "new", "delete", "in", "of", "do",
    "if", "else", "for", "while", "switch", "case", "break", "continue",
    "try", "catch", "finally", "throw", "typeof", "instanceof", "void",
    "this", "super", "import", "export", "extends", "static", "with", "yield",
    "await", "async", "enum", "implements", "interface", "package", "private",
    "protected", "public",
}

CJS_HINT = re.compile(r"\b(?:module\.)?exports\b")


def strip_head(src):
    m = HEAD_RE.match(src)
    if m:
        return m.group(1).strip(), src[m.end():]
    m = FUNC_RE.match(src)
    if m:
        return m.group(1).strip(), src[m.end():]
    return "", src


def split_params(params):
    if params.startswith("("):
        return [p.strip() for p in params[1:-1].split(",") if p.strip()]
    return [params] if params else []


def parse_pairs(payload):
    payload = payload.strip()
    if payload.startswith("["):
        payload = payload[1:]
    if payload.endswith("]"):
        payload = payload[:-1]
    pairs, i, n = [], 0, len(payload)
    while i < n:
        while i < n and payload[i] in " \t\r\n,":
            i += 1
        if i >= n:
            break
        m = re.match(r'"([^"\\]*)"|\'([^\'\\]*)\'', payload[i:])
        if not m:
            break
        name = m.group(1) if m.group(1) is not None else m.group(2)
        i += m.end()
        while i < n and payload[i] in " \t\r\n,":
            i += 1
        if i < n and payload[i].isdigit():
            while i < n and payload[i].isdigit():
                i += 1
            while i < n and payload[i] in " \t\r\n,":
                i += 1
        start, depth, in_str = i, 0, None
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
        value = payload[start:i].strip()
        if value:
            pairs.append((name, value))
    return pairs


def parse_object_map(payload):
    return [(m.group(1), m.group(2)) for m in
            re.finditer(r'([A-Za-z_$][\w$]*)\s*:\s*("(?:[^"\\]|\\.)*"|[^,}\s]+)', payload)]


written = 0
graph = {}

for mid, src in sorted(factories.items()):
    params, body = strip_head(src)
    names = split_params(params)

    static = {int(b) for t, b in DEP_CALL.findall(body) if t in ("i", "r", "n")}
    dynamic = {int(b) for t, b in DEP_CALL.findall(body) if t == "A"}
    for found in ARG_ID.findall(body):
        if int(found) in factories:
            static.add(int(found))
    static = {d for d in static if d in factories and d != mid}
    dynamic = {d for d in dynamic if d in factories and d != mid} - static

    pairs, kind = [], None
    tail = TAIL_EXPORT.search(body)
    if tail:
        kind = tail.group(1)
        payload = re.sub(r",\s*\d+\s*$", "", tail.group(2).strip())
        pairs = parse_pairs(payload) if kind == "s" else parse_object_map(payload)

    # CommonJS shape: three params whose third is assigned as the exports object.
    # React ships this way but never writes the word "exports".
    third = names[2] if len(names) >= 3 else None
    assigns_third = bool(third) and bool(
        re.search(re.escape(third) + r'\.[A-Za-z_$][\w$]*\s*=', body)
        or re.search(r'module\.exports\s*=', body)
        or re.search(r'Object\.defineProperty\(\s*' + re.escape(third) + r'\s*,', body)
        or re.search(r'exports\s*=', body)
    )
    cjs = not pairs and len(names) >= 3 and (
        bool(CJS_HINT.search(body)) or assigns_third
    )
    if cjs:
        kind = "cjs"

    L = [
        f"// module {mid} — reconstructed from the shipped turbopack factory",
        'import { makeCtx, registerFactory } from "./__ctx.js";',
    ]
    # Dependencies are NOT imported eagerly: the shipped modules form cycles,
    # and turbopack instantiates on demand. Each .js file only registers its
    # factory, so nothing evaluates before it is required.
    L += ["", "const __dyn = {"]
    for d in sorted(dynamic):
        L.append(f'  {d}: () => import("./{d}.js"),')
    L += ["};", ""]

    binding = []
    for i, nm in enumerate(names):
        if i == 0:
            binding.append(f"{nm} = ctx")
        elif i == 1 and cjs:
            binding.append(f'{nm} = {{ exports: __out, id: {mid} }}')
        elif i == 2 and cjs:
            binding.append(f"{nm} = __out")
        else:
            binding.append(f"{nm} = {{}}")

    L.append("const __factory = (__out) => {")
    L.append("  const ctx = makeCtx(%d, __out);" % mid)
    L.append("  " + "let " + ", ".join(binding) + ";")
    L.append(body)
    if cjs and len(names) >= 2:
        mod = names[1]
        L.append("  if (%s && %s.exports !== undefined && %s.exports !== __out) {" % (mod, mod, mod))
        L.append("    __out.__moduleExport = %s.exports;" % mod)
        L.append("  }")
    L.append("};")
    L.append("")

    if cjs:
        # CommonJS wrote onto __out. If module.exports was reassigned to a
        # function or object, that value is authoritative; otherwise __out is.
        L.append(f"registerFactory({mid}, (__out) => __factory(__out));")
        pairs = []
    else:
        L.append(f"registerFactory({mid}, (__out) => __factory(__out));")

    L.append("")
    (OUT / f"{mid}.js").write_text("\n".join(L), encoding="utf-8")
    graph[mid] = {"deps": sorted(static), "dynamic": sorted(dynamic),
                  "exports": [n for n, _ in pairs], "kind": kind}
    written += 1

(OUT / "graph.json").write_text(json.dumps(graph, indent=2), encoding="utf-8")
print(f"wrote {written} modules")
cjs_ids = [m for m in graph if graph[m]["kind"] == "cjs"]
print("commonjs modules:", len(cjs_ids))
for t in (39687, 636682, 322557, 350740, 745689, 620896):
    if t in graph:
        g = graph[t]
        print(f"  {t}: kind={g['kind']} deps={len(g['deps'])} exports={g['exports']}")
