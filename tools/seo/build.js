/* SEO + AI-search build (9 Dec 2026). Run from the repo root:  node tools/seo/build.js
   Makes one real page per exercise (practice/e/<slug>.html) and per digital lesson (digital/l/<slug>.html),
   each with its own title, description, share preview and structured data, plus text that search engines
   and AI tools can read without running scripts. Also writes practice/all.html, sitemap.xml and llms.txt.
   The pages are copies of practice/play.html and digital/lesson.html, so the exercise itself works the same.
   A GitHub Action (.github/workflows/seo.yml) runs this after every push, so new exercises get pages by themselves. */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.resolve(__dirname, '../..'), SITE = 'https://lessonfollowup.com';
const R = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8');
const W = (p, s) => { const f = path.join(ROOT, p); fs.mkdirSync(path.dirname(f), { recursive: true }); if (!fs.existsSync(f) || fs.readFileSync(f, 'utf8') !== s) fs.writeFileSync(f, s); };
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const plain = (s) => String(s == null ? '' : s).replace(/<[^>]+>/g, '').replace(/\{([^}|]*)(\|[^}]*)?\}/g, '___').replace(/img:\S+/g, '').replace(/\s+/g, ' ').trim();
const cut = (s, n) => (s.length <= n ? s : s.slice(0, n - 1).replace(/\s+\S*$/, '') + '…');
const json = (o) => JSON.stringify(o).replace(/</g, '\\u003c');
const AUTHOR = { '@type': 'Person', name: 'Ondřej Veverka', jobTitle: 'English teacher', url: SITE + '/practice/index.html' };
const PUB = { '@type': 'Organization', name: 'Lesson Follow Up', url: SITE + '/' };

/* ---------- load the data the same way the pages do ---------- */
const playTpl = R('practice/play.html').replace(/<script data-play-only>[\s\S]*?<\/script>\n/, '');
const ctx = { window: {} }; ctx.window.window = ctx.window; vm.createContext(ctx);
/* the Practice list (index.html) must load the same exercise files as the player, or its count goes stale (18 Dec 2026: stuck at 963) */
{ const ex = (h) => [...h.matchAll(/<script src="(exercises[^"?]*\.js)/g)].map((m) => m[1]); const idx = new Set(ex(R('practice/index.html')));
  const missing = ex(playTpl).filter((f) => f !== 'exercises-icons.js' && !idx.has(f)); if (missing.length) throw new Error('practice/index.html does not load: ' + missing.join(', ')); }
for (const s of [...playTpl.matchAll(/<script src="(exercises[^"?]*\.js)/g)].map((m) => m[1])) vm.runInContext('(function(window){' + R('practice/' + s) + '\n})(window)', ctx);
const EX = ctx.window.EXERCISES;
const TYPES = { quiz: 'Multiple choice', gap: 'Gap fill', match: 'Matching', flip: 'Flip cards', wheel: 'Spin the wheel', sort: 'Sorting', order: 'Word order', memory: 'Memory game', speak: 'Speaking', circle: 'Choose the right form', write: 'Write the sentence', dialogue: 'Conversation', listen: 'Listening', spell: 'Listen and write', drill: 'Word drill', story: 'Reading' };
const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1'];
const { band } = require('./levels.js'); /* one level or two neighbours for a topic, never A1 to C1 */
const LEVEL_NAME = { A1: 'beginner', A2: 'elementary', B1: 'intermediate', B2: 'upper-intermediate', C1: 'advanced' };
const slugs = Object.keys(EX).filter((k) => /^[a-z0-9-]+$/.test(k) && !/^ai-/.test(k) && TYPES[EX[k].type]);
/* a small list for the teacher page ("Give homework": search, filter, preview): id, title, level, type, pack, short description */
W('practice/catalog.json', JSON.stringify(slugs.map((k) => ({ i: k, t: plain(EX[k].title || k), l: EX[k].level || '', y: TYPES[EX[k].type], p: EX[k].pack || '', d: cut(plain(EX[k].description || ''), 90) }))));

const dctx = { window: {} }; dctx.window.window = dctx.window; vm.createContext(dctx);
vm.runInContext('(function(window){' + R('digital/catalog.js') + '\n})(window)', dctx);
const DIG = (dctx.window.DIGITAL || []).filter((x) => /^[a-z0-9-]+$/.test(x.slug) && fs.existsSync(path.join(ROOT, 'digital/lessons', x.slug + '.js')));
for (const x of DIG) { try { vm.runInContext('(function(window){' + R('digital/lessons/' + x.slug + '.js') + '\n})(window)', dctx); } catch (e) { /* lesson file that needs a browser: catalog data is enough */ } }
const LES = dctx.window.LESSONS || {};
/* exercises that live inside digital lessons: the Practice header counts them too (715 catalog + these = the number visitors see) */
try { vm.runInContext('(function(window){' + R('digital/activities.js') + '\n})(window)', dctx); } catch (e) { /* counted as 0 */ }
const N_LESSON_EX = (dctx.window.LESSON_ACTIVITIES || []).length; // sections inside lessons: counted nowhere as "exercises"
/* THE exercise count shown everywhere (24 Dec 2026): standalone exercises a student can play to the end and get a result for. = standalone exercises (not spin-the-wheel talk prompts) + the scored exercises inside digital lessons (not speaking, word lists, cards). */
const N_STAND = slugs.filter((k) => EX[k].type !== 'wheel').length;
/* parts of digital lessons that are scored on their own (typed or tapped answers, a result at the end); speaking, word lists, cards and listening-only parts are not. They open alone with ?only=. */
const FIN_KINDS = /^(Choose|Write|Story gaps|Sorting|Matching|True or false|Who am I\?)$/;
const N_LESSON_FIN = (dctx.window.LESSON_ACTIVITIES || []).filter((a) => FIN_KINDS.test(a.k)).length;
const N_FINISH = N_STAND + N_LESSON_FIN;
W('practice/count.json', JSON.stringify({ exercises: N_FINISH, lessons: DIG.length }));

/* ---------- exercise text that can be read without scripts ---------- */
function itemsOf(e) {
  const out = [], add = (s) => { s = plain(s); if (s) out.push(s); };
  switch (e.type) {
    /* no answer keys in the page text (24 Dec 2026): the two sides of a match and the words of a sort are listed apart and in A-Z order, never paired */
    case 'match': case 'memory': add('Words: ' + (e.pairs || []).map((p) => plain(p[0])).sort((x, y) => x.localeCompare(y)).join(', ')); add('Meanings: ' + (e.pairs || []).map((p) => plain(p[1])).sort((x, y) => x.localeCompare(y)).join(', ')); break;
    case 'flip': (e.cards || []).forEach((c) => add(c[0])); break;
    case 'quiz': (e.items || []).forEach((i) => add(i.q + (i.options ? ' (' + i.options.map(plain).join(' / ') + ')' : ''))); break;
    case 'gap': case 'circle': (e.items || []).forEach((i) => add(typeof i === 'string' ? i : i.text)); break;
    case 'wheel': (e.items || []).forEach((i) => add(typeof i === 'string' ? i : i.text || i.q)); break;
    case 'sort': add('Boxes: ' + (e.categories || []).map((c) => plain(c.name)).join(' / ')); add('Words to sort: ' + (e.categories || []).flatMap((c) => c.items || []).map(plain).sort((x, y) => x.localeCompare(y)).join(', ')); break;
    case 'write': (e.items || []).forEach((i) => add((i.sign ? i.sign + ' ' : '') + (i.prompt || i.text || ''))); break;
    case 'speak': (e.prompts || []).forEach((p) => add(Array.isArray(p) ? p[0] : p)); break;
    case 'dialogue': (e.lines || []).forEach((l) => add(l[0] + ': ' + l[1])); break;
    case 'listen': if (e.before) add(e.before); break;
    case 'spell': if (e.instructions) add(e.instructions); (e.examples || []).forEach((x) => add('Example: ' + x)); ((e.gen && e.gen.frames) || []).slice(0, 6).forEach((f) => add(f.replace(/\{code\}/g, '…').replace(/\{name\}/g, '…'))); break;
    case 'drill': add('Words: ' + (e.words || []).map((p) => plain(p[0])).sort((x, y) => x.localeCompare(y)).join(', ')); break;
    case 'order': (e.items || []).forEach((i) => { if (i.hint) add('Czech: ' + i.hint); }); break;
    case 'story': if (e.before) add('Before you read: ' + e.before); ((e.pages || [])[0] || []).forEach((p) => add(p.replace(/[\[\]]/g, ''))); return out.slice(0, 40);
  }
  return out.slice(0, 14);
}

const lvl = (e) => (LEVELS.includes(e.level) ? e.level : e.level || '');
function exTitle(e, k) {
  const t = plain(e.title), topic = k ? TOPIC[k] : '', pre = topic && GRAMMAR_TOPICS.has(topic) && !t.toLowerCase().includes(topic.toLowerCase()) ? topic + ': ' : '';
  const core = `${pre}${t} \u00b7 ${lvl(e)} English ${TYPES[e.type].toLowerCase()} exercise`;
  return core.length <= 62 ? core + ' \u00b7 Lesson Follow Up' : core;
}
function exDesc(e) {
  const d = plain(e.description).replace(/[.…!?]*$/, '');
  return cut(`${d}. Free interactive ${lvl(e)} English exercise (${TYPES[e.type].toLowerCase()})${e.pack ? ', topic: ' + plain(e.pack) : ''}. No login, works on a phone.`, 200);
}
const ogImg = (t) => `${SITE}/assets/og/${t}.png`;

/* ---------- head block shared by generated pages ---------- */
function head({ title, desc, url, image, ld, extra = '' }) {
  return `<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="robots" content="index, follow, max-image-preview:large">
<link rel="canonical" href="${url}">
<meta property="og:type" content="website"><meta property="og:site_name" content="Lesson Follow Up"><meta property="og:locale" content="en_GB">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}"><meta property="og:image" content="${image}"><meta property="og:image:alt" content="${esc(title)}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(title)}"><meta name="twitter:description" content="${esc(desc)}"><meta name="twitter:image" content="${image}">
<script type="application/ld+json">${json(ld)}</script>${extra}`;
}
const crumbs = (list) => ({ '@type': 'BreadcrumbList', itemListElement: list.map(([n, u], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: u })) });


/* ---------- topics: one clear grammar/vocabulary topic per exercise, for titles and hub pages (23 Dec 2026) ----------
   Several packs belong to one topic a learner would search ("Step by step: present perfect (Have you ever…?)", "Present Perfect", "just, already, yet"
   are all present perfect). The first matching rule wins, so more specific rules come first. Everything else keeps its pack name. */
const TOPICS = [
  ['Present perfect continuous', /present perfect continuous/i],
  ['Present perfect', /present perfect|have you ever|just, already, yet|for or since|^pp-/i],
  ['Past perfect', /past perfect/i],
  ['Past continuous', /past continuous/i],
  ['Past simple', /past simple|was, were|was \/ were|regular and irregular|^step by step: was/i],
  ['Present continuous', /present continuous/i],
  ['Present simple', /present simple|do, does|he \/ she \/ it|be or do|adverbs of frequency/i],
  ['Conditionals', /conditional|if alternatives|wish, if only|unless/i],
  ['Passive voice', /(?<!to )passive|is said that/i],
  ['Modal verbs', /modal|can, can.t|can \/ can.t|must, might|have to|needn.t|would rather/i],
  ['Future forms', /future|going to|will and/i],
  ['Articles', /^articles|a \/ an|a, the or nothing/i],
  ['Prepositions', /^prepositions|in, on, at|words \+ prepositions/i],
  ['Reported speech', /reported speech/i],
  ['Relative clauses', /relative clauses|passive to active/i],
  ['Comparatives and superlatives', /comparing adjectives|comparatives|superlatives/i],
  ['Question tags', /question tags/i],
  ['Phrasal verbs', /phrasal verbs/i],
  ['Linking words', /linking words|conjunctions|discourse markers|contrast:/i],
  ['Accounting', /accounting and finance/i],
  ['Business English', /business english|negotiat/i],
  ['Idioms', /idioms/i],
  ['Collocations', /collocations/i],
  ['Spelling and numbers', /^spelling and numbers|numbers and prices|names & spelling/i],
];
/* 28 Dec 2026: one file per topic article, tools/topics/NAME.js (see README.md there). The files are merged into the lists below. */
const TDIR = path.join(__dirname, '..', 'topics'), TEXT = require(path.join(TDIR, '_text.js'));
const ARTICLES = fs.readdirSync(TDIR).filter((f) => /^[^_].*\.(js|txt)$/.test(f)).sort().map((f) => (f.endsWith('.txt') ? TEXT.parse(fs.readFileSync(path.join(TDIR, f), 'utf8'), f, EX) : require(path.join(TDIR, f))));
const { SHELVES, GLYPHS } = require(path.join(TDIR, '_shelves.js')), { PARTS, LESSONS } = require(path.join(TDIR, '_library.js')); /* PARTS: what stands where in the library */
const { S: SOURCED, quoteHtml, notesHtml } = require(path.join(TDIR, '_sources.js')); /* quote and footnotes of an article */
const ART = {}; for (const A of ARTICLES) { if (ART[A.name]) throw new Error('tools/topics: two articles for ' + A.name); ART[A.name] = A; }
const OWN_TOPIC = {}, ALSO_TOPIC = {};
for (const A of [...ARTICLES].reverse()) {
  if (!TOPICS.some((t) => t[0] === A.name) && (A.match || A.ids)) TOPICS.unshift([A.name, A.match || /(?!)/]);
  for (const k of A.ids || []) { if (!EX[k]) throw new Error(`tools/topics, ${A.name}: no exercise ${k}`); if (OWN_TOPIC[k]) throw new Error(`tools/topics: ${k} is in ${A.name} and ${OWN_TOPIC[k]}`); OWN_TOPIC[k] = A.name; }
  for (const k of A.also || []) { if (!EX[k]) throw new Error(`tools/topics, ${A.name}: no exercise ${k}`); ALSO_TOPIC[k] = A.name; }
}
/* the ones that read badly as a topic in Google, or are a story or game rather than a topic: no hub page, no topic prefix */
const NOHUB = /yes, but only|where are my keys|english games|made for you|a2 level check|students logistics|just a minute/i;
const GRAMMAR_TOPICS = new Set(TOPICS.map((t) => t[0]).filter((n) => !/^(Business English|Accounting|Idioms|Collocations|Phrasal verbs|Linking words|Spelling and numbers)$/.test(n) && !ARTICLES.some((A) => A.name === n && !A.grammar)));
for (const A of ARTICLES) if (A.grammar) GRAMMAR_TOPICS.add(A.name);
const topicOf = (k) => { if (OWN_TOPIC[k]) return OWN_TOPIC[k]; const e = EX[k], title = plain(e.type === 'drill' ? e.set : e.title), text = [e.pack || '', title, k.startsWith('pp-') ? 'pp-' : ''].join(' '); /* a Word Drill is filed by its set, not by the longer name people see */
  for (const [n, re] of TOPICS) if (re.test(e.pack || '') || re.test(title) || (n === 'Present perfect' && k.startsWith('pp-'))) return n;
  return e.pack && !NOHUB.test(e.pack) ? plain(e.pack) : ''; };
const TOPIC = {}; slugs.forEach((k) => { TOPIC[k] = topicOf(k); });
const topicGroups = {}; slugs.forEach((k) => { if (TOPIC[k]) (topicGroups[TOPIC[k]] = topicGroups[TOPIC[k]] || []).push(k); });
const slugify = (t) => plain(t).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
const topicFile = (n) => (topicGroups[n] && topicGroups[n].length >= 4 && slugify(n) ? `topic-${slugify(n)}.html` : '');
const BLOG = (() => { try { const d = path.join(ROOT, 'blog/src'); return fs.readdirSync(d).filter((f) => f.endsWith('.md') && !f.endsWith('.cs.md')).map((f) => { const t = fs.readFileSync(path.join(d, f), 'utf8'), m = t.match(/^---\n([\s\S]*?)\n---/); const h = {}; for (const l of (m ? m[1] : '').split('\n')) { const k = l.match(/^(\w+):\s*(.*)$/); if (k && !h[k[1]]) h[k[1]] = k[2]; } return { slug: f.replace(/\.md$/, ''), title: h.title, topics: String(h.topics || '').split(',').map((x) => x.trim()).filter(Boolean), draft: h.draft === 'true' }; }).filter((b) => !b.draft && b.title); } catch (e) { return []; } })();
const blogFor = (n) => BLOG.filter((b) => b.topics.includes(n));
const levelFile = (L) => (LEVELS.includes(L) ? `level-${L.toLowerCase()}.html` : '');
const typeFile = (t) => (slugs.filter((k) => EX[k].type === t).length >= 5 ? `type-${slugify(TYPES[t])}.html` : '');
/* a short plain-English rule for the main grammar topics: shown on the exercise page and the topic page, and the sentence a search engine or chatbot can quote */
const TOPIC_INTRO = {
  'Accounting': 'English for students of accounting: the words of the first lectures (assets, liabilities, debit, credit, journal, ledger), double-entry bookkeeping, trial balance, financial statements, accruals and depreciation, plus study situations such as seminars, assignments, oral exams and an internship. The pack has gap fills, multiple choice, matching, dialogues, short stories to read and listening exercises with questions.',
  'Present perfect': 'The present perfect (have / has + past participle) links the past to now. We use it for life experience (I have been to Italy), for something that started in the past and continues (I have lived here for ten years) and for finished actions with a result now (I have lost my keys). We do not use it with a finished time such as yesterday or in 2019: there we use the past simple.',
  'Present perfect continuous': 'The present perfect continuous (have / has been + -ing) shows an activity that started in the past and is still going on or has just stopped, and it stresses how long: I have been waiting for an hour.',
  'Past continuous': 'The past continuous (was / were + -ing) describes an action that was in progress at a moment in the past, or a longer background action interrupted by a shorter one: I was cooking when the phone rang.',
  'Past perfect': 'The past perfect (had + past participle) takes you one step further back. You are already talking about the past, and you want to say what happened before that: When I arrived, the film had already started.',
  'Past simple': 'The past simple is for finished actions, states and habits in the past: I visited Prague last year. Regular verbs end in -ed (worked); irregular verbs have their own form (went, saw, had). Questions and negatives use did / didn’t + the base verb: Did you see it? I didn’t go. Only be is different: was / were, without did.',
  'Present simple': 'The present simple is for habits, routines and facts: I work in Brno. She works in Brno. With he / she / it the verb takes -s. Questions and negatives use do / does: Does she work here? He doesn’t work here. Only be is different: am / is / are, without do.',
  'Present continuous': 'The present continuous (am / is / are + -ing) describes what is happening now or around now, temporary situations, and arrangements for the future: I am reading. I am staying with friends this week. We are meeting at six.',
  'Conditionals': 'Conditionals use if. Zero: if + present, present (facts). First: if + present, will (real future). Second: if + past, would (not true now: If I had a car, I would drive you). Third: if + past perfect, would have + past participle (unreal past).',
  'Passive voice': 'The passive (be + past participle) starts with the person or thing that the action happens to, not with the person who does it: The window was broken. We use it when we don’t know who did the action, when it is not important or when it is obvious.',
  'Modal verbs': 'Modal verbs (can, could, should, must, might, would) are followed by the base verb and do not add -s: She can swim. You should rest. They show ability, advice, obligation, permission and possibility. Have to means almost the same as must, but it works like a normal verb: Do you have to go?',
  'Articles': 'Use a / an for one of many or when we first mention something, the when both speaker and listener know which one, and no article when we talk about things in general: I like music. Dogs are friendly.',
  'Prepositions': 'Prepositions show time, place and direction. For time: at a clock time (at six), on a day or date (on Monday), in a longer period (in May, in 2019). For place: at a point (at the bus stop), in a space (in the kitchen), on a surface (on the table).',
  'Reported speech': 'Reported speech tells somebody what another person said, without repeating the exact words. After said and told, the verb usually moves one step back: “I am tired” becomes She said she was tired. The person changes too (I becomes she), and so do time words that no longer fit (today becomes that day).',
  'Relative clauses': 'Relative clauses add information about a noun: who for people, which for things, that for both, where for places, whose for possession. The nurse who helped me was very kind.',
  'Comparatives and superlatives': 'Short adjectives add -er / -est (taller, the tallest), and so do two-syllable ones ending in -y (easier, the easiest). Longer ones use more / the most (more interesting, the most interesting). Irregular: good, better, the best.',
  'Question tags': 'A question tag is a short question at the end of a sentence to check or agree. A positive sentence gets a negative tag and the other way round: You like coffee, don\u2019t you? She isn\u2019t here, is she?',
};

/* extra teaching text for the biggest topics: examples, signal words and the mistakes Czech speakers make (real, well-known ones) */
const TOPIC_MORE = {
  'Present perfect': { signals: 'Words that often go with it: ever, never, already, yet, just, since, for, so far, recently.', examples: ['I have never been to Scotland.', 'She has lived in Brno since 2019.', 'Have you finished yet?'], czech: ['Czech speakers often say “I live here since 2019”. In English we need the present perfect: I have lived here since 2019.', 'Do not use it with a finished time: “I have seen him yesterday” is wrong. Say: I saw him yesterday.'], vs: 'Past simple or present perfect? Do you say when it happened (yesterday, in 2019), or do you both know when? Use the past simple. You don’t say when, or the time still goes on (today, this week, since 2019)? Use the present perfect.' },
  'Present simple': { signals: 'Words that often go with it: always, usually, often, sometimes, never, every day, on Mondays.', examples: ['I work in Brno.', 'She doesn’t drink coffee.', 'Does he live here?'], czech: ['Do not forget the -s with he / she / it: “She work here” is wrong, say She works here.', 'Questions need do / does: “You like coffee?” is only informal spoken English. The normal question is Do you like coffee?'] },
  'Past simple': { signals: 'Words that often go with it: yesterday, last week, in 2019, two days ago, when I was a child.', examples: ['We visited Prague last year.', 'I didn’t see him.', 'Did you watch the match?'], czech: ['After did / didn’t the verb goes back to the base form: “Did you went?” is wrong, say Did you go?', 'With be there is no did: “Did you was at home?” is wrong, say Were you at home?', 'Many common verbs are irregular: “I buyed it” is wrong, say I bought it. Learn them in groups (go–went, see–saw, buy–bought).'] },
  'Conditionals': { signals: 'Check the tense in the if-part first: present = zero or first, past = second, past perfect = third (or mixed, when the result is now: If I had slept, I wouldn’t be tired).', examples: ['If you heat ice, it melts. (zero)', 'If it rains, we will stay at home. (first)', 'If I had more time, I would learn Italian. (second)', 'If I had known, I would have called. (third)'], czech: ['Do not put will after if: “If it will rain” is wrong, say If it rains.', 'In the second conditional we say If I were / If I was, not “If I would be”.'] },
};

/* ---------- 1. one page per exercise ---------- */
/* The page carries plain text for Google and AI search; the app replaces it once its scripts have loaded.
   Hide that text from the first paint when JavaScript runs, so visitors never see it flash (10 Dec 2026).
   Without JavaScript (and for crawlers reading the HTML) the text stays. */
const NOFLASH = '<script>document.documentElement.classList.add(\'seo-js\')</script><style>.seo-js .seo-static{display:none}</style>';
const SEOMORE_CSS = '\n<style>.seo-more{max-width:760px;margin:10px auto 40px;padding:0 16px;line-height:1.55;font-size:15px}.seo-more nav{font-size:13px;opacity:.75;margin-bottom:8px}.seo-more h2{font:700 20px/1.25 Gelasio,Georgia,serif;margin:10px 0}.seo-more details{margin:10px 0}.seo-more .seo-fold>summary{font:600 14px DM Sans,system-ui,sans-serif;opacity:.7;list-style:none;text-align:center;padding:8px}.seo-more .seo-fold>summary::-webkit-details-marker{display:none}.seo-more summary{cursor:pointer;font-weight:700}.seo-more ol{padding-left:20px}.seo-more a{text-decoration:underline}</style>';
const GEN = '<!-- Made by tools/seo/build.js from practice/play.html. Do not edit: change play.html or the exercise, then run the build. -->';
if (!/<div class="wrap" id="app"><\/div>/.test(playTpl) || !/<script src="start\.js[^"]*" defer><\/script>/.test(playTpl)) throw new Error('play.html changed shape: update tools/seo/build.js');
/* ---------- each exercise page carries only its own data (27 Dec 2026) ----------
   A page used to load every exercise and every Czech sentence of the site (~60 files, 2.5 MB of text) to show one exercise. Now the build writes the
   exercise, its Czech lines, its vocabulary box, its recordings and the list for "Next exercise" into the page itself, and leaves those files out.
   play.html (playlists, own exercises) and the pages of Reading and Word drill, which look through all exercises, still load everything. */
const FULL_TYPES = new Set(['story', 'drill']);
const dataCtx = { window: ctx.window }; vm.createContext(dataCtx);
for (const m of playTpl.matchAll(/<script src="((?:cz-tr|vocab|photos|spell-audio|explain)[^"?]*\.js)/g)) vm.runInContext(R('practice/' + m[1]), dataCtx);
const D = ctx.window;
/* "Next exercise" (28 Dec 2026): the page carries an ordered list and app.js opens the first one the learner has not finished yet, so nobody is sent in circles.
   n = the same topic: the exercise's own level first, then one level up. r = when the topic is finished, something similar at the same level.
   Order inside a level: easy kinds first (cards, matching, choosing), then typing and building, one of each kind in turn, so it is never ten quizzes in a row. */
const EASY = ['flip', 'match', 'memory', 'sort', 'quiz', 'circle', 'listen', 'dialogue', 'gap', 'spell', 'order', 'write', 'story', 'drill', 'speak'];
const NEXT_MIN = 24, TENSE = /^(present|past|future)/i; /* after a tense, another tense is the most similar thing */
const byNumber = (a, b) => a.localeCompare(b, 'en', { numeric: true });
function pathOf(ks) {
  const kinds = {}; ks.slice().sort(byNumber).forEach((k) => (kinds[EX[k].type] = kinds[EX[k].type] || []).push(k));
  const rows = Object.keys(kinds).sort((a, b) => EASY.indexOf(a) - EASY.indexOf(b)).map((t) => kinds[t]), mixed = [];
  while (rows.some((r) => r.length)) rows.forEach((r) => { if (r.length) mixed.push(r.shift()); });
  /* a numbered series (…-1, …-2, …-3) keeps its order, whatever kinds its parts are */
  const base = (k) => (k.match(/^(.+)-\d+$/) || [])[1] || k, series = {}; mixed.forEach((k) => (series[base(k)] = series[base(k)] || []).push(k));
  Object.values(series).forEach((x) => x.sort(byNumber));
  return mixed.map((k) => series[base(k)].shift());
}
const topicOrPack = (k) => TOPIC[k] || (EX[k].pack ? plain(EX[k].pack) : '');
function nextFor(k) {
  const ex = EX[k], isLvl = (t) => /^[abc][12](\/[abc][12])?$/i.test(String(t).trim()), my = new Set((ex.tags || []).filter((t) => !isLvl(t)).map((t) => String(t).toLowerCase()));
  const pool = slugs.filter((x) => EX[x].type !== 'wheel'), T = topicOrPack(k), group = T ? pool.filter((x) => topicOrPack(x) === T) : [];
  const up = LEVELS[LEVELS.indexOf(ex.level) + 1], at = (L) => { const ks = group.filter((x) => EX[x].level === L), words = (x) => GRAMMAR_TOPICS.has(T) && /^(Words|Meanings)\b.*:/.test(EX[x].title); return [...pathOf(ks.filter((x) => !words(x))), ...pathOf(ks.filter(words))]; }, /* word cards of a lesson that also has the grammar come after the grammar */
    higher = LEVELS.includes(ex.level) && up ? at(up) : [];
  const n = [...at(ex.level), ...higher].filter((x) => x !== k), inTopic = new Set(n);
  const score = (x) => { const e = EX[x]; let v = 0; (e.tags || []).forEach((t) => { if (!isLvl(t) && my.has(String(t).toLowerCase())) v += 3; }); if (ex.pack && e.pack === ex.pack) v += 4; if (ex.area && e.area === ex.area) v += 2; if (GRAMMAR_TOPICS.has(TOPIC[k]) && GRAMMAR_TOPICS.has(TOPIC[x])) v += TENSE.test(TOPIC[k]) === TENSE.test(TOPIC[x]) ? 5 : 3; if (e.type !== ex.type) v += 1; return v; };
  const same = pool.filter((x) => x !== k && !inTopic.has(x) && EX[x].level === ex.level), sc = new Map(same.map((x) => [x, score(x)]));
  /* the best NEXT_MIN by likeness; equal ones start at a place that depends on this exercise, so all pages do not lead to the same few */
  const from = Math.max(0, slugs.indexOf(k)), pos = new Map(same.map((x) => [x, (slugs.indexOf(x) - from + slugs.length) % slugs.length]));
  const r = same.sort((a, b) => sc.get(b) - sc.get(a) || pos.get(a) - pos.get(b)).slice(0, NEXT_MIN);
  return { n, r, t: TOPIC[k] && n.length >= 2 ? TOPIC[k] : '', l: ex.level ? ex.level + (higher.length ? ' and ' + up : '') : '' };
}
/* The loop of a topic page (28 Dec 2026, his rule): up to four exercises, easiest first, and after each one the way back to the topic page.
   A link from the topic page carries ?path=1; app.js then builds the end screen from EX_PATH = { t: topic, f: its page, k: the exercises of the path, e: 1 when the page explains the topic }.
   Only a topic in EXPLAINED promises an explanation ("It will help"). */
const pathCache = {};
/* an exercise that another topic's road uses after its first four does not open this topic's path too */
const onOtherRoad = (k, T) => T in require('./roads.js') && Object.entries(require('./roads.js')).some(([t, r]) => t !== T && [...r.after, ...r.later.flat()].includes(k));
function topicPath(T) {
  if (T in pathCache) return pathCache[T];
  if (!topicFile(T)) return (pathCache[T] = null);
  const words = (x) => GRAMMAR_TOPICS.has(T) && /^(Words|Meanings)\b.*:/.test(EX[x].title), ks = topicGroups[T].filter((x) => EX[x].type !== 'wheel' && !onOtherRoad(x, T));
  const inOrder = (list) => [...LEVELS, ''].flatMap((L) => pathOf(list.filter((x) => (LEVELS.includes(EX[x].level) ? EX[x].level : '') === L)));
  return (pathCache[T] = [...inOrder(ks.filter((x) => !words(x))), ...inOrder(ks.filter(words))].slice(0, 4));
}
const pathData = (k) => { const T = TOPIC[k], p = T && topicPath(T); return p && p.length ? `window.EX_PATH=${json({ t: T, f: topicFile(T), k: p, e: EXPLAINED.has(T) ? 1 : 0 })};` : ''; };
const family = (k) => { const base = (k.match(/^(.+)-(\d+)$/) || [])[1]; return slugs.filter((x) => [k, base].some((b) => b && (x === b || (x.startsWith(b + '-') && /^\d+$/.test(x.slice(b.length + 1)))))); };
const nextData = (k) => `window.EX_NEXT=${json({ ...nextFor(k), v: family(k) })};${pathData(k)}${roadData(k)}`;
const ownCache = {};
/* 28 Dec 2026 (his wish): the result card points to the page that explains the topic. Only pages with a real explanation: topic pages with a chart, and blog articles that teach the skill. */
const EXPLAINED = new Set(['Present simple', 'Present continuous', 'Present perfect', 'Present perfect continuous', 'Past simple', 'Past continuous', 'Past perfect', 'Future forms', 'Conditionals', 'Passive voice', 'Modal verbs', 'Articles', 'Prepositions', 'Reported speech', 'Relative clauses', 'Comparatives and superlatives', 'Question tags', 'Spelling and numbers', ...ARTICLES.map((A) => A.name)]);
/* The learning road (28 Dec 2026): a topic in tools/seo/roads.js gets "Start learning" on its page (practice/road.js), and every exercise of the road carries EX_ROAD = { t: topic, s: short name, f: its page, g: the four parts }.
   One exercise is on one road only. */
