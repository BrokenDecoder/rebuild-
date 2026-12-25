import { chromium } from 'playwright';
const EXE = process.env.BROWSER_EXE;
const browser = await chromium.launch({ headless: true, executablePath: EXE || undefined,
  args: ['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'] });
const page = await (await browser.newContext({ viewport:{width:1440,height:900} })).newPage();
await page.goto('https://nousai.site/team/voidy',{waitUntil:'load',timeout:90000});
await page.waitForTimeout(6000);
const r = await page.evaluate(()=>({
  chapters: [...document.querySelectorAll('[data-chapter]')].map(e=>e.dataset.chapter),
  sections: [...document.querySelectorAll('section')].map(e=>({ch:e.dataset.chapter||'(NONE)', cls:e.className.split(' ')[0], h:e.offsetHeight})),
}));
console.log(JSON.stringify(r,null,1));
await browser.close();
