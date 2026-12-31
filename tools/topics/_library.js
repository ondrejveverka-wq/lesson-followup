/* What stands where in the library, practice/topics.html (Ondrej, 31 Dec 2026).
   HIS RULE: the library is a textbook: grammar and vocabulary explained, and grammar covers every chapter of English Grammar in Use.
   Exams have their own shelf. A page that is really a lesson, a game or a series goes to "Lessons and stories", never into grammar or vocabulary.
   The grammar chapters follow the order of a grammar book, the names are ours. Every article must stand here once: the build stops if one is missing.
   Colours and pictures of the cards: _shelves.js. Which article explains which unit of the book: _units.js. */
const PARTS = [
  { id: 'grammar', t: 'Grammar', cz: 'Gramatika', lib: true, d: 'In the order of a grammar book. Start at chapter 1, or go straight to what you need.', cd: 'V pořadí, jak to mají učebnice gramatiky. Začni první kapitolou, nebo jdi rovnou na to, co potřebuješ.', groups: [
    ['Present and past', 'Přítomnost a minulost', ['All English tenses', 'The verb be', 'Have and have got', 'Present simple', 'Present continuous', 'Past simple', 'Irregular verbs', 'Past continuous', 'Used to']],
    ['Perfect tenses', 'Předpřítomný a předminulý čas', ['Present perfect', 'Present perfect continuous', 'Past perfect', 'Past perfect continuous']],
    ['Future', 'Budoucnost', ['Future forms', 'Future continuous and future perfect']],
    ['Modal verbs', 'Modální slovesa', ['Modal verbs', 'Must be, might be, can\'t be', 'Should, ought to, had better', 'Would', 'Requests, offers and invitations']],
    ['If and wish', 'Podmínky a přání', ['Conditionals', 'Unless, as long as, in case', 'Wishes', 'Mixed conditionals', 'Advanced conditionals']],
    ['Passive', 'Trpný rod', ['Passive voice', 'Have something done', 'Hedging and impersonal passives']],
    ['Questions and reported speech', 'Otázky a nepřímá řeč', ['Questions', 'Short answers, so do I', 'Question tags', 'Polite questions', 'Reported speech', 'Say, tell, speak, talk', 'Subjunctive and reporting verbs']],
    ['Verbs with to and -ing', 'Slovesa s to a -ing', ['Verbs with -ing or to', 'Would rather and prefer', 'Be used to, get used to', 'Worth doing, afraid to do', 'To, for, so that', 'Participle clauses']],
    ['Nouns and articles', 'Podstatná jména a členy', ['Countable and uncountable', 'Singular and plural', 'Articles', 'The with names', 'Two nouns together', 'Nominalisation']],
    ['Pronouns and how much', 'Zájmena a množství', ['Pronouns and possessives', 'There is, there are', 'Much, many, some, any', 'All, every, whole, each, none', 'Both, either, neither']],
    ['Adjectives and adverbs', 'Přídavná jména a příslovce', ['Bored or boring', 'Adjective order', 'Adjectives and adverbs', 'Comparatives and superlatives', 'So, such, too, enough', 'Quite, pretty, rather, fairly']],
    ['Word order and joining sentences', 'Slovosled a spojování vět', ['Word order', 'How often?', 'Still, yet, already, even', 'Relative clauses', 'Linking words', 'Like, as, as if', 'During, for, while, by, until', 'Concession and contrast', 'Ellipsis and substitution', 'Inversion and cleft sentences']],
    ['Prepositions', 'Předložky', ['Prepositions', 'In, on, at: places', 'In, on, by: fixed phrases', 'Dependent prepositions']],
    ['Phrasal verbs', 'Frázová slovesa', ['Phrasal verbs', 'Phrasal verbs: in, out', 'Phrasal verbs: on, off', 'Phrasal verbs: up, down', 'Phrasal verbs: away, back']],
    ['Spelling and short forms', 'Pravopis a zkrácené tvary', ['Short forms', 'Spelling rules', 'American and British grammar']],
  ] },
  { id: 'vocabulary', t: 'Vocabulary', cz: 'Slovní zásoba', lib: true, d: 'Words that belong together, with Czech and examples.', cd: 'Slova, která patří k sobě, česky a s příklady.', groups: [
    ['How words work', 'Jak fungují slova', ['Make or do', 'False friends', 'Word formation', 'Collocations', 'Idioms', 'The UK and British English']],
    ['Everyday life', 'Každodenní život', ['Telling the time', 'Spelling and numbers', 'Family Trees', 'Rooms, things and furniture', 'Clothes', 'Shopping', 'Cooking: verbs and recipes', 'Body Parts & Injuries', 'At the doctor and in hospital']],
    ['Travel', 'Cestování', ['Countries & Nationalities', 'Hotel stay']],
    ['Work and conversation', 'Práce a rozhovor', ['Business English', 'Accounting', 'Diplomatic English', 'Small talk: start, keep going, finish', 'C1 Speaking: Linking & Interaction']],
  ] },
  { id: 'exams', t: 'Exams', cz: 'Zkoušky', d: 'What each exam looks like, with practice for every part.', cd: 'Jak zkouška vypadá a cvičení na každou část.', groups: [
    ['', '', ['Maturita: exam practice', 'B1 Preliminary: exam practice', 'B1 Preliminary for Schools', 'B2 First: exam practice', 'B2 First for Schools', 'C1 Advanced: exam practice']],
  ] },
  { id: 'lessons-and-stories', t: 'Lessons and stories', cz: 'Lekce a příběhy', d: 'Not a textbook: themes from Ondřej’s lessons, true stories, listening and games.', cd: 'Tohle není učebnice: témata z Ondřejových hodin, skutečné příběhy, poslech a hry.', groups: [
    ['Read and listen', 'Čtení a poslech', ['Short stories', 'Listening: everyday situations', 'Listening: true stories', 'Art Crime Files (True Crime)', 'The Overlooked Story of America', 'Planet Earth, You Are a Crew', 'Beyond Christmas: Four Mystery Holidays', 'Beyond Christmas (Starter): Four Mystery Holidays', 'The Animal Clock', 'Apple vs the EU']],
    ['Lesson themes', 'Témata lekcí', ['Wedding', 'Vacation Series', 'City vs Countryside', 'Describe the Job', 'Rankings: first, second, third', 'The Fear Ladder', 'Keep it going: Birthday party', 'Keep it going: School eco project']],
    ['Talking', 'Mluvení', ['Speaking prompts', 'The Great Classroom Debate', 'Christmas toast: say a few words', 'Picture Practice', 'What\'s happening now?', 'Word Drill']],
    ['English for dispatchers', 'Angličtina pro dispečery', ['Dispatch Desk', 'Solve it by phone', 'Is the truck ready?', 'Does she drive trucks?', 'How often? (late, delayed, cancelled)', 'What\'s happening right now?']],
  ] },
];
module.exports = { PARTS };
