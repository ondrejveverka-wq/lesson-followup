/* Which exercises on the site help which part of B2 First (Reading, Use of English, Listening).
   0-6 = Reading and Use of English Parts 1-7, 7-10 = Listening Parts 1-4, 11 = Spelling, 12 = Phrasal verbs, 13 = Words that go together, 14 = Words by theme.
   One exercise has ONE main place, so the parts add up to the total. */
const ONE={4:'b2x-r5-dinosaur b2x-r5-sounds b2x-r5-last b2x-r5-stage b2x-r5-swim b2x-r5-repair b2s-r5-phonefree story-five-stars-b2 story-the-speech-b2',5:'b2x-r6-dog b2x-r6-clock b2x-r6-table b2x-r6-library b2x-r6-bottle b2x-r6-night b2s-r6-kayak',6:'b2x-r7-cooks b2x-r7-teachers b2x-r7-nocar b2x-r7-moves b2x-r7-screens b2x-r7-languages b2s-r7-jobs',
7:'b2x-l1-calls b2x-l1-places b2x-l1-short b2s-l1-short listen-brothers-b2 listen-party-b2 listen-storm-b2 listen-gossip-b2 listen-next-summer-b2 listen-what-if-b2 listen-lost-walkers-b2',
8:'b2x-l2-stairs b2x-l2-night-market b2x-l2-bees b2s-l2-radio listen-museum-guide-b2 listen-village-b2 listen-empty-house-b2 listen-dancing-b2',9:'b2x-l3-mistakes b2x-l3-gifts b2x-l3-moving b2s-l3-jobs',10:'b2x-l4-silence b2x-l4-ferry b2x-l4-repair b2s-l4-author listen-four-day-week-b2'};
const BY={};for(const i in ONE)ONE[i].split(' ').forEach(s=>BY[s]=+i);
const WORDS=/^(Linking words|Conjunctions|Words people often|False friends|Make or do|Say, tell|GET:|Quite, pretty|Register|Made for you|B2 First.*)/;
const THEME=/^(Describing trends|Politics|Crime and the law|News and media|The news and media|The environment|Environment|Health|Describing a home|Idioms by topic: money)/;
const DRILLS=/^drill-(home|news|politics|countries)/;
const COLL=/^(Collocations|Idioms|Everyday idioms|Prepositions|Dependent prepositions)/;
const GRAM=/^(Modals in the Past|Reported speech|Wish|Future|If alternatives|Conditionals|Mixed|Participle|used to|Used to|Be used to|It is said|Narrative tenses|must, might|Must be|Relative clauses|Verb \+|Verbs with|have \/ get|Have something|The passive|Passive|Question tags|so, such|So, such|Comparatives|both, neither|would rather|Would|Worth doing|Articles|Past perfect|Modal verbs|Should, ought)/;
const OK=['quiz','circle','sort','gap','write'];
function place(slug,e){
  if(slug in BY)return BY[slug];
  const p=e.pack||'',t=e.type;
  if(p==='Spelling rules'&&e.level==='B1'&&OK.includes(t))return 11; /* there is no spelling at B2 yet */
  if(DRILLS.test(slug))return 14;if(/^drill-phrasal/.test(slug))return 12;
  if(/^words2-/.test(slug))return /gap$/.test(slug)?11:14;if(/^b2w-change/.test(slug))return 2;if(/^b2w-rewrite/.test(slug))return 3;
  if(e.level!=='B2'||!OK.includes(t)||/business|accounting/i.test(p+e.title))return -1;
  let m=slug.match(/^b2[xs]-u([1-4])/);if(m)return +m[1]-1;
  if(THEME.test(p))return 14;
  if(/^(Word formation|Compound adj)/.test(p))return 2;
  if(t==='write'&&(GRAM.test(p)||WORDS.test(p)))return 3;
  if(/^Phrasal verbs/.test(p))return 12;
  if(COLL.test(p))return 13;
  if(WORDS.test(p))return t==='gap'?1:0;
  return GRAM.test(p)?1:-1;
}
module.exports={place};
