/* Builds the "why" explanations block (window.EXPLAIN) at the end of practice/exercises-grammar2.js from tools/explain/*.txt.
   Line format: slug|item number|English explanation|Czech. Item number = position in the exercise's items (see the dump in the thread notes).
   Run: node tools/explain-build.js (then node tools/seo/build.js). Items that already have their own explain are skipped and reported. */
const fs = require('fs'), vm = require('vm'), path = require('path');
const root = path.join(__dirname, '..'), P = (f) => path.join(root, 'practice', f);
const ctx = vm.createContext({ window: { EXERCISES: {} }, console, document: {}, localStorage: {} });
for (const f of fs.readdirSync(P('.')).filter((f) => /^exercises-.*\.js$/.test(f))) { let s = fs.readFileSync(P(f), 'utf8'); if (f === 'exercises-grammar2.js') s = s.replace(/\/\* EXPLAIN-BEGIN[\s\S]*?EXPLAIN-END \*\/\n?/, ''); vm.runInContext(s, ctx, { filename: f }); }
const E = ctx.window.EXERCISES, out = {}; let n = 0, bad = 0;
const dir = path.join(__dirname, 'explain');
for (const f of fs.readdirSync(dir).filter((f) => f.endsWith('.txt')).sort()) for (const line of fs.readFileSync(path.join(dir, f), 'utf8').split('\n')) {
  if (!line.trim()) continue; const [slug, i, en, ...rest] = line.split('|'); const cz = rest.join('|').trim(), it = E[slug] && E[slug].items && E[slug].items[+i];
  if (!it) { console.error('NO ITEM', slug, i); bad++; continue; } if (it.explain) { console.error('has own explain', slug, i); continue; }
  if (!en || !cz) { console.error('missing text', slug, i); bad++; continue; }
  (out[slug] = out[slug] || []).push([+i, en.trim(), cz]); n++;
}
const p = P('exercises-grammar2.js'); let s = fs.readFileSync(p, 'utf8').replace(/\n?\/\* EXPLAIN-BEGIN[\s\S]*?EXPLAIN-END \*\/\n?/, '\n');
s = s.replace(/\s*$/, '\n') + '/* EXPLAIN-BEGIN: made by tools/explain-build.js. Do not edit. Short "why" lines for items without their own explain: [item number, English, Czech]. Applied by applyWhy() in app.js. */\nwindow.EXPLAIN = Object.assign(window.EXPLAIN || {}, ' + JSON.stringify(out) + ');\n/* EXPLAIN-END */\n';
fs.writeFileSync(p, s); console.log(n, 'explanations in', Object.keys(out).length, 'exercises', bad ? bad + ' problems' : '');
if (bad) process.exit(1);
