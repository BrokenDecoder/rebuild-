import { chromium } from 'playwright';
const EXE = process.env.BROWSER_EXE;
const browser = await chromium.launch({ headless: true, executablePath: EXE || undefined,
  args: ['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'] });

async function audit(url, label) {
  const page = await (await browser.newContext({ viewport:{width:1440,height:900} })).newPage();
  await page.goto(url, { waitUntil:'load', timeout:90000 });
  await page.waitForTimeout(6000);
  // scroll through so lazy sections mount
  await page.evaluate(async () => {
    const h=document.body.scrollHeight;
    for (let y=0;y<h;y+=700){ window.scrollTo(0,y); await new Promise(r=>setTimeout(r,60)); }
    window.scrollTo(0,0);
  });
  await page.waitForTimeout(2500);
  await page.evaluate(()=>document.fonts.ready);

  const audit = await page.evaluate(() => {
    const seen = new Map();
    const walk = (el) => {
      for (const node of el.childNodes) {
        if (node.nodeType === 3 && node.textContent.trim().length > 1) {
          const cs = getComputedStyle(node.parentElement);
          const key = `${cs.fontFamily.split(',')[0].replace(/["']/g,'')} ${cs.fontWeight} ${Math.round(parseFloat(cs.fontSize))}`;
          seen.set(key, (seen.get(key) || 0) + 1);
        } else if (node.nodeType === 1) walk(node);
      }
    };
    walk(document.body);
    return {
      usedFonts: [...seen.entries()].sort((a,b)=>b[1]-a[1]).slice(0, 12),
      loaded: [...document.fonts].filter(f=>f.status==='loaded').map(f=>f.family+' '+f.weight),
      faces: [...document.fonts].length,
    };
  });
  console.log(`--- ${label} ---`);
  console.log('loaded faces:', audit.loaded);
  console.log('used (family weight px):', JSON.stringify(audit.usedFonts, null, 0));
  await page.context().close();
  return audit;
}

const live = await audit('https://nousai.site/team/voidy', 'LIVE');
const mine = await audit('http://127.0.0.1:5175/', 'REBUILT');
console.log('\nMATCH used-font sets:', JSON.stringify(live.usedFonts.map(x=>x[0])) === JSON.stringify(mine.usedFonts.map(x=>x[0])));
await browser.close();
