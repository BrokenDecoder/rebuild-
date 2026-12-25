import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';

const MIRROR = process.env.MIRROR_URL || 'http://127.0.0.1:5174/team/voidy';
const EXE = process.env.BROWSER_EXE;
const LABEL = process.env.LABEL || 'offline';
const WAIT = Number(process.env.WAIT || 6000);

const browser = await chromium.launch({
  headless: true, executablePath: EXE || undefined,
  args: ['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader',
         '--ignore-gpu-blocklist','--disable-features=IsolateOrigins,site-per-process'],
});
const ctx = await browser.newContext({
  viewport: { width: 1440, height: 900 },
  userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
});
await ctx.route('**/*', route => {
  const u = route.request().url();
  const local = u.startsWith('http://127.0.0.1:5174') || u.startsWith('data:') || u.startsWith('blob:');
  if (!local) {
    fs.appendFileSync('_blocked.log', u + '\n');
    return route.abort();
  }
  return route.continue();
});
await ctx.addInitScript(() => {
  // kill service workers so nothing slips past the route blocker
  if (navigator.serviceWorker) navigator.serviceWorker.register = () => Promise.reject(new Error('sw blocked'));
});

const page = await ctx.newPage();
const reqs = [];
const logs = [];
page.on('response', async r => {
  let n = null; try { n = (await r.body()).length; } catch {}
  reqs.push({ url: r.url(), status: r.status(), type: r.request().resourceType(), bytes: n });
});
page.on('console', m => logs.push({ type: m.type(), text: m.text().slice(0, 400) }));
page.on('pageerror', e => logs.push({ type: 'pageerror', text: String(e).slice(0, 400) }));
page.on('requestfailed', r => logs.push({ type: 'requestfailed', text: `${r.url()} :: ${r.failure()?.errorText}` }));

fs.writeFileSync('_blocked.log', '');
await page.goto(MIRROR, { waitUntil: 'load', timeout: 90000 });
await page.waitForTimeout(WAIT);

const state = await page.evaluate(() => {
  const canvas = document.querySelector('canvas');
  let px = null;
  if (canvas) {
    try {
      const c = document.createElement('canvas');
      c.width = 8; c.height = 8;
      const g = c.getContext('2d');
      g.drawImage(canvas, 0, 0, 8, 8);
      const d = g.getImageData(0, 0, 8, 8).data;
      const set = new Set();
      for (let i = 0; i < d.length; i += 4) set.add(`${d[i]},${d[i+1]},${d[i+2]}`);
      px = { uniqueColours: set.size, sample: [...set].slice(0, 5) };
    } catch (e) { px = { error: String(e) }; }
  }
  const root = document.querySelector('#root') || document.body;
  return {
    title: document.title,
    textLen: (document.body.innerText || '').length,
    textHead: (document.body.innerText || '').slice(0, 300),
    roots: { tag: root.tagName, children: root.children.length,
             w: root.getBoundingClientRect().width, h: root.getBoundingClientRect().height },
    canvases: document.querySelectorAll('canvas').length,
    canvasBox: canvas ? { w: canvas.width, h: canvas.height,
                          cw: canvas.clientWidth, ch: canvas.clientHeight } : null,
    canvasPixels: px,
    headline: (document.querySelector('h1, h2') || {}).innerText || null,
    scrollHeight: document.body.scrollHeight,
  };
});

await page.screenshot({ path: `_shot-${LABEL}-top.png` });
await page.screenshot({ path: `_shot-${LABEL}-full.png`, fullPage: true });
await page.evaluate(() => window.scrollTo(0, 1200));
await page.waitForTimeout(2500);
await page.screenshot({ path: `_shot-${LABEL}-mid.png` });

const blocked = fs.readFileSync('_blocked.log', 'utf8').split('\n').filter(Boolean);
const out = { label: LABEL, url: MIRROR, state, reqs, logs, blocked: [...new Set(blocked)] };
fs.writeFileSync(`_verify-${LABEL}.json`, JSON.stringify(out, null, 2));

console.log(JSON.stringify({ label: LABEL, state, blockedCount: [...new Set(blocked)].length,
  errors: logs.filter(l => l.type === 'error' || l.type === 'pageerror' || l.type === 'requestfailed'),
  reqCount: reqs.length }, null, 2));
await browser.close();
