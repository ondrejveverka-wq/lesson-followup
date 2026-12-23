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
const playTpl = R('practice/play.html');
const ctx = { window: {} }; ctx.window.window = ctx.window; vm.createContext(ctx);
/* the Practice list (index.html) must load the same exercise files as the player, or its count goes stale (18 Dec 2026: stuck at 963) */
{ const ex = (h) => [...h.matchAll(/<script src="(exercises[^"?]*\.js)/g)].map((m) => m[1]); const idx = new Set(ex(R('practice/index.html')));
  const missing = ex(playTpl).filter((f) => f !== 'exercises-icons.js' && !idx.has(f)); if (missing.length) throw new Error('practice/index.html does not load: ' + missing.join(', ')); }
for (const s of [...playTpl.matchAll(/<script src="(exercises[^"?]*\.js)/g)].map((m) => m[1])) vm.runInContext('(function(window){' + R('practice/' + s) + '\n})(window)', ctx);
const EX = ctx.window.EXERCISES;
const TYPES = { quiz: 'Multiple choice', gap: 'Gap fill', match: 'Matching', flip: 'Flip cards', wheel: 'Spin the wheel', sort: 'Sorting', order: 'Word order', memory: 'Memory game', speak: 'Speaking', circle: 'Choose the right form', write: 'Write the sentence', dialogue: 'Conversation', listen: 'Listening', spell: 'Listen and write', story: 'Reading' };
const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1'];
const LEVEL_NAME = { A1: 'beginner', A2: 'elementary', B1: 'intermediate', B2: 'upper-intermediate', C1: 'advanced' };
const slugs = Object.keys(EX).filter((k) => /^[a-z0-9-]+$/.test(k) && !/^ai-/.test(k) && TYPES[EX[k].type]);
/* a small list for the teacher page ("Give homework": search, filter, preview): id, title, level, type, pack, short description */
W('practice/catalog.json', JSON.stringify(slugs.map((k) => ({ i: k, t: plain(EX[k].title || k), l: EX[k].level || '', y: TYPES[EX[k].type], p: EX[k].pack || '', d: cut(plain(EX[k].description || ''), 90) }))));

const dctx = { window: {} }; dctx.window.window = dctx.window; vm.createContext(dctx);
vm.runInContext('(function(window){' + R('digital/catalog.js') + '\n})(window)', dctx);
const DIG = (dctx.window.DIGITAL || []).filter((x) => /^[a-z0-9-]+$/.test(x.slug) && fs.existsSync(path.join(ROOT, 'digital/lessons', x.slug + '.js')));
for (const x of DIG) { try { vm.runInContext('(function(window){' + R('digital/lessons/' + x.slug + '.js') + '\n})(window)', dctx); } catch (e) { /* lesson file that needs a browser: catalog data is enough */ } }
const LES = dctx.window.LESSONS || {};

