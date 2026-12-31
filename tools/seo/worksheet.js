/* Makes the worksheet pictures for the topic pages (23 Dec 2026): node tools/seo/worksheet.js
   Sentences come from our own gap-fill exercises, no answers on the picture; the PDF has a second page, also without answers. Needs Playwright. Run it by hand, the PNG is committed. */
const fs = require('fs'), vm = require('vm'), path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const R = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8');
const ctx = { window: {} }; ctx.window.window = ctx.window; vm.createContext(ctx);
const play = R('practice/play.html');
for (const s of [...play.matchAll(/<script src="(exercises[^"?]*\.js)/g)].map((m) => m[1])) vm.runInContext('(function(window){' + R('practice/' + s) + '\n})(window)', ctx);
const EX = ctx.window.EXERCISES;
const plain = (t) => String(t || '').replace(/<[^>]*>/g, '');
const AUX = "(?:am|is|are|'m|’m|'s|’s|'re|’re)";
const HAVE = "(?:have|has|'ve|’ve|'s|’s|haven't|hasn't|haven’t|hasn’t)";
// re = what the correct answer looks like, not = words in the sentence that mean another tense
const SETS = [
  { slug: 'present-simple', title: 'Present simple', cz: 'Přítomný čas prostý', rule: 'I / you / we / they work. He / she / it works. Questions and negatives: do / does + the base verb (Does she work here? She doesn’t work here.). Use it for habits and for what is always true.', file: 'present-simple-worksheet-a1-a2.png', url: 'practice/topic-present-simple.html',
    fixed: { gaps: [['My brother ___ (work) in a hospital.', 'A1'], ['We ___ (not / eat) meat.', 'A1'], ['___ you ___ (speak) German?', 'A1'], ['Water ___ (boil) at 100 degrees.', 'A2'], ['She ___ (not / watch) TV in the morning.', 'A1'], ['What time ___ the shop ___ (open)?', 'A2'], ['My son ___ (go) to bed at eight.', 'A1']].map(([t, l]) => ({ t, l })),
      choices: [['My parents ___ in a small village.', ['live', 'lives', 'living'], 'A1'], ['___ your sister like cats?', ['Does', 'Do', 'Is'], 'A1'], ['Tom ___ his grandma every Sunday.', ['visits', 'visit', 'visites'], 'A1'], ['I ___ understand this word.', ['don’t', 'doesn’t', 'am not'], 'A2'], ['He ___ late for work.', ['is never', 'never is', 'don’t is'], 'A2']].map(([t, o, l]) => ({ t, o, l, c: o[0] })) } },
  { slug: 'present-continuous', skip: /new bridge|being repaired|My car ___/i, title: 'Present continuous', cz: 'Přítomný čas průběhový', rule: 'am / is / are + verb-ing: I am working. She is working. Use it for now, around now and for arrangements.', url: 'practice/topic-present-continuous.html',
    re: new RegExp('^' + AUX + '\\s+(not\\s+)?(?!going\\b)\\w+ing\\b', 'i'), not: /\b(was|were|yesterday|last|ago|will|tomorrow|next|have|has|been|August|September|July|June|May|Saturday|Sunday|Monday|Tuesday|Wednesday|Thursday|Friday|tonight|going to)\b/i },
  { slug: 'present-perfect', skip: /tickets ___|meeting ___|^I ___ two sisters|drive on the right|every year\. A mechanic|My dad ___|a big garden|work at weekends|my eyes|You look tired/i, title: 'Present perfect', cz: 'Předpřítomný čas', rule: 'have / has + past participle: I have seen it. She has finished. Use it for experience (ever, never), for a result now (just, already, yet) and for what still goes on (for, since).', url: 'practice/topic-present-perfect.html',
    re: new RegExp('^' + HAVE + '\\s+(not\\s+|never\\s+|already\\s+|just\\s+|ever\\s+)?(?!been\\s+\\w+ing)\\w+', 'i'), not: /\b(yesterday|ago|last (week|year|night|month)|in (19|20)\d\d|when I was)\b/i },
  { slug: 'past-simple', skip: /sightseeing|If only|will also be|will be ___/i, title: 'Past simple', cz: 'Minulý čas prostý', rule: 'Regular verbs: verb + -ed (worked). Irregular verbs change (went, saw, had). Questions and negatives: did / didn’t + the base verb. Only be is different: was / were, no did.', url: 'practice/topic-past-simple.html',
    re: /^(\w+ed|went|saw|had|did|came|took|made|got|bought|ate|gave|found|told|wrote|met|ran|left|spent|woke|sat|read|began|knew|thought|wore|drove|was|were|slept|lost|paid)$/i, not: /\b(have|has|had|been|when|while|was|were|having|is|are|am)\b/i },
  { slug: 'past-perfect', title: 'Past perfect', cz: 'Předminulý čas', rule: 'had + past participle: what happened before a moment in the past. When I arrived, the film had already started. (First the film started, then I arrived.)', url: 'practice/topic-past-perfect.html',
    re: /^(had|hadn't|hadn’t)\s+(already\s+|never\s+|just\s+)?(?!to\b|better\b|been\s+\w+ing)\w+$/i, not: /xxxx/ },
  { slug: 'future-forms', skip: /have\) a baby|Tomorrow I ___|Next summer we/i, title: 'Future forms', cz: 'Budoucí časy a vyjádření budoucnosti', rule: 'will for decisions, offers and predictions. Be going to for plans and what we can see. Present continuous for arrangements. Present simple for timetables.', url: 'practice/topic-future-forms.html',
    re: new RegExp("^(will|'ll|’ll|won't|won’t|" + AUX + "\\s+(not\\s+)?going to)\\s+\\w+", 'i'), not: /xxxx/ },
  { slug: 'conditionals', skip: /the lottery|If only|I wish|wish I|wishes|You can watch TV|\(I failed\)|I'll call you|Wash your hands|had ___ hurry|He was tired|You.d ___ not|the vase|If it rains tomorrow, I/i, title: 'Conditionals', cz: 'Podmínkové věty', topic: /conditional|if alternatives|wish, if only|unless/i, gapHead: 'Write the correct form of the verb in brackets.', rule: 'If + present, will (real future). If + past, would (not true now). If + had + past participle, would have + past participle (unreal past). We do not normally use would in the if-part.', url: 'practice/topic-conditionals.html' },
  { slug: 'passive-voice', skip: /new hospital|known ___|believed to|said that|is ___ that|past perfect|\) \u2192|→|^A hotel|^More information|resigned|will be ___|a helmet here/i, title: 'Passive voice', cz: 'Trpný rod', topic: /passive|is said that/i, exclude: /passive to active/i, rule: 'be + past participle: The flat was sold in May. Use it when we do not know who did it, or it is not important or obvious. Add by + the doer if you need it.', url: 'practice/topic-passive-voice.html' },
  { slug: 'modal-verbs', skip: /^(Fish|Birds) |without stopping|can't ___ seen|Not bad|\(criticism\)|^___ you like|^___ you help|^I ___ help you|^You ___ check|^You ___ have told|cheated|more money, I ___|forklift|Can you help me\? — /i, gapHead: 'Write the missing word, or the correct form of the verb in brackets.', title: 'Modal verbs', cz: 'Modální slovesa', topic: /modal|can, can.t|can \/ can.t|must, might|have to|needn.t|would rather/i, rule: 'can, could, should, must, might + the base verb (no -s, no to). should = advice. must = it is necessary, or I am sure. mustn’t = it is not allowed. don’t have to = it is not necessary.', url: 'practice/topic-modal-verbs.html' },
  { slug: 'articles', gapHead: 'Write a / an / the, or nothing (–).', skip: /plural|^one |^___ are my keys|two ___|prison|Kilimanjaro|government wanted/i, title: 'Articles', cz: 'Členy (a / an / the)', topic: /^articles|a \/ an|a, the or nothing/i, rule: 'a / an = one of many, or the first time we mention it. the = we both know which one, or there is only one. No article when we talk about things in general: I like music. One countable thing normally needs a word in front (a, the, my…).', url: 'practice/topic-articles.html' },
  { slug: 'prepositions', gapHead: 'Write the correct preposition.', title: 'Prepositions', cz: 'Předložky', topic: /^prepositions|in, on, at|words \+ prepositions/i, rule: 'Time: at six, on Monday, in May / in 2019. Place: at a point (at the door), in a space (in the kitchen), on a surface (on the shelf).', url: 'practice/topic-prepositions.html' },
  { slug: 'reported-speech', gapHead: 'Finish the reported sentence.', title: 'Reported speech', cz: 'Nepřímá řeč', topic: /reported speech/i, rule: 'After said / told the verb usually moves back: am / is → was, will → would, can → could. Reported questions: normal word order, no do / does (She asked where I lived). Yes / no questions: if or whether. We say told me, but not said me.', url: 'practice/topic-reported-speech.html' },
  { slug: 'relative-clauses', skip: /used ___ cutting|looks ___ a small|opposite ___ hot/i, gapHead: 'Write who, which, that, whose or where (or like).', title: 'Relative clauses', cz: 'Vztažné věty', topic: /relative clauses|passive to active/i, rule: 'who = people, which = things, that = people or things, whose = belonging to, where = places. Do not add another pronoun: the film that we saw (not “saw it”). With commas, never that: My grandma, who is ninety, still drives.', url: 'practice/topic-relative-clauses.html' },
  { slug: 'comparatives-and-superlatives', skip: /Everest is the ___/i, gapHead: 'Write the correct form of the word in brackets.', title: 'Comparatives and superlatives', cz: 'Stupňování přídavných jmen', topic: /comparing adjectives|comparatives|superlatives/i, rule: 'Short words and words with -y: cheaper, the cheapest; easier, the easiest. Other longer words: more expensive, the most expensive. Irregular: good, better, the best. After a comparative we use than; with a superlative we use the.', url: 'practice/topic-comparatives-and-superlatives.html' },
  { slug: 'present-perfect-continuous', gapHead: 'Write the correct form of the verb in brackets.', title: 'Present perfect continuous', cz: 'Předpřítomný čas průběhový', topic: /present perfect continuous/i, rule: 'have / has been + verb-ing: I have been waiting for an hour. Use it for an activity that started in the past and continues, or has just stopped and we see the result. Use for and since.', url: 'practice/topic-present-perfect-continuous.html' },
  { slug: 'past-continuous', skip: /Before 1776|August 1945|keys on Monday|the answer, so|living in Texas|see\) a film|first ___|walk\) past|look\) straight|cowboys|show ___|Britain|Before TV|owl was sitting/i, gapHead: 'Write the correct form of the verb in brackets.', title: 'Past continuous', cz: 'Minulý čas průběhový', topic: /past continuous/i, rule: 'was / were + verb-ing: I was cooking when the phone rang. Use it for an action in progress at a moment in the past, often interrupted by a shorter action in past simple.', url: 'practice/topic-past-continuous.html' },
  { slug: 'question-tags', gapHead: 'Write the correct question tag.', title: 'Question tags', cz: 'Dovětkové otázky', topic: /question tags/i, rule: 'Positive sentence + negative tag: You like tea, don’t you? Negative sentence + positive tag: She isn’t here, is she? The tag repeats be, the auxiliary have or a modal verb. If there is none, use do / does / did.', url: 'practice/topic-question-tags.html' },
  { slug: 'spelling-and-numbers', gapHead: 'Write the numbers in words, and the words in digits.', title: 'Spelling and numbers', cz: 'Hláskování a čísla', topic: /(?!)/, rule: '-teen is long and strong: fifteen (15). -ty is short: fifty (50). Tens come first: twenty-one (21). The letter E sounds like “ee” and the letter I sounds like “eye”.', url: 'practice/topic-spelling-and-numbers.html' },
];

