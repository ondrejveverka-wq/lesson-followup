/* Exercises and listenings written for the learning roads of the smaller grammar topics (28 Dec 2026).
   Source: the files …-exercises.txt and …-listenings.txt here (edit only those). Run:  node tools/roads/build.js  then node tools/explain-build.js and the three builds in CLAUDE.md.
   Writes practice/exercises-roads.js, practice/cz-tr-roads.js (Czech under the sentences) and tools/explain/16-roads.txt (the one-line reasons).
   Exercise:  # name | type | level | topic | title | Czech title | instruction, then one line per question:
     quiz    question | right | wrong | wrong | Czech | reason | Czech reason
     gap     text with ___ | answer; answer | Czech | reason | Czech reason       (write: the same, with the sentence to change first)
     quiz with two or four options: one field fewer or more, the wrong ones after the right one
     dialogue  Name: text with {answer/answer} | Czech | reason | Czech reason   (one gap in a line; a line without a gap has only the Czech; - as Name = no name)
     circle  text with {right/wrong/wrong} | Czech | reason | Czech reason        order: the sentence | Czech | reason | Czech reason
   Reading (…-readings.txt): # name | level | topic | title | Czech title | instruction, then p: paragraph, ? question | right | wrong | wrong | Czech | reason | Czech reason, w word|other form | meaning | example | Czech
   Listening: # name | level | topic | title | Czech title | description, then before:, Name/voice: text, ? question (as quiz, 2 to 4 options),
   an option can be a picture: pic:1f511 a key (file in practice/img/tw, then its name for results and screen readers),
   same: name of an exercise, instead of the Name/voice lines: the same recording and text with new questions (tools/roads/9-reused-listenings.txt),
   join: name-of-the-file exercise exercise ...: several short recordings of the site one after another (made by tools/audio/join.sh), for exam parts with five short conversations,
   choices: up to 8 answers, then > question | number of the right one | Czech | reason | Czech reason,
   = question to type a short answer | answer; answer | Czech | reason | Czech reason, w word | meaning | example | Czech, ask: */
/* Hidden exercises (1 Jan 2027): a name that starts with hid-, in a file with "hidden" in its name. They are the checks and tests of the big roads (tools/ways). They go to tools/ways/hidden.json and get a page of their own,
   but no list, search, count, sitemap or Next button knows them, so a student never meets the questions before the check. */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '../..'), read = (kind) => fs.readdirSync(__dirname).filter((f) => f.endsWith(kind + '.txt')).sort().flatMap((f) => fs.readFileSync(path.join(__dirname, f), 'utf8').split('\n'));
