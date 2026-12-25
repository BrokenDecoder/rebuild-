import { chromium } from 'playwright';
const EXE = process.env.BROWSER_EXE;
const browser = await chromium.launch({ headless: true, executablePath: EXE || undefined,
  args: ['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'] });
const page = await (await browser.newContext({ viewport:{width:1440,height:900} })).newPage();
const errs=[];
page.on('pageerror', e=>errs.push(String(e).slice(0,200)));
page.on('console', m=>{ if(m.type()==='error') errs.push('c:'+m.text().slice(0,160)); });
page.on('requestfailed', r=>errs.push('rf:'+r.url().slice(-40)));
await page.goto('http://127.0.0.1:5176/', { waitUntil:'load', timeout:60000 });
await page.waitForTimeout(7000);
const st = await page.evaluate(()=>({
  boot: document.documentElement.dataset.boot,
  lenis: document.documentElement.dataset.lenis,
  sections: document.querySelectorAll('section[data-chapter]').length,
  canvases: document.querySelectorAll('canvas').length,
  h: document.body.scrollHeight,
  h1: document.querySelector('h1,h2')?.textContent?.slice(0,40),
}));
await page.screenshot({ path:'_static-top.png' });
await page.evaluate(()=>globalThis.__lenis?.scrollTo(3300,{immediate:true}));
await page.waitForTimeout(2500);
await page.screenshot({ path:'_static-mid.png' });
console.log(JSON.stringify({st, errs: errs.slice(0,6)}, null, 1));
await browser.close();
