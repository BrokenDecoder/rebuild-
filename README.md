# voidy — offline front-end archive

A rebuilt copy of `https://nousai.site/team/voidy` (void's page on Nous).
Captured 2026-12-25. Public assets only: no login, no paywall, no probing.

## Deploy on Vercel

The repo is ready to import as-is. The site lives at the repo root (`index.html`,
`boot.js`, `esm/`, `styles.css`, `assets/`, `voidy/`, `landing/`, `video/`), there is
no build step, and `.vercelignore` keeps the archive folders out of the upload.

Or from the CLI:

```bash
npx vercel --prod
```

## Run locally

```bash
# rebuilt page (plain ESM, no bundler)   -> http://127.0.0.1:5175/
python _tools/serve-runner.py 5175

# original mirror (byte-exact files)     -> http://127.0.0.1:5174/team/voidy
python _tools/serve.py 5174
```

Open:

- http://127.0.0.1:5175/ — the rebuilt page, offline
- http://127.0.0.1:5175/video.html — full scroll recording (1:01, 1440×900, 25 fps)
- http://127.0.0.1:5174/team/voidy — the original HTML/CSS/chunks mirror

## What's here

```
index.html boot.js  the rebuilt page — the deployable site, served from the repo root
esm/              221 modules + the small turbopack-compatible runtime + vendored lenis
assets/ voidy/     fonts, icons, star data, textures, promo video
landing/  video/   landing textures + the scroll recording
mirror/            byte-exact mirror of the original front-end
_next/  voidy/     original downloaded assets (also used by the mirror)
pretty/            beautified copies of the 18 shipped chunks
site-extract/raw/  original HTML, terms, privacy
_tools/            downloader, hash check, extractor, emitter, servers, screenshots
gallery/           Vite + React index (optional, needs npm install)
```

## How the rebuild works

The shipped Next.js/Turbopack bundle contains 221 module factories. `_tools/reextract.py`
pulls each factory out of the chunks with a JS-aware scanner, and `_tools/emit-esm.py`
emits one plain ES module per factory.

`esm/__ctx.js` reimplements turbopack's module context. Modules only register a
factory; nothing runs until something requires it. That lazy instantiation is what makes
the cycles in the bundle (react, router internals) behave the way they do on the live site.

`boot.js` mounts the page's own `Voyage` component with the bundle's React 19 build.

## Fonts

14 woff2 subsets, all served locally, `@font-face` rules rewritten to `./assets/`.
Families: Geist, Geist Mono, Outfit, GeistSerif. Subsets load lazily by `unicode-range`,
same as the live page.

## Lenis

Vendored `lenis@1.3.11` (`esm/vendor/lenis.js`), started in `boot.js`.
The shipped page smooths scroll itself inside its render loop, so two marked patches in
module 636682 make it read Lenis's smoothed position and send chapter jumps through Lenis.
The unpatched factory is kept at `_tools/modules-patched/636682.original.js`.

## Verification

- 44/44 saved files re-fetched and SHA-256 matched (`_tools/hash-check.json`)
- 221/221 modules parse (`_tools/syntax-check.mjs`)
- page boots with 9 chapters, 1 canvas, 0 console errors
- bottom of page and section heights match the live site
- recorded scroll video: 61.36 s, 1440×900

## Rights

The code belongs to its author (void / Nous). This is a private study archive; using it
in shipped or client work needs a licence from the owner. The only licence statement on
the page covers the HYG star catalogue (CC BY-SA 4.0), credited on the page itself.
