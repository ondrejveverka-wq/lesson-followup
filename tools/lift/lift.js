/* Lifts the vocabulary tables of the digital lessons into standalone Practice exercises.
   Run from the repo root:  node tools/lift/lift.js   ->  practice/exercises-lifted.js
   Only things that make sense without the lesson page (no audio, no photo, no partner) are lifted:
   choose -> quiz, write -> write, sort -> sort, match -> match, story with a word box -> gap,
   vocab tables -> flip cards (English -> Czech), match (word -> meaning) and gap (word in its example sentence).
   The output is generated: change this script, not the file. */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.resolve(__dirname, '../..');
const ctx = { window: {} }; ctx.window.window = ctx.window; vm.createContext(ctx);
for (const f of fs.readdirSync(path.join(ROOT, 'digital/lessons')).filter((f) => f.endsWith('.js')).sort()) {
  try { vm.runInContext('(function(window){' + fs.readFileSync(path.join(ROOT, 'digital/lessons', f), 'utf8') + '\n})(window)', ctx); } catch (e) { /* needs a browser */ }
}
const L = ctx.window.LESSONS;
const plain = (s) => String(s == null ? '' : s).replace(/★+\s*/g, '').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
const NEEDS = /listen|watch|video|picture|photo|image|look at|above|read the|article|poster|audio|recording|hear\b|in the text|the text|partner|your own|about you|your life|take-home|number the|order the/i;
const out = {}, seen = new Set();
const slugify = (s) => plain(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40);
const clean = (t, instr) => { let c = plain(t).replace(/\b(Exercise|Step|Station|Task|Level)\s*\w{0,3}\s*[·:\-–]?\s*/gi, '').replace(/^[·:\-–\s]+/, '').replace(/[★]/g, '').replace(/^\d+(\.\d+)?[a-z]?\s*[·:\-–]?\s*/i, '').replace(/^[A-Z]\s*[·:]\s*/, '').trim(); if (c.length < 4) c = plain(instr).split(/[.?!]/)[0]; return c.length > 50 ? c.slice(0, 48).replace(/\s+\S*$/, '') + '…' : c; };
/* some lesson tables have a note in the meaning column ("extra rung", "always plural"): fine in the lesson, nonsense as a matching exercise.
   These words get a real meaning here (27 Dec 2026); a new note without one is reported. */