/* ---------- exercise text that can be read without scripts ---------- */
function itemsOf(e) {
  const out = [], add = (s) => { s = plain(s); if (s) out.push(s); };
  switch (e.type) {
    case 'match': case 'memory': (e.pairs || []).forEach((p) => add(p[0] + ' – ' + p[1])); break;
    case 'flip': (e.cards || []).forEach((c) => add(c[0])); break;
    case 'quiz': (e.items || []).forEach((i) => add(i.q + (i.options ? ' (' + i.options.map(plain).join(' / ') + ')' : ''))); break;
    case 'gap': case 'circle': (e.items || []).forEach((i) => add(typeof i === 'string' ? i : i.text)); break;
    case 'wheel': (e.items || []).forEach((i) => add(typeof i === 'string' ? i : i.text || i.q)); break;
    case 'sort': (e.categories || []).forEach((c) => add(c.name + ': ' + (c.items || []).map(plain).join(', '))); break;
    case 'write': (e.items || []).forEach((i) => add((i.sign ? i.sign + ' ' : '') + (i.prompt || i.text || ''))); break;
    case 'speak': (e.prompts || []).forEach((p) => add(Array.isArray(p) ? p[0] : p)); break;
    case 'dialogue': (e.lines || []).forEach((l) => add(l[0] + ': ' + l[1])); break;
    case 'listen': if (e.before) add(e.before); break;
    case 'spell': if (e.instructions) add(e.instructions); (e.examples || []).forEach((x) => add('Example: ' + x)); ((e.gen && e.gen.frames) || []).slice(0, 6).forEach((f) => add(f.replace(/\{code\}/g, '…').replace(/\{name\}/g, '…'))); break;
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
  ['Past simple', /past simple|was, were|was \/ were|regular and irregular|^step by step: was/i],
  ['Present continuous', /present continuous/i],
  ['Present simple', /present simple|do, does|he \/ she \/ it|be or do|adverbs of frequency/i],
  ['Conditionals', /conditional|if alternatives|wish, if only|unless/i],
  ['Passive voice', /passive|is said that/i],
  ['Modal verbs', /modal|can, can.t|can \/ can.t|must, might|have to|needn.t|would rather/i],
  ['Future forms', /future|going to|will and/i],
  ['Articles', /^articles|a \/ an|a, the or nothing/i],
  ['Prepositions', /^prepositions|in, on, at|words \+ prepositions/i],
  ['Reported speech', /reported speech/i],
  ['Relative clauses', /relative clauses/i],
  ['Comparatives and superlatives', /comparing adjectives|comparatives|superlatives/i],
  ['Question tags', /question tags/i],
  ['Phrasal verbs', /phrasal verbs/i],
  ['Linking words', /linking words|conjunctions|discourse markers|contrast:/i],
  ['Business English', /business english|negotiat/i],
  ['Idioms', /idioms/i],
  ['Collocations', /collocations/i],
];
/* the ones that read badly as a topic in Google, or are a story or game rather than a topic: no hub page, no topic prefix */
const NOHUB = /yes, but only|where are my keys|english games|made for you|a2 level check|students logistics|just a minute/i;
const GRAMMAR_TOPICS = new Set(TOPICS.map((t) => t[0]).filter((n) => !/^(Business English|Idioms|Collocations|Phrasal verbs|Linking words)$/.test(n)));
const topicOf = (k) => { const e = EX[k], text = [e.pack || '', plain(e.title), k.startsWith('pp-') ? 'pp-' : ''].join(' ');
  for (const [n, re] of TOPICS) if (re.test(e.pack || '') || re.test(plain(e.title)) || (n === 'Present perfect' && k.startsWith('pp-'))) return n;
  return e.pack && !NOHUB.test(e.pack) ? plain(e.pack) : ''; };
const TOPIC = {}; slugs.forEach((k) => { TOPIC[k] = topicOf(k); });
const topicGroups = {}; slugs.forEach((k) => { if (TOPIC[k]) (topicGroups[TOPIC[k]] = topicGroups[TOPIC[k]] || []).push(k); });
const slugify = (t) => plain(t).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
const topicFile = (n) => (topicGroups[n] && topicGroups[n].length >= 4 && slugify(n) ? `topic-${slugify(n)}.html` : '');
const levelFile = (L) => (LEVELS.includes(L) ? `level-${L.toLowerCase()}.html` : '');
const typeFile = (t) => (slugs.filter((k) => EX[k].type === t).length >= 5 ? `type-${slugify(TYPES[t])}.html` : '');
/* a short plain-English rule for the main grammar topics: shown on the exercise page and the topic page, and the sentence a search engine or chatbot can quote */
const TOPIC_INTRO = {
  'Present perfect': 'The present perfect (have / has + past participle) links the past to now. We use it for life experience (I have been to Italy), for something that started in the past and continues (I have lived here for ten years) and for finished actions with a result now (I have lost my keys). We do not use it with a finished time such as yesterday or in 2019: there we use the past simple.',
  'Present perfect continuous': 'The present perfect continuous (have / has been + -ing) shows an activity that started in the past and is still going on or has just stopped, and it stresses how long: I have been waiting for an hour.',
  'Past perfect': 'The past perfect (had + past participle) shows an action that happened before another moment in the past: when I arrived, the film had already started.',
  'Past simple': 'The past simple describes finished actions at a finished time: I visited Prague last year. Regular verbs end in -ed (worked); irregular verbs change (went, saw, had). Questions and negatives use did / didn\u2019t + the base verb: Did you see it? I didn\u2019t go.',
  'Present simple': 'The present simple is for habits, routines and facts: I work in Brno. She works in Brno. With he / she / it the verb takes -s, and questions and negatives use do / does: Does she work here? He doesn\u2019t work here.',
  'Present continuous': 'The present continuous (am / is / are + -ing) describes what is happening now or around now, and fixed plans: I am reading. We are meeting at six.',
  'Conditionals': 'Conditionals use if. Zero: if + present, present (facts). First: if + present, will (real future). Second: if + past, would (unreal now). Third: if + past perfect, would have (unreal past).',
  'Passive voice': 'The passive (be + past participle) puts the action or the object first: The window was broken. We use it when the person who did the action is unknown or not important.',
  'Modal verbs': 'Modal verbs (can, could, should, must, might, would) are followed by the base verb and do not add -s: She can swim. You should rest. They show ability, advice, obligation, permission and possibility.',
  'Future forms': 'Use will for decisions at the moment of speaking and predictions, going to for plans and for things we can see are about to happen, and the present continuous for fixed arrangements.',
  'Articles': 'Use a / an for one of many or when we first mention something, the when both speaker and listener know which one, and no article for general plurals and uncountable nouns: I like music.',
  'Prepositions': 'Prepositions show time, place and direction. For time: at a time (at six), on a day (on Monday), in a month or year (in May, in 2019). For place: at a point, in a space, on a surface.',
  'Reported speech': 'In reported speech the tense usually moves one step back: \u201CI am tired\u201D becomes She said she was tired. Pronouns and time words change as well (today becomes that day).',
  'Relative clauses': 'Relative clauses add information about a noun: who for people, which for things, that for both, where for places, whose for possession. The man who lives next door is a doctor.',
  'Comparatives and superlatives': 'Short adjectives add -er / -est (taller, the tallest); longer ones use more / the most (more interesting, the most interesting). Irregular: good, better, the best.',
  'Question tags': 'A question tag is a short question at the end of a sentence to check or agree. A positive sentence gets a negative tag and the other way round: You like coffee, don\u2019t you? She isn\u2019t here, is she?',
};

/* extra teaching text for the biggest topics: examples, signal words and the mistakes Czech speakers make (real, well-known ones) */
const TOPIC_MORE = {
  'Present perfect': { signals: 'Words that often go with it: ever, never, already, yet, just, since, for, so far, recently.', examples: ['I have never been to Scotland.', 'She has lived in Brno since 2019.', 'Have you finished yet?'], czech: ['Czech speakers often say \u201CI live here since 2019\u201D. In English we need the present perfect: I have lived here since 2019.', 'Do not use it with a finished time: \u201CI have seen him yesterday\u201D is wrong. Say: I saw him yesterday.'], vs: 'Past simple or present perfect? Ask: is the time finished and named (yesterday, in 2019)? Use the past simple. Is the time not named, or does it still go on to now? Use the present perfect.' },
  'Present simple': { signals: 'Words that often go with it: always, usually, often, sometimes, never, every day, on Mondays.', examples: ['I work in Brno.', 'She doesn\u2019t drink coffee.', 'Does he live here?'], czech: ['Do not forget the -s with he / she / it: \u201CShe work here\u201D is wrong, say She works here.', 'Questions need do / does: \u201CYou like coffee?\u201D is only spoken English, in writing say Do you like coffee?'] },
  'Past simple': { signals: 'Words that often go with it: yesterday, last week, in 2019, two days ago, when I was a child.', examples: ['We visited Prague last year.', 'I didn\u2019t see him.', 'Did you go to the party?'], czech: ['After did / didn\u2019t the verb goes back to the base form: \u201CDid you went?\u201D is wrong, say Did you go?', 'Learn the common irregular verbs in groups (go\u2013went, see\u2013saw, buy\u2013bought).'] },
  'Conditionals': { signals: 'Check the tense in the if-part first: present = zero or first, past = second, past perfect = third.', examples: ['If you heat ice, it melts. (zero)', 'If it rains, we will stay at home. (first)', 'If I had more time, I would learn Italian. (second)', 'If I had known, I would have called. (third)'], czech: ['Do not put will after if: \u201CIf it will rain\u201D is wrong, say If it rains.', 'In the second conditional we say If I were / If I was, not \u201CIf I would be\u201D.'] },
};

/* ---------- 1. one page per exercise ---------- */
/* The page carries plain text for Google and AI search; the app replaces it once its scripts have loaded.
   Hide that text from the first paint when JavaScript runs, so visitors never see it flash (10 Dec 2026).
   Without JavaScript (and for crawlers reading the HTML) the text stays. */
const NOFLASH = '<script>document.documentElement.classList.add(\'seo-js\')</script><style>.seo-js .seo-static{display:none}</style>';
const SEOMORE_CSS = '\n<style>.seo-more{max-width:760px;margin:10px auto 40px;padding:0 16px;line-height:1.55;font-size:15px}.seo-more nav{font-size:13px;opacity:.75;margin-bottom:8px}.seo-more h2{font:700 20px/1.25 Gelasio,Georgia,serif;margin:10px 0}.seo-more details{margin:10px 0}.seo-more summary{cursor:pointer;font-weight:700}.seo-more ol{padding-left:20px}.seo-more a{text-decoration:underline}</style>';
const GEN = '<!-- Made by tools/seo/build.js from practice/play.html. Do not edit: change play.html or the exercise, then run the build. -->';
if (!/<div class="wrap" id="app"><\/div>/.test(playTpl) || !/<script>startPlayer\(\)<\/script>/.test(playTpl)) throw new Error('play.html changed shape: update tools/seo/build.js');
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
  const more = `<section class="wrap seo-more" aria-label="About this exercise"><nav aria-label="Breadcrumb"><a href="index.html">Practice</a> \u203a ${topicFile(TOPIC[k]) ? `<a href="${topicFile(TOPIC[k])}">${esc(TOPIC[k])}</a> \u203a ` : ''}${esc(plain(e.title))}</nav>
<h2>${esc(TOPIC[k] && GRAMMAR_TOPICS.has(TOPIC[k]) ? TOPIC[k] + ' exercise' : 'About this exercise')}: ${esc(plain(e.title))}</h2>
<p>${esc(lvl(e))}${LEVEL_NAME[e.level] ? ' (' + LEVEL_NAME[e.level] + ')' : ''} · ${esc(TYPES[e.type].toLowerCase())}. ${esc(plain(e.description))} Free, no login, works on a phone. Teachers: share the link with your students or show the QR code in class.</p>${rule ? `\n<p><b>The rule in short.</b> ${esc(rule)}</p>` : ''}
<p>More: ${hubLinks.join(' · ')}</p>${related.length ? `\n<p>Related: ${related.map((x) => `<a href="e/${x}.html">${esc(plain(EX[x].title))} (${esc(EX[x].level || '')})</a>`).join(' · ')}</p>` : ''}</section>`;
  let h = playTpl
    .replace('<meta charset="utf-8">', `<meta charset="utf-8">\n${GEN}\n<base href="../">\n${NOFLASH}`)
    .replace(/<meta name="robots"[^>]*>\n?/, '')
    .replace(/<title>[^<]*<\/title>/, head({ title, desc, url, image: ogImg(e.type), ld, extra: SEOMORE_CSS }))
    .replace('<div class="wrap" id="app"></div>', body + '\n' + more)
    .replace('<script>startPlayer()</script>', `<script>window.EX_SLUG=${json(k)};document.getElementById('app').innerHTML='';startPlayer()</script>`);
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

/* remove pages of exercises or lessons that no longer exist */
for (const [dir, keep] of [['practice/e', keepE], ['digital/l', keepL]]) for (const f of fs.readdirSync(path.join(ROOT, dir))) if (f.endsWith('.html') && !keep.has(f)) fs.unlinkSync(path.join(ROOT, dir, f));

/* ---------- 3. practice/all.html: every exercise as a plain list ---------- */
const groups = LEVELS.map((L) => [L, slugs.filter((k) => EX[k].level === L)]).filter((g) => g[1].length);
const other = slugs.filter((k) => !LEVELS.includes(EX[k].level)); if (other.length) groups.push(['Mixed levels', other]);
const listHtml = groups.map(([L, ks]) => {
  const packs = {}; ks.forEach((k) => { const p = plain(EX[k].pack || TYPES[EX[k].type]); (packs[p] = packs[p] || []).push(k); });
  return `<section id="${L.toLowerCase().replace(/\s+/g, '-')}"><h2>${esc(L)}${LEVEL_NAME[L] ? ' · ' + LEVEL_NAME[L] : ''} <small>${ks.length} exercises</small></h2>\n` +
    Object.keys(packs).sort((a, b) => a.localeCompare(b)).map((p) => `<h3>${esc(p)}</h3><ul>${packs[p].map((k) => `<li><a href="e/${k}.html">${esc(plain(EX[k].title))}</a> <span>${esc(TYPES[EX[k].type])}. ${esc(plain(EX[k].description))}</span></li>`).join('')}</ul>`).join('\n') + '</section>';
}).join('\n');
const allUrl = SITE + '/practice/all.html', allTitle = `All ${slugs.length} free English exercises, A1 to C1 · Lesson Follow Up`;
const allDesc = `Every interactive English exercise on Lesson Follow Up in one list: ${slugs.length} free grammar, vocabulary, speaking and listening exercises for adult learners from A1 to C1. No login.`;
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
<p>${slugs.length} interactive exercises for adult learners, by level and topic. Each one is free, needs no login and works on a phone. Made by Ondřej Veverka, an English teacher, from his own lessons. There are also <a href="../digital/index.html">${DIG.length} whole digital lessons</a>.</p>
<p class="jump">${groups.map(([L]) => `<a href="#${L.toLowerCase().replace(/\s+/g, '-')}">${esc(L)}</a>`).join('')}</p>
${listHtml}</main>`)
  .replace(/<script src="(exercises|vocab|app|story)[^"]*"><\/script>\n?/g, '').replace(/<script src="\.\.\/assets\/qr[^"]*"><\/script>/g, '').replace('<script>startPlayer()</script>\n', '');

/* ---------- 3b. hub pages: one page per level, per exercise type and per topic, for searches like "A2 gap fill exercises" ---------- */
const HUBS = [];
LEVELS.forEach((L) => { const ks = slugs.filter((k) => EX[k].level === L); if (ks.length >= 3) HUBS.push({ file: `level-${L.toLowerCase()}.html`, h1: `Free ${L} English exercises (${LEVEL_NAME[L]})`, name: `${L} English exercises`, keys: ks,
  title: `${ks.length} free ${L} English exercises (${LEVEL_NAME[L]}) · Lesson Follow Up`, desc: `${ks.length} free interactive ${L} (${LEVEL_NAME[L]}) English exercises for adults: grammar, vocabulary, listening and speaking. No login, works on a phone.` }); });
Object.keys(TYPES).forEach((t) => { const ks = slugs.filter((k) => EX[k].type === t); if (ks.length >= 5) HUBS.push({ file: `type-${slugify(TYPES[t])}.html`, h1: `Free English exercises: ${TYPES[t].toLowerCase()}`, name: `${TYPES[t]} exercises`, keys: ks,
  title: `${ks.length} free English ${TYPES[t].toLowerCase()} exercises, A1 to C1 · Lesson Follow Up`, desc: `${ks.length} free interactive English ${TYPES[t].toLowerCase()} exercises for adult learners, A1 to C1. No login, works on a phone.` }); });
Object.keys(topicGroups).forEach((p) => { const ks = topicGroups[p], f = topicFile(p), g = GRAMMAR_TOPICS.has(p); if (f) HUBS.push({ file: f, h1: g ? `${p} exercises` : `Free English exercises: ${p}`, name: `${p} exercises`, keys: ks, intro: TOPIC_INTRO[p] || '',
  title: g ? `${p} exercises: ${ks.length} free, A1 to C1 \u00b7 Lesson Follow Up` : `${p}: ${ks.length} free English exercises \u00b7 Lesson Follow Up`, desc: g ? `${ks.length} free ${p.toLowerCase()} exercises for learners and teachers, with a short rule. No login, works on a phone.` : `${ks.length} free interactive English exercises on ${p}, for adult learners. No login, works on a phone.` }); });
const browse = `<p class="jump">Browse by: ${LEVELS.filter((L) => HUBS.some((h) => h.file === 'level-' + L.toLowerCase() + '.html')).map((L) => `<a href="level-${L.toLowerCase()}.html">${L} exercises</a>`).join('')}${HUBS.filter((h) => /^type-/.test(h.file)).map((h) => `<a href="${h.file}">${esc(h.name)}</a>`).join('')}</p>`;
W('practice/all.html', allPage.replace('<p class="jump">', browse + '\n<p class="jump">'));

const TOPIC_SECTIONS = [
  ['Tenses', 'Present, past and future: how to form them and when to use them.', ['Present simple', 'Present continuous', 'Present perfect', 'Present perfect continuous', 'Past simple', 'Past perfect', 'Future forms']],
  ['Grammar', 'The rules that make sentences correct.', ['Conditionals', 'Passive voice', 'Modal verbs', 'Articles', 'Prepositions', 'Reported speech', 'Relative clauses', 'Comparatives and superlatives', 'Question tags']],
  ['Words and phrases', 'Vocabulary that sounds natural.', ['Phrasal verbs', 'Linking words', 'Idioms', 'Collocations', 'Business English']],
];
const keepH = new Set();
for (const H of HUBS) {
  const url = `${SITE}/practice/${H.file}`;
  const ld = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'CollectionPage', name: H.h1, description: H.desc, url, inLanguage: 'en', isAccessibleForFree: true, author: AUTHOR, publisher: PUB,
      mainEntity: { '@type': 'ItemList', numberOfItems: H.keys.length, itemListElement: H.keys.map((k, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE}/practice/e/${k}.html`, name: plain(EX[k].title) })) } },
    crumbs([['Practice', SITE + '/practice/index.html'], ['All exercises', allUrl], [H.name, url]]) ] };
  const M = TOPIC_MORE[H.name.replace(/ exercises$/, '')] || null;
  const byL = LEVELS.map((L) => [L, H.keys.filter((k) => EX[k].level === L).sort((a, b) => plain(EX[a].title).localeCompare(plain(EX[b].title)))]).filter((g) => g[1].length);
  const rest = H.keys.filter((k) => !LEVELS.includes(EX[k].level));
  if (rest.length) byL.push(['Mixed levels', rest]);
  const sections = byL.map(([L, ks]) => `<h2>${esc(L)}${LEVEL_NAME[L] ? ' <small>' + LEVEL_NAME[L] + '</small>' : ''}</h2><ul>${ks.map((k) => `<li><a href="e/${k}.html">${esc(plain(EX[k].title))}</a> <span>${esc(TYPES[EX[k].type])}. ${esc(plain(EX[k].description))}</span></li>`).join('')}</ul>`).join('\n');
  const topicName = H.name.replace(/ exercises$/, '');
  const relatedT = TOPIC_SECTIONS.flatMap((g) => g[2]).filter((n) => n !== topicName && topicFile(n)).slice(0, 40);
  const first = [...H.keys].sort((a, b) => LEVELS.indexOf(EX[a].level) - LEVELS.indexOf(EX[b].level))[0];
  const moreHtml = M ? `<div class="tmore"><h2>Examples</h2><ul>${M.examples.map((x) => `<li>${esc(x)}</li>`).join('')}</ul><p>${esc(M.signals)}</p>${M.vs ? `<p>${esc(M.vs)}</p>` : ''}<h2>Mistakes Czech speakers often make</h2><ul>${M.czech.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>` : '';
  const page = allPage
    .replace(/<title>[^<]*<\/title>[\s\S]*?<script type="application\/ld\+json">[\s\S]*?<\/script>/, head({ title: H.title, desc: H.desc, url, image: SITE + '/assets/og-practice.png', ld, extra: '\n<style>.allex .tmore{background:rgba(201,164,92,.14);border-radius:14px;padding:6px 20px 14px;margin:18px 0}.allex .tmore h2{font-size:20px;margin:16px 0 4px}.allex .go{display:inline-block;background:#F5C842;color:#0E1A33;font-weight:700;padding:10px 18px;border-radius:999px;text-decoration:none;margin:8px 0}</style>' }))
    .replace(/<main class="wrap allex">[\s\S]*<\/main>/, `<main class="wrap allex"><p><a href="index.html">← Practice</a> · <a href="topics.html">All topics</a> · <a href="all.html">All exercises</a></p><h1>${esc(H.h1)}</h1>
${H.intro ? `<p>${esc(H.intro)}</p>\n` : ''}${first ? `<p><a class="go" href="e/${first}.html">Start with: ${esc(plain(EX[first].title))} (${esc(EX[first].level)})</a></p>\n` : ''}${moreHtml}
<p>${H.keys.length} interactive exercises, free, no login, works on a phone. Made by Ondřej Veverka, an English teacher, from his own lessons. Teachers can send any exercise to students as a link or a QR code.</p>
${sections}
<p>Other topics: ${relatedT.map((n) => `<a href="${topicFile(n)}">${esc(n)}</a>`).join(' · ')}</p>
<p>By level: ${LEVELS.map((L) => `<a href="level-${L.toLowerCase()}.html">${L}</a>`).join(' · ')} · <a href="all.html">everything</a></p></main>`);
  W(`practice/${H.file}`, page); keepH.add(H.file);
}

