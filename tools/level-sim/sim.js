/* Monte Carlo check of practice/level.js: simulated learners of a known level take the test thousands of times; we count how often it places them right.
   Run: node tools/level-sim/sim.js */
const fs = require('fs'), vm = require('vm'), path = require('path');
function load(over) {
  const ctx = { window: {}, document: { getElementById: () => null }, localStorage: {} }; vm.createContext(ctx);
  let src = fs.readFileSync(path.join(__dirname, '../../practice/level.js'), 'utf8');
  if (over) src = src.replace(/var PASS = \d+, MAX = \d+/, `var PASS = ${over[0]}, MAX = ${over[1]}`);
  vm.runInContext(src, ctx); return ctx.window.lfLevelTest;
}
const L = load();
/* a learner of level T answers an item of level l right with probability p. acc = how well they do at their own level. */
function p(l, T, kind, acc) { if (l < T) return Math.min(0.97, acc + 0.12); if (l === T) return acc; const d = l - T; const guess = kind === 'mc' ? 0.25 : 0.03; return Math.max(guess, (d === 1 ? 0.40 : 0.15) - (kind === 'gap' ? 0.1 : 0)); }
function run(T, acc, X) {
  const st = X.start();
  while (!st.done) { const it = X.Q[X.ORDER[st.li]][st.qi]; X.step(st, Math.random() < p(st.li, T, it.t, acc)); }
  return { lvl: st.passed < 0 ? 0 : st.passed, asked: st.asked };
}
function report(X, label) {
  console.log('\n' + label + ` (pass ${X.PASS} of ${X.MAX})`);
  for (const acc of [0.7, 0.8, 0.9]) {
    let exact = 0, within = 0, n = 0, asked = 0; const rows = [];
    for (let T = 0; T < 5; T++) { let e = 0, w = 0, a = 0, N = 4000; for (let i = 0; i < N; i++) { const r = run(T, acc, X); if (r.lvl === T) e++; if (Math.abs(r.lvl - T) <= 1) w++; a += r.asked; } rows.push(`${X.ORDER[T]} ${(e / N * 100).toFixed(0)}%`); exact += e; within += w; n += N; asked += a; }
    console.log(`  accuracy at own level ${acc}: exact ${(exact / n * 100).toFixed(0)}%, within one level ${(within / n * 100).toFixed(0)}%, avg ${(asked / n).toFixed(1)} questions  [${rows.join(', ')}]`);
  }
  let g = 0, N = 20000; for (let i = 0; i < N; i++) { const st = X.start(); while (!st.done) { const it = X.Q[X.ORDER[st.li]][st.qi]; X.step(st, Math.random() < (it.t === 'mc' ? 0.25 : 0.02)); } if (st.passed >= 0) g++; } console.log(`  pure guesser placed above A1: ${(g / N * 100).toFixed(1)}%`);
}
report(load([3, 5]), 'current rule');