const NOTE = /^((extra|top) rung.*|always plural|no 'a'|uncountable|plural)$/i;
const MEANING = {
  eerie: 'strange and quiet in a frightening way', dread: 'a strong fear of something that is going to happen', petrified: 'so afraid that you cannot move', 'spine-chilling': 'very frightening (a story or a film)',
  unnerving: 'making you feel nervous and less sure of yourself', harrowing: 'very shocking, sad and hard to forget', evidence: 'facts or things that show something is true', claim: 'to say that something is true, without showing it',
  sentenced: 'given a punishment by a judge', manslaughter: 'killing a person without planning to', sinister: 'making you feel that something bad or evil will happen',
  sunglasses: 'dark glasses you wear when the sun is strong', 'flip-flops': 'light open shoes for the beach', painkillers: 'medicine you take when something hurts', sunscreen: 'cream that protects your skin from the sun', 'insect repellent': 'something you put on your skin to keep mosquitoes away',
};
let n = 0; const used = {}; const CZ = {};
const short = (t) => { let c = plain(t).split(/[:–]/)[0].trim(); if (c.length > 34) c = c.slice(0, 34).replace(/\s+\S*$/, '').replace(/\s+(of|the|a|an|and|to|in|you|is|it|for)$/i, ''); return c; };
const lvl = (x) => { const m = String(x || '').match(/A[01]|A2|B1|B2|C1/); return !m ? 'B1' : m[0] === 'A0' ? 'A1' : m[0]; };
const unique = (t) => { used[t] = (used[t] || 0) + 1; return used[t] === 1 ? t : t + ' (' + used[t] + ')'; };
function add(lessonSlug, lesson, b, kind, spec) {
  const sig = kind + JSON.stringify(spec.items || spec.pairs || spec.cards || spec.categories);
  if (seen.has(sig)) return; seen.add(sig);
  const id = 'l-' + lessonSlug + '-' + kind + '-' + (++n);
  out[id] = Object.assign({ level: lvl(lesson.level), pack: plain(lesson.title), area: spec.area || 'grammar', tags: ['from lessons'], title: unique(spec.title), description: spec.description, instructions: spec.instructions }, spec.body);
}
for (const [slug, lesson] of Object.entries(L)) {
  for (const part of lesson.parts || []) for (const b of part.blocks || []) {
    const instr = plain(b.instr), ttl = clean(b.title, instr), head = ttl.replace(/\s*[·:]\s*$/, '').replace(/(\s*·\s*){2,}/g, ' · ') + ' · ' + short(lesson.title);
    /* choose / write / sort / match / story-gap blocks are NOT lifted: they are scored lesson activities that already have their own pages (digital/e/<lesson>-<id>.html, PR 150), so lifting them would duplicate exercises. Only vocabulary tables are lifted. */
    const ok = false;
    if (b.type === 'choose' && ok) {
      const items = (b.items || []).filter((i) => i.o && i.o.length >= 2 && i.o.length <= 4 && typeof i.a === 'number' && !NEEDS.test(i.q || '')).map((i) => ({ q: plain(i.q), options: i.o.map(plain), answer: i.a }));
      if (items.length >= 4) add(slug, lesson, b, 'quiz', { title: head, description: instr || 'Choose the right answer.', instructions: instr || 'Tap the right answer.', items, body: { type: 'quiz', items } });
    } else if (b.type === 'write' && ok) {
      const items = (b.items || []).filter((i) => i.q && i.a && i.a.length && !/own|your/i.test(i.q) && i.a.every((x) => !/[·\/]|\n/.test(x) && plain(x).split(' ').length <= 25) && !/\((place|skill|adj|condition)/i.test(i.q)).map((i) => ({ prompt: plain(i.q), answer: i.a.map(plain) }));
      if (items.length >= 4 && items.length <= 12) add(slug, lesson, b, 'write', { title: head, description: instr, instructions: instr, items, body: { type: 'write', items } });
    } else if (b.type === 'sort' && ok && (b.cols || []).length >= 2) {
      const cats = b.cols.map((c) => ({ name: plain(c), items: [] })); (b.items || []).forEach((i) => { if (cats[i[1]]) cats[i[1]].items.push(plain(i[0])); });
      if (cats.every((c) => c.items.length >= 2)) add(slug, lesson, b, 'sort', { title: head, description: instr, instructions: instr, categories: cats, body: { type: 'sort', categories: cats } });
    } else if (b.type === 'match' && ok) {
      const ans = (b.items || []).map((i) => i.a);
      if ((b.items || []).length >= 4 && new Set(ans).size === ans.length && (b.options || []).length) {
        const pairs = b.items.map((i) => [plain(i.q).replace(/^\d+\.\s*/, ''), plain(b.options[i.a])]).filter((p) => p[0] && p[1]);
        if (pairs.length >= 4) add(slug, lesson, b, 'match', { title: head, description: instr, instructions: instr || 'Match the pairs.', pairs, body: { type: 'match', pairs } });
      }
    } else if (b.type === 'story' && b.box && b.box.length >= 4 && b.answers && ok && !/take-home/i.test(b.title)) {
      const lines = String(b.text).split('\n').filter((l) => /\{\d+\}/.test(l)); const items = [];
      for (const l of lines) { const ms = [...l.matchAll(/\{(\d+)\}/g)]; if (ms.length !== 1) continue; const a = b.answers[ms[0][1]]; if (!a) continue; items.push({ text: plain(l.replace(/^\d+\.\s*/, '').replace(/\{\d+\}/, '___')), answer: a.map(plain) }); }
      if (items.length >= 4) { const box = b.box.map(plain).join(' · '); add(slug, lesson, b, 'gap', { title: head, description: 'Fill the gaps with words from the box.', instructions: 'Use the words in the box. Type the missing words.', items, body: { type: 'gap', items: items.map((i) => Object.assign({}, i, { hint: 'Box: ' + box })) } }); }
    } else if (b.type === 'vocab' && (b.rows || []).length >= 4) {
      const rows = b.rows.filter((r) => r[0] && r[1]).map((r) => (MEANING[plain(r[0])] && NOTE.test(plain(r[1])) ? [r[0], MEANING[plain(r[0])], ...r.slice(2)] : r)), vt = short(lesson.title) + ' · ' + (clean(b.title, '') || 'words');
      { const x = rows.filter((r) => NOTE.test(plain(r[1])) && plain(r[1]).length <= 70).map((r) => plain(r[0])); if (rows.length >= 4 && x.length) console.log('NOTE instead of a meaning in', slug, x.join(', ')); }
      const cz = rows.filter((r) => r[3]); rows.forEach((r) => { if (r[3]) { const c = plain(r[3]).replace(/[★]/g, '').trim(); CZ[plain(r[0]).replace(/[★]/g, '').trim()] = c; if (!NOTE.test(plain(r[1]))) CZ[plain(r[1])] = c; } });
      if (cz.length >= 4) add(slug, lesson, b, 'flip', { area: 'vocab', title: 'Words: ' + vt, description: 'Flip the cards: English → Czech.', instructions: 'Click the card to flip it. Try to remember the Czech word first.', cards: cz.map((r) => [plain(r[0]), plain(r[3])]), body: { type: 'flip', cards: cz.map((r) => [plain(r[0]), plain(r[3])]) } });
      const pairs = rows.filter((r) => plain(r[1]).length <= 70).slice(0, 8).map((r) => [plain(r[0]), plain(r[1])]);
      if (pairs.length >= 4) add(slug, lesson, b, 'match', { area: 'vocab', title: 'Meanings: ' + vt, description: 'Match each word with its meaning.', instructions: 'Tap a word, then tap its meaning.', pairs, body: { type: 'match', pairs } });
      const gaps = rows.filter((r) => r[2] && !/[\/()]/.test(r[0])).map((r) => { const w = plain(r[0]), s = plain(r[2]); const re = new RegExp('\\b' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b', 'i'); return re.test(s) ? { text: s.replace(re, '___'), answer: [w], hint: plain(r[1]) } : null; }).filter((g) => g && g.text.split(/\s+/).length >= 5);
      if (gaps.length >= 4) add(slug, lesson, b, 'gap', { area: 'vocab', title: 'Words in sentences: ' + vt, description: 'Type the missing word.', instructions: 'Type the missing word. The hint is its meaning.', items: gaps, body: { type: 'gap', items: gaps } });
    }
  }
}
const ids = Object.keys(out);
const js = '/* GENERATED by tools/lift/lift.js from the digital lessons. Do not edit by hand. ' + ids.length + ' standalone exercises. */\n(function () {\nconst ADD = ' + JSON.stringify(out, null, 1) + ';\nObject.assign(window.EXERCISES, ADD);\n})();\n';
fs.writeFileSync(path.join(ROOT, 'practice/exercises-lifted.js'), js);
/* Czech help: words and meanings get the Czech word from the lesson table; the example sentences are translated by hand in sentences-cz.tsv (English TAB Czech) */
{
  const cv = { window: {} }; cv.window.window = cv.window; vm.createContext(cv); vm.runInContext(fs.readFileSync(path.join(ROOT, 'practice/cz-tr.js'), 'utf8').replace(/^window\./m, 'window.'), cv);
  const T = cv.window.CZ_TR || {}, miss = [];
  for (const e of Object.values(out)) if (e.type === 'gap') for (const i of e.items) if (!T[i.text] && !miss.includes(i.text)) miss.push(i.text);
  const tr = {}; fs.readFileSync(path.join(__dirname, 'sentences-cz.tsv'), 'utf8').split('\n').filter(Boolean).forEach((l) => { const [a, b] = l.split('\t'); tr[a] = b; });
  const lacking = miss.filter((m) => !tr[m]); if (lacking.length) throw new Error('No Czech in sentences-cz.tsv for: ' + lacking.join(' | '));
  miss.forEach((m) => { CZ[m] = tr[m]; });
  const keep = {}; Object.keys(CZ).forEach((k) => { if (!T[k] && CZ[k]) keep[k] = CZ[k]; });
  fs.writeFileSync(path.join(ROOT, 'practice/cz-tr-lifted.js'), '/* GENERATED by tools/lift/lift.js. Czech lines for the exercises lifted from lessons. Loads after cz-tr.js. */\nwindow.CZ_TR = Object.assign(window.CZ_TR || {}, ' + JSON.stringify(keep, null, 1) + ');\n');
}
const by = {}; ids.forEach((k) => { by[out[k].type] = (by[out[k].type] || 0) + 1; }); console.log(ids.length, by);
