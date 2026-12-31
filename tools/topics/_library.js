/* What stands where in the library, practice/topics.html (Ondrej, 31 Dec 2026).
   HIS RULE: the library is a textbook: grammar and vocabulary explained, and grammar covers every chapter of English Grammar in Use.
   Exams have their own shelf. A page that is really a lesson, a game or a series goes to "Lessons and stories", never into grammar or vocabulary.
   The grammar chapters follow the order of a grammar book, the names are ours. Every article must stand here once: the build stops if one is missing.
   Inside a chapter: the easiest first, related topics next to each other, the overview of the chapter last (31 Dec 2026). node tools/topics/_library.js prints places where the level goes down.
   Colours and pictures of the cards: _shelves.js. Which article explains which unit of the book: _units.js. */
const PARTS = [
  { id: 'grammar', t: 'Grammar', cz: 'Gramatika', lib: true, d: 'In the order of a grammar book. Start at chapter 1, or go straight to what you need.', cd: 'V pořadí, jak to mají učebnice gramatiky. Začni první kapitolou, nebo jdi rovnou na to, co potřebuješ.', groups: [
    ['Present and past', 'Přítomnost a minulost', ['The verb be', 'Have and have got', 'Present simple', 'Present continuous', 'Past simple', 'Irregular verbs', 'Past continuous', 'Used to', 'All English tenses']],
    ['Perfect tenses', 'Předpřítomný a předminulý čas', ['Present perfect', 'Present perfect continuous', 'Past perfect', 'Past perfect continuous']],
    ['Future', 'Budoucnost', ['Future forms', 'Future continuous and future perfect']],
    ['Modal verbs', 'Modální slovesa', ['Modal verbs', 'Requests, offers and invitations', 'Should, ought to, had better', 'Must be, might be, can\'t be', 'Would']],
    ['If and wish', 'Podmínky a přání', ['Conditionals', 'Unless, as long as, in case', 'Wishes', 'Mixed conditionals', 'Advanced conditionals']],
    ['Passive', 'Trpný rod', ['Passive voice', 'Have something done', 'Hedging and impersonal passives']],
    ['Questions and reported speech', 'Otázky a nepřímá řeč', ['Questions', 'Short answers, so do I', 'Question tags', 'Polite questions', 'Say, tell, speak, talk', 'Reported speech', 'Subjunctive and reporting verbs']],
    ['Verbs with to and -ing', 'Slovesa s to a -ing', ['To, for, so that', 'Verbs with -ing or to', 'Would rather and prefer', 'Be used to, get used to', 'Worth doing, afraid to do', 'Participle clauses']],
    ['Nouns and articles', 'Podstatná jména a členy', ['Singular and plural', 'Countable and uncountable', 'Articles', 'The with names', 'Two nouns together', 'Nominalisation']],
    ['Pronouns and how much', 'Zájmena a množství', ['Pronouns and possessives', 'There is, there are', 'Much, many, some, any', 'All, every, whole, each, none', 'Both, either, neither']],
    ['Adjectives and adverbs', 'Přídavná jména a příslovce', ['Adjectives and adverbs', 'Bored or boring', 'Adjective order', 'Comparatives and superlatives', 'So, such, too, enough', 'Quite, pretty, rather, fairly']],
    ['Word order and joining sentences', 'Slovosled a spojování vět', ['How often?', 'Word order', 'Still, yet, already, even', 'During, for, while, by, until', 'Like, as, as if', 'Linking words', 'Relative clauses', 'Concession and contrast', 'Ellipsis and substitution', 'Inversion and cleft sentences']],
    ['Prepositions', 'Předložky', ['Prepositions', 'In, on, at: places', 'In, on, by: fixed phrases', 'Dependent prepositions']],
    ['Phrasal verbs', 'Frázová slovesa', ['Phrasal verbs: up, down', 'Phrasal verbs: on, off', 'Phrasal verbs: away, back', 'Phrasal verbs: in, out', 'Phrasal verbs']],
    ['Spelling and short forms', 'Pravopis a zkrácené tvary', ['Short forms', 'Spelling rules', 'American and British grammar']],
  ] },
  { id: 'vocabulary', t: 'Vocabulary', cz: 'Slovní zásoba', lib: true, d: 'Words that belong together, with Czech and examples.', cd: 'Slova, která patří k sobě, česky a s příklady.', groups: [
    ['How words work', 'Jak fungují slova', ['Make or do', 'The UK and British English', 'False friends', 'Word formation', 'Collocations', 'Idioms']],
    ['Everyday life', 'Každodenní život', ['Family Trees', 'Spelling and numbers', 'Telling the time', 'Rooms, things and furniture', 'Clothes', 'Body Parts & Injuries', 'Cooking: verbs and recipes', 'Shopping', 'At the doctor and in hospital']],
    ['Travel', 'Cestování', ['Countries & Nationalities', 'Hotel stay']],
    ['Work and conversation', 'Práce a rozhovor', ['Small talk: start, keep going, finish', 'Business English', 'Accounting', 'Diplomatic English', 'C1 Speaking: Linking & Interaction']],
  ] },
  { id: 'exams', t: 'Exams', cz: 'Zkoušky', d: 'What each exam looks like, with practice for every part.', cd: 'Jak zkouška vypadá a cvičení na každou část.', groups: [
    ['', '', ['Maturita: exam practice', 'B1 Preliminary: exam practice', 'B1 Preliminary for Schools', 'B2 First: exam practice', 'B2 First for Schools', 'C1 Advanced: exam practice']],
  ] },
  { id: 'lessons-and-stories', t: 'Lessons and stories', cz: 'Lekce a příběhy', d: 'Not a textbook: themes from Ondřej’s lessons, true stories, listening and games.', cd: 'Tohle není učebnice: témata z Ondřejových hodin, skutečné příběhy, poslech a hry.', groups: [
    ['Read and listen', 'Čtení a poslech', ['Beyond Christmas (Starter): Four Mystery Holidays', 'The Animal Clock', 'Short stories', 'Listening: everyday situations', 'Listening: true stories', 'Beyond Christmas: Four Mystery Holidays', 'Planet Earth, You Are a Crew', 'The Overlooked Story of America', 'Art Crime Files (True Crime)', 'Apple vs the EU']],
    ['Lesson themes', 'Témata lekcí', ['Wedding', 'Vacation Series', 'Describe the Job', 'City vs Countryside', 'Rankings: first, second, third', 'Keep it going: Birthday party', 'Keep it going: School eco project', 'The Fear Ladder']],
    ['Talking', 'Mluvení', ['Picture Practice', 'What\'s happening now?', 'Word Drill', 'Speaking prompts', 'Christmas toast: say a few words', 'The Great Classroom Debate']],
    ['English for dispatchers', 'Angličtina pro dispečery', ['Does she drive trucks?', 'Is the truck ready?', 'What\'s happening right now?', 'Solve it by phone', 'How often? (late, delayed, cancelled)', 'Dispatch Desk']],
  ] },
];
module.exports = { PARTS };
if (require.main === module) { const L = require('../seo/topic-levels.json'); for (const p of PARTS) for (const [g, , l] of p.groups) l.forEach((n, i) => { if (i && L[n][0] < L[l[i - 1]][0]) console.log(`${g || p.t}: ${n} (${L[n][0]}) stands after ${l[i - 1]} (${L[l[i - 1]][0]})`); }); }
