import { chromium } from 'playwright';
const EXE = process.env.BROWSER_EXE;
const browser = await chromium.launch({ headless: true, executablePath: EXE || undefined,
  args: ['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'] });
const ctx = await browser.newContext({ viewport:{width:1440,height:900} });
const page = await ctx.newPage();
const errs=[];
page.on('pageerror', e=>errs.push(String(e).slice(0,180)));
page.on('console', m=>{ if(m.type()==='error') errs.push('c:'+m.text().slice(0,180)); });
await page.goto('http://127.0.0.1:5175/', { waitUntil:'load', timeout:60000 });
await page.waitForTimeout(7000);

// 3-load stability
const loads=[];
for (let i=0;i<3;i++){
  await page.reload({waitUntil:'load'});
  await page.waitForTimeout(5200);
  loads.push(await page.evaluate(()=>({
    boot: document.documentElement.dataset.boot,
    lenis: document.documentElement.dataset.lenis,
    sections: document.querySelectorAll('section[data-chapter]').length,
    canvases: document.querySelectorAll('canvas').length,
    h: document.body.scrollHeight,
    fonts: [...document.fonts].filter(f=>f.status==='loaded').length,
  })));
}

// font check
const fonts = await page.evaluate(async ()=>{
  await document.fonts.ready;
  const h1=document.querySelector('h1,h2');
  return { heading: getComputedStyle(h1).fontFamily,
           weight: getComputedStyle(h1).fontWeight,
           loadedFamilies: [...new Set([...document.fonts].filter(f=>f.status==='loaded').map(f=>f.family))] };
});

// lenis smoothness with wheel
await page.mouse.move(720,450);
const trace=[];
for(let i=0;i<14;i++){
  await page.mouse.wheel(0,300);
  await page.waitForTimeout(60);
  trace.push(await page.evaluate(()=>({w:Math.round(scrollY), a:Math.round(globalThis.__lenis.animatedScroll)})));
}
await page.waitForTimeout(1000);
const smoothed = trace.filter((s,i)=> i>0 && s.a !== s.w).length;

await page.evaluate(()=>globalThis.__lenis.scrollTo(0,{immediate:true}));
await page.waitForTimeout(2500);
await page.screenshot({ path:'_final-top.png' });
await page.evaluate(()=>globalThis.__lenis.scrollTo(3300,{immediate:true}));
await page.waitForTimeout(3000);
await page.screenshot({ path:'_final-mid.png' });
await page.evaluate(()=>globalThis.__lenis.scrollTo(12000,{immediate:true}));
await page.waitForTimeout(3000);
await page.screenshot({ path:'_final-saturn.png' });

console.log(JSON.stringify({loads, fonts, framesSmoothed: smoothed, trace: trace.slice(0,6), errs: errs.slice(0,6)}, null, 1));
await browser.close();
