/* Browser check (27 Dec 2026): opens one exercise of every kind at phone, tablet and computer size and clicks through it to the result card.
   Fails on a script error, a missing file, a page wider than the screen, a Next / Finish button hidden below the phone's edge, or an exercise that cannot be finished.
   Run from the repo root:  node tools/smoke.js            (needs Playwright; --shots=folder saves pictures, --size=phone tests one size, --times prints the time of each; names after it test only those exercises)
   Nothing leaves the computer: every address outside the local copy is blocked, so no e-mails and no visit counts. */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http');
const { chromium } = require('playwright');
const ROOT = path.resolve(__dirname, '..'), args = process.argv.slice(2);
const shots = (args.find((a) => a.startsWith('--shots=')) || '').slice(8), only = args.filter((a) => !a.startsWith('--')), slow = args.includes('--times');
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.mp3': 'audio/mpeg', '.woff2': 'font/woff2' };
const server = http.createServer((q, r) => {
  let p = path.join(ROOT, path.normalize(decodeURIComponent(q.url.split('?')[0]))); if (p.endsWith(path.sep)) p += 'index.html';
  fs.readFile(p, (e, b) => { r.writeHead(e ? 404 : 200, { 'content-type': MIME[path.extname(p)] || 'application/octet-stream' }); r.end(e ? '' : b); });
});
const SIZES = [['phone', 390, 844], ['tablet', 820, 1180], ['computer', 1280, 800]].filter((z) => !args.some((a) => a.startsWith('--size=')) || args.includes('--size=' + z[0]));

/* one exercise of every kind, taken from the finished pages */
function oneOfEach() {
  const kinds = new Map();
  for (const f of fs.readdirSync(path.join(ROOT, 'practice/e')).sort()) {
    if (!f.endsWith('.html')) continue;
    const h = fs.readFileSync(path.join(ROOT, 'practice/e', f), 'utf8'), t = (h.match(/"type":"(\w+)"/) || [])[1], k = (h.match(/"kind":"(\w+)"/) || [])[1];
    const kind = t ? t + (k ? ' ' + k : '') : f.startsWith('drill-') ? 'drill' : 'story';
    if (!kinds.has(kind)) kinds.set(kind, f.slice(0, -5));
  }
  return [...kinds.values()];
}

/* one step of a student who does not know the answers: next if there is one, else type something, else tap something */
const step = () => {
  const seen = (b) => b.offsetParent && !b.disabled, ps = document.querySelector('.playstage'), fin = document.querySelector('.fin');
  if (fin) return 'finished';
  const btns = [...ps.querySelectorAll('button')].filter(seen), txt = (b) => b.textContent.trim();
  const next = btns.find((b) => /^(Next|Finish|Skip)\b/.test(txt(b)));
  if (next) { const r = next.getBoundingClientRect(), low = innerWidth < 520 && ps.classList.contains('started') && /^(Next|Finish)/.test(txt(next)) && r.bottom > innerHeight; next.click(); return low ? 'low' : 'next'; }
  /* kinds that luck alone would not finish: this student knows the words */
  const ex = EXERCISES[EX_SLUG], click = (b) => { b.click(); return 'tap'; };
  if (ex.type === 'memory') {
    const open = ps.querySelector('.memcard.up'), shut = btns.filter((b) => b.matches('.memcard') && b.textContent === '?');
    if (ps.querySelectorAll('.memcard.up').length > 1) return 'wait';
    window.seen_ = window.seen_ || new Map();
    if (!open) { const b = shut[Math.floor(Math.random() * shut.length)]; b.click(); window.seen_.set(b, b.firstChild.textContent); return 'tap'; }
    const t = open.firstChild.textContent, mate = ex.pairs.flatMap(([a, c]) => [[a, c], [c, a]]).filter(([a]) => a === t).map(([, c]) => c);
    const b = shut.find((c) => mate.includes(window.seen_.get(c))) || shut.find((c) => !window.seen_.has(c)) || shut[0]; b.click(); window.seen_.set(b, b.firstChild.textContent); return 'tap';
  }
  if (ex.type === 'match' && Math.random() < 0.8) { /* a wrong pair now and then */
    const left = btns.filter((b) => b.matches('.tile:not(.done)')), one = left.find((b) => b.matches('.sel'));
    if (left.length && !one) return click(left[0]);
    const t = one && one.firstChild.textContent, mate = ex.pairs.flatMap(([a, c]) => [[a, c], [c, a]]).filter(([a]) => a === t).map(([, c]) => c);
    const b = one && left.find((x) => x !== one && mate.includes(x.firstChild.textContent)); if (b) return click(b);
  }
  if (ex.type === 'sort') {
    const chip = btns.find((b) => b._c && !b.classList.contains('placed')); if (!chip) return 'nothing';
    if (!chip.classList.contains('sel')) chip.click();
    return click([...ps.querySelectorAll('.buckets > *')][chip._c.ci]);
  }
  if (ex.type === 'drill') {
    const go = btns.find((b) => b.matches('.dl-next')); if (go) return click(go);
    const q = (ps.querySelector('.dl-prompt b') || {}).textContent, w = ex.words.find((x) => x[0] === q || x[1] === q), f = ps.querySelector('.dl-type input');
    if (f && !f.disabled) { f.value = w ? w[0] : 'x'; f.form.requestSubmit(); return 'check'; }
    const o = btns.filter((b) => b.matches('.dl-opt')); if (!o.length) return 'wait';
    return click((w && o.find((b) => w.slice(0, 2).includes(b.querySelector('.dl-t').textContent))) || o[0]);
  }
  if (ex.type === 'listen') ps.querySelectorAll('.lq').forEach((li, n) => { const sel = li.querySelector('select.lsel'); if (sel && !sel.disabled && sel.value === '') { sel.value = String(ex.items[n].answer); sel.dispatchEvent(new Event('change', { bubbles: true })); } const f = li.querySelector('input.lin'); if (f && !f.disabled && !f.value) { f.value = ex.items[n].answer[0]; f.dispatchEvent(new Event('input', { bubbles: true })); } });
  const inp = [...ps.querySelectorAll('input:not([type=checkbox]):not([type=range]),textarea')].filter((i) => seen(i) && !i.value);
  if (inp.length) { const n = Math.floor(Math.random() * 1e4); inp.forEach((i) => { i.value = 'test ' + n; i.dispatchEvent(new Event('input', { bubbles: true })); }); }
  const check = btns.find((b) => /^(Check|Done|Show|I give up|Start|Continue)/.test(txt(b)));
  if (check && (inp.length || Math.random() < 0.3)) { check.click(); return 'check'; }
  const rest = btns.filter((b) => !/^(←|Shuffle|Clear|Undo|Hear|Listen|Play|Slow|Back|▶)/.test(txt(b)) && !b.closest('.top'));
  if (!rest.length) return 'nothing';
  rest[Math.floor(Math.random() * rest.length)].click(); return 'tap';
};

