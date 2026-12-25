import { chromium } from 'playwright';
const EXE = process.env.BROWSER_EXE;
const browser = await chromium.launch({ headless: true, executablePath: EXE || undefined,
  args: ['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'] });
for (const [url,label] of [['https://nousai.site/team/voidy','LIVE'],['http://127.0.0.1:5175/','REBUILT']]) {
  const page = await (await browser.newContext({ viewport:{width:1440,height:900} })).newPage();
  await page.goto(url,{waitUntil:'load',timeout:90000});
  await page.waitForTimeout(6000);
  const ch = await page.evaluate(()=>({
    chapters: [...document.querySelectorAll('[data-chapter]')].map(e=>e.dataset.chapter),
    sections: [...document.querySelectorAll('section')].map(e=>({ch:e.dataset.chapter||'(none)', cls:e.className.split(' ')[0], h:e.offsetHeight})),
  }));
  console.log(label, JSON.stringify(ch, null, 1));
  await page.context().close();
}
await browser.close();
