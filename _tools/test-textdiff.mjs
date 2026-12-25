import { chromium } from 'playwright';
const EXE = process.env.BROWSER_EXE;
const browser = await chromium.launch({ headless: true, executablePath: EXE || undefined,
  args: ['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'] });

async function texts(url) {
  const page = await (await browser.newContext({ viewport:{width:1440,height:900} })).newPage();
  await page.goto(url, { waitUntil:'load', timeout:90000 });
  await page.waitForTimeout(6000);
  await page.evaluate(async () => {
    const h=document.body.scrollHeight;
    for (let y=0;y<h;y+=600){ window.scrollTo(0,y); await new Promise(r=>setTimeout(r,80)); }
    window.scrollTo(0,0);
  });
  await page.waitForTimeout(3000);
  const out = await page.evaluate(() => {
    const grab = (sel) => [...document.querySelectorAll(sel)]
      .filter(e => e.textContent.trim().length > 1)
      .map(e => e.textContent.replace(/\s+/g,' ').trim());
    return {
      counts: { section: document.querySelectorAll('section').length,
                p: document.querySelectorAll('p').length,
                h2: document.querySelectorAll('h2,h3').length,
                a: document.querySelectorAll('a').length,
                button: document.querySelectorAll('button').length },
      allp: grab('p'),
    };
  });
  await page.context().close();
  return out;
}

const live = await texts('https://nousai.site/team/voidy');
const mine = await texts('http://127.0.0.1:5175/');
console.log('counts live:', JSON.stringify(live.counts));
console.log('counts mine:', JSON.stringify(mine.counts));
const L=new Set(live.allp), M=new Set(mine.allp);
const onlyLive=[...L].filter(x=>!M.has(x));
const onlyMine=[...M].filter(x=>!L.has(x));
console.log('\nparagraphs only in LIVE ('+onlyLive.length+'):');
onlyLive.slice(0,10).forEach(t=>console.log('  +', t.slice(0,110)));
console.log('\nparagraphs only in MINE ('+onlyMine.length+'):');
onlyMine.slice(0,10).forEach(t=>console.log('  -', t.slice(0,110)));
await browser.close();
