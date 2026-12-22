/* Monte Carlo check of practice/level.js (adaptive test, 21 Dec 2026): simulated learners of a known level take Quick and Accurate thousands of times;
   we count how often the test places them right. Run: node tools/level-sim/sim.js */
const fs = require('fs'), vm = require('vm'), path = require('path');
const ctx = { window: {}, document: { getElementById: () => null }, localStorage: {}, Audio: function () {}, location: { search: '' } }; vm.createContext(ctx);
for (const f of ['level-bank.js', 'level.js']) vm.runInContext(fs.readFileSync(path.join(__dirname, '../../practice/' + f), 'utf8'), ctx);
const X = ctx.window.lfLevelTest;
/* a learner of level T answers an item of level l right with probability p. acc = how well they do at their own level. */
function p(l, T, kind, acc) { if (l < T) return Math.min(0.97, acc + 0.12); if (l === T) return acc; const d = l - T; const guess = kind === 'mc' ? 0.25 : 0.03; return Math.max(guess, (d === 1 ? 0.40 : 0.15) - (kind === 'gap' ? 0.1 : 0)); }
function run(T, acc, mode, guesser) {
  const st = X.start(mode); let above = 0;
  while (!st.done) { const it = X.item(st); const pr = guesser ? (it.t === 'mc' ? 0.25 : 0.02) : p(st.cur.level, T, it.t, acc); if (st.cur.level > T + 1) above++; X.step(st, Math.random() < pr); }
  let ls = null;
  if (mode === 'accurate') { ls = X.lstart(st); while (!ls.done) { const l = ls.li; const pr = guesser ? 0.25 : p(l, T, 'mc', acc); X.lstep(ls, Math.random() < pr && Math.random() < pr); } }
  return { lvl: X.overall(st, ls), asked: st.asked, lis: ls ? ls.asked : 0, above };
}
for (const mode of ['quick', 'medium', 'accurate']) {
  console.log('\n' + mode);
  for (const acc of [0.7, 0.8, 0.9]) {
    let exact = 0, within = 0, n = 0, asked = 0, lis = 0, above = 0; const rows = [];
    for (let T = 0; T < 5; T++) { let e = 0, N = 3000; for (let i = 0; i < N; i++) { const r = run(T, acc, mode); const got = Math.max(r.lvl, 0); if (got === T) e++; if (Math.abs(got - T) <= 1) within++; asked += r.asked; lis += r.lis; above += r.above; } rows.push(`${['A1', 'A2', 'B1', 'B2', 'C1'][T]} ${(e / N * 100).toFixed(0)}%`); exact += e; n += N; }
    console.log(`  accuracy at own level ${acc}: exact ${(exact / n * 100).toFixed(0)}%, within one level ${(within / n * 100).toFixed(0)}%, avg ${(asked / n).toFixed(1)} questions${mode === 'accurate' ? ' + ' + (lis / n).toFixed(1) + ' listenings' : ''}, items 2+ levels above: ${(above / n).toFixed(2)}  [${rows.join(', ')}]`);
  }
  let g = 0, N = 20000; for (let i = 0; i < N; i++) { const r = run(0, 0, mode, true); if (r.lvl > 0) g++; } console.log(`  pure guesser placed above A1: ${(g / N * 100).toFixed(1)}%`);
}