const ROADS = {}, ROAD_OF = {}, ROAD_MAIL = new Set();
for (const [T, r] of Object.entries(require('./roads.js'))) {
  if (r.mail) ROAD_MAIL.add(T);
  const g = [topicPath(T) || [], r.after, ...r.later], ks = g.flat(), bad = (why) => { throw new Error(`tools/seo/roads.js, ${T}: ${why}`); };
  if (g[0].length !== 4 || !EXPLAINED.has(T)) bad('the topic needs a path of four and an explanation');
  if (g.length !== 4 || g[1].length !== 3 || g[2].length !== 2 || g[3].length !== 2) bad('three exercises after the explanation, then two and two');
  if (!g[1].some((k) => EX[k] && EX[k].type === 'listen')) bad('one of the three after the explanation must be a listening');
  ks.forEach((k, i) => { if (!EX[k] || EX[k].type === 'wheel' || FULL_TYPES.has(EX[k].type)) bad('cannot use ' + k); if (ks.indexOf(k) !== i || ROAD_OF[k]) bad(k + ' is there twice, or on another road'); ROAD_OF[k] = T; });
  ROADS[T] = g;
}
const roadData = (k) => { const T = ROAD_OF[k]; return T ? `window.EX_ROAD=${json({ t: T, s: slugify(T), f: topicFile(T), g: ROADS[T] })};` : ''; };
const TOPIC_ALSO = [[/if: no will in the if-part/i, 'Conditionals'], [/he works, she doesn.t work/i, 'Present simple'], [/verbs with the wrong preposition/i, 'Prepositions']];
function topicLink(k) {
  const e = EX[k], also = TOPIC_ALSO.find(([re]) => re.test(e.pack || '')), n = ALSO_TOPIC[k] || (also ? also[1] : TOPIC[k]);
  if (EXPLAINED.has(n) && topicFile(n)) return { n, t: 'See the rule and examples', c: 'Pravidlo a příklady, i česky', u: topicFile(n) + '#rule' };
  const post = (slug, name) => (fs.existsSync(path.join(ROOT, 'blog', slug + '.html')) ? { n: name, t: 'Read the article', c: 'Přečti si článek', u: `../blog/${slug}.html` } : null);
  if (e.type === 'listen') return post('english-listening-practice', 'How to understand spoken English');
  if (/^(Maturita|B2 First)|for Schools$/.test(e.pack || '')) return null;
  if (/^B1 Preliminary/.test(e.pack || '')) return post('b1-preliminary-exam-guide', 'B1 Preliminary exam: how it works');
  return null;
}
const topicTag = (k) => { const t = topicLink(k); return t ? `window.EX_TOPIC=${json(t)};` : ''; };
function ownData(k) {
  if (k in ownCache) return ownCache[k];
  const ex = EX[k]; if (FULL_TYPES.has(ex.type)) return (ownCache[k] = '');
  const cz = {}, why = (D.EXPLAIN || {})[k], add = (t) => { if (D.CZ_TR[t]) cz[t] = D.CZ_TR[t]; };
  (function walk(v) { if (typeof v === 'string') add(v); else if (v && typeof v === 'object') Object.values(v).forEach(walk); })(ex);
  const ph = D.lfPhoto(ex, false), rec = D.SPELL_AUDIO && D.SPELL_AUDIO.items[k];
  let s = `window.EXERCISES={${json(k)}:${json(ex)}};window.CZ_TR=${json(cz)};${nextData(k)}`;
  if (why) s += `window.EXPLAIN={${json(k)}:${json(why)}};`;
  s += topicTag(k);
  if (ex.pack && D.VOCAB[ex.pack]) s += `window.VOCAB={${json(ex.pack)}:${json(D.VOCAB[ex.pack])}};`;
  if (ex.type === 'spell') s += `window.SPELL_AUDIO=${json({ ...D.SPELL_AUDIO, items: rec ? { [k]: rec } : {} })};`; /* also without own sentences: the letters and numbers are recorded clips */
  if (ph) s += `window.lfPhoto=function(){return ${json(ph)}};`;
  return (ownCache[k] = s);
}
const DATA_TAG = /<script src="(?:exercises|cz-tr|vocab|photos|spell-audio|explain|drill|story)[^"]*" defer><\/script>\n?/g;
const slim = (h) => h.replace(DATA_TAG, '').replace(/<link rel="stylesheet" href="story\.css[^"]*">/, '');
/* practice/dict.json: the meanings of the words the site teaches, for "tap a word -> My words" (practice/words.js, review.js). word -> [meaning, Czech, example]; the first list that has a word wins. */
{
  const dict = {}, put = (w, d, cz, x, head) => { const k = plain(w || '').toLowerCase().replace(/’/g, "'").trim(); if (!k || !(d || cz) || dict[k] || k.length > 28 || k.split(' ').length > 3 || /^img:|[.?!:;_…]/.test(k + String(d || '').slice(0, 4))) return; dict[k] = [plain(d || ''), cz ? plain(cz) : '', x ? plain(x) : ''].concat(head && head !== k ? [head] : []); };
  slugs.forEach((k) => (EX[k].type === 'listen' ? EX[k].words || [] : []).forEach((r) => put(r[0], r[1], r[3], r[2])));
  Object.values(D.VOCAB || {}).forEach((rows) => rows.forEach((r) => put(r[0], r[1], r[3], r[2])));
  const dr = { window: {} }; dr.window.window = dr.window; vm.createContext(dr); vm.runInContext('(function(window){' + R('practice/drill-words.js') + '\n})(window)', dr);
  (dr.window.DRILL_EXTRA || []).forEach((t) => t[2].forEach((r) => put(r[0], r[2], r[1])));
  slugs.forEach((k) => (EX[k].type === 'match' ? EX[k].pairs || [] : []).forEach((r) => { if (typeof r[1] === 'string' && r[1].split(' ').length >= 3 && D.CZ_TR[r[0]]) put(r[0], r[1], D.CZ_TR[r[0]]); }));
  /* everyday words of the listening texts: Czech only */
  R('tools/words/glossary.txt').split('\n').forEach((line) => { const m = line.match(/^([^#=][^=]*)=(.+)$/); if (!m) return; const forms = m[1].split(',').map((x) => x.trim()); forms.forEach((f) => put(f, '', m[2].trim(), '', forms[0])); });
  /* story glosses last: their Czech fits one sentence of one story ("leave" = "odešel jsi") */
  slugs.forEach((k) => Object.entries(EX[k].gloss || {}).forEach(([forms, g]) => forms.split('|').forEach((f) => put(f, g[0], g[2], g[1]))));
  W('practice/dict.json', JSON.stringify(dict));
}
const byPack = {};
slugs.forEach((k) => { const p = EX[k].pack; if (p) (byPack[p] = byPack[p] || []).push(k); });
const keepE = new Set();
for (const k of slugs) {
  const e = EX[k], url = `${SITE}/practice/e/${k}.html`, title = exTitle(e, k), desc = exDesc(e), items = itemsOf(e);
  const ld = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'LearningResource', '@id': url + '#exercise', name: plain(e.title), headline: title, description: desc, url, image: ogImg(e.type),
      learningResourceType: e.type === 'quiz' ? 'Quiz' : e.type === 'story' ? 'Reading' : 'Exercise', interactivityType: 'active', educationalLevel: e.level ? 'CEFR ' + e.level : undefined,
      educationalAlignment: e.level ? { '@type': 'AlignmentObject', alignmentType: 'educationalLevel', educationalFramework: 'CEFR', targetName: e.level } : undefined,
      teaches: TOPIC[k] || (e.pack ? plain(e.pack) : plain(e.title)), about: { '@type': 'Thing', name: TOPIC[k] ? 'English ' + TOPIC[k].toLowerCase() : 'English as a foreign language' }, educationalUse: 'practice', timeRequired: 'PT10M', keywords: [e.pack, ...(e.tags || []), TYPES[e.type], 'English ' + e.level].filter(Boolean).map(plain).join(', '),
      audience: [{ '@type': 'EducationalAudience', educationalRole: 'student', audienceType: 'Adult learners of English' }, { '@type': 'EducationalAudience', educationalRole: 'teacher', audienceType: 'English teachers looking for ready exercises' }],
      inLanguage: 'en', isAccessibleForFree: true, isFamilyFriendly: true, author: AUTHOR, publisher: PUB, isPartOf: { '@type': 'WebSite', name: 'Lesson Follow Up', url: SITE + '/' } },
    crumbs([['Practice', SITE + '/practice/index.html'], ['All exercises', SITE + '/practice/all.html'], ...(topicFile(TOPIC[k]) ? [[TOPIC[k] + ' exercises', SITE + '/practice/' + topicFile(TOPIC[k])]] : []), [plain(e.title), url]]),
  ] };
  const related = (TOPIC[k] && topicGroups[TOPIC[k]] ? topicGroups[TOPIC[k]] : e.pack ? byPack[e.pack] : []).filter((x) => x !== k).slice(0, 8);
  const body = `<div class="wrap" id="app"><article class="seo-static">
<p><a href="index.html">Lesson Follow Up · Practice</a> › <a href="all.html">All exercises</a></p>
<h1>${esc(plain(e.title))}</h1>
<p><b>${esc(lvl(e))}${LEVEL_NAME[e.level] ? ' (' + LEVEL_NAME[e.level] + ')' : ''}</b> · ${esc(TYPES[e.type])}${e.pack ? ' · ' + esc(plain(e.pack)) : ''}</p>
<p>${esc(plain(e.description))}</p>${e.instructions ? `\n<p>How it works: ${esc(plain(e.instructions))}</p>` : ''}
${items.length ? `<ul>${items.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>` : ''}
<p>A free interactive English exercise for adult learners. No login, no ads. Made by Ondřej Veverka, an English teacher, from his own lessons. This page needs JavaScript to play.</p>
${related.length ? `<p>More on this topic: ${related.map((x) => `<a href="e/${x}.html">${esc(plain(EX[x].title))}</a>`).join(' · ')}</p>` : ''}
</article></div>`;

  const rule = e.rule && e.rule.en ? [].concat(e.rule.en).map(plain).join(' ') : (TOPIC_INTRO[TOPIC[k]] || '');
  const hubLinks = [topicFile(TOPIC[k]) && `<a href="${topicFile(TOPIC[k])}">${esc(TOPIC[k])} exercises</a>`, levelFile(e.level) && `<a href="${levelFile(e.level)}">${esc(e.level)} English exercises</a>`, typeFile(e.type) && `<a href="${typeFile(e.type)}">${esc(TYPES[e.type])} exercises</a>`, '<a href="all.html">All exercises</a>'].filter(Boolean);
  const more = `<section class="wrap seo-more" aria-label="About this exercise"><details class="seo-fold"><summary>About this exercise</summary><nav aria-label="Breadcrumb"><a href="index.html">Practice</a> \u203a ${topicFile(TOPIC[k]) ? `<a href="${topicFile(TOPIC[k])}">${esc(TOPIC[k])}</a> \u203a ` : ''}${esc(plain(e.title))}</nav>
<h2>${esc(TOPIC[k] && GRAMMAR_TOPICS.has(TOPIC[k]) ? TOPIC[k] + ' exercise' : 'About this exercise')}: ${esc(plain(e.title))}</h2>
<p>${esc(lvl(e))}${LEVEL_NAME[e.level] ? ' (' + LEVEL_NAME[e.level] + ')' : ''} · ${esc(TYPES[e.type].toLowerCase())}. ${esc(plain(e.description))} Free, no login, works on a phone. Teachers: share the link with your students or show the QR code in class.</p>${rule ? `\n<p><b>The rule in short.</b> ${esc(rule)}</p>` : ''}
<p>More: ${hubLinks.join(' · ')}</p>${blogFor(TOPIC[k]).length ? `\n<p>Read: ${blogFor(TOPIC[k]).map((b) => `<a href="../blog/${b.slug}.html">${esc(b.title)}</a>`).join(' · ')}</p>` : ''}${related.length ? `\n<p>Related: ${related.map((x) => `<a href="e/${x}.html">${esc(plain(EX[x].title))} (${esc(EX[x].level || '')})</a>`).join(' · ')}</p>` : ''}</details></section>`;
  let h = playTpl
    .replace('<meta charset="utf-8">', `<meta charset="utf-8">\n${GEN}\n<base href="../">\n${NOFLASH}`)
    .replace(/<meta name="robots"[^>]*>\n?/, '')
    .replace(/<title>[^<]*<\/title>/, head({ title, desc, url, image: ogImg(e.type), ld, extra: SEOMORE_CSS }))
    .replace('<div class="wrap" id="app"></div>', body + '\n' + more)
    .replace(/<script src=/, () => `<script>window.EX_SLUG=${json(k)};${ownData(k) || nextData(k)}</script>\n<script src=`); /* the first script tag in the page: before every other script */
  if (ownData(k)) h = slim(h);
  else h = h.replace(/<script src="explain\.js[^"]*" defer><\/script>\n?/, '').replace('</head>', () => { const why = (D.EXPLAIN || {})[k]; return `${why ? `<script>window.EXPLAIN={${json(k)}:${json(why)}};</script>` : ''}</head>`; }); /* stories: only their own reasons */
  W(`practice/e/${k}.html`, h); keepE.add(k + '.html');
}

/* ---------- 2. one page per digital lesson ---------- */
const lessonTpl = R('digital/lesson.html');
if (!/<main id="lesson" class="wrapl">[\s\S]*?<\/main>/.test(lessonTpl) || !/<script>window\.DL_V=/.test(lessonTpl)) throw new Error('digital/lesson.html changed shape: update tools/seo/build.js');
const keepL = new Set();
for (const x of DIG) {
  const L = LES[x.slug] || {}, url = `${SITE}/digital/l/${x.slug}.html`;
  const title = `${plain(x.title)}: ${plain(x.sub)} · ${plain(x.level)} digital English lesson · Lesson Follow Up`;
  const desc = cut(`${plain(x.summary)} Free interactive English lesson for adults (${plain(x.level)}, ${plain(x.minutes)}${/\d$/.test(x.minutes) ? ' min' : ''}).`, 220);
  const image = SITE + '/digital/' + String(x.cover).replace(/^\.?\//, '');
  const parts = (L.parts || []).map((p) => ({ label: plain(p.label), blocks: (p.blocks || []).map((b) => plain(b.title || '')).filter(Boolean).slice(0, 12) }));
  const ld = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'LearningResource', '@id': url + '#lesson', name: plain(x.title), alternativeHeadline: plain(x.sub), description: desc, url, image, learningResourceType: 'Lesson', interactivityType: 'mixed',
      educationalLevel: 'CEFR ' + plain(x.level), teaches: plain(x.topic), timeRequired: /^\d+$/.test(String(x.minutes).split('-').pop()) ? 'PT' + String(x.minutes).split('-').pop() + 'M' : undefined,
      about: { '@type': 'Thing', name: 'English as a foreign language' }, audience: { '@type': 'EducationalAudience', educationalRole: 'student', audienceType: 'Adult learners of English' },
      inLanguage: 'en', isAccessibleForFree: true, author: AUTHOR, publisher: PUB, hasPart: parts.map((p) => ({ '@type': 'LearningResource', name: p.label })) },
    crumbs([['Practice', SITE + '/practice/index.html'], ['Digital lessons', SITE + '/digital/index.html'], [plain(x.title), url]]),
  ] };
  const body = `<main id="lesson" class="wrapl"><article class="seo-static">
<p><a href="index.html">Digital lessons</a></p>
<h1>${esc(plain(x.title))}</h1><p><i>${esc(plain(x.sub))}</i></p>
<p><b>${esc(plain(x.level))}</b> · ${esc(plain(x.topic))} · ${esc(plain(x.minutes))}${/\d$/.test(x.minutes) ? ' min' : ''}</p>
<p>${esc(plain(x.summary))}</p>
${parts.map((p) => `<h2>${esc(p.label)}</h2>${p.blocks.length ? `<ul>${p.blocks.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>` : ''}`).join('\n')}
<p>A free interactive English lesson for adults by Ondřej Veverka, an English teacher. Use it on a projector, a shared screen or one tablet. This page needs JavaScript to play.</p>
</article></main>`;
  let h = lessonTpl
    .replace('<meta charset="utf-8">', `<meta charset="utf-8">\n${GEN.replace('practice/play.html', 'digital/lesson.html')}\n<base href="../">\n${NOFLASH}`)
    .replace(/<meta name="robots"[^>]*>\n?/, '')
    .replace(/<title>[^<]*<\/title>/, head({ title, desc, url, image, ld }))
    .replace(/\n?<meta name="description"[^>]*>/, (m, off, s) => m) /* replaced below */
    .replace(/<main id="lesson" class="wrapl">[\s\S]*?<\/main>/, body)
    .replace('<script>window.DL_V=', `<script>window.DL_SLUG=${json(x.slug)};document.getElementById('lesson').innerHTML='';window.DL_V=`);
  h = h.replace(/(<meta name="description"[^>]*>)([\s\S]*?)<meta name="description"[^>]*>\n?/, '$1$2'); /* keep only our description */
  W(`digital/l/${x.slug}.html`, h); keepL.add(x.slug + '.html');
}

/* ---------- 2b. one page per scored exercise inside a digital lesson (24 Dec 2026): digital/e/<lesson>-<id>.html ---------- */
/* readable name for a lesson exercise (generated from its source, never typed by hand): "Exercise 4" alone says nothing in a search result */
const exName = (a) => {
  const t = plain(a.t).replace(/\s+/g, ' ').trim();
  const rest = t.replace(/(^|\s·\s)(Exercise|Take-home)\s*\d*[A-Z]?\s*(?:[:·]\s*|$)/gi, '$1').replace(/^[\s·:]+|[\s·:]+$/g, '').trim();
  const partOnly = /^Part \d+$/i.test(rest);
  if (rest.length >= 4 && !partOnly && !/^(Exercise|Take-home)\s*\d*[A-Z]?$/i.test(rest)) return rest;
  const d = plain(a.d).replace(/\s+/g, ' ').trim();
  let w = plain(a.w || '').replace(/\s+/g, ' ');
  const at = w.indexOf(t); if (at >= 0) w = w.slice(at + t.length).trim();
  w = w.replace(/^(Easy|Medium|Hard|Difficult)\s+/, '');
  if (d && w.startsWith(d)) w = w.slice(d.length).trim();
  const clip = (x, n) => (x.length <= n ? x : x.slice(0, n).replace(/\s+\S*$/, '') + '…');
  const lead = clip(d.replace(/\s*\.\s*$/, '').split(/(?<=[.?!])\s+/)[0].replace(/\.$/, ''), 55);
  const item = clip(w.replace(/^\d+\s*[·.)]?\s*/, ''), 40);
  const pre = /^take-home/i.test(t) ? 'Take-home' : '';
  const body = lead && item && lead.length < 38 ? `${lead}: ${item}` : (lead || item || t);
  if (partOnly) return `${lead || body} (${rest})`;
  return clip(pre && !body.toLowerCase().startsWith('take') ? `${pre}: ${body}` : body, 90);
};

const nameCount = {};
for (const a of (dctx.window.LESSON_ACTIVITIES || []).filter((a) => FIN_KINDS.test(a.k))) { const k = a.l + '|' + exName(a); nameCount[k] = (nameCount[k] || 0) + 1; }
const exNameU = (a) => { const n = exName(a); if (nameCount[a.l + '|' + n] < 2) return n; const num = plain(a.t).match(/(?:Exercise|Take-home)\s*(\d+[A-Z]?)/i); return num ? `${n} (exercise ${num[1]})` : `${n} (${a.id.replace('b', 'part ')})`; };
const keepDE = new Set();
fs.mkdirSync(path.join(ROOT, 'digital/e'), { recursive: true });
for (const a of (dctx.window.LESSON_ACTIVITIES || []).filter((a) => FIN_KINDS.test(a.k))) {
  const x = DIG.find((d) => d.slug === a.l); if (!x) continue;
  const file = `${a.l}-${a.id}.html`, url = `${SITE}/digital/e/${file}`;
  const nm = exNameU(a);
  const kind = { 'Choose': 'multiple choice', 'Write': 'gap fill and writing', 'Story gaps': 'story gap fill', 'Sorting': 'sorting', 'Matching': 'matching', 'True or false': 'true or false', 'Who am I?': 'guessing game' }[a.k];
  const lvl = a.lv || plain(x.level);
  const title = `${plain(x.title)}: ${nm} (free ${kind} exercise, ${lvl}) · Lesson Follow Up`;
  const desc = cut(`${plain(a.d) || nm} Free interactive English ${kind} exercise for adults (${lvl}), from the lesson "${plain(x.title)}". No login, works on a phone.`, 220);
  const image = SITE + '/digital/' + String(x.cover).replace(/^\.?\//, '');
  const ld = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'LearningResource', '@id': url + '#ex', name: nm, description: desc, url, image, learningResourceType: 'Exercise', interactivityType: 'active', educationalLevel: 'CEFR ' + lvl, inLanguage: 'en', isAccessibleForFree: true, isPartOf: { '@type': 'LearningResource', name: plain(x.title), url: `${SITE}/digital/l/${x.slug}.html` }, author: AUTHOR, publisher: PUB },
    crumbs([['Practice', SITE + '/practice/index.html'], ['Digital lessons', SITE + '/digital/index.html'], [plain(x.title), `${SITE}/digital/l/${x.slug}.html`], [nm, url]]),
  ] };
  const body = `<main id="lesson" class="wrapl"><article class="seo-static">
<p><a href="index.html">Digital lessons</a> · <a href="l/${x.slug}.html">${esc(plain(x.title))}</a></p>
<h1>${esc(nm)}</h1>
<p><b>${esc(lvl)}</b> · ${esc(kind)}</p>
${plain(a.d) ? `<p>${esc(plain(a.d))}</p>` : ''}
<p>A free interactive English exercise for adults by Ondřej Veverka, an English teacher, from the lesson "${esc(plain(x.title))}". This page needs JavaScript to play.</p>
</article></main>`;
  let h = lessonTpl
    .replace('<meta charset="utf-8">', `<meta charset="utf-8">\n${GEN.replace('practice/play.html', 'digital/lesson.html')}\n<base href="../">\n${NOFLASH}`)
    .replace(/<meta name="robots"[^>]*>\n?/, '')
    .replace(/<title>[^<]*<\/title>/, head({ title, desc, url, image, ld }))
    .replace(/<main id="lesson" class="wrapl">[\s\S]*?<\/main>/, body)
    .replace('<script>window.DL_V=', `<script>window.DL_SLUG=${json(x.slug)};window.DL_ONLY=${json(a.id)};document.getElementById('lesson').innerHTML='';window.DL_V=`);
  h = h.replace(/(<meta name="description"[^>]*>)([\s\S]*?)<meta name="description"[^>]*>\n?/, '$1$2');
  W(`digital/e/${file}`, h); keepDE.add(file);
}

/* remove pages of exercises or lessons that no longer exist */
for (const [dir, keep] of [['practice/e', keepE], ['digital/l', keepL], ['digital/e', keepDE]]) for (const f of fs.readdirSync(path.join(ROOT, dir))) if (f.endsWith('.html') && !keep.has(f)) fs.unlinkSync(path.join(ROOT, dir, f));