module.exports = { step, server }; /* also used by tools/way-test.js */
if (require.main === module) (async () => {
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  const base = 'http://127.0.0.1:' + server.address().port, list = only.length ? only : oneOfEach(), problems = [];
  if (shots) fs.mkdirSync(shots, { recursive: true });
  const b = await chromium.launch();
  await Promise.all(SIZES.map(async ([size, width, height]) => {
    const x = await b.newContext({ viewport: { width, height }, isMobile: width < 1000, hasTouch: width < 1000, serviceWorkers: 'block' });
    await x.addInitScript(() => { localStorage.setItem('lf-cz', '1'); localStorage.setItem('lf-ok2', '1'); });
    await x.route((u) => u.origin !== base, (r) => r.abort());
    /* the Word Drill page on its own: a round must show its first question (it was blank until 27 Dec 2026) */
    if (!only.length) {
      const p = await x.newPage();
      try { await p.goto(`${base}/practice/drill.html`); await p.locator('#dlapp button', { hasText: /start a round/i }).first().click(); await p.waitForTimeout(400); if (!(await p.locator('#dlapp button:visible').count())) problems.push(`${size}  drill.html: a round shows an empty page`); }
      catch (e) { problems.push(`${size}  drill.html: ${e.message.split('\n')[0]}`); }
      await p.close();
    }
    for (const k of list) {
      const p = await x.newPage(), bad = (m) => problems.push(`${size}  ${k}: ${m}`);
      p.on('pageerror', (e) => bad('script error: ' + e.message)); p.on('dialog', (d) => d.dismiss());
      p.on('response', (r) => { if (r.status() === 404) bad('missing file ' + r.url().slice(base.length)); });
      try {
        await p.goto(`${base}/practice/e/${k}.html`); await p.waitForSelector('.playstage', { timeout: 8000 }); await p.waitForTimeout(250);
        if (shots) await p.screenshot({ path: `${shots}/${size}-${k}-1.png` });
        const wide = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); if (wide > 1) bad(`page is ${wide} px wider than the screen`);
        const up = await p.evaluate(() => Math.round(document.querySelector('.playstage').getBoundingClientRect().top)); if (up < -20) bad(`opens ${-up} px too low, the start of the exercise is above the screen`);
        if (await p.evaluate(() => EXERCISES[EX_SLUG].type) === 'wheel') { await p.locator('.playstage button.big').click(); await p.waitForTimeout(500); await p.close(); continue; } /* a wheel has no end */
        const t0 = Date.now(); let low = 0, last = '', shot = false, dead = 0;
        for (let i = 0; Date.now() - t0 < 40000 && last !== 'finished' && dead < 60; i++) {
          last = await p.evaluate(step); if (last === 'low') low++; dead = last === 'nothing' ? dead + 1 : 0;
          await p.waitForTimeout(last === 'nothing' ? 100 : 35);
          if (shots && !shot && i >= 1) { shot = true; await p.waitForTimeout(300); await p.screenshot({ path: `${shots}/${size}-${k}-2.png` }); }
        }
        if (slow) console.log(size, k, last, ((Date.now() - t0) / 1000).toFixed(1) + ' s');
        if (last !== 'finished') bad('did not reach the result card');
        else { await p.waitForTimeout(200); if (shots) await p.screenshot({ path: `${shots}/${size}-${k}-3.png` }); if (!(await p.locator('.fin a[href*="e/"], .fin a[href$=".html"]').count())) bad('no link to a next exercise on the result card'); }
        if (low) bad(`Next / Finish was below the edge of the phone ${low} times`);
      } catch (e) { bad(e.message.split('\n')[0]); }
      await p.close();
    }
  }));
  await b.close(); server.close();
  if (problems.length) { console.log(problems.join('\n') + `\n\n${problems.length} problems`); process.exit(1); }
  console.log(`${list.length} exercises (one of every kind) finished at ${SIZES.length} screen sizes: all fine`);
})();
