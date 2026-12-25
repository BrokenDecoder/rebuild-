import { chromium } from 'playwright';
const EXE = process.env.BROWSER_EXE;
const browser = await chromium.launch({ headless: true, executablePath: EXE || undefined,
  args: ['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'] });
const page = await (await browser.newContext({ viewport:{width:1440,height:900} })).newPage();
await page.goto('http://127.0.0.1:5175/',{waitUntil:'load',timeout:90000});
await page.waitForTimeout(9000);
const stops=[0,3300,7000,10500,13500,18000,24000,33000,37000];
let i=0;
for (const y of stops){
  await page.evaluate(v=>globalThis.__lenis?v ? globalThis.__lenis.scrollTo(v,{immediate:true}) : 0 : window.scrollTo(0,v), y);
  await page.waitForTimeout(2200);
  await page.screenshot({ path:`_fin-${String(i++).padStart(2,'0')}-${y}.png` });
}
console.log('captured', i);
await browser.close();
