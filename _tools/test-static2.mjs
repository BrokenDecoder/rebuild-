import { chromium } from 'playwright';
const EXE = process.env.BROWSER_EXE;
const browser = await chromium.launch({ headless: true, executablePath: EXE || undefined,
  args: ['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'] });
const page = await (await browser.newContext({ viewport:{width:1440,height:900} })).newPage();
const bad=[];
page.on('response', r=>{ if (r.status()>=400 || (r.url().endsWith('.js') && !/javascript/.test(r.headers()['content-type']||''))) bad.push([r.status(), r.headers()['content-type'], r.url()]); });
await page.goto('http://127.0.0.1:5176/', { waitUntil:'load', timeout:60000 });
await page.waitForTimeout(3000);
console.log(JSON.stringify(bad.slice(0,10), null, 1));
await browser.close();