// 28 Dec 2026: topic articles in tools/topics/NAME.js bring their own hand-written sentences
for (const f of fs.readdirSync(path.join(__dirname, '..', 'topics')).filter((x) => x.endsWith('.js')).sort()) {
  const A = require(path.join(__dirname, '..', 'topics', f)), W = A.worksheet; if (!W) continue;
  const slug = A.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  for (const x of [...(W.gaps || []), ...(W.choices || [])]) if (!/___/.test(x[0]) || !/^[ABC][12]$/.test(x[x.length - 1])) throw new Error(`${f}: ${x[0]}`);
  SETS.push({ slug, title: A.name, cz: A.cz, gapHead: W.gapHead, rule: W.rule, url: `practice/topic-${slug}.html`, fixed: { gaps: (W.gaps || []).map(([t, l]) => ({ t, l })), choices: (W.choices || []).map(([t, o, l]) => ({ t, o, l, c: o[0] })) } });
}

// 28 Dec 2026: articles written as text (tools/topics/NAME.txt): sentences come from the exercises of the topic, with the missing words in a box
const PACKS = { 'Idioms': /idioms/i, 'Collocations': /collocations/i, 'Business English': /business english|negotiat/i, 'Accounting': /accounting and finance/i };
for (const f of fs.readdirSync(path.join(__dirname, '..', 'topics')).filter((x) => /^[^_].*\.txt$/.test(x)).sort()) {
  const A = require(path.join(__dirname, '..', 'topics', '_text.js')).parse(R('tools/topics/' + f), f, EX); if (!A._ws) throw new Error(f + ': "ws:" (the Remember box of the worksheet) is missing');
  const slug = A.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, ''), re = PACKS[A.name], cz = A.cz || (R('tools/seo/build.js').match(new RegExp('(["\'])' + A.name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\1: (["\'])(.*?)\\2')) || [])[3];
  const skip = A._wsskip ? new RegExp(A._wsskip, 'i') : /(?!)/, gaps = [], choices = [], pairs = [], ok = (t) => !/img:|<|^\s*$/.test(t) && !skip.test(t);
  for (const e of Object.values(EX)) {
    if (!(re ? re.test(e.pack || '') || re.test(plain(e.title)) : plain(e.pack) === A.name) || !/^[ABC][12]$/.test(e.level)) continue;
    if (e.type === 'gap') for (const i of e.items || []) { const a = [].concat(i.answer)[0] || '', t = i.text || ''; if (ok(t) && (t.match(/___/g) || []).length === 1 && t.length < 88 && a && !/\(/.test(t)) gaps.push({ t, l: e.level, a }); }
    if (e.type === 'quiz') for (const i of e.items || []) { const o = i.options || []; if (!i.img && ok(i.q || '') && (i.q.match(/___/g) || []).length === 1 && i.q.length < 88 && o.join('').length < 56 && ok(o.join(' ') || ' ')) choices.push({ t: i.q, o, l: e.level, c: o[i.answer] }); }
    if (e.type === 'match') for (const [w, m] of e.pairs || []) if (ok(w) && ok(m) && w.length < 28 && m.length < 70 && !/[.?!]$/.test(m) && !/[.?!,]$/.test(w)) pairs.push({ t: `___ = ${m}`, l: e.level, a: w });
  }
  SETS.push({ slug, title: A.name, cz: JSON.parse('"' + cz.replace(/"/g, '\\"') + '"'), rule: A._ws, url: `practice/topic-${slug}.html`, bank: true, fixed: { hand: A.wg.map(([t, a, l]) => ({ t, a, l })), gaps, choices, pairs } });
}

// 26 Dec 2026: Ondrej's review of the picked sentences. skip = drop (other tense, off the page's rule, ambiguous), add = hand-written replacements.
const g = (t, l) => ({ t, l }), q = (t, o, l) => ({ t, o, l, c: o[0] });
const FIX = {
  'spelling-and-numbers': { skip: /(?!)/, add: { gaps: [g('13 = ___', 'A1'), g('30 = ___', 'A1'), g('40 = ___', 'A1'), g('12 = ___', 'A1'), g('eighty-eight = ___', 'A1'), g('one hundred and five = ___', 'A1'), g('oh, double five, two = ___', 'A1')], choices: [q('Which letter sounds like “eye”?', ['I', 'E', 'A'], 'A1'), q('Which letter rhymes with “play”?', ['K', 'Q', 'C'], 'A1'), q('Which letter is “double you”?', ['W', 'V', 'U'], 'A1'), q('The end of the word is long and strong. Which number is it?', ['15', '50', '5'], 'A1'), q('Which spelling is correct?', ['ninety', 'ninty', 'ninetty'], 'A1')] } },
  'present-continuous': { skip: /This week I ___/, add: { gaps: [g('Why are you wearing a coat? Because it ___ (rain).', 'A2')], choices: [] } },
  'present-perfect': { skip: /At the airport you|He has finished, ___|We ___ to Vienna twice|I ___ the book\. You can have it now|How many emails ___ today/, add: { gaps: [g('We ___ (be) to Vienna twice this year.', 'A2'), g('I ___ (never / eat) sushi.', 'A2')], choices: [q('I ___ the book, so I know the end.', ['have read', 'read yesterday', 'am reading'], 'B1')] } },
  'past-simple': { skip: /through the town|We ___ to the park together|He ___ me a funny story|She ___ born in 1990|I ___ the exam! I got|At noon yesterday it/, add: { gaps: [g('Last summer they ___ (march) through the town in a big parade.', 'A2'), g('Last Saturday we ___ to the park together. (go)', 'A2'), g('Last night he ___ me a funny story. (tell)', 'A2')], choices: [q('She ___ born in Brno in 1990.', ['was', 'is', 'has been'], 'A2'), q('I ___ the exam yesterday.', ['passed', 'pass', 'have passed'], 'B1')] } },
  'past-perfect': { skip: /If only I|If I ___ \(listen\)/, add: { gaps: [g('I was cold because I ___ (leave) my coat at home.', 'B1'), g('She ___ (never / see) snow before, so she was very excited.', 'B1')], choices: [] } },
  'future-forms': { skip: /By Friday|Don't come at 7|By June he|This time tomorrow|If it rains|Next Sunday she ___ a cake|We ___ \(fly\) to Rome/, add: { gaps: [g('Look at those clouds! It ___ (rain).', 'A2'), g("I'm tired. I ___ (go) to bed early tonight.", 'A2')], choices: [q('Here are our tickets. We ___ to Rome next Saturday.', ['are flying', 'flew', 'have flown'], 'A2'), q("Next Sunday she ___ a cake for my birthday. She has already bought the eggs.", ['is going to bake', 'bakes', 'baked'], 'A2'), q('We have no milk. — I ___ and buy some.', ["'ll go", 'am going', 'go'], 'B1')] } },
  'present-perfect-continuous': { skip: /We ___ \(not \/ sleep\)|I ___ English for two years|I ___ the book/, add: { gaps: [g('They ___ (not / answer) my calls this week.', 'B1')], choices: [q('I ___ English since 2022.', ['have been learning', 'learn', 'am learning'], 'B1')] } },
  'past-continuous': { skip: /At eight o’clock last night I|The elephant was drinking|At noon yesterday it/, add: { gaps: [g('At eight o’clock last night I ___ (watch) a film.', 'A2')], choices: [q('At noon yesterday it ___.', ['was raining', 'has rained', 'is raining'], 'A2')] } },
};
for (const S of SETS) { const F = FIX[S.slug]; if (!F) continue; S.skip = new RegExp((S.skip ? S.skip.source + '|' : '') + F.skip.source, 'i'); S.add = F.add; }
/* 28 Dec 2026: sentences outside the levels of the topic went, these came instead */
const PLUS = {
  'present-perfect': { gaps: [g('My parents ___ (live) in this house since 2005.', 'B1'), g('She ___ (lose) her keys, so she can’t get in.', 'B1')], choices: [q('They ___ to Japan three times, and they want to go again.', ['have been', 'are', 'were being'], 'A2')] },
  'past-simple': { gaps: [g('I ___ (not / see) Eva at the party last night.', 'A2')], choices: [q('___ you watch the match yesterday?', ['Did', 'Do', 'Were'], 'A2')] },
  'future-forms': { gaps: [g('I promise I ___ (not / tell) anyone.', 'B1'), g('The phone is ringing. — I ___ (get) it!', 'A2')], choices: [q('Careful! You ___ that glass!', ['are going to drop', 'drop', 'dropped'], 'A2')] },
  'past-continuous': { gaps: [g('They ___ (not / listen) when the teacher asked them.', 'B1')], choices: [] },
  'modal-verbs': { skip: /working late again|not talk during/, gaps: [g('When I was five, I ___ swim, but now I’m a good swimmer.', 'A2'), g('She ___ speak three languages when she was only ten.', 'A2')], choices: [] },
  'prepositions': { skip: /The cat jumped/, gaps: [], choices: [] },
};
for (const S of SETS) { const P = PLUS[S.slug]; if (!P) continue; S.plus = P; if (P.skip) S.skip = new RegExp((S.skip ? S.skip.source + '|' : '') + P.skip.source, 'i'); }
const KEEP = JSON.parse(fs.readFileSync(path.join(__dirname, 'worksheet-keep.json'), 'utf8')); // the sentences Ondrej reviewed on 26 Dec; only these (plus S.add) are used for those sets
/* 28 Dec 2026: a worksheet has the levels of its topic (one, or two neighbours; topic-levels.json is written by build.js), and only sentences of those levels */
const BANDS = JSON.parse(fs.readFileSync(path.join(__dirname, 'topic-levels.json'), 'utf8')), { band } = require('./levels.js');
const LV = ['A1', 'A2', 'B1', 'B2', 'C1'];
const hash = (str) => [...str].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
function collect(S) {
  const B = BANDS[S.title], inB = (a) => (a || []).filter((x) => !B || B.includes(x.l));
  if (S.fixed && inB([...S.fixed.gaps || [], ...S.fixed.choices || [], ...S.fixed.hand || []]).length >= 8) S = { ...S, fixed: Object.fromEntries(Object.entries(S.fixed).map(([k, v]) => [k, inB(v)])) };
  const r = collectAll(S), byL = (a, b) => LV.indexOf(a.l) - LV.indexOf(b.l); if (S.plus) { r.gaps = [...r.gaps, ...S.plus.gaps].sort(byL); r.choices = [...r.choices, ...S.plus.choices].sort(byL); } const I = { gaps: inB(r.gaps), choices: inB(r.choices) }; return I.gaps.length + I.choices.length < 8 ? r : I; /* too few of the level: the easier neighbours stay */
}
function collectAll(S) {
  if (S.bank) { /* one use of every answer; sentences first, then word = meaning until there are seven */
    const one = (arr, key) => arr.filter((x, i) => arr.findIndex((y) => String(y[key]).toLowerCase() === String(x[key]).toLowerCase()) === i), sp = (arr, n) => arr.length <= n ? arr : Array.from({ length: n }, (_, i) => arr[Math.floor(i * arr.length / n)]);
    const choices = sp(one(S.fixed.choices, 't'), 5), n = 12 - choices.length, hand = S.fixed.hand.slice(0, n), gaps = [...hand, ...sp(one(S.fixed.gaps, 'a').filter((x) => !hand.some((y) => y.a.toLowerCase() === x.a.toLowerCase())), n - hand.length)];
    if (gaps.length < n) gaps.push(...sp(one(S.fixed.pairs, 'a').filter((p) => !gaps.some((x) => x.a.toLowerCase() === p.a.toLowerCase())), n - gaps.length));
    return { gaps, choices };
  }
  if (S.fixed) return S.fixed;
  const gaps = [], choices = [];
  for (const [k, e] of Object.entries(EX)) {
    if (!LV.includes(e.level) || e.level === 'C1') continue;
    if (S.topic && !((S.topic.test(e.pack || '') || S.topic.test(plain(e.title))) && !(S.exclude && (S.exclude.test(e.pack || '') || S.exclude.test(plain(e.title)))))) continue;
    for (const i of e.items || []) {
      if (S.skip && S.skip.test(i.text || i.q || '')) continue;
      if (S.topic) {
        if (S.skip && S.skip.test(i.text || i.q || '')) continue;
        if (e.type === 'gap' && i.text && /___/.test(i.text)) gaps.push({ t: i.text, l: e.level });
        else if (e.type === 'quiz' && i.q && /___/.test(i.q) && i.options && i.options.length >= 2 && !i.q.includes('"')) choices.push({ t: i.q, o: i.options, l: e.level, c: i.options[i.answer] });
        continue;
      }
      if (e.type === 'gap' && i.text && /___/.test(i.text) && /\(([^)]+)\)/.test(i.text)) {
        const a = [].concat(i.answer)[0] || ''; if (S.re.test(a) && !S.not.test(i.text) && !/\(.*(now|every|always|never|often|usually|sometimes|\d|%).*\)/i.test(i.text)) gaps.push({ t: i.text, l: e.level });
      } else if (e.type === 'quiz' && i.q && /___/.test(i.q) && i.options && i.options.length >= 2 && !i.q.includes('"')) {
        const c = i.options[i.answer]; if (c && S.re.test(c) && !S.not.test(i.q)) choices.push({ t: i.q, o: i.options, l: e.level, c });
      }
    }
  }
  if (S.add) { const K = new Set(KEEP[S.slug] || []); for (const arr of [gaps, choices]) for (let i = arr.length - 1; i >= 0; i--) if (!K.has(arr[i].t)) arr.splice(i, 1); gaps.push(...S.add.gaps); choices.push(...S.add.choices); }
  const byL = (a, b) => LV.indexOf(a.l) - LV.indexOf(b.l);
  const uniq = (arr) => arr.filter((x, i) => arr.findIndex((y) => y.t === x.t) === i);
  return { gaps: uniq(gaps).sort(byL), choices: uniq(choices).sort(byL) };
}
/* 31 Dec 2026: page 2 of the PDF: pictures from the article, C = correct the mistakes, D = own sentences. No answers (his decision, 23 Dec 2026). The picture (PNG) shows page 1 only. */
const curl = (s) => s.replace(/'/g, '’'), INFO = {};
{ let k; for (const l of R('tools/seo/worksheet-mistakes.txt').split('\n')) { if (!l.trim() || l[0] === '/') continue; if (l.startsWith('# ')) { k = INFO[l.slice(2)] = INFO[l.slice(2)] || { x: [], no: [] }; continue; } if (l.startsWith('! ')) { k.no.push(l.slice(2)); continue; } const [q, y] = l.split(' -> '); if (!y) throw new Error('worksheet-mistakes.txt: ' + l); k.x.push([q, y]); } }
function article(S) { /* the pictures and the mistakes are read from the finished page, so run build.js first */
  const h = R(S.url), clean = (t) => curl(plain(t).replace(/&amp;/g, '&').replace(/&#45;/g, '-').replace(/\s+/g, ' ').trim()), I = INFO[S.slug] || { x: [], no: [] };
  const list = (h.match(/Common mistakes<\/h3>[\s\S]*?<ul>([\s\S]*?)<\/ul>/) || [])[1], x = [...I.x];
  if (list) for (const m of list.matchAll(/<li>([\s\S]*?)<\/li>/g)) { const [w, r] = clean(m[1]).split(' → '); if (r && !r.startsWith('...')) x.push([w, r.replace(/ \([^)]*\)$/, '')]); }
  for (const m of h.matchAll(/<p class="no"><span class="vh">Wrong: <\/span>([\s\S]*?)<\/p><p class="ok"><span class="vh">Right: <\/span>([\s\S]*?)<\/p>/g)) x.push([clean(m[1]), clean(m[2])]);
  const pics = [...h.matchAll(/(<svg viewBox="0 0 340 (\d+)"[\s\S]*?<\/svg>)(?:<span class="lfcz"[^>]*>Na obrázku: ([\s\S]*?)<\/span>)?/g)].map((m) => ({ svg: m[1].replace('max-width:560px', 'max-width:none').replace('margin:14px 0 18px', 'margin:0'), h: +m[2], cz: m[3] ? clean(m[3]) : '' }));
  pics.sort((a, b) => a.h - b.h); /* two of about the same height stand next to each other */
  let best = pics.slice(0, 2), d = 1e9; for (let i = 0; i + 1 < pics.length; i++) if (pics[i + 1].h <= 260 && pics[i + 1].h - pics[i].h < d) { d = pics[i + 1].h - pics[i].h; best = [pics[i], pics[i + 1]]; }
  return { x: x.filter((y) => !I.no.some((z) => y[0].startsWith(z))).slice(0, 6), pics: best };
}
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
(async () => {
  const { chromium } = require('playwright'); const b = await chromium.launch();
  const MAN = (() => { try { return JSON.parse(fs.readFileSync(path.join(ROOT, 'assets', 'worksheets', 'manifest.json'), 'utf8')); } catch (e) { return {}; } })(); const ONLY = process.env.ONLY ? process.env.ONLY.split(',') : null;
  for (const S of SETS) {
    if (ONLY && !ONLY.includes(S.slug)) continue;
    const { gaps, choices } = collect(S);
    const spread = (arr, n) => arr.length <= n ? arr : Array.from({ length: n }, (_, i) => arr[Math.floor(i * arr.length / n)]);
    const nG = S.bank ? gaps.length : Math.min(gaps.length, choices.length ? 7 : 12), g = spread(gaps, nG), ch = spread(choices, Math.min(choices.length, 12 - g.length));
    const used = [...g, ...ch]; if (process.env.SHOW) { console.log('==', S.slug); g.forEach((x) => console.log(' G', x.l, x.t)); ch.forEach((x) => console.log(' Q', x.l, x.t, '|', x.o.join('/'), '=>', x.c)); } if (used.length < (S.bank ? 6 : 8)) { console.log('TOO FEW', S.title, used.length); continue; }
    S.levelLabel = band(used.map((x) => x.l)).join('–');
    S.file = S.file || S.slug + '-worksheet.png'; S.level = S.levelLabel;
    let n = 0;
    const gapRows = g.map((x) => `<li><span class="n">${++n}</span><span>${esc(x.t).replace(/___/g, '<u></u>')}</span></li>`).join('');
    const chRows = ch.map((x) => { const o = x.o.slice(); const r = hash(x.t) % o.length; const rot = o.slice(r).concat(o.slice(0, r)); return `<li><span class="n">${++n}</span><span>${esc(x.t).replace(/___/g, '<u class="s"></u>')}<br><i>${rot.map((z) => esc(z)).join('  /  ')}</i></span></li>`; }).join('');
    const parts = (g.length ? `<h2>${ch.length ? 'A · ' : ''}${esc(S.bank ? 'Write the words from the box.' : S.gapHead || 'Write the correct form of the verb in brackets.')}</h2>${S.bank ? `<p class="bank">${g.map((x) => x.a).sort((a, b) => a.localeCompare(b, 'en')).map(esc).join(' &nbsp;·&nbsp; ')}</p>` : ''}<ol>${gapRows}</ol>` : '') + (ch.length ? `<h2 style="margin-top:22px">${g.length ? 'B · ' : ''}Circle the correct answer.</h2><ol>${chRows}</ol>` : '');
    const html = `<!doctype html><meta charset="utf-8"><style>@page{size:1240px 1754px;margin:0}
      *{box-sizing:border-box}body{margin:0;width:1240px;height:1754px;background:#FBF5E6;color:#0E1A33;font:28px/1.35 "DM Sans",Inter,Arial,sans-serif;padding:84px 96px;position:relative}
      .top{display:flex;justify-content:space-between;align-items:center;font:700 26px Georgia,serif;color:#6B4A31}.top b{color:#C9A45C;font-style:italic}
      h1{font:700 78px/1.05 Georgia,serif;margin:44px 0 6px}.cz{font:italic 34px Georgia,serif;color:#6B4A31;margin:0 0 22px}
      .lv{display:inline-block;background:#F5C842;border-radius:99px;padding:4px 20px;font-weight:700;font-size:24px;margin-left:14px;vertical-align:middle}
      .box{background:#F3E7C6;border:2px solid #D9B968;border-radius:18px;padding:18px 26px;margin:20px 0 30px;font-size:26px}
      .name{display:flex;gap:40px;font-size:24px;color:#6B4A31;margin-bottom:26px}.name span{flex:1;border-bottom:2px solid #C9A45C;padding-bottom:2px}
      h2{font-size:28px;margin:0 0 14px}ol{list-style:none;padding:0;margin:0}li i{font-size:25px;color:#6B4A31;font-style:normal;font-weight:600}li{display:flex;gap:18px;padding:10px 0;border-bottom:1.5px dashed #D9C79A}
      .bank{margin:0 0 8px;font-weight:700;font-size:25px;border:2px dashed #C9A45C;border-radius:14px;padding:12px 18px}${S.bank ? 'h1{font-size:62px;margin-top:30px}li{padding:7px 0}.box{margin:14px 0 20px;padding:14px 24px}h2{margin-bottom:8px}.name{margin-bottom:18px}' : ''}
      .n{flex:none;width:44px;height:44px;border-radius:50%;background:#0E1A33;color:#F5C842;font-weight:700;display:flex;align-items:center;justify-content:center;font-size:24px}
      u.s{width:70px}u{display:inline-block;width:190px;border-bottom:3px solid #0E1A33;text-decoration:none;margin:0 4px}
      .page{position:absolute;left:0;width:1240px;height:1754px;background:#FBF5E6;padding:84px 96px}.page h1{font-size:46px;margin:36px 0 22px}.page h2{margin:0 0 6px}.page h2+p{margin:0 0 10px;font:italic 24px Georgia,serif;color:#6B4A31}
      .pics{display:flex;gap:28px;align-items:flex-start;margin:0 0 30px}.pics div{flex:1;max-width:510px}.pics p{margin:8px 4px 0;font:italic 21px/1.3 Georgia,serif;color:#6B4A31}
      .fix li{display:block;padding:12px 0 0;border:0}.fix .q{display:flex;gap:18px;align-items:center}.line{height:46px;border-bottom:2px solid #C9A45C;margin-left:62px}.own .line{margin-left:0;height:54px}
      .foot{position:absolute;left:96px;right:96px;bottom:70px;display:flex;justify-content:space-between;gap:24px;font-size:${S.url.length > 58 ? 16 : S.url.length > 48 ? 18 : 20}px;white-space:nowrap;color:#6B4A31;border-top:2px solid #D9B968;padding-top:18px}</style>
      <div class="top"><span>Lesson <b>Follow</b> Up</span><span>Free English worksheet</span></div>
      <h1>${esc(S.title)}<span class="lv">${S.level.replace('-','–')}</span></h1><p class="cz">${esc(S.cz)}</p>
      <div class="box"><b>Remember:</b> ${esc(S.rule)}</div>
      <div class="name"><span>Name:</span><span>Date:</span></div>
      ${parts}
      <div class="foot"><span>Practise online, free: lessonfollowup.com/${S.url}</span><span>© Ondřej Veverka</span></div>`;
    const pg = await b.newPage({ viewport: { width: 1240, height: 1754 } }); await pg.setContent(html); await pg.waitForTimeout(300);
    { /* the last sentences go when the page is too full; the box follows */ await pg.evaluate(() => { const foot = document.querySelector('.foot'), ols = () => [...document.querySelectorAll('ol')]; while (ols().at(-1).getBoundingClientRect().bottom > foot.getBoundingClientRect().top - 12) ols().at(-1).lastElementChild.remove(); }); }
    const [kG, kC] = await pg.evaluate((two) => { const l = [...document.querySelectorAll('ol')].map((o) => o.children.length); return two ? l : [l[0], 0]; }, !!(g.length && ch.length)), A = g.length ? g.slice(0, kG) : [], B = g.length ? ch.slice(0, kC) : ch.slice(0, kG), art = article(S);
    const foot = (k) => `<div class="foot"><span>Practise online, free: lessonfollowup.com/${S.url}</span><span>${k} / 2 &nbsp; © Ondřej Veverka</span></div>`, top = '<div class="top"><span>Lesson <b>Follow</b> Up</span><span>Free English worksheet</span></div>';
    const X = art.x.length >= 3 ? art.x : [], c0 = A.length + B.length, D = X.length ? (A.length && B.length ? 'D' : 'C') : 'C', C = A.length && B.length ? 'C' : 'B';
    const p2 = `<div class="page" style="top:1754px">${top}<h1>${esc(S.title)}</h1>${art.pics.length ? `<div class="pics">${art.pics.map((p) => `<div>${p.svg}${p.cz ? `<p>${esc(p.cz)}</p>` : ''}</div>`).join('')}</div>` : ''}
      ${X.length ? `<h2>${C} · There is a mistake in each line. Write it correctly.</h2><p>V každém řádku je chyba. Napiš to správně.</p><ol class="fix">${X.map((x, i) => `<li><div class="q"><span class="n">${c0 + i + 1}</span><span>${esc(x[0])}</span></div><div class="line"></div></li>`).join('')}</ol>` : ''}
      <div class="own"><h2 style="margin-top:34px">${D} · ${S.bank ? 'Choose words from page 1. Write your own sentences with them.' : 'Your turn. Write true sentences about your life.'}</h2><p>${S.bank ? 'Vyber si slova ze strany 1 a napiš s nimi vlastní věty.' : 'Teď ty. Napiš pravdivé věty o svém životě. '}</p></div>${foot(2)}</div>`;
    const over = await pg.evaluate((a) => { document.body.insertAdjacentHTML('beforeend', a); const P = document.querySelector('.page'), y = (e) => e.getBoundingClientRect(), lim = y(P.querySelector('.foot')).top - 16, own = P.querySelector('.own'), full = () => y(own).bottom + 54 * 4 > lim, fix = P.querySelector('.fix');
      while (fix && full() && fix.children.length > 4) fix.lastElementChild.remove(); for (let w = 480; full() && w >= 380; w -= 20) P.querySelectorAll('.pics div').forEach((d) => { d.style.maxWidth = w + 'px'; });
      while (y(own).bottom + 54 < lim && own.querySelectorAll('.line').length < 12) own.insertAdjacentHTML('beforeend', '<div class="line"></div>');
      return [own.querySelectorAll('.line').length, ...[...document.querySelectorAll('.foot')].map((f) => { let s = parseFloat(getComputedStyle(f).fontSize); while (f.scrollWidth > f.clientWidth && s > 13) f.style.fontSize = (s -= 0.5) + 'px'; return f.scrollWidth - f.clientWidth; })]; }, p2);
    if (over[0] < 3 || over.slice(1).some((x) => x > 0)) console.log('LOOK', S.slug, JSON.stringify(over));
    if (process.env.PNG !== '0') await pg.screenshot({ path: path.join(ROOT, 'assets', 'worksheets', S.file) });
    await pg.pdf({ path: path.join(ROOT, 'assets', 'worksheets', S.file.replace('.png', '.pdf')), preferCSSPageSize: true, printBackground: true, pageRanges: '1-2' }); await pg.close(); MAN[S.title] = { file: S.file, level: S.level.replace('–', ' to ') }; console.log(S.file, g.length, 'gaps', ch.length, 'choices', S.level);
  }
  await b.close();
  fs.writeFileSync(path.join(ROOT, 'assets', 'worksheets', 'manifest.json'), JSON.stringify(MAN, null, 1));
})();
