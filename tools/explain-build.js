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

/* Digital lessons: tools/explain/lessons/*.txt → digital/lessons/why/<lesson>.js, one small file for each lesson, so a lesson page loads only its own reasons (read by reason() in digital/lesson.js).
   A line "# lesson" starts a lesson, then: part.block|places|English|Czech. Places: item numbers from 0; the gap number for a story; c0, c1 … = a box of a sorting exercise; * = every place of the block without its own line.
   A rule used many times is written once in 00-rules.txt as @name|English|Czech and called with part.block|places|@name. --missing also lists the lesson questions that have no reason. */
const vmL = vm.createContext({ console, document: {} }); vmL.window = vmL;
vm.runInContext(fs.readFileSync(path.join(root, 'digital/catalog.js'), 'utf8'), vmL);
const LD = path.join(root, 'digital/lessons'), WD = path.join(LD, 'why'), slugs = vmL.DIGITAL.map((x) => x.slug);
for (const s of slugs) vm.runInContext(fs.readFileSync(path.join(LD, s + '.js'), 'utf8'), vmL, { filename: s });
const LDIR = path.join(dir, 'lessons'), rules = {}, L = {}, used = new Set(); let ln = 0, lbad = 0;
const placesOf = (b) => (b.type === 'story' ? Object.keys(b.answers) : b.type === 'sort' ? b.cols.map((_, i) => 'c' + i) : /^(choose|write|truefalse)$/.test(b.type) ? b.items.map((_, i) => String(i)) : []);
for (const f of fs.readdirSync(LDIR).filter((f) => f.endsWith('.txt')).sort()) {
  let slug = null;
  fs.readFileSync(path.join(LDIR, f), 'utf8').split('\n').forEach((line, i) => {
    if (!line.trim()) return;
    const err = (m) => { console.error('lessons/' + f + ':' + (i + 1), m, line.slice(0, 80)); lbad++; };
    if (line[0] === '#') { slug = line.slice(1).trim(); if (!slugs.includes(slug)) err('no lesson'); L[slug] = L[slug] || {}; return; }
    const c = line.split('|');
    if (line[0] === '@') { if (c.length !== 3 || rules[c[0]]) err('bad rule'); rules[c[0]] = [c[1].trim(), c[2].trim()]; return; }
    const [at, pl, a, z] = c, [p, b] = at.split('.'), block = slug && vmL.LESSONS[slug].parts[p] && vmL.LESSONS[slug].parts[p].blocks[b];
    if (!block) return err('no block');
    const t = a[0] === '@' ? rules[a] : [a.trim(), (z || '').trim()];
    if (!t || !t[0] || !t[1] || c.length !== (a[0] === '@' ? 3 : 4)) return err('missing text or rule');
    if (a[0] === '@') used.add(a);
    const all = placesOf(block), m = L[slug][at] = L[slug][at] || { own: {}, star: null };
    if (pl === '*') { if (m.star) err('twice: *'); m.star = t; return; }
    for (const k of pl.split(',')) { if (!all.includes(k)) err('no place ' + k); else if (m.own[k]) err('twice: ' + k); else m.own[k] = t; }
  });
}
Object.keys(rules).forEach((r) => { if (!used.has(r)) console.error('rule never used', r); });
fs.mkdirSync(WD, { recursive: true });
for (const s of slugs) {
  const res = {};
  vmL.LESSONS[s].parts.forEach((p, i) => p.blocks.forEach((b, j) => {
    const m = (L[s] || {})[i + '.' + j], all = placesOf(b), by = new Map();
    for (const k of all) {
      const w = m && (m.own[k] || m.star), it = b.items && b.items[k];
      if (w) { const key = w.join('|'); if (!by.has(key)) by.set(key, [[], w[0], w[1]]); by.get(key)[0].push(k); ln++; }
      else if (process.argv.includes('--missing') && !b.why && !(it && (it.f || it.why || it.ask))) console.log('MISSING lesson', s, i + '.' + j, k, b.title);
    }
    if (by.size) res[i + '.' + j] = [...by.values()];
  }));
  fs.writeFileSync(path.join(WD, s + '.js'), '/* Made by tools/explain-build.js from tools/explain/lessons. Do not edit. */\n(window.LESSON_WHY = window.LESSON_WHY || {})[' + JSON.stringify(s) + '] = ' + JSON.stringify(res) + ';\n');
}
console.log(ln, 'reasons in the digital lessons', lbad ? lbad + ' problems' : '');
if (lbad) process.exit(1);
