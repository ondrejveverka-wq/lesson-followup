/* Which exercises on the site help which part of A2 Key (levels A1 and A2).
   0-4 = Reading Parts 1-5, 5-9 = Listening Parts 1-5, 10 = Grammar, 11 = New words, 12 = Spelling, 13 = Rewrite the sentence (practice only, not in the exam), 14 = Words by theme. One exercise has ONE main place. */
const EXAM = /^a2x-(r[1-5]|l[1-5])-/;
const LISTEN = { 1: [], 2: ['listen-hotel-a2', 'listen-first-week-a2', 'listen-pharmacy-a1', 'listen-restaurant-a1', 'listen-shopping-a2'] }; /* one person talks = Part 2, two people = Part 3 */
/* lessons for one company, cards for a school pack and things without a clear answer stay out */
const OUT = /^(l-|drill-|photo-)|dispatch|halloween|logistics|accounting|^acc-|^toast-|^listen-toast|^fox-|^dog-|^tags-/;
const WORDS = /^(Food and drink|Food and restaurants|Cooking: verbs and recipes|Clothes|Shopping|Family Trees|Body Parts & Injuries|Health: at the doctor's|At the doctor and in hospital|Hotel stay|In town: places and directions|Transport and travel|Travel situations|Weather|Countries & Nationalities|Describe the Job|Describing people: appearance|Feelings and emotions|Rooms, things and furniture|Housing|Housework and chores|Sport and free time|Technology and computers|Telling the time|Days, months and dates|Daily routine|Numbers and prices|Everyday phrasal verbs|Picture Practice|City vs Countryside|Rankings: first, second, third|Introducing yourself|The UK and British English)$/;
const GRAM = /^(Present|Past|Future|Verb to be|be or do|Be or|can, can't|have to|have got|Have and have got|Questions|Word order|Articles|a \/ an|Singular and plural|Much, many|Countable|There is|This, that|He \/ She|Possess|Object pronouns|Reflexive|Prepositions|In, on|in, on|Compar|Superlatives|Adject|Adverb|Irregular verbs|Conjunctions|too, enough|So, such|just, already|Still, yet|Modal verbs|Should|Imperatives|Requests|Short [Aa]nswers|Short forms|make or do|Make or do|say or tell|Bored or boring|bored or boring|was, were|Step by step|Common mistakes|All, every|Used to|used to|Relative clauses|To, for|How often\?$|All English tenses)/;
function place(slug, e) {
  if (!/^A[12]$/.test(e.level || '')) return -1;
  const m = slug.match(EXAM), t = e.pack || '';
  if (m) return m[1][0] === 'r' ? +m[1][1] - 1 : +m[1][1] + 4;
  if (OUT.test(slug)) return -1;
  if (/^words-a2-/.test(slug)) return /-gap$/.test(slug) ? 12 : 14;
  if (e.type === 'listen') return LISTEN[2].includes(slug) ? 6 : 7;
  if (e.type === 'story') return 2;
  if (t === 'Spelling rules' || e.type === 'spell' || /spelling/i.test(e.title || '')) return 12;
  if (e.type === 'write' && GRAM.test(t)) return 13;
  if (GRAM.test(t)) return 10;
  return WORDS.test(t) ? 11 : -1;
}
module.exports = { place };
