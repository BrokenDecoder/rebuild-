#!/usr/bin/env python3
"""Extract module factories using a proper JS tokeniser.

Braces inside regex literals and template strings were ending factories
early. This scan tracks string, template, regex and comment state so the
brace depth is always real.
"""
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CHUNKS = ROOT / "_next" / "static" / "chunks"
OUT = ROOT / "_tools" / "_all-modules.json"

REGEX_PREFIX = set("(,=:[!&|?{};+-*%~^<>")
KEYWORDS_BEFORE_REGEX = ("return", "typeof", "case", "in", "of", "new", "delete", "void", "instanceof")


def tokenize(src):
    """Yield (kind, start, end) spans, where kind is 'code' | 'str' | 'tmpl' | 'regex' | 'comment'."""
    i, n = 0, len(src)
    while i < n:
        ch = src[i]
        if ch in "\"'" :
            j = i + 1
            while j < n:
                if src[j] == "\\":
                    j += 2
                    continue
                if src[j] == ch:
                    j += 1
                    break
                j += 1
            yield ("str", i, j)
            i = j
            continue
        if ch == "`":
            j = i + 1
            while j < n:
                if src[j] == "\\":
                    j += 2
                    continue
                if src[j] == "`":
                    j += 1
                    break
                j += 1
            yield ("tmpl", i, j)
            i = j
            continue
        if ch == "/" and i + 1 < n:
            if src[i + 1] == "/":
                j = src.find("\n", i)
                j = n if j == -1 else j
                yield ("comment", i, j)
                i = j
                continue
            if src[i + 1] == "*":
                j = src.find("*/", i + 2)
                j = n if j == -1 else j + 2
                yield ("comment", i, j)
                i = j
                continue
        yield ("code", i, i + 1)
        i += 1


def last_significant(src, upto):
    """The last non-space code char before `upto`, for regex detection."""
    j = upto - 1
    while j >= 0 and src[j].isspace():
        j -= 1
    return src[j] if j >= 0 else ""


def extract(src):
    """Return [(id, factory_start, factory_end)] for every module in a chunk."""
    mods = []
    for m in re.finditer(
        r"[,{]\s*([1-9]\d{0,6})\s*,\s*(?=(?:\([^)]*\)|[A-Za-z_$][\w$]*)\s*=>|function)", src
    ):
        mid = int(m.group(1))
        start = m.end()
        end = None
        depth = 0
        i = start
        n = len(src)
        state = "code"
        while i < n:
            ch = src[i]
            if state == "code":
                if ch in "\"'":
                    state = "str"
                    quote = ch
                    i += 1
                    continue
                if ch == "`":
                    state = "tmpl"
                    i += 1
                    continue
                if ch == "/" and i + 1 < n:
                    if src[i + 1] == "/":
                        j = src.find("\n", i)
                        i = n if j == -1 else j + 1
                        continue
                    if src[i + 1] == "*":
                        j = src.find("*/", i + 2)
                        i = n if j == -1 else j + 2
                        continue
                    # regex literal if an expression can start here
                    prev = last_significant(src, i)
                    before = src[max(0, i - 12):i]
                    kw = any(before.rstrip().endswith(k) for k in KEYWORDS_BEFORE_REGEX)
                    if prev in REGEX_PREFIX or prev == "" or kw:
                        state = "regex"
                        i += 1
                        continue
                if ch == "{":
                    depth += 1
                elif ch == "}":
                    depth -= 1
                    if depth == 0:
                        end = i + 1
                        break
                i += 1
                continue
            if state == "str":
                if ch == "\\":
                    i += 2
                    continue
                if ch == quote:
                    state = "code"
                i += 1
                continue
            if state == "tmpl":
                if ch == "\\":
                    i += 2
                    continue
                if ch == "`":
                    state = "code"
                i += 1
                continue
            if state == "regex":
                if ch == "\\":
                    i += 2
                    continue
                if ch == "[":
                    # character class: a / inside is literal
                    j = i + 1
                    while j < n and src[j] != "]":
                        if src[j] == "\\":
                            j += 2
                            continue
                        j += 1
                    i = j + 1
                    continue
                if ch == "/":
                    state = "code"
                i += 1
                continue
        if end is None:
            continue
        body = src[start:end]
        mods.append((mid, start, end))
    return mods


def main():
    all_mods = {}
    for chunk in sorted(CHUNKS.glob("*.js")):
        src = chunk.read_text(encoding="utf-8", errors="replace")
        found = extract(src)
        if found:
            print(f"{chunk.name:<28} {len(found):>3} modules")
        for mid, s, e in found:
            all_mods.setdefault(mid, src[s:e])

    previous = json.loads(OUT.read_text(encoding="utf-8")) if OUT.exists() else {}
    for keep in ("636682", "39687"):
        if keep in previous and len(previous[keep]) > len(all_mods.get(int(keep), "")):
            all_mods[int(keep)] = previous[keep]

    OUT.write_text(json.dumps(all_mods), encoding="utf-8")
    print(f"\nTOTAL {len(all_mods)} modules")
    for t in (408560, 636682, 39687, 190072, 350740, 620896):
        print(f"  {t}: {len(all_mods.get(t, ''))} bytes")
    unbalanced = [i for i, b in all_mods.items() if b.count("{") != b.count("}")]
    print("unbalanced:", unbalanced[:10])


if __name__ == "__main__":
    main()
