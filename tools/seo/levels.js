/* One level or two neighbouring levels for anything that groups several exercises (his rule 28 Dec 2026: "B1" or "A2-B1", "A1-C1 is too vague").
   band(['A1','A2','A2','C1']) -> ['A1','A2']: the pair the exercises are closest to; a single level when the other one has under 10 % of them.
   An exercise outside the pair still carries its own level on its card. isWide('A2-B2') -> true: used by tools/check-site.js. */
'use strict';
const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1'];
function band(list) {
  const ix = list.map((l) => LEVELS.indexOf(l)).filter((i) => i >= 0); if (!ix.length) return [];
  const n = (i) => ix.filter((x) => x === i).length;
  const cost = (p) => ix.reduce((s, x) => s + (x < p ? p - x : x > p + 1 ? x - p - 1 : 0), 0);
  const p = [0, 1, 2, 3].sort((a, b) => cost(a) - cost(b) || (n(b) + n(b + 1)) - (n(a) + n(a + 1)) || a - b)[0];
  const min = ix.length * 0.1, out = [p, p + 1].filter((i) => n(i) && n(i) >= min);
  return (out.length ? out : [p]).map((i) => LEVELS[i]);
}
const RANK = { A0: 0, A1: 1, A2: 2, B1: 3, B2: 4, C1: 5, C2: 6 };
function isWide(text) { const m = String(text || '').match(/\b([ABC][012])\+?\s*(?:-|\u2013|\u2014|to|a\u017e|\/)\s*([ABC][012])\b/); return !!m && Math.abs(RANK[m[2]] - RANK[m[1]]) > 1; }
module.exports = { LEVELS, band, isWide };
