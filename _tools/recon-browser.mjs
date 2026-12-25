import { chromium } from 'playwright';
import fs from 'node:fs';

const TARGET = process.argv[2] || 'https://nousai.site/team/voidy';
const OUT = process.argv[3] || '_netlog-voidy.json';

const EXE = process.env.BROWSER_EXE || null;
const browser = await chromium.launch({
  headless: true,
  executablePath: EXE || undefined,
  channel: EXE ? undefined : 'msedge',
  args: ['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'],
});
const ctx = await browser.newContext({
  viewport: { width: 1440, height: 900 },
  userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
  deviceScaleFactor: 1,
});
const page = await ctx.newPage();

const reqs = [];
const consoleMsgs = [];
page.on('response', async (r) => {
  const req = r.request();
  let len = null;
  try { len = (await r.body()).length; } catch {}
  reqs.push({
    url: r.url(),
    status: r.status(),
    type: req.resourceType(),
    method: req.method(),
    contentType: r.headers()['content-type'] || null,
    bytes: len,
  });
});
page.on('console', m => consoleMsgs.push({ type: m.type(), text: m.text().slice(0, 300) }));
page.on('pageerror', e => consoleMsgs.push({ type: 'pageerror', text: String(e).slice(0, 300) }));

await page.goto(TARGET, { waitUntil: 'networkidle', timeout: 90000 }).catch(e => console.log('nav warn:', e.message));
// let it breathe: scroll a bit to trigger lazy work
await page.evaluate(() => window.scrollTo(0, 300));
await page.waitForTimeout(3500);
await page.evaluate(() => window.scrollTo(0, 0));
await page.waitForTimeout(1500);

const info = await page.evaluate(() => ({
  title: document.title,
  htmlBytes: document.documentElement.outerHTML.length,
  scripts: [...document.querySelectorAll('script[src]')].map(s => s.src),
  links: [...document.querySelectorAll('link[href]')].map(l => ({ rel: l.rel, href: l.href, as: l.as })),
  canvases: document.querySelectorAll('canvas').length,
  videos: [...document.querySelectorAll('video')].map(v => ({ src: v.currentSrc || v.src, poster: v.poster })),
  bodyClasses: document.body.className,
  hasWebGL: (() => { try { return !!document.createElement('canvas').getContext('webgl2'); } catch { return false; } })(),
}));

await page.screenshot({ path: '_shot-live-1440.png', fullPage: false });
await page.screenshot({ path: '_shot-live-full.png', fullPage: true });

fs.writeFileSync(OUT, JSON.stringify(reqs, null, 2));
fs.writeFileSync('_console-live.json', JSON.stringify(consoleMsgs, null, 2));
fs.writeFileSync('_pageinfo.json', JSON.stringify(info, null, 2));

console.log('requests:', reqs.length);
const byType = {};
for (const r of reqs) byType[r.type] = (byType[r.type] || 0) + 1;
console.log('by type:', JSON.stringify(byType));
console.log('non-200:', JSON.stringify(reqs.filter(r => r.status !== 200 && r.status !== 304).map(r => [r.status, r.url]), null, 1));
console.log('console errors:', consoleMsgs.filter(m => m.type === 'error' || m.type === 'pageerror').length);
await browser.close();
