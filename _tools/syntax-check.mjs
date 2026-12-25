import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
const DIR = 'runner/esm';
const bad = [];
for (const f of fs.readdirSync(DIR).filter(f => f.endsWith('.js'))) {
  const src = fs.readFileSync(path.join(DIR, f), 'utf8');
  try {
    new vm.SourceTextModule(src, { identifier: f });
  } catch (e) {
    // SourceTextModule needs a flag; fall back to a dynamic import parse via Function
    try {
      // strip import/export lines and parse the rest to locate the error
      const stripped = src.replace(/^\s*import .*$/gm, '').replace(/^\s*export .*$/gm, '');
      new Function(stripped);
    } catch (e2) {
      bad.push({ file: f, error: e2.message });
    }
  }
}
console.log('bad files:', bad.length);
for (const b of bad.slice(0, 20)) console.log(b.file, '::', b.error);
