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
const SETS = [{
  file: 'present-simple-worksheet-a1-a2.png', title: 'Present simple', cz: 'Přítomný čas prostý', level: 'A1–A2',
  re: /present simple|do, does|he \/ she \/ it|be or do|adverbs of frequency/i, not: /present continuous|present perfect/i,
  url: 'lessonfollowup.com/practice/topic-present-simple.html',
  rule: 'I / you / we / they work. He / she / it works. Questions and negatives: do / does + the base verb.',
}];
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
(async () => {
  const { chromium } = require('playwright'); const b = await chromium.launch();
  for (const S of SETS) {
    const keys = Object.keys(EX).filter((k) => { const e = EX[k]; return e.type === 'gap' && /^A[12]$/.test(e.level) && (S.re.test(e.pack || '') || S.re.test(plain(e.title))) && !S.not.test((e.pack || '') + ' ' + plain(e.title)); }).sort();
    const pool = keys.map((k) => EX[k].items.filter((i) => i.text && /___/.test(i.text) && /\((?!now|every|your|almost|always|never|often|usually|sometimes|\d)[a-z]+( [a-z]+)?\)/i.test(i.text) && !/doing|%|\bnow\b/.test(i.text)).map((i) => i.text));
    const picked = []; for (let r = 0; picked.length < 14 && r < 8; r++) for (const p of pool) if (p[r] && picked.length < 14 && !picked.includes(p[r])) picked.push(p[r]);
    const rows = picked.map((t, i) => `<li><span class="n">${i + 1}</span><span>${esc(t).replace(/___/g, '<u></u>')}</span></li>`).join('');
    const html = `<!doctype html><meta charset="utf-8"><style>
      *{box-sizing:border-box}body{margin:0;width:1240px;height:1754px;background:#FBF5E6;color:#0E1A33;font:28px/1.35 "DM Sans",Inter,Arial,sans-serif;padding:84px 96px;position:relative}
      .top{display:flex;justify-content:space-between;align-items:center;font:700 26px Georgia,serif;color:#6B4A31}.top b{color:#C9A45C;font-style:italic}
      h1{font:700 78px/1.05 Georgia,serif;margin:44px 0 6px}.cz{font:italic 34px Georgia,serif;color:#6B4A31;margin:0 0 22px}
      .lv{display:inline-block;background:#F5C842;border-radius:99px;padding:4px 20px;font-weight:700;font-size:24px;margin-left:14px;vertical-align:middle}
      .box{background:#F3E7C6;border:2px solid #D9B968;border-radius:18px;padding:18px 26px;margin:20px 0 30px;font-size:26px}
      .name{display:flex;gap:40px;font-size:24px;color:#6B4A31;margin-bottom:26px}.name span{flex:1;border-bottom:2px solid #C9A45C;padding-bottom:2px}
      h2{font-size:28px;margin:0 0 14px}ol{list-style:none;padding:0;margin:0}li{display:flex;gap:18px;padding:12px 0;border-bottom:1.5px dashed #D9C79A}
      .n{flex:none;width:44px;height:44px;border-radius:50%;background:#0E1A33;color:#F5C842;font-weight:700;display:flex;align-items:center;justify-content:center;font-size:24px}
      u{display:inline-block;width:190px;border-bottom:3px solid #0E1A33;text-decoration:none;margin:0 4px}
      .foot{position:absolute;left:96px;right:96px;bottom:70px;display:flex;justify-content:space-between;font-size:21px;color:#6B4A31;border-top:2px solid #D9B968;padding-top:18px}</style>
      <div class="top"><span>Lesson <b>Follow</b> Up</span><span>Free English worksheet</span></div>
      <h1>${esc(S.title)}<span class="lv">${S.level}</span></h1><p class="cz">${esc(S.cz)}</p>
      <div class="box"><b>Remember:</b> ${esc(S.rule)}</div>
      <div class="name"><span>Name:</span><span>Date:</span></div>
      <h2>Write the correct form of the verb in brackets.</h2><ol>${rows}</ol>
      <div class="foot"><span>Practise online, free: ${S.url}</span><span>© Ondřej Veverka</span></div>`;
    const pg = await b.newPage({ viewport: { width: 1240, height: 1754 } }); await pg.setContent(html); await pg.waitForTimeout(300);
    await pg.screenshot({ path: path.join(ROOT, 'assets', 'worksheets', S.file) }); await pg.close(); console.log(S.file, picked.length, 'sentences');
  }
  await b.close();
})();
