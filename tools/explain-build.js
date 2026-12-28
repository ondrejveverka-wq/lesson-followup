/* Builds practice/explain.js (window.EXPLAIN), the one-line reasons shown after a wrong answer, from tools/explain/*.txt.
   Line format: slug|place|English reason|Czech. Place = one or more, with commas: 3 (item number, counted from 0), g3 (grammar item of a story),
   d3 (gap of a conversation), c1 (box of a sorting exercise), * (the whole matching exercise).
   Run: node tools/explain-build.js (then node tools/seo/build.js). Items that already have their own explain are skipped. --missing lists what still has no reason. */
'use strict';
const fs = require('fs'), vm = require('vm'), path = require('path');
const root = path.join(__dirname, '..'), P = (f) => path.join(root, 'practice', f);
const ctx = vm.createContext({ window: { EXERCISES: {} }, console, document: {}, localStorage: {} });
for (const m of fs.readFileSync(P('play.html'), 'utf8').matchAll(/<script src="(exercises[^"?]*\.js)/g)) vm.runInContext(fs.readFileSync(P(m[1]), 'utf8'), ctx, { filename: m[1] });
const E = ctx.window.EXERCISES, out = {}, seen = new Set(); let n = 0, bad = 0;
const gapsOf = (e) => (e.lines || []).reduce((a, l) => a + (String(l[1]).match(/\{/g) || []).length, 0);
function has(e, at) { /* 1 = a place that needs a line, 0 = has its own explain, -1 = no such place */
  const i = +at.slice(1), one = (it) => (!it ? -1 : it.explain ? 0 : 1);
  if (at === '*') return e.pairs ? 1 : -1;
  if (at[0] === 'g') return one(e.grammar && e.grammar.items[i]);
  if (at[0] === 'd') return e.type === 'dialogue' && i < gapsOf(e) ? 1 : -1;
  if (at[0] === 'c') return e.categories && e.categories[i] ? 1 : -1;
  return one((e.items || [])[+at]);
}
const dir = path.join(__dirname, 'explain');
for (const f of fs.readdirSync(dir).filter((f) => f.endsWith('.txt')).sort()) fs.readFileSync(path.join(dir, f), 'utf8').split('\n').forEach((line, ln) => {
  if (!line.trim()) return;
  const [slug, places, en, ...rest] = line.split('|'), cz = rest.join('|').trim(), err = (m) => { console.error(f + ':' + (ln + 1), m, slug, places); bad++; };
  if (!E[slug]) return err('no exercise');
  if (!en || !en.trim() || !cz) return err('missing text');
  const ok = [];
  for (const at of places.split(',').map((x) => x.trim())) {
    const h = has(E[slug], at);
    if (h < 0) { err('no place ' + at); continue; }
    if (h === 0) continue;
    if (seen.has(slug + '|' + at)) { err('twice: ' + at); continue; }
    seen.add(slug + '|' + at); n++; ok.push(/^\d+$/.test(at) ? +at : at);
  }
  if (ok.length) (out[slug] = out[slug] || []).push([ok.length > 1 ? ok : ok[0], en.trim(), cz]);
});
fs.writeFileSync(P('explain.js'), '/* Made by tools/explain-build.js from tools/explain/*.txt. Do not edit. One-line reasons after a wrong answer: [place, English, Czech]. Read by applyWhy() in app.js. */\nwindow.EXPLAIN = {\n' + Object.keys(out).map((k) => JSON.stringify(k) + ':' + JSON.stringify(out[k])).join(',\n') + '\n};\n');
console.log(n, 'reasons in', Object.keys(out).length, 'exercises', bad ? bad + ' problems' : '');
if (process.argv.includes('--missing')) for (const k in E) {
  const e = E[k], all = [];
  if (/^(quiz|gap|circle|write|order|listen|story)$/.test(e.type)) (e.items || []).forEach((_, i) => all.push(String(i)));
  if (e.type === 'story') ((e.grammar || {}).items || []).forEach((_, i) => all.push('g' + i));
  if (e.type === 'dialogue') for (let i = 0; i < gapsOf(e); i++) all.push('d' + i);
  if (e.type === 'sort') e.categories.forEach((_, i) => all.push('c' + i));
  const m = all.filter((a) => has(e, a) === 1 && !seen.has(k + '|' + a)); if (m.length) console.log('MISSING', k, m.join(','));
}
if (bad) process.exit(1);
