/* Sources of a topic article: one short quote, shown as a quote, and the numbered footnotes under the article (31 Dec 2026, Ondrej's wish).
   Topic name: { q: quote, by: where it is from, more: [other sources that were opened and compared with the article], on: date of the last check }
   by / more: a number or [number, note] = unit of English Grammar in Use (its explanation is always on page 2 × unit), or [name, link].
   Quotes from the book are copied from his own copy, one or two sentences at most, never from memory. The rest of an article stays in our own words.
   Only sources that were really opened belong here. The build stops on a unit or a link that cannot be right. */
const BC = 'https://learnenglish.britishcouncil.org/free-resources/grammar/';
const bc = (name, page) => [`British Council LearnEnglish: ${name}`, BC + page];
const oald = (w) => [`Oxford Learner’s Dictionaries: ${w}`, `https://www.oxfordlearnersdictionaries.com/definition/english/${w}`];
const ON = '31 December 2026';
const S = {
  'The verb be': { q: 'The past of be (am/is/are) is was/were.', by: 5, more: [[84, 'it for time, distance and weather'], bc('the verb be', 'a1-a2/present-simple-be')] },
  'Present simple': { q: 'We use the present simple to talk about things in general.', by: 2, more: [[19, 'timetables'], [110, 'the place of always, often, never'], bc('present simple', 'a1-a2/present-simple')] },
  'Present continuous': { q: 'I am doing something = I started doing it and I haven’t finished; I’m in the middle of doing it.', by: 1, more: [[19, 'arrangements in the future'], bc('present continuous', 'english-grammar-reference/present-continuous')] },
  'Much, many, some, any': { q: 'Much is unusual in positive sentences (especially in spoken English).', by: 87, more: [[69, 'countable and uncountable'], [85, 'some and any'], [89, 'both, either, neither'], bc('few, a few, little', 'a1-a2-grammar/quantifiers-few-a-few-little-a-bit')] },
  'Pronouns and possessives': { q: 'We do not use myself etc. after feel/relax/concentrate/meet.', by: 82, more: [[83, 'a friend of mine'], [81, '’s and of'], bc('reflexive pronouns', 'b1-b2/reflexive-pronouns'), bc('possessive ’s', 'a1-a2/possessive-s')] },
  'Questions': { q: 'But do not use do/does/did if who/what etc. is the subject of the sentence.', by: 49, more: [bc('question forms', 'a1-a2/question-forms')] },
  'There is, there are': { q: 'We use there … when we talk about something for the first time, to say that it exists.', by: 84, more: [bc('there is and there are', 'a1-a2/using-there-there-are')] },
  'Past simple': { q: 'In questions and negative sentences we use did/didn’t + infinitive.', by: 5, more: [[13, 'past simple or present perfect'], bc('past simple and past continuous', 'a1-a2/past-continuous-past-simple')] },
  'Comparatives and superlatives': { q: 'We normally use the (or my/your etc.) with a superlative.', by: 108, more: [[105, '-er or more'], [107, 'as … as'], bc('comparative adjectives', 'a1-a2/comparative-adjectives')] },
  'Present perfect': { q: 'When we use the present perfect, there is a connection with now.', by: 7, more: [[12, 'for and since'], [13, 'present perfect or past simple'], bc('present perfect', 'b1-b2/present-perfect')] },
  'Past continuous': { q: 'I was doing something = I was in the middle of doing it at a certain time.', by: 6, more: [bc('past continuous and past simple', 'a1-a2/past-continuous-past-simple')] },
  'Future forms': { q: 'We use I’ll … (= I will) when we’ve just decided to do something.', by: 21, more: [[19, 'arrangements and timetables'], [20, 'going to'], [25, 'if and when'], bc('will, be going to, present continuous', 'b1-b2/future-forms-will-be-going-present-continuous'), ['Marek Vít, Help for English: the paper diary (in Czech)', 'https://www.helpforenglish.cz/article/2017082408-vyjadreni-budoucnosti-pritomnymi-casy']] },
  'How often?': { q: 'We use the present simple to say how often we do things.', by: 2, more: [[110, 'the place of always, often, never'], bc('present simple', 'a1-a2/present-simple')] },
  'Modal verbs': { q: 'Mustn’t and don’t have to are completely different.', by: 31, more: [[26, 'can and could'], [33, 'should'], bc('permission and obligation', 'b1-b2/modals-permission-obligation'), bc('how sure are you?', 'b1-b2/modals-deductions-about-present')] },
  'Articles': { q: 'We use the when we are thinking of a specific thing.', by: 72, more: [[73, 'only one of something'], [74, 'school, hospital, prison'], bc('a, an, the', 'a1-a2-grammar/articles-a-an-the')] },
  'Prepositions': { q: 'We do not use at/on/in before last/next/this/every.', by: 121, more: [[123, 'in, at, on for places'], bc('at, in, on for time', 'a1-a2-grammar/prepositions-of-time-at-in-on')] },
  'Question tags': { q: 'The meaning of a question tag depends on how you say it.', by: 52, more: [bc('question tags', 'b1-b2/question-tags')] },
  'Polite questions': { q: 'When the question (Where has Tom gone?) is part of a longer sentence (Do you know … ? / I don’t know … / Can you tell me … ? etc.), the word order changes.', by: 50, more: [[37, 'asking for things'], bc('questions and negatives', 'english-grammar-reference/questions-negatives')] },
  'So, such, too, enough': { q: 'Enough goes after adjectives and adverbs.', by: 103, more: [[102, 'so and such'], bc('so and such', 'b1-b2/intensifiers-so-such'), bc('enough', 'b1-b2/using-enough')] },
  'Make or do': { q: 'We say ‘make somebody do something’, ‘let somebody do something’ (without to).', by: 55, more: [bc('have, take, make, give, go, do', 'english-grammar-reference/delexical-verbs-have-take-make-give-go-do')] },
  'Say, tell, speak, talk': { q: 'If you say who somebody is talking to, use tell.', by: 48, more: [['British Council TeachingEnglish: say and tell', 'https://africa.teachingenglish.org.uk/classroom/grammar/reported-speech-say-tell'], ['Cambridge Dictionary blog: speak and talk', 'https://dictionaryblog.cambridge.org/2015/11/18/how-to-talk-about-talking-2']] },
  'Present perfect continuous': { q: 'We use the present perfect continuous for an activity that has recently stopped or just stopped.', by: 9, more: [[10, 'continuous or simple'], bc('present perfect simple and continuous', 'b1-b2/present-perfect-simple-continuous')] },
  'Past perfect': { q: 'Then, if we want to talk about things that happened before this time, we use the past perfect (had …).', by: 15, more: [bc('past perfect', 'b1-b2/past-perfect')] },
  'Conditionals': { q: 'When we imagine a situation like this, we use if + past (if I knew / if you were / if we didn’t etc.). But the meaning is present, not past.', by: 39, more: [[25, 'if and when'], [38, 'if I do, if I did'], [40, 'if I had known'], bc('zero, first and second conditional', 'b1-b2/conditionals-zero-first-second'), bc('third conditional', 'b1-b2/conditionals-third-mixed')] },
  'Passive voice': { q: 'When we use a passive verb, we say what happens to the subject.', by: 42, more: [[43, 'the tenses'], [45, 'he is said to be'], bc('passives', 'b1-b2/passives')] },
  'Reported speech': { q: 'If the situation is still the same, it is not necessary to change the verb to the past.', by: 48, more: [[47, 'the tenses'], [50, 'questions'], bc('statements', 'b1-b2/reported-speech-statements'), bc('questions', 'b1-b2/reported-speech-questions')] },
  'Relative clauses': { q: 'In relative clauses we use who/that/which, not he/she/they/it.', by: 92, more: [[93, 'when you can leave it out'], [95, 'with and without commas'], bc('defining relative clauses', 'b1-b2/relative-clauses-defining-relative-clauses')] },
  'Be used to, get used to': { q: 'When we say ‘I am used to …’, to is a preposition.', by: 61, more: [bc('different uses of used to', 'b1-b2-grammar/different-uses-of-used-to')] },
  'Have something done': { q: 'If you have something done, you arrange for somebody to do it for you.', by: 46, more: [['British Council English Online: have and get', 'https://englishonline.britishcouncil.org/blog/mini-english-lessons/how-to-use-get-and-have-in-the-causative/']] },
  'Used to': { q: 'I used to do something = I did it often in the past, but not any more.', by: 18, more: [[36, 'would for the past'], bc('used to, would and the past simple', 'b1-b2-grammar/past-habits-used-to-would-past-simple')] },
  'Verbs with -ing or to': { q: 'After enjoy, mind and suggest, we use -ing (not to …).', by: 53, more: [[54, 'verb + to'], [55, 'want somebody to do'], [56, 'remember, regret'], [60, 'preposition + -ing'], bc('verbs followed by -ing or to', 'a1-a2/verbs-followed-ing-or-infinitive')] },
  'Wishes': { q: 'We use wish to say that we regret something, that something is not as we would like it to be.', by: 39, more: [[41, 'I wish … would'], [35, 'had better, it’s time'], bc('wish and if only', 'b1-b2/wishes-wish-if-only')] },
  'Phrasal verbs': { q: 'Often the second word (on/off/out etc.) gives a special meaning to the verb.', by: 137, more: [bc('phrasal verbs', 'b1-b2/phrasal-verbs')] },
  'Linking words': { q: 'After in spite of or despite, we use a noun, a pronoun (this/that/what etc.) or -ing.', by: 113, more: [[114, 'in case'], [115, 'unless, as long as'], bc('although, despite and others', 'b1-b2/contrasting-ideas-although-despite-others')] },
  'False friends': { q: 'Actually does not mean ‘at the present time’.', by: oald('actually'), more: [oald('eventually'), oald('sensible'), ['University of West Bohemia: a thesis on Czech and English false friends', 'https://dspace5.zcu.cz/bitstream/11025/5737/1/thesis_falsefriends_nguyenova.pdf']] },
  'Word formation': { q: 'Not all words ending in -ly are adverbs. Some adjectives end in -ly too.', by: 100, more: [[98, 'bored and boring'], [101, 'hard and hardly'], ['British Council LearnEnglish Teens: prefixes and suffixes', 'https://learnenglishteens.britishcouncil.org/exams/grammar-vocabulary-exams/does-it-have-prefix-or-suffix']] },
  'Mixed conditionals': { q: 'We use if + had (’d) … to talk about the past.', by: 40, more: [[39, 'if I knew: now'], bc('third and mixed conditionals', 'b1-b2/conditionals-third-mixed')] },
  'Participle clauses': { q: 'When one action happens before something else, we use having (done) for the first action.', by: 68, more: [[97, 'the boy waiting outside'], bc('participle clauses', 'c1/participle-clauses')] },
  'Advanced conditionals': { q: 'You can also begin with should (Should something happen …).', by: 34, more: [[59, 'I’d rather you did'], [115, 'unless, as long as, provided'], bc('inversion and conditionals', 'c1/inversion-conditionals'), bc('unreal time', 'c1/unreal-time')] },
  'Concession and contrast': { q: 'In spoken English we often use though at the end of a sentence.', by: 113, more: [bc('contrasting ideas', 'c1/contrasting-ideas')] },
  'Ellipsis and substitution': { q: 'You can use an auxiliary verb when you don’t want to repeat something.', by: 51, more: [bc('ellipsis', 'c1/ellipsis'), bc('avoiding repetition', 'c1/avoiding-repetition-text')] },
  'Hedging and impersonal passives': { q: 'These structures are often used in news reports.', by: 45, more: [bc('advanced passives', 'c1/advanced-passives-review')] },
  'Inversion and cleft sentences': { q: 'We can use inversion to add emphasis, especially in formal English.', by: bc('inversion after negative adverbials', 'c1/inversion-after-negative-adverbials'), more: [bc('cleft sentences and emphasis', 'c1/emphasis-cleft-sentences-inversion-auxiliaries'), bc('inversion and conditionals', 'c1/inversion-conditionals')] },
  'Nominalisation': { q: 'Nominalisation is the expression of a verb or an adjective as a noun or noun phrase.', by: ['University of Melbourne: nominalisation', 'https://students.unimelb.edu.au/academic-support/academic-skills/improving-your-english/vocabulary-and-grammar/nominalisation'], more: [[129, 'an increase in, the reason for']] },
  'Subjunctive and reporting verbs': { q: 'This form (be/do/apologise etc.) is called the subjunctive. It is the same as the infinitive (without to).', by: 34, more: [[62, 'insist on, accuse of'], bc('patterns with reporting verbs', 'c1/patterns-reporting-verbs')] },
};

