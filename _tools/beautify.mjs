import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const prettier = require('prettier');

const ROOT = path.resolve('..');
const CHUNKS = path.join(ROOT, '_next/static/chunks');
const PRETTY = path.join(ROOT, 'pretty');

fs.mkdirSync(PRETTY, { recursive: true });

const files = fs.readdirSync(CHUNKS).filter(f => f.endsWith('.js'));
const report = [];

for (const f of files) {
  const src = fs.readFileSync(path.join(CHUNKS, f), 'utf8');
  // collect every import specifier before beautifying
  const specs = new Set();
  for (const m of src.matchAll(/(?:from\s*|import\s*\(?\s*)["']([^"']+)["']/g)) specs.add(m[1]);
  for (const m of src.matchAll(/require\(["']([^"']+)["']\)/g)) specs.add(m[1]);
  const external = [...specs].filter(s => /^(https?:)?\/\//.test(s));

  let out;
  try {
    out = await prettier.format(src, { parser: 'babel', printWidth: 100, semi: true });
  } catch (e) {
    out = `/* PRETTIER FAILED: ${e.message} */\n` + src;
  }
  fs.writeFileSync(path.join(PRETTY, f), out, 'utf8');
  report.push({ file: f, srcBytes: src.length, prettyBytes: out.length, specs: [...specs], external });
}

fs.writeFileSync(path.join(ROOT, '_tools/pretty-report.json'), JSON.stringify(report, null, 2));
for (const r of report) {
  console.log(`${r.file.padEnd(28)} ${String(r.srcBytes).padStart(8)} -> ${String(r.prettyBytes).padStart(8)}  specs=${r.specs.length} ext=${r.external.length}`);
}
const allExt = report.flatMap(r => r.external);
console.log('\nTOTAL external specifiers:', allExt.length, allExt);
const allSpecs = new Set(report.flatMap(r => r.specs));
console.log('TOTAL unique specifiers:', allSpecs.size);
console.log([...allSpecs].slice(0, 40));
