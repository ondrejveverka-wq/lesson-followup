/* Plays a big road (practice/road-<id>.html) like real students do, by pressing its buttons only. Run from the repo root:  node tools/way-test.js b1      (--all = every practice of the road; --stage=3 = only the practices of stage 3, for several runs at the same time; --long = an exam road with the long rounds; --wide = a computer, not a phone; --shots=folder)
   Students: first day; somebody who only takes tests (exam roads); the middle; back after three weeks; a second road without and with an account; a teacher; an exercise opened on another device. Nothing leaves the computer. */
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
      shot: async (w) => { const wide = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); if (wide > 1) no(`${w}: ${wide} px wider than the screen`); if (shots) await p.waitForTimeout(500); if (shots) await p.screenshot({ path: `${shots}/${name.replace(/\W+/g, '-')}-${++n}-${w}.png`, fullPage: w !== 'result' /* a picture of the whole page moves the button under the next tap */ }); },
      /* answers every question of a whole test (many of them wrong) and hands it in */
      test: async () => {
        for (let g = 0; g < 20; g++) {
          await p.waitForSelector('#way .test'); await p.evaluate(() => { document.querySelectorAll('#way .test .tq').forEach((q, j) => { const b = q.querySelectorAll('button'); if (b.length) { const x = b[j % b.length]; if (x.getAttribute('aria-pressed') !== 'true') x.click(); } else { const i = q.querySelector('input'); i.value = 'the'; i.dispatchEvent(new Event('input', { bubbles: true })); } }); });
          if (g < 2) await t.shot('test'); const nx = p.locator('#way .rowb .go[data-t^="to:"]'); if (!(await nx.count())) break; await nx.click(); await p.waitForTimeout(40);
        }
        await p.click('#way [data-t=end]'); await p.waitForSelector('#way .it'); await t.shot('points'); t.is(/\d+ of \d+ points/.test(await t.text()), 'no points after the test');
      },
      /* from the button that starts a practice to its last page */
      play: async (clicker) => {
        await clicker(); const seen = [];
        for (let i = 0; i < 12; i++) {
          await p.waitForLoadState('domcontentloaded'); await p.waitForSelector('.playstage, #way .learn, #way .done3, #way .test, #way #keep', { state: 'attached', timeout: 9000 });
          const u = new URL(p.url()); if (u.searchParams.get('end')) { await p.waitForTimeout(150); return seen; }
          if (await p.$('#way .warm')) { seen.push('warm-up'); await t.shot('warm'); for (let k = 0; k < 3 && p.url() === u.href; k++) { await p.click('#way .warm [data-w="1"]'); const y = await p.evaluate(() => { const r = document.querySelector('#way .warm [data-n]').getBoundingClientRect(); return r.bottom <= innerHeight && r.top >= 0; }); t.is(y, 'the Next button of the warm-up is not visible'); if (!k) await t.shot('warm-answer'); await Promise.all([p.waitForTimeout(80), p.click('#way .warm [data-n]')]); } await p.waitForURL((v) => v.href !== u.href); continue; }
          if (await p.$('#way .test')) { seen.push('test'); await t.test(); await Promise.all([p.waitForURL((v) => v.href !== u.href), p.click('#way .card .go')]); continue; }
          if (await p.$('#way .learn [data-l]')) { seen.push('lesson'); await t.shot('lesson'); for (let k = 0; k < 20 && p.url() === u.href; k++) { await p.click('#way [data-l=n]'); await p.waitForTimeout(60); } continue; }
          if (await p.$('#way a[href^="#type-"]')) { seen.push('past test'); await t.shot('past-test'); await p.click('#way a[href^="#type-"]'); await p.waitForSelector('#tform'); for (const f of await p.$$('#tform input')) await f.fill(String(Math.min(6, +(await f.getAttribute('max'))))); await Promise.all([p.waitForURL((v) => v.searchParams.get('end')), p.click('#tform .go')]); continue; }
          if (u.pathname.endsWith(`road-${id}.html`)) { seen.push('card'); await p.waitForTimeout(100); await t.shot('card'); await Promise.all([p.waitForURL((v) => v.href !== u.href), p.click('#way .learn .go')]); continue; }
          seen.push(u.pathname.split('/').pop().slice(0, -5)); let last = ''; const t0 = Date.now(); await p.waitForTimeout(200);
          while (last !== 'finished' && Date.now() - t0 < 60000) { last = await p.evaluate(step); await p.waitForTimeout(last === 'nothing' ? 100 : 20); }
          if (last !== 'finished') { no('did not finish ' + seen.pop()); return seen; }
          await p.waitForTimeout(150); if (i < 3) await t.shot('result');
          const a = p.locator('.fin .pathrow a'); t.is((await a.count()) === 1, 'the result card has not exactly one way on'); /* the "coffees" celebration may pop up over the button: close it like a person does */
          const tap = async () => { const c = p.locator('.cheers .ch-x'); if (await c.count()) await c.first().click({ timeout: 3000 }).catch(() => {}); await a.first().click({ timeout: 3000 }); };
          await tap().catch(tap); await p.waitForURL((v) => v.href !== u.href);
        }
        no('a practice without an end'); return seen;
      },
    };
    try { await run(t); } catch (e) { no(e.message.split('\n')[0] + ' on ' + p.url()); }
    await x.close();
  }
  const WAY = JSON.parse(fs.readFileSync(`practice/road-${id}.html`, 'utf8').match(/window\.WAY=(\{.*?\});<\/script>/)[1]), exam = WAY.parts ? WAY : null;
  const PH = args.includes('--wide') ? [1280, 800] : [390, 780], go = (t) => () => t.p.click('#way .next .go'), marks = async (t) => ((await t.mem('lf-done')) || []).filter((m) => new RegExp(`^road-${id}-n`).test(m)).length;
  const only = +(args.find((a) => a.startsWith('--stage=')) || '').slice(8);
  if (only) {
    const len = args.includes('--long') ? { 'lf-exams': { [id + '|long']: [Math.floor(Date.now() / 1000), 1] } } : {}, inRound = WAY.st[only - 1].p.filter((q) => !q.g || args.includes('--long')).length;
    const before = WAY.st.slice(0, only - 1).flatMap((s, i) => s.p.map((q, j) => `road-${id}-n${i + 1}x${q.m || j + 1}|${day(9)}`).concat(s.p.flatMap((p) => p.l.concat(p.us || [])).map((k) => k + '|' + day(9))));
    await student('stage ' + only, PH, { 'lf-done': [`road-${id}-go|${day(40)}`, ...before], 'lf-way-keep': '1', ...len }, async (t) => {
      await t.open(); const n0 = await marks(t);
      for (let i = 0; i < inRound; i++) { const seen = await t.play(i ? go(t) : () => t.p.click('#way .next .go')); t.is(seen.length >= 1, 'an empty practice'); await t.shot('end'); t.is((await marks(t)) === n0 + i + 1, `practice ${only}.${i + 1} is not marked`); await t.open(); }
      await t.shot('after');
    });
    await b.close(); server.close(); console.log(bad.length ? bad.join('\n') : `road ${id}, stage ${only}: fine`); process.exit(bad.length ? 1 : 0);
  }
  await student('first day', PH, {}, async (t) => {
    await t.open(); await t.shot('start'); /* how many there are can change after the first check (an exam road) */ const size = async () => +((await t.text()).match(/(\d+) short practices|\d+ of (\d+) short/) || []).slice(1).find(Boolean);
    let total = all ? await size() : 2;
    for (let i = 0; i < total; i++) {
      const seen = await t.play(go(t)); t.is(seen.length >= 1, 'an empty practice'); await t.shot('end'); t.is((await marks(t)) === i + 1, `practice ${i + 1} is not marked`);
      if (i === 0) t.is(/Keep your road/.test(await t.text()), 'no account offer after the first practice');
      if (i === 1) { await t.p.click('[data-go=nokeep]'); }
      if (i === 2) t.is(!/Keep your road/.test(await t.text()), 'the account offer came back after a no');
      await t.p.click('#way .rowb .go'); await t.p.waitForSelector('#way .next'); t.is(new RegExp(`\\b${i + 1}\\s*practices? done`).test(await t.text()), 'Today does not count ' + (i + 1));
      /* the next day */ await t.p.evaluate((d) => localStorage.setItem('lf-done', JSON.stringify(JSON.parse(localStorage.getItem('lf-done')).map((m) => m.split('|')[0] + '|' + d))), day(1)); await t.open(); if (all && i < total - 1) total = await size();
    }
    await t.shot('after');
  });
  const some = [`road-${id}-go|${day(22)}`, `road-${id}-n1x1|${day(22)}`, `road-${id}-n1x2|${day(21)}`, ...(await (async () => { const h = fs.readFileSync(`practice/road-${id}.html`, 'utf8'), W = JSON.parse(h.match(/window\.WAY=(\{.*?\});<\/script>/)[1]); return W.st[0].p.slice(0, 2).flatMap((p) => p.l.concat(p.us || [])).concat((W.parts || []).slice(-3).flatMap((p) => p.l)).map((k) => k + '|' + day(21)); })())];
  await student('three weeks away', PH, { 'lf-done': some }, async (t) => {
    await t.open(); t.is(/Welcome back/.test(await t.text()), 'no welcome back'); await t.shot('start'); const seen = await t.play(go(t)); t.is(!seen.includes('card'), 'the easy minutes show a new rule'); await t.shot('end'); t.is((await marks(t)) === 2, 'the easy minutes moved the student on'); t.is(/You are back/.test(await t.text()), 'no welcome at the end');
    const s2 = await t.play(() => t.p.click('#way .alt[data-go^="go:"]')); if (some.length > 6) t.is(s2[0] !== 'card', 'the next practice repeats nothing'); t.is((await marks(t)) === 3, 'the next practice is not marked');
  });
  await student('second road, no account', PH, { 'lf-done': [`road-other-go|${day(3)}`] }, async (t) => {
    await t.open(); await t.p.waitForFunction(() => window.lfSync); await t.p.click('#way .next .go'); await t.p.waitForSelector('#way [data-go^=swap]'); await t.shot('gate'); await t.play(() => t.p.click('#way [data-go^=swap]')); t.is((await marks(t)) === 1, 'the swapped road does not count');
  });
  await student('second road, account', PH, { 'lf-done': [`road-other-go|${day(3)}`], 'lf-learner': { token: 'test', name: 'Test' } }, async (t) => { await t.open(); await t.p.waitForFunction(() => window.lfSync); await t.play(go(t)); t.is(!/Keep your road/.test(await t.text()), 'offers an account to somebody who has one'); t.is((await marks(t)) === 1, 'not marked'); });
  await student('teacher', [1280, 800], { 'lf-done': [`road-other-go|${day(3)}`], 'lf-teacher': { token: 'test', teacher: { name: 'Test', email: 'test@example.com' } } }, async (t) => { await t.open(); await t.shot('start'); await t.p.waitForFunction(() => window.lfSync); await t.play(go(t)); t.is(!/Keep your road|free account/.test(await t.text()), 'offers a student account to a teacher'); });
  await student('extra exercise', [820, 1180], {}, async (t) => {
    await t.open('#practise'); await t.p.waitForSelector('#way .sk'); await t.shot('practise'); await t.p.click('#way .sk'); await t.p.waitForSelector('#way .xl'); await t.shot('list'); await t.p.click('#way .narrow > .go'); await t.p.waitForSelector('.playstage'); let last = ''; for (let i = 0; i < 2500 && last !== 'finished'; i++) { last = await t.p.evaluate(step); await t.p.waitForTimeout(20); }
    await t.p.waitForTimeout(200); await t.shot('result'); await t.p.click('.fin .row a.go'); await t.p.waitForSelector('#way .tot'); t.is(/1 done/.test(await t.text()), 'the extra exercise does not count'); await t.p.click('.tabs a:last-child'); await t.p.waitForSelector(exam ? '#way .tt' : '#way .it'); await t.shot('level');
  });
  if (exam) await student('only the tests', PH, {}, async (t) => {
    const { p } = t, key = (k) => t.mem('lf-exams').then((e) => (e || {})[id + '|' + k]), own = exam.tests.find((x) => x.id !== 'check'), off = exam.off[0];
    await t.open('#test'); await t.shot('tab'); await p.click(`#way [data-go="test:${own.id}-${own.ok ? 'w' : 'b'}"]`); await p.waitForSelector('#way .test'); await p.evaluate(() => { const b = document.querySelector('#way .test .tq button'); if (b) b.click(); });
    await p.click('#way [data-t=pause]'); await p.waitForSelector('#way [data-t=on]'); await p.reload(); await p.waitForSelector('#way .next [data-go^=test]'); t.is(/Not finished/.test(await t.text()), 'a test that is not finished is not offered again'); await p.click('#way .next .go'); await p.waitForSelector('#way .test'); t.is((await p.locator('#way .test [aria-pressed=true]').count()) === 1, 'the answers are lost after closing the page');
    await t.test(); if (own.ok) t.is(((await key(own.id)) || []).length === exam.parts.length + 1, 'points of the test are not kept'); else t.is(!(await key(own.id)), 'half a test must not count');
    await p.click('#way .tm summary'); t.is(/You/.test(await t.text()), 'mistakes are not shown'); await t.shot('mistakes');
    if (off) { await t.open('#type-' + off.id); for (const i of await p.$$('#tform input')) await i.fill('999'); t.is((await p.textContent('#tsum')) === String(exam.parts.reduce((a, x) => a + x.pt, 0)), 'more points than possible'); for (const i of await p.$$('#tform input')) await i.fill('5'); await p.click('#tform .go'); await p.waitForURL((v) => v.searchParams.get('end')); await p.waitForSelector('#way .card'); t.is((await t.text()).includes(5 * exam.parts.length + ' of'), 'typed points are not shown at the end of the practice'); await t.open('#test'); await p.waitForSelector('#way .pbar'); t.is(((await key(off.id)) || [])[1] === 5, 'typed points are not kept'); await t.shot('chart'); }
  });
  await student('the page Roads', PH, {}, async (t) => {
    const { p } = t, roads = async (w) => { await p.goto(base + 'roads.html'); await p.waitForSelector('#way .goal3'); t.is(await p.evaluate(() => !!document.querySelector('.lf-menu a[data-k=roads][aria-current]')), 'the menu does not mark Roads'); await t.shot(w); };
    await roads('first'); t.is(/Choose your road/.test(await t.text()) && !(await p.$('#way .next')), 'a first visit shows a road already started');
    await p.click(`#way .rw[href="road-${id}.html"]`); await p.waitForSelector('#way .next .go'); await t.play(go(t));
    await roads('one'); t.is(/1 of \d+ practices done/.test(await t.text()) && (await p.$$('#way .next')).length === 1, 'the started road is not on top');
    await p.goto(base + 'index.html'); await p.waitForSelector('.pg-rd'); await p.$eval('.pg-rd', (e) => e.scrollIntoView({ block: 'center' })); await t.shot('home'); await p.click('.pg-rd .pg-go'); await p.waitForSelector('#way .next .go');
    await p.evaluate((i) => localStorage.setItem('lf-road-off', JSON.stringify({ [i]: 1 })), id); await roads('left'); t.is(!(await p.$('#way .next')) && /Come back/.test(await t.text()), 'a road somebody left is still on top');
  });
  await student('another device', PH, { 'lf-done': some }, async (t) => { const k = some[3].split('|')[0]; await t.p.goto(base + `e/${k}.html?way=${id}&p=1.1&s=1`); await t.p.waitForSelector('.playstage'); let last = ''; for (let i = 0; i < 2500 && last !== 'finished'; i++) { last = await t.p.evaluate(step); await t.p.waitForTimeout(20); } await t.p.waitForTimeout(200); await t.p.click('.fin .row a.go'); await t.p.waitForSelector('#way .next'); });
  await b.close(); server.close();
  if (bad.length) { console.log(bad.join('\n') + `\n\n${bad.length} problems on the road ${id}`); process.exit(1); }
  console.log(`road ${id}: ${all ? 'every practice, ' : ''}${exam ? 'nine' : 'eight'} students, all fine`);
})();