/* one source as a line of the footnotes */
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const unitOf = (x) => (typeof x === 'number' ? [x, ''] : typeof x[0] === 'number' ? x : null);
function line(x) {
  const u = unitOf(x);
  if (u) { if (!(u[0] >= 1 && u[0] <= 145)) throw new Error(`_sources.js: English Grammar in Use has no unit ${u[0]}`); return `Raymond Murphy, <i>English Grammar in Use</i>, 5th edition, Cambridge University Press, 2019, unit ${u[0]}, page ${2 * u[0]}${u[1] ? ` (${esc(u[1])})` : ''}`; }
  if (!/^https:\/\//.test(x[1] || '')) throw new Error(`_sources.js: no link in ${JSON.stringify(x)}`);
  return `<a href="${x[1]}" rel="noopener" target="_blank">${esc(x[0])}</a>`;
}
const short = (x) => { const u = unitOf(x); return u ? `Raymond Murphy, <i>English Grammar in Use</i>, page ${2 * u[0]}` : esc(x[0]); };

/* the quote, inside the article */
const quoteHtml = (name, czs) => { const s = S[name]; if (!s) return ''; return `<figure class="bq"><figcaption>${unitOf(s.by) ? 'In the grammar book' : 'In other words'}${czs(unitOf(s.by) ? 'V učebnici gramatiky' : 'Slovy jiného zdroje')}</figcaption><blockquote>“${esc(s.q)}”<a class="fn" id="fnref-1" href="#fn-1" aria-label="Footnote 1">1</a></blockquote><p>${short(s.by)}</p></figure>`; };
/* the footnotes, under the article */
const notesHtml = (name, czs) => { const s = S[name]; if (!s) return ''; return `<section class="fnotes" id="sources"><h2>Sources</h2>${czs('Zdroje')}<ol><li id="fn-1">${line(s.by)}. Quoted word for word. <a class="fnback" href="#fnref-1">Back to the quote</a></li>${s.more.map((x) => `<li>${line(x)}</li>`).join('')}</ol><p>The article is in our own words. We compared it with these sources, last on ${s.on || ON}. Found a mistake? <a href="about.html">Tell me</a>.</p>${czs('Článek je napsaný vlastními slovy a porovnaný s těmito zdroji. Našel jsi chybu? Napiš mi.')}</section>`; };
module.exports = { S, quoteHtml, notesHtml };