const out = {}, cz = {}, why = [], titles = {}, scripts = {};
const die = (m) => { throw new Error('tools/roads: ' + m); };
const cut = (l, n) => { const p = l.split(/\s*\|\s+|\s+\|\s*/).map((x) => x.trim()); if (p.length !== n || p.some((x) => !x)) die(`${n} fields expected, ${p.length} found: ${l}`); return p; };
const tr = (en, cs) => { if (cz[en] && cz[en] !== cs) die('two Czech lines for: ' + en); cz[en] = cs; };
const forms = (s) => s.split(/\s*;\s*/).flatMap((x) => (x.includes('’') ? [x, x.replace(/’/g, "'")] : [x])).filter((x, i, a) => a.indexOf(x) === i);
const AREA = { 'Diplomatic English': 'vocab', 'Telling the time': 'vocab', 'Days, months and dates': 'vocab', 'Clothes': 'vocab' }; /* topics that are not grammar */
/* a recording that another exercise of the site already has (line "same: its-name") */
let others;
function site(name) {
  if (!others) {
    const vm = require('vm'), box = { window: { EXERCISES: {} } }; box.window.window = box.window; vm.createContext(box.window);
    const dir = path.join(ROOT, 'practice');
    for (const m of fs.readFileSync(path.join(dir, 'play.html'), 'utf8').matchAll(/src="(exercises[^"?]*\.js)/g)) if (m[1] !== 'exercises-roads.js') vm.runInContext(fs.readFileSync(path.join(dir, m[1]), 'utf8'), box.window);
    others = box.window.EXERCISES;
  }
  return others[name];
}
let k = '', e = null;
for (const l of read('exercises')) {
  if (!l.trim()) continue;
  if (l.startsWith('# ')) {
    const [name, type, level, topic, title, czTitle, ins] = cut(l.slice(2), 7); k = name; if (out[k]) die('twice: ' + k);
    e = out[k] = { type, level, pack: topic, area: AREA[topic] || 'grammar', tags: [AREA[topic] || 'grammar', topic.toLowerCase()], title, description: ins, instructions: ins, ...(/in text order/.test(ins) ? { shuffle: false } : {}), /* one story told in sentences: never mixed up */ ...(type === 'dialogue' ? { lines: [], n: 0 } : { items: [] }) }; titles[title] = czTitle; continue;
  }
  const i = (e.items || []).length; let it, c, w, v;
  if (e.type === 'dialogue') {
    const gap = /\{[^}]+\}/.test(l), p = cut(l, gap ? 4 : 2), m = p[0].match(/^([^:]{1,20}): (.+)$/); if (!m || (p[0].match(/\{/g) || []).length > 1) die('a line of a conversation is Name: text, with one gap: ' + l);
    const t = m[2].replace(/\{([^}]+)\}/, (_, a) => '{' + a.split('/').flatMap((x) => forms(x)).join('|') + '}');
    e.lines.push([m[1], t]); tr(t, p[1]); if (gap) why.push([k, 'd' + e.n++, p[2], p[3]].join('|')); continue;
  }
  if (e.type === 'quiz') { const n = Math.min(Math.max(l.split(/\s*\|\s+|\s+\|\s*/).length, 6), 8), p = cut(l, n); it = { q: p[0], options: p.slice(1, n - 3), answer: 0 }; [c, w, v] = p.slice(n - 3); tr(p[0], c); }
  else if (e.type === 'gap') { const p = cut(l, 5); it = { text: p[0], answer: forms(p[1]) }; [c, w, v] = p.slice(2); tr(p[0], c); }
  else if (e.type === 'write') { const p = cut(l, 5); it = { prompt: p[0], answer: forms(p[1]) }; [c, w, v] = p.slice(2); tr(p[0], c); }
  else if (e.type === 'circle') { const p = cut(l, 4); it = { text: p[0].replace(/\{([^}]+)\}/, (m, o) => '{' + o.split('/').join('|') + '}') }; if (!/\{[^|}]+\|/.test(it.text)) die('no choice in ' + l); [c, w, v] = p.slice(1); tr(it.text, c); }
  else if (e.type === 'order') { const p = cut(l, 4); const [t, ...alt] = p[0].split(/\s*;\s*/); it = { text: t, ...(alt.length ? { alt } : {}), hint: p[1] }; [c, w, v] = p.slice(1); }
  else die('type ' + e.type);
  e.items.push(it); why.push([k, i, w, v].join('|'));
}
for (const l of read('listenings')) {
  if (!l.trim()) continue;
  let m;
  if (l.startsWith('# ')) {
    const [name, level, topic, title, czTitle, desc] = cut(l.slice(2), 6); k = name; if (out[k]) die('twice: ' + k);
    e = out[k] = { type: 'listen', level, pack: / exam practice$| for Schools$/.test(topic) ? topic : 'Listening: everyday situations', area: 'other', tags: ['listening', topic.toLowerCase()], title, description: desc, audio: `audio/${k}.mp3`, before: '', speakers: [], lines: [], items: [], words: [], ask: '' }; titles[title] = czTitle; scripts[k] = [];
  } else if ((m = l.match(/^same: (\S+)$/))) { const s = out[m[1]] || site(m[1]); if (!s || !s.audio) die('no recording to reuse: ' + m[1]); e.audio = s.audio; e.speakers = s.speakers; e.lines = s.lines; delete scripts[k]; }
  else if ((m = l.match(/^join: (\S+) (.+)$/))) { const S = m[2].split(' ').map((x) => out[x] || site(x) || die('no recording to join: ' + x)); e.audio = `audio/${m[1]}.mp3`; if (!fs.existsSync(path.join(ROOT, 'practice', e.audio))) die('make it first: tools/audio/join.sh ' + l.slice(6)); e.speakers = [...new Set(S.flatMap((x) => x.speakers))]; e.lines = S.flatMap((x) => x.lines); delete scripts[k]; }
  else if ((m = l.match(/^(before|ask): (.+)$/))) e[m[1]] = m[2];
  else if (l.startsWith('? ')) { const n = Math.min(Math.max(l.split(/\s*\|\s+|\s+\|\s*/).length, 6), 8), p = cut(l.slice(2), n); why.push([k, e.items.length, p[n - 2], p[n - 1]].join('|')); e.items.push({ q: p[0], options: p.slice(1, n - 3), answer: 0 }); tr(p[0], p[n - 3]); }
  else if (l.startsWith('choices: ')) { /* written in the order of the speakers, so they are mixed here, always the same way for one exercise */
    const w = l.slice(9).split(' | ').map((x) => x.trim()); let r = [...(k + e.items.length)].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
    e.raw = w; e.choices = w.slice(); for (let i = w.length - 1; i > 0; i--) { r = (Math.imul(r, 1103515245) + 12345) >>> 0; const j = (r >>> 16) % (i + 1); [e.choices[i], e.choices[j]] = [e.choices[j], e.choices[i]]; }
  }
  else if (l.startsWith('> ')) { const p = cut(l.slice(2), 5), a = Number(p[1]) - 1; if (!e.raw || !e.raw[a]) die('no such choice: ' + l); why.push([k, e.items.length, p[3], p[4]].join('|')); e.items.push({ q: p[0], options: e.choices, answer: e.choices.indexOf(e.raw[a]) }); tr(p[0], p[2]); }
  else if (l.startsWith('= ')) { const p = cut(l.slice(2), 5); why.push([k, e.items.length, p[3], p[4]].join('|')); e.items.push({ q: p[0], type: 'text', answer: forms(p[1]) }); tr(p[0], p[2]); }
  else if (l.startsWith('w ')) e.words.push(cut(l.slice(2), 4));
  else if ((m = l.match(/^(\S+)\/([fm]\d): (.+)$/))) { if (!e.speakers.includes(m[1])) e.speakers.push(m[1]); e.lines.push([m[1], m[3]]); scripts[k].push([m[2], m[3]]); }
  else die('what is this: ' + l);
}
for (const l of read('readings')) {
  if (!l.trim()) continue;
  if (l.startsWith('# ')) {
    const [name, level, topic, title, czTitle, desc] = cut(l.slice(2), 6); k = name; if (out[k]) die('twice: ' + k);
    e = out[k] = { type: 'story', exam: true, level, pack: topic, area: 'other', tags: ['reading', topic.toLowerCase()], title, description: desc, instructions: desc, pages: [[]], gloss: {}, items: [] }; titles[title] = czTitle;
  } else if (l.startsWith('p: ')) e.pages[0].push(l.slice(3));
  else if (l.startsWith('w ')) { const [w, ...g] = cut(l.slice(2).replace(/(\S)\|(\S)/g, '$1\u0001$2'), 4); e.gloss[w.replace(/\u0001/g, '|')] = g; }
  else if (l.startsWith('? ')) { /* the options keep their order on the page, so the right one is moved here */
    const p = cut(l.slice(2), 7), i = e.items.length, at = (i * 2 + k.length) % 3, o = p.slice(2, 4); o.splice(at, 0, p[1]); why.push([k, i, p[5], p[6]].join('|')); e.items.push({ q: p[0], options: o, answer: at, cz: p[4] }); tr(p[0], p[4]);
  } else die('what is this: ' + l);
}
for (const x of Object.values(out)) { delete x.n; delete x.choices; delete x.raw; }
/* a quoted piece in a reason of a listening must be in the recording, word for word */
const flat = (s) => s.toLowerCase().replace(/[^a-z0-9’' ]+/g, ' ').replace(/['’]/g, '').replace(/\s+/g, ' ').trim();
for (const x of why) { const [n, , w] = x.split('|'); if (out[n].type !== 'listen') continue; const all = flat(out[n].lines.map((y) => y[1]).join(' ')); for (const q of w.matchAll(/“([^”]+)”/g)) if (!/^Would you mind/.test(q[1]) && !all.includes(flat(q[1]))) die(`${n}: not in the recording: ${q[1]}`); }
/* picture answers: the file must be there and every picture needs its name */
for (const [n, x] of Object.entries(out)) for (const it of x.items || []) for (const o of it.options || []) if (/^pic:/.test(o)) { const m = o.match(/^pic:(\S+) (.+)$/); if (!m || !fs.existsSync(path.join(ROOT, 'practice/img/tw', m[1] + '.svg'))) die(`${n}: no such picture: ${o}`); }
module.exports = { scripts };
const isHid = (k) => k.startsWith('hid-');
for (const f of fs.readdirSync(__dirname).filter((x) => x.endsWith('.txt'))) for (const m of fs.readFileSync(path.join(__dirname, f), 'utf8').matchAll(/^# (\S+)/gm)) if (isHid(m[1]) !== f.includes('hidden')) die(`${m[1]} in ${f}: a hidden exercise starts with hid- and lives in a file with "hidden" in its name`);
if (require.main === module) {
  const W = (f, s) => fs.writeFileSync(path.join(ROOT, f), s);
  /* the hidden ones, each with its own Czech lines and reasons */
  const hid = {}, whyH = why.filter((x) => isHid(x)), words = (v, add) => { if (typeof v === 'string') add(v); else if (v && typeof v === 'object') Object.values(v).forEach((x) => words(x, add)); };
  for (const n of Object.keys(out).filter(isHid)) {
    const own = {}; words(out[n], (t) => { if (cz[t]) own[t] = cz[t]; });
    hid[n] = { ex: out[n], cz: own, why: whyH.filter((x) => x.startsWith(n + '|')).map((x) => { const [, at, en, cs] = x.split('|'); return [/^\d+$/.test(at) ? +at : at, en, cs]; }) };
  }
  const only = new Set(), shown = Object.entries(out).filter(([n]) => !isHid(n)); words(shown.map((x) => x[1]), (t) => only.add(t));
  for (const t of Object.keys(cz)) if (!only.has(t) && Object.values(hid).some((h) => t in h.cz)) delete cz[t];
  for (const n of Object.keys(hid)) delete out[n];
  why.splice(0, why.length, ...why.filter((x) => !isHid(x)));
  W('tools/ways/hidden.json', JSON.stringify(hid, null, 1) + '\n');
  W('practice/exercises-roads.js', '/* GENERATED by tools/roads/build.js from the text files next to it. Do not edit by hand. */\n(function () {\nconst ADD = ' + JSON.stringify(out, null, 1) + ';\nObject.assign(window.EXERCISES, ADD);\n})();\n');
  W('practice/cz-tr-roads.js', '/* GENERATED by tools/roads/build.js. Czech lines of its exercises. Loads after the other cz-tr files and adds to them. */\nwindow.CZ_TR = Object.assign(window.CZ_TR || {}, ' + JSON.stringify(cz, null, 1) + ');\n');
  W('tools/explain/16-roads.txt', why.join('\n') + '\n');
  W('assets/cz-ui-roads.js', '/* GENERATED by tools/roads/build.js: Czech titles of its exercises */\n(window.LF_CZ_D = window.LF_CZ_D || []).push(' + JSON.stringify(titles) + ');\n');
  console.log(Object.keys(out).length, 'exercises and', Object.keys(hid).length, 'hidden ones,', why.length, 'reasons,', Object.keys(cz).length, 'Czech lines');
}
