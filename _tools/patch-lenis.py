#!/usr/bin/env python3
"""Wire Lenis in as the single owner of smooth scrolling.

The shipped page smooths scroll itself, inside its render loop:

    this.scroll += (scrollY - this.scroll) * (calm ? 1 : 1 - exp(-7*dt))
    if (abs(scrollY - this.scroll) < 0.3) this.scroll = scrollY

and jumps with `scrollTo({behavior:"instant"})` when moving between chapters.

Running Lenis on top of that would smooth twice: Lenis lerps the real scroll
position while the renderer lerps again toward it, which reads as mush and
adds a second frame of lag to every camera pose.

So this script makes exactly two changes to module 636682, both marked:

  1. read the scroll position from Lenis's smoothed value instead of the raw
     window scroll, and stop re-smoothing it here (Lenis already did);
  2. chapter jumps go through Lenis so they animate instead of snapping.

Nothing else in the module changes. The original factory is kept alongside as
636682.original.js so the difference is auditable.
"""
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
MODS = ROOT / "_tools" / "_all-modules.json"
OUT = ROOT / "runner" / "esm" / "vendor" / "lenis-shim.js"

factories = {int(k): v for k, v in json.loads(MODS.read_text(encoding="utf-8")).items()}
src = factories[636682]

# --- patch 1: the smoothed scroll value -------------------------------------
OLD_SMOOTH = "this.scroll+=(scrollY-this.scroll)*(t.calm?1:1-Math.exp(-(7*t.dt))),.3>Math.abs(scrollY-this.scroll)&&(this.scroll=scrollY)"
NEW_SMOOTH = (
    "this.scroll=(globalThis.__lenis?globalThis.__lenis.scroll:scrollY)"
    "/* LENIS: position already smoothed by Lenis */"
)

# --- patch 2: chapter jumps animate via Lenis -------------------------------
OLD_JUMP = (
    'i&&(scrollTo({top:i.top+t*("ending"===e?i.height-innerHeight:i.height),'
    'behavior:"instant"}),this.scroll=scrollY,this.first=!0,this.frame.speed=0,'
    'void 0!==a&&(this.hold.time=a))'
)
NEW_JUMP = (
    'i&&((globalThis.__lenis?globalThis.__lenis.scrollTo('
    'i.top+t*("ending"===e?i.height-innerHeight:i.height),{immediate:!1})'
    ':scrollTo({top:i.top+t*("ending"===e?i.height-innerHeight:i.height),behavior:"instant"})),'
    'this.scroll=globalThis.__lenis?globalThis.__lenis.scroll:scrollY,'
    'this.first=!0,this.frame.speed=0,void 0!==a&&(this.hold.time=a))'
)

patched = src
for old, new, label in ((OLD_SMOOTH, NEW_SMOOTH, "scroll smoothing"),
                        (OLD_JUMP, NEW_JUMP, "chapter jumps")):
    if old not in patched:
        raise SystemExit(f"patch target not found: {label}")
    patched = patched.replace(old, new, 1)
    print(f"patched: {label}")

# keep the original for audit
orig_path = ROOT / "_tools" / "modules-patched" / "636682.original.js"
orig_path.parent.mkdir(parents=True, exist_ok=True)
if not orig_path.exists():
    orig_path.write_text(src, encoding="utf-8")
    print(f"kept original at {orig_path.relative_to(ROOT)}")

factories[636682] = patched
MODS.write_text(json.dumps({str(k): v for k, v in factories.items()}), encoding="utf-8")
print("module map updated: 636682 now carries the Lenis patches")
