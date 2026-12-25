import { chromium } from 'playwright';
const EXE = process.env.BROWSER_EXE;
const browser = await chromium.launch({ headless: true, executablePath: EXE || undefined,
  args: ['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'] });
const page = await (await browser.newContext({ viewport:{width:1440,height:900} })).newPage();
await page.goto('http://127.0.0.1:5175/', { waitUntil: 'load', timeout: 60000 });
await page.waitForTimeout(8000);
const stops=[0,1500,3200,5200,8000,11000,15000,20000,27000,37000];
let i=0;
for (const y of stops) {
  await page.evaluate(v=>window.scrollTo(0,v), y);
  await page.waitForTimeout(1700);
  await page.screenshot({ path: `_rb-${String(i++).padStart(2,'0')}-y${y}.png` });
}
console.log('done', i);
await browser.close();
