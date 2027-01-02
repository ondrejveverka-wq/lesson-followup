/* Which exercises on the site help which part of C1 Advanced (level C1, no business or speaking sets).
   0-7 = Reading and Use of English Parts 1-8, 8-11 = Listening Parts 1-4, 12 = Grammar, 13 = Rewrite the sentence, 14 = Phrasal verbs, 15 = Words that go together, 16 = Words by theme. One exercise has ONE main place. */
const EXAM = { 'cae-choice': 0, 'cae-open': 1, 'cae-word': 2, 'cae-keyword': 3 };
const LISTEN = { 8: 'listen-four-day-week-c1 listen-essay-feedback-c1 listen-school-board-c1 listen-border-talks-c1 listen-event-plan-c1 listen-ellipsis-extracts', 9: 'listen-museum-c1', 10: 'listen-emu-c1 listen-hedging-emu' };
const BY = {}; for (const i in LISTEN) LISTEN[i].split(' ').forEach((s) => { BY[s] = +i; });
const GRAM = /^(Advanced conditionals|Advanced grammar|Mixed conditionals|Mixed grammar|Formal conditionals|Inversion|Cleft sentences|Hedging|Concession|Contrast:|Participle clauses|Subjunctive|Ellipsis|Short answers|Nominalisation|needn't have|Future: be about|It's time we went|Academic English)/;
const OK = ['quiz', 'circle', 'sort', 'gap', 'write', 'match'];
function place(slug, e) {
  const t = e.pack || '', m = slug.match(/^(?:c1x|cae)-([url])([1-8])-/);
  if (m) return m[1] === 'l' ? +m[2] + 7 : +m[2] - 1;
  for (const k in EXAM) if (slug.startsWith(k + '-')) return EXAM[k];
  if (slug in BY) return BY[slug];
  if (e.level !== 'C1') return -1;
  if (/^wordsc1-/.test(slug)) return 16;
  if (e.type === 'story') return 4;
  if (!OK.includes(e.type) || /business|speaking/i.test(t)) return -1;
  if (/^(Word formation|Prefixes)/.test(t)) return 2;
  if (/^Phrasal verbs/.test(t)) return 14;
  if (/^Discourse markers/.test(t)) return 1;
  if (/^(Precise verbs|Vocabulary)/.test(t)) return 0;
  if (/^(Collocations|Strong collocations|Idioms|Words \+ prepositions|Formal or informal|Register)/.test(t)) return 15;
  if (!GRAM.test(t)) return -1;
  return e.type === 'write' ? 13 : 12;
}
module.exports = { place };
