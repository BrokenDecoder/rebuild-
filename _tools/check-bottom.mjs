import { chromium } from 'playwright';
const EXE = process.env.BROWSER_EXE;
const browser = await chromium.launch({ headless: true, executablePath: EXE || undefined,
  args: ['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'] });
for (const [url,label] of [['https://nousai.site/team/voidy','live'],['http://127.0.0.1:5175/','rebuilt']]) {
  const page = await (await browser.newContext({ viewport:{width:1440,height:900} })).newPage();
  await page.goto(url,{waitUntil:'load',timeout:90000});
  await page.waitForTimeout(6000);
  const max = await page.evaluate(()=>document.documentElement.scrollHeight - innerHeight);
  await page.evaluate(v=>window.scrollTo(0,v), max);
  await page.waitForTimeout(3000);
  await page.screenshot({ path:`_bottom-${label}.png` });
  console.log(label,'maxScroll',max,'scrollY',await page.evaluate(()=>scrollY));
  await page.context().close();
}
await browser.close();