/* ---------- 3. practice/all.html: every exercise as a plain list ---------- */
const groups = LEVELS.map((L) => [L, slugs.filter((k) => EX[k].level === L)]).filter((g) => g[1].length);
const other = slugs.filter((k) => !LEVELS.includes(EX[k].level)); if (other.length) groups.push(['Mixed levels', other]);
const listHtml = groups.map(([L, ks]) => {
  const packs = {}; ks.forEach((k) => { const p = plain(EX[k].pack || TYPES[EX[k].type]); (packs[p] = packs[p] || []).push(k); });
  return `<section id="${L.toLowerCase().replace(/\s+/g, '-')}"><h2>${esc(L)}${LEVEL_NAME[L] ? ' · ' + LEVEL_NAME[L] : ''} <small>${ks.length} exercises</small></h2>\n` +
    Object.keys(packs).sort((a, b) => a.localeCompare(b)).map((p) => `<h3>${esc(p)}</h3><ul>${packs[p].map((k) => `<li><a href="e/${k}.html">${esc(plain(EX[k].title))}</a> <span>${esc(TYPES[EX[k].type])}. ${esc(plain(EX[k].description))}</span></li>`).join('')}</ul>`).join('\n') + '</section>';
}).join('\n');
const allUrl = SITE + '/practice/all.html', allTitle = `All ${N_STAND} free English exercises, A1 to C1 · Lesson Follow Up`;
const allDesc = `Every interactive English exercise on Lesson Follow Up in one list: ${N_STAND} free grammar, vocabulary, speaking and listening exercises for adult learners from A1 to C1. No login.`;
const allLd = { '@context': 'https://schema.org', '@graph': [
  { '@type': 'CollectionPage', name: allTitle, description: allDesc, url: allUrl, inLanguage: 'en', isAccessibleForFree: true, author: AUTHOR, publisher: PUB,
    mainEntity: { '@type': 'ItemList', numberOfItems: slugs.length, itemListElement: slugs.map((k, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE}/practice/e/${k}.html`, name: plain(EX[k].title) })) } },
  crumbs([['Practice', SITE + '/practice/index.html'], ['All exercises', allUrl]]),
] };
const allPage = playTpl
  .replace('<meta charset="utf-8">', `<meta charset="utf-8">\n${GEN}`)
  .replace(/<meta name="robots"[^>]*>\n?/, '')
  .replace(/<title>[^<]*<\/title>/, head({ title: allTitle, desc: allDesc, url: allUrl, image: SITE + '/assets/og-practice.png', ld: allLd,
    extra: '\n<style>.allex{max-width:900px;margin:0 auto;padding:10px 0 60px}.allex h1{font:700 clamp(28px,4vw,40px)/1.15 Gelasio,Georgia,serif;margin:18px 0 8px}.allex h2{font:700 26px/1.2 Gelasio,Georgia,serif;margin:34px 0 4px}.allex h2 small{font:500 14px DM Sans,Inter,sans-serif;opacity:.7}.allex h3{font:700 13px DM Sans,Inter,sans-serif;text-transform:uppercase;letter-spacing:.08em;margin:18px 0 6px;opacity:.8}.allex ul{margin:0;padding-left:18px}.allex li{margin:4px 0;line-height:1.45}.allex li span{opacity:.75;font-size:.92em}.allex .jump a{margin-right:12px;font-weight:700}</style>' }))
  .replace('<body data-sec="practice" class="is-play">', '<body data-sec="practice">')
  .replace('<div class="wrap" id="app"></div>', `<main class="wrap allex"><p><a href="index.html">← Practice</a></p><h1>All free English exercises</h1>
<p>${N_STAND} interactive exercises (plus a few speaking wheels) for adult learners, by level and topic. Each one is free, needs no login and works on a phone. Made by Ondřej Veverka, an English teacher, from his own lessons. There are also <a href="../digital/index.html">${DIG.length} whole digital lessons</a> with ${N_LESSON_FIN} more scored exercises inside them.</p>
<p class="jump">${groups.map(([L]) => `<a href="#${L.toLowerCase().replace(/\s+/g, '-')}">${esc(L)}</a>`).join('')}</p>
${listHtml}</main>`)
  .replace(DATA_TAG, '').replace(/<script src="(app|start)\.js[^"]*" defer><\/script>\n?/g, '').replace(/<script src="\.\.\/assets\/(qr|qrcode|teacher)\.js[^"]*" defer><\/script>\n?/g, ''); /* list pages: no player scripts at all */

/* ---------- 3b. hub pages: one page per level, per exercise type and per topic, for searches like "A2 gap fill exercises" ---------- */
const HUBS = [];
/* the levels of a topic: set by hand, or the level of its digital lesson, or worked out from its exercises */
const TOPIC_BAND = { 'B1 Preliminary: exam practice': ['B1'], 'Maturita: exam practice': ['B1'], 'B2 First: exam practice': ['B2'], 'B1 Preliminary for Schools': ['B1'], 'B2 First for Schools': ['B2'], 'Passive voice': ['B1', 'B2'], 'The Overlooked Story of America': ['B1', 'B2'], 'How often? (late, delayed, cancelled)': ['A1', 'A2'], 'Present perfect continuous': ['B1'] };
const bandArr = (p) => { if (TOPIC_BAND[p]) return TOPIC_BAND[p]; const L = DIG.find((x) => plain(x.title) === p), m = L && String(L.level).match(/[ABC][12]/g); return m || band(topicGroups[p].map((k) => EX[k].level)); };
const bandOf = (p, sep) => bandArr(p).join(sep || ' to ');
W('tools/seo/topic-levels.json', JSON.stringify(Object.fromEntries(Object.keys(topicGroups).filter(topicFile).sort().map((p) => [p, bandArr(p)]).filter((x) => x[1].length)), null, 0).replace(/\],/g, '],\n') + '\n'); /* worksheet.js takes the levels from here */
LEVELS.forEach((L) => { const ks = slugs.filter((k) => EX[k].level === L); if (ks.length >= 3) HUBS.push({ file: `level-${L.toLowerCase()}.html`, h1: `Free ${L} English exercises (${LEVEL_NAME[L]})`, name: `${L} English exercises`, keys: ks,
  title: `${ks.length} free ${L} English exercises (${LEVEL_NAME[L]}) · Lesson Follow Up`, desc: `${ks.length} free interactive ${L} (${LEVEL_NAME[L]}) English exercises for adults: grammar, vocabulary, listening and speaking. No login, works on a phone.` }); });
Object.keys(TYPES).forEach((t) => { const ks = slugs.filter((k) => EX[k].type === t); if (ks.length >= 5) HUBS.push({ file: `type-${slugify(TYPES[t])}.html`, h1: `Free English exercises: ${TYPES[t].toLowerCase()}`, name: `${TYPES[t]} exercises`, keys: ks,
  title: `${ks.length} free English ${TYPES[t].toLowerCase()} exercises · Lesson Follow Up`, desc: `${ks.length} free interactive English ${TYPES[t].toLowerCase()} exercises for adult learners, sorted by level. No login, works on a phone.` }); });
Object.keys(topicGroups).forEach((p) => { const ks = topicGroups[p], f = topicFile(p), g = GRAMMAR_TOPICS.has(p); if (f) HUBS.push({ file: f, h1: g ? `${p} exercises` : `Free English exercises: ${p}`, name: `${p} exercises`, keys: ks, intro: TOPIC_INTRO[p] || '',
  title: g ? `${p} exercises: ${ks.length} free, ${bandOf(p)} \u00b7 Lesson Follow Up` : `${p}: ${ks.length} free English exercises \u00b7 Lesson Follow Up`, desc: g ? `${ks.length} free ${p.toLowerCase()} exercises for learners and teachers, with a short rule. No login, works on a phone.` : `${ks.length} free interactive English exercises on ${p}, for adult learners. No login, works on a phone.` }); });
const browse = `<p class="jump">Browse by: ${LEVELS.filter((L) => HUBS.some((h) => h.file === 'level-' + L.toLowerCase() + '.html')).map((L) => `<a href="level-${L.toLowerCase()}.html">${L} exercises</a>`).join('')}${HUBS.filter((h) => /^type-/.test(h.file)).map((h) => `<a href="${h.file}">${esc(h.name)}</a>`).join('')}</p>`;
W('practice/all.html', allPage.replace('<p class="jump">', browse + '\n<p class="jump">'));

const TOPIC_SECTIONS = [
  ['Tenses', 'Present, past and future: how to form them and when to use them.', ['Present simple', 'Present continuous', 'Present perfect', 'Present perfect continuous', 'Past simple', 'Past continuous', 'Past perfect', 'Future forms']],
  ['Grammar', 'The rules that make sentences correct.', ['Conditionals', 'Passive voice', 'Modal verbs', 'Articles', 'Prepositions', 'Reported speech', 'Relative clauses', 'Comparatives and superlatives', 'Question tags']],
  ['Words and phrases', 'Vocabulary that sounds natural.', ['Phrasal verbs', 'Linking words', 'Idioms', 'Collocations']],
];

/* Czech help for the static pages (23 Dec 2026): shown only when the Czech help switch is on (class cz-on, see assets/footer.js). */
const czs = (t) => `<span class="lfcz">${t}</span>`;
const CZ_NAME = { "Accounting": "Účetnictví", "Art Crime Files (True Crime)": "Kriminální případy z uměleckého světa", "At the doctor and in hospital": "U lékaře a v nemocnici", "B1 Preliminary: exam practice": "B1 Preliminary: příprava na zkoušku", "B2 First: exam practice": "B2 First: příprava na zkoušku", "B1 Preliminary for Schools": "B1 Preliminary pro školy", "B2 First for Schools": "B2 First pro školy", "Body Parts & Injuries": "Části těla a zranění", "C1 Speaking: Linking & Interaction": "C1 mluvení: spojování a interakce", "Christmas toast: say a few words": "Vánoční přípitek: pár slov", "City vs Countryside": "Město a venkov", "Clothes": "Oblečení", "Cooking: verbs and recipes": "Vaření: slovesa a recepty", "Countries & Nationalities": "Země a národnosti", "Describe the Job": "Popište práci", "Dispatch Desk": "Dispatch Desk (pracovní angličtina)", "Family Trees": "Rodinné stromy", "Hotel stay": "Pobyt v hotelu", "Maturita: exam practice": "Maturita z angličtiny: procvičování", "Listening: everyday situations": "Poslech: každodenní situace", "Listening: true stories": "Poslech: skutečné příběhy", "Picture Practice": "Cvičení s obrázky", "Rankings: first, second, third": "Pořadí: první, druhý, třetí", "Rooms, things and furniture": "Pokoje, věci a nábytek", "Shopping": "Nakupování", "Short stories": "Krátké příběhy", "Small talk: start, keep going, finish": "Small talk: začít, pokračovat, skončit", "Speaking prompts": "Náměty k mluvení", "Spelling and numbers": "Hláskování a čísla", "Telling the time": "Čas na hodinách", "The Overlooked Story of America": "Přehlížený příběh Ameriky", "The UK and British English": "Velká Británie a britská angličtina", "Wedding": "Svatba", "Word formation": "Tvoření slov", 'Present simple': 'P\u0159\u00edtomn\u00fd \u010das prost\u00fd', 'Present continuous': 'P\u0159\u00edtomn\u00fd \u010das pr\u016fb\u011bhov\u00fd', 'Present perfect': 'P\u0159edp\u0159\u00edtomn\u00fd \u010das', 'Present perfect continuous': 'P\u0159edp\u0159\u00edtomn\u00fd \u010das pr\u016fb\u011bhov\u00fd', 'Past simple': 'Minul\u00fd \u010das prost\u00fd', 'Past continuous': 'Minul\u00fd \u010das pr\u016fb\u011bhov\u00fd', 'Past perfect': 'P\u0159edminul\u00fd \u010das', 'Future forms': 'Budouc\u00ed \u010dasy', 'Conditionals': 'Podm\u00ednkov\u00e9 v\u011bty', 'Passive voice': 'Trpn\u00fd rod', 'Modal verbs': 'Mod\u00e1ln\u00ed slovesa', 'Articles': '\u010clen (a / an / the)', 'Prepositions': 'P\u0159edlo\u017eky', 'Reported speech': 'Nep\u0159\u00edm\u00e1 \u0159e\u010d', 'Relative clauses': 'Vzta\u017en\u00e9 v\u011bty', 'Comparatives and superlatives': 'Stup\u0148ov\u00e1n\u00ed p\u0159\u00eddavn\u00fdch jmen', 'Question tags': 'Dovětkové otázky (question tags)', 'Phrasal verbs': 'Fr\u00e1zov\u00e1 slovesa', 'Linking words': 'Spojovac\u00ed v\u00fdrazy', 'Idioms': 'Idiomy', 'Collocations': 'Slovn\u00ed spojen\u00ed (kolokace)', 'Business English': 'Obchodn\u00ed angli\u010dtina' };
const CZ_INTRO = {
  'Past continuous': 'Minul\u00fd \u010das pr\u016fb\u011bhov\u00fd (was / were + -ing) popisuje d\u011bj, kter\u00fd v n\u011bjak\u00fd okam\u017eik v minulosti prob\u00edhal, nebo del\u0161\u00ed d\u011bj, kter\u00fd p\u0159eru\u0161il krat\u0161\u00ed: I was cooking when the phone rang.',
  'Present perfect': 'Předpřítomný čas (have / has + minulé příčestí) spojuje minulost se současností. Používáme ho pro životní zkušenost (I have been to Italy), pro děj nebo stav, který začal v minulosti a trvá (I have lived here for ten years), a pro dokončené děje s výsledkem teď (I have lost my keys). S konkrétním časovým údajem v minulosti, jako yesterday nebo in 2019, ho nepoužíváme: tam patří minulý čas prostý.',
  'Present perfect continuous': 'P\u0159edp\u0159\u00edtomn\u00fd \u010das pr\u016fb\u011bhov\u00fd (have / has been + -ing) popisuje \u010dinnost, kter\u00e1 za\u010dala v minulosti a st\u00e1le trv\u00e1 nebo pr\u00e1v\u011b skon\u010dila, a zd\u016fraz\u0148uje, jak dlouho: I have been waiting for an hour.',
  'Past perfect': 'Předminulý čas (had + minulé příčestí) tě vrací ještě o krok dál. Už mluvíš o minulosti a chceš říct, co se stalo předtím: When I arrived, the film had already started.',
  'Past simple': 'Minulý čas prostý popisuje ukončené děje, stavy a zvyky v minulosti, často s časovým údajem: I visited Prague last year. Pravidelná slovesa mají koncovku -ed (worked), nepravidelná mají vlastní tvar (went, saw, had). Otázky a zápory tvoříme s did / didn’t + základní tvar: Did you see it? I didn’t go. Jen sloveso be je jiné: was / were, bez did.',
  'Present simple': 'Přítomný čas prostý je pro zvyky, rutinu a obecné pravdy: I work in Brno. She works in Brno. U he / she / it přidáváme -s, otázky a zápory tvoříme s do / does: Does she work here? He doesn’t work here. Jen sloveso be je jiné: am / is / are, bez do.',
  'Present continuous': 'Přítomný čas průběhový (am / is / are + -ing) popisuje, co se děje teď nebo kolem teď, dočasné situace a domluvené plány: I am reading. I am staying with friends this week. We are meeting at six.',
  'Conditionals': 'Podmínkové věty obsahují if. Nultý typ: if + přítomný, přítomný (obecné pravdy). První: if + přítomný, will (reálná budoucnost). Druhý: if + minulý, would (teď to neplatí: If I had a car, I would drive you). Třetí: if + předminulý, would have + příčestí (nereálná minulost).',
  'Passive voice': 'Trpný rod (be + minulé příčestí) staví do popředí předmět děje: The window was broken. Používáme ho, když nevíme, kdo děj udělal, když to není důležité nebo je to jasné.',
  'Modal verbs': 'Modální slovesa (can, could, should, must, might, would) mají za sebou základní tvar slovesa a nepřidávají -s: She can swim. You should rest. Vyjadřují schopnost, radu, povinnost, svolení a možnost. Have to znamená skoro totéž co must, ale chová se jako běžné sloveso: Do you have to go?',
  'Articles': 'A / an použijeme pro jeden z mnoha nebo při první zmínce, the když oba víme, o kterém je řeč, a žádný člen, když mluvíme o věcech obecně: I like music. Dogs are friendly.',
  'Prepositions': 'Předložky určují čas, místo a směr. Čas: at (at six), on (on Monday), in (in May, in 2019). Místo: at bod (at the bus stop), in prostor (in the kitchen), on povrch (on the table).',
  'Reported speech': 'V nepřímé řeči říkáme, co řekl někdo jiný, ale neopakujeme jeho přesná slova. Po said a told se sloveso obvykle posune o krok zpět: “I am tired” se změní na She said she was tired. Mění se i osoba (I na she) a časové výrazy, které už nesedí (today na that day). Pozor, čeština čas neposouvá: „Řekla, že je unavená.“',
  'Relative clauses': 'Vztažné věty přidávají informaci o podstatném jméně: who pro lidi, which pro věci, that pro obojí, where pro místa, whose (čí, jehož) pro přináležení. The nurse who helped me was very kind.',
  'Comparatives and superlatives': 'Krátká přídavná jména přidávají -er / -est (taller, the tallest), stejně jako dvouslabičná na -y (easier, the easiest). Delší používají more / the most (more interesting, the most interesting). Nepravidelná: good, better, the best.',
  'Question tags': 'Dov\u011btkov\u00e1 ot\u00e1zka je kr\u00e1tk\u00e1 ot\u00e1zka na konci v\u011bty, kterou si ov\u011b\u0159ujeme informaci nebo hled\u00e1me souhlas. Kladn\u00e1 v\u011bta dostane z\u00e1porn\u00fd dov\u011btek a naopak: You like coffee, don\u2019t you? She isn\u2019t here, is she?',
};
const CZ_SEC = { 'Tenses': 'P\u0159\u00edtomn\u00fd, minul\u00fd a budouc\u00ed \u010das: jak se tvo\u0159\u00ed a kdy se pou\u017e\u00edvaj\u00ed. Ka\u017ed\u00fd obr\u00e1zek ukazuje, kdy se d\u011bj odehr\u00e1v\u00e1, s \u201Ete\u010f\u201C uprost\u0159ed.', 'Grammar': 'Pravidla, d\u00edky kter\u00fdm jsou v\u011bty spr\u00e1vn\u00e9.', 'Words and phrases': 'Slovn\u00ed z\u00e1soba, kter\u00e1 zn\u00ed p\u0159irozen\u011b.', 'Themes and situations': 'Procvi\u010dte angli\u010dtinu na skute\u010dn\u00fdch situac\u00edch: cestov\u00e1n\u00ed, pr\u00e1ce, zdrav\u00ed, n\u00e1kupy a dal\u0161\u00ed.' };

const tbl = (th, rows) => `<div class="pschart"><table><thead><tr>${th.map((x) => `<th>${x}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr><th>${r[0]}</th>${r.slice(1).map((x) => `<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const FORM3 = ['', 'Affirmative (+)', 'Negative (\u2212)', 'Question (?)'];
/* 30 Dec 2026, from Ondrej's mind map: meaning gets as much room as form. A Czech line in a table cell, and a grid of our own photos. */
const pic = require('../topics/_pics.js');
const cc = (t) => `<br><span class="lfcz" lang="cs">${t}</span>`;
const exl = (k, t) => { if (!EX[k]) throw new Error('topic text links to no exercise ' + k); return `<a href="e/${k}.html"><b>${t}</b></a>`; };
const photoGrid = (rows) => `<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;max-width:640px;margin:14px 0 18px">${rows.map(([f, alt, en, cz]) => `<figure style="margin:0"><img src="img/u/${f}.webp" alt="${alt}" width="1200" height="600" loading="lazy" style="display:block;width:100%;height:auto;border-radius:12px"><figcaption style="margin-top:6px;font-size:16px;line-height:1.35">${en}${cc(cz)}</figcaption></figure>`).join('')}</div>`;
/* Present simple chart and worksheet picture on the topic pages (23 Dec 2026): what Czech and English pages that rank for "present simple" also have: rules, a chart, exercises, the Czech name */
const TOPIC_CHART = {
  'Present simple': `<h2>Chart: how to form it</h2>${czs('Tabulka: jak se tvo\u0159\u00ed')}
<div class="pschart"><table><thead><tr><th></th><th>Affirmative (+)</th><th>Negative (\u2212)</th><th>Question (?)</th></tr></thead><tbody>
<tr><th>I / you / we / they</th><td>I <b>work</b>.</td><td>I <b>don\u2019t work</b>.</td><td><b>Do</b> you <b>work</b>?</td></tr>
<tr><th>he / she / it</th><td>She <b>works</b>.</td><td>She <b>doesn\u2019t work</b>.</td><td><b>Does</b> she <b>work</b>?</td></tr></tbody></table></div>
<p><b>Spelling of the -s:</b> most verbs add <b>-s</b> (works, plays). After -s, -sh, -ch, -x, -o add <b>-es</b> (watches, goes, does). After a consonant + y change to <b>-ies</b> (study → studies). Irregular: have → <b>has</b>.</p>
<p><b>The verb be</b> has its own forms and no do: I <b>am</b> tired. She <b>isn’t</b> at home. <b>Are</b> you ready?</p>
<p><b>Who and what</b> can be the subject. Then there is no do: Who <b>lives</b> here? What <b>happens</b> next?</p>
${czs('Pravopis koncovky -s: většina sloves přidá -s (works). Po -s, -sh, -ch, -x, -o přidáme -es (watches, goes). Souhláska + y měníme na -ies (study → studies). Have → has. Sloveso be má vlastní tvary a nepoužívá do: She isn’t at home. Are you ready? Když je podmětem who nebo what, do nepoužijeme: Who lives here?')}
<h2>What does it say?</h2>${czs('Co tím říkáš?')}
${tbl(['You want to say', 'Example'], [
  ['It happens again and again' + cc('Děje se to opakovaně'), 'I <b>drink</b> coffee every day. We <b>celebrate</b> Christmas every year.' + cc('Kávu piju každý den. Vánoce slavíme každý rok.')],
  ['It is a fact' + cc('Je to fakt'), 'This <b>is</b> expensive. She <b>lives</b> in Brno.' + cc('Tohle je drahé. Bydlí v Brně.')],
  ['It is in a programme or a timetable, also in the future' + cc('Je to v programu nebo v jízdním řádu, i v budoucnosti'), 'Where <b>is</b> the concert next week? It<b>’s</b> in Prague. The train <b>leaves</b> at 8:15 tomorrow.' + cc('Kde je příští týden ten koncert? V Praze. Vlak jede zítra v 8:15.')],
])}
${photoGrid([
  ['coffee', 'A cup of coffee on a table', 'I <b>drink</b> coffee every morning.', 'Každé ráno piju kávu.'],
  ['friends', 'Three friends with coffee at a table', 'They <b>meet</b> once a week.', 'Scházejí se jednou týdně.'],
  ['earth', 'The Earth from space', 'The Earth <b>goes</b> around the Sun.', 'Země obíhá kolem Slunce.'],
  ['station', 'Trains in a big station with a clock', 'The train <b>leaves</b> at 8:15.', 'Vlak odjíždí v 8:15.'],
])}
<h2>How often? Two places in the sentence</h2>${czs('Jak často? Dvě místa ve větě')}
${pic('places')}
${tbl(['Words', 'Where', 'Example'], [
  ['always, usually, often, sometimes, never' + cc('vždycky, obvykle, často, někdy, nikdy'), 'before the verb, but after be' + cc('před sloveso, ale za be'), 'I <b>often</b> cook. She is <b>never</b> late.' + cc('Často vařím. Nikdy nechodí pozdě.')],
  ['every week, once a week, on Mondays' + cc('každý týden, jednou týdně, v pondělí'), 'usually at the end' + cc('obvykle na konec'), 'I cook <b>every week</b>. We play tennis <b>once a week</b>.' + cc('Vařím každý týden. Jednou týdně hrajeme tenis.')],
])}
<p>When you talk about your life now and you see one of these words, use the present simple. They can go with other tenses too (When I was ten, I <b>went</b> swimming every week), but learn this pair first. Practise: ${exl('freq-quiz', 'choose the right word')} or ${exl('freq-gap', 'fill the gap')}. All the words are in the article <a href="topic-how-often.html"><b>How often?</b></a></p>
${czs('Když mluvíš o svém životě teď a vidíš některé z těchhle slov, použij present simple. Můžou stát i s jinými časy (When I was ten, I went swimming every week), ale nejdřív se nauč tuhle dvojici. Všechna tahle slova najdeš v článku How often?')}
<p><b>Time words:</b> always, usually, often, sometimes, never, every day, on Mondays, in the morning.</p>`,
};
const TOPIC_FAQ = {
  'Present simple': { q: [
    ['When do we add -s in the present simple?', 'Only with he, she and it: she works, he plays, it rains. With I, you, we and they the verb stays the same. Czech: -s p\u0159id\u00e1v\u00e1me jen u he, she, it.'],
    ['How do I make a question or a negative?', 'Use do / does + the base verb, and no -s on the verb: Does she work here? She doesn’t work here. The verb be is the exception, it has no do: Is she at home? I’m not tired. Czech: po does už -s nepřidáváme.'],
    ['Present simple or present continuous?', 'Present simple is for habits and facts (I drink coffee every day). Present continuous is for now (I am drinking coffee now). Czech: zvyk a fakta = present simple, pr\u00e1v\u011b te\u010f = present continuous.'],
  ], mistakes: ['I am liking this movie. → I like this movie.', 'She work here. → She works here.', 'Does she works here? → Does she work here?'], links: [['How often?', 'how often'], ['Present continuous', 'present continuous'], ['Past simple', 'past simple']] },
};
Object.assign(TOPIC_CHART, {
  'Present continuous': `<h2>Chart: how to form it</h2>${czs('Tabulka: jak se tvo\u0159\u00ed')}
${tbl(FORM3, [['I', 'I <b>am working</b>.', 'I <b>am not working</b>.', '<b>Am</b> I <b>working</b>?'], ['he / she / it', 'She <b>is working</b>.', 'She <b>isn\u2019t working</b>.', '<b>Is</b> she <b>working</b>?'], ['you / we / they', 'They <b>are working</b>.', 'They <b>aren\u2019t working</b>.', '<b>Are</b> they <b>working</b>?']])}
<p><b>Spelling of -ing:</b> most verbs add <b>-ing</b> (work → working). Drop the silent -e (make → making), but be and verbs in -ee keep it (being, seeing). A short verb that ends in one vowel + one consonant doubles the last letter (sit → si<b>tt</b>ing, run → ru<b>nn</b>ing). A longer verb doubles it only when the last syllable is stressed (begin → begi<b>nn</b>ing, but visit → visiting). We never double w, x or y (play → playing). British English also doubles l: travelling. -ie becomes -ying (lie → lying).</p>
${czs('Pravopis -ing: většina sloves přidá -ing (working). Němé -e vypustíme (making), ale be a slovesa na -ee ho nechávají (being, seeing). Krátká slovesa, která končí na jednu samohlásku a jednu souhlásku, poslední písmeno zdvojí (sitting, running). Delší slovesa jen tehdy, když je přízvuk na poslední slabice (beginning, ale visiting). -ie se mění na -ying (lying).')}
<h2>Now, or again and again?</h2>${czs('Teď, nebo opakovaně?')}
${pic('repeat-now')}
${tbl(['Present continuous: now', 'Present simple: again and again'], [
  ['What <b>are</b> you <b>doing</b>? I’m cooking.' + cc('Co děláš? Vařím.'), 'What <b>do</b> you <b>do</b>? I’m a cook.' + cc('Čím jsi? Jsem kuchař.')],
  ['Listen! They<b>’re singing</b>.' + cc('Poslouchej! Zpívají.'), 'They <b>sing</b> every Christmas.' + cc('Zpívají každé Vánoce.')],
]).replace('<tbody>', '<tbody class="plainrow">')}
<h2>It can be the future too</h2>${czs('Může to být i budoucnost')}
<p>Use it when something is <b>already arranged</b>: We<b>’re flying</b> to Rome on Friday, we have the tickets. The time word shows that it is not now. More in <a href="topic-future-forms.html"><b>Future forms</b></a>.</p>
${czs('Použij ho, když je něco už domluvené nebo zařízené: V pátek letíme do Říma, máme letenky. Že nejde o teď, poznáš podle času ve větě.')}
<p><b>Time words:</b> now, right now, at the moment, today, this week, Look!, Listen!</p>`,
  'Present perfect': `<h2>Chart: how to form it</h2>${czs('Tabulka: jak se tvo\u0159\u00ed')}
${tbl(FORM3, [['I / you / we / they', 'I <b>have worked</b>.', 'I <b>haven\u2019t worked</b>.', '<b>Have</b> you <b>worked</b>?'], ['he / she / it', 'She <b>has worked</b>.', 'She <b>hasn\u2019t worked</b>.', '<b>Has</b> she <b>worked</b>?']])}
<p><b>Past participle:</b> regular verbs add <b>-ed</b> (worked). Irregular verbs change: go \u2192 gone, see \u2192 seen, do \u2192 done, be \u2192 been, write \u2192 written.</p>
${czs('Minul\u00e9 p\u0159\u00ed\u010dest\u00ed: pravideln\u00e1 slovesa maj\u00ed -ed (worked), nepravideln\u00e1 se m\u011bn\u00ed (gone, seen, done, been, written).')}
<p><b>Time words:</b> ever, never, just, already, yet, for, since, so far, recently. Also today and this week, if they are not over yet.</p>`,
  'Past simple': `<h2>Chart: how to form it</h2>${czs('Tabulka: jak se tvo\u0159\u00ed')}
${tbl(FORM3, [['regular verbs', 'I <b>worked</b>.', 'I <b>didn’t work</b>.', '<b>Did</b> you <b>work</b>?'], ['irregular verbs', 'I <b>went</b>.', 'I <b>didn’t go</b>.', '<b>Did</b> you <b>go</b>?'], ['be: I / he / she / it', 'I <b>was</b> late.', 'I <b>wasn’t</b> late.', '<b>Was</b> he late?'], ['be: you / we / they', 'We <b>were</b> late.', 'We <b>weren’t</b> late.', '<b>Were</b> you late?']])}
<p><b>Spelling of -ed:</b> most verbs add <b>-ed</b> (worked). After -e add <b>-d</b> (liked). Consonant + y becomes <b>-ied</b> (study → studied). A short verb that ends in one vowel + one consonant doubles the last letter (stop → sto<b>pp</b>ed). A longer verb doubles it only when the last syllable is stressed (prefer → prefe<b>rr</b>ed, but visit → visited). We never double w or y (play → played). British English also doubles l: travelled.</p>
<p><b>Irregular verbs</b> have their own form: go → went, see → saw, have → had.</p>
${czs('Pravopis -ed: většina sloves přidá -ed (worked), po -e jen -d (liked), souhláska + y měníme na -ied (studied). Krátká slovesa, která končí na jednu samohlásku a jednu souhlásku, poslední písmeno zdvojí (stopped). Delší slovesa jen tehdy, když je přízvuk na poslední slabice (preferred, ale visited). Nepravidelná mají vlastní tvar: went, saw, had. Po did už je základní tvar!')}
<p><b>Time words:</b> yesterday, last week, two days ago, in 2019, when I was a child.</p>`,
  'Past perfect': `<h2>Chart: how to form it</h2>${czs('Tabulka: jak se tvo\u0159\u00ed')}
${tbl(FORM3, [['all persons', 'I <b>had worked</b>.', 'I <b>hadn\u2019t worked</b>.', '<b>Had</b> you <b>worked</b>?']])}
<p><b>Use it</b> for what happened before a moment in the past: <i>When I arrived, the film had already started.</i> (First the film started, then I arrived.) It also gives the reason: <i>I was happy because I <b>had passed</b> the exam.</i> And it says how long something had lasted up to that moment: <i>They <b>had known</b> each other for years before they got married.</i></p>
<p><b>Compare the order:</b> When I arrived, the film <b>started</b>. (I came, then it started.) When I arrived, the film <b>had started</b>. (It started without me.)</p>
${czs('Použití: co se stalo před určitým okamžikem v minulosti. Nejdřív začal film, pak jsem přišel. Také důvod (měl jsem radost, protože jsem udělal zkoušku) a jak dlouho něco do té chvíle trvalo. Pozor na rozdíl: When I arrived, the film started = přišel jsem a film začal. The film had started = začal beze mě.')}
<p><b>Time words:</b> already, just, never (before), by the time, before, after, because, when.</p>`,
});
Object.assign(TOPIC_FAQ, {
  'Present continuous': { q: [
    ['Which verbs do not take -ing?', 'State verbs normally don’t: know, like, want, need, understand, believe. We say I know, not I am knowing. Some verbs have two meanings: I think it’s a good idea (opinion), but I’m thinking about my holiday (activity). Czech: slovesa stavu obvykle nemají -ing.'],
    ['Present continuous or present simple?', 'Now or around now: I am working today. Habits and facts: I work in Brno. Czech: pr\u00e1v\u011b te\u010f = continuous, zvyk = simple.'],
    ['Can it be about the future?', 'Yes, for fixed arrangements: We are meeting at six. Czech: domluven\u00fd term\u00edn.'],
  ], mistakes: ['I am knowing the answer. \u2192 I know the answer.', 'I am agree. \u2192 I agree.', 'I am working here since May. \u2192 I have been working here since May.'], links: [['Present simple', 'present simple']] },
  'Present perfect': { q: [
    ['Present perfect or past simple?', 'With a finished time (yesterday, in 2019, last week), or when we both know when it was, use the past simple. When you don’t say when, or the time is not over yet (today, this week), use the present perfect. With just, already and yet, British English normally uses the present perfect. Americans often say I just ate.'],
    ['For or since?', 'For + a length of time (for ten years). Since + a starting point (since 2015). Never “since ten years”.'],
    ['Been or gone?', 'She has been to Rome = she went and came back. She has gone to Rome = she is there now, or on her way there.'],
  ], mistakes: ['I have seen him yesterday. → I saw him yesterday.', 'I live here since 2015. → I have lived here since 2015.', 'How long do you know him? → How long have you known him?'], links: [['Irregular verbs', 'irregular verbs'], ['Past simple', 'past simple']] },
  'Past simple': { q: [
    ['How do I make a question or a negative?', 'Use did / didn’t + the base verb: Did you see it? I didn’t go. The verb be is the exception, it has no did: Were you at home? I wasn’t tired.'],
    ['Regular or irregular?', 'Regular verbs end in -ed (worked). Irregular verbs have their own form: go \u2192 went, see \u2192 saw, have \u2192 had. Learn the common ones.'],
    ['Past simple or present perfect?', 'You say when it happened (yesterday, in 2019), or you both know when = past simple. Life experience without saying when (I have been to Italy) = present perfect.'],
  ], mistakes: ['Did you went there? \u2192 Did you go there?', 'I didn\u2019t saw him. \u2192 I didn\u2019t see him.', 'Yesterday I have been at home. \u2192 Yesterday I was at home.'], links: [['Irregular verbs', 'irregular verbs'], ['Present perfect', 'present perfect'], ['Past perfect', 'past perfect']] },
  'Past perfect': { q: [
    ['Past perfect or past simple?', 'Use the past perfect for the earlier action only when the order matters: When I arrived, the film had started. If you tell the story in order, the past simple is enough: I got up, had breakfast and left.'],
    ['Do I need it with before and after?', 'Not always. Before and after already show the order, so both are right: After I finished, I left. After I had finished, I left.'],
    ['Present perfect or past perfect?', 'Present perfect looks back from now: I’m not hungry, I have just eaten. Past perfect looks back from a moment in the past: I wasn’t hungry, I had just eaten.'],
  ], mistakes: ['When I arrived, the film already started. \u2192 ... had already started.', 'I had went home. \u2192 I had gone home.'], links: [['Past simple', 'past simple'], ['Present perfect', 'present perfect']] },
});
/* Grammar topic pages, same layout as the tense pages (23 Dec 2026). Every rule checked against Murphy's English Grammar in Use (5th ed.); the wording and the examples are our own. */
Object.assign(TOPIC_CHART, {
  'Conditionals': `<h2>Chart: the four types</h2>${czs('Tabulka: čtyři typy podmínkových vět')}
${tbl(['Type', 'If-part', 'Main part', 'Example'], [['Zero (facts)', 'if + present simple', 'present simple', 'If you heat ice, it <b>melts</b>.'], ['First (real, possible)', 'if + present simple', 'will + base verb', 'If it <b>rains</b>, we <b>will stay</b> at home.'], ['Second (not true now)', 'if + past simple', 'would + base verb', 'If I <b>had</b> more time, I <b>would learn</b> Italian.'], ['Third (unreal past)', 'if + past perfect', 'would have + past participle', 'If I <b>had known</b> it was your birthday, I <b>would have called</b>.']])}
<h2>Zero or first?</h2>${czs('Nultý, nebo první typ?')}
<p>They are close, because both have the present after if. Ask: is it <b>every time</b>, or <b>one time in the future</b>?</p>${czs('Jsou si blízké, protože po if mají oba přítomný čas. Zeptej se: platí to pokaždé, nebo jde o jednu situaci v budoucnosti?')}
${tbl(['Zero: every time' + cc('pokaždé'), 'First: one time in the future' + cc('jednou v budoucnosti')], [
  ['If you <b>mix</b> red and blue, you <b>get</b> purple.' + cc('Když smícháš červenou a modrou, dostaneš fialovou.'), 'If you <b>mix</b> those two bottles, you<b>’ll ruin</b> the paint.' + cc('Jestli smícháš ty dvě lahve, tu barvu zničíš.')],
  ['If I <b>drink</b> coffee in the evening, I <b>can’t sleep</b>.' + cc('Když piju večer kávu, nemůžu spát.'), 'If I <b>drink</b> this coffee now, I <b>won’t sleep</b> tonight.' + cc('Jestli teď tu kávu vypiju, dneska neusnu.')],
]).replace('<tbody>', '<tbody class="plainrow">')}
<p>In the zero type you can say <b>when</b> instead of if and it means almost the same: When you mix red and blue, you get purple. In the first type when changes the meaning: “If he calls” = maybe, “When he calls” = I know that he will.</p>${czs('V nultém typu můžeš místo if říct when a význam je skoro stejný. V prvním typu when význam mění: „If he calls“ = možná zavolá, „When he calls“ = vím, že zavolá.')}
<p><b>In the second type the verb is past, but the meaning is not.</b> If I <b>had</b> a garden, I would grow tomatoes. (I don’t have one now.)</p>
<p><b>We don’t normally put would in the if-part:</b> If I <b>lived</b> closer, I would walk to work (not “If I would live”). After if, both <b>If I were</b> and <b>If I was</b> are possible: If I were you, I would call him.</p>
${czs('U druhého typu je sloveso v minulém čase, ale mluvíme o přítomnosti: If I had a garden = kdybych měl zahradu (teď). Do části s „if“ would normálně nedáváme: If I lived closer, ne „If I would live“. Po if, when, before, until i pro budoucnost používáme přítomný čas: If it rains, … (ne „If it will rain“).')}
<p><b>Can, could and might</b> are possible in the main part: If you finish early, you <b>can</b> go home. If I spoke Spanish, I <b>could</b> work in Madrid.</p>`,
  'Passive voice': `<h2>Chart: be + past participle</h2>${czs('Tabulka: být + příčestí minulé')}
${tbl(['Tense', 'Active (who does it)', 'Passive (what happens to it)'], [['Present simple', 'They bake the bread here.', 'The bread <b>is baked</b> here.'], ['Past simple', 'They baked the bread this morning.', 'The bread <b>was baked</b> this morning.'], ['Present perfect', 'They have baked the bread.', 'The bread <b>has been baked</b>.'], ['Future (will)', 'They will bake the bread tomorrow.', 'The bread <b>will be baked</b> tomorrow.'], ['Present continuous', 'They are baking the bread now.', 'The bread <b>is being baked</b> now.'], ['Past continuous', 'They were baking the bread at six.', 'The bread <b>was being baked</b> at six.'], ['Past perfect', 'They had baked the bread before we came.', 'The bread <b>had been baked</b> before we came.'], ['Modal verb', 'They must bake the bread today.', 'The bread <b>must be baked</b> today.']])}
<p><b>How to make it:</b> 1) put the object first, 2) use the right form of <b>be</b> for the tense, 3) add the past participle (baked, built, stolen). Add <b>by + the doer</b> only if it is important: The cake was made <b>by</b> my sister.</p>
${czs('Postup: 1) předmět dáme na začátek, 2) tvar slovesa be podle času, 3) příčestí minulé. „By“ + kdo to udělal přidáme jen když je to důležité. Čas se mění jen u be, příčestí zůstává. Trpný rod jde jen u sloves, která mají předmět: happen, arrive nebo die ho nemají.')}
<p><b>Use it</b> when we do not know who did it, when it is not important, or when it is obvious: My phone <b>was stolen</b> on the tram. (We don’t know who did it.) He <b>was arrested</b> last night. (By the police, of course.)</p>
<p><b>Only verbs with an object</b> can be passive. Happen, arrive, sleep and die have no object, so they have no passive.</p>`,
  'Modal verbs': `<h2>Chart: what each modal means</h2>${czs('Tabulka: co která modální slovesa znamenají')}
${tbl(['Meaning', 'Modal', 'Example'], [['ability', '<b>can</b> / could', 'She <b>can</b> swim. I <b>could</b> read when I was four.'], ['advice', '<b>should</b>', 'You look tired. You <b>should</b> rest.'], ['necessary (rule or opinion)', '<b>must</b> / have to', 'I <b>must</b> call my mum. Nurses often <b>have to</b> work at night.'], ['not allowed', '<b>mustn’t</b>', 'You <b>mustn’t</b> tell anyone. (= don’t tell)'], ['not necessary', '<b>don’t have to</b> / needn’t', 'We <b>don’t have to</b> hurry. We <b>needn’t</b> hurry.'], ['sure (guess)', '<b>must</b> / can’t', 'The lights are on. Somebody <b>must</b> be at home. That <b>can’t</b> be Eva, she is in Spain.'], ['maybe', '<b>might</b> / may / could', 'It <b>might</b> rain later.'], ['permission', '<b>can</b> / could / may', '<b>Can</b> I open the window? You <b>can</b> park here.'], ['polite request', '<b>could</b> / would', '<b>Could</b> you say that again?']])}
<p><b>The rules:</b> a modal is followed by the <b>base verb</b> (no -s, no to): She <b>can</b> swim (not “cans”, not “can to swim”). Questions and negatives need no do: <b>Can</b> she swim? She <b>can’t</b> swim. Have to is not a real modal, it takes do: <b>Do</b> we <b>have to</b> pay?</p>
${czs('Pravidla: za modálním slovesem je holý infinitiv (bez to, bez -s). Otázku tvoříme přehozením (Can she swim?), ne pomocí do. Have to potřebuje do: Do we have to pay? Pozor: mustn’t = nesmíš, don’t have to = nemusíš.')}
<p><b>In the past:</b> an obligation is <b>had to</b>: I <b>had to</b> work yesterday (not “I must work yesterday”). For guesses use must / can’t / might + <b>have + past participle</b>: She <b>must have forgotten</b> (I’m sure). He <b>can’t have seen</b> us (I’m sure he didn’t). They <b>might have got</b> lost (maybe). <b>Should have</b> means it was a good idea, but it didn’t happen: You <b>should have called</b> me.</p>
<h2>Can or be able to?</h2>${czs('Can, nebo be able to?')}
<p>Can has only two forms, <b>can</b> and <b>could</b>. Everywhere else use <b>be able to</b>: You’ll <b>be able to</b> see it. I haven’t <b>been able to</b> sleep. I’d like to <b>be able to</b> dance.</p>
${czs('Can má jen dva tvary, can a could. Všude jinde použij be able to: You’ll be able to see it (budeš to moct vidět). I haven’t been able to sleep (nemohl jsem spát).')}
<h2>Could or managed to?</h2>${czs('Could, nebo managed to?')}
${tbl(['', 'Use', 'Example'], [['general ability in the past', '<b>could</b>', 'She <b>could</b> read at four.'], ['it worked, one time', '<b>managed to</b>, <b>was able to</b>', 'The door was locked, but we <b>managed to</b> get in.'], ['it didn’t work', '<b>couldn’t</b>', 'I <b>couldn’t</b> open the door.']])}
${czs('Obecná schopnost: could. Povedlo se to v jedné situaci: managed to nebo was able to, ne could. Zápor couldn’t jde vždycky.')}
<h2>Could do, could have done</h2>${czs('Mohl bych, mohl jsem')}
<p><b>Could</b> + verb is an idea for now or later: We <b>could go</b> by bus. <b>Could have</b> + past participle is a chance that is gone: We <b>could have gone</b> by bus (but we didn’t).</p>
${czs('We could go by bus = mohli bychom jet autobusem. We could have gone by bus = mohli jsme jet autobusem, ale nejeli jsme.')}`,
  'Articles': `<h2>Chart: a / an, the or nothing?</h2>${czs('Tabulka: a / an, the, nebo žádný člen?')}
${tbl(['Article', 'When we use it', 'Example'], [['<b>a / an</b>', 'one of many, or the first time we mention something', 'I bought <b>a</b> jacket and <b>an</b> umbrella.'], ['<b>the</b>', 'we both know which one, or we mentioned it before', '<b>The</b> jacket is warm, but <b>the</b> umbrella is already broken.'], ['<b>the</b>', 'there is only one, and with superlatives', '<b>the</b> sun, <b>the</b> capital, <b>the</b> best film'], ['<b>nothing (–)</b>', 'plural and uncountable nouns in general', 'I like – music. – Dogs are friendly.']])}
<p><b>a or an?</b> It depends on the <b>sound</b>, not the letter: <b>a</b> before a consonant sound (a book, a university), <b>an</b> before a vowel sound (an apple, an hour).</p>
${czs('Čeština členy nemá. Ptejte se: ví posluchač, o které konkrétní věci mluvím? Ano = the. Jeden z mnoha, poprvé = a / an. Obecně o množném čísle nebo látce = žádný člen. Jedna počitatelná věc obvykle nestojí sama: dáme před ni a, the, my, this… (Výjimkou jsou ustálená spojení: by car, at work.) a / an závisí na výslovnosti (an hour, a university).')}
<p><b>One countable thing normally needs a word in front:</b> a, the, or my, this, every… We say I have <b>a</b> car, not “I have car”. Only some fixed phrases have nothing: by car, at work, in hospital.</p>
<p><b>Also:</b> a / an with jobs (She is <b>a</b> nurse) and in phrases like twice <b>a</b> month, 40 crowns <b>a</b> kilo. We say most people (not “the most people”).</p>`,
  'Prepositions': `<h2>Chart: at, on, in</h2>${czs('Tabulka: at, on, in')}
${tbl(['', 'at', 'on', 'in'], [['<b>Time</b>', 'clock time, night, the weekend: <b>at</b> six, <b>at</b> night', 'days and dates: <b>on</b> Monday, <b>on</b> 5 May', 'months, years, seasons, parts of the day: <b>in</b> May, <b>in</b> 2019, <b>in</b> winter, <b>in</b> the morning'], ['<b>Place</b>', 'a point: <b>at</b> the bus stop, <b>at</b> the entrance, <b>at</b> work', 'a surface: <b>on</b> the shelf, <b>on</b> the floor, <b>on</b> page 7', 'a space or area: <b>in</b> the kitchen, <b>in</b> Brno, <b>in</b> my bag']])}
<p><b>Careful:</b> in the morning, but <b>on</b> Friday morning. No preposition before next, last, this, every: We’re leaving <b>next</b> Monday (not “on next Monday”). <b>In</b> two weeks = two weeks from now.</p>
${czs('Čeština používá pády, a proto předložky nepřekládejte slovo od slova: české „na“ může být on, at i in. Naučte se je ve dvojicích (at night, on Monday, in May). Před next, last, this, every se předložka nedává.')}
<h2>On time or in time?</h2>${czs('On time, nebo in time?')}
${tbl(['', 'Meaning', 'Example'], [['on time', 'at the planned time, not late', 'Our teacher always starts <b>on time</b>.'], ['in time', 'early enough to do something', 'We arrived <b>in time</b> for lunch.'], ['at the end of', 'when something ends', '<b>at the end of</b> the lesson'], ['in the end', 'finally, after everything', '<b>In the end</b> we stayed at home.']])}
${czs('On time = přesně, in time = včas, abys něco stihl. At the end of = na konci něčeho, in the end = nakonec.')}
<h2>To, at, in, into: going somewhere</h2>${czs('Kam jdeš: to, at, in, into')}
${tbl(['', 'Example'], [['go, come, get <b>to</b>', 'She goes <b>to</b> work. We got <b>to</b> the hotel late.'], ['arrive <b>in</b> a town or country', 'We arrived <b>in</b> Vienna.'], ['arrive <b>at</b> other places', 'We arrived <b>at</b> the station.'], ['<b>into</b> = inside', 'He jumped <b>into</b> the water.'], ['<b>home</b>: nothing', 'Let’s go <b>home</b>.']])}
${czs('Go to, get to, ale arrive in (město, země) a arrive at (ostatní místa), nikdy arrive to. Domů = home bez předložky.')}
<h2>By, on, with</h2>${czs('By, on, with')}
<p><b>By</b> car, <b>by</b> bus, <b>by</b> bike, but <b>in</b> my car, <b>on</b> the bus and <b>on</b> foot. <b>By</b> mistake, <b>by</b> accident, but <b>on</b> purpose. A book <b>by</b> Čapek, cut <b>with</b> a knife.</p>
${czs('By car, by bus, by bike, ale in my car, on the bus a on foot (pěšky). By mistake = omylem, on purpose = schválně. By = kdo to udělal, with = čím.')}`,
  'Reported speech': `<h2>Chart: direct speech → reported speech</h2>${czs('Tabulka: přímá řeč → nepřímá řeč')}
${tbl(['Direct speech', 'Reported speech', 'What changes'], [['“I <b>work</b> in Brno.”', 'He said he <b>worked</b> in Brno.', 'present → past'], ['“We <b>are</b> ready.”', 'They said they <b>were</b> ready.', 'am / is / are → was / were'], ['“I <b>have finished</b>.”', 'She said she <b>had finished</b>.', 'have / has done → had done'], ['“I <b>will</b> call you.”', 'He said he <b>would</b> call me.', 'will → would'], ['“I <b>can’t</b> come.”', 'She said she <b>couldn’t</b> come.', 'can → could'], ['“I <b>saw</b> Eva.”', 'He said he <b>saw</b> Eva. / He said he <b>had seen</b> Eva.', 'past simple: stays, or had + participle'], ['“<b>Do you like</b> tea?”', 'He asked me <b>if I liked</b> tea.', 'yes / no question: if or whether'], ['“Where <b>do you live</b>?”', 'She asked me where <b>I lived</b>.', 'normal word order, no do / does'], ['“<b>Don’t go</b>!”', 'She told me <b>not to go</b>.', 'told + person + (not) to']])}
<p><b>How to do it, step by step.</b> Eva says: “I will call my boss tomorrow.”</p>
<p>1) Start with <b>She said</b> or <b>She told me</b>. You can add <b>that</b>, or leave it out.<br>2) Change the person: <b>I</b> → <b>she</b>, <b>my</b> → <b>her</b>.<br>3) Move the verb one step back: <b>will</b> → <b>would</b>.<br>4) Change the time or place if it no longer fits: <b>tomorrow</b> → <b>the next day</b>.</p>
<p>Result: She said she <b>would</b> call <b>her</b> boss <b>the next day</b>.</p>
<p><b>Time and place words:</b> today → that day, yesterday → the day before, tomorrow → the next day, a week ago → a week before, now → then, here → there, this → that. Change them only when they no longer fit. If it is still the same day, today stays today.</p>
<p><b>These do not change:</b> would, could, should, might and the past perfect. “You <b>should</b> rest.” → She said I <b>should</b> rest. But <b>must</b> usually becomes <b>had to</b>: “I <b>must</b> go.” → He said he <b>had to</b> go.</p>
<p><b>Say or tell?</b> If you say who somebody talked to, use tell: She <b>told me</b> that she was ill. Otherwise use say: She <b>said</b> that she was ill (not “said me”).</p>
${czs('Postup: 1) začni She said nebo She told me, 2) změň osobu (I → she, my → her), 3) posuň sloveso o krok zpět (will → would), 4) změň čas a místo, pokud už nesedí (tomorrow → the next day). Je-li pořád stejný den, today zůstává. Would, could, should, might a předminulý čas se nemění, must se obvykle změní na had to. Say × tell: když řekneš komu, použij tell (told me), jinak say. V nepřímé otázce je slovosled jako ve větě oznamovací: She asked where I lived (ne „where did I live“).')}`,
  'Relative clauses': `<h2>Chart: who, which, that, whose, where</h2>${czs('Tabulka: who, which, that, whose, where')}
${tbl(['Word', 'We use it for', 'Example'], [['<b>who</b> / that', 'people', 'The nurse <b>who</b> helped me was very kind.'], ['<b>which</b> / that', 'things', 'I need a phone <b>that</b> takes good photos.'], ['<b>whose</b>', 'belonging to (his, her, their)', 'I have a colleague <b>whose</b> parents live in Canada.'], ['<b>where</b>', 'places', 'This is the café <b>where</b> we met.']])}
<p><b>Can I leave out who, which or that?</b> Look at what comes next. If there is a new subject (I, we, Eva, my boss), you can: the film <b>(that) we</b> saw. If the verb comes straight away, you can’t: the film <b>that won</b> the prize.</p>
<p><b>Don’t add another pronoun:</b> the film that we saw (not “the film that we saw it”).</p>
<p><b>With commas, we don’t use that.</b> Sometimes the clause only adds extra information, and we already know who or what we mean. Then we use commas. We say who or which, never that, and we can’t leave the word out: My grandma, <b>who</b> is ninety, still drives. Our car, <b>which</b> is very old, never breaks down.</p>
${czs('Který / která → who (osoby), which (věci), that (obojí). Jehož / jejíž → whose. Kde → where. Podívej se, co následuje: když přijde nový podmět (I, we, Eva), můžeš who, which nebo that vynechat (the film we saw). Když přijde hned sloveso, nemůžeš (the film that won). Další zájmeno nepřidáváme (ne „the film that we saw it“). Když věta jen doplňuje informaci navíc, oddělíme ji čárkami. Tam nesmí být that a slovo nejde vynechat: My grandma, who is ninety, still drives. Pozor, v češtině píšeme čárku vždy, v angličtině jen tady.')}`,
  'Comparatives and superlatives': `<h2>Chart: how to form them</h2>${czs('Tabulka: jak se tvoří')}
${tbl(['Type of word', 'Comparative', 'Superlative'], [['short (one syllable)', 'cheap → cheap<b>er</b>', 'the cheap<b>est</b>'], ['short, one vowel + one consonant', 'big → big<b>ger</b>', 'the big<b>gest</b>'], ['ending in -y', 'easy → eas<b>ier</b>', 'the eas<b>iest</b>'], ['other words with two or more syllables', '<b>more</b> careful, <b>more</b> expensive', 'the <b>most</b> careful, the <b>most</b> expensive'], ['clever, quiet, simple, narrow', 'both: quiet<b>er</b> or <b>more</b> quiet', 'the quiet<b>est</b> or the <b>most</b> quiet'], ['irregular', 'good → <b>better</b>, bad → <b>worse</b>, far → <b>further</b> / farther', 'the <b>best</b>, the <b>worst</b>, the <b>furthest</b> / farthest']])}
<p><b>Than and the:</b> after a comparative we use <b>than</b> (My phone is newer <b>than</b> yours). A superlative normally takes <b>the</b> (It is <b>the</b> cheapest). With places and groups we say <b>in</b> (the oldest pub <b>in</b> Prague). With time or with more people and things we say <b>of</b> (the best part <b>of</b> the week, the tallest <b>of</b> the three). We never double w: slow → slower.</p>
${czs('Krátká přídavná jména a dvouslabičná na -y: -er / -est. Ostatní delší: more / most. Clever, quiet, simple a narrow umí obojí. Po komparativu následuje than (ne „as“), před superlativem the. „Nejstarší hospoda v Praze“ = the oldest pub in Prague (ne „of Prague“).')}
<p><b>The same or not the same:</b> as … as: Tea is <b>as</b> popular <b>as</b> coffee here. Brno is <b>not as</b> big <b>as</b> Prague. (= Prague is bigger.)</p>
<p><b>How much bigger?</b> Use much, a lot, a bit: <b>much</b> bigger, <b>a bit</b> cheaper (not “very bigger”).</p>`,
});
Object.assign(TOPIC_FAQ, {
  'Conditionals': { q: [
    ['First or second conditional?', 'First: something that can really happen (If I find your keys, I’ll call you). Second: something that is not true now (If I had a car, I’d drive you, but I don’t have one). Czech: první = může se to stát, druhý = teď to tak není.'],
    ['Do I need the third conditional?', 'For everyday speaking, not really. Learn zero, first and second well, and leave third and mixed for later or for an exam. Czech: na běžné mluvení stačí nultý, první a druhý typ.'],
    ['If or when?', 'Use if for things that may or may not happen, and when for things you expect to happen: If Petr calls, tell him I’m busy (maybe he will call). When Petr calls, tell him I’m busy (he is going to call).'],
    ['Can I use will after if?', 'Normally no. After if, when, before, until and as soon as we use a present tense, even for the future: If it rains, we will stay home. There is one exception: in polite requests, will after if means “be so kind”: If you will wait here, I’ll call the doctor.'],
  ], mistakes: ['If it will rain, we stay home. → If it rains, we will stay home.', 'If I would have known, I would have called. → If I had known, I would have called.', 'If I would have a car, I would drive you. → If I had a car, I would drive you.'], links: [['Future forms', 'future forms'], ['Past perfect', 'past perfect']] },
  'Passive voice': { q: [
    ['When do we use the passive?', 'When we do not know who did the action, when it is not important, or when it is obvious: My phone was stolen on the tram. Czech: když je důležité, co se stalo, ne kdo to udělal.'],
    ['How do I make a question or a negative?', 'Use the verb be as in any question: Was the letter sent? The letter wasn’t sent. Where was this photo taken?'],
    ['What is “He is said to be rich”?', 'A common newspaper form: People say (that) he is rich = He is said to be rich. It is also used with believed, known, expected and reported.'],
  ], mistakes: ['My phone stolen yesterday. → My phone was stolen yesterday.', 'The letters sent yesterday. → The letters were sent yesterday.', 'Something was happened. → Something happened. (happen, arrive and die have no passive)'], links: [['Past simple', 'past simple'], ['Present perfect', 'present perfect']] },
  'Modal verbs': { q: [
    ['Must or have to?', 'Both are similar. Must is often the speaker’s own feeling (I must call her) and is common in written rules (Tickets must be shown at the door). Have to is for rules and facts from outside (We have to wear a uniform). If you are not sure, have to is the safer choice. For an obligation in the past use had to.'],
    ['Mustn’t or don’t have to?', 'They are completely different. You mustn’t tell anyone = do not tell. You don’t have to tell anyone = it is not necessary. Czech: mustn’t = nesmíš, don’t have to = nemusíš.'],
    ['Should or must?', 'Should is advice, a good idea: You should see a doctor. Must and have to are stronger: it is necessary.'],
  ], mistakes: ['She cans swim. → She can swim.', 'You must to go. → You must go.', 'Do you can help me? → Can you help me?', 'You don’t must tell him. → You mustn’t tell him. / You don’t have to tell him.', 'You will can swim. → You will be able to swim.', 'It could be worse yesterday. → It could have been worse yesterday.'], links: [['Conditionals', 'conditionals'], ['Passive voice', 'passive voice']] },
  'Articles': { q: [
    ['When do I use the?', 'When the speaker and the listener both know which one: Where are the keys? Also for something mentioned before (I bought a book. The book is about Prague), when there is only one (the sun) and with superlatives (the best).'],
    ['When do I use no article?', 'With plural and uncountable nouns in general: Cats sleep a lot. Coffee is expensive. We say most people, not “the most people”.'],
    ['Why do we say “in hospital” but “in the hospital”?', 'No article means the usual purpose of the place: He is in hospital = he is a patient there. With the, we mean the building: I parked at the hospital. It works the same with school and prison. This is British English: Americans say in the hospital for a patient too.'],
  ], mistakes: ['I like the music. (in general) → I like music.', 'She is teacher. → She is a teacher.', 'The most people like pizza. → Most people like pizza.', 'I have a dog. Dog is brown. → The dog is brown.'], links: [['Prepositions', 'prepositions'], ['Comparatives and superlatives', 'comparatives']] },
  'Prepositions': { q: [
    ['At, on or in with time?', 'At for clock times (at six), on for days and dates (on Monday, on 5 May), in for longer periods (in May, in 2019, in winter).'],
    ['In the morning or on Friday morning?', 'In the morning, in the evening, but on Friday morning, on Monday evening. At night, but in the night for one particular night.'],
    ['Does it differ in American English?', 'Yes, a little: at the weekend (British) = on the weekend (American).'],
  ], mistakes: ['We’re leaving on next Monday. → We’re leaving next Monday.', 'We met in Monday. → We met on Monday.', 'I’m interested on art. → I’m interested in art.', 'It depends of the price. → It depends on the price.', 'We arrived to Prague. → We arrived in Prague.', 'On the end we stayed at home. → In the end we stayed at home.'], links: [['Articles', 'articles'], ['Phrasal verbs', 'phrasal verbs']] },
  'Reported speech': { q: [
    ['Does the tense always change?', 'Usually it moves one step back (am → was, will → would). If it is still true, you can keep the present: Tom told me he works nights. If it has changed or is over, use the past. When you are not sure, use the past. And when the first verb is in the present (She says …), the tense stays: She says she is tired.'],
    ['What happens to the past simple?', 'It can stay, or it can change to the past perfect. “I lost my phone.” → He said he lost his phone. / He said he had lost his phone. Both are correct.'],
    ['How do I report a question?', 'Use normal word order, no do / does, no question mark: “Where do you live?” → She asked where I lived. If there is no question word, use if or whether: “Are you hungry?” → He asked if I was hungry.'],
    ['How do I report a command or a request?', 'Command: told + person + to. “Open the window.” → She told me to open the window. “Don’t be late.” → He told us not to be late. Request: asked + person + to. “Can you wait, please?” → He asked me to wait.'],
  ], mistakes: ['He said me that he was tired. → He told me that he was tired.', 'She asked me where did I live. → She asked me where I lived.', 'He told that he was ill. → He said that he was ill.', 'She told me to not worry. → She told me not to worry.'], links: [['Past simple', 'past simple'], ['Past perfect', 'past perfect']] },
  'Relative clauses': { q: [
    ['Who, which or that?', 'Who for people, which for things, that for both. We do not use which for people, and we do not use that in a clause with commas: My grandma, who is ninety, still drives (not “that is ninety”).'],
    ['When can I leave it out?', 'When it is the object, so a new subject comes after it: the film (that) we saw, the man (who) I met. Not when it is the subject: the man who called. And never in a clause with commas.'],
    ['Whose or who’s?', 'They sound the same. Whose shows belonging: a friend whose dog can open doors. Who’s means who is or who has.'],
  ], mistakes: ['The man which called is my boss. → The man who called is my boss.', 'The film that we saw it was great. → The film that we saw was great.', 'Everything what he said was true. → Everything that he said was true.', 'My grandma, that is ninety, still drives. → My grandma, who is ninety, still drives.'], links: [['Conditionals', 'conditionals'], ['Passive voice', 'passive voice']] },
  'Comparatives and superlatives': { q: [
    ['More or -er?', 'Short words (one syllable) and many two-syllable words ending in -y take -er: cheaper, easier. Longer words take more: more expensive. Never both: not “more cheaper”.'],
    ['In or of after a superlative?', 'In with places and groups (the best café in town, the youngest in the class). Of with time (the coldest month of the year) and with more people or things (the tallest of the three).'],
    ['What tense follows a superlative?', 'Often the present perfect: This is the best soup I have ever had.'],
  ], mistakes: ['She is more tall than me. → She is taller than me.', 'He is more better. → He is better.', 'The most tallest boy. → The tallest boy.', 'The biggest city of the world. → The biggest city in the world.'], links: [['Articles', 'articles'], ['Present perfect', 'present perfect']] },
});

const stp = (h, body) => `<h3 lang="cs">${h}</h3>${body.map((x) => `<p lang="cs">${esc(x)}</p>`).join('')}`;
const TOPIC_STEPS = {
  'Present simple': [
    ['Jak se tvo\u0159\u00ed oznamovac\u00ed v\u011bta', ['Pro v\u011bt\u0161inu sloves existuje jen jeden tvar: ten, kter\u00fd najde\u0161 ve slovn\u00edku (bez to). I work, you work, we work, they work.', 'Jen u he, she, it se p\u0159id\u00e1v\u00e1 -s: she works. Po s, sh, ch, x, o se p\u0159id\u00e1 -es (watches, goes). Souhl\u00e1ska + y se m\u011bn\u00ed na -ies (study \u2192 studies). Nepravideln\u00e9 je have \u2192 has.']],
    ['Ot\u00e1zka: pot\u0159ebujeme pomocn\u00e9 sloveso do / does', ['U slovesa be ot\u00e1zku tvo\u0159\u00edme p\u0159ehozen\u00edm (Are you a student?). U ostatn\u00edch sloves to nejde. P\u0159id\u00e1me do (I, you, we, they) nebo does (he, she, it) a v\u00fdznamov\u00e9 sloveso z\u016fstane v z\u00e1kladn\u00edm tvaru: Do you live in Brno? Does she live in Brno?', 'Pozor: -s je u does, tak\u017ee u v\u00fdznamov\u00e9ho slovesa u\u017e nen\u00ed. \u0160patn\u011b: Does she lives?']],
    ['Z\u00e1por: don\u2019t / doesn\u2019t', ['Stejn\u00fd princip. I don\u2019t like coffee. She doesn\u2019t like coffee. Za doesn\u2019t je op\u011bt z\u00e1kladn\u00ed tvar slovesa.']],
    ['Kr\u00e1tk\u00e1 odpov\u011b\u010f', ['Opakujeme jen pomocn\u00e9 sloveso: Do you work here? Yes, I do. / No, I don\u2019t. Does he work here? Yes, he does. / No, he doesn\u2019t.']],
    ['Kdy ho použijeme', ['Opakované činnosti a zvyky (I get up at six). Trvalé situace (She lives in Prague). Všeobecné pravdy (The sun rises in the east). Plány podle jízdního řádu (The train leaves at 8:15).', 'Typická slova: always, usually, often, sometimes, never, every day.']],
    ['Pozor na slovesa stavu', ['Slovesa jako know, like, love, want, need, understand se skoro nepou\u017e\u00edvaj\u00ed v pr\u016fb\u011bhov\u00e9m \u010dase. \u0158ekneme I know, ne I am knowing.']],
  ],
  'Present continuous': [
    ['Kdy ho pou\u017eijeme', ['Pr\u00e1v\u011b te\u010f, v okam\u017eiku mluven\u00ed: I\u2019m cooking. Kolem sou\u010dasnosti: \u010dinnost trv\u00e1, i kdy\u017e ji zrovna ned\u011bl\u00e1\u0161: I\u2019m reading a good book this week. Zm\u011bny, kter\u00e9 prob\u00edhaj\u00ed: It\u2019s getting colder. A domluven\u00e9 pl\u00e1ny na budoucnost: We\u2019re meeting at six.']],
    ['Jak se to li\u0161\u00ed od present simple', ['Present simple \u0159\u00edk\u00e1, co d\u011bl\u00e1\u0161 obvykle (I drink tea). Present continuous \u0159\u00edk\u00e1, co d\u011bl\u00e1\u0161 te\u010f nebo tento t\u00fdden (I\u2019m drinking coffee today). Ot\u00e1zka: Are you working? Z\u00e1por: She isn\u2019t working.']],
  ],
  'Present perfect': [
    ['Kdy ho použijeme', ['Zkušenost bez určeného času: I have been to Italy. Výsledek, který je vidět teď: I’ve lost my keys. Děj nebo stav, který začal v minulosti a trvá až do teď, s for a since: I’ve lived here for ten years.']],
    ['Nepoužívej ho s časovým údajem v minulosti', ['Když řekneš yesterday, last week nebo in 2019, použij past simple: I saw him yesterday. Ne: I have seen him yesterday.', 'S today nebo this week předpřítomný čas použít můžeš, pokud ještě neskončily: I’ve had three coffees today.']],
  ],
  'Past simple': [
    ['Jak se tvoří', ['Pravidelná slovesa mají -ed (worked), nepravidelná mají vlastní tvar (went, saw, had). Tvar je stejný pro všechny osoby. Výjimka je be: I / he / she / it was, you / we / they were.', 'Otázka a zápor: did / didn’t + základní tvar. Did you go? I didn’t go. Po did už nikdy nedáváme -ed ani minulý tvar.', 'U slovesa be did nepoužíváme, otázku tvoříme přehozením: Were you at home? Zápor je wasn’t / weren’t: I wasn’t at home.']],
    ['Kdy ho použijeme', ['Děj, stav nebo zvyk, který skončil. Buď říkáme, kdy to bylo (yesterday, last year, two days ago, in 2019), nebo to oba víme: How was the film? I loved it.']],
  ],
  'Past perfect': [
    ['Kdy ho použijeme', ['Když vyprávíme o minulosti a chceme říct, co se stalo ještě dřív. Nejdřív odjel vlak, pak jsme přišli: When we arrived, the train had left.', 'Čeština na to zvláštní čas nemá, pomáhá si slovem „už“ nebo „předtím“. Angličtina řekne had + příčestí.', 'Když vyprávíš věci popořadě, stačí past simple: I got up, had breakfast and left.']],
    ['Jak se tvoří', ['Had je stejné pro všechny osoby, zkráceně ’d: I’d seen it, she’d seen it. Zápor: hadn’t. Otázka přehozením: Had you seen it before?', 'Po had je vždy příčestí (třetí tvar): had gone, ne had went.']],
  ],
};
Object.assign(TOPIC_STEPS, {
  'Conditionals': [
    ['Co je podmínková věta', ['Má dvě části: podmínku (if + ...) a následek (hlavní věta). If it rains, we will stay home. Pořadí můžeme otočit: We will stay home if it rains. Čárku dáváme jen tehdy, když věta začíná podmínkou (if).']],
    ['Který typ vybrat', ['Obecná pravda: if + přítomný, přítomný (If you heat ice, it melts).', 'Reálná možnost v budoucnu: if + přítomný, will (If it rains, we will stay home).', 'Teď to tak není: if + minulý, would (If I had more time, I would learn Italian). Víc času teď nemám.', 'Nereálná minulost: if + předminulý, would have + příčestí (If I had known, I would have called).']],
    ['Největší pasti', ['Do části s if normálně nedáváme will ani would. Po if a when mluvíme o budoucnosti přítomným časem.', 'If I were you … je běžné pro radu (v mluvené řeči i If I was you).']],
  ],
  'Passive voice': [
    ['Kdy trpný rod použijeme', ['Když nevíme, kdo to udělal, nebo to není důležité: My bike was stolen. Hlavní je, co se stalo s předmětem, ne kdo jednal.']],
    ['Jak se tvoří', ['1) Předmět činné věty se stane podmětem. 2) Dáme sloveso be ve správném čase. 3) Přidáme příčestí minulé (baked, built, stolen).', 'Činně: They sold the flat in May. Trpně: The flat was sold in May. Chceš-li uvést, kdo to udělal, použij by: The cake was made by my sister.']],
    ['Čas se pozná jen podle be', ['Příčestí zůstává stejné, mění se jen be: is baked, was baked, has been baked, will be baked, is being baked.']],
  ],
  'Modal verbs': [
    ['Společná pravidla', ['Za can, could, should, must, might, would následuje základní tvar slovesa, bez to a bez -s: She can swim.', 'Otázku tvoříme přehozením (Can she swim?), zápor přidáním not (She can’t swim). Pomocné do není potřeba.']],
    ['Dvě slovesa, která si Češi pletou', ['mustn’t = nesmíš (zákaz). don’t have to = nemusíš (není to nutné). Jsou to úplně jiné významy.', 'must = musím (můj názor, psaná pravidla), have to = musím (daná povinnost, fakt). Povinnost v minulosti je had to.']],
    ['Odhady a minulost', ['Odhad, o kterém jsi si jistý: must be (He must be tired). Nemožné: can’t be. Možné: might be.', 'Minulost: must have done, can’t have done, might have done. Výčitka: should have done (měl jsi, ale neudělal jsi to).']],
  ],
  'Articles': [
    ['Proč je člen těžký', ['Čeština členy nemá, proto se je musíme naučit jako pravidlo: ptáme se, jestli posluchač ví, o které věci mluvíme.']],
    ['Tři otázky na každé podstatné jméno', ['1) Je to počitatelné podstatné jméno v jednotném čísle? Pak obvykle nestojí samo: potřebuje a / an, the, nebo slovo jako my, this, every.', '2) Ví posluchač, o které konkrétní věci mluvím? Ano = the (Can you close the door?). The dáváme i k věcem, které jsou jen jedny (the sun), a k superlativům (the best). Ne, jeden z mnoha = a / an (I need a pen).', '3) Mluvím obecně o množném čísle nebo o látce? Pak žádný člen (I like music. Dogs are friendly).']],
    ['a nebo an', ['Rozhoduje výslovnost, ne písmeno: a book, an apple, an hour, a university.']],
  ],
  'Prepositions': [
    ['Čas: tři předložky', ['at = přesný čas (at six), on = den a datum (on Monday), in = delší období (in May, in 2019, in winter).', 'Před next, last, this, every se předložka nedává: next Friday.']],
    ['Místo: tři předložky', ['at = bod (at the bus stop), in = prostor (in the kitchen, in Brno), on = povrch (on the shelf, on the floor).']],
    ['Nepřekládej slovo od slova', ['České „na“ může být on, at i in. Předložky se učíme jako dvojice a celé fráze: interested in, good at, depend on.']],
  ],
  'Reported speech': [
    ['K čemu slouží', ['Říkáme, co řekl někdo jiný: She said that she was ill. That můžeme vynechat: She said she was ill.', 'V češtině necháme čas tak, jak ho člověk řekl: „Řekla, že je nemocná.“ V angličtině se po said a told obvykle posune do minulosti: She said she was ill. To je největší rozdíl.']],
    ['Posun o krok zpět', ['am / is → was, are → were, do / does → did, have / has → had, will → would, can → could. Must (musím) se obvykle změní na had to. Minulý čas může zůstat, nebo přejde do předminulého.', 'Když to pořád platí, můžeme nechat i přítomný čas (Tom told me he works nights).']],
    ['Osoba, čas a místo', ['Mění se i osoba: „I like my job“ → He said he liked his job.', 'Časové výrazy měníme, jen když už nesedí: today → that day, yesterday → the day before, tomorrow → the next day, here → there.']],
    ['Otázky a rozkazy', ['Otázka má slovosled oznamovací věty, bez do / does a bez otazníku: She asked where I lived. Když chybí tázací slovo, přidáme if nebo whether (jestli): He asked if I was hungry. Rozkaz: told me to … / told me not to … Prosba: asked me to …']],
    ['Say × tell', ['Když řekneš komu, použij told: She told me … Bez komu: She said …']],
  ],
  'Relative clauses': [
    ['K čemu slouží', ['Říkají, který člověk nebo která věc to je: The nurse who helped me was very kind. Česky: „ta sestra, která mi pomohla“.']],
    ['Které slovo vybrat', ['who = o lidech, which = o věcech, that = o obojím, whose = čí / jehož, where = kde.']],
    ['Kdy slovo vynechat', ['Když po who / which / that přijde nový podmět (I, we, Eva), je to předmět a můžeme ho vynechat: the film we saw. Když přijde hned sloveso, je to podmět a vynechat nejde: the film that won the prize.', 'Nepřidávej další zájmeno: the film that we saw (ne … saw it).']],
    ['Čárky: informace navíc', ['V češtině píšeme čárku před „který“ vždy. V angličtině jen tehdy, když věta přidává informaci navíc a už víme, o kom je řeč: My grandma, who is ninety, still drives.', 'V takové větě nejde použít that a slovo nejde vynechat.']],
  ],
  'Comparatives and superlatives': [
    ['Dva způsoby tvoření', ['Krátká slova: -er a -est (cheap, cheaper, the cheapest). Dlouhá slova: more a most (expensive, more expensive, the most expensive).', 'Slova na -y: -ier, -iest (easy, easier, the easiest).']],
    ['Nepravidelná', ['good, better, the best. bad, worse, the worst. far, further, the furthest.']],
    ['Než, nejvíc a předložky', ['Po komparativu následuje than (taller than me). Před superlativem the (the tallest). Nejstarší hospoda v Praze: in Prague, ale nejhezčí den roku: of the year.']],
  ],
});
/* Ondřej's own way of explaining a topic, in his words (from his blog or from talking to him). Shown first on the topic page, next to the checked rules. */
const ownLine = (order) => { const base = '<path d="M16 88H324" stroke="#0E1A33" stroke-width="3"/><circle cx="308" cy="88" r="6"/><text x="292" y="111" font-size="14" font-weight="700">now</text>';
  const row = { arrow: `<text x="16" y="28" font-size="16" font-weight="700">I have been to Italy.</text><path d="M302 78C230 42 120 42 52 74M66 58L52 74L72 79" fill="none" stroke="#C98F12" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>${base}<text x="52" y="111" font-size="14">sometime in here</text>`,
    point: `<text x="16" y="28" font-size="16" font-weight="700">I was in Italy a year and a half ago.</text>${base}<circle cx="150" cy="88" r="9" fill="#F5C842" stroke="#0E1A33" stroke-width="3"/><text x="150" y="115" text-anchor="middle" font-size="14" font-weight="700">1.5 years ago</text>` };
  return `<svg viewBox="0 0 340 254" role="img" aria-label="Two timelines. I have been to Italy: an arrow from now back into the past, no exact time. I was in Italy a year and a half ago: one point on the line." style="display:block;width:100%;max-width:520px;height:auto;margin:14px 0;background:#FBF5E6;border:1.5px solid #D9B968;border-radius:14px" font-family="DM Sans,Inter,Arial,sans-serif" fill="#0E1A33">${row[order[0]]}<path d="M16 128H324" stroke="#D9B968"/><g transform="translate(0 126)">${row[order[1]]}</g></svg>`; };
const TOPIC_OWN = {
  'Present continuous': `<h2>How I explain it in class</h2>${czs('Jak to vysvětluju v hodině')}
<p>We use the present continuous for things that are happening <b>now</b>. The best way to understand it is to look at something that is happening.</p>
${czs('Present continuous používáme pro věci, které se dějí teď. Nejlíp to pochopíš, když se díváš na něco, co se právě děje.')}
<p>So let’s take a <b>live camera</b>. You look at it and say what is happening <b>right now</b>. Try it: open the <a href="https://www.abbeyroad.com/crossing" rel="noopener" target="_blank">live camera at the Abbey Road crossing</a> in London. What are the people doing? They<b>’re crossing</b> the road. Somebody <b>is taking</b> a photo.</p>
${czs('Vezměme si živou kameru. Díváš se na ni a říkáš, co se právě teď děje. Zkus to: otevři živou kameru u přechodu na Abbey Road v Londýně. Co ti lidé dělají? Přecházejí silnici. Někdo fotí.')}
<p>A photo works the same way. Say what you see:</p>
${czs('S fotkou je to stejné. Řekni, co vidíš:')}
${photoGrid([
  ['citystreet', 'People on a zebra crossing in a city', 'People <b>are crossing</b> the street.', 'Lidé přecházejí ulici.'],
  ['dancing', 'Dancers in a street with a crowd around them', 'They<b>’re dancing</b>. A lot of people <b>are watching</b>.', 'Tancují. Spousta lidí se dívá.'],
  ['cooking', 'A hand holding a frying pan with food', 'Somebody <b>is cooking</b>.', 'Někdo vaří.'],
  ['dishes', 'Hands in green gloves washing a pot in the sink', 'Somebody <b>is washing</b> a pot.', 'Někdo myje hrnec.'],
])}
<p><b>Key words: now, right now, at the moment.</b> When you see them, they point you to the present continuous. I can’t talk, I<b>’m driving</b> at the moment. It can also be a longer “now”: I<b>’m reading</b> a good book this week. Practise: ${exl('pc-now-gap', 'what is happening now?')}</p>
${czs('Klíčová slova: now, right now, at the moment. Když je uvidíš, napoví ti present continuous. „Teď“ může být i delší: I’m reading a good book this week = tenhle týden čtu dobrou knížku, i když ji zrovna nedržím v ruce.')}
<p>And one more thing: you can use it for the <b>future</b> too, when it is already arranged. I<b>’m meeting</b> Jana at six.</p>
${czs('A ještě jedna věc: můžeš ho použít i pro budoucnost, když už je to domluvené. V šest se scházím s Janou.')}`,
  'Conditionals': `<h2>How I explain it in class</h2>${czs('Jak to vysvětluju v hodině')}
<p><b>What do you need?</b> When you speak normally, zero, first and second are enough for almost every conversation. The third and the <a href="topic-mixed-conditionals.html">mixed conditional</a> can wait, unless you are getting ready for an exam.</p>
${czs('Co potřebuješ? Když normálně mluvíš, nultý, první a druhý typ ti stačí skoro na každý rozhovor. Třetí a smíšený typ počkají, pokud se nechystáš na zkoušku.')}
<p>First or second? I always show the same two pairs:</p>
${czs('První, nebo druhý? Ukazuju pořád stejné dvě dvojice:')}
${tbl(['First', 'Second'], [
  ['If it <b>rains</b>, I <b>will take</b> an umbrella.' + cc('Jestli bude pršet, vezmu si deštník.'), 'If it <b>rained</b>, I <b>would take</b> an umbrella.' + cc('Kdyby pršelo, vzal bych si deštník.')],
  ['I <b>will go</b> there if I<b>’m invited</b>.' + cc('Půjdu tam, jestli mě pozvou.'), 'I <b>would go</b> there if I <b>were invited</b>.' + cc('Šel bych tam, kdybych byl pozvaný.')],
]).replace('<tbody>', '<tbody class="plainrow">')}
<p>Then I ask: “<b>When</b> does it rain? <b>When</b> is the party?”</p>
${czs('Pak se zeptám: „Kdy prší? Kdy je ta párty?“')}
<p><b>First:</b> the party is next week. Maybe they will invite me, and then I will go. After if you see the present, but it means the <b>future</b>.</p>
${czs('První typ: párty je příští týden. Třeba mě pozvou, a pak půjdu. Po if vidíš přítomný čas, ale znamená budoucnost.')}
<p><b>Second:</b> the party is <b>now</b>. I’m not invited, so I’m at home. It is the opposite of what is true now.</p>
${czs('Druhý typ: párty je teď. Pozvaný nejsem, takže sedím doma. Je to opak toho, co teď platí.')}
${pic('if-two')}
<p><b>This is the confusing part.</b> After a test, some students came to me and asked: “Why is there a <b>past</b>? We are talking about the second conditional.” Yes, but here the past means the <b>present</b>. It shows that it is <b>not real</b>. The form is important, but you also have to know this.</p>
${czs('Tohle je ta matoucí část. Po testu za mnou přišli studenti a ptali se: „Proč je tam minulý čas? Vždyť probíráme druhý typ podmínkových vět.“ Ano, ale tady minulý čas znamená přítomnost. Ukazuje, že to není skutečné. Tvar je důležitý, ale tohle musíš vědět taky.')}
<p><b>A quick check:</b> does your sentence say the opposite of what is true now? “If I <b>had</b> more work, I <b>would stay</b> longer” makes sense when I <b>don’t</b> have much work now. If I have a lot of work already, it doesn’t make sense.</p>
${czs('Rychlá kontrola: říká tvoje věta opak toho, co teď platí? „If I had more work, I would stay longer“ (Kdybych měl víc práce, zůstal bych déle) dává smysl, když teď moc práce nemám. Když už jí mám hodně, smysl to nedává.')}
<p><b>Wishes work the same way.</b> “I wish I <b>had</b> more time” means that I want more time <b>now</b>. English often uses the past for things that are not real. So don’t say “I wish I have more time”. More in <a href="topic-wishes.html"><b>Wishes</b></a>.</p>
${czs('S přáním je to stejné. „I wish I had more time“ znamená, že chci víc času teď. Angličtina často používá minulý čas pro věci, které nejsou skutečné. Proto neříkej „I wish I have more time“. Víc v článku Wishes.')}`,
  'Present simple': `<h2>How I explain it in class</h2>${czs('Jak to vysvětluju v hodině')}
<p>Start with this: you can use the present simple for almost everything about your life. I <b>live</b> there. I <b>do</b> this. I <b>like</b> this. I <b>hate</b> this. Students who already know some English often tell me “I am liking this movie”. No. I <b>like</b> this movie.</p>
${czs('Začni tímhle: present simple můžeš použít skoro na všechno ze svého života. Bydlím tam. Dělám tohle. Tohle mám rád. Tohle nesnáším. Studenti, kteří už trochu anglicky umí, mi často řeknou „I am liking this movie“. Ne. I like this movie.')}
<p>Then I ask: “Do you <b>celebrate</b> Christmas?” Everybody says yes. “And are you celebrating it <b>now</b>? You said it in the present.” And suddenly nobody is sure.</p>
${czs('Pak se zeptám: „Do you celebrate Christmas?“ Všichni řeknou ano. „A slavíš je teď? Řekl jsi to přece v přítomném čase.“ A najednou si nikdo není jistý.')}
<p>But you said it correctly. You don’t celebrate it now. You celebrated it <b>last year</b>, and you will probably celebrate it <b>next year</b>. It repeats, and that is why you need the present simple.</p>
${czs('Řekl jsi to ale správně. Teď Vánoce neslavíš. Slavil jsi je loni a asi je budeš slavit i příští rok. Opakuje se to, a proto potřebuješ present simple.')}
<p>The gap can be a whole year, like Christmas. Or it can be one day: I <b>wake up</b> at 5 a.m. <a href="topic-how-often.html"><b>How often?</b></a> shows you the words for it.</p>
${czs('Mezera může být celý rok jako u Vánoc. Nebo jen den: vstávám v pět ráno. Slova, která k tomu potřebuješ, najdeš v článku How often?')}
${pic('repeat-now')}
<p>When you know why the sentence is right, you can use it in other sentences too.</p>
${czs('Když víš, proč je ta věta správně, použiješ to i v dalších větách.')}
<p><b>One thing it is not for:</b> what you are doing at this moment. I<b>’m reading</b> this page now. That is the <a href="topic-present-continuous.html"><b>present continuous</b></a>.</p>
${czs('Na jednu věc není: na to, co děláš právě v tuhle chvíli. I’m reading this page now. To je present continuous.')}`,
  'Past simple': `<h2>How I explain it in class</h2>${czs('Jak to vysvětluju v hodině')}
<p>Think of a line that ends <b>now</b>. When you say “I was in Italy a year and a half ago”, you tell me where to look on the line, so I can draw a <b>point</b>. You say when, so you need the past simple.</p>
${czs('Představ si čáru, na jejím konci je teď. Když řekneš „I was in Italy a year and a half ago“, říkáš mi, kam se na čáře podívat, a já můžu nakreslit bod. Říkáš kdy, a proto potřebuješ past simple.')}
${ownLine(['point', 'arrow'])}
<p>“I have been to Italy” is different. It is an <b>arrow</b> back from now, and you are not telling me when. That is the present perfect.</p>
${czs('„I have been to Italy“ je něco jiného. Je to šipka od teď zpátky a neříkáš mi kdy. To je present perfect.')}
<p><b>So ask yourself: am I saying when?</b> You don’t always have to say it out loud. “How was the film?” “I loved it.” We both know when, so the past simple is right.</p>
${czs('Zeptej se sám sebe: říkám kdy? Nemusíš to vždycky říct nahlas. „How was the film?“ „I loved it.“ Oba víme kdy, takže past simple je správně.')}
<h3>Why not “I didn’t went”?</h3>${czs('Proč ne „I didn’t went“?')}
<p>Because the past is already there. It is in <b>didn’t</b>, which is basically do, but in the past. English speakers are quite smart, so it’s enough to tell them once that this is a sentence in the past: I <b>didn’t go</b>.</p>
${czs('Protože minulost už tam je. Je v didn’t, což je v podstatě do, ale v minulosti. Angličtí mluvčí jsou docela chytří, takže stačí říct jim jednou, že je to věta v minulosti: I didn’t go.')}
<p><a href="../blog/present-perfect-vs-past-simple.html">Read my full explanation: present perfect or past simple?</a></p>`,
  'Present perfect': `<h2>How I explain it in class</h2>${czs('Jak to vysvětluju v hodině')}
<p>A student tells me: “I lost my key.” I ask: “When?” They say: “I don’t know.” See, you don’t tell me when. That is the present perfect: <b>I’ve lost my key.</b></p>
${czs('Student řekne: „I lost my key.“ Zeptám se: „When?“ A on: „I don’t know.“ Vidíš, neříkáš mi kdy. To je přesně present perfect: I’ve lost my key.')}
${ownLine(['arrow', 'point'])}
<p>“I have been to Italy” is an <b>arrow</b> from now back into the past: it happened somewhere in there. “I was in Italy a year and a half ago” is a <b>point</b>: you tell me where to draw it, so you need the past simple.</p>
${czs('„I have been to Italy“ je šipka od teď zpátky do minulosti: někdy se to stalo. „I was in Italy a year and a half ago“ je bod: říkáš mi, kam ho mám nakreslit, a proto potřebuješ past simple.')}
<p><b>One more case:</b> something started in the past and still goes on. Then you do say how long or since when: I’ve lived here for five years. I’ve lived here since 2020.</p>
${czs('Ještě jeden případ: něco začalo v minulosti a pořád trvá. Tam řekneš, jak dlouho nebo odkdy: I’ve lived here for five years. I’ve lived here since 2020.')}
<p><a href="../blog/present-perfect-vs-past-simple.html">Read my full explanation with more examples</a></p>`,
};
/* Czech version of every question and answer (one entry per question, same order as TOPIC_FAQ) */
const CZ_FAQ = {
  'Present simple': [['Kdy přidáváme -s?', 'Jen u he, she, it: she works, he plays, it rains. U I, you, we, they se sloveso nemění.'], ['Jak tvořím otázku a zápor?', 'Pomocí do / does + základní tvar slovesa, bez -s: Does she work here? She doesn’t work here. Výjimka je sloveso be, to do nemá: Is she at home? I’m not tired.'], ['Present simple, nebo present continuous?', 'Present simple pro zvyky a fakta (I drink coffee every day). Present continuous pro to, co se děje teď (I am drinking coffee now).']],
  'Present continuous': [['Která slovesa nemají -ing?', 'Obvykle slovesa stavu: know, like, want, need, understand, believe. Říkáme I know, ne I am knowing. Některá slovesa mají dva významy: I think it’s a good idea (názor), ale I’m thinking about my holiday (činnost).'], ['Present continuous, nebo present simple?', 'Teď nebo kolem teď: I am working today. Zvyky a fakta: I work in Brno.'], ['Může se vztahovat k budoucnosti?', 'Ano, u domluvených plánů: We are meeting at six.']],
  'Present perfect': [['Present perfect, nebo past simple?', 'S ukončeným časem (yesterday, in 2019, last week), nebo když oba víte, kdy to bylo, použij past simple. Když neříkáš kdy, nebo ten čas ještě neskončil (today, this week), použij present perfect. S just, already a yet má britská angličtina běžně present perfect. Američané často řeknou I just ate.'], ['For, nebo since?', 'For + délka času (for ten years). Since + začátek (since 2015). Nikdy ne „since ten years“.'], ['Been, nebo gone?', 'She has been to Rome = tam byla a vrátila se. She has gone to Rome = je tam teď, nebo je na cestě tam.']],
  'Past simple': [['Jak tvořím otázku a zápor?', 'Pomocí did / didn’t + základní tvar: Did you see it? I didn’t go. Po did není -ed. Výjimka je sloveso be, to did nemá: Were you at home? I wasn’t tired.'], ['Pravidelné, nebo nepravidelné?', 'Pravidelná slovesa mají -ed (worked). Nepravidelná mají vlastní tvar: go → went, see → saw, have → had. Nauč se ta nejběžnější.'], ['Past simple, nebo present perfect?', 'Říkáš, kdy se to stalo (yesterday, in 2019), nebo to oba víte = past simple. Životní zkušenost, u které neříkáš kdy (I have been to Italy) = present perfect.']],
  'Past perfect': [['Past perfect, nebo past simple?', 'Past perfect pro dřívější děj jen tehdy, když záleží na pořadí: When I arrived, the film had started. Když vyprávíš popořadě, stačí past simple: I got up, had breakfast and left.'], ['Potřebuji ho po before a after?', 'Ne vždy. Before a after už pořadí ukazují, takže je správně obojí: After I finished, I left. After I had finished, I left.'], ['Present perfect, nebo past perfect?', 'Present perfect se dívá zpátky od teď: I’m not hungry, I have just eaten. Past perfect se dívá zpátky od okamžiku v minulosti: I wasn’t hungry, I had just eaten.']],
  'Conditionals': [['První, nebo druhý typ?', 'První: něco, co se opravdu může stát (If I find your keys, I’ll call you). Druhý: něco, co teď není pravda (If I had a car, I’d drive you. Auto ale nemám).'], ['Potřebuju třetí typ?', 'Na běžné mluvení moc ne. Nauč se dobře nultý, první a druhý typ. Třetí a smíšený si nech na později nebo ke zkoušce.'], ['If, nebo when?', 'If pro věci, které se mohou nebo nemusí stát. When pro věci, které čekáme: If Petr calls, tell him I’m busy (jestli zavolá). When Petr calls, tell him I’m busy (až zavolá).'], ['Smím použít will po if?', 'Normálně ne. Po if, when, before, until a as soon as používáme přítomný čas, i když mluvíme o budoucnosti: If it rains, we will stay home. Výjimka je zdvořilá prosba, kde will znamená „být tak laskav“: If you will wait here, I’ll call the doctor.']],
  'Passive voice': [['Kdy použijeme trpný rod?', 'Když nevíme, kdo děj udělal, když to není důležité nebo je to jasné: My phone was stolen on the tram. Důležité je, co se stalo, ne kdo to udělal.'], ['Jak tvořím otázku a zápor?', 'Pomocí slovesa be, stejně jako jinde: Was the letter sent? The letter wasn’t sent. Where was this photo taken?'], ['Co znamená „He is said to be rich“?', 'Častý novinový tvar: People say he is rich = He is said to be rich. Používá se i s believed, known, expected a reported.']],
  'Modal verbs': [['Must, nebo have to?', 'Jsou podobné. Must je často vlastní pocit mluvčího (I must call her) a je běžné v psaných pravidlech (Tickets must be shown at the door). Have to je pro pravidla a fakta zvenčí (We have to wear a uniform). Když si nejsi jistý, použij have to. Povinnost v minulosti je had to.'], ['Mustn’t, nebo don’t have to?', 'Jsou úplně jiné. You mustn’t tell anyone = nesmíš to nikomu říct. You don’t have to tell anyone = nemusíš to nikomu říct.'], ['Should, nebo must?', 'Should je rada, dobrý nápad: You should see a doctor. Must a have to jsou silnější: je to nutné.']],
  'Articles': [['Kdy použiji the?', 'Když mluvčí i posluchač vědí, o kterém mluvíme: Where are the keys? Také u něčeho, co jsme už zmínili (I bought a book. The book is about Prague), u věcí, které jsou jen jedny (the sun), a u superlativů (the best).'], ['Kdy nepoužiji žádný člen?', 'U množného čísla a nepočitatelných jmen obecně: Cats sleep a lot. Coffee is expensive. Říkáme most people, ne „the most people“.'], ['Proč „in hospital“, ale „in the hospital“?', 'Bez členu myslíme obvyklý účel místa: He is in hospital = je tam jako pacient. S the myslíme budovu: I parked at the hospital. Stejně fungují school a prison. Platí to pro britskou angličtinu, Američané řeknou in the hospital i o pacientovi.']],
  'Prepositions': [['At, on, nebo in u času?', 'At u hodin (at six), on u dnů a dat (on Monday, on 5 May), in u delších období (in May, in 2019, in winter).'], ['In the morning, nebo on Friday morning?', 'In the morning, in the evening, ale on Friday morning, on Monday evening. At night, ale in the night pro jednu konkrétní noc.'], ['Liší se to v americké angličtině?', 'Trochu: at the weekend (britská) = on the weekend (americká).']],
  'Reported speech': [['Mění se čas vždy?', 'Obvykle se posune o krok zpět (am → was, will → would). Když to pořád platí, můžeš nechat přítomný čas: Tom told me he works nights. Když se to změnilo nebo skončilo, použij minulý čas. Nejsi-li si jistý, použij minulý. A když je první sloveso v přítomném čase (She says …), čas se nemění: She says she is tired.'], ['Co se stane s past simple?', 'Může zůstat, nebo se změní na past perfect. „I lost my phone.“ → He said he lost his phone. / He said he had lost his phone. Obojí je správně.'], ['Jak převedu otázku do nepřímé řeči?', 'Normální slovosled, bez do / does, bez otazníku: „Where do you live?“ → She asked where I lived. Když v otázce není tázací slovo, použij if nebo whether (česky „jestli“): „Are you hungry?“ → He asked if I was hungry.'], ['Jak převedu rozkaz nebo prosbu?', 'Rozkaz: told + osoba + to. „Open the window.“ → She told me to open the window. „Don’t be late.“ → He told us not to be late. Prosba: asked + osoba + to. „Can you wait, please?“ → He asked me to wait.']],
  'Relative clauses': [['Who, which, nebo that?', 'Who pro lidi, which pro věci, that pro obojí. Which se o lidech nepoužívá. That nejde použít ve větě s čárkami: My grandma, who is ninety, still drives (ne „that is ninety“).'], ['Kdy ho mohu vynechat?', 'Když je to předmět, takže po něm přijde nový podmět: the film (that) we saw, the man (who) I met. U podmětu ne: the man who called. A nikdy ve větě s čárkami.'], ['Whose, nebo who’s?', 'Znějí stejně. Whose vyjadřuje přináležení: a friend whose dog can open doors. Who’s je who is nebo who has.']],
  'Comparatives and superlatives': [['More, nebo -er?', 'Krátká slova (jedna slabika) a mnohá dvouslabičná na -y mají -er: cheaper, easier. Delší slova mají more: more expensive. Nikdy obojí: ne „more cheaper“.'], ['In, nebo of po superlativu?', 'In u míst a skupin (the best café in town, the youngest in the class). Of u času (the coldest month of the year) a u více lidí nebo věcí (the tallest of the three).'], ['Jaký čas následuje po superlativu?', 'Často present perfect: This is the best soup I have ever had.']],
};
/* Present perfect continuous, past continuous and question tags (24 Dec 2026): same layout as the other grammar pages. Murphy units 6, 9-10, 52 checked. */
Object.assign(TOPIC_CHART, {
  'Past continuous': `<h2>Chart: how to form it</h2>${czs('Tabulka: jak se tvoří')}
${tbl(FORM3, [['I / he / she / it', 'I <b>was working</b>.', 'I <b>wasn\u2019t working</b>.', '<b>Was</b> she <b>working</b>?'], ['you / we / they', 'We <b>were working</b>.', 'We <b>weren\u2019t working</b>.', '<b>Were</b> you <b>working</b>?']])}
<p><b>Use it</b> for an action that was in progress at a certain time in the past, and for the longer action that a shorter one interrupted: <i>I was having a shower when somebody rang the bell.</i> (The shower was in progress, then the bell rang.) Compare: <i>I had a shower and went to bed.</i> (Two finished actions, one after the other.)</p>
${czs('Použití: děj, který v určitou chvíli v minulosti probíhal, a delší děj, který přerušil kratší: I was having a shower when somebody rang the bell. Sprchoval jsem se (probíhalo) a někdo zazvonil (krátký děj, past simple).')}
<p><b>Time words:</b> at eight o’clock last night, this time last year, while, when, all morning. State verbs like know and want are not normally used in the continuous: I <b>knew</b> the answer (not “I was knowing”).</p>`,
  'Present perfect continuous': `<h2>Chart: how to form it</h2>${czs('Tabulka: jak se tvoří')}
${tbl(FORM3, [['I / you / we / they', 'I <b>have been working</b>.', 'I <b>haven\u2019t been working</b>.', '<b>Have</b> you <b>been working</b>?'], ['he / she / it', 'She <b>has been working</b>.', 'She <b>hasn\u2019t been working</b>.', '<b>Has</b> she <b>been working</b>?']])}
<p><b>Two main uses:</b> 1) an activity that has just stopped, and you can see the result: <i>Your hands are dirty. Have you been working in the garden?</i> 2) an activity that started in the past and is still going on, with how long, for and since: <i>She has been learning Spanish since January.</i></p>
${czs('Dvě hlavní použití: 1) činnost, která právě skončila a je vidět výsledek (Have you been working in the garden?), 2) činnost, která začala v minulosti a stále trvá, s how long, for, since (She has been learning Spanish since January).')}
<p><b>Activity or result?</b> Continuous stresses the activity (I have been reading all day). Simple stresses the result or the number (I have read three chapters). State verbs like know and want normally stay simple: I <b>have known</b> her for ten years.</p>
<p><b>Live and work</b> can be both, with almost no difference: I <b>have lived</b> here for years. / I <b>have been living</b> here for years.</p>
<p><b>Time words:</b> how long, for, since, all day, recently, lately.</p>`,
  'Question tags': `<h2>Chart: how to make a question tag</h2>${czs('Tabulka: jak se tvoří dovětková otázka')}
${tbl(['Sentence', 'Tag', 'Example'], [['positive', '<b>negative</b> tag', 'It’s cold today, <b>isn’t it</b>?'], ['negative', '<b>positive</b> tag', 'You aren’t angry, <b>are you</b>?'], ['present simple', 'do / does', 'Your sister speaks French, <b>doesn’t she</b>?'], ['past simple', 'did', 'You didn’t tell him, <b>did you</b>?'], ['be, auxiliary have, modal', 'the same verb', 'He has finished, <b>hasn’t he</b>? You can swim, <b>can’t you</b>?']])}
<p><b>Careful with have.</b> In <b>have done</b> it is an auxiliary: You’ve seen it, <b>haven’t you</b>? But when have is the main verb, use do: You have a dog, <b>don’t you</b>?</p>
<p><b>Special cases:</b> Let’s order a pizza, <b>shall we</b>? Don’t forget, <b>will you</b>? I’m next, <b>aren’t I</b>?</p>
${czs('Zvláštní případy: Let’s → shall we, Don’t → will you, I’m → aren’t I. Pozor na have: You’ve seen it, haven’t you? (pomocné sloveso), ale You have a dog, don’t you? (významové sloveso). Pravidlo: kladná věta dostane záporný dovětek, záporná kladný. Dovětek používá stejné pomocné sloveso (u přítomného a minulého prostého do / does / did).')}
<p><b>Voice:</b> if the voice goes down, you expect the listener to agree (This soup is good, isn’t it?). If it goes up, it is a real question (You don’t know the code, do you?).</p>`,
});
Object.assign(TOPIC_FAQ, {
  'Past continuous': { q: [
    ['Past simple or past continuous?', 'Past continuous for the action that was in progress, past simple for the short action or the next action: I was cooking when the phone rang. Past simple alone shows one thing after another: I stopped and we talked.'],
    ['When or while?', 'While usually goes with the longer action (while I was driving), when with the moment something happened (when the phone rang). Both are common.'],
    ['Which verbs have no -ing here?', 'State verbs such as know, want, like and understand normally stay in the past simple: I knew the answer (not “I was knowing”).'],
  ], mistakes: ['I was read a book. → I was reading a book.', 'What you were doing? → What were you doing?', 'She was knowing the answer. → She knew the answer.'], links: [['Past simple', 'past simple'], ['Present continuous', 'present continuous']] },
  'Present perfect continuous': { q: [
    ['Continuous or simple?', 'Continuous shows the activity and how long: I have been reading all day. Simple shows the result or how many: I have read three chapters.'],
    ['Which verbs are not normally continuous?', 'State verbs such as know, like, want, believe: I have known her for ten years (not “have been knowing”).'],
    ['How long?', 'Ask How long have you been learning English? and answer with for (for two years) or since (since 2023).'],
  ], mistakes: ['I am living here since 2015. → I have been living here since 2015.', 'How long do you learn English? → How long have you been learning English?', 'I have been knowing her for years. → I have known her for years.'], links: [['Present perfect', 'present perfect'], ['Present continuous', 'present continuous']] },
  'Question tags': { q: [
    ['Which tag do I use?', 'Positive sentence, negative tag; negative sentence, positive tag. The tag repeats be, a modal (can, will) or the auxiliary have. If there is none of these, use do / does / did: You have a dog, don’t you?'],
    ['What about let’s, don’t and I’m?', 'Let’s go, shall we? Don’t forget, will you? I’m next, aren’t I?'],
    ['How do I answer a negative question?', 'Yes means the positive and no means the negative: You don’t eat meat, do you? Yes, I do (I eat meat). No, I don’t (I don’t eat it). Czech often says “Ano, nejím”. English doesn’t.'],
  ], mistakes: ['You like coffee, isn\u2019t it? → You like coffee, don\u2019t you?', 'She isn\u2019t here, isn\u2019t she? → She isn\u2019t here, is she?', 'I\u2019m late, amn\u2019t I? → I\u2019m late, aren\u2019t I?'], links: [['Present simple', 'present simple'], ['Past simple', 'past simple']] },
});
Object.assign(CZ_FAQ, {
  'Past continuous': [['Past simple, nebo past continuous?', 'Past continuous pro děj, který probíhal, past simple pro krátký děj nebo další děj: I was cooking when the phone rang. Samotné past simple ukazuje jedno po druhém: I stopped and we talked.'], ['When, nebo while?', 'While obvykle patří k delšímu ději (while I was driving), when k okamžiku, kdy se něco stalo (when the phone rang). Obojí je běžné.'], ['Která slovesa tu nemají -ing?', 'Slovesa stavu, například know, want, like, understand, zůstávají obvykle v past simple: I knew the answer (ne „I was knowing“).']],
  'Present perfect continuous': [['Průběhový, nebo prostý tvar?', 'Průběhový ukazuje činnost a jak dlouho: I have been reading all day. Prostý ukazuje výsledek nebo počet: I have read three chapters.'], ['Která slovesa obvykle nejsou průběhová?', 'Slovesa stavu, například know, like, want, believe: I have known her for ten years (ne „have been knowing“).'], ['Jak dlouho?', 'Zeptej se How long have you been learning English? a odpověz s for (for two years) nebo since (since 2023).']],
  'Question tags': [['Který dovětek použiji?', 'Kladná věta má záporný dovětek, záporná věta kladný. Dovětek opakuje be, modální sloveso (can, will) nebo pomocné have. Když ve větě nic z toho není, použij do / does / did: You have a dog, don’t you?'], ['A co let’s, don’t a I’m?', 'Let’s go, shall we? Don’t forget, will you? I’m next, aren’t I?'], ['Jak odpovím na zápornou otázku?', 'Yes znamená kladně, no záporně: You don’t eat meat, do you? Yes, I do = jím. No, I don’t = nejím. České „Ano, nejím“ v angličtině nejde.']],
});
Object.assign(TOPIC_STEPS, {
  'Past continuous': [
    ['Jak se tvoří', ['Was / were + sloveso s -ing: I was working, we were working. Zápor: wasn’t / weren’t. Otázka přehozením: Was she working?']],
    ['Kdy ho použijeme', ['Děj, který v určité chvíli v minulosti probíhal: What were you doing at ten o’clock last night? Dlouhý děj, který přerušil kratší: I was having a shower when somebody rang the bell.']],
    ['Past continuous × past simple', ['V tu chvíli probíhal = past continuous (I was cooking at six). Celý, dokončený děj = past simple (I cooked dinner and we ate). Slovesa stavu (know, want) obvykle průběhová nejsou.']],
  ],
  'Present perfect continuous': [
    ['Kdy ho použijeme', ['Činnost, která právě skončila a je vidět výsledek: Your eyes are red. Have you been crying? Činnost, která začala v minulosti a stále trvá: I have been learning English for two years.']],
    ['Jak se tvoří', ['Have / has been + sloveso s -ing: I have been waiting, she has been waiting. Zápor: haven’t / hasn’t been waiting. Otázka: Have you been waiting?']],
    ['Činnost nebo výsledek', ['Chceme zdůraznit činnost a její délku = průběhový tvar (I have been reading all day). Chceme výsledek nebo počet = prostý tvar (I have read three chapters).']],
  ],
  'Question tags': [
    ['K čemu slouží', ['Krátká otázka na konci věty. Chceme ověřit informaci nebo si říct o souhlas. Česky „že ano?“, „že ne?“, „viď?“.']],
    ['Jak se tvoří', ['Kladná věta, záporný dovětek: You like coffee, don’t you? Záporná věta, kladný dovětek: She isn’t here, is she? Dovětek opakuje pomocné sloveso. U present simple je to do / does, u past simple did.']],
    ['Zvláštní případy a hlas', ['Let’s … shall we? Don’t … will you? I’m … aren’t I? Klesá-li hlas, čekáme souhlas. Stoupá-li, ptáme se doopravdy.']],
  ],
});
/* 28 Dec 2026: numbers and the alphabet (his example: a student who makes mistakes there should get an article) */
Object.assign(TOPIC_CHART, {
  'Spelling and numbers': `<h2>The alphabet: letters that sound alike</h2>${czs('Abeceda: písmena, která znějí podobně')}
<p>Learn the letters in groups with the same vowel sound. It is quicker than A to Z.</p>${czs('Uč se písmena po skupinách se stejnou samohláskou. Je to rychlejší než od A do Z.')}
<div class="pschart"><table><thead><tr><th>Sounds like</th><th>Letters</th><th>Czech ear</th></tr></thead><tbody>
<tr><th>play</th><td><b>A H J K</b></td><td>ej, ejč, džej, kej</td></tr>
<tr><th>see</th><td><b>B C D E G P T V</b></td><td>bí, sí, dí, í, dží, pí, tí, ví</td></tr>
<tr><th>ten</th><td><b>F L M N S X Z</b></td><td>ef, el, em, en, es, eks, zed</td></tr>
<tr><th>my</th><td><b>I Y</b></td><td>aj, vaj</td></tr>
<tr><th>you</th><td><b>Q U W</b></td><td>kjú, jú, dablju</td></tr>
<tr><th>go</th><td><b>O</b></td><td>ou</td></tr>
<tr><th>car</th><td><b>R</b></td><td>ár</td></tr></tbody></table></div>
<p><b>Z</b> is “zed” in Britain and “zee” in America.</p>${czs('Z se v Británii čte „zed“, v Americe „zí“.')}
<h2>Numbers: 13 or 30?</h2>${czs('Čísla: 13, nebo 30?')}
<div class="pschart"><table><thead><tr><th></th><th>-teen: long and strong</th><th>-ty: short and weak</th></tr></thead><tbody>
<tr><th>3</th><td>13 thir<b>teen</b></td><td>30 <b>thir</b>ty</td></tr>
<tr><th>4</th><td>14 four<b>teen</b></td><td>40 <b>for</b>ty (no u)</td></tr>
<tr><th>5</th><td>15 fif<b>teen</b></td><td>50 <b>fif</b>ty</td></tr>
<tr><th>8</th><td>18 eigh<b>teen</b></td><td>80 <b>eigh</b>ty</td></tr>
<tr><th>9</th><td>19 nine<b>teen</b></td><td>90 <b>nine</b>ty</td></tr></tbody></table></div>
<p>Before another word the stress of a -teen number can move to the front: <b>thir</b>teen people. Then listen for the clear “n” at the end.</p>${czs('Před dalším slovem se přízvuk u -teen může posunout na začátek: THIRteen people. Pak poslouchej jasné „n“ na konci.')}
<p><b>Tens first:</b> 21 is twenty-one, with a hyphen. 105 is one hundred and five (in America often without “and”).</p>${czs('Nejdřív desítky: 21 je twenty-one, píše se se spojovníkem. 105 je one hundred and five, v Americe často bez „and“.')}
<p><b>Phone numbers:</b> say them one by one. 0 is “oh” or “zero”. In Britain 55 is usually “double five”, in America “five five”.</p>${czs('Telefonní čísla říkej po jedné číslici. 0 je „oh“ nebo „zero“. 55 je v Británii většinou „double five“, v Americe „five five“.')}`,
});
Object.assign(CZ_INTRO, { 'Spelling and numbers': 'Hláskovat jméno nebo pochopit číslo do telefonu patří k prvním věcem, které v angličtině potřebuješ. Tady najdeš abecedu po skupinách, rozdíl mezi 13 a 30 a cvičení na poslech.' });
Object.assign(TOPIC_FAQ, {
  'Spelling and numbers': { q: [
    ['Which letters do Czech speakers mix up?', 'E and I: the letter E sounds like “ee” and the letter I sounds like “eye”. Also A and E, G and J, and V and W.'],
    ['How do I hear the difference between 13 and 30?', 'Listen to the end. Thirteen ends in a long “ee” and a clear “n”: thir-TEEN. Thirty ends short, with no “n”: THIR-ty. If you are not sure, ask: “One three or three zero?”'],
    ['How do I spell my name on the phone?', 'Say the letters slowly in twos or threes. Use a word for a difficult letter: “B as in Berlin”. For two same letters say “double”: Anna is A, double N, A.'],
  ], mistakes: ['fourty → forty', 'fiveteen → fifteen', 'ninty → ninety', 'twenty and one → twenty-one', 'two hundreds people → two hundred people'], links: [['Telling the time', 'time'], ['Countries & Nationalities', 'countries']] },
});
Object.assign(CZ_FAQ, {
  'Spelling and numbers': [['Která písmena si Češi pletou?', 'E a I: písmeno E se čte „í“ a písmeno I se čte „aj“. Také A a E, G a J, V a W.'], ['Jak uslyším rozdíl mezi 13 a 30?', 'Poslouchej konec. Thirteen končí dlouhým „í“ a jasným „n“: thir-TEEN. Thirty končí krátce, bez „n“: THIR-ty. Když si nejsi jistý/jistá, zeptej se: “One three or three zero?”'], ['Jak vyhláskuji jméno do telefonu?', 'Říkej písmena pomalu po dvou nebo po třech. U těžkého písmena přidej slovo: “B as in Berlin”. Dvě stejná písmena jsou “double”: Anna je A, double N, A.']],
});
Object.assign(TOPIC_STEPS, {
  'Spelling and numbers': [
    ['Abeceda', ['Největší past je E a I. Písmeno E se čte „í“, písmeno I se čte „aj“. A je „ej“.', 'G je „dží“ a J je „džej“. V je krátké „ví“, W je dlouhé „dablju“. H je „ejč“ a R je „ár“.']],
    ['Čísla 13 až 19 a desítky', ['-teen je dlouhé a má přízvuk: fifteen (15). -ty je krátké a přízvuk je na začátku: fifty (50).', 'Pozor na pravopis: forty je bez u, fifteen a fifty mají f, twelve je 12 a twenty je 20.']],
    ['Větší čísla', ['Nejdřív desítky, pak jednotky: 47 je forty-seven. Po hundred říkáme v Británii and: 230 je two hundred and thirty. V Americe se and často vynechává.', 'Po čísle nemá hundred ani thousand koncovku -s: three hundred, five thousand. Bez čísla ji má: hundreds of people.']],
  ],
});
for (const A of ARTICLES) {
  if (A.text) { A.cz = A.cz || CZ_NAME[A.name]; for (const n of A.see) if (!topicFile(n)) throw new Error(`tools/topics, ${A.name}: "see" names a topic without a page: ${n}`); }
  if (!topicFile(A.name)) throw new Error(`tools/topics, ${A.name}: fewer than 4 exercises, so there is no page`);
  for (const f of ['name', 'cz', 'intro', 'czIntro', 'chart', 'faq']) if (!A[f] || !A[f].length) throw new Error(`tools/topics, ${A.name}: "${f}" is missing`);
  for (const x of A.faq) if (x.length !== 4) throw new Error(`tools/topics, ${A.name}: every question needs English and Czech: ${x[0]}`);
  /* plainTbl: a table whose first column is an example, not a label. "-ing" never breaks after its hyphen. */
  const plainTbl = (...a) => tbl(...a).replace('<tbody>', '<tbody class="plainrow">');
  TOPIC_CHART[A.name] = (typeof A.chart === 'function' ? A.chart({ czs, tbl, plainTbl, pic, photoGrid, cc, exl }) : A.chart).replace(/(^|[\s(>\u201c\u201e])-(ing|ed|er|est|es|s)\b/g, '$1<span style="white-space:nowrap">-$2</span>');
  CZ_NAME[A.name] = A.cz; TOPIC_INTRO[A.name] = A.intro; CZ_INTRO[A.name] = A.czIntro;
  if (A.own) TOPIC_OWN[A.name] = A.own({ czs, tbl, plainTbl, pic, photoGrid, cc, exl }); /* how Ondrej explains it in class, in his own words */
  if (A.steps) TOPIC_STEPS[A.name] = A.steps;
  TOPIC_FAQ[A.name] = { q: A.faq.map((x) => [x[0], x[1]]), mistakes: A.mistakes, links: (A.links || []).map((n) => [].concat(n)) };
  CZ_FAQ[A.name] = A.faq.map((x) => [x[2], x[3]]);
  const S = TOPIC_SECTIONS.find((g) => g[0] === A.section);
  if (A.section && !S) throw new Error(`tools/topics, ${A.name}: no section ${A.section}`);
  if (S && !S[2].includes(A.name)) S[2].push(A.name);
}
{ const M = require(path.join(TDIR, '_more.js'))({ czs, cc, exl, tbl, plainTbl: (...a) => tbl(...a).replace('<tbody>', '<tbody class="plainrow">') }); for (const n of Object.keys(M)) { if (!TOPIC_CHART[n]) throw new Error('tools/topics/more: no article ' + n); TOPIC_CHART[n] += M[n].replace(/(^|[\s(>\u201c\u201e])-(ing|ed|er|est|es|s)\b/g, '$1<span style="white-space:nowrap">-$2</span>'); } } /* chapters added to the older articles */
{ const V = require(path.join(TDIR, '_visuals.js')); for (const n of Object.keys(TOPIC_CHART)) TOPIC_CHART[n] = V.addVisuals(n, TOPIC_CHART[n]); for (const n of Object.keys(V.ALL)) if (!TOPIC_CHART[n]) V.bad.push('no article ' + n); for (const p of require(path.join(TDIR, '_library.js')).PARTS) if (p.lib) for (const g of p.groups) for (const n of g[2]) if (TOPIC_CHART[n] && !LESSONS.includes(n) && V.count(TOPIC_CHART[n] + (TOPIC_OWN[n] || '')) < 3) V.bad.push(`${n}: fewer than 3 visuals`); if (V.bad.length) throw new Error('tools/topics/visuals:\n' + V.bad.join('\n')); }
for (const n of new Set([...EXPLAINED, ...Object.keys(TOPIC_CHART)])) if (!EXPLAINED.has(n) || !TOPIC_CHART[n]) throw new Error('EXPLAINED and TOPIC_CHART do not agree: ' + n);
const WS_MAN = (() => { try { return JSON.parse(fs.readFileSync(path.join(ROOT, 'assets/worksheets/manifest.json'), 'utf8')); } catch (e) { return {}; } })();
const wsLvl = (n) => (WS_MAN[n] && WS_MAN[n].level) || 'A1 to A2';
const wsFile = (n) => (WS_MAN[n] ? `assets/worksheets/${WS_MAN[n].file}` : `assets/worksheets/${slugify(n)}-worksheet-a1-a2.png`);
const WS_IMAGES = {};
const keepH = new Set();
const WS_LD = {}, READ = {};
const WS_CSS = `<style>.wsheet{margin:18px 0}html:not(#z):not(#z) body a.wsbtn{display:inline-block;background:#F5C842!important;color:#0E1A33!important;font-weight:700;font-size:18px;padding:12px 24px;border-radius:999px;border:2px solid #0E1A33;text-decoration:none!important;box-shadow:0 4px 0 #0E1A33}html:not(#z):not(#z) body a.wsbtn:hover{transform:translateY(1px);box-shadow:0 3px 0 #0E1A33}.wsbtn-row{margin:14px 0 6px}.wsheet img{width:min(100%,520px);height:auto;border:1.5px solid #D9B968;border-radius:10px;box-shadow:0 12px 28px -18px rgba(14,26,51,.55)}.wsheet figcaption{margin-top:8px;font-size:15px}</style>`;
HUBS.forEach((H) => { const tn = H.name.replace(/ exercises$/, ''); if (CZ_NAME[tn] && (GRAMMAR_TOPICS.has(tn) || TOPIC_CHART[tn]) && fs.existsSync(path.join(ROOT, wsFile(tn)))) { const u = `${SITE}/${wsFile(tn)}`; WS_LD[H.file] = { '@type': 'ImageObject', contentUrl: u, url: u, name: `${tn} worksheet, ${wsLvl(tn)} (${CZ_NAME[tn]})`, description: `${tn} worksheet for ${wsLvl(tn)}: sentences to complete, made from the exercises on Lesson Follow Up. No answers on the picture.`, encodingFormat: 'image/png', width: 1240, height: 1754, creator: AUTHOR, creditText: 'Ond\u0159ej Veverka, Lesson Follow Up' }; } });
{ const odd = Object.keys(topicGroups).filter((n) => topicFile(n) && EXPLAINED.has(n) !== !!TOPIC_CHART[n]); if (odd.length) throw new Error('EXPLAINED and TOPIC_CHART differ: ' + odd.join(', ')); } /* the end screen promises an explanation only where there is one */
for (const H of HUBS) {
  const url = `${SITE}/practice/${H.file}`;
  const ld = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'CollectionPage', name: H.h1, description: H.desc, url, inLanguage: 'en', isAccessibleForFree: true, author: AUTHOR, publisher: PUB,
      mainEntity: { '@type': 'ItemList', numberOfItems: H.keys.length, itemListElement: H.keys.map((k, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE}/practice/e/${k}.html`, name: plain(EX[k].title) })) } },
    crumbs([['Practice', SITE + '/practice/index.html'], ['All exercises', allUrl], [H.name, url]]),
    ...(ART[H.name.replace(/ exercises$/, '')] && ART[H.name.replace(/ exercises$/, '')].text ? [((A) => ({ '@type': 'Article', headline: `${A.name}: ${A.title}`, description: A.intro, url, inLanguage: 'en', isAccessibleForFree: true, author: PUB, publisher: PUB, citation: A.src.map((x) => x[1]) }))(ART[H.name.replace(/ exercises$/, '')])] : []),
    ...(WS_LD[H.file] ? [WS_LD[H.file]] : []) ] };
  const M = TOPIC_MORE[H.name.replace(/ exercises$/, '')] || null;
  const byL = LEVELS.map((L) => [L, H.keys.filter((k) => EX[k].level === L).sort((a, b) => plain(EX[a].title).localeCompare(plain(EX[b].title)))]).filter((g) => g[1].length);
  const rest = H.keys.filter((k) => !LEVELS.includes(EX[k].level));
  if (rest.length) byL.push(['Mixed levels', rest]);
  const ICON_OF = { quiz: 'quiz', gap: 'gap', match: 'match', flip: 'flip', wheel: 'wheel', sort: 'sort', order: 'order', memory: 'memory', speak: 'speak', circle: 'circle', write: 'write', dialogue: 'speak', listen: 'listen', spell: 'abc', drill: 'flip', story: 'book', lessonex: 'doc', lesson: 'tablet' };
  const CARD_CSS = '<style>html:not(#z):not(#z) body main .xg{list-style:none;padding:0;margin:10px 0 26px;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}html:not(#z):not(#z) body main .xc{display:flex;flex-direction:column;gap:8px;height:100%;padding:14px;border:1.5px solid #D9B968;border-radius:16px;background:#FFFDF6;color:#0E1A33!important;text-decoration:none!important;box-shadow:0 6px 0 -2px rgba(201,164,92,.35);transition:transform .12s}html:not(#z):not(#z) body main .xc:hover{transform:translateY(-2px)}.xc .xi{width:44px;height:44px;border-radius:12px;opacity:1!important;background:#0E1A33;display:flex;align-items:center;justify-content:center}.xc .xi img{width:26px;height:26px}.xc b{font:700 17px/1.25 Georgia,serif}.xc .xp{display:flex;gap:6px;flex-wrap:wrap}.xc .xp i{font:600 13px/1 "DM Sans",system-ui,sans-serif;font-style:normal;padding:5px 10px;border-radius:99px;background:#F3E7C6;border:1px solid #D9B968}.xc .xp i:first-child{background:#0E1A33;color:#F5C842;border-color:#0E1A33}.xc small{font-size:14px;line-height:1.35;color:#5b4a36;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}@media (max-width:820px){html:not(#z):not(#z) body main .xg{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}html:not(#z):not(#z) body main .xc{padding:11px}.xc b{font-size:15px}.xc small{-webkit-line-clamp:2;font-size:13px}}</style>';
  const mins = (k) => Math.max(2, Math.round(((EX[k].items || []).length || 8) * 0.4));
  const xcard = (k) => `<li><a class="xc" href="e/${k}.html"><span class="xi"><img src="../assets/icons/${ICON_OF[EX[k].type] || 'doc'}.svg" alt="" width="26" height="26"></span><b>${esc(plain(EX[k].title))}</b><span class="xp"><i>${esc(EX[k].level)}</i><i>${mins(k)} min</i></span><small>${esc(plain(EX[k].description))}</small></a></li>`;
  const sectionsL = byL.map(([L, ks]) => `<h2>${esc(L)}${LEVEL_NAME[L] ? ' <small>' + LEVEL_NAME[L] + '</small>' : ''}</h2><ul class="xg">${ks.map(xcard).join('')}</ul>`).join('\n');
  const byT = Object.keys(TYPES).map((t) => [t, H.keys.filter((k) => EX[k].type === t).sort((a, b) => LEVELS.indexOf(EX[a].level) - LEVELS.indexOf(EX[b].level) || plain(EX[a].title).localeCompare(plain(EX[b].title)))]).filter((g) => g[1].length);
  const sectionsT = CARD_CSS + byT.map(([t, ks]) => `<h2>${esc(TYPES[t])}</h2><ul class="xg">${ks.map(xcard).join('')}</ul>`).join('\n');
  const topicName = H.name.replace(/ exercises$/, '');
  const libPart = PARTS.find((p) => p.groups.some((g) => g[2].includes(topicName))), libGrp = libPart && libPart.groups.find((g) => g[2].includes(topicName)); /* the same chapter of the library, with the next one when it is short */
  const shelf = libGrp ? libGrp[2].filter(topicFile) : TOPIC_SECTIONS.flatMap((g) => g[2]).filter(topicFile), at = shelf.indexOf(topicName);
  const relatedT = shelf.filter((n) => n !== topicName).sort((a, b) => Math.abs(shelf.indexOf(a) - at) - Math.abs(shelf.indexOf(b) - at)).slice(0, 12); /* the nearest ones on the same shelf */
  const first = [...H.keys].sort((a, b) => LEVELS.indexOf(EX[a].level) - LEVELS.indexOf(EX[b].level))[0];
  const moreHtml = M ? `<div class="tmore"><h2>Examples</h2>${czs('Příklady')}<ul>${M.examples.map((x) => `<li>${esc(x)}</li>`).join('')}</ul><p>${esc(M.signals)}</p>${M.vs ? `<p>${esc(M.vs)}</p>` : ''}<h2>Mistakes Czech speakers often make</h2>${czs('Chyby, které Češi často dělají')}<ul>${M.czech.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>` : '';
  const czN = CZ_NAME[topicName], tens = czN && (GRAMMAR_TOPICS.has(topicName) || !!TOPIC_CHART[topicName]); /* tens: a page with its own explanation */
  const wsPath = path.join(ROOT, wsFile(topicName)), hasWs = tens && fs.existsSync(wsPath);
  const wsAlt = `${topicName} worksheet for ${wsLvl(topicName)}: sentences to complete (${czN}), from Lesson Follow Up`;
  const wsUrl = `${SITE}/${wsFile(topicName)}`;
  if (hasWs) WS_IMAGES[H.file] = { loc: wsUrl, title: `${topicName} worksheet, ${wsLvl(topicName)} (${czN})`, caption: wsAlt };
  const T = (ART[topicName] || {}).text ? ART[topicName] : null; /* an article written as text (tools/topics/NAME.txt): own sections, contents, sources */
  const chartHtml = (T ? `<div class="art" id="rule"><nav class="art-toc" aria-label="In this article"><b>In this article</b>${czs('V tomhle článku')}<ol>${T.toc.map(([id, e, x]) => `<li><a href="#${id}">${esc(e)}</a>${czs(esc(x))}</li>`).join('')}</ol></nav>${WS_CSS}${TOPIC_CHART[topicName]}${quoteHtml(topicName, czs)}</div>` : tens && TOPIC_CHART[topicName] ? `<div class="tmore tchart" id="rule"><style>.tchart{scroll-margin-top:84px}.pschart{overflow-x:auto}.pschart tbody.plainrow th{font-weight:400;background:none}.pschart table{border-collapse:collapse;width:100%;font-size:16px}.pschart th,.pschart td{border:1.5px solid #D9B968;padding:8px 10px;text-align:left}.pschart thead th{background:rgba(245,200,66,.35)}.pschart tbody th{background:rgba(201,164,92,.16);font-weight:700}.wsheet{margin:18px 0}html:not(#z):not(#z) body a.wsbtn{display:inline-block;background:#F5C842!important;color:#0E1A33!important;font-weight:700;font-size:18px;padding:12px 24px;border-radius:999px;border:2px solid #0E1A33;text-decoration:none!important;box-shadow:0 4px 0 #0E1A33}html:not(#z):not(#z) body a.wsbtn:hover{transform:translateY(1px);box-shadow:0 3px 0 #0E1A33}.wsbtn-row{margin:14px 0 6px}.wsheet img{width:min(100%,520px);height:auto;border:1.5px solid #D9B968;border-radius:10px;box-shadow:0 12px 28px -18px rgba(14,26,51,.55)}.wsheet figcaption{margin-top:8px;font-size:15px}</style>${TOPIC_CHART[topicName]}${quoteHtml(topicName, czs)}</div>` : '')
    + (hasWs ? `<figure class="wsheet"><a href="../${wsFile(topicName)}"><img src="../${wsFile(topicName)}" width="620" height="877" loading="lazy" alt="${esc(wsAlt)}"></a><p class="wsbtn-row"><a class="wsbtn" href="../${wsFile(topicName).replace('.png', '.pdf')}" download>Download for free (PDF)</a>${czs('Stáhnout zdarma')} <a href="worksheet-${slugify(topicName)}.html">About this worksheet</a></p><p class="wshint" style="font-size:14px;margin:0 0 8px">iPhone: the share sheet opens, choose Save to Files. If the PDF opens instead, tap Share, then Save to Files.${czs('iPhone: otevře se nab\u00eddka sd\u00edlen\u00ed, vyber Ulo\u017eit do Soubor\u016f. Kdy\u017e se otev\u0159e PDF, klepni na Sd\u00edlet a Ulo\u017eit do Soubor\u016f.')}</p><script>(function(){var a=document.currentScript.parentNode.querySelector('a.wsbtn');if(!a||!window.fetch||!navigator.canShare)return;a.addEventListener('click',function(e){e.preventDefault();var u=a.href,n=u.split('/').pop();fetch(u).then(function(r){return r.blob()}).then(function(b){var f=new File([b],n,{type:'application/pdf'});if(navigator.canShare({files:[f]})){return navigator.share({files:[f],title:n}).catch(function(err){if(err&&err.name==='AbortError')return;location.href=u})}location.href=u}).catch(function(){location.href=u})})})();</script><figcaption><b>Free worksheet picture:</b> ${esc(topicName)}, ${wsLvl(topicName)}, ${T ? 'one A4 page' : 'made from the exercises on this page'} (no answers). <a class="wspdf" href="../${wsFile(topicName).replace('.png', '.pdf')}" download><b>Download the free PDF worksheet</b></a> (A4, print it), or <a href="../${wsFile(topicName)}" download>get the picture</a>. Or practise online on this page.${czs('Pracovní list v PDF ke stažení zdarma. Jedna strana A4, bez řešení.')}</figcaption></figure>` : '');
  const pickTry = (() => { const out = [], seen = new Set(); const pref = ['A1', 'A2', 'B1', 'B2']; for (const L of pref) { const ks = H.keys.filter((k) => EX[k].level === L && ['gap', 'quiz', 'circle', 'write'].includes(EX[k].type) && !seen.has(EX[k].type + L)); if (ks.length) { const k = ks[0]; seen.add(EX[k].type + L); out.push(k); } } if (out.length < 3) for (const k of H.keys) { if (out.length >= 4) break; if (!out.includes(k) && ['gap', 'quiz', 'circle', 'write', 'order', 'sort', 'match', 'spell'].includes(EX[k].type)) out.push(k); } return out.slice(0, 4); })();
  const tryHtml = tens && pickTry.length >= 3 ? `<div class="tmore ttry"><h2>Try it now</h2>${czs('Vyzkoušej si to')}<p>${pickTry.map((k) => `<a href="e/${k}.html">${esc(plain(EX[k].title))}</a> (${EX[k].level})`).join(' \u00b7 ')}</p></div>` : '';
  const P4 = topicFile(topicName) === H.file ? topicPath(topicName) : null, more4 = P4 ? H.keys.length - P4.length : 0, explained = !!(P4 && EXPLAINED.has(topicName));
  const NUM = P4 && [['', '', ''], ['One exercise', 'Jedno cvičení', ''], ['Two exercises', 'Dvě cvičení', 'Obě máš hotová'], ['Three exercises', 'Tři cvičení', 'Všechna tři máš hotová'], ['Four exercises', 'Čtyři cvičení', 'Všechna čtyři máš hotová']][P4.length];
  const allLine = explained ? ['Now read the explanation below. It will help.', 'Teď si přečti vysvětlení níže, pomůže ti.'] : more4 ? ['Choose another one below, or a new topic.', 'Vyber si níže další, nebo nové téma.'] : ['Choose a new topic.', 'Vyber si nové téma.'];
  const RG = P4 && ROADS[topicName];
  const pathHtml = P4 ? `<section class="pth" id="path"><h2>${RG ? 'Or just do an exercise' : 'Start here'}</h2>${czs(RG ? 'Nebo si jen udělej cvičení' : 'Začni tady')}<p class="pths">${NUM[0]}, easiest first.</p>${czs(NUM[1] + ', od nejlehčího.')}<ol>${P4.map((k, i) => `<li><a href="e/${k}.html" data-k="${k}"><b class="n">${i + 1}</b><b class="t">${esc(plain(EX[k].title))}<small>${esc(TYPES[EX[k].type])} · ${esc(EX[k].level)} · ${mins(k)} min</small></b><b class="g">Play</b></a></li>`).join('')}</ol><p class="pthall" hidden><b>${NUM[0].replace(/ .*/, '').replace(/^/, 'All ').toLowerCase().replace(/^a/, 'A')} done.</b> ${allLine[0]}${czs(NUM[2] + '. ' + allLine[1])}</p>${more4 ? `<details class="pthmore"><summary>Show ${more4} more${czs('Ukázat další (' + more4 + ')')}</summary>${tens ? sectionsT : CARD_CSS + sectionsL}</details>` : ''}</section><script src="path.js" defer></script>` : '';
  /* the learning road: hidden until road.js runs (it needs a browser that can remember). road.js comes after path.js, because path.js sets the links of the page first */
  const roadHtml = RG ? `<section class="rd" id="road" hidden data-road="${esc(JSON.stringify({ t: topicName, c: czN, s: slugify(topicName), ...(ROAD_MAIL.has(topicName) ? { mail: 1 } : {}), g: RG.map((g) => g.map((k) => ({ k, t: plain(EX[k].title), y: TYPES[EX[k].type], l: EX[k].level, m: mins(k) }))) }))}"><div class="rdstart"><div><h2>Learn it step by step</h2>${czs('Nauč se to krok za krokem')}<p>Four exercises, the explanation, three more exercises. Then two short repeats on later days.</p>${czs('Čtyři cvičení, vysvětlení, další tři cvičení. Pak dvě krátká opakování v dalších dnech.')}</div><button type="button" class="rdbtn">Start learning${czs('Začít se učit')}</button></div><div class="rdlive" hidden></div></section>` : '';
  /* after the explanation: back to practice with the next one of the path */
  const contHtml = explained ? `<div class="tmore pthnext"><h2>Ready to try it?</h2>${czs('Chceš si to vyzkoušet?')}<p><a class="go" href="e/${P4[0]}.html" data-next>Do exercise 1 of ${P4.length}</a></p></div>` : '';
  const stepsHtml = tens && TOPIC_STEPS[topicName] ? `<div class="tmore tsteps"><h2 lang="cs">Vysv\u011btlen\u00ed \u010desky</h2>${TOPIC_STEPS[topicName].map((x) => stp(x[0], x[1])).join('')}</div>` : '';
  const FQ = tens && TOPIC_FAQ[topicName];
  const faqHtml = FQ ? `<div class="tmore tfaq"><h2>Common questions</h2>${czs('Časté otázky')}${FQ.q.map((x, qi) => `<h3>${esc(x[0])}</h3><p>${esc(x[1])}</p>${CZ_FAQ[topicName] && CZ_FAQ[topicName][qi] ? czs(`<b>${esc(CZ_FAQ[topicName][qi][0])}</b> ${esc(CZ_FAQ[topicName][qi][1])}`) : ''}`).join('')}${FQ.mistakes && FQ.mistakes.length && !M ? `<h3>Common mistakes</h3>${czs('Časté chyby')}<ul>${FQ.mistakes.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}${T ? '' : `<p><b>Compare:</b> ${FQ.links.map((l) => topicFile(l[0]) ? `<a href="${topicFile(l[0])}">${esc(l[0])}</a>` : '').filter(Boolean).join(' \u00b7 ')}</p>`}</div>` : '';
  /* reading time, sources and the next two articles: every page with an explanation (28 Dec 2026) */
  const words = explained ? plain(String(TOPIC_CHART[topicName] + (TOPIC_OWN[topicName] || '') + (FQ ? FQ.q.flat().join(' ') : '')).replace(/<style>[\s\S]*?<\/style>|<span class="lfcz"[^>]*>[\s\S]*?<\/span>/g, ' ').replace(/</g, ' <')).split(/\s+/).length : 0;
  const readMin = Math.max(2, Math.round(words / 130)); /* learners read slower than the usual 200 words a minute */
  if (explained) READ[topicName] = readMin;
  const lvText = topicGroups[topicName] ? bandOf(topicName) : '';
  const byHtml = explained ? `<p class="art-by"><a href="#rule"><b>${readMin} min read</b></a><span>${H.keys.length} exercises</span><span>${lvText}</span></p>` : '';
  const srcHtml = SOURCED[topicName] ? notesHtml(topicName, czs) : T ? `<p class="art-src"><b>Look it up yourself:</b> ${T.src.map(([n, u]) => `<a href="${u}" rel="noopener" target="_blank">${esc(n)}</a>`).join(', ')}. Found a mistake? <a href="about.html">Tell me</a>.</p>` : '';
  const nextHtml = explained ? `<!--read-next:${topicName}-->` : '';
  const SEO = (ARTICLES.find((a) => a.name === topicName) || {}).seo || {}; /* own title, H1 and description for Google, where people search in Czech */
  const hubTitle = SEO.title ? SEO.title : T ? `${topicName} (${czN.toLowerCase()}): ${T.title} \u00b7 Lesson Follow Up` : tens && TOPIC_CHART[topicName] ? `${topicName} \u2013 cvi\u010den\u00ed (${czN.toLowerCase()}) \u00b7 rules, chart, worksheet \u00b7 Lesson Follow Up` : tens ? `${topicName} (${czN}): rules and ${H.keys.length} exercises \u00b7 Lesson Follow Up` : H.title;
  const hubH1 = SEO.h1 ? SEO.h1 : T ? `${topicName} (${czN})` : tens ? `${H.h1} (${czN})` : H.h1;
  const hubDesc = SEO.desc ? SEO.desc : T ? cut(T.intro, 158) : tens ? `${topicName} (${czN}): the rule, ${TOPIC_CHART[topicName] ? 'a chart, ' : ''}${hasWs ? 'a free worksheet picture and ' : ''}${H.keys.length} interactive exercises, ${bandOf(topicName)}, with Czech help. Free, no login.` : H.desc;
  const page = allPage
    .replace(/<title>[^<]*<\/title>[\s\S]*?<script type="application\/ld\+json">[\s\S]*?<\/script>/, head({ title: hubTitle, desc: hubDesc, url, image: SITE + (fs.existsSync(path.join(ROOT, 'assets/og', H.file.replace('.html', '.png'))) ? '/assets/og/' + H.file.replace('.html', '.png') : '/assets/og-practice.png'), ld, extra: '\n<style>.allex .tmore{background:rgba(201,164,92,.14);border-radius:14px;padding:6px 20px 14px;margin:18px 0}.allex .tmore h2{font-size:20px;margin:16px 0 4px}.allex .go{display:inline-block;background:#F5C842;color:#0E1A33!important;font-weight:700;padding:10px 18px;border-radius:999px;text-decoration:none;margin:8px 0}</style>' + (explained ? '\n<link rel="stylesheet" href="article.css?v=0">' : '') }))
    .replace(/<main class="wrap allex">[\s\S]*<\/main>/, `<main class="wrap allex"><p><a href="index.html">← Practice</a> · <a href="topics.html">All topics</a> · <a href="all.html">All exercises</a></p><h1>${T ? `${esc(topicName)}<small class="art-cz">${esc(czN)}</small>` : esc(hubH1)}</h1>${T ? `<p class="art-tag">${esc(T.title)}</p>` : ''}${byHtml}
${roadHtml}${H.intro || TOPIC_INTRO[topicName] ? `<p>${esc(H.intro || TOPIC_INTRO[topicName])}</p>\n` : ''}${CZ_INTRO[topicName] ? `<p class="lfcz">${esc(CZ_INTRO[topicName])}</p>\n` : ''}${pathHtml || (first ? `<p><a class="go" href="e/${first}.html">Start with: ${esc(plain(EX[first].title))} (${esc(EX[first].level)})</a></p>\n` : '')}${RG ? '<script src="road.js" defer></script>' : ''}${explained ? '<div id="explain"></div>' : ''}${tens && TOPIC_OWN[topicName] ? `<div class="tmore town">${TOPIC_OWN[topicName]}</div>` : ''}${moreHtml}${chartHtml}${stepsHtml}${contHtml || (P4 ? '' : tryHtml)}${faqHtml}${srcHtml}${nextHtml}${blogFor(topicName).length ? `<div class="tmore tblog"><h2>From the blog</h2><ul>${blogFor(topicName).map((b) => `<li><a href="../blog/${b.slug}.html">${esc(b.title)}</a></li>`).join('')}</ul></div>` : ''}
<p>${H.keys.length} interactive exercises, free, no login, works on a phone. Made by Ondřej Veverka, an English teacher, from his own lessons. Teachers can send any exercise to students as a link or a QR code.</p>
${czs(`${H.keys.length} interaktivních cvičení, zdarma, bez přihlášení, funguje na telefonu. Vytvořil Ondřej Veverka, učitel angličtiny, ze svých vlastních lekcí.`)}
${P4 ? '' : tens ? sectionsT : CARD_CSS + sectionsL}
<p>More on this shelf: ${relatedT.map((n) => `<a href="${topicFile(n)}">${esc(n)}</a>`).join(' · ')} · <a href="topics.html"><b>the whole library</b></a></p>
<p>By level: ${LEVELS.map((L) => `<a href="level-${L.toLowerCase()}.html">${L}</a>`).join(' · ')} · <a href="all.html">everything</a></p></main>`);
  W(`practice/${H.file}`, page); keepH.add(H.file);
}

/* ---------- 3c. practice/topics.html: the page behind the "Topics" pill. A gallery: one picture per topic (23 Dec 2026) ---------- */
const Y = '#F5C842';
const TOPIC_GLYPH = {
  'Present simple': `<path d="M24 13a8 8 0 0 0-13 3M24 8v5h-5M12 23a8 8 0 0 0 13-3M12 28v-5h5"/><circle cx="18" cy="18" r="2.4" fill="${Y}" stroke="none"/>`,
  'Present continuous': `<path d="M14 11l11 7-11 7z" fill="${Y}" stroke="${Y}"/><path d="M9 14v8"/>`,
  'Present perfect': `<circle cx="18" cy="18" r="9"/><path d="M13.5 18.5l3.2 3.2 5.8-6.4" stroke="${Y}"/>`,
  'Present perfect continuous': `<path d="M12 9h12M12 27h12M13.5 9v3c0 3.5 4.5 4 4.5 6s-4.5 2.5-4.5 6v3M22.5 9v3c0 3.5-4.5 4-4.5 6s4.5 2.5 4.5 6v3"/><circle cx="18" cy="23.5" r="1.8" fill="${Y}" stroke="none"/>`,
  'Past simple': `<path d="M20 12l-8 6 8 6zM28 12l-8 6 8 6z" fill="#fff"/><path d="M9 11v14" stroke="${Y}"/>`,
  'Past continuous': `<rect x="8" y="21" width="20" height="6" rx="3" fill="${Y}" stroke="none"/><path d="M18 9v9"/>`,
  'Past perfect': `<path d="M12 16h9a5 5 0 0 1 0 10h-5"/><path d="M16 11l-5 5 5 5" stroke="${Y}"/>`,
  'Future forms': `<path d="M9 21h13M17 15l6 6-6 6" transform="translate(0 -3)"/><circle cx="26" cy="10" r="2.6" fill="${Y}" stroke="none"/>`,
  'Conditionals': `<circle cx="12" cy="11" r="2.6"/><circle cx="12" cy="25" r="2.6"/><circle cx="25" cy="14" r="2.6" stroke="${Y}"/><path d="M12 13.6v8.8M12 20c0-4 6-3 10-4.5"/>`,
  'Passive voice': `<path d="M9 14h17M22 10l4 4-4 4"/><path d="M27 23H10M14 19l-4 4 4 4" stroke="${Y}"/>`,
  'Modal verbs': `<path d="M9 12h18M9 18h18M9 24h18"/><circle cx="14" cy="12" r="2.8" fill="${Y}" stroke="none"/><circle cx="23" cy="18" r="2.8" fill="${Y}" stroke="none"/><circle cx="16" cy="24" r="2.8" fill="${Y}" stroke="none"/>`,
  'Articles': `<text x="18" y="25" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="20" fill="#fff" stroke="none">a</text><path d="M11 28h14" stroke="${Y}"/>`,
  'Prepositions': `<rect x="10" y="15" width="16" height="12" rx="2.5"/><circle cx="18" cy="10.5" r="2.8" fill="${Y}" stroke="none"/>`,
  'Reported speech': `<path d="M9 10h18v12H18l-5 5v-5H9z"/><circle cx="14" cy="16" r="1.4" fill="${Y}" stroke="none"/><circle cx="18" cy="16" r="1.4" fill="${Y}" stroke="none"/><circle cx="22" cy="16" r="1.4" fill="${Y}" stroke="none"/>`,
  'Relative clauses': `<rect x="8" y="14" width="13" height="8" rx="4"/><rect x="15" y="14" width="13" height="8" rx="4" stroke="${Y}"/>`,
  'Comparatives and superlatives': `<path d="M11 26v-6M18 26v-10" /><path d="M25 26V10" stroke="${Y}"/>`,
  'Question tags': `<path d="M13 14a5 5 0 1 1 7 4.5c-1.5.8-2 1.5-2 3"/><circle cx="18" cy="27" r="1.4" fill="${Y}" stroke="none"/>`,
  'Phrasal verbs': `<rect x="9" y="9" width="12" height="12" rx="3"/><rect x="15" y="15" width="12" height="12" rx="3" stroke="${Y}"/>`,
  'Linking words': `<circle cx="10.5" cy="18" r="3"/><circle cx="25.5" cy="18" r="3"/><path d="M14 18h8" stroke="${Y}"/>`,
  'Idioms': `<path d="M14 21c-2-1.5-3-3.5-3-6a7 7 0 0 1 14 0c0 2.5-1 4.5-3 6v2h-8z"/><path d="M15 27h6"/><circle cx="18" cy="15" r="2" fill="${Y}" stroke="none"/>`,
  'Collocations': `<circle cx="14" cy="18" r="6.5"/><circle cx="22" cy="18" r="6.5" stroke="${Y}"/>`,
  'Accounting': `<rect x="10" y="8" width="16" height="20" rx="2.5"/><path d="M14 14h8M14 18h8M14 22h4"/><rect x="18" y="20.5" width="4" height="3" rx="1" fill="${Y}" stroke="none"/>`,
  'Business English': `<rect x="9" y="14" width="18" height="12" rx="2.5"/><path d="M14 14v-2.5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2V14M9 20h18"/><rect x="16" y="18.5" width="4" height="3" rx="1" fill="${Y}" stroke="none"/>`,
};
Object.assign(TOPIC_GLYPH, GLYPHS);
for (const A of ARTICLES) if (A.glyph) TOPIC_GLYPH[A.name] = typeof A.glyph === 'function' ? A.glyph(Y) : A.glyph;
const THEME_ICONS = [
  [/doctor|hospital|body|health/i, `<path d="M15 9h6v6h6v6h-6v6h-6v-6H9v-6h6z" fill="${Y}" stroke="none"/>`],
  [/wedding|party|\bprom\b|prom and|christmas|toast/i, `<path d="M18 27s-9-5.5-9-12a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 6.5-9 12-9 12z" fill="${Y}" stroke="${Y}"/>`],
  [/hotel|rooms|home|housing/i, `<circle cx="13" cy="15" r="4.5"/><path d="M16.5 18l10 9M22 23l3-3" stroke="${Y}"/>`],
  [/shopping|clothes|money|food|cooking|restaurant/i, `<path d="M11 15h14l-1 11H12z"/><path d="M14 15v-2a4 4 0 0 1 8 0v2" stroke="${Y}"/>`],
  [/listening|stories|story|crime|overlooked/i, `<path d="M10 22v-4a8 8 0 0 1 16 0v4"/><rect x="9" y="21" width="5" height="7" rx="2" fill="${Y}" stroke="none"/><rect x="22" y="21" width="5" height="7" rx="2" fill="${Y}" stroke="none"/>`],
  [/speaking|small talk|toast|prompts|speak|debate/i, `<path d="M9 10h18v12H18l-5 5v-5H9z"/><path d="M14 16h8" stroke="${Y}"/>`],
  [/spelling|numbers|word formation|time|abc/i, `<text x="18" y="24" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="15" fill="#fff" stroke="none">Aa</text><path d="M10 28h16" stroke="${Y}"/>`],
  [/family|people|describe|job|work|countries|nationalit/i, `<circle cx="14" cy="14" r="3.5"/><circle cx="23" cy="15" r="3" stroke="${Y}"/><path d="M8 27c0-4 3-6 6-6s6 2 6 6M21 22c3 0 6 1.5 6 5"/>`],
  [/exam|preliminary|level|check|test/i, `<path d="M10 12l2 2 3-3.5M10 21l2 2 3-3.5" stroke="${Y}"/><path d="M19 13h8M19 22h8"/>`],
  [/city|uk|british|america|town|travel|trip|budapest|vacation|dispatch/i, `<circle cx="18" cy="18" r="9"/><path d="M9 18h18M18 9c-4 4-4 14 0 18M18 9c4 4 4 14 0 18" stroke="${Y}"/>`],
];

/* tense pictures: a timeline with "now" in the middle and the event drawn where it sits (past on the left, future on the right) */
const TL = (inner) => `<line x1="24" y1="104" x2="276" y2="104" stroke="#fff" stroke-opacity=".55" stroke-width="3" stroke-linecap="round"/><line x1="150" y1="92" x2="150" y2="116" stroke="${Y}" stroke-width="3" stroke-linecap="round"/><text x="150" y="136" text-anchor="middle" font-family="DM Sans,Inter,sans-serif" font-weight="700" font-size="13" fill="${Y}">now</text>${inner}`;
const dot = (x, c) => `<circle cx="${x}" cy="104" r="9" fill="${c || '#fff'}"/>`;
const TENSE_ART = {
  'Present simple': TL([100, 125, 150, 175, 200].map((x) => `<circle cx="${x}" cy="76" r="5" fill="#fff"/>`).join('') + `<circle cx="150" cy="76" r="8" fill="${Y}"/>`),
  'Present continuous': TL(`<path d="M118 64a46 46 0 0 1 64 0M128 78a30 30 0 0 1 44 0" stroke="${Y}" stroke-width="3.5" fill="none" stroke-linecap="round"/>${dot(150, Y)}`),
  'Present perfect': TL(`${dot(70)}<path d="M76 80C100 50 130 50 150 80" stroke="${Y}" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M141 72l9 9 3-12" stroke="${Y}" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${dot(150, Y)}`),
  'Present perfect continuous': TL(`<rect x="70" y="95" width="80" height="18" rx="9" fill="${Y}"/><rect x="70" y="95" width="30" height="18" rx="9" fill="#fff" opacity=".35"/>${dot(150, Y)}`),
  'Past simple': TL(`${dot(80, Y)}<circle cx="80" cy="104" r="16" fill="none" stroke="${Y}" stroke-width="2.5" stroke-opacity=".5"/>`),
  'Past continuous': TL(`<rect x="60" y="95" width="70" height="18" rx="9" fill="${Y}"/><path d="M95 60v28" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>${dot(95, '#fff')}`),
  'Past perfect': TL(`${dot(52)}${dot(106, Y)}<path d="M62 80C70 56 92 56 100 80" stroke="#fff" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-opacity=".8"/><path d="M92 74l9 8 4-11" stroke="#fff" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-opacity=".8"/>`),
  'All English tenses': TL(`${dot(70)}${dot(150, Y)}${dot(230)}<path d="M78 84C96 62 126 62 142 84M158 84c16-22 46-22 64 0" stroke="${Y}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`),
  'Past perfect continuous': TL(`<rect x="44" y="95" width="62" height="18" rx="9" fill="${Y}"/><path d="M106 60v28" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>${dot(106)}`),
  'Future continuous and future perfect': TL(`<rect x="184" y="95" width="62" height="18" rx="9" fill="${Y}"/><path d="M206 74l9 9 16-18" stroke="#fff" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${dot(215)}`),
  'Future forms': TL(`<path d="M160 104h46" stroke="${Y}" stroke-width="3.5" stroke-dasharray="2 9" stroke-linecap="round"/>${dot(230, Y)}`),
};
const GAL_BG = { tense: ['#0E1A33', '#2A4B8F'], gram: ['#16264A', '#4B4A9C'], words: ['#2B2230', '#B5674A'], theme: ['#2B1F1A', '#8A5A3B'], ...Object.fromEntries(SHELVES.map((x) => [x[0], x[5]])) };
const glyphFor = (n) => { if (TOPIC_GLYPH[n]) return TOPIC_GLYPH[n]; for (const [re, g] of THEME_ICONS) if (re.test(n)) return g; return `<path d="M10 14h14l-1.5 11a3 3 0 0 1-3 2.5h-5a3 3 0 0 1-3-2.5zM24 16h2a3 3 0 0 1 0 6h-3" fill="#C9A45C" stroke="#C9A45C"/><path d="M14 11c-1-2 1-3 0-5M19 11c-1-2 1-3 0-5" stroke="${Y}"/>`; };
const galArt = (n, kind) => {
  const [c1, c2] = GAL_BG[kind];
  const art = TENSE_ART[n] ? `<g>${TENSE_ART[n]}</g>` : `<g transform="translate(106 46) scale(2.5)" fill="none" stroke="#fff" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">${glyphFor(n)}</g>`;
  const id = 'g' + slugify(n);
  return `<svg class="gart" viewBox="0 0 300 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs><rect width="300" height="180" fill="url(#${id})"/><circle cx="270" cy="20" r="70" fill="#fff" opacity=".06"/><circle cx="20" cy="170" r="55" fill="${Y}" opacity=".07"/>${art}</svg>`;
};

/* "Read next" at the end of an article: two pictures, the same ones as in the library */
/* one shelf of the library = one colour (kind in _library.js); mixed colours on a shelf look untidy (Ondrej, 31 Dec 2026) */
const KIND = {}; for (const p of PARTS) for (const g of p.groups) for (const n of g[2]) { if (p.kind === 'tense' && !TENSE_ART[n]) throw new Error('draw a time line in TENSE_ART for ' + n); KIND[n] = p.kind; }
const kindOf = (n) => KIND[n] || 'theme';
for (const n of Object.keys(READ)) {
  const f = 'practice/' + topicFile(n), h = R(f), see = [...((ART[n] || {}).see || []), ...((TOPIC_FAQ[n] || { links: [] }).links || []).map((l) => l[0]), ...TOPIC_SECTIONS.flatMap((g) => g[2])].filter((x, i, a) => x !== n && READ[x] && a.indexOf(x) === i).slice(0, 2);
  W(f, h.replace(/<!--read-next:[^>]*-->/, see.length ? `<section class="art-next"><h2>Read next</h2>${czs('Čti dál')}<ul>${see.map((x) => `<li><a href="${topicFile(x)}"><span class="pic">${galArt(x, kindOf(x))}</span><b>${esc(x)}</b>${CZ_NAME[x] ? czs(esc(CZ_NAME[x])) : ''}<small>${READ[x]} min read</small></a></li>`).join('')}</ul></section>` : ''));
}

const TOPICS_CSS = `<style>
html body[data-sec] main.tp{max-width:1440px;margin:0 auto;padding:28px 20px 90px}
.tp .tpback,.tp .tpback:visited{font-size:14px;font-weight:600;color:#8A6A2C;text-decoration:none}
.tp .lead{font-size:18px;line-height:1.55;max-width:620px;margin:0;opacity:.85}
.tp-find{margin:24px 0 0;display:flex;align-items:center;gap:14px;flex-wrap:wrap}
html:not(.zz) body[data-sec] main.tp .tp-find input{flex:1 1 260px;max-width:380px;font:500 16px DM Sans,Inter,sans-serif;padding:10px 4px;border:0!important;border-bottom:2px solid #C9A45C!important;border-radius:0!important;background:transparent!important;color:inherit!important;outline:none;box-shadow:none}
.tp-find span{font-size:14px;opacity:.65}
/* top of the page, built like the home page (29 Dec 2026): title and search on the cream page, five books (one per level) on a dark card where home has its demo */
.lib{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,1fr);gap:48px;align-items:center;padding:20px 0 8px}
.lib-t{min-width:0}
html:not(#z):not(#z) body[data-sec] main.tp .lib h1{font:700 clamp(44px,6.2vw,84px)/1 Gelasio,Georgia,serif;margin:0 0 18px}
html:not(#z):not(#z) body[data-sec] main.tp .lib-r :is(.lib-q,.lib-n){color:#F2E6CA!important;-webkit-text-fill-color:#F2E6CA}
.lib .lead{font-size:18px;line-height:1.6;max-width:520px;opacity:.8}
html:not(#z):not(#z) body[data-sec] main.tp .lib-r .lfcz{color:#F5D98A!important;-webkit-text-fill-color:#F5D98A}
.lib .tp-find{margin:24px 0 0;position:relative;max-width:460px}
.lib .tp-find svg{position:absolute;left:20px;top:50%;width:20px;height:20px;margin-top:-10px;pointer-events:none}
html:not(#z):not(#z) body[data-sec] main.tp .lib .tp-find input{flex:1 1 100%;min-width:0;height:52px;padding:0 18px 0 50px;border:2px solid #F5C842!important;border-radius:999px!important;background:#fff!important;box-shadow:0 4px 0 #F5C842!important;color:#0E1A33!important;-webkit-text-fill-color:#0E1A33;font:500 16px "DM Sans",Inter,sans-serif}
html:not(#z):not(#z) body[data-sec] main.tp .lib .tp-find input::placeholder{color:#5A6478;-webkit-text-fill-color:#5A6478;opacity:1}
html:not(#z):not(#z) body[data-sec] main.tp .lib .tp-find input:focus-visible{outline:3px solid #F5C842;outline-offset:2px}
.lib-r{min-width:0;overflow:hidden;border:1px solid #3A4E7A;border-radius:8px;background:#13203F;box-shadow:0 12px 30px -18px rgba(0,0,0,.45)}
.lib-top{display:flex;align-items:baseline;flex-wrap:wrap;gap:2px 12px;padding:13px 18px;background:#0A1328}.lib-body{padding:30px 18px 0}
.lib-q{margin:0;font:700 18px/1.3 Gelasio,Georgia,serif}.lib-top .lfcz{margin:0!important}
.lib-s{display:flex;align-items:flex-end;gap:7px;padding:0 10px;border-bottom:10px solid #8A5A3B}
.lib-s{border-radius:0 0 4px 4px;box-sizing:border-box;min-height:234px}
html:not(#z):not(#z) body[data-sec] main.tp button.lib-b{appearance:none;flex:0 0 58px;width:58px;min-width:0;--h:var(--d);height:var(--h);margin:0;padding:12px 0 0;border:0!important;border-radius:5px 5px 0 0!important;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:10px;color:var(--t)!important;-webkit-text-fill-color:var(--t);background:linear-gradient(90deg,rgba(0,0,0,.2),transparent 16%,rgba(255,255,255,.16) 30%,transparent 46%,transparent 84%,rgba(0,0,0,.16)),var(--c)!important;box-shadow:none!important;transition:height .28s cubic-bezier(.2,.8,.3,1),filter .2s}
html:not(#z):not(#z) body[data-sec] main.tp button.lib-b b{font:700 21px/1 Gelasio,Georgia,serif;color:inherit;-webkit-text-fill-color:inherit;padding:0 0 9px;border-bottom:2px solid currentColor}
html:not(#z):not(#z) body[data-sec] main.tp button.lib-b i{writing-mode:vertical-rl;transform:rotate(180deg);font:600 13px/1 "DM Sans",Inter,sans-serif;color:inherit;-webkit-text-fill-color:inherit;white-space:nowrap}
@media (hover:hover){html:not(#z):not(#z) body[data-sec] main.tp button.lib-b:hover{height:calc(var(--h) + 8px)}}
html:not(#z):not(#z) body[data-sec] main.tp button.lib-b:focus-visible{outline:3px solid #F5C842;outline-offset:3px}
html:not(#z):not(#z) body[data-sec] main.tp .lib-s.on button.lib-b{filter:brightness(.68) saturate(.85)}
html:not(#z):not(#z) body[data-sec] main.tp .lib-s.on button.lib-b[aria-pressed=true]{filter:none;height:calc(var(--h) + 18px)}
.lib-s{overflow:visible}.lib-cup{flex:none;width:62px;height:62px;margin:0 0 -3px 6px}
.lib-n{min-height:64px;display:flex;align-items:center;flex-wrap:wrap;gap:2px 16px;font:500 15px/1.35 "DM Sans",Inter,sans-serif}
html:not(#z):not(#z) body[data-sec] main.tp .lib-n :is(a,button){appearance:none;display:inline-flex;align-items:center;min-height:40px;margin:0;padding:0!important;border:0!important;background:none!important;box-shadow:none!important;font:700 15px/1.3 "DM Sans",Inter,sans-serif;color:#F5C842!important;-webkit-text-fill-color:#F5C842;text-decoration:underline;text-underline-offset:4px;cursor:pointer}
.lib-n .lfcz{flex:1 1 100%;margin:-6px 0 14px!important}.lib-n>span[hidden]{display:none}.lib-n>span{display:contents}
html.ecb-night:not(#z):not(#z) body[data-sec] main.tp .lib .tp-find input{background:#1F3158!important;color:#F2E6CA!important;-webkit-text-fill-color:#F2E6CA}html.ecb-night:not(#z):not(#z) body[data-sec] main.tp .lib .tp-find input::placeholder{color:#AAB4CC;-webkit-text-fill-color:#AAB4CC}
.tp-sec{margin:64px 0 0}
.tp-sec h2{font:700 clamp(28px,4vw,38px)/1.1 Gelasio,Georgia,serif;margin:0}
.tp-sec>p{margin:8px 0 0;opacity:.75;font-size:16px}
.tp-sub{display:block;margin:30px 0 -6px;font:700 13px DM Sans,Inter,sans-serif;color:#8A6A2C}
.tp-sub::before{content:"\\25CF";margin-right:8px;color:#F5C842;font-size:10px;vertical-align:1px}
.tp-grp{scroll-margin-top:80px;margin:44px 0 0}.tp-sec>p+.tp-grp,.tp-sec>.lfcz+.tp-grp{margin-top:26px}
html:not(#z):not(#z) body[data-sec] main.tp .tp-grp h3{display:flex;align-items:center;gap:12px;margin:0;font:700 clamp(21px,2.4vw,26px)/1.2 Gelasio,Georgia,serif;text-transform:none;letter-spacing:0;color:inherit}
.tp-grp h3 i{flex:none;display:grid;place-items:center;width:36px;height:36px;border-radius:50%;background:#F5C842;color:#0E1A33;font:700 16px/1 "DM Sans",Inter,sans-serif}
.tp-grp h3 .lfcz{margin:2px 0 0!important}
.tp-ch{counter-reset:c;list-style:none;margin:22px 0 0;padding:6px 22px;display:grid;grid-template-columns:repeat(auto-fill,minmax(270px,1fr));gap:0 28px;border:1px solid #D9C79C;border-radius:14px}
.tp-ch li{counter-increment:c;margin:0}html:not(#z):not(#z) body[data-sec] main.tp .tp-ch a{display:block;position:relative;min-height:24px;padding:10px 0 10px 32px;font:600 16px/1.35 "DM Sans",Inter,sans-serif;color:inherit;text-decoration:none}
.tp-ch a::before{content:counter(c);position:absolute;left:0;top:10px;font-weight:700;color:#8A6A2C}.tp-ch a:hover{text-decoration:underline!important;text-underline-offset:4px}
.tp-out{margin-top:84px!important;padding-top:44px;border-top:2px solid #D9C79C}html.ecb-night .tp-ch,html.ecb-night .tp-out{border-color:#2C3F68}html.ecb-night .tp-ch a::before{color:#E2B42F}
@media (max-width:640px){.tp-grp{margin-top:34px;scroll-margin-top:70px}.tp-ch{grid-template-columns:1fr;padding:4px 16px}.tp-out{margin-top:56px!important;padding-top:32px}.tp-grp h3 i{width:32px;height:32px}}
.gal{list-style:none;padding:0;margin:22px 0 0;display:grid;grid-template-columns:repeat(auto-fill,minmax(310px,1fr));gap:34px 28px}
.gal li{margin:0}
.gal a,.gal a:visited{display:block;color:inherit;text-decoration:none;height:100%}
.gal a .pic{margin:0!important}.gal .pic{position:relative;overflow:hidden;border-radius:22px;aspect-ratio:5/3;box-shadow:0 16px 30px -22px rgba(14,26,51,.7);transition:transform .35s cubic-bezier(.2,.8,.3,1),box-shadow .35s}
.gart{display:block;width:100%;height:100%;transition:transform .5s cubic-bezier(.2,.8,.3,1)}
html:not(.zz) body[data-sec] main.tp .gal .pic .badge{color:#F5C842!important;-webkit-text-fill-color:#F5C842!important;background:rgba(14,26,51,.72)!important}.gal .badge{position:absolute;left:12px;bottom:12px;font:700 12px DM Sans,Inter,sans-serif;padding:4px 11px;border-radius:999px;background:rgba(14,26,51,.72);color:#F5C842;backdrop-filter:blur(4px)}
.gal .cap{display:block;margin:0;text-align:left;font:inherit;color:inherit;padding:14px 4px 0}
.gal .nm{display:block;font:700 22px/1.2 Gelasio,Georgia,serif}
.gal .ds{display:block;margin:6px 0 0;font-size:14.5px;line-height:1.5;opacity:.75;max-width:34ch}
.gal a:hover .pic{transform:translateY(-4px);box-shadow:0 26px 36px -24px rgba(14,26,51,.8)}
.gal a:hover .gart{transform:scale(1.05)}
.gal a:hover .nm{text-decoration:underline;text-decoration-color:#F5C842;text-decoration-thickness:3px;text-underline-offset:4px}
html:not(.zz) body[data-sec] main.tp .tp-nav{display:flex;flex-wrap:wrap;gap:10px;margin:28px 0 0;padding:0 0 6px}
html:not(#z):not(#z) body[data-sec] main.tp .tp-nav a{display:inline-flex;flex-direction:column;justify-content:center;align-items:center;min-height:48px;padding:6px 20px;border:2px solid #F5C842!important;border-radius:999px!important;background:#fff!important;box-shadow:0 4px 0 #F5C842!important;font:700 17px/1.2 "DM Sans",Inter,sans-serif;color:#0E1A33!important;-webkit-text-fill-color:#0E1A33;text-decoration:none!important;transition:transform .15s,box-shadow .15s}
@media (hover:hover){html:not(#z):not(#z) body[data-sec] main.tp .tp-nav a:hover{transform:translateY(-2px);box-shadow:0 6px 0 #F5C842!important}}
html:not(#z):not(#z) body[data-sec] main.tp .tp-nav a:active{transform:translateY(2px);box-shadow:0 2px 0 #F5C842!important}
html.ecb-night:not(#z) body[data-sec] main.tp .tp-nav a:not(#z){background:#1F3158!important;color:#F2E6CA!important;-webkit-text-fill-color:#F2E6CA}
.tp-nav .lfcz{margin:0!important;font-size:12px!important}
.tp-picks{margin:40px 0 0}
html:not(.zz) body[data-sec] main.tp .tp-picks h2{font:700 24px/1.2 Gelasio,Georgia,serif;margin:0}
.tp-picks ul{list-style:none;margin:10px 0 0;padding:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 28px}.tp-picks li{margin:0}
html:not(.zz) body[data-sec] main.tp .tp-picks a{display:block;padding:12px 0;border-top:1px solid #D9C79C;color:inherit!important;text-decoration:none!important}
.tp-picks b{display:block;font:700 19px/1.3 Gelasio,Georgia,serif}.tp-picks small{display:block;margin-top:4px;font-size:14px;opacity:.75}
html.ecb-night body[data-sec] main.tp .tp-picks a{border-color:#2C3F68}
.tp-sec{scroll-margin-top:80px}.gal .mt{display:block;margin-top:6px;font-size:13.5px;opacity:.7}
.tp-none{display:none;margin:26px 0;font-size:16px}
.tp-by{margin-top:70px;padding-top:18px;border-top:1px solid #E2D6BC}.tp-by a{margin-right:14px;font-weight:700}
html.ecb-night body[data-sec] .gal .nm{color:#F2E6CA!important}html.ecb-night body[data-sec] .gal .ds{color:#D6DEEF!important}html.ecb-night .tp-by{border-color:#2C3F68}html.ecb-night .tp-sub,html.ecb-night .tp .tpback{color:#E2B42F!important}
@media (max-width:640px){.gal{grid-template-columns:repeat(2,minmax(0,1fr));gap:22px 14px}.tp-sec{margin-top:44px}.gal .pic{border-radius:16px}.gal .nm{font-size:16px}.gal .ds{display:none}.gal .ds.tt{display:block;font-size:14px;line-height:1.35}.gal .mt{font-size:13px}.tp-sec{scroll-margin-top:70px}.tp-picks{margin-top:30px}.tp-picks ul{grid-template-columns:1fr}.tp-picks b{font-size:17px}.gal .cap{padding:10px 2px 0}html:not(.zz) body[data-sec] main.tp .gal .pic .badge{left:8px;top:8px;bottom:auto;font-size:10px!important;padding:3px 8px}}
@media (max-width:980px){.lib{gap:28px}html:not(#z):not(#z) body[data-sec] main.tp button.lib-b{flex-basis:46px;width:46px}.lib-s{gap:5px}}
@media (max-width:760px){.lib{grid-template-columns:minmax(0,1fr);gap:22px}}
@media (max-width:640px){html:not(.zz) body[data-sec] main.tp{padding-top:18px}.lib{padding:6px 0 0}html:not(#z):not(#z) body[data-sec] main.tp .lib h1{font-size:44px;margin-bottom:12px}.lib-body{padding:26px 12px 0}.lib-top{padding:12px 14px}.lib .lead{font-size:16px;line-height:1.45}.lib .tp-find{margin-top:16px}.lib-q{font-size:18px}.lib-s{min-height:220px;gap:5px;padding:0 6px}html:not(#z):not(#z) body[data-sec] main.tp button.lib-b{flex:1 1 0;width:auto;--h:var(--p);padding-top:10px;gap:8px}html:not(#z):not(#z) body[data-sec] main.tp button.lib-b b{font-size:18px;padding-bottom:7px}.lib-cup{width:44px;height:44px;margin-left:2px}
html:not(.zz) body[data-sec] main.tp .tp-nav{flex-wrap:nowrap;overflow-x:auto;margin:22px -18px 0;padding:2px 18px 8px;scrollbar-width:none}.tp-nav::-webkit-scrollbar{display:none}html:not(#z):not(#z) body[data-sec] main.tp .tp-nav a{flex:none;white-space:nowrap;font-size:15px;min-height:44px;padding:6px 16px}}
@media (prefers-reduced-motion:reduce){.gal .pic,.gart,button.lib-b{transition:none!important}}
</style>`;
{
  /* the library: one shelf per theme, every book with its question, reading time and number of exercises */
  const known = PARTS.flatMap((p) => p.groups.flatMap((g) => g[2]));
  { const twice = known.filter((n, i) => known.indexOf(n) !== i), lost = Object.keys(READ).filter((n) => !known.includes(n)); if (twice.length || lost.length) throw new Error('tools/topics/_library.js: ' + (twice.length ? 'twice: ' + twice.join(', ') : 'no place for: ' + lost.join(', '))); }
  const others = Object.keys(topicGroups).filter((n) => !known.includes(n) && topicFile(n)).sort((a, b) => a.localeCompare(b));
  const lvls = (n) => bandOf(n, '\u2013');
  const line = (n) => { if ((ART[n] || {}).title) return ART[n].title; const full = TOPIC_INTRO[n] || '', first = full.split(/(?<=\.)\s/)[0]; return cut(first.length < 60 ? full : first, 100); };
  const item = (n) => `<li data-n="${esc([n, CZ_NAME[n] || '', (ART[n] || {}).title || ''].join(' ').toLowerCase())}"><a href="${topicFile(n)}"><span class="pic">${galArt(n, kindOf(n))}${lvls(n) ? `<span class="badge">${lvls(n)}</span>` : ''}</span><span class="cap"><span class="nm">${esc(n)}</span>${CZ_NAME[n] ? czs(esc(CZ_NAME[n])) : ''}${line(n) ? `<span class="ds${(ART[n] || {}).title ? ' tt' : ''}">${esc(line(n))}</span>` : ''}<span class="mt">${READ[n] ? `${READ[n]} min read \u00b7 ` : ''}${topicGroups[n].length} exercises</span></span></a></li>`;
  const gal = (ns) => `<ul class="gal">${ns.filter(topicFile).map(item).join('')}</ul>`;
  const all = PARTS.map((p) => ({ ...p, groups: [...p.groups, ...(p.id === 'learn-better' && others.length ? [['More practice', 'Další cvičení', others]] : [])].filter((g) => g[2].some(topicFile)) }));
  const secs = all.map((p) => { const num = p.groups.length > 1, gid = (g) => `${p.id}-${slugify(g[0])}`;
    return `<section class="tp-sec${p.lib ? '' : ' tp-out'}" id="${p.id}"><h2 class="cz-skip">${esc(p.t)}</h2>${czs(esc(p.cz))}<p>${esc(p.d)}</p><p class="lfcz">${esc(p.cd)}</p>${num ? `<ol class="tp-ch tp-hide" aria-label="Chapters">${p.groups.map((g) => `<li><a href="#${gid(g)}">${esc(g[0])}${czs(esc(g[1]))}</a></li>`).join('')}</ol>` : ''}${p.groups.map((g, i) => `<div class="tp-grp"${g[0] ? ` id="${gid(g)}"` : ''}>${g[0] ? `<h3>${num ? `<i>${i + 1}</i>` : ''}<span>${esc(g[0])}${czs(esc(g[1]))}</span></h3>` : ''}${gal(g[2])}</div>`).join('\n')}</section>`; });
  const inPart = (f) => all.filter(f).flatMap((p) => p.groups.flatMap((g) => g[2])).filter(topicFile);
  const allT = inPart(() => true), nArt = inPart((p) => p.lib).filter((n) => READ[n]).length;
  const PICKS = ['Telling the time', 'Idioms', 'Present perfect', 'Collocations'].filter((n) => READ[n]);
  const BOOKS = [['A1', 172, '#F5C842', '#0E1A33'], ['A2', 184, '#E9DFC8', '#0E1A33'], ['B1', 178, '#B0552F', '#fff'], ['B2', 206, '#7FA8DC', '#0E1A33'], ['C1', 190, '#6A4BA8', '#fff']];
  const url = SITE + '/practice/topics.html', title = `English library: ${nArt} grammar and vocabulary articles with exercises \u00b7 Lesson Follow Up`;
  const desc = `${nArt} short articles on English grammar, words and everyday situations, each with free interactive exercises, A1 to C1. With Czech help. No login.`;
  const ld = { '@context': 'https://schema.org', '@graph': [{ '@type': 'CollectionPage', name: 'English library', description: desc, url, inLanguage: 'en', isAccessibleForFree: true, author: AUTHOR, publisher: PUB,
    mainEntity: { '@type': 'ItemList', itemListElement: allT.map((n, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE}/practice/${topicFile(n)}`, name: n })) } }, crumbs([['Practice', SITE + '/practice/index.html'], ['Library', url]])] };
  /* search and level together. The level comes from the label on the card ("B1", "A2\u2013B1"), so the two can never disagree. ?level=A2 keeps the choice when somebody comes back from an article */
  const script = `<script>(function(){var q=document.getElementById('tpq'),n=document.getElementById('tpn'),s=document.querySelector('.lib-s');if(!q||!s)return;var L=['A1','A2','B1','B2','C1'],lv='',bs=[].slice.call(s.querySelectorAll('.lib-b')),li=[].slice.call(document.querySelectorAll('.gal li')),g=function(i){return document.getElementById(i)};
li.forEach(function(e){var b=e.querySelector('.badge'),t=b?b.textContent.match(/[ABC][12]/g):null;e._a=t?L.indexOf(t[0]):0;e._b=t?L.indexOf(t[t.length-1]):4});
function run(){var v=q.value.trim().toLowerCase(),k=L.indexOf(lv),c=0;li.forEach(function(e){var m=(!v||e.getAttribute('data-n').indexOf(v)>=0)&&(k<0||(e._a<=k&&k<=e._b));e.style.display=m?'':'none';if(m)c++});
document.querySelectorAll('.tp-sec,.tp-grp').forEach(function(x){var any=[].some.call(x.querySelectorAll('.gal li'),function(e){return e.style.display!=='none'}),a=document.querySelector('.tp-nav a[href="#'+x.id+'"]');x.style.display=any?'':'none';if(a)a.style.display=any?'':'none'});
document.querySelector('.tp-nav').style.display=v?'none':'';document.querySelectorAll('.tp-picks,.tp-ch').forEach(function(x){x.style.display=v||lv?'none':''});n.style.display=c?'none':'block';
s.classList.toggle('on',!!lv);bs.forEach(function(b){b.setAttribute('aria-pressed',b.dataset.l===lv?'true':'false')});g('lib0').hidden=!!lv;g('lib1').hidden=!lv;g('libsee').textContent=c+(c===1?' topic':' topics')+' for '+lv+' \u2193'}
function set(l){lv=l;run();try{var u=new URL(location.href);if(l)u.searchParams.set('level',l);else u.searchParams.delete('level');history.replaceState(history.state,'',u)}catch(e){}}
q.addEventListener('input',run);bs.forEach(function(b){b.addEventListener('click',function(){set(lv===b.dataset.l?'':b.dataset.l)})});g('liball').addEventListener('click',function(){set('')});
g('libsee').addEventListener('click',function(){var x=[].filter.call(document.querySelectorAll('.tp-sec'),function(e){return e.style.display!=='none'})[0];(x||n).scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})});
var m=/[?&]level=([abc][12])/i.exec(location.search);if(m&&L.indexOf(m[1].toUpperCase())>=0)lv=m[1].toUpperCase();run()})();(function(){/* roads: a mark on the topics somebody is learning or has completed (practice/road.js) */try{var o={};JSON.parse(localStorage.getItem('lf-done')||'[]').forEach(function(x){var m=String(x).match(/^road-(.+)-(start|done)\\|/);if(m)o[m[1]]=o[m[1]]==='done'?'done':m[2]});Object.keys(o).forEach(function(k){var a=document.querySelector('.gal a[href="topic-'+k+'.html"]');if(!a)return;var b=document.createElement('span'),d=o[k]==='done';b.className='rdmark'+(d?' ok':'');b.textContent=d?'Completed \u2713':'On your road';a.querySelector('.pic').appendChild(b);if(!d)a.href+='#road'})}catch(e){}})()</script>`;
  const page = allPage
    .replace(/<title>[^<]*<\/title>[\s\S]*?<script type="application\/ld\+json">[\s\S]*?<\/script>/, head({ title, desc, url, image: SITE + '/assets/og-practice.png', ld, extra: '\n' + TOPICS_CSS }))
    .replace(/<main class="wrap allex">[\s\S]*<\/main>/, `<main class="wrap tp"><a class="tpback" href="index.html">\u2190 Practice</a><header class="lib"><div class="lib-t"><h1>The <em>library.</em></h1>${czs('Knihovna')}
<p class="lead">${nArt} short articles about English. Read one in a few minutes, then try its exercises.</p>
${czs(`${nArt} krátkých článků o angličtině. Jeden přečteš za pár minut a pak si zkusíš cvičení k němu.`)}
<div class="tp-find"><svg viewBox="0 0 20 20" fill="none" stroke="#8A6A2C" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="8.5" cy="8.5" r="6"/><path d="M13 13l5 5"/></svg><input id="tpq" type="search" placeholder="Find a topic, e.g. passive" aria-label="Find a topic" autocomplete="off"></div></div>
<div class="lib-r"><div class="lib-top"><p class="lib-q">Choose your level</p>${czs('Vyber si úroveň')}</div><div class="lib-body">
<div class="lib-s" role="group" aria-label="Choose your level">${BOOKS.map(([L, h, c, t]) => `<button type="button" class="lib-b cz-skip" data-l="${L}" aria-pressed="false" aria-label="${L}, ${LEVEL_NAME[L]}" style="--d:${h}px;--p:${h - 14}px;--c:${c};--t:${t}"><b>${L}</b><i>${LEVEL_NAME[L][0].toUpperCase() + LEVEL_NAME[L].slice(1)}</i></button>`).join('')}<img class="lib-cup" src="../assets/icons/cup.svg" width="62" height="62" alt=""></div>
<div class="lib-n" aria-live="polite"><span id="lib0">Not sure? <a href="level.html">Find your level</a>${czs('Nevíš? Zjisti svou úroveň.')}</span><span id="lib1" hidden><button type="button" id="libsee" class="cz-skip">Topics</button><button type="button" id="liball">Show all levels</button>${czs('Zobrazit všechny úrovně')}</span></div></div></div></header>
<nav class="tp-nav tp-hide" aria-label="Shelves">${all.map((p) => `<a href="#${p.id}">${esc(p.t)}${czs(esc(p.cz))}</a>`).join('')}</nav>
${PICKS.length > 2 ? `<section class="tp-picks tp-hide"><h2>Read one now</h2>${czs('Přečti si hned jeden')}<ul>${PICKS.map((n) => `<li><a href="${topicFile(n)}"><b>${esc((ART[n] || {}).title || 'When do I say \u201cI have been\u201d and when \u201cI was\u201d?')}</b><small>${esc(n)} \u00b7 ${READ[n]} min</small></a></li>`).join('')}</ul></section>` : ''}
<p class="tp-none" id="tpn">No topic found. Try another word or another level, or <a href="all.html">see all exercises</a>.</p>
${secs.join('\n')}
<p class="tp-by">Exercises by level: ${LEVELS.map((L) => `<a href="level-${L.toLowerCase()}.html">${L}</a>`).join('')}<a href="all.html">All exercises</a></p>${script}</main>`);
  W('practice/topics.html', page);
}

/* ---------- 3d. practice/how-it-works.html: what the site does, for students and teachers (23 Dec 2026) ---------- */
{
  const TOPIC_COUNT = [...keepH].filter((f) => /^topic-/.test(f)).length;
  const url = SITE + '/practice/how-it-works.html', title = 'How Lesson Follow Up works: free English exercises for students and teachers', desc = `Free interactive English exercises from A1 to C1, with Czech help, a level test and a coffee card for your streak. Teachers send exercises as links or QR codes and give homework. No login for students.`;
  const ld = { '@context': 'https://schema.org', '@graph': [{ '@type': 'AboutPage', name: 'How Lesson Follow Up works', description: desc, url, inLanguage: 'en', author: AUTHOR, publisher: PUB }, crumbs([['Practice', SITE + '/practice/index.html'], ['How the website works', url]])] };
  const hcard = (ic, title, csTitle, text, csText, href) => `<${href ? 'a href="' + href + '"' : 'div'} class="hc"><img class="hci" src="../assets/icons/${ic}.svg" alt="" width="40" height="40"><h3>${title}<span class="cs">${csTitle}</span></h3><p>${text}<span class="cs">${csText}</span></p></${href ? 'a' : 'div'}>`;
  const N_EX = N_FINISH;
  const studentCards = [
    hcard('cup', 'No login, no ads', 'Bez přihlášení a reklam', 'Open and play. Works on a phone. Light or dark, like your device.', 'Otevřete a hrajte. Funguje v mobilu. Světlý nebo tmavý podle zařízení.'),
    hcard('quiz', `${N_EX} exercises`, `${N_EX} cvičení`, '15 kinds, A1 to C1, everyday and business English.', '15 druhů, A1 až C1, běžná i business angličtina.', 'index.html'),
    hcard('search', `${TOPIC_COUNT} topics`, `${TOPIC_COUNT} témat`, 'Each one is a short article with exercises to practise it.', 'Každé je krátký článek se cvičeními na procvičení.', 'topics.html'),
    hcard('circle', 'Find your level', 'Zjistěte úroveň', 'A short test that adapts to you. Quick or accurate, A1 to C1.', 'Krátký test, který se vám přizpůsobí. Rychlý nebo přesný, A1 až C1.', 'level.html'),
    hcard('tablet', `${DIG.length} whole lessons`, `${DIG.length} celých lekcí`, 'Look like the PDF, but you click, drag and listen.', 'Vypadají jako PDF, ale klikáte, přetahujete a posloucháte.', '../digital/index.html'),
    hcard('book', 'Stories and listening', 'Příběhy a poslech', 'Tap a word to see its meaning. Recordings from easy to hard.', 'Klepněte na slovo a uvidíte význam. Nahrávky od lehkých po těžké.'),
    hcard('abc', 'Spelling and speaking', 'Pravopis a mluvení', 'Write what you hear: words, numbers, licence plates. Answer out loud.', 'Pište, co slyšíte: slova, čísla, SPZ. Odpovídejte nahlas.'),
    hcard('czech', 'Czech help', 'Česká nápověda', 'Czech under the English, on or off. Not every sentence yet.', 'Česky pod angličtinou, zapnete nebo vypnete. Zatím ne každá věta.'),
    hcard('stamp', 'Coffee card and streak', 'Kávová kartička a série', 'A bean for every exercise you finish. Saved in your browser, or everywhere with a free account.', 'Zrnko za každé dokončené cvičení. Ukládá se v prohlížeči, s bezplatným účtem všude.'),
    hcard('restart', 'My words, mistakes', 'Moje slovíčka, chyby', 'Saved words come back in time. Retry what went wrong.', 'Uložená slovíčka se vrátí včas. Zkuste znovu, co se nepovedlo.', 'review.html'),
    hcard('order', 'Start learning', 'Začněte se učit', 'On many grammar topics: exercises, the explanation, more exercises and two short repeats.', 'U mnoha gramatických témat: cvičení, vysvětlení, další cvičení a dvě krátká opakování.', 'topics.html'),
    hcard('bean', 'Word Drill', 'Word Drill', 'Ten words a round, checked three ways, until you know them.', 'Deset slov v kole, ověřená třemi způsoby, dokud je neumíte.', 'drill.html'),
    hcard('doc', 'Blog', 'Blog', 'Short answers to questions students ask, with free exercises.', 'Krátké odpovědi na otázky studentů, s bezplatnými cvičeními.', '../blog/index.html'),
  ].join('');
  const teacherCards = [
    hcard('share', 'Send an exercise', 'Pošlete cvičení', 'Every exercise has a link and a QR code. "Present" for the projector, or print it.', 'Každé cvičení má odkaz a QR kód. „Present“ pro projektor, nebo vytiskněte.'),
    hcard('playlist', 'Playlist for a goal', 'Playlist k cíli', 'Type what a student needs, tick exercises, send one link.', 'Napište, co student potřebuje, zaškrtněte cvičení, pošlete jeden odkaz.', 'playlist.html'),
    hcard('teacher', 'Give homework', 'Zadejte úkol', 'Students and groups, who did it and when, mistakes per exercise, Excel export. Free Google login.', 'Studenti a skupiny, kdo to udělal a kdy, chyby u cvičení, export do Excelu. Bezplatné přihlášení přes Google.', '../teacher.html'),
    hcard('dice', 'Play Together', 'Hrajte spolu', 'Coffee table: a class game on phones with a leaderboard. Or a race, everyone at their own pace.', 'U kávového stolu: třídní hra v mobilech s žebříčkem. Nebo závod, každý svým tempem.'),
    hcard('send', 'Share a lesson', 'Sdílejte lekci', '"Share with students" in any digital lesson sends you the results.', '„Share with students“ v každé digitální lekci vám pošle výsledky.'),
    hcard('parcel', 'Lesson packs', 'Balíčky lekcí', 'Printable lessons in the Etsy shop.', 'Tisknutelné lekce v obchodě na Etsy.', 'https://www.etsy.com/shop/ESLCoffeeBreak'),
    hcard('create', 'Made for you', 'Na zakázku', 'Tell me the problem and I make an activity or a lesson.', 'Řekněte mi problém a udělám aktivitu nebo lekci.', 'create.html'),
  ].join('');
  const page = allPage
    .replace(/<title>[^<]*<\/title>[\s\S]*?<script type="application\/ld\+json">[\s\S]*?<\/script>/, head({ title, desc, url, image: SITE + '/assets/og-practice.png', ld }))
    .replace(/<main class="wrap allex">[\s\S]*<\/main>/, `<main class="wrap allex"><p><a href="index.html">← Practice</a> · <a href="topics.html">Topics</a></p><h1>How the website works<span class="cs">Jak web funguje</span></h1><button type="button" class="czbtn" id="czbtn" aria-pressed="false">Czech help: <b>off</b></button>
<p>Lesson Follow Up is a free website with short English exercises and whole digital lessons, made by <b>Ondřej Veverka</b>, an English teacher, from the lessons he teaches every week. There are ${N_FINISH} exercises and ${DIG.length} digital lessons, from A1 (beginner) to C1 (advanced).<span class="cs">Lesson Follow Up je bezplatný web s krátkými cvičeními z angličtiny a celými digitálními lekcemi. Vytvořil ho <b>Ondřej Veverka</b>, učitel angličtiny, z hodin, které učí každý týden. Je tu ${N_FINISH} cvičení a ${DIG.length} digitálních lekcí od A1 (začátečník) po C1 (pokročilý).</span></p>
<h2>Take the tour<span class="cs">Projděte si prohlídku</span></h2>
<div class="tour"><iframe src="../start/index.html?lang=en" title="Animated tour of Lesson Follow Up" loading="lazy" allow="fullscreen"></iframe></div>
<p class="tourn">A short tour in English or Czech: everything the site offers for students and teachers. Use the big arrows, the play button or swipe. <a href="../start/index.html">Open it full page</a>.<span class="cs">Krátká prohlídka v angličtině nebo češtině: vše, co web nabízí studentům a učitelům. Použijte velké šipky, tlačítko přehrát, nebo přejeďte prstem. <a href="../start/index.html?lang=cz">Otevřít na celou stránku</a>.</span></p>
<style>.tour{margin:14px 0 6px;border-radius:14px;overflow:hidden;background:#0B1426;aspect-ratio:16/9;box-shadow:0 14px 36px -18px rgba(14,26,51,.6)}.tour iframe{display:block;width:100%;height:100%;border:0}.tourn{font-size:14px;opacity:.75}@media (max-width:640px){.tour{aspect-ratio:3/4.4}}.cs{display:none}html.cz-on .cs{display:block;margin-top:4px;padding-left:10px;border-left:3px solid #F5C842;color:#4C5B78;font-size:.93em;font-weight:400}html.cz-on .cs b{font-weight:700}.allex h1 .cs{font-size:18px;font-family:'DM Sans',sans-serif;margin-top:6px}.allex h2 .cs{font-size:16px;font-family:'DM Sans',sans-serif;margin-top:2px}.czbtn{display:inline-flex;gap:8px;margin:6px 0 4px;background:#fff;color:#0E1A33;border:1.5px solid #0E1A33;border-radius:999px;padding:7px 15px;font:700 15px 'DM Sans',sans-serif;cursor:pointer}.czbtn[aria-pressed=true]{background:#F5C842}.hcs{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:12px 0 8px}.hc,.hc:visited{display:block;background:#fff;border:2px solid #E5D9B8;border-radius:16px;padding:14px 14px 12px;color:#0E1A33;text-decoration:none}a.hc:hover{border-color:#F5C842;transform:translateY(-2px)}.hc{transition:transform .15s,border-color .15s}.hci{display:block;width:40px;height:40px;margin-bottom:8px}.allex .hc h3{font:700 18px/1.2 Gelasio,Georgia,serif;margin:0 0 4px}.hc p{margin:0;font-size:15px;line-height:1.35;color:#4C5B78}html.cz-on .hc .cs{font-size:14px;margin-top:6px}@media (min-width:760px){.hcs{grid-template-columns:repeat(3,1fr)}}@media (max-width:380px){.hc{padding:12px 10px}.allex .hc h3{font-size:16px}.hc p{font-size:14px}}.allex{overflow-wrap:anywhere}</style><script>(function(){var h=document.documentElement,b=document.getElementById('czbtn'),f=document.querySelector('.tour iframe');try{if(localStorage.getItem('lf-cz')==='1')h.classList.add('cz-on')}catch(e){}function paint(){var on=h.classList.contains('cz-on');b.setAttribute('aria-pressed',on);b.querySelector('b').textContent=on?'on':'off';var s=f.getAttribute('src').replace(/lang=(en|cz)/,'lang='+(on?'cz':'en'));if(s!==f.getAttribute('src'))f.setAttribute('src',s)}b.onclick=function(){var on=!h.classList.contains('cz-on');h.classList.toggle('cz-on',on);try{localStorage.setItem('lf-cz',on?'1':'0')}catch(e){}paint()};paint()})()</script>
<h2>For students<span class="cs">Pro studenty</span></h2>
<div class="hcs">${studentCards}</div>
<h2 id="teachers" style="scroll-margin-top:64px">For teachers<span class="cs">Pro učitele</span></h2>
<div class="hcs">${teacherCards}</div>
<h2>Is it really free?<span class="cs">Je to opravdu zdarma?</span></h2>
<p>Yes. The exercises are free to use for learning and teaching, please do not resell them. The site counts visits anonymously and uses no tracking cookies; see the <a href="../privacy.html">privacy policy</a>.<span class="cs">Ano. Cvičení jsou zdarma pro učení a výuku, prosím neprodávejte je dál. Web počítá návštěvy anonymně a nepoužívá sledovací cookies; viz <a href="../privacy.html">zásady ochrany soukromí</a>.</span></p>
<h2>Questions or a mistake in an exercise?<span class="cs">Otázka, nebo chyba ve cvičení?</span></h2>
<p>Write to <a href="mailto:onrejveverka@gmail.com">onrejveverka@gmail.com</a>.<span class="cs">Napište na <a href="mailto:onrejveverka@gmail.com">onrejveverka@gmail.com</a>. Další způsoby, jak se mnou mluvit, jsou na stránce <a href="about.html">O mně a kontakt</a>.</span></p></main>`);
  W('practice/how-it-works.html', page.replace('frame-src ', "frame-src 'self' "));
}
/* ---------- 3e. practice/about.html: about the teacher + contact (23 Dec 2026). Only facts already on the site; his own lines are still missing ---------- */
{
  const url = SITE + '/practice/about.html', title = 'Contact Ondřej Veverka, English teacher · Lesson Follow Up', desc = 'Contact Ondřej Veverka, an English teacher who offers English classes and makes Lesson Follow Up. Ask about classes, send a question or report a mistake.';
  const ld = { '@context': 'https://schema.org', '@graph': [{ '@type': 'AboutPage', name: 'Contact Ondřej Veverka', description: desc, url, inLanguage: 'en', author: AUTHOR, publisher: PUB, mainEntity: AUTHOR }, crumbs([['Practice', SITE + '/practice/index.html'], ['About and contact', url]])] };
  const M = 'mailto:onrejveverka@gmail.com';
  const page = allPage
    .replace(/<title>[^<]*<\/title>[\s\S]*?<script type="application\/ld\+json">[\s\S]*?<\/script>/, head({ title, desc, url, image: SITE + '/assets/og-practice.png', ld }))
    .replace(/<main class="wrap allex">[\s\S]*<\/main>/, `<main class="wrap allex"><p><a href="index.html">← Practice</a> · <a href="how-it-works.html">How the website works</a></p><h1>Contact</h1>${czs('Kontakt')}
<h2>Ondřej Veverka</h2>
<p>English teacher. I offer English classes.</p>${czs('Učitel angličtiny. Nabízím lekce angličtiny.')}
<p class="about-btns"><a class="about-btn" href="tel:+420736490782">Call me</a> <a class="about-btn" href="#classes">About classes</a> <a class="about-btn" href="${M}?subject=Question%20about%20Lesson%20Follow%20Up">Ask a question</a> <a class="about-btn" href="${M}?subject=Mistake%20in%20an%20exercise">Report a mistake in an exercise</a> <a class="about-btn" href="${M}?subject=Lesson%20pack">Ask about a lesson pack</a></p>${czs('Zavolat \u00b7 O lekc\u00edch · Položit dotaz · Nahlásit chybu ve cvičení · Zeptat se na balíček lekcí')}

<div id="classes" class="cls-box" hidden>
<h2>About classes</h2>${czs('O lekc\u00edch')}
<ul class="cls-list">
<li><b>Price:</b> 400 CZK for one hour.${czs('Cena: 400 K\u010d za hodinu.')}</li>
<li><b>Time:</b> up to discussion, we find what suits you.${czs('Term\u00edn: dohodou, p\u0159izp\u016fsob\u00edme se v\u00e1m.')}</li>
<li><b>Regular feedback</b> on how you are doing.${czs('Pravideln\u00e1 zp\u011btn\u00e1 vazba.')}</li>
<li><b>Regular follow-up</b> after every class.${czs('Pravideln\u00fd follow-up po lekc\u00edch.')}</li>
<li><b>Homework between lessons</b> from this website, chosen for you.${czs('Dom\u00e1c\u00ed \u00fakoly mezi hodinami z tohoto webu, vybran\u00e9 pro tebe.')}</li>
</ul>
<h3>Ask about classes</h3>${czs('Napi\u0161te mi')}
<form id="clsform" class="cls-form" autocomplete="on">
<input type="checkbox" name="botcheck" tabindex="-1" autocomplete="off" style="position:absolute;left:-9999px" aria-hidden="true">
<label>Your name<input name="name" required maxlength="80" autocomplete="name"></label>
<label>Your e-mail<input name="email" type="email" required maxlength="120" autocomplete="email"></label>
<label>Phone (optional)<input name="phone" type="tel" maxlength="30" autocomplete="tel"></label>
<label>Your message (your level, goals, best times)<textarea name="message" required rows="4" maxlength="1500"></textarea></label>
<button type="submit" class="about-btn">Send</button> <span id="clsmsg" role="status"></span>
</form>${czs('Jm\u00e9no, e-mail, telefon (nepovinn\u011b) a zpr\u00e1va: napi\u0161te mi, jakou m\u00e1te \u00farove\u0148, c\u00edle a kdy se v\u00e1m hod\u00ed. Odpov\u00edm e-mailem.')}
<p class="cls-note">Your message goes to my e-mail only. I use your address just to reply. See <a href="../privacy.html">privacy</a>.</p>
<script>(function(){var f=document.getElementById('clsform');if(!f)return;var m=document.getElementById('clsmsg');f.addEventListener('submit',function(e){e.preventDefault();if(f.botcheck.checked)return;var b=f.querySelector('button');b.disabled=true;m.textContent='Sending...';var d={access_key:'076182cf-8546-4cfe-be8f-e8f8f6f88a89',subject:'English classes: '+f.name.value,from_name:'Lesson Follow Up website',name:f.name.value,email:f.email.value,phone:f.phone.value,message:f.message.value,botcheck:''};fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(d)}).then(function(r){return r.json()}).then(function(j){if(j&&j.success){m.textContent='Thank you, I will write back soon. / D\u011bkuji, brzy se ozvu.';f.reset()}else{throw 0}}).catch(function(){m.textContent='Sending failed. Please e-mail onrejveverka@gmail.com or call +420 736 490 782.';b.disabled=false});});})();</script>
</div>
<script>(function(){var b=document.getElementById('classes'),l=document.querySelector('a[href="#classes"]');if(!b)return;function open(){b.hidden=false;b.scrollIntoView({behavior:'smooth',block:'start'})}if(l)l.addEventListener('click',function(e){e.preventDefault();if(b.hidden)open();else b.hidden=true});if(location.hash==='#classes')open()})();</script>
<p><b>Phone:</b> <a href="tel:+420736490782">+420 736 490 782</a>${czs('Telefon')}</p>
<p><b>E-mail:</b> <a href="${M}">onrejveverka@gmail.com</a></p>
<p><a href="how-it-works.html">How the website works</a> · <a href="topics.html">Topics</a> · <a href="../privacy.html">Privacy</a></p></main>`)
    .replace('</head>', '<style>.cls-list{padding-left:20px;line-height:1.7}.cls-form{display:grid;gap:12px;max-width:520px;margin:12px 0;position:relative}.cls-form label{display:grid;gap:4px;font-weight:600}.cls-form input,.cls-form textarea{font:inherit;padding:10px 12px;border:1.5px solid #D9B968;border-radius:12px;background:#FFFDF6;color:#0E1A33}.cls-note{font-size:14px}.about-btns{display:flex;flex-wrap:wrap;gap:10px;margin:14px 0}html:not(.zz) body[data-sec] main .about-btn,html:not(.zz) body[data-sec] main .about-btn:visited{display:inline-block;padding:10px 18px;border-radius:999px;background:#F5C842;color:#0E1A33!important;-webkit-text-fill-color:#0E1A33;font-weight:700;text-decoration:none;border:1.5px solid #D9B968}.about-todo{padding:14px 16px;border:1.5px dashed #C9A45C;border-radius:14px;color:#8a6d2f;background:rgba(245,200,66,.12)}</style></head>');
  W('practice/about.html', page);
}
/* ---------- 3f. worksheet pages, Play Together page for teachers, private share kit (23 Dec 2026) ---------- */
const STATIC_CSS = '\n<style>html:not(#z):not(#z) body a.wsbtn,html:not(#z):not(#z) body [data-copy]{display:inline-block;background:#F5C842!important;color:#0E1A33!important;font:700 17px DM Sans,sans-serif;padding:13px 22px;border-radius:999px;border:0;text-decoration:none;box-shadow:0 8px 18px -10px rgba(14,26,51,.6);cursor:pointer}html:not(#z):not(#z) body [data-copy]{font-size:15px;padding:9px 16px}.sp-fig img{width:min(100%,560px);height:auto;border:1.5px solid #D9B968;border-radius:10px;box-shadow:0 12px 28px -18px rgba(14,26,51,.55)}.sp-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;list-style:none;padding:0}.sp-grid a{display:block;padding:12px;border:1.5px solid #D9B968;border-radius:16px;background:#FFFDF6;color:#0E1A33;text-decoration:none}.sp-grid img{width:100%;height:auto;border-radius:8px}.sp-grid b{display:block;margin-top:8px;font:700 17px Georgia,serif}.sp-steps li{margin:6px 0}.sp-copy{display:grid;gap:8px;margin:10px 0 22px}.sp-copy textarea{font:inherit;padding:10px;border:1.5px solid #D9B968;border-radius:12px;background:#FFFDF6;min-height:96px;width:100%}.sp-row{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:6px 0}.sp-row input{flex:1 1 220px;min-width:0;font:14px monospace;padding:8px;border:1.5px solid #D9B968;border-radius:10px;background:#FFFDF6}@media(max-width:700px){.sp-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}}</style>';
const mkPage = ({ file, title, desc, body, noindex, image }) => {
  const url = `${SITE}/practice/${file}`;
  const ld = { '@context': 'https://schema.org', '@graph': [{ '@type': 'WebPage', name: title, description: desc, url, inLanguage: 'en', author: AUTHOR, publisher: PUB }, crumbs([['Practice', SITE + '/practice/index.html'], [title, url]])] };
  let hd = head({ title, desc, url, image: image || SITE + '/assets/og-practice.png', ld, extra: STATIC_CSS });
  if (noindex) hd = hd.replace('index, follow, max-image-preview:large', 'noindex, nofollow');
  W('practice/' + file, allPage.replace(/<title>[^<]*<\/title>[\s\S]*?<script type="application\/ld\+json">[\s\S]*?<\/script>/, () => hd).replace(/<main class="wrap allex">[\s\S]*<\/main>/, () => `<main class="wrap allex">${body}</main>`));
};
const WSP = [];
for (const [name, info] of Object.entries(WS_MAN)) {
  const czN = CZ_NAME[name], hub = topicFile(name); if (!czN || !hub) continue;
  const file = `worksheet-${slugify(name)}.html`;
  const png = `../assets/worksheets/${info.file}`, pdf = png.replace('.png', '.pdf'), lvl = info.level;
  const keys = (topicGroups[name] || []).filter((k) => ['gap', 'quiz', 'circle', 'write'].includes(EX[k].type)).sort((a, b) => LEVELS.indexOf(EX[a].level) - LEVELS.indexOf(EX[b].level));
  const pick = []; for (const L of LEVELS) { const k = keys.find((x) => EX[x].level === L); if (k) pick.push(k); }
  const body = `<p><a href="index.html">\u2190 Practice</a> \u00b7 <a href="worksheets.html">All worksheets</a> \u00b7 <a href="${hub}">${esc(name)} exercises</a></p>
<h1>${esc(name)} worksheet (free PDF)</h1>${czs(`Pracovn\u00ed list: ${czN}`)}
<p>A free printable ${esc(name.toLowerCase())} worksheet for English learners, level ${esc(lvl)}. Two A4 pages: sentences to complete, mistakes to correct and space for your own sentences. It has no answer key, so students check their work online with the exercises below and get the correct answer straight away.</p>
${czs('Pracovn\u00ed list ke sta\u017een\u00ed a vyti\u0161t\u011bn\u00ed zdarma. Bez \u0159e\u0161en\u00ed, studenti si odpov\u011bdi zkontroluj\u00ed ve cvi\u010den\u00edch n\u00ed\u017ee.')}
<p><a class="wsbtn" href="${pdf}" download>Download for free (PDF)</a>${czs('St\u00e1hnout zdarma')}</p>
<figure class="sp-fig"><a href="${png}"><img src="${png}" width="620" height="877" alt="${esc(name)} worksheet for ${esc(lvl)}: sentences to complete, from Lesson Follow Up"></a></figure>
<h2>How to use it</h2><ol class="sp-steps"><li>Print the PDF on A4 (two pages), or show it on the board.</li><li>Students complete ${(ART[name] || {}).text ? 'the sentences with the words from the box, then circle the right answers' : 'part A (write the verb form) and part B (circle the right answer)'}.</li><li>On page 2 they correct the mistakes and write their own sentences.</li><li>They check online with the exercises below. Free, no login, works on a phone.</li></ol>
${pick.length ? `<h2>Practise online</h2><ul>${pick.map((k) => `<li><a href="e/${k}.html">${esc(plain(EX[k].title))}</a> (${esc(EX[k].level)})</li>`).join('')}</ul>` : ''}
<p>More: <a href="${hub}">all ${esc(name)} exercises and the rule</a> \u00b7 <a href="worksheets.html">other worksheets</a> \u00b7 <a href="topics.html">all topics</a></p>`;
  mkPage({ file, title: `${name} worksheet PDF \u00b7 free printable \u00b7 Lesson Follow Up`, desc: `Free printable ${name.toLowerCase()} worksheet (${lvl}), PDF for A4. Gap-fill, circle the answer, correct the mistakes. No answers on the sheet, free online exercises to check.`, body, image: `${SITE}/assets/worksheets/${info.file}` });
  WSP.push({ name, file, png, lvl });
}
if (WSP.length) mkPage({ file: 'worksheets.html', title: 'Free English grammar worksheets (PDF) \u00b7 Lesson Follow Up', desc: 'Free printable English grammar worksheets for tenses: present simple, present continuous, present perfect, past simple, past perfect and future forms. PDF, A4, no login.', body: `<p><a href="index.html">\u2190 Practice</a> \u00b7 <a href="topics.html">All topics</a></p><h1>Free English grammar worksheets (PDF)</h1>${czs('Bezplatn\u00e9 pracovn\u00ed listy z gramatiky ke sta\u017een\u00ed')}<p>Two A4 pages for each topic, free to print for classes and self-study. No answers on the sheet: every worksheet links to online exercises where students check their work.</p><ul class="sp-grid">${WSP.map((w) => `<li><a href="${w.file}"><img src="${w.png}" width="300" height="424" loading="lazy" alt="${esc(w.name)} worksheet"><b>${esc(w.name)}</b><span>${esc(w.lvl)} \u00b7 PDF</span></a></li>`).join('')}</ul>` });
/* ---------- practice/teachers.html: the one page a new teacher lands on from the menu (26 Dec 2026) ---------- */
{
  const tc = (ic, t, ct, x, cx, href) => `<${href ? 'a href="' + href + '"' : 'div'} class="tc"><img class="tci" src="../assets/icons/${ic}.svg" alt="" width="40" height="40"><h3>${t}</h3><p>${x}</p>${czs(ct + '. ' + cx)}</${href ? 'a' : 'div'}>`;
  const cards = [
    tc('share', 'Send it in seconds', 'Poslat za pár vteřin', 'Every exercise has a link and a QR code. Press Share as homework and send the link in a message.', 'Každé cvičení má odkaz a QR kód. Stiskněte Share as homework a pošlete odkaz zprávou.'),
    tc('teacher', 'See who did it', 'Kdo to udělal', 'After you sign in: your students and groups, who did the homework and when, and the mistakes per exercise. Excel export.', 'Po přihlášení: vaši studenti a skupiny, kdo úkol udělal a kdy, a chyby u každého cvičení. Export do Excelu.', '../teacher.html'),
    tc('dice', 'Play Together', 'Hrajte spolu', 'Coffee table: a class game on the students\u2019 phones, with a leaderboard. Or everyone at their own pace.', 'U kávového stolu: třídní hra na telefonech studentů s žebříčkem. Nebo každý svým tempem.', 'quiz-live.html'),
    tc('playlist', 'Playlist for a goal', 'Playlist k cíli', 'Type what a student needs, tick exercises, send one link.', 'Napište, co student potřebuje, zaškrtněte cvičení, pošlete jeden odkaz.', 'playlist.html'),
    tc('present', 'On the board or on paper', 'Na tabuli nebo na papíře', 'Present an exercise on the projector, or print it.', 'Cvičení můžete promítnout, nebo vytisknout.'),
    tc('pdf', 'Free worksheets', 'Bezplatné pracovní listy', 'Printable PDF worksheets for the tenses, with online exercises to check.', 'Pracovní listy k tisku pro časy, s online cvičeními ke kontrole.', 'worksheets.html'),
    tc('send', 'Share a whole lesson', 'Sdílet celou lekci', '\u201cShare with students\u201d in any digital lesson sends you the results.', '\u201eShare with students\u201c v každé digitální lekci vám pošle výsledky.', '../digital/index.html'),
    tc('create', 'Made for you', 'Na zakázku', 'Tell me the problem and I make an activity or a lesson.', 'Řekněte mi problém a udělám aktivitu nebo lekci.', 'create.html'),
  ].join('');
  mkPage({ file: 'teachers.html', title: 'For English teachers: send homework, see who did it \u00b7 Lesson Follow Up', desc: `Free for English teachers: send any of ${N_FINISH} exercises as a link or QR code, see who did the homework and their mistakes, and play the class game Play Together. Students need no account.`,
    body: `<p><a href="index.html">\u2190 Practice</a> \u00b7 <a href="how-it-works.html">How the website works</a></p><h1>For teachers</h1>${czs('Pro učitele')}
<p>After the lesson, send an exercise to your student, then see who did it and where they went wrong. It is free, and your students never need an account.</p>${czs('Po hodině pošlete studentovi cvičení a pak uvidíte, kdo ho udělal a kde dělal chyby. Je to zdarma a studenti nikdy nepotřebují účet.')}
<p><a class="wsbtn" id="tsign" href="../teacher.html">Sign in as a teacher</a> <a href="index.html">Or try an exercise first</a></p><script>try{var t=JSON.parse(localStorage.getItem("lf-teacher")||"null");if(t&&t.token){var a=document.getElementById("tsign");a.textContent="Open My students";a.nextElementSibling.hidden=true}}catch(e){}</script>
<style>.tcs{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:14px 0 8px}.tc,.tc:visited{display:block;background:#fff;border:2px solid #E5D9B8;border-radius:16px;padding:14px 14px 12px;color:#0E1A33;text-decoration:none}a.tc{transition:transform .15s,border-color .15s}a.tc:hover{border-color:#F5C842;transform:translateY(-2px)}.tci{display:block;width:40px;height:40px;margin-bottom:8px}.allex .tc h3{font:700 18px/1.2 Gelasio,Georgia,serif;margin:0 0 4px}.tc p{margin:0;font-size:15px;line-height:1.35;color:#4C5B78}.tc .lfcz{font-size:14px;margin-top:6px}@media(min-width:900px){.tcs{grid-template-columns:repeat(4,1fr)}}</style>
<div class="tcs">${cards}</div>
<h2>Start in three steps</h2><ol class="sp-steps"><li><b>Sign in</b> with your Google account. The site only gets your name and e-mail address.</li><li><b>Open any exercise</b> and press Share as homework. You get a link and a QR code.</li><li><b>Students do it</b> on a phone, tablet or computer. You see the result and the mistakes.</li></ol>
${czs('Postup: přihlaste se přes Google (web dostane jen jméno a e-mail), otevřete libovolné cvičení a stiskněte Share as homework, studenti ho udělají a vy uvidíte výsledek i chyby.')}
<p>More: <a href="../privacy.html">privacy</a> \u00b7 <a href="about.html">contact</a> \u00b7 <a href="topics.html">all topics</a></p>` });
}
mkPage({ file: 'quiz-live.html', title: 'Play Together: a class game on students\u2019 phones (free) \u00b7 Lesson Follow Up', desc: 'Play Together (Coffee table) is a free game for English classes, formerly called Quiz Live. The teacher shows a code or QR on the board, students join on their phones, and a leaderboard shows points for right and fast answers.', body: `<p><a href="index.html">\u2190 Practice</a> \u00b7 <a href="how-it-works.html">How the website works</a></p><h1>Play Together</h1><p><b>Coffee table</b>: the class game, for teachers. It used to be called Quiz Live.</p>${czs('Hrajte spolu u k\u00e1vov\u00e9ho stolu: hra pro celou t\u0159\u00eddu na telefonech student\u016f. D\u0159\u00edve Quiz Live.')}
<p>Play a quick game with your whole class. Students use their own phones, you use the board. Free, and students need no account.</p>
<p><a class="wsbtn" href="live.html">Open the game (teacher)</a> <a href="join.html">Students: join a game</a></p>
<h2>How it works</h2><ol class="sp-steps"><li><b>Sign in</b> as a teacher and open Play Together.</li><li><b>Pick a quiz.</b> Any exercise with 5 or more questions works.</li><li><b>Show the code or QR</b> on the board. Students open the join page and type the 5-digit code.</li><li><b>Play.</b> You move through the questions. Right and fast answers earn up to 1000 points, and a leaderboard shows the top players.</li><li><b>Own-pace race:</b> everyone goes through the quiz at their own speed.</li></ol>
${czs('Postup: p\u0159ihlaste se jako u\u010ditel, vyberte kv\u00edz (cvi\u010den\u00ed s alespo\u0148 5 ot\u00e1zkami), uka\u017ete k\u00f3d nebo QR, studenti se p\u0159ipoj\u00ed a hraj\u00ed. Za spr\u00e1vnou a rychlou odpov\u011b\u010f a\u017e 1000 bod\u016f.')}
<h2>Good to know</h2><ul><li>Students can type their real name or a nickname.</li><li>If a student leaves the page during a question, they lose 200 points once for that question.</li><li>Answers are checked on the server. Scores are for fun, not for grades.</li><li>Games are deleted after 24 hours.</li></ul>
<p>More: <a href="topics.html">all topics</a> \u00b7 <a href="worksheets.html">free worksheets</a> \u00b7 <a href="about.html">contact</a></p>` });
{
  const tags = [['Facebook', 'facebook'], ['WhatsApp', 'whatsapp'], ['Students', 'students'], ['Teachers', 'teachers'], ['Instagram', 'instagram']];
  const pages = [['Home', 'practice/index.html'], ['Topics', 'practice/topics.html'], ['Present simple', 'practice/topic-present-simple.html'], ['Present perfect', 'practice/topic-present-perfect.html'], ['Past simple', 'practice/topic-past-simple.html'], ['Worksheets', 'practice/worksheets.html'], ['Play Together', 'practice/quiz-live.html'], ['Blog', 'blog/index.html']];
  const texts = [
    ['English: Facebook group for teachers', 'I made a free website of interactive English exercises (A1 to C1) with printable PDF worksheets for each tense and a class game, Play Together, that students play on their phones. No login for students, Czech help included. If you teach English, I would be glad to hear what you think: LINK'],
    ['English: students', 'Free English practice: short exercises for every grammar topic, with a free PDF worksheet. Works on your phone, no login. LINK'],
    ['Česky: WhatsApp studentům', 'Ahoj, tady je web s cvičeními z angličtiny zdarma: gramatika po tématech, pracovní listy ke stažení v PDF a česká nápověda. Funguje v telefonu, bez registrace. LINK'],
    ['Česky: Facebook skupina pro učitele', 'Udělal jsem web s interaktivními cvičeními z angličtiny (A1 až C1), pracovními listy v PDF ke každému času a hrou pro třídu (Play Together), kterou studenti hrají na telefonech. Zdarma, bez registrace studentů. Budu rád za zpětnou vazbu: LINK'],
    ['Instagram caption (EN)', 'Free English exercises, worksheets and a class game. Link in bio. Made by an English teacher. #english #learnenglish #englishteacher #esl'],
  ];
  const body = `<h1>Share kit (private)</h1><p>Only for Ond\u0159ej. This page is not in the sitemap and is not indexed. Links carry <code>?ref=</code> so the visit counter shows where people came from. The texts are drafts: change them before posting. Nothing here sends anything.</p>
<h2>Tagged links</h2>${pages.map(([n, p]) => `<p><b>${n}</b></p>${tags.map(([t, r]) => `<div class="sp-row"><span style="width:90px">${t}</span><input readonly value="${SITE}/${p}?ref=${r}"><button type="button" data-copy>Copy</button></div>`).join('')}`).join('')}
<h2>Draft texts (replace LINK with a link copied above)</h2>${texts.map(([t, x]) => `<div class="sp-copy"><b>${t}</b><textarea readonly>${esc(x)}</textarea><button type="button" data-copy>Copy text</button></div>`).join('')}
<script>document.addEventListener('click',function(e){var b=e.target.closest('[data-copy]');if(!b)return;var s=b.previousElementSibling;s.select();try{navigator.clipboard.writeText(s.value)}catch(x){document.execCommand('copy')}var o=b.textContent;b.textContent='Copied';setTimeout(function(){b.textContent=o},1200)})</script>`;
  mkPage({ file: 'share.html', title: 'Share kit (private) \u00b7 Lesson Follow Up', desc: 'Private page with tagged share links and draft texts.', body, noindex: true });
}
for (const f of fs.readdirSync(path.join(ROOT, 'practice'))) if (/^(level|type|topic)-.*\.html$/.test(f) && !keepH.has(f)) fs.unlinkSync(path.join(ROOT, 'practice', f));
/* Topic pages that got a new name: the old address leads to the new one. */
for (const [from, to] of [['topic-advanced-grammar.html', 'topic-inversion-and-cleft-sentences.html']]) if (!keepH.has(from) && keepH.has(to)) W('practice/' + from, `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><title>This page has moved \u00b7 Lesson Follow Up</title><meta name="robots" content="noindex"><link rel="canonical" href="https://lessonfollowup.com/practice/${to}"><meta http-equiv="refresh" content="0; url=${to}"></head><body><p>This page has moved: <a href="${to}">go to the new page</a>.</p></body></html>
`);

/* ---------- 4. sitemap.xml ---------- */
const fixed = ['practice/index.html', 'practice/topics.html', 'practice/how-it-works.html', 'practice/about.html', 'practice/all.html', 'practice/worksheets.html', 'practice/quiz-live.html', 'practice/teachers.html', 'practice/level.html', ...WSP.map((w) => 'practice/' + w.file), 'digital/index.html'].filter((p) => fs.existsSync(path.join(ROOT, p)));
const urls = [...fixed, ...HUBS.map((h) => `practice/${h.file}`), ...DIG.map((x) => `digital/l/${x.slug}.html`), ...[...keepDE].map((f) => `digital/e/${f}`), ...slugs.map((k) => `practice/e/${k}.html`)];
W('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<!-- Made by tools/seo/build.js -->\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urls.map((u) => { const wi = WS_IMAGES[u.replace(/^practice\//, '')]; return wi ? `  <url><loc>${SITE}/${u}</loc><image:image><image:loc>${wi.loc}</image:loc><image:title>${esc(wi.title)}</image:title><image:caption>${esc(wi.caption)}</image:caption></image:image></url>` : `  <url><loc>${SITE}/${u}</loc></url>`; }).join('\n')}\n</urlset>\n`);

/* ---------- 5. llms.txt: a plain map of the site for AI assistants (llmstxt.org) ---------- */
const llms = `# Lesson Follow Up (lessonfollowup.com)

> Free interactive English exercises and whole digital lessons for adult learners of English, CEFR levels A1 to C1. No login, no ads, works on a phone. Made by Ondřej Veverka, an English teacher, from the lessons he teaches every week. Some exercises have optional Czech help.

Good to know:
- Every exercise has its own page and link, which a teacher can send to a student or show as a QR code in class.
- Exercise types: ${Object.values(TYPES).join(', ')}.
- Levels: A1 beginner, A2 elementary, B1 intermediate, B2 upper-intermediate, C1 advanced. Many exercises focus on mistakes Czech speakers often make.
- Free to use for learning and teaching. Please do not resell the materials.

## Start here
- [Practice: all exercises and digital lessons](${SITE}/practice/index.html): search by topic, level or type.
- [Topics: tenses, grammar and words](${SITE}/practice/topics.html): pick a topic, each page starts with the rule.
- [All ${N_STAND} exercises as one list](${SITE}/practice/all.html): by level and topic.
- [Digital lessons](${SITE}/digital/index.html): ${DIG.length} whole interactive lessons for a projector, a shared screen or a tablet.
- [Play Together (formerly Quiz Live)](${SITE}/practice/quiz-live.html): Coffee table, a free class game. Students join on their phones, the teacher runs it on the board.

## Exercises by level, type and topic
${HUBS.map((h) => `- [${h.name}](${SITE}/practice/${h.file}): ${h.keys.length} exercises.`).join('\n')}

## Digital lessons
${DIG.map((x) => `- [${plain(x.title)}: ${plain(x.sub)}](${SITE}/digital/l/${x.slug}.html): ${plain(x.level)}. ${plain(x.summary)}`).join('\n')}

${groups.map(([L, ks]) => `## Exercises ${L}${LEVEL_NAME[L] ? ' (' + LEVEL_NAME[L] + ')' : ''}\n${ks.map((k) => `- [${plain(EX[k].title)}](${SITE}/practice/e/${k}.html): ${TYPES[EX[k].type]}${EX[k].pack ? ', ' + plain(EX[k].pack) : ''}. ${plain(EX[k].description)}`).join('\n')}`).join('\n\n')}

## Optional
- [Privacy policy](${SITE}/privacy.html): no tracking cookies.
- [Terms](${SITE}/terms.html)
`;
W('llms.txt', llms);
console.log(`exercise pages ${slugs.length}, lesson pages ${DIG.length}, sitemap urls ${urls.length}`);

/* no emoji anywhere (24 Dec 2026): the build fails when one sneaks in, see tools/check-emoji.js */
if (require('child_process').spawnSync(process.execPath, [path.join(ROOT, 'tools/check-emoji.js')], { stdio: 'inherit' }).status) process.exitCode = 1;
if(process.env.DBG)console.log(JSON.stringify(Object.keys(topicGroups).filter(topicFile).map((p)=>[p,topicGroups[p].length,topicGroups[p].filter(k=>TOPIC[k]!==p).length,!!TOPIC_CHART[p],!!TOPIC_MORE[p],!!TOPIC_STEPS[p],!!TOPIC_FAQ[p],!!TOPIC_OWN[p],blogFor(p).length,[...new Set(topicGroups[p].map(k=>EX[k].type))].join(),topicGroups[p].filter(k=>!LEVELS.includes(EX[k].level)).length,GRAMMAR_TOPICS.has(p)])).replace(/\],\[/g,'\n'));
