/* Which extra exercises help with the goal of a road (his rule, 1 Jan 2027: "count only the ones that in useful for such goal"). Used by tools/ways/build.js for the Practise tab.
   An exercise counts when it is finished with a result, has the right level and trains something that is on the road. It counts once: the first rule that fits wins. What the road itself uses is not extra.
   A road = { skills: [[name, (x) => true/false], ...], order: names as shown, stages: the site topics of each stage }. x = { k: id, type, level, topic, title, area }. */
'use strict';
const has = (o) => { const s = new Set(Array.isArray(o) ? o : o.split(' ')); return (v) => s.has(v); };
/* no result at the end (wheel), only speaking, or only turning cards over */
const NO = new Set(['wheel', 'speak', 'flip']);
const plain = (s) => String(s || '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
module.exports = (EX, slugs, TOPIC) => {
const ALL = slugs.map((k) => ({ k, type: EX[k].type, level: EX[k].level || '', topic: TOPIC[k] || plain(EX[k].pack), title: plain(EX[k].title), area: EX[k].area || '' })).filter((x) => !NO.has(x.type));
/* ---- B1 level road: 12 stages, the site topics of each ---- */
const B1_STAGES = [
  ['Present simple', 'Present continuous', 'Questions'],
  ['Past simple', 'Irregular verbs', 'Past continuous', 'Past perfect'],
  ['Present perfect', 'Still, yet, already, even', 'Present perfect continuous', 'Used to', 'Be used to, get used to'],
  ['Future forms', 'when, as soon as, before + present', 'Conditionals', 'Unless, as long as, in case', 'Common mistakes: if: no will in the if-part', 'Yes, but only if…'],
  ['Articles', 'The with names', 'Much, many, some, any', 'Countable and uncountable', 'Something, anything, nothing', 'All, every, whole, each, none', 'Both, either, neither'],
  ['Comparatives and superlatives', 'Adjectives and adverbs', 'Adjective order', 'Quite, pretty, rather, fairly', 'Extreme adjectives: freezing, starving, huge', 'Bored or boring'],
  ['Prepositions', 'In, on, at: places', 'In, on, by: fixed phrases', 'During, for, while, by, until'],
  ['Modal verbs', 'Should, ought to, had better', "Must be, might be, can't be"],
  ['Pronouns and possessives', 'Relative clauses', 'Reported speech', 'Polite questions', 'Say, tell, speak, talk'],
  ['Passive voice', 'Have something done', 'Verbs with -ing or to', 'Worth doing, afraid to do'],
  ['Linking words', 'So, such, too, enough', 'To, for, so that'],
  ['Phrasal verbs', 'Phrasal verbs: in, out', 'Phrasal verbs: on, off', 'Phrasal verbs: up, down', 'Phrasal verbs: away, back', 'Dependent prepositions', 'Question tags', 'Short answers, so do I'],
];
const B1_MIXED = ['All English tenses', 'Typical Czech mistakes'];
/* word themes of the 12 stages */
const B1_WORDS = ['Family and relationships', 'Relationships', 'Housing', 'Travel and holidays (B1)', 'Transport and travel', 'Travel problems: delays, lost bags, complaints', 'Work and jobs (B1)', 'Sport and free time', 'Shopping', 'Clothes',
  'Feelings and emotions', 'Personality', 'Describing people: appearance', 'In town: places and directions', 'City vs Countryside', "Health: at the doctor's", 'At the doctor and in hospital', 'Food and drink', 'Food and restaurants',
  'Technology and computers', 'Money and banking', 'Environment and nature', 'Weather', 'School and education', 'False friends', 'Make or do', 'Collocations', 'Words by theme'];
const DRILLS = has('drill-feelings-and-personality drill-family-and-relationships drill-money-and-accounting drill-environment-and-nature travel-vocab');
const EXAM = /: exam practice$|for Schools$/, grammar = has([...B1_STAGES.flat(), ...B1_MIXED]), words = has(B1_WORDS);
const REWRITE = has('ask-about-write purpose-write lwai-b1-write ppc-form-write indirect-fix-write rel-join-write too-enough-write used-now-write ppx-since-write cmp-as-as-write rq-polite-write nn-make-write');
const b1 = (x) => x.level === 'B1';
const B1 = {
  skills: [
    ['Listening', (x) => b1(x) && x.type === 'listen'],
    ['Reading', (x) => b1(x) && (x.type === 'story' || (EXAM.test(x.topic) && /(Reading|Schools,|Maturita) Part \d|Schools, Part/.test(x.title)))],
    ['Spelling', (x) => b1(x) && (x.type === 'spell' || x.topic === 'Spelling rules' || /^words-.+-gap$/.test(x.k) || /spelling/i.test(x.title))],
    ['Change the word', (x) => b1(x) && x.topic === 'Word formation' && !/Common mistake/.test(x.title)],
    ['Rewrite the sentence', (x) => b1(x) && REWRITE(x.k)],
    ['New words', (x) => b1(x) && (words(x.topic) || DRILLS(x.k) || x.k === 'b1-simple-words-match')],
    /* grammar: also the easier A2 ones, because the road starts there */
    ['Grammar', (x) => (b1(x) || x.level === 'A2') && (grammar(x.topic) || (b1(x) && EXAM.test(x.topic)) || /^Common mistake/.test(x.title) && x.topic === 'Word formation')],
  ],
  order: ['Grammar', 'New words', 'Reading', 'Listening', 'Spelling', 'Change the word', 'Rewrite the sentence'],
  stages: B1_STAGES,
};
/* ---- Maturita road: the rules live in useful-for-maturita.js (0-9 = Part 1-10, 10-12 = word skills, 13 = words by theme) ---- */
const { place } = require('./useful-for-maturita.js');
const MAT_NAMES = [...Array.from({ length: 10 }, (_, i) => 'Part ' + (i + 1)), 'Spelling', 'Change the word', 'Rewrite the sentence', 'Words by theme'];
const MATURITA = { skills: MAT_NAMES.map((n, i) => [n, (x) => place(x.k, EX[x.k]) === i]), order: MAT_NAMES };
/* ---- B2 First: useful-for-b2-first.js (0-6 = Reading and Use of English Part 1-7, 7-10 = Listening Part 1-4) ---- */
const b2 = require('./useful-for-b2-first.js');
const B2_NAMES = [...[1, 2, 3, 4, 5, 6, 7].map((n) => 'Part ' + n), ...[1, 2, 3, 4].map((n) => 'Listening ' + n), 'Spelling', 'Phrasal verbs', 'Words that go together', 'Words by theme'];
const B2FIRST = { skills: B2_NAMES.map((n, i) => [n, (x) => b2.place(x.k, EX[x.k]) === i]), order: B2_NAMES };
/* ---- B1 Preliminary: useful-for-b1-preliminary.js (0-5 = Reading Part 1-6, 6-9 = Listening Part 1-4) ---- */
const b1p = require('./useful-for-b1-preliminary.js');
const B1P_NAMES = [...[1, 2, 3, 4, 5, 6].map((n) => 'Part ' + n), ...[1, 2, 3, 4].map((n) => 'Listening ' + n), 'Spelling', 'Change the word', 'Rewrite the sentence', 'Words by theme'];
const B1PRELIM = { skills: B1P_NAMES.map((n, i) => [n, (x) => b1p.place(x.k, EX[x.k]) === i]), order: B1P_NAMES };
/* ---- A2 Key: useful-for-a2-key.js (0-4 = Reading Part 1-5, 5-9 = Listening Part 1-5) ---- */
const a2k = require('./useful-for-a2-key.js');
const A2K_NAMES = [...[1, 2, 3, 4, 5].map((n) => 'Part ' + n), ...[1, 2, 3, 4, 5].map((n) => 'Listening ' + n), 'Grammar', 'New words', 'Spelling', 'Rewrite the sentence', 'Words by theme'];
const A2KEY = { skills: A2K_NAMES.map((n, i) => [n, (x) => a2k.place(x.k, EX[x.k]) === i]), order: A2K_NAMES };
/* ---- C1 Advanced: useful-for-c1-advanced.js (0-7 = Reading and Use of English Part 1-8, 8-11 = Listening Part 1-4) ---- */
const c1a = require('./useful-for-c1-advanced.js');
const C1A_NAMES = [...[1, 2, 3, 4, 5, 6, 7, 8].map((n) => 'Part ' + n), ...[1, 2, 3, 4].map((n) => 'Listening ' + n), 'Grammar', 'Rewrite the sentence', 'Phrasal verbs', 'Words that go together', 'Words by theme'];
const C1ADV = { skills: C1A_NAMES.map((n, i) => [n, (x) => c1a.place(x.k, EX[x.k]) === i]), order: C1A_NAMES };
const ROAD = { 'c1-advanced': C1ADV, 'a2-key': A2KEY, b1: B1, maturita: MATURITA, 'b2-first': B2FIRST, 'b1-preliminary': B1PRELIM };
/* { skill: [[id, title, stage], ...] } without the exercises in used */
return (id, used) => {
  const R = ROAD[id]; if (!R) throw new Error('tools/ways/useful.js has no rules for ' + id);
  const out = Object.fromEntries(R.order.map((n) => [n, []]));
  for (const x of ALL) { const s = R.skills.find(([, f]) => f(x)); if (s && !used.has(x.k)) out[s[0]].push([x.k, x.title, R.stages && s[0] === 'Grammar' ? R.stages.findIndex((t) => t.includes(x.topic)) + 1 : 0]); }
  return out;
};
};
