import { chromium } from 'playwright';
const EXE = process.env.BROWSER_EXE;
const browser = await chromium.launch({ headless: true, executablePath: EXE || undefined,
  args: ['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'] });
const page = await (await browser.newContext({ viewport:{width:1440,height:900} })).newPage();
const errs=[]; const bad=[];
page.on('pageerror', e=>errs.push(String(e).slice(0,180)));
page.on('console', m=>{ if(m.type()==='error') errs.push('c:'+m.text().slice(0,160)); });
page.on('response', r=>{ if(r.status()>=400) bad.push(r.status()+' '+r.url()); });
await page.goto('http://127.0.0.1:5177/', { waitUntil:'load', timeout:60000 });
await page.waitForTimeout(6500);
const st = await page.evaluate(()=>({
  boot: document.documentElement.dataset.boot, lenis: document.documentElement.dataset.lenis,
  sections: document.querySelectorAll('section[data-chapter]').length,
  canvases: document.querySelectorAll('canvas').length, h: document.body.scrollHeight,
}));
console.log(JSON.stringify({st, errs:errs.slice(0,5), bad:bad.slice(0,5)}, null, 1));
await browser.close();
