import { chromium } from 'playwright';
const EXE = process.env.BROWSER_EXE;
const browser = await chromium.launch({ headless: true, executablePath: EXE || undefined,
  args: ['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'] });
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();
await page.goto('http://127.0.0.1:5174/team/voidy', { waitUntil: 'load', timeout: 90000 });
await page.waitForTimeout(8000);
const stops = [0, 1500, 3200, 5200, 8000, 11000, 15000, 20000, 27000, 37000];
let idx = 0;
for (const y of stops) {
  await page.evaluate(v => window.scrollTo(0, v), y);
  await page.waitForTimeout(1600);
  await page.screenshot({ path: `_walk-${String(idx++).padStart(2,'0')}-y${y}.png` });
}
console.log('done', idx);
await browser.close();
