module.exports = {
  name: 'Adjective order', cz: 'Pořadí přídavných jmen', grammar: true, section: 'Grammar',
  ids: ['ao-look-quiz', 'ao-which-circle', 'ao-build-order', 'ao-fix-write'],
  also: ['adverb-quiz'],
  intro: 'Say what you think first, then the facts: a beautiful old house. The usual order of facts is size, age, colour, origin, material.',
  czIntro: 'Nejdřív řekni, co si myslíš, potom fakta: a beautiful old house (krásný starý dům). Fakta jdou obvykle takto: velikost, stáří, barva, původ, materiál.',
  chart: ({ czs, tbl, plainTbl }) => `<h2>Chart: opinion first, facts later</h2>${czs('Tabulka: nejdřív názor, potom fakta')}
${tbl(['Place', 'What it says', 'Words'], [
    ['1', 'opinion <span lang="cs">názor</span>', 'nice, beautiful, horrible, delicious'],
    ['2', 'size <span lang="cs">velikost</span>', 'big, small, long, tall'],
    ['3', 'shape <span lang="cs">tvar</span>', 'round, square, thin'],
    ['4', 'age <span lang="cs">stáří</span>', 'old, new, young'],
    ['5', 'colour <span lang="cs">barva</span>', 'red, blue, dark green'],
    ['6', 'origin <span lang="cs">původ</span>', 'Czech, Italian, American'],
    ['7', 'material <span lang="cs">materiál</span>', 'wooden, plastic, leather'],
  ])}
<p>You almost never need all seven. Two or three are normal: a <b>nice little</b> café, a <b>long black leather</b> coat. It is the usual order, not a law.</p>${czs('Všech sedm skoro nikdy nepotřebuješ. Běžná jsou dvě nebo tři: a nice little café, a long black leather coat. Je to obvyklé pořadí, ne zákon.')}
<h2>With and, or without?</h2>${czs('S and, nebo bez něj?')}
<p>Before a noun there is no <b>and</b>: a <b>big old</b> tree. Only between two colours: a <b>red and white</b> flag. After be you need it: The tree is <b>big and old</b>.</p>${czs('Před podstatným jménem and není: a big old tree. Jen mezi dvěma barvami: a red and white flag. Po be ho potřebuješ: The tree is big and old.')}
<h2>You look tired</h2>${czs('Vypadáš unaveně')}
<p>Adjectives also stand alone after <b>be, get, seem, look, feel, sound, taste, smell</b>. Czech often has an adverb there, English has an adjective: You look <b>tired</b>. It sounds <b>great</b>.</p>${czs('Přídavné jméno stojí samo i po be, get, seem, look, feel, sound, taste a smell. Čeština tu často má příslovce (vypadáš unaveně, zní to skvěle), angličtina přídavné jméno.')}
<h2>The first two days</h2>${czs('První dva dny')}
<p><b>First, last</b> and <b>next</b> go before a number: the <b>first two</b> days, the <b>next three</b> weeks, the <b>last ten</b> pages.</p>${czs('First, last a next stojí před číslem: the first two days (první dva dny), the last ten pages (posledních deset stran).')}`,
  steps: [
    ['1. Názor jde první', ['Nice, lovely, horrible říkají, co si myslíš ty. Patří dopředu: a lovely old town.']],
    ['2. Materiál a původ nejblíž k věci', ['A wooden table, an Italian car. Co je s věcí spojené nejpevněji, stojí hned vedle ní: a big wooden table.']],
    ['3. Zkus to nahlas', ['A big red bus zní dobře, „a red big bus“ divně. Nauč se pár vzorů a ucho ti pomůže.']],
    ['4. Po look, feel, smell přídavné jméno', ['You look tired. It smells good.']],
  ],
  faq: [
    ['Do I need commas?', 'Not between different kinds of facts: a big old house. Between two opinions a comma is common: a slow, boring film.', 'Píšou se mezi ně čárky?', 'Mezi různými druhy faktů ne: a big old house. Mezi dvěma názory bývá čárka: a slow, boring film.'],
    ['Do people really follow this?', 'Yes, mostly without thinking about it. Sometimes they change the order to stress one word.', 'Opravdu se to dodržuje?', 'Ano, většinou bez přemýšlení. Někdy se pořadí změní, aby jedno slovo vyniklo.'],
    ['Why can’t I say an asleep baby?', 'A few adjectives such as asleep, afraid and ill go only after a verb: The baby is asleep. Before a noun say a sleeping baby.', 'Proč nejde an asleep baby?', 'Pár přídavných jmen (asleep, afraid, ill) stojí jen za slovesem: The baby is asleep. Před podstatným jménem řekni a sleeping baby.'],
  ],
  mistakes: ['a red big car → a big red car', 'an old beautiful town → a beautiful old town', 'a wooden small box → a small wooden box', 'a big and old house → a big old house', 'the two first weeks → the first two weeks', 'You look nicely → You look nice', 'a car red → a red car'],
  links: ['Adjectives and adverbs', 'Comparatives and superlatives', 'Bored or boring', 'Word order'],
  glyph: (Y) => `<path d="M8 27V17h5v10zM15.500 27V12h5v15z"/><path d="M23 27V7h5v20z" stroke="${Y}"/>`,
  worksheet: { gapHead: 'Put the adjectives in brackets in the right order.', rule: 'Opinion first, then facts: size, shape, age, colour, origin, material. A lovely big old Czech table. No and before a noun, only between colours. After look, feel and smell use an adjective.',
    gaps: [['a ___ dress (red / beautiful)', 'B1'], ['a ___ box (wooden / small)', 'B1'], ['an ___ car (American / old)', 'B1'], ['a ___ table (round / big)', 'B1'], ['some ___ bread (fresh / lovely)', 'B1'], ['a ___ jacket (leather / black / long)', 'B1']],
    choices: [['You look ___ today.', ['great', 'greatly', 'greatness'], 'A2'], ['a ___ shirt', ['black and white', 'black white', 'white-and black'], 'B1'], ['We missed the ___ minutes.', ['first ten', 'ten first', 'firsts ten'], 'B1'], ['It smells ___.', ['good', 'well', 'goodly'], 'A2'], ['a ___ cat', ['nice old black', 'black nice old', 'old black nice'], 'B1']] },
};
