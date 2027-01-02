/* Which exercises on the site help which part of B1 Preliminary.
   0-5 = Reading Parts 1-6, 6-9 = Listening Parts 1-4, 10 = Spelling, 11 = Change the word, 12 = Rewrite the sentence (practice only, not in the exam), 13 = Words by theme.
   Same level and mostly the same skills as the maturita, so the rest comes from useful-for-maturita.js. One exercise has ONE main place. */
const mat = require('./useful-for-maturita.js');
const MAP = [6, 9, 8, 7, 0, 2, 2, 1, 4, 5, 10, 11, 12, 13]; /* maturita Part 1-10 and word skills -> the place here */
const EXAM = /^b1[xs]-(r[1-6]|l[1-4])-/;
function place(slug, e) {
  const m = slug.match(EXAM);
  if (m) return m[1][0] === 'r' ? +m[1][1] - 1 : +m[1][1] + 5;
  if (slug === 'b1-reading5-phone') return 4;
  const p = mat.place(slug, e);
  return p < 0 ? -1 : MAP[p];
}
module.exports = { place };
