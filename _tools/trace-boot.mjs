import { chromium } from 'playwright';
const EXE = process.env.BROWSER_EXE;
const browser = await chromium.launch({ headless: true, executablePath: EXE || undefined,
  args: ['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'] });
const page = await (await browser.newContext({ viewport:{width:1440,height:900} })).newPage();
const stacks = [];
page.on('pageerror', e => stacks.push({ msg: String(e), stack: e.stack }));
await page.goto('http://127.0.0.1:5175/', { waitUntil: 'load', timeout: 60000 });
await page.waitForTimeout(5000);
for (const s of stacks) {
  console.log('=== ', s.msg);
  console.log(String(s.stack).split('\n').slice(0, 8).join('\n'));
}
await browser.close();
