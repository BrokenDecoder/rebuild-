import { chromium } from 'playwright';
const EXE = process.env.BROWSER_EXE;
const browser = await chromium.launch({ headless: true, executablePath: EXE || undefined });
const page = await (await browser.newContext()).newPage();
await page.goto('http://127.0.0.1:5175/', { waitUntil: 'domcontentloaded' }).catch(()=>{});
const info = await page.evaluate(async () => {
  const { requireModule } = await import('/esm/__ctx.js');
  await import('/esm/all.js');
  const out = {};
  for (const id of [350740, 620896, 924988, 496167, 712085, 904611, 146480]) {
    try {
      const m = requireModule(id);
      out[id] = { keys: Object.keys(m).slice(0, 25), hasCreateRoot: typeof m.createRoot,
                  hasDefault: typeof m.default, defKeys: m.default ? Object.keys(m.default).slice(0,15) : null };
    } catch (e) { out[id] = { error: String(e.message) }; }
  }
  return out;
});
console.log(JSON.stringify(info, null, 1));
await browser.close();
