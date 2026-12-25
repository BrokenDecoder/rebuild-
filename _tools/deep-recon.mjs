import { chromium } from 'playwright';
import fs from 'node:fs';

const TARGET = 'https://nousai.site/team/voidy';
const EXE = process.env.BROWSER_EXE;
const browser = await chromium.launch({
  headless: true, executablePath: EXE || undefined,
  args: ['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'],
});
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 },
  userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36' });
await ctx.addInitScript(() => { window.__reqs = []; });
const page = await ctx.newPage();
const seen = new Map();
page.on('response', async r => {
  if (seen.has(r.url())) return;
  let n=null; try { n=(await r.body()).length; } catch {}
  seen.set(r.url(), { url: r.url(), status: r.status(), type: r.request().resourceType(), bytes: n,
    ct: r.headers()['content-type'] || null });
});
await page.goto(TARGET, { waitUntil: 'load', timeout: 90000 });
await page.waitForTimeout(3000);

// slow scroll to bottom
const h = await page.evaluate(() => document.body.scrollHeight);
for (let y = 0; y < h; y += 400) {
  await page.evaluate(v => window.scrollTo(0, v), y);
  await page.waitForTimeout(120);
}
await page.waitForTimeout(2500);
// try interactions that may load more
const btns = await page.$$('button, [role=button]');
await page.evaluate(() => window.scrollTo(0,0));
await page.waitForTimeout(800);

// gather text of buttons to know what's there
const labels = await page.evaluate(() => [...document.querySelectorAll('button')].map(b => (b.innerText||b.getAttribute('aria-label')||'').trim()).filter(Boolean));
const scrollInfo = await page.evaluate(() => ({ sh: document.body.scrollHeight, canv: document.querySelectorAll('canvas').length }));
// capture the rendered DOM after hydration
const dom = await page.content();
fs.writeFileSync('_dom-hydrated.html', dom);
fs.writeFileSync('_netlog-deep.json', JSON.stringify([...seen.values()], null, 2));
console.log('total unique reqs:', seen.size);
console.log('scrollHeight:', scrollInfo.sh, 'canvases:', scrollInfo.canv);
console.log('buttons:', JSON.stringify(labels.slice(0,20)));
await browser.close();
