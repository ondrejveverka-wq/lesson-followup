/* Which article explains which unit of English Grammar in Use, 5th edition (read unit by unit, 31 Dec 2026). A1 to A7 = the appendices.
   Only units that the article really explains are listed. node tools/topics/_units.js prints the units nobody explains yet. */
const UNITS = {
  'Present continuous': [1, 3, 4], 'Present simple': [2], 'Past simple': [5], 'Past continuous': [6], 'Present perfect': [7, 8, 11, 12, 13, 14], 'Present perfect continuous': [9, 10],
  'Past perfect': [15], 'Past perfect continuous': [16], 'Have and have got': [17], 'Used to': [18], 'Future forms': [19, 20, 21, 22, 23, 25, 'A3'], 'Future continuous and future perfect': [24],
  'Modal verbs': [26, 27, 31, 32, 'A4'], 'Requests, offers and invitations': [37], 'Conditionals': [38], 'Wishes': [39, 40, 41], 'Passive voice': [42, 43, 44], 'Hedging and impersonal passives': [45], 'Have something done': [46],
  'Reported speech': [47, 48], 'Questions': [49], 'Polite questions': [50], 'Short answers, so do I': [51], 'Question tags': [52], 'Verbs with -ing or to': [53, 54, 55, 56, 57, 58, 60, 62], 'Would rather and prefer': [59],
  'Be used to, get used to': [61], 'Worth doing, afraid to do': [63, 65, 66, 67], 'To, for, so that': [64], 'Participle clauses': [68, 97], 'Articles': [71, 72, 73, 74, 75, 76], 'The with names': [77, 78],
  'Singular and plural': [79], 'Two nouns together': [80, 81], 'Pronouns and possessives': [82, 83], 'There is, there are': [84], 'Much, many, some, any': [85, 86, 87], 'All, every, whole, each, none': [88, 90, 91],
  'Relative clauses': [92, 93, 94, 95, 96], 'Bored or boring': [98], 'Adjective order': [99], 'Adjectives and adverbs': [100, 101], 'So, such, too, enough': [102, 103], 'Quite, pretty, rather, fairly': [104],
  'Comparatives and superlatives': [105, 106, 107, 108], 'Word order': [109, 110], 'Still, yet, already, even': [111, 112], 'Linking words': [113], 'Like, as, as if': [116, 117, 118], 'During, for, while, by, until': [119, 120],
  'Prepositions': [121, 122, 126], 'Dependent prepositions': [129, 130, 131, 132, 133, 134, 135, 136], 'Phrasal verbs': [137], 'Irregular verbs': ['A1'],
  'Must be, might be, can\'t be': [28, 29, 30], 'Should, ought to, had better': [33, 34, 35], 'Would': [36], 'Unless, as long as, in case': [114, 115], 'Countable and uncountable': [69, 70], 'Both, either, neither': [89],
  'In, on, at: places': [123, 124, 125], 'In, on, by: fixed phrases': [127, 128], 'Phrasal verbs: in, out': [138, 139], 'Phrasal verbs: on, off': [140, 141], 'Phrasal verbs: up, down': [142, 143, 144], 'Phrasal verbs: away, back': [145],
  'All English tenses': ['A2'], 'Short forms': ['A5'], 'Spelling rules': ['A6'], 'American and British grammar': ['A7'],
};
const missing = () => { const have = new Set(Object.values(UNITS).flat()); return [...Array(145).keys()].map((i) => i + 1).concat(['A1', 'A2', 'A3', 'A4', 'A5', 'A6', 'A7']).filter((u) => !have.has(u)); };
module.exports = { UNITS, missing };
if (require.main === module) console.log(missing().length + ' without an article: ' + missing().join(', '));
