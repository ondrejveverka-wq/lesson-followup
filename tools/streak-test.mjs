/* Checks the streak from end to end in a real browser: a computer and a phone, signed in as a teacher, as a student and not at all.
   The server is the real merge code (teacher-worker/src/learners.js) behind a fake address, nothing is sent anywhere.
   Run from the repo root:  node tools/streak-test.mjs */
import { createRequire } from 'node:module';
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync } from 'node:fs';
import { join, extname } from 'node:path';
import { cleanData, mergeData } from '../teacher-worker/src/learners.js';
const { chromium } = createRequire(import.meta.url)('playwright');
const root = new URL('..', import.meta.url).pathname, T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.json': 'application/json' };
const srv = createServer((q, r) => { let f = join(root, decodeURIComponent(new URL(q.url, 'http://x').pathname)); if (existsSync(f) && statSync(f).isDirectory()) f = join(f, 'index.html'); if (!existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': T[extname(f)] || 'application/octet-stream' }); r.end(readFileSync(f)); }).listen(0);
const B = 'http://localhost:' + srv.address().port + '/practice/';
const browser = await chromium.launch();
let bad = 0; const check = (name, got, want) => { const ok = JSON.stringify(got) === JSON.stringify(want); if (!ok) bad++; console.log((ok ? '  ok   ' : '  FAIL ') + name + (ok ? '' : ': got ' + JSON.stringify(got) + ', wanted ' + JSON.stringify(want))); };

function server() { return { data: {}, on: true, puts: 0 }; } /* one account */
async function device(db, { phone, store = {}, at = '2026-12-28T20:00:00+01:00' } = {}) {
  const c = await browser.newContext({ timezoneId: 'Europe/Prague', serviceWorkers: 'block', viewport: phone ? { width: 390, height: 780 } : { width: 1280, height: 850 } });
  await c.clock.install({ time: new Date(at) });
  await c.addInitScript((s) => { if (!localStorage.getItem('t-init')) { localStorage.setItem('t-init', '1'); for (const k in s) localStorage.setItem(k, typeof s[k] === 'string' ? s[k] : JSON.stringify(s[k])); } }, store);
  await c.route((u) => u.hostname !== 'localhost', async (rt) => {
    const q = rt.request(), u = new URL(q.url()), h = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': '*', 'Access-Control-Allow-Methods': '*' };
    if (!/workers\.dev$/.test(u.hostname)) return rt.abort();
    if (q.method() === 'OPTIONS') return rt.fulfill({ status: 204, headers: h });
    if (u.pathname !== '/learner/data') return rt.fulfill({ status: 200, headers: h, json: {} });
    if (!db.on || !/^Bearer /.test(q.headers().authorization || '')) return rt.fulfill({ status: 401, headers: h, json: { error: 'Please sign in.' } });
    if (q.method() === 'PUT') { db.puts++; db.data = mergeData(cleanData(db.data), cleanData(q.postDataJSON().data)); return rt.fulfill({ status: 200, headers: h, json: { ok: true } }); }
    return rt.fulfill({ status: 200, headers: h, json: { data: cleanData(db.data) } });
  });
  return c;
}
const streakOn = async (p) => (await p.locator('.progrow .pg-big').first().textContent()).trim();
const soon = async (p, t) => { await p.locator('.progrow .pg-big', { hasText: t }).first().waitFor({ timeout: 6000 }).catch(() => {}); return streakOn(p); }; /* the page may be drawn a second time once the server has answered */
const cups = (p) => p.locator('.progrow .pg-cup.on').count();
async function finish(c, { quick } = {}) { const p = await c.newPage(); await p.goto(B + 'e/b1-simple-words-match-2.html'); await p.waitForFunction(() => window.lfProgress && window.lfSync); await p.evaluate(() => window.lfProgress.done('b1-simple-words-match-2', { right: 5, total: 5, wrong: 0 })); if (!quick) { await c.clock.runFor(4000); await p.waitForTimeout(400); } return p; }
async function home(c) { const p = await c.newPage(); await p.goto(B + 'index.html'); await p.waitForSelector('.progrow'); await p.waitForTimeout(900); await p.waitForSelector('.progrow'); return p; }
const TEACHER = { 'lf-teacher': { token: 'a'.repeat(64), teacher: { email: 'jana@example.com', name: 'Jana' } } }, STUDENT = { 'lf-learner': { token: 'b'.repeat(64), name: 'Eva' } };
const three = { 'lf-days': ['2026-12-26', '2026-12-27'], 'lf-streak': { n: 2, last: '2026-12-27' } };

for (const [who, acc] of [['teacher', TEACHER], ['student', STUDENT]]) {
  const db = server(), pc = await device(db, { store: { ...acc, ...three } });
  await finish(pc); let p = await home(pc); check(who + ': computer shows 3 days', await streakOn(p), '3 days in a row');
  const ph = await device(db, { phone: true, store: acc, at: '2026-12-29T00:02:00+01:00' });
  p = await home(ph); check(who + ': phone after midnight shows the same 3 days', await soon(p, '3 days in a row'), '3 days in a row'); check(who + ': phone shows 3 coffees', await cups(p), 3);
  await pc.close(); await ph.close();
}
{ const db = server(), pc = await device(db, { store: { ...STUDENT, 'lf-synced': String(Date.parse('2026-12-28T20:00:00+01:00')) } });
  const p = await finish(pc, { quick: true }); await p.goto(B + 'topics.html'); await p.waitForTimeout(600); await pc.close();
  check('page closed right after the exercise: the day is still saved', cleanData(db.data).days, ['2026-12-28']); }
for (const page of ['index.html', 'account.html']) { /* the phone page stays open in the pocket while the computer is used */
  const db = server(), pc = await device(db, { store: { ...STUDENT, ...three } }), ph = await device(db, { phone: true, store: STUDENT }), big = async (p) => (await p.locator('.pg-cups').first().locator('xpath=..').locator('.pg-big').textContent()).trim();
  const show = async (p) => { await ph.clock.runFor(6000); await p.evaluate(() => document.dispatchEvent(new Event('visibilitychange'))); await p.waitForTimeout(900); await p.waitForSelector('.pg-cups'); };
  await (await finish(pc)).close(); const p = await ph.newPage(); await p.goto(B + page); await p.waitForTimeout(900); check(page + ': open phone page', await big(p), '3 days in a row');
  await pc.clock.setSystemTime(new Date('2026-12-29T08:00:00+01:00')); await ph.clock.setSystemTime(new Date('2026-12-29T08:00:10+01:00')); await finish(pc); await show(p); check(page + ': back to the phone, the new day is there', await big(p), '4 days in a row');
  await finish(ph); await show(p); const q = await pc.newPage(); await q.goto(B + page); await q.waitForTimeout(900); check(page + ': both practised on one day, it counts once', await big(q), '4 days in a row'); await pc.close(); await ph.close(); }
{ const db = server(), pc = await device(db, { store: { ...STUDENT, 'lf-days': ['2026-12-27'], 'lf-streak': { n: 6, last: '2026-12-27' } } });
  await finish(pc); await pc.close(); const ph = await device(db, { phone: true, store: STUDENT }); const p = await home(ph); check('an old streak with missing days arrives whole', await soon(p, '7 days in a row'), '7 days in a row'); await ph.close(); }
{ /* the big road and its results follow the account; an older result never covers a newer one */
  const old = { 'lf-done': ['road-b1-go|2026-12-20', 'road-b1-n1x1|2026-12-20'], 'lf-res': { 'ps-negative-gap': [2, 6, '2026-12-20'], 'ps-question-gap': [5, 7, '2026-12-27'] }, 'lf-exams': { 'maturita|own-1': [1798000000, 8, 12] } };
  const db = server(), pc = await device(db, { store: { ...STUDENT, ...old } }); let p = await finish(pc); await p.close();
  const ph = await device(db, { phone: true, store: { ...STUDENT, 'lf-res': { 'ps-negative-gap': [6, 6, '2026-12-28'] } }, at: '2026-12-28T21:00:00+01:00' });
  p = await ph.newPage(); await p.goto(B + 'road-b1.html'); await p.waitForTimeout(1500);
  check('road: the phone opens at the next practice', await p.locator('#way .node.ok, #way .ok').count() > 0 && /1\s*practice/.test(await p.locator('#way').innerText()), true);
  const L = await p.evaluate(() => [JSON.parse(localStorage['lf-res']), JSON.parse(localStorage['lf-exams'])]); check('road: results arrive, the newer one stays', [L[0]['ps-negative-gap'], L[0]['ps-question-gap'], L[0]['b1-simple-words-match-2']], [[6, 6, '2026-12-28'], [5, 7, '2026-12-27'], [5, 5, '2026-12-28']]); check('road: test points arrive', L[1], old['lf-exams']);
  await pc.close(); await ph.close(); }
{ const db = server(), c = await device(db, { phone: true, store: three }), h = await home(c); check('no account: starts at 2 days', await streakOn(h), '2 days in a row');
  await finish(c); await h.evaluate(() => window.dispatchEvent(new PageTransitionEvent('pageshow', { persisted: true }))); check('no account: Back to the home page shows the new day', await streakOn(h), '3 days in a row'); check('no account: one streak card', await h.locator('.progrow').count(), 1); check('no account: nothing sent', db.puts, 0); await c.close(); }
{ const c = await device(server(), { phone: true, at: '2027-03-30T00:20:00+02:00', store: { 'lf-days': ['2027-03-26', '2027-03-27', '2027-03-28', '2027-03-29'], 'lf-streak': { n: 1, last: '2027-03-29' } } }), p = await home(c); check('summer time change: no day is skipped', [await streakOn(p), await cups(p)], ['4 days in a row', 4]); await c.close(); }
{ const db = server(); db.on = false; const c = await device(db, { store: { ...TEACHER, ...three } }); await finish(c); const p = await home(c); check('server does not answer yet: the teacher stays signed in, streak stays', [await p.evaluate(() => !!localStorage.getItem('lf-teacher')), await streakOn(p)], [true, '3 days in a row']); await c.close(); }
{ const db = server(), c = await device(db, { store: { ...TEACHER, ...three, 'lf-owner': 'someoneelse' } }); await finish(c); check('a student\'s data in this browser never goes to the teacher\'s account', db.puts, 0); await c.close(); }
{ const db = server(); db.data = { days: ['2026-12-28'], who: { abcdefghij: { sid: 'klmnopqrst', name: 'Eva' } }, my: 'abcdefghij0123456789' }; const c = await device(db, { store: { ...TEACHER } }), p = await home(c); check('a teacher gets the streak but no student homework', [await soon(p, '1 day in a row'), await p.evaluate(() => [localStorage.getItem('lf-who-abcdefghij'), localStorage.getItem('lf-my')])], ['1 day in a row', [null, null]]); await c.close(); }
await browser.close(); srv.close(); console.log(bad ? bad + ' failed' : 'all fine'); process.exit(bad ? 1 : 0);
