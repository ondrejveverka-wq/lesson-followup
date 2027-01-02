/* The big roads (1 Jan 2027): practice/road-<id>.html and practice/ways/<id>.json from the text files tools/ways/<id>.txt. Called by tools/seo/build.js.
   A road file (see b1.txt for a whole example). Everything a student reads is "English | Czech"; *word* in a card is marked.
     # id | level or exam | B1 | From A2 to B1 | Czech          the head, then
     lead: English | Czech                                       what it is, shown before the first practice
     = name | Czech | what you can do after it | Czech | words   one stage (an exam road: one round)
     soon: what comes | Czech                                    a stage that is not written yet (no practices)
     - name | Czech                                              one practice, about ten minutes, then
       kind: read or listen                                      (nothing = grammar)
       topic: topic-present-simple.html                          the article with the whole explanation
       short: Be or do?                                          two or three words for the map
       r: rule | Czech      x: example | Czech                   the card
       learn: slug slug     use: what it trains | Czech | slug slug
     check: hid-slug hid-slug                                    the last practice of the stage, 12 new questions, hidden exercises (tools/roads/…hidden…)
   Only on an exam road (its stages are called rounds):
     pass: 44 | 55                                               points to pass | our goal
     date: 2027-05-03 | 3 May 2027 | 3. května 2027              the first day of the exam; "date: own" = the student types it
     part: 3 | Short answers | Krátké odpovědi | 16 | les-mat-3 | slug slug     one part of the exam: points, its lesson, its practice sets (- = none)
           8 = Listening 1 = Poslech 1 | ...                         the same, when the exam counts its listening parts from 1 again
     test: own-1 | Our test | Náš test | 40 70 | hid-slug hid-slug ...          one hidden exercise for each part, in order; minutes for listening and for reading (0 0 = no clock)
     official: spring-2024 | Spring 2024 | Jaro 2024 | https://...              a real test somewhere else, the student types the points in
     day: what | Czech | text | Czech                            what the exam day looks like
     a practice can have, instead of learn:
       lesson: les-mat-3                                         a fixed part: the lesson, its easy and exam task, then the sets of learn: (no card needed; short: Part 3)
       weak: 1                                                   the weakest part (2 = the second one ...): its lesson the first time, then its sets
       take: check                                               a test, for example the first check
       words: words-weather                                      ten words by theme: the card comes from the list (words-b1.txt), its two exercises by themselves
       long: 1                                                   only in the long round (10 practices), the student chooses the length (way.js, fit); always with a mark:
       mix: 3                                                    with weak: how many older exercises are repeated (nothing = 1)
       mark: 11                                                  its number in the saved progress. Needed for a practice added to a round later (11, 12 ...): the others keep theirs
   <id>-warm.txt (if there is one) = the one-minute warm-up about the test, one line for each part, see maturita-warm.txt.
     check: own-1                                                the round ends with a test
   Lessons are in tools/ways/*-lessons.txt: # id | level | title | Czech, then want: how: trap: (English | Czech), together: text, step: question | answer | Czech, easy: and exam: a hidden exercise.
   A recording that does not exist yet (practice/audio) is left out by itself: the lesson goes on without it and a test offers only the reading half.
   The build stops on a missing exercise, one used twice, a check that is not hidden, or a line without Czech. */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const PARTS = { 'Grammar': ['Gramatika', 'gram'], 'New words': ['Nová slova', 'words'], 'Reading': ['Čtení', 'book'], 'Listening': ['Poslech', 'ear'], 'Spelling': ['Pravopis', 'pen'], 'Change the word': ['Změň slovo', 'word'], 'Rewrite the sentence': ['Přepiš větu', 'sent'], 'Words by theme': ['Slovíčka podle témat', 'words'], 'Phrasal verbs': ['Frázová slovesa', 'words'], 'Words that go together': ['Slova, která patří k sobě', 'words'] };
