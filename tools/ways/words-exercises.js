/* Word lists (tools/ways/words-b1.txt) -> two exercises for every list: choose the word (all ten), then type it (every second one, for the spelling).
   Writes tools/roads/64-words-exercises.txt. Run:  node tools/ways/words-exercises.js  then node tools/roads/build.js. */
'use strict';
const fs = require('fs'), path = require('path'), out = ['']; let L = null; const lists = [];
for (const l of fs.readFileSync(path.join(__dirname, 'words-b1.txt'), 'utf8').split('\n')) {
  if (!l.trim()) continue;
  if (l.startsWith('# ')) { const [id, lv, n, c] = l.slice(2).split(' | '); lists.push(L = { id, lv, n, c, w: [] }); continue; }
  const [w, c, x, xc] = l.split(' | '), a = x.match(/\{(.+)\}/)[1]; L.w.push({ w, c, a, q: x.replace(/\{.+\}/, '___') + ` (${c.replace(/\s*\([^)]*\)/g, '').trim()})`, xc, full: x.replace(/[{}]/g, '') });
}
/* the two wrong words are of the same kind (a verb next to verbs), so the form of the sentence does not give the answer away */
const kind = (x) => (x.c === 'účet' ? 'n' : /^\S*(t|ct)( |,|$)/.test(x.c) && /(at|et|it|ít|át|ýt|st|ct|ět|out)( |,|$)/.test(x.c) ? 'v' : /^\S*ý( |,|$)/.test(x.c) ? 'a' : 'n');
const wrong = (t, i) => { const at = (k) => t.w[(i + k) % 10], all = [3, 7, 1, 5, 9, 2, 8, 4, 6].map(at).filter((o) => o.a !== t.w[i].a); return all.filter((o) => kind(o) === kind(t.w[i])).concat(all.filter((o) => kind(o) !== kind(t.w[i]))).slice(0, 2); };
/* other right answers when the word is typed */
const ALSO = { 'neighbour': 'neighbor', 'cosy': 'cozy', 'repair': 'fix; mend', 'tidy up': 'tidy; clean up; clean', 'luggage': 'baggage', 'get off': 'get out', 'spare time': 'free time', 'quit': 'leave', 'salary': 'pay; wage', 'colleague': 'coworker', 'relative': 'relation', 'mark': 'grade', 'essay': 'composition' };
const row = (x) => `${x.xc} | ${x.full} | ${x.c} = ${x.w}`;
for (const t of lists) {
  out.push(`# ${t.id}-quiz | quiz | ${t.lv} | Words by theme | ${t.n}: choose the word | ${t.c}: vyber slovo | Choose the word that means the same as the Czech one.`);
  t.w.forEach((x, i) => out.push([x.q, x.a, ...wrong(t, i).map((o) => o.a), row(x)].join(' | ')));
  out.push('', `# ${t.id}-gap | gap | ${t.lv} | Words by theme | ${t.n}: write the word | ${t.c}: napiš slovo | Write the English word. Check the spelling.`);
  t.w.filter((_, i) => i % 2 === 0).concat(t.w[9]).forEach((x) => out.push([x.q, x.a + (ALSO[x.a] ? '; ' + ALSO[x.a] : ''), row(x)].join(' | '))); out.push('');
}
fs.writeFileSync(path.join(__dirname, '../roads/64-words-exercises.txt'), out.join('\n').trim() + '\n'); console.log(lists.length, 'lists,', lists.length * 2, 'exercises');
