/* B1 Preliminary exam practice (B1). From Ondra's own "B1 Central Brain" notes and his Reading Part 5 task
   ("Is your phone to blame?"). Word lists and error lists are his; all sentences written for the site. Added 6 Dec 2026. */
(function () {
const G = 'grammar', V = 'vocab';
const P = 'B1 Preliminary: exam practice';
const T = ['exam', 'B1 Preliminary', 'PET', 'Cambridge'];
const ADD = {
  'b1-reading5-phone': {
    type: 'quiz', level: 'B1', pack: P, area: G, tags: T.concat(['reading', 'social media', 'crime & law', 'linking words']),
    shuffle: false,
    title: 'Reading Part 5: Is your phone to blame?',
    description: 'Exam task: a short news text with gaps. Choose the word that fits. Tip: look at what comes after the gap (-ing, with, a noun).',
    shuffle: false, instructions: 'The sentences go in text order. Choose the word that fits each gap.',
    items: [
      { q: '(Last year, a young woman in the USA took two big technology companies to court. She said their apps had made her unhappy and worried.) She started using them when she was nine, and she spent several hours a day ___ videos and photos.', options: ['watching', 'watch', 'to watch', 'watched'], answer: 0, explain: 'spend time + -ing: spend hours watching.' },
      { q: 'In March, the court ___ the companies responsible.', options: ['found', 'made', 'kept', 'took'], answer: 0, explain: 'find someone responsible = decide in court that it is their fault.' },
      { q: 'Both companies say they ___ with the decision and plan to ask the court to look at the case again.', options: ['disagree', 'deny', 'refuse', 'complain'], answer: 0, explain: 'disagree WITH a decision. deny, refuse and complain don’t go with with here.' },
      { q: 'Experts say the case is important ___ more than two hundred similar cases are now waiting.', options: ['because', 'although', 'unless', 'while'], answer: 0, explain: 'The second part says WHY it is important → because.' },
      { q: 'Some people compare it to old cases against cigarette companies, ___ were told, “You knew your product was bad for people.”', options: ['which', 'that', 'whose', 'what'], answer: 0, explain: 'After a comma → which (not that). whose needs a noun after it.' },
      { q: 'Many parents hope everyone will think more carefully about how much time they ___ online.', options: ['spend', 'use', 'pass', 'take'], answer: 0, explain: 'spend time online.', ask: 'How much time do you spend on your phone a day? Is it too much?' },
    ],
  },
  'b1-simple-words-match': {
    type: 'match', level: 'B1', pack: P, area: V, tags: T.concat(['writing', 'formal', 'synonyms', 'vocabulary']),
    title: 'Too hard? Use a B1 word: purchase → buy',
    description: 'In a B1 exam, simple words are safer. Match each hard word with the easy one.',
    pairs: [
      ['purchase', 'buy'],
      ['commence', 'start'],
      ['reside', 'live'],
      ['comprehend', 'understand'],
      ['anticipate', 'expect'],
      ['demonstrate', 'show'],
      ['utilise', 'use'],
      ['endeavour', 'try'],
    ],
  },
  'b1-simple-words-match-2': {
    type: 'match', level: 'B2', pack: P, area: V, tags: T.concat(['writing', 'formal', 'synonyms', 'vocabulary', 'phrasal verbs']),
    title: 'Hard word → easy phrase: deteriorate → get worse',
    description: 'Many long Latin words have a short English phrase. Match them.',
    pairs: [
      ['deteriorate', 'get worse'],
      ['eliminate', 'get rid of'],
      ['establish', 'set up'],
      ['implement', 'carry out'],
      ['persist', 'keep on'],
      ['descend', 'go down'],
      ['emerge', 'come out'],
      ['exceed', 'be more than'],
    ],
  },
  'b1-fixed-phrases-sort': {
    type: 'sort', level: 'B1', pack: P, area: V, tags: T.concat(['prepositions', 'fixed phrases']),
    title: 'at, by, in or on? Fixed phrases',
    description: 'at least · by mistake · in time · on purpose. Which word starts each phrase?',
    instructions: 'Put each phrase end under the right word.',
    categories: [
      { name: 'at …', items: ['… least', '… once', '… first', '… the same time'] },
      { name: 'by …', items: ['… mistake', '… accident', '… hand', '… post'] },
      { name: 'in …', items: ['… fact', '… advance', '… the end', '… half'] },
      { name: 'on …', items: ['… purpose', '… foot', '… fire', '… business'] },
    ],
  },
  'b1-fixed-phrases-gap': {
    type: 'gap', level: 'B1', pack: P, area: V, tags: T.concat(['prepositions', 'fixed phrases']),
    title: 'Fixed phrases in sentences: on time, by mistake, out of order',
    description: 'Write the missing small word: at, by, in, on or out of.',
    instructions: 'Write one word (or out of) in each gap.',
    items: [
      { text: "Sorry, I took your umbrella ___ mistake. They look the same.", answer: 'by' },
      { text: "The lift is ___ order, so we have to use the stairs.", answer: 'out of' },
      { text: "He didn't break it ___ purpose. It was an accident.", answer: 'on' },
      { text: "Book the tickets ___ advance. They sell out fast.", answer: 'in' },
      { text: "Read it ___ least twice before you hand it in.", answer: 'at' },
      { text: "We wanted to drive, but ___ the end we took the train.", answer: 'in' },
      { text: "My dad goes to work ___ foot. It takes ten minutes.", answer: 'on' },
      { text: "This milk is ___ date. Don't drink it!", answer: 'out of' },
    ],
  },
  'b1-czech-errors-circle': {
    type: 'circle', level: 'B1', pack: P, area: G, tags: T.concat(['Czech mistakes', 'typical mistakes']),
    title: 'Typical Czech mistakes in B1 exams',
    description: 'If I will have… · I am agree · depend of · informations. Tap the right form.',
    instructions: 'Tap the right form.',
    items: [
      { text: 'If I {have|will have} time tomorrow, I will call you.', explain: 'No will after if: If I have time…' },
      { text: 'If I {had|would have} more money, I would travel.', explain: 'Second conditional: If I had…, I would…' },
      { text: '{I agree|I am agree} with you.', explain: 'agree is a verb. No am.' },
      { text: 'The price depends {on|of} the size.', explain: 'depend on.' },
      { text: 'Can you give me some {information|informations}?', explain: 'information is uncountable. No -s.' },
      { text: '{I really like|I very like} this song.', explain: 'really like, not very like.' },
      { text: "I don't know {anything|nothing} about it.", explain: 'One negative only: don’t … anything.' },
      { text: 'She asked me where {I lived|did I live}.', explain: 'Reported question → normal word order.' },
      { text: 'Can you explain {to me|me} this word?', explain: 'explain something TO someone.' },
      { text: 'I was so {bored|boring} that I fell asleep.', explain: 'bored = how I feel. boring = the film.' },
      { text: "{It's raining|Is raining}. Take an umbrella.", explain: 'English needs a subject: It’s raining.' },
      { text: 'I have lived here {since|for} 2019.', explain: 'since + a point in time (2019). for + a period (seven years).' },
    ],
    rule: {
      en: ['No will after if / when.', 'agree is a verb: I agree (not I am agree).', 'Uncountable: information, advice, news.', 'One negative: I don’t know anything.', 'depend on · afraid of · interested in · in the photo.'],
    },
  },
  'b1-verb-patterns-sort': {
    type: 'sort', level: 'B1', pack: P, area: G, tags: T.concat(['gerund or infinitive', 'verb patterns', '-ing']),
    title: 'decide to or enjoy doing?',
    description: 'Some verbs take to + verb, some take -ing. Sort them.',
    instructions: 'Which verbs go with to + verb, and which with -ing?',
    categories: [
      { name: '… to do', items: ['decide', 'agree', 'manage', 'promise', 'refuse', 'hope'] },
      { name: '… doing', items: ['enjoy', 'avoid', 'mind', 'finish', 'suggest', 'keep'] },
    ],
  },
  'b1-adj-prep-quiz': {
    type: 'quiz', level: 'B1', pack: P, area: G, tags: T.concat(['prepositions', 'adjective + preposition', 'verb + preposition']),
    title: 'afraid of, good at, rely on',
    description: 'Adjective or verb + the right preposition. A favourite in B1 exams.',
    items: [
      { q: "My little sister is afraid ___ the dark.", options: ['of', 'from', 'about'], answer: 0, explain: 'Czech „bojí se tmy“ → afraid of.' },
      { q: "Are you interested ___ joining the team?", options: ['in', 'about', 'for'], answer: 0 },
      { q: "He's really keen ___ basketball.", options: ['on', 'in', 'at'], answer: 0 },
      { q: "We're very proud ___ you!", options: ['of', 'on', 'for'], answer: 0 },
      { q: "I can't concentrate ___ my homework with music on.", options: ['on', 'to', 'at'], answer: 0 },
      { q: "She applied ___ a summer job at the zoo.", options: ['for', 'to', 'on'], answer: 0 },
      { q: "You can always rely ___ Martin. He never forgets.", options: ['on', 'at', 'of'], answer: 0 },
      { q: "I'm looking forward to ___ you.", options: ['seeing', 'see', 'saw'], answer: 0, explain: 'look forward to + -ing. Here to is a preposition.' },
      { q: "My brother is familiar ___ this app. Ask him.", options: ['with', 'to', 'for'], answer: 0 },
      { q: "This old guitar belongs ___ my grandad.", options: ['to', 'for', 'at'], answer: 0 },
    ],
  },
};
Object.assign(window.EXERCISES = window.EXERCISES || {}, ADD);
})();