/* ---------- 3c. practice/topics.html: the page behind the "Topics" pill. A calm index, like the contents page of a grammar book (23 Dec 2026) ---------- */
const TOPICS_CSS = `<style>
html body[data-sec] main.tp{max-width:900px;margin:0 auto;padding:34px 16px 70px}
.tp .tpback,.tp .tpback:visited{font-size:14px;font-weight:600;color:#8A6A2C;text-decoration:none}
html:not(.zz) body[data-sec] main.tp h1{font:700 clamp(36px,6vw,56px)/1.05 Gelasio,Georgia,serif;margin:14px 0 10px}
.tp .lead{font-size:17px;line-height:1.55;max-width:600px;margin:0;opacity:.85}
.tp-find{margin:22px 0 4px;display:flex;align-items:center;gap:14px;flex-wrap:wrap}
html:not(.zz) body[data-sec] main.tp .tp-find input{flex:1 1 260px;max-width:380px;font:500 16px DM Sans,Inter,sans-serif;padding:10px 4px;border:0!important;border-bottom:2px solid #C9A45C!important;border-radius:0!important;background:transparent!important;color:inherit!important;outline:none;box-shadow:none}
html:not(.zz) body[data-sec] main.tp .tp-find input:focus{border-bottom-color:#E2B42F!important}
.tp-find span{font-size:14px;opacity:.65}
.tp-sec{margin:44px 0 0}
.tp-sec h2{font:700 27px/1.15 Gelasio,Georgia,serif;margin:0;padding-bottom:8px;border-bottom:2px solid #0E1A33}
.tp-sec>p{margin:8px 0 0;opacity:.75;font-size:15px}
.tp-sub{display:block;margin:22px 0 2px;font:700 13px DM Sans,Inter,sans-serif;color:#8A6A2C;letter-spacing:.01em}
.tp-sub::before{content:"\\25CF";margin-right:8px;color:#F5C842;font-size:10px;vertical-align:1px}
.idx{list-style:none;padding:0;margin:6px 0 0;column-count:2;column-gap:44px}
.idx li{break-inside:avoid;margin:0;padding:9px 0 10px;border-bottom:1px solid #E2D6BC}
.idx a,.idx a:visited{display:flex;align-items:baseline;gap:8px;color:inherit;text-decoration:none}
.idx .nm{font:700 18px/1.25 Gelasio,Georgia,serif}
.idx .ld{flex:1;border-bottom:1.5px dotted #C9A45C;transform:translateY(-4px);min-width:16px}
.idx .mt{font:500 13px DM Sans,Inter,sans-serif;color:#8A6A2C;white-space:nowrap;font-variant-numeric:tabular-nums}
.idx .ds{display:block;margin:3px 0 0;font-size:13.5px;line-height:1.45;opacity:.72}
.idx a:hover .nm{text-decoration:underline;text-decoration-color:#F5C842;text-decoration-thickness:3px;text-underline-offset:3px}
.idx li:hover{background:linear-gradient(90deg,rgba(245,200,66,.12),transparent)}
.tp-none{display:none;margin:26px 0;font-size:16px}
.tp-by{margin-top:44px;padding-top:16px;border-top:1px solid #E2D6BC}.tp-by a{margin-right:14px;font-weight:700}
html.ecb-night body[data-sec] .idx .nm{color:#F2E6CA!important}html.ecb-night .tp-sec h2{border-bottom-color:#F2E6CA}html.ecb-night .idx li,html.ecb-night .tp-by{border-color:#2C3F68}html.ecb-night .idx .mt,html.ecb-night .tp-sub,html.ecb-night .tp .tpback{color:#E2B42F!important}
@media (max-width:640px){.idx{column-count:1}.tp-sec h2{font-size:24px}}
</style>`;
{
  const used = new Set(TOPIC_SECTIONS.flatMap((g) => g[2]));
  const others = Object.keys(topicGroups).filter((n) => !used.has(n) && topicFile(n)).sort((a, b) => a.localeCompare(b));
  const row = (n) => { const ks = topicGroups[n], ls = LEVELS.filter((L) => ks.some((k) => EX[k].level === L)); const full = (TOPIC_INTRO[n] || ''), first = full.split(/(?<=\.)\s/)[0], intro = first.length < 60 ? full : first;
    return `<li data-n="${esc(n.toLowerCase())}"><a href="${topicFile(n)}"><span class="nm">${esc(n)}</span><span class="ld"></span><span class="mt">${ks.length} exercises${ls.length ? ' \u00b7 ' + ls[0] + (ls.length > 1 ? '\u2013' + ls[ls.length - 1] : '') : ''}</span></a>${intro ? `<span class="ds">${esc(cut(intro, 130))}</span>` : ''}</li>`; };
  const TENSE_SUBS = [['Now', ['Present simple', 'Present continuous']], ['Past and now together', ['Present perfect', 'Present perfect continuous']], ['The past', ['Past simple', 'Past perfect']], ['The future', ['Future forms']]];
  const sec = (t, d, inner) => `<section class="tp-sec"><h2>${esc(t)}</h2><p>${esc(d)}</p>${inner}</section>`;
  const list = (ns) => `<ul class="idx">${ns.filter(topicFile).map(row).join('')}</ul>`;
  const g2 = TOPIC_SECTIONS[1], g3 = TOPIC_SECTIONS[2];
  const secs = [sec('Tenses', 'Present, past and future: how to form them and when to use them.', TENSE_SUBS.map(([l, ns]) => ns.some(topicFile) ? `<span class="tp-sub">${esc(l)}</span>${list(ns)}` : '').join('')),
    sec(g2[0], g2[1], list(g2[2])), sec(g3[0], g3[1], list(g3[2]))];
  if (others.length) secs.push(sec('Themes and situations', 'Practise English for real situations: travel, work, health, shopping and more.', list(others)));
  const total = Object.keys(topicGroups).filter(topicFile).length;
  const url = SITE + '/practice/topics.html', title = 'English grammar and topics: tenses, conditionals, passive and more \u00b7 Lesson Follow Up';
  const desc = `Pick a topic and practise: present perfect, past simple, conditionals, passive voice and ${total - 4} more topics, with free interactive exercises from A1 to C1.`;
  const allT = [...TENSE_SUBS.flatMap((x) => x[1]), ...g2[2], ...g3[2], ...others].filter(topicFile);
  const ld = { '@context': 'https://schema.org', '@graph': [{ '@type': 'CollectionPage', name: 'English grammar and topics', description: desc, url, inLanguage: 'en', isAccessibleForFree: true, author: AUTHOR, publisher: PUB,
    mainEntity: { '@type': 'ItemList', itemListElement: allT.map((n, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE}/practice/${topicFile(n)}`, name: n + ' exercises' })) } }, crumbs([['Practice', SITE + '/practice/index.html'], ['Topics', url]])] };
  const script = `<script>(function(){var q=document.getElementById('tpq'),n=document.getElementById('tpn');if(!q)return;q.addEventListener('input',function(){var v=q.value.trim().toLowerCase(),c=0;document.querySelectorAll('.idx li').forEach(function(e){var m=!v||e.getAttribute('data-n').indexOf(v)>=0;e.style.display=m?'':'none';if(m)c++});document.querySelectorAll('.tp-sec').forEach(function(s){var any=[].some.call(s.querySelectorAll('.idx li'),function(e){return e.style.display!=='none'});s.style.display=any?'':'none'});n.style.display=c?'none':'block'})})()</script>`;
  const page = allPage
    .replace(/<title>[^<]*<\/title>[\s\S]*?<script type="application\/ld\+json">[\s\S]*?<\/script>/, head({ title, desc, url, image: SITE + '/assets/og-practice.png', ld, extra: '\n' + TOPICS_CSS }))
    .replace(/<main class="wrap allex">[\s\S]*<\/main>/, `<main class="wrap tp"><a class="tpback" href="index.html">\u2190 Practice</a><h1>Topics</h1>
<p class="lead">Tenses, grammar and words. Each topic page starts with the rule in a few sentences, then lists short exercises by level, A1 to C1. Free, no login.</p>
<div class="tp-find"><input id="tpq" type="search" placeholder="Find a topic, e.g. present perfect" aria-label="Find a topic" autocomplete="off"><span>${total} topics</span></div>
<p class="tp-none" id="tpn">No topic with that name. Try \u201Cpast\u201D or \u201Cphrasal\u201D, or <a href="all.html">see all exercises</a>.</p>
${secs.join('\n')}
<p class="tp-by">By level: ${LEVELS.map((L) => `<a href="level-${L.toLowerCase()}.html">${L}</a>`).join('')}<a href="all.html">All exercises</a></p>${script}</main>`);
  W('practice/topics.html', page);
}

/* ---------- 3d. practice/how-it-works.html: what the site does, for students and teachers (23 Dec 2026) ---------- */
{
  const url = SITE + '/practice/how-it-works.html', title = 'How Lesson Follow Up works: free English exercises for students and teachers', desc = `Free interactive English exercises from A1 to C1, with Czech help, a level test and a coffee card for your streak. Teachers send exercises as links or QR codes and give homework. No login for students.`;
  const ld = { '@context': 'https://schema.org', '@graph': [{ '@type': 'AboutPage', name: 'How Lesson Follow Up works', description: desc, url, inLanguage: 'en', author: AUTHOR, publisher: PUB }, crumbs([['Practice', SITE + '/practice/index.html'], ['How the website works', url]])] };
  const page = allPage
    .replace(/<title>[^<]*<\/title>[\s\S]*?<script type="application\/ld\+json">[\s\S]*?<\/script>/, head({ title, desc, url, image: SITE + '/assets/og-practice.png', ld }))
    .replace(/<main class="wrap allex">[\s\S]*<\/main>/, `<main class="wrap allex"><p><a href="index.html">← Practice</a> · <a href="topics.html">Topics</a></p><h1>How the website works</h1>
<p>Lesson Follow Up is a free website with short English exercises and whole digital lessons, made by <b>Ondřej Veverka</b>, an English teacher, from the lessons he teaches every week. There are ${slugs.length} exercises and ${DIG.length} digital lessons, from A1 (beginner) to C1 (advanced).</p>
<h2>For students</h2>
<ul><li><b>No login, no ads.</b> Open an exercise and play. It works on a phone.</li>
<li><b>Find something to practise.</b> Use <a href="topics.html">Topics</a> (tenses, grammar, words), search by level or type, or press "Pick an exercise for me".</li>
<li><b>Not sure of your level?</b> The level test gives you an A1 to C1 result in a few minutes.</li>
<li><b>Czech help.</b> Switch it on and many exercises show Czech under the English.</li>
<li><b>Keep going.</b> Your coffee card and streak are saved in your browser. "My words" brings saved words back at the right time, and "Review mistakes" lets you try the exercises you got wrong again.</li></ul>
<h2>For teachers</h2>
<ul><li><b>Send an exercise.</b> Every exercise has its own link and a QR code you can show in class. "Present" shows it large on a projector.</li>
<li><b>Give homework.</b> With a free teacher login you choose exercises, send one link to a student or a class, and see who did it, when, and which questions went wrong.</li>
<li><b>Play together.</b> Quiz Live is a class game: students join with a code on their phones and compete on a leaderboard.</li>
<li><b>Make your own.</b> You can create an activity or a whole lesson.</li></ul>
<h2>Is it really free?</h2>
<p>Yes. The exercises are free to use for learning and teaching, please do not resell them. The site counts visits anonymously and uses no tracking cookies; see the <a href="../privacy.html">privacy policy</a>.</p>
<h2>Questions or a mistake in an exercise?</h2>
<p>Write to <a href="mailto:onrejveverka@gmail.com">onrejveverka@gmail.com</a>.</p></main>`);
  W('practice/how-it-works.html', page);
}
for (const f of fs.readdirSync(path.join(ROOT, 'practice'))) if (/^(level|type|topic)-.*\.html$/.test(f) && !keepH.has(f)) fs.unlinkSync(path.join(ROOT, 'practice', f));

/* ---------- 4. sitemap.xml ---------- */
const fixed = ['practice/index.html', 'practice/topics.html', 'practice/how-it-works.html', 'practice/all.html', 'digital/index.html'].filter((p) => fs.existsSync(path.join(ROOT, p)));
const urls = [...fixed, ...HUBS.map((h) => `practice/${h.file}`), ...DIG.map((x) => `digital/l/${x.slug}.html`), ...slugs.map((k) => `practice/e/${k}.html`)];
W('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<!-- Made by tools/seo/build.js -->\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${SITE}/${u}</loc></url>`).join('\n')}\n</urlset>\n`);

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
- [All ${slugs.length} exercises as one list](${SITE}/practice/all.html): by level and topic.
- [Digital lessons](${SITE}/digital/index.html): ${DIG.length} whole interactive lessons for a projector, a shared screen or a tablet.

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
