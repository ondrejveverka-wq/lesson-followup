/* Makes the worksheet pictures for the topic pages (23 Dec 2026): node tools/seo/worksheet.js
   Sentences come from our own gap-fill exercises, no answers on the picture. Needs Playwright. Run it by hand, the PNG is committed. */
const fs = require('fs'), vm = require('vm'), path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const R = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8');
const ctx = { window: {} }; ctx.window.window = ctx.window; vm.createContext(ctx);
const play = R('practice/play.html');
for (const s of [...play.matchAll(/<script src="(exercises[^"?]*\.js)/g)].map((m) => m[1])) vm.runInContext('(function(window){' + R('practice/' + s) + '\n})(window)', ctx);
const EX = ctx.window.EXERCISES;
const plain = (t) => String(t || '').replace(/<[^>]*>/g, '');
const AUX = "(?:am|is|are|'m|’m|'s|’s|'re|’re)";
const HAVE = "(?:have|has|'ve|’ve|'s|’s|haven't|hasn't|haven’t|hasn’t)";
// re = what the correct answer looks like, not = words in the sentence that mean another tense
const SETS = [
  { slug: 'present-simple', title: 'Present simple', cz: 'Přítomný čas prostý', rule: 'I / you / we / they work. He / she / it works. Questions and negatives: do / does + the base verb.', legacy: true,
    file: 'present-simple-worksheet-a1-a2.png', url: 'practice/topic-present-simple.html' },
  { slug: 'present-continuous', title: 'Present continuous', cz: 'Přítomný čas průběhový', rule: 'am / is / are + verb-ing: I am working. She is working. Use it for now and around now.', url: 'practice/topic-present-continuous.html',
    re: new RegExp('^' + AUX + '\\s+(not\\s+)?(?!going\\b)\\w+ing\\b', 'i'), not: /\b(was|were|yesterday|last|ago|will|tomorrow|next|have|has|been|August|September|July|June|May|Saturday|Sunday|Monday|Tuesday|Wednesday|Thursday|Friday|tonight|going to)\b/i },
  { slug: 'present-perfect', title: 'Present perfect', cz: 'Předpřítomný čas', rule: 'have / has + past participle: I have seen it. She has finished. Use it for experience and results, with ever, never, just, already, yet, for, since.', url: 'practice/topic-present-perfect.html',
    re: new RegExp('^' + HAVE + '\\s+(not\\s+|never\\s+|already\\s+|just\\s+|ever\\s+)?(?!been\\s+\\w+ing)\\w+', 'i'), not: /\b(yesterday|ago|last (week|year|night|month)|in (19|20)\d\d|when I was)\b/i },
  { slug: 'past-simple', title: 'Past simple', cz: 'Minulý čas prostý', rule: 'Regular verbs: verb + -ed (worked). Irregular verbs change (went, saw, had). Questions and negatives: did / didn’t + the base verb.', url: 'practice/topic-past-simple.html',
    re: /^(\w+ed|went|saw|had|did|came|took|made|got|bought|ate|gave|found|told|wrote|met|ran|left|spent|woke|sat|read|began|knew|thought|wore|drove|was|were|slept|lost|paid)$/i, not: /\b(have|has|had|been|when|while|was|were|having|is|are|am)\b/i },
  { slug: 'past-perfect', title: 'Past perfect', cz: 'Předminulý čas', rule: 'had + past participle: the earlier of two past actions. When I arrived, the film had already started.', url: 'practice/topic-past-perfect.html',
    re: /^(had|hadn't|hadn’t)\s+(already\s+|never\s+|just\s+)?(?!to\b|better\b|been\s+\w+ing)\w+$/i, not: /xxxx/ },
  { slug: 'future-forms', title: 'Future forms', cz: 'Budoucí časy a vyjádření budoucnosti', rule: 'will for decisions, offers and predictions. Be going to for plans and what we can see. Present continuous for fixed arrangements.', url: 'practice/topic-future-forms.html',
    re: new RegExp("^(will|'ll|’ll|won't|won’t|" + AUX + "\\s+(not\\s+)?going to)\\s+\\w+", 'i'), not: /xxxx/ },
];
const LV = ['A1', 'A2', 'B1', 'B2', 'C1'];
const hash = (str) => [...str].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
function collect(S) {
  const gaps = [], choices = [];
  for (const [k, e] of Object.entries(EX)) {
    if (!LV.includes(e.level) || e.level === 'C1') continue;
    for (const i of e.items || []) {
      if (e.type === 'gap' && i.text && /___/.test(i.text) && /\(([^)]+)\)/.test(i.text)) {
        const a = [].concat(i.answer)[0] || ''; if (S.re.test(a) && !S.not.test(i.text) && !/\(.*(now|every|always|never|often|usually|sometimes|\d|%).*\)/i.test(i.text)) gaps.push({ t: i.text, l: e.level });
      } else if (e.type === 'quiz' && i.q && /___/.test(i.q) && i.options && i.options.length >= 2 && !i.q.includes('"')) {
        const c = i.options[i.answer]; if (c && S.re.test(c) && !S.not.test(i.q)) choices.push({ t: i.q, o: i.options, l: e.level, c });
      }
    }
  }
  const byL = (a, b) => LV.indexOf(a.l) - LV.indexOf(b.l);
  const uniq = (arr) => arr.filter((x, i) => arr.findIndex((y) => y.t === x.t) === i);
  return { gaps: uniq(gaps).sort(byL), choices: uniq(choices).sort(byL) };
}
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
(async () => {
  const { chromium } = require('playwright'); const b = await chromium.launch();
  const MAN = {};
  for (const S of SETS) {
    if (S.legacy) { MAN[S.title] = { file: S.file, level: 'A1 to A2' }; continue; }
    const { gaps, choices } = collect(S);
    const spread = (arr, n) => arr.length <= n ? arr : Array.from({ length: n }, (_, i) => arr[Math.floor(i * arr.length / n)]);
    const nG = Math.min(gaps.length, choices.length ? 7 : 12), g = spread(gaps, nG), ch = spread(choices, Math.min(choices.length, 12 - g.length));
    const used = [...g, ...ch]; if (used.length < 8) { console.log('TOO FEW', S.title, used.length); continue; }
    const ls = used.map((x) => LV.indexOf(x.l)); S.levelLabel = LV[Math.min(...ls)] === LV[Math.max(...ls)] ? LV[Math.min(...ls)] : LV[Math.min(...ls)] + '–' + LV[Math.max(...ls)];
    S.file = S.slug + '-worksheet.png'; S.level = S.levelLabel;
    let n = 0;
    const gapRows = g.map((x) => `<li><span class="n">${++n}</span><span>${esc(x.t).replace(/___/g, '<u></u>')}</span></li>`).join('');
    const chRows = ch.map((x) => { const o = x.o.slice(); const r = hash(x.t) % o.length; const rot = o.slice(r).concat(o.slice(0, r)); return `<li><span class="n">${++n}</span><span>${esc(x.t).replace(/___/g, '<u class="s"></u>')}<br><i>${rot.map((z) => esc(z)).join('  /  ')}</i></span></li>`; }).join('');
    const parts = (g.length ? `<h2>${ch.length ? 'A · ' : ''}Write the correct form of the verb in brackets.</h2><ol>${gapRows}</ol>` : '') + (ch.length ? `<h2 style="margin-top:22px">${g.length ? 'B · ' : ''}Circle the correct answer.</h2><ol>${chRows}</ol>` : '');
    const html = `<!doctype html><meta charset="utf-8"><style>
      *{box-sizing:border-box}body{margin:0;width:1240px;height:1754px;background:#FBF5E6;color:#0E1A33;font:28px/1.35 "DM Sans",Inter,Arial,sans-serif;padding:84px 96px;position:relative}
      .top{display:flex;justify-content:space-between;align-items:center;font:700 26px Georgia,serif;color:#6B4A31}.top b{color:#C9A45C;font-style:italic}
      h1{font:700 78px/1.05 Georgia,serif;margin:44px 0 6px}.cz{font:italic 34px Georgia,serif;color:#6B4A31;margin:0 0 22px}
      .lv{display:inline-block;background:#F5C842;border-radius:99px;padding:4px 20px;font-weight:700;font-size:24px;margin-left:14px;vertical-align:middle}
      .box{background:#F3E7C6;border:2px solid #D9B968;border-radius:18px;padding:18px 26px;margin:20px 0 30px;font-size:26px}
      .name{display:flex;gap:40px;font-size:24px;color:#6B4A31;margin-bottom:26px}.name span{flex:1;border-bottom:2px solid #C9A45C;padding-bottom:2px}
      h2{font-size:28px;margin:0 0 14px}ol{list-style:none;padding:0;margin:0}li i{font-size:25px;color:#6B4A31;font-style:normal;font-weight:600}li{display:flex;gap:18px;padding:10px 0;border-bottom:1.5px dashed #D9C79A}
      .n{flex:none;width:44px;height:44px;border-radius:50%;background:#0E1A33;color:#F5C842;font-weight:700;display:flex;align-items:center;justify-content:center;font-size:24px}
      u.s{width:70px}u{display:inline-block;width:190px;border-bottom:3px solid #0E1A33;text-decoration:none;margin:0 4px}
      .foot{position:absolute;left:96px;right:96px;bottom:70px;display:flex;justify-content:space-between;font-size:21px;color:#6B4A31;border-top:2px solid #D9B968;padding-top:18px}</style>
      <div class="top"><span>Lesson <b>Follow</b> Up</span><span>Free English worksheet</span></div>
      <h1>${esc(S.title)}<span class="lv">${S.level.replace('-','–')}</span></h1><p class="cz">${esc(S.cz)}</p>
      <div class="box"><b>Remember:</b> ${esc(S.rule)}</div>
      <div class="name"><span>Name:</span><span>Date:</span></div>
      ${parts}
      <div class="foot"><span>Practise online, free: lessonfollowup.com/${S.url}</span><span>© Ondřej Veverka</span></div>`;
    const pg = await b.newPage({ viewport: { width: 1240, height: 1754 } }); await pg.setContent(html); await pg.waitForTimeout(300);
    await pg.screenshot({ path: path.join(ROOT, 'assets', 'worksheets', S.file) }); await pg.pdf({ path: path.join(ROOT, 'assets', 'worksheets', S.file.replace('.png', '.pdf')), width: '1240px', height: '1754px', printBackground: true, pageRanges: '1' }); await pg.close(); MAN[S.title] = { file: S.file, level: S.level.replace('–', ' to ') }; console.log(S.file, g.length, 'gaps', ch.length, 'choices', S.level);
  }
  await b.close();
  fs.writeFileSync(path.join(ROOT, 'assets', 'worksheets', 'manifest.json'), JSON.stringify(MAN, null, 1));
})();
