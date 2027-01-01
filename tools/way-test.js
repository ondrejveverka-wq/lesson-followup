/* Plays a big road (practice/road-<id>.html) like real students do, by pressing its buttons only. Run from the repo root:  node tools/way-test.js b1      (--all = every practice of the road; --shots=folder)
   Students: first day; the middle; back after three weeks; a second road without and with an account; a teacher; an exercise opened on another device. Nothing leaves the computer. */
'use strict';
const fs = require('fs'), { chromium } = require('playwright'), { step, server } = require('./smoke.js');
const args = process.argv.slice(2), id = args.find((a) => !a.startsWith('--')) || 'b1', all = args.includes('--all'), shots = (args.find((a) => a.startsWith('--shots=')) || '').slice(8);
const bad = [], day = (n) => { const d = new Date(Date.now() - n * 864e5); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
(async () => {
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  const base = 'http://127.0.0.1:' + server.address().port + '/practice/', home = base + `road-${id}.html`, b = await chromium.launch();
  if (shots) fs.mkdirSync(shots, { recursive: true });
  async function student(name, size, data, run) {
    const x = await b.newContext({ viewport: { width: size[0], height: size[1] }, isMobile: size[0] < 1000, hasTouch: size[0] < 1000, serviceWorkers: 'block' }), no = (m) => bad.push(`${name}: ${m}`);
    await x.addInitScript((d) => { if (location.protocol === 'about:') return; if (localStorage.getItem('t-set')) return; localStorage.setItem('t-set', '1'); localStorage.setItem('lf-ok2', '1'); Object.entries(d).forEach(([k, v]) => localStorage.setItem(k, typeof v === 'string' ? v : JSON.stringify(v))); }, data || {});
    await x.route((u) => !base.startsWith(u.origin), (r) => r.abort());
    const p = await x.newPage(); p.on('pageerror', (e) => no('script error: ' + e.message + ' on ' + p.url())); p.on('response', (r) => { if (r.status() === 404) no('missing ' + r.url()); });
    let n = 0; const t = {
      p, no, is: (ok, m) => { if (!ok) no(m + ' (' + p.url().split('/').pop() + ')'); }, mem: (k) => p.evaluate((q) => JSON.parse(localStorage.getItem(q) || 'null'), k),
      text: () => p.evaluate(() => document.getElementById('way').innerText), open: async (h) => { await p.goto('about:blank'); await p.goto(home + (h || '')); await p.waitForSelector('#way h1'); await p.waitForTimeout(150); },
      shot: async (w) => { const wide = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); if (wide > 1) no(`${w}: ${wide} px wider than the screen`); if (shots) await p.waitForTimeout(500); if (shots) await p.screenshot({ path: `${shots}/${name.replace(/\W+/g, '-')}-${++n}-${w}.png`, fullPage: true }); },
      /* from the button that starts a practice to its last page */
      play: async (clicker) => {
        await clicker(); const seen = [];
        for (let i = 0; i < 12; i++) {
          await p.waitForLoadState('domcontentloaded'); await p.waitForSelector('.playstage, #way .learn, #way .done3', { timeout: 9000 });
          const u = new URL(p.url()); if (u.searchParams.get('end')) { await p.waitForTimeout(150); return seen; }
          if (u.pathname.endsWith(`road-${id}.html`)) { seen.push('card'); await p.waitForTimeout(100); await t.shot('card'); await Promise.all([p.waitForURL((v) => v.href !== u.href), p.click('#way .learn .go')]); continue; }
          seen.push(u.pathname.split('/').pop().slice(0, -5)); let last = ''; const t0 = Date.now(); await p.waitForTimeout(200);
          while (last !== 'finished' && Date.now() - t0 < 60000) { last = await p.evaluate(step); await p.waitForTimeout(last === 'nothing' ? 100 : 20); }
          if (last !== 'finished') { no('did not finish ' + seen.pop()); return seen; }
          await p.waitForTimeout(150); if (i < 3) await t.shot('result');
          const a = p.locator('.fin .pathrow a'); t.is((await a.count()) === 1, 'the result card has not exactly one way on'); await Promise.all([p.waitForURL((v) => v.href !== u.href), a.first().click()]);
        }
        no('a practice without an end'); return seen;
      },
    };
    try { await run(t); } catch (e) { no(e.message.split('\n')[0] + ' on ' + p.url()); }
    await x.close();
  }
  const PH = [390, 780], go = (t) => () => t.p.click('#way .next .go'), marks = async (t) => ((await t.mem('lf-done')) || []).filter((m) => new RegExp(`^road-${id}-n`).test(m)).length;
  await student('first day', PH, {}, async (t) => {
    await t.open(); await t.shot('start'); const way = await t.p.evaluate(() => ({ n: WAY.st.reduce((a, s) => a + s.p.length, 0) }));
    const total = all ? way.n : 2;
    for (let i = 0; i < total; i++) {
      const seen = await t.play(go(t)); t.is(seen.length >= 1, 'an empty practice'); await t.shot('end'); t.is((await marks(t)) === i + 1, `practice ${i + 1} is not marked`);
      if (i === 0) t.is(/Keep your road/.test(await t.text()), 'no account offer after the first practice');
      if (i === 1) { await t.p.click('[data-go=nokeep]'); }
      if (i === 2) t.is(!/Keep your road/.test(await t.text()), 'the account offer came back after a no');
      await t.p.click('#way .rowb .go'); await t.p.waitForSelector('#way .next'); t.is(new RegExp(`\\b${i + 1}\\s*practices? done`).test(await t.text()), 'Today does not count ' + (i + 1));
      /* the next day */ await t.p.evaluate((d) => localStorage.setItem('lf-done', JSON.stringify(JSON.parse(localStorage.getItem('lf-done')).map((m) => m.split('|')[0] + '|' + d))), day(1)); await t.open();
    }
    await t.shot('after');
  });
  const some = [`road-${id}-go|${day(22)}`, `road-${id}-n1x1|${day(22)}`, `road-${id}-n1x2|${day(21)}`, ...(await (async () => { const h = fs.readFileSync(`practice/road-${id}.html`, 'utf8'), W = JSON.parse(h.match(/window\.WAY=(\{.*?\});<\/script>/)[1]); return W.st[0].p.slice(0, 2).flatMap((p) => p.l.concat(p.us || [])).map((k) => k + '|' + day(21)); })())];
  await student('three weeks away', PH, { 'lf-done': some }, async (t) => {
    await t.open(); t.is(/Welcome back/.test(await t.text()), 'no welcome back'); await t.shot('start'); const seen = await t.play(go(t)); t.is(!seen.includes('card'), 'the easy minutes show a new rule'); await t.shot('end'); t.is((await marks(t)) === 2, 'the easy minutes moved the student on'); t.is(/You are back/.test(await t.text()), 'no welcome at the end');
    const s2 = await t.play(() => t.p.click('#way .alt[data-go^="go:"]')); t.is(s2[0] !== 'card', 'the next practice repeats nothing'); t.is((await marks(t)) === 3, 'the next practice is not marked');
  });
  await student('second road, no account', PH, { 'lf-done': [`road-other-go|${day(3)}`] }, async (t) => {
    await t.open(); await t.p.waitForFunction(() => window.lfSync); await t.p.click('#way .next .go'); await t.p.waitForSelector('#way [data-go^=swap]'); await t.shot('gate'); await t.play(() => t.p.click('#way [data-go^=swap]')); t.is((await marks(t)) === 1, 'the swapped road does not count');
  });
  await student('second road, account', PH, { 'lf-done': [`road-other-go|${day(3)}`], 'lf-learner': { token: 'test', name: 'Test' } }, async (t) => { await t.open(); await t.p.waitForFunction(() => window.lfSync); await t.play(go(t)); t.is(!/Keep your road/.test(await t.text()), 'offers an account to somebody who has one'); t.is((await marks(t)) === 1, 'not marked'); });
  await student('teacher', [1280, 800], { 'lf-done': [`road-other-go|${day(3)}`], 'lf-teacher': { token: 'test', teacher: { name: 'Test', email: 'test@example.com' } } }, async (t) => { await t.open(); await t.shot('start'); await t.p.waitForFunction(() => window.lfSync); await t.play(go(t)); t.is(!/Keep your road|free account/.test(await t.text()), 'offers a student account to a teacher'); });
  await student('extra exercise', [820, 1180], {}, async (t) => {
    await t.open('#practise'); await t.p.waitForSelector('#way .sk'); await t.shot('practise'); await t.p.click('#way .sk'); await t.p.waitForSelector('#way .xl'); await t.shot('list'); await t.p.click('#way .narrow > .go'); await t.p.waitForSelector('.playstage'); let last = ''; for (let i = 0; i < 2500 && last !== 'finished'; i++) { last = await t.p.evaluate(step); await t.p.waitForTimeout(20); }
    await t.p.waitForTimeout(200); await t.shot('result'); await t.p.click('.fin .row a.go'); await t.p.waitForSelector('#way .tot'); t.is(/1 done/.test(await t.text()), 'the extra exercise does not count'); await t.p.click('.tabs a[href="#level"]'); await t.p.waitForSelector('#way .it'); await t.shot('level');
  });
  await student('another device', PH, { 'lf-done': some }, async (t) => { const k = some[3].split('|')[0]; await t.p.goto(base + `e/${k}.html?way=${id}&p=1.1&s=1`); await t.p.waitForSelector('.playstage'); let last = ''; for (let i = 0; i < 2500 && last !== 'finished'; i++) { last = await t.p.evaluate(step); await t.p.waitForTimeout(20); } await t.p.waitForTimeout(200); await t.p.click('.fin .row a.go'); await t.p.waitForSelector('#way .next'); });
  await b.close(); server.close();
  if (bad.length) { console.log(bad.join('\n') + `\n\n${bad.length} problems on the road ${id}`); process.exit(1); }
  console.log(`road ${id}: ${all ? 'every practice, ' : ''}seven students, all fine`);
})();
