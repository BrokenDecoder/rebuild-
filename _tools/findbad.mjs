import { chromium } from 'playwright';
import fs from 'node:fs';
const EXE = process.env.BROWSER_EXE;
const browser = await chromium.launch({ headless: true, executablePath: EXE || undefined,
  args: ['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'] });
const page = await (await browser.newContext()).newPage();
await page.goto('http://127.0.0.1:5175/__blank', { waitUntil: 'domcontentloaded' }).catch(()=>{});
const files = fs.readdirSync('../runner/esm').filter(f => f.endsWith('.js'));
const bad = [];
for (const f of files) {
  const res = await page.evaluate(async (f) => {
    try { await import('/esm/' + f); return null; }
    catch (e) { return String(e && e.message || e); }
  }, f);
  if (res) bad.push([f, res]);
}
console.log('bad:', bad.length);
for (const [f, e] of bad) console.log(f, '::', e.slice(0, 160));
await browser.close();
