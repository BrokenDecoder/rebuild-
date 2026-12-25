import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve('..');
const CHUNKS = path.join(ROOT, '_next/static/chunks');
const OUT = path.join(ROOT, '_tools/modules');

/**
 * Turbopack ships: (globalThis.TURBOPACK||(...)).push([ref, id1, fn1, id2, fn2, ...])
 * Parse out each module factory source by brace matching from its start.
 */
function extractModules(src) {
  const mods = [];
  const start = src.indexOf('.push([');
  if (start === -1) return mods;
  let i = src.indexOf('[', start);
  i++; // past [

  const skipValue = () => {
    // skip a literal or identifier expression up to the next top-level comma
    let depth = 0;
    let j = i;
    let inStr = null;
    for (; j < src.length; j++) {
      const ch = src[j];
      if (inStr) {
        if (ch === '\\') { j++; continue; }
        if (ch === inStr) inStr = null;
        continue;
      }
      if (ch === '"' || ch === "'" || ch === '`') { inStr = ch; continue; }
      if (ch === '(' || ch === '[' || ch === '{') { depth++; continue; }
      if (ch === ')' || ch === ']' || ch === '}') {
        if (depth === 0) return j;
        depth--; continue;
      }
      if (ch === ',' && depth === 0) return j;
    }
    return j;
  };

  // skip the leading ref expression
  i = skipValue();
  if (src[i] === ',') i++;

  while (i < src.length) {
    // read module id (number)
    const idMatch = /^\s*(\d+)\s*,/.exec(src.slice(i, i + 40));
    if (!idMatch) break;
    const id = Number(idMatch[1]);
    i += idMatch[0].length;

    // skip whitespace, expect function start
    while (/\s/.test(src[i])) i++;
    const fnStart = i;
    let depth = 0, j = i, inStr = null;
    let ended = false;
    for (; j < src.length; j++) {
      const ch = src[j];
      if (inStr) {
        if (ch === '\\') { j++; continue; }
        if (ch === inStr) inStr = null;
        continue;
      }
      if (ch === '"' || ch === "'" || ch === '`') { inStr = ch; continue; }
      if (ch === '{' || ch === '(' || ch === '[') depth++;
      else if (ch === '}' || ch === ')' || ch === ']') {
        depth--;
        if (depth === 0) { ended = true; j++; break; }
      }
    }
    if (!ended) break;
    const fnSrc = src.slice(fnStart, j);
    mods.push({ id, src: fnSrc });
    i = j;
    while (i < src.length && /[\s,]/.test(src[i])) i++;
    if (src[i] === ']') break;
  }
  return mods;
}

fs.mkdirSync(OUT, { recursive: true });
const index = [];
const files = fs.readdirSync(CHUNKS).filter(f => f.endsWith('.js'));

for (const f of files) {
  const src = fs.readFileSync(path.join(CHUNKS, f), 'utf8');
  const mods = extractModules(src);
  const dirName = f.replace(/\.js$/, '');
  const dir = path.join(OUT, dirName);
  fs.mkdirSync(dir, { recursive: true });
  for (const m of mods) {
    fs.writeFileSync(path.join(dir, `${m.id}.js`), m.src, 'utf8');
    index.push({ chunk: f, id: m.id, bytes: m.src.length, file: `${dirName}/${m.id}.js` });
  }
  console.log(`${f.padEnd(28)} modules=${String(mods.length).padStart(4)}  floor=${mods[0]?.id}  ceil=${mods[mods.length-1]?.id}`);
}

fs.writeFileSync(path.join(ROOT, '_tools/modules-index.json'), JSON.stringify(index, null, 2));
console.log('\nTOTAL modules:', index.length);

// Categorise: which modules look like app code vs library code
const libs = [];
const apps = [];
for (const m of index) {
  const s = fs.readFileSync(path.join(ROOT, '_tools/modules', m.file), 'utf8');
  const isReact = /react\.(createElement|useState|useEffect|useRef)|REACT_|jsx|useState|useEffect/.test(s);
  const isThree = /THREE\.|WebGLRenderer|BufferGeometry|ShaderMaterial/.test(s);
  const rec = { ...m, isReact, isThree };
  (isThree ? libs : isReact ? apps : apps).push(rec);
}
console.log('three-ish:', libs.length, 'app-ish:', apps.length);
