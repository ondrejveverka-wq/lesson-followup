/* Version stamps for scripts, styles and icons (27 Dec 2026). Run from the repo root:  node tools/stamp.js   (--check: only report)
   Every "file.js?v=..." in the pages, scripts and styles gets the first 8 letters of that file's own hash, so a changed file always has a new address
   and an unchanged file keeps its old one. The offline copy (CACHE in sw.js) is renamed the same way. Nobody has to bump numbers by hand any more:
   .github/workflows/seo.yml runs this after every push. A script that names another script (footer.js -> cz-dom.js) changes too, so it repeats until nothing changes. */
'use strict';
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const ROOT = path.resolve(__dirname, '..'), CHECK = process.argv.includes('--check');
const SKIP = new Set(['.git', '.claude', '.github', 'node_modules', 'tools', 'teacher-worker', 'ai-worker', '__pycache__']);
const files = [];
(function walk(d) { for (const f of fs.readdirSync(d, { withFileTypes: true })) { if (SKIP.has(f.name)) continue; const p = path.join(d, f.name); if (f.isDirectory()) walk(p); else files.push(p); } })(ROOT);
const text = new Map(files.filter((f) => /\.(html|js|css)$/.test(f)).map((f) => [f, fs.readFileSync(f, 'utf8')])), before = new Map(text);
const all = new Set(files), sha = (b) => crypto.createHash('sha256').update(b).digest('hex').slice(0, 8);
let memo = new Map();
const hash = (f) => { if (!memo.has(f)) memo.set(f, sha(text.has(f) ? text.get(f) : fs.readFileSync(f))); return memo.get(f); };
const missing = new Set();
/* where a name written in file f points to; scripts write names relative to the page or to the assets folder, so those places are tried too */
function find(f, ref, base) {
  if (ref.startsWith('/')) { const p = path.join(ROOT, ref); return all.has(p) ? p : null; }
  const tries = f.endsWith('.html') ? [base] : [path.dirname(f), path.join(ROOT, 'assets'), path.join(ROOT, 'practice'), path.join(ROOT, 'digital'), ROOT];
  for (const d of tries) { const p = path.join(d, ref); if (all.has(p)) return p; }
  return null;
}
const lessons = files.filter((f) => /digital[\\/]lessons[\\/](why[\\/])?[^\\/]+\.js$/.test(f)).sort();
const SW = path.join(ROOT, 'sw.js');
for (let round = 0, changed = true; changed; round++) {
  if (round > 12) throw new Error('two files name each other: the stamps never settle');
  changed = false; memo = new Map(); const next = new Map();
  const dlv = sha(lessons.map((f) => hash(f)).join());
  for (const [f, s] of text) {
    if (f === SW) continue;
    const base = f.endsWith('.html') && /<base href="\.\.\/">/.test(s) ? path.dirname(path.dirname(f)) : path.dirname(f);
    const put = (whole, ref) => { if (/^(https?:)?\/\//.test(ref)) return null; const p = find(f, ref, base); if (!p) { missing.add(path.relative(ROOT, f) + ' -> ' + ref); return null; } return ref + '?v=' + hash(p); };
    let t = s.replace(/((?:https?:)?[A-Za-z0-9_./-]+\.(?:js|css|svg|png|webp|jpg|woff2))\?v=[A-Za-z0-9]+/g, (w, ref) => put(w, ref) || w);
    if (f.endsWith('.html')) {
      t = t.replace(/(<script src=")([^"?]+\.js)"/g, (w, a, ref) => { const r = put(w, ref); return r ? a + r + '"' : w; });
      t = t.replace(/(<link rel="stylesheet" href=")([^"?]+\.css)"/g, (w, a, ref) => { const r = put(w, ref); return r ? a + r + '"' : w; });
      t = t.replace(/window\.DL_V=[^;<]+/, () => 'window.DL_V="' + dlv + '"');
    }
    if (t !== s) next.set(f, t);
  }
  for (const [f, t] of next) { text.set(f, t); changed = true; }
}
memo = new Map();
{ const used = files.filter((f) => /\.(js|css)$/.test(f) && f !== SW).sort().map(hash).join(); text.set(SW, text.get(SW).replace(/var CACHE = '[^']*'/, "var CACHE = 'lf-" + sha(used) + "'")); }
let n = 0;
for (const [f, t] of text) if (t !== before.get(f)) { n++; if (!CHECK) fs.writeFileSync(f, t); }
for (const m of missing) console.log('NOT FOUND', m);
console.log(n + (CHECK ? ' files need new stamps' : ' files stamped'));
if (missing.size) process.exit(1);
