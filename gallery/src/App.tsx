import { useEffect, useMemo, useState } from 'react';
import manifest from './manifest.json';
import type { Manifest, FileRec } from './types';
import { RUNNER_ORIGIN, PAGE_PATH, fmtBytes } from './types';

const M = manifest as Manifest;

type Route = { name: string; params: Record<string, string> };

function parseHash(): Route {
  const raw = (location.hash || '#/').replace(/^#\/?/, '');
  const [pathPart, queryPart = ''] = raw.split('?');
  const parts = pathPart.split('/').filter(Boolean);
  const params: Record<string, string> = {};
  for (const kv of queryPart.split('&')) {
    const [k, v] = kv.split('=');
    if (k) params[decodeURIComponent(k)] = decodeURIComponent(v ?? '');
  }
  if (parts.length === 0) return { name: 'home', params };
  if (parts[0] === 'files') return { name: 'files', params };
  if (parts[0] === 'about') return { name: 'about', params };
  if (parts[0] === 'code' && parts[1]) return { name: 'code', params: { ...params, id: parts[1] } };
  return { name: '404', params };
}

function useRoute(): Route {
  const [route, setRoute] = useState<Route>(parseHash);
  useEffect(() => {
    const onHash = () => setRoute(parseHash());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);
  return route;
}

function Nav() {
  const route = useRoute();
  return (
    <header className="site-head">
      <div className="wrap site-head-inner">
        <div className="brand">
          <span className="brand-mark">voidy</span>
          <span className="brand-sub">offline archive</span>
        </div>
        <nav className="nav" aria-label="Main">
          <a href="#/" aria-current={route.name === 'home' ? 'page' : undefined}>Overview</a>
          <a href="#/files" aria-current={route.name === 'files' ? 'page' : undefined}>Files</a>
          <a href="#/about" aria-current={route.name === 'about' ? 'page' : undefined}>About</a>
        </nav>
      </div>
    </header>
  );
}

function Home() {
  const [size, setSize] = useState<'desktop' | 'tablet' | 'phone'>('desktop');
  const dims = { desktop: [1440, 900], tablet: [834, 1112], phone: [390, 844] } as const;
  const [w, h] = dims[size];
  const js = M.files.filter(f => f.kind === 'js');
  const css = M.files.filter(f => f.kind === 'css');
  const fonts = M.files.filter(f => f.kind === 'font');
  const media = M.files.filter(f => f.kind === 'media');

  return (
    <>
      <section className="hero">
        <div className="wrap">
          <h1>void — rebuilt from what the browser received.</h1>
          <p>
            The shipped turbopack factories, re-emitted as plain ES modules and mounted
            with React. No Next.js, no bundler, no network. Everything runs from this folder.
          </p>
          <div className="hero-meta">
            <div className="stat"><span className="stat-v">{M.fileCount}</span><span className="stat-k">files saved</span></div>
            <div className="stat"><span className="stat-v">{fmtBytes(M.totalBytes)}</span><span className="stat-k">on disk</span></div>
            <div className="stat"><span className="stat-v">{M.hashCheck.match}/{M.hashCheck.checked}</span><span className="stat-k">hash match</span></div>
            <div className="stat"><span className="stat-v">221</span><span className="stat-k">modules</span></div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>Live preview</h2>
            <span className="hint">served by runner on :5175</span>
          </div>
          <div className="controls" style={{ marginBottom: 14 }}>
            {(['desktop', 'tablet', 'phone'] as const).map(s => (
              <button key={s} className="btn" aria-pressed={size === s} onClick={() => setSize(s)}>
                {s} · {dims[s][0]}×{dims[s][1]}
              </button>
            ))}
            <a className="btn" href={`${RUNNER_ORIGIN}${PAGE_PATH}`} target="_blank" rel="noreferrer">
              open in new tab
            </a>
          </div>
          <div className="frame">
            <div className="frame-bar">
              <div className="dots"><span className="dot" /><span className="dot" /><span className="dot" /></div>
              <span className="frame-url">http://127.0.0.1:5175/</span>
            </div>
            <iframe
              title="voidy rebuilt page"
              src="http://127.0.0.1:5175/"
              style={{ width: w, height: h, maxWidth: '100%', margin: '0 auto' }}
              sandbox="allow-scripts allow-same-origin allow-forms"
            />
          </div>
          <p className="note" style={{ marginTop: 16 }}>
            The iframe is the reconstructed page running on its own port (5175) so it
            cannot reach into this gallery's origin. It needs the runner server up.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head"><h2>What was captured</h2></div>
          <div className="cards">
            <div className="card"><span className="n">{js.length}</span><h3>JS modules</h3><p>Every turbopack factory from the shipped chunks, re-emitted as plain ESM.</p></div>
            <div className="card"><span className="n">{css.length}</span><h3>Stylesheets</h3><p>Hashed class names intact, font urls rewritten to local files.</p></div>
            <div className="card"><span className="n">{fonts.length}</span><h3>Font files</h3><p>Geist, Geist Mono, Outfit, GeistSerif — all subsets, lazy by unicode-range.</p></div>
            <div className="card"><span className="n">{media.length}</span><h3>Media &amp; data</h3><p>Star catalogue, textures, promo video and poster, favicons.</p></div>
          </div>
        </div>
      </section>
    </>
  );
}

function Files() {
  const [q, setQ] = useState('');
  const [kind, setKind] = useState<'all' | FileRec['kind']>('all');
  const [sort, setSort] = useState<'path' | 'size'>('path');

  const filtered = useMemo(() => {
    let rows = M.files.filter(f => {
      if (kind !== 'all' && f.kind !== kind) return false;
      if (q && !f.path.toLowerCase().includes(q.toLowerCase())) return false;
      return true;
    });
    rows = [...rows].sort((a, b) =>
      sort === 'size' ? b.bytes - a.bytes : a.path.localeCompare(b.path)
    );
    return rows;
  }, [q, kind, sort]);

  return (
    <section className="section">
      <div className="wrap">
        <div className="section-head">
          <h2>Files</h2>
          <span className="hint">{filtered.length} of {M.files.length}</span>
        </div>
        <div className="controls" style={{ marginBottom: 16 }}>
          <input
            className="btn"
            style={{ minWidth: 240, color: 'var(--text)' }}
            placeholder="Filter path…"
            value={q}
            onChange={e => setQ(e.target.value)}
            aria-label="Filter files by path"
          />
          {(['all', 'js', 'css', 'font', 'media'] as const).map(k => (
            <button key={k} className="btn" aria-pressed={kind === k} onClick={() => setKind(k)}>{k}</button>
          ))}
          <button className="btn" onClick={() => setSort(sort === 'path' ? 'size' : 'path')}>
            sort: {sort}
          </button>
          <button className="btn" onClick={() => { setQ(''); setKind('all'); setSort('path'); }}>reset</button>
        </div>
        {filtered.length === 0 ? (
          <div className="empty">
            <h2>Nothing matches</h2>
            <p>No saved file matches “{q}”.</p>
            <button className="btn" onClick={() => { setQ(''); setKind('all'); }}>Clear filters</button>
          </div>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr><th>Path</th><th>Kind</th><th>Bytes</th><th>SHA-256</th></tr>
              </thead>
              <tbody>
                {filtered.map(f => (
                  <tr key={f.path}>
                    <td className="mono">{f.path}</td>
                    <td><span className="kind">{f.kind}</span></td>
                    <td className="mono">{fmtBytes(f.bytes)}</td>
                    <td className="mono">{f.sha256.slice(0, 16)}…</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="section">
      <div className="wrap">
        <div className="section-head"><h2>About this archive</h2></div>
        <dl className="kv">
          <dt>Source</dt><dd><a href="https://nousai.site/team/voidy" target="_blank" rel="noreferrer">nousai.site/team/voidy</a> — void's page on Nous</dd>
          <dt>Captured</dt><dd>{M.captured}</dd>
          <dt>Method</dt><dd>Public assets only. No login, no paywall, no probing. Every saved file re-fetched and hash-checked: {M.hashCheck.match}/{M.hashCheck.checked} match.</dd>
          <dt>Rebuild</dt><dd>221 turbopack module factories extracted from the shipped chunks, re-emitted as browser ES modules, and booted with a small runtime that mimics turbopack's module context (lazy instantiation, cycles, CJS interop).</dd>
          <dt>Lenis</dt><dd>Vendored lenis 1.3.11, wired as the single smoothing owner. Two marked patches to module 636682 stop it re-smoothing the scroll it is given.</dd>
          <dt>Fonts</dt><dd>All 14 woff2 subsets served locally; @font-face rules point at ./assets/. Same families the live page uses (Geist, Geist Mono, Outfit, GeistSerif).</dd>
          <dt>Rights</dt><dd>The code belongs to its author (void / Nous). This is a private study archive. Using it in shipped or client work needs a licence from the owner.</dd>
        </dl>
        <p className="note" style={{ marginTop: 24 }}>
          robots.txt sets no crawl rules; the only licence statement on the page covers
          the HYG star catalogue (CC BY-SA 4.0), which is credited on the page itself.
        </p>
      </div>
    </section>
  );
}

function NotFound() {
  return (
    <section className="section">
      <div className="wrap">
        <div className="empty">
          <h2>404</h2>
          <p>That route isn't part of this archive.</p>
          <a className="btn" href="#/">Back to overview</a>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  const route = useRoute();
  return (
    <>
      <Nav />
      <main>
        {route.name === 'home' && <Home />}
        {route.name === 'files' && <Files />}
        {route.name === 'about' && <About />}
        {route.name === '404' && <NotFound />}
      </main>
      <footer>
        <div className="wrap">
          Local study archive of void's Nous team page · captured {M.captured} · code belongs to its author
        </div>
      </footer>
    </>
  );
}