function parse(file) {
  const R = { st: [], parts: [], tests: [], off: [], day: [] }; let st = null, p = null, no = 0;
  const die = (m) => { throw new Error(`${path.basename(file)} line ${no}: ${m}`); };
  const cut = (s, n) => { const a = s.split(/\s*\|\s*/).map((x) => x.trim()); if (a.length !== n || a.some((x) => !x)) die(`${n} fields expected: ${s}`); return a; };
  for (const raw of fs.readFileSync(file, 'utf8').split('\n')) {
    no++; const l = raw.trim(); if (!l) continue; let m;
    if (l.startsWith('# ')) { const [id, kind, lv, n, c] = cut(l.slice(2), 5); if (!/^[a-z0-9-]+$/.test(id)) die('bad id'); Object.assign(R, { id, kind, lv, n, c }); }
    else if (l.startsWith('= ')) { const [n, c, can, canC, w] = cut(l.slice(2), 5); R.st.push(st = { n, c, can, canC, w, p: [] }); p = null; }
    else if (l.startsWith('- ')) { const [n, c] = cut(l.slice(2), 2); st.p.push(p = { n, c, k: 'gram', r: [], x: [], l: [] }); }
    else if ((m = l.match(/^(\w+): (.+)$/))) {
      const [, k, v] = m, on = () => p || die(k + ' before a practice');
      if (k === 'lead') R.lead = cut(v, 2);
      else if (k === 'soon') st.soon = cut(v, 2);
      else if (k === 'pass') R.pass = cut(v, 2).map(Number);
      else if (k === 'date') R.date = v === 'own' ? ['own'] : cut(v, 3);
      else if (k === 'part') { const [no_, n, c, pt, les, sets] = cut(v, 6), [nr, lb, lc] = no_.split(/\s*=\s*/); if (+nr !== R.parts.length + 1 || (lb && !lc)) die('parts go 1, 2, 3'); R.parts.push({ n, c, ...(lb ? { lb, lc } : {}), pt: +pt, les: les === '-' ? '' : les, l: sets === '-' ? [] : sets.split(/\s+/) }); }
      else if (k === 'test') { const [id, n, c, m, l] = cut(v, 5); R.tests.push({ id, n, c, m: m.split(/\s+/).map(Number), l: l.split(/\s+/) }); }
      else if (k === 'official') { const [id, n, c, u] = cut(v, 4); R.off.push({ id, n, c, u }); }
      else if (k === 'day') R.day.push(cut(v, 4));
      else if (k === 'weak') Object.assign(on(), { k: 'weak', w: +v });
      else if (k === 'lesson') on().L = v;
      else if (k === 'long') on().g = 1;
      else if (k === 'mix') on().mix = +v;
      else if (k === 'mark') { if (!(+v > 10)) die('mark: a number over 10'); on().m = +v; }
      else if (k === 'words') { const w = wordList(v) || die('no word list ' + v); Object.assign(on(), { wd: 1, l: [v + '-quiz', v + '-gap'] }); w.forEach((x) => p.r.push([`*${x[0]}*`, x[1]])); w.slice(0, 2).forEach((x) => p.x.push([x[2].replace(/\{(.+)\}/, '*$1*'), x[3]])); }
      else if (k === 'take') Object.assign(on(), { k: 'test', T: v });
      else if (k === 'check' && R.parts.length) { st.p.push({ n: 'Test', c: 'Test', k: 'check', r: [], x: [], l: [], T: v }); p = null; }
      else if (k === 'check') { st.p.push({ n: 'Check', c: 'Kontrola', k: 'check', r: [], x: [], l: v.split(/\s+/) }); p = null; }
      else if (k === 'kind') on().k = /^(read|listen)$/.test(v) ? v : die('kind is read or listen');
      else if (k === 'topic') on().t = v;
      else if (k === 'short') on().sh = v;
      else if (k === 'r' || k === 'x') on()[k].push(cut(v, 2));
      else if (k === 'learn') on().l = v.split(/\s+/);
      else if (k === 'use') { const [n, c, s] = cut(v, 3); on().u = [n, c]; p.us = s.split(/\s+/); }
      else die('what is ' + k);
    } else die('what is this: ' + l);
  }
  return R;
}
const wordList = (id) => { const t = ['words-a2.txt', 'words-b1.txt', 'words-b2.txt', 'words-c1.txt'].map((f) => fs.readFileSync(path.join(__dirname, f), 'utf8')).join('\n').split(/^# /m).find((x) => x.startsWith(id + ' |')); return t && t.trim().split('\n').slice(1).filter((l) => l.trim()).map((l) => l.split(/\s*\|\s*/)); };
/* the warm-up: [{ d: what you get, s: [right way to start, wrong, wrong], y: why }], each [English, Czech] */
function warm(id, n) {
  const f = path.join(__dirname, id + '-warm.txt'); if (!fs.existsSync(f)) return null;
  const L = fs.readFileSync(f, 'utf8').split('\n').filter((l) => l.trim() && !l.startsWith('//')).map((l, i) => { const a = l.split(/\s*\|\s*/).map((x) => x.trim()); if (a.length !== 11 || +a[0] !== i + 1 || a.some((x) => !x)) throw new Error(`${id}-warm.txt, part ${i + 1}: 11 fields, parts in order`); return { d: [a[1], a[2]], s: [[a[3], a[4]], [a[5], a[6]], [a[7], a[8]]], y: [a[9], a[10]] }; });
  if (L.length !== n) throw new Error(`${id}-warm.txt: ${n} parts needed`); return L;
}
/* the lessons about one part of an exam */
function lessons() {
  const L = {};
  for (const f of fs.readdirSync(__dirname).filter((x) => x.endsWith('-lessons.txt'))) { let o = null;
    fs.readFileSync(path.join(__dirname, f), 'utf8').split('\n').forEach((raw, i) => {
      const l = raw.trim(), die = (m) => { throw new Error(`${f} line ${i + 1}: ${m}`); }; if (!l || l.startsWith('//')) return;
      if (l.startsWith('# ')) { const a = l.slice(2).split(/\s*\|\s*/); if (a.length !== 4) die('# id | level | title | Czech'); L[a[0]] = o = { n: a[2], c: a[3], want: [], how: [], trap: [], step: [] }; return; }
      const m = l.match(/^(want|how|trap|step|together|easy|exam): (.+)$/); if (!m || !o) die('what is this: ' + l);
      const a = m[2].split(/\s*\|\s*/); if (m[1] === 'step' ? a.length !== 3 : /^(want|how|trap)$/.test(m[1]) && a.length !== 2) die('a field is missing');
      if (Array.isArray(o[m[1]])) o[m[1]].push(a); else o[m[1]] = m[2];
    }); }
  for (const k in L) for (const x of ['want', 'how', 'trap', 'step', 'together', 'easy', 'exam']) if (!L[k][x] || !L[k][x].length) throw new Error(`lesson ${k} has no ${x}:`);
  return L;
}
/* way.css is written plainly; here every rule gets the long prefix and !important that the shared styles of Practice make necessary */
function css(src) {
  const P = 'html:not(#z):not(#z):not(#y) body[data-sec] ';
  const one = (sel, body) => sel.split(',').map((x) => { x = x.trim(); return x.startsWith('dark') ? x.replace(/^dark/, 'html.ecb-night:not(#z):not(#z):not(#y) body[data-sec]') : P + x; }).join(',') + '{' + body.split(';').filter((x) => x.trim()).map((d) => { const [, k, v] = d.match(/^\s*([\w-]+)\s*:\s*([\s\S]+)$/); return k.startsWith('--') ? `${k}:${v}` : `${k}:${v}!important` + (k === 'color' ? `;-webkit-text-fill-color:${v}!important` : ''); }).join(';') + '}';
  return '/* GENERATED by tools/ways/build.js from tools/ways/way.css. Do not edit by hand. */\n' + src.replace(/\/\*[\s\S]*?\*\//g, '').split('\n').filter((l) => l.trim()).map((l) => { const m = l.trim().match(/^(@media[^{]+)\{(.*)\}$/); const rules = (t) => t.replace(/([^{}]+)\{([^{}]*)\}/g, (_, a, b) => one(a, b)); return m ? `${m[1]}{${rules(m[2])}}` : rules(l); }).join('\n') + '\n';
}
module.exports = ({ ROOT, EX, HID, slugs, TOPIC, W, page, plain, esc, json, WHY }) => {
  /* the Czech titles the site already has (assets/cz-ui-*.js) */
  const CZ = {}, box = { window: { LF_CZ_D: [] } }; vm.createContext(box);
  for (const f of fs.readdirSync(path.join(ROOT, 'assets')).filter((x) => /^cz-ui-.*\.js$/.test(x))) vm.runInContext(fs.readFileSync(path.join(ROOT, 'assets', f), 'utf8'), box);
  box.window.LF_CZ_D.forEach((d) => Object.assign(CZ, d)); const czOf = (t) => (typeof CZ[t] === 'string' ? CZ[t] : '');
  W('practice/way.css', css(fs.readFileSync(path.join(__dirname, 'way.css'), 'utf8')));
  /* listenings that are written but wait for their recording (tools/roads/*.wait.txt): a road may name them already, they join by themselves once they are on the site */
  const wait = new Set(fs.readdirSync(path.join(ROOT, 'tools/roads')).filter((x) => x.endsWith('.wait.txt')).flatMap((x) => [...fs.readFileSync(path.join(ROOT, 'tools/roads', x), 'utf8').matchAll(/^# ([a-z0-9-]+)/gm)].map((m) => m[1]))), late = (k) => wait.has(k) && !EX[k];
  const LES = lessons(), sound = (k) => !(EX[k] && EX[k].audio) || fs.existsSync(path.join(ROOT, 'practice', EX[k].audio));
  const useful = require('./useful.js')(EX, slugs, TOPIC), all = new Set(slugs), made = [], cards = {};
  for (const f of fs.readdirSync(__dirname).filter((x) => /^[a-z0-9-]+\.txt$/.test(x) && fs.readFileSync(path.join(__dirname, x), 'utf8').startsWith('# ') && /^# \S+ \| (level|exam) \|/.test(fs.readFileSync(path.join(__dirname, x), 'utf8'))).sort()) {
    const R = parse(path.join(__dirname, f)), used = new Set(), names = {}, die = (m) => { throw new Error(`tools/ways/${f}: ${m}`); };
    if (!R.lead) die('no lead');
    /* exam roads: parts, lessons, tests */
    const hidden = (k, w) => { if (!(k in HID)) die(`${w}: no hidden exercise ${k}`); return k; }, tid = new Set([...R.tests, ...R.off].map((t) => t.id)), les = {};
    const useLes = (id) => { const x = LES[id]; if (!x) die('no lesson ' + id); les[id] = { ...x, easy: sound(hidden(x.easy, id)) ? x.easy : '', exam: sound(hidden(x.exam, id)) ? x.exam : '' }; names[x.easy] = plain(EX[x.easy].title); names[x.exam] = plain(EX[x.exam].title); };
    R.parts.forEach((p, i) => {
      if (!(p.pt > 0)) die('points of part ' + (i + 1));
      if (p.les) useLes(p.les);
      p.l = p.l.filter((k) => !late(k)).filter((k) => { if (!all.has(k) && !(k in HID)) die('no exercise ' + k); if (used.has(k)) die('used twice: ' + k); used.add(k); names[k] = plain(EX[k].title); return sound(k); });
      if (!p.l.length && !p.les) die(`part ${i + 1} has no lesson and no sets`);
    });
    R.st.forEach((s) => s.p.forEach((p) => { if (p.T || p.k === 'check') return; const n = p.l.length; p.l = p.l.filter((k) => !late(k)); if (p.us) { p.us = p.us.filter((k) => !late(k)); if (!p.us.length) { delete p.us; delete p.u; } } if (n && !p.l.length) p.late = 1; }));
    R.tests.forEach((t) => {
      if (t.l.length !== R.parts.length) die(`test ${t.id}: one exercise for each of the ${R.parts.length} parts`); t.l.forEach((k) => hidden(k, 'test ' + t.id));
      const P = t.l.map((k) => { const e = EX[k], w = WHY(k) || [], first = Array.isArray((w[0] || [])[0]) ? w[0] : w, cz = HID[k].cz || {};
        const why = Array.isArray(w) ? Object.fromEntries(w.filter((x) => Array.isArray(x)).map((x) => [x[0], [x[1], x[2]]])) : {};
        return { t: plain(e.title).replace(/^[^,:]+, /, ''), d: e.before || e.instructions, ty: e.type, ...(e.type === 'listen' ? { au: sound(k) ? e.audio : '', w: e.lines } : {}), ...(e.pages ? { pg: e.pages.flat(), sp: !!e.split } : {}), it: e.items.map((x, j) => ({ q: x.q || x.text, ...(x.options ? { o: x.options, a: x.answer } : { a: [].concat(x.answer) }), ...(why[j] ? { y: why[j] } : {}), ...(x.cz || cz[x.q || x.text] ? { c: x.cz || cz[x.q || x.text] } : {}) })) }; });
      P.forEach((p, i) => p.it.forEach((x, j) => { if (!x.y) die(`test ${t.id}, part ${i + 1}, question ${j + 1}: no reason`); }));
      t.q = P.map((p) => p.it.length); t.ls = P.map((p) => (p.ty === 'listen' ? 1 : 0)); t.ok = P.every((p) => p.ty !== 'listen' || p.au) ? 1 : 0; delete t.l;
      W(`practice/ways/${R.id}-${t.id}.json`, JSON.stringify({ p: P }));
    });
    const WARM = R.parts.length ? warm(R.id, R.parts.length) : null;
    R.st.forEach((s, i) => {
      let n = 0; const seen = new Set(); s.p.forEach((p, j) => { if (!p.m && ++n !== j + 1) p.m = n; const m = p.m || n; if (seen.has(m)) die(`round ${i + 1}: two practices with the mark ${m}`); seen.add(m); const q = R.parts.length && !p.L && p.n.match(/^Parts? (\d+)/); if (q) p.pt = +q[1]; });
      s.p.forEach((p) => { if (p.g && !(p.m > 10)) die(`round ${i + 1}: long: 1 needs a mark: (11, 12 ...), else the short round shows it too: ${p.n}`); });
      if (!s.p.length !== !!s.soon) die(`stage ${i + 1} needs practices, or a line soon:`);
      if (s.p.length && s.p[s.p.length - 1].k !== 'check') die(`stage ${i + 1} has no check`);
      s.p.forEach((p) => {
        if (p.T && !tid.has(p.T)) die('no test ' + p.T);
        if (p.k === 'weak' && !(p.w >= 1 && p.w <= R.parts.length)) die('weak: a number');
        if (p.T || p.k === 'weak') { (p.us || []).forEach((k) => { if (!all.has(k)) die('no exercise ' + k); if (used.has(k)) die('used twice: ' + k); used.add(k); names[k] = plain(EX[k].title); }); if (p.t && !fs.existsSync(path.join(ROOT, 'practice', p.t))) die('no page ' + p.t); return; }
        if (p.L) useLes(p.L); else if (p.k !== 'check' && !p.r.length) die(`no card: ${p.n}`);
        if (p.L) p.l = p.l.filter((k) => { if (!all.has(k)) die('no exercise ' + k); if (sound(k)) return true; if (used.has(k)) die('used twice: ' + k); used.add(k); return false; });
        if (p.k === 'gram' && !(p.sh && p.sh.length < 22)) die('short: two or three words for the map: ' + p.n); if (p.t && !fs.existsSync(path.join(ROOT, 'practice', p.t))) die('no page ' + p.t);
        if (!p.l.length && !p.L && !p.late) die('no exercises: ' + p.n);
        for (const k of p.l.concat(p.us || [])) {
          if (!(all.has(k) || k in HID)) die('no exercise ' + k); if (used.has(k)) die('used twice: ' + k);
          if ((k in HID) !== (p.k === 'check')) die(`${k}: only a check has hidden exercises, and only those`);
          used.add(k); names[k] = plain(EX[k].title);
        }
        if (p.k === 'check') { p.q = p.l.reduce((a, k) => a + (EX[k].items || []).length, 0); }
      });
    });
    /* the sets of a part (line part:) can be practised any time too, not only when the road picks that part */
    const partSets = new Set(R.parts.flatMap((p) => p.l));
    const skills = Object.entries(useful(R.id, new Set([...used].filter((k) => !partSets.has(k))))).filter(([, l]) => l.length).map(([n, l]) => [n, (PARTS[n] || [])[0] || '', (PARTS[n] || [])[1] || 'gram', l]);
    const extra = skills.reduce((a, s) => a + s[3].length, 0);
    skills.forEach((s) => { s[3] = s[3].map((e) => (czOf(e[1]) ? [...e, czOf(e[1])] : e)); });
    W(`practice/ways/${R.id}.json`, JSON.stringify({ skills }));
    /* which skill an exercise of the road trains, for "Most to gain" */
    const sk = {}; R.st.forEach((s) => s.p.forEach((p) => { p.l.forEach((k) => { sk[k] = p.wd ? 'Words by theme' : p.k === 'read' ? 'Reading' : p.k === 'listen' ? 'Listening' : 'Grammar'; }); (p.us || []).forEach((k) => { sk[k] = p.u[0]; }); }));
    R.parts.forEach((p, i) => { p.l.forEach((k) => { sk[k] = p.lb || 'Part ' + (i + 1); }); });
    const exam = R.parts.length ? { pass: R.pass, date: R.date, parts: R.parts, les, tests: R.tests, off: R.off, day: R.day, ...(WARM ? { warm: WARM } : {}) } : {};
    const data = { id: R.id, kind: R.kind, lv: R.lv, n: R.n, c: R.c, lead: R.lead, st: R.st, x: names, sk, extra, ...exam };
    page({ file: `road-${R.id}.html`, title: `Your ${R.lv} road \u00b7 Lesson Follow Up`, desc: plain(R.lead[0]), noindex: true,
      body: `<noscript><p>The road needs JavaScript.</p></noscript><div id="way" class="cz-skip"><h1>Your ${esc(R.lv)} road</h1><p>${esc(R.lead[0])}</p></div><link rel="stylesheet" href="way.css?v=0"><script>window.WAY=${json(data)};</script>${R.tests.length ? '<script src="way-exam.js?v=0" defer></script>' : ''}<script src="way.js?v=0" defer></script>` });
    cards[R.id] = { ...(R.pass ? { pass: R.pass[0] } : {}), n: R.id === 'b1' ? 'B1' : R.lv, r: R.kind === 'exam' ? 'Round' : 'Stage', rc: R.kind === 'exam' ? 'kolo' : 'etapa', st: R.st.map((s, i) => s.p.map((p) => (p.T ? [(R.tests.concat(R.off).find((t) => t.id === p.T) || {}).n || 'A whole test', ''] : p.k === 'check' ? [`Check of ${R.kind === 'exam' ? 'round' : 'stage'} ${i + 1}`, `Kontrola: ${R.kind === 'exam' ? 'kolo' : 'etapa'} ${i + 1}`] : p.k === 'weak' ? ['The exam part where you gain most', 'Část testu, kde získáš nejvíc'] : [p.n, p.c]).concat(p.m ? [p.m, p.g || 0] : []))) };
    made.push(`${R.id}: ${R.st.filter((s) => s.p.length).length} of ${R.st.length} stages, ${R.st.reduce((a, s) => a + s.p.length, 0)} practices, ${extra} extra`);
  }
  /* practice/roads.html: choose a road, or go on with the ones you have */
  const LEADS = { b1: ['B1', 'From A2 to B1', 'Z úrovně A2 na B1'], maturita: ['Maturita', 'The state test in English', 'Didaktický test z angličtiny'], 'a2-key': ['A2 Key', 'Cambridge, also called KET', 'Cambridge, dříve KET'], 'b1-preliminary': ['B1 Preliminary', 'Cambridge, also called PET', 'Cambridge, dříve PET'], 'b2-first': ['B2 First', 'Cambridge, also called FCE', 'Cambridge, dříve FCE'], 'c1-advanced': ['C1 Advanced', 'Cambridge, also called CAE', 'Cambridge, dříve CAE'] };
  const GOALS = [['road', 'Get to the next level', 'Dostat se na další úroveň', 'Grammar, spelling, words, reading and listening. No exam, no dates.', 'Gramatika, pravopis, slovíčka, čtení a poslech. Žádná zkouška, žádné termíny.', ['b1'], 'A2, B2, C1'], ['star', 'Pass the maturita', 'Udělat maturitu', 'Every part of the state test, one step at a time, and whole tests with your points.', 'Každá část didaktického testu krok za krokem a celé testy s tvými body.', ['maturita'], ''], ['cert', 'Get a certificate', 'Získat certifikát', 'For Cambridge exams: every part, one step at a time, and whole tests with your points.', 'Na zkoušky Cambridge: každá část krok za krokem a celé testy s tvými body.', ['a2-key', 'b1-preliminary', 'b2-first', 'c1-advanced'], 'A2 Key, B1 Preliminary, B2 First, C1 Advanced']];
  const G = GOALS.map(([ic, n, c, t, tc, ids, later]) => ({ ic, n, c, t, tc, r: ids.filter((i) => cards[i]).map((i) => [i, ...LEADS[i]]), later: later.split(', ').filter((x) => x && !ids.some((i) => cards[i] && LEADS[i][0] === x)).join(', ') }));
  page({ file: 'roads.html', title: 'Roads: step by step to B1, the maturita or a Cambridge exam \u00b7 Lesson Follow Up', desc: 'Choose a road and practise English step by step, ten minutes at a time: to B1, the maturita or a Cambridge certificate (A2 Key, B1 Preliminary, B2 First, C1 Advanced). Free, no sign-up.',
    body: `<div id="way" class="cz-skip one"><h1>Choose your road</h1><p class="lead">A road leads you step by step to one goal. Short practices of about ten minutes, and you always know what comes next.</p>${G.map((g) => `<section class="card"><h2>${esc(g.n)}</h2><p>${esc(g.t)}</p>${g.r.map((r) => `<p><a href="road-${r[0]}.html">${esc(r[1])}</a> ${esc(r[2])}</p>`).join('')}</section>`).join('')}</div><link rel="stylesheet" href="way.css?v=0"><script>window.ROADS=${json({ g: G, r: cards })};</script><script src="roads.js?v=0" defer></script>` });
  return made;
};
