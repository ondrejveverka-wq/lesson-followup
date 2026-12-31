module.exports = {
  name: 'Countable and uncountable', cz: 'Počitatelná a nepočitatelná podstatná jména', grammar: true, section: 'Grammar',
  ids: ['cu-basket-circle', 'cu-piece-gap', 'cu-advice-quiz', 'cu-two-circle', 'cu-fix-write'],
  seo: { title: 'Countable and uncountable nouns: chart and list', h1: 'Countable and uncountable nouns', desc: 'One banana, two bananas, but some rice. Why advice, news, money and information have no plural. Chart, Czech help, exercises and a free worksheet.' },
  intro: 'Countable: a banana, two bananas. Uncountable: rice, water, money. Uncountable nouns have no a/an and no plural -s: some rice, some information.',
  czIntro: 'Počitatelná: a banana, two bananas. Nepočitatelná: rice, water, money. Nepočitatelná nemají a/an ani množné číslo s -s: some rice, some information.',
  chart: ({ czs, tbl, pic, photoGrid }) => `<h2>Chart: can you count it?</h2>${czs('Tabulka: dá se to spočítat?')}
${tbl(['', 'Countable', 'Uncountable'], [
    ['One', '<b>a</b> banana, <b>an</b> egg', 'rice (no a)'],
    ['More', 'bananas, two eggs', 'rice (no -s)'],
    ['some, any', '<b>some</b> bananas, <b>any</b> eggs', '<b>some</b> rice, <b>any</b> milk'],
    ['much, many', 'how <b>many</b> eggs? not <b>many</b>', 'how <b>much</b> rice? not <b>much</b>'],
    ['few, little', '<b>a few</b> bananas', '<b>a little</b> rice'],
    ['is, are', 'The bananas <b>are</b> good.', 'The rice <b>is</b> good.'],
  ])}
<p>One countable noun never stands alone: I want <b>a</b> banana, <b>my</b> banana, <b>the</b> banana. “I want banana” is wrong.</p>${czs('Jedno počitatelné slovo nikdy nestojí samo: a banana, my banana, the banana. „I want banana“ je chyba.')}
${photoGrid([
  ['keys', 'Keys on a table', 'a few <b>keys</b>', 'pár klíčů: spočítáš je'],
  ['luggage', 'Suitcases at the airport', 'some <b>luggage</b>', 'zavazadla: bez -s'],
  ['groceries', 'Vegetables at a market', 'a lot of <b>vegetables</b>', 'hodně zeleniny: anglicky ji spočítáš'],
  ['money', 'A wallet and coins', 'some <b>money</b>', 'peníze: jednotné číslo'],
])}
<h2>Words that trick Czechs</h2>${czs('Slova, na která si dát pozor')}
<p>You can count these in Czech, but not in English. No a, no -s, and the verb is singular.</p>${czs('Tohle česky spočítáš, anglicky ne. Žádné a, žádné -s a sloveso v jednotném čísle.')}
${tbl(['', 'Example', 'One piece'], [
    ['<b>advice</b> = <span lang="cs">rada, rady</span>', 'She gave me <b>good advice</b>.', 'a piece of advice'],
    ['<b>information</b> = <span lang="cs">informace</span>', 'We need <b>more information</b>.', 'a piece of information'],
    ['<b>news</b> = <span lang="cs">zpráva, zprávy</span>', 'The news <b>is</b> good.', 'a piece of news'],
    ['<b>money</b> = <span lang="cs">peníze</span>', 'The money <b>is</b> on the table.', 'a coin, a note'],
    ['<b>furniture</b> = <span lang="cs">nábytek</span>', 'This furniture <b>is</b> old.', 'a piece of furniture'],
    ['<b>luggage</b> = <span lang="cs">zavazadla</span>', 'My luggage <b>is</b> heavy.', 'a bag, a suitcase'],
    ['<b>bread</b> = <span lang="cs">chleba</span>', 'I’ll buy <b>some bread</b>.', 'a loaf, a slice'],
    ['<b>work</b> = <span lang="cs">práce</span>', 'I’m looking for <b>work</b>.', 'a job'],
    ['<b>travel</b> = <span lang="cs">cestování</span>', '<b>Travel</b> is expensive.', 'a trip, a journey'],
  ])}
<p>Also uncountable: weather, traffic, homework, luck, progress, accommodation, permission, electricity, music, hair.</p>${czs('Nepočitatelná jsou i weather (počasí), traffic (provoz), homework (úkoly), luck (štěstí), progress (pokrok), accommodation (ubytování), permission (povolení), electricity (elektřina), music (hudba), hair (vlasy).')}
<h2>A cup of, a piece of</h2>${czs('Šálek čeho, kousek čeho')}
<p>When you want a number, count the cup, the bottle or the piece: <b>a cup of</b> tea, <b>two bottles of</b> water, <b>a slice of</b> bread, <b>three pieces of</b> cake. In a café <b>two coffees</b> is fine. It means two cups.</p>${czs('Když potřebuješ číslo, počítej šálek, láhev nebo kousek: two bottles of water. V kavárně klidně řekni two coffees = dvě kávy.')}
<h2>One word, two meanings</h2>${czs('Jedno slovo, dva významy')}
${tbl(['', 'Countable', 'Uncountable'], [
    ['hair', 'a hair in my soup = <span lang="cs">vlas</span>', 'long hair = <span lang="cs">vlasy</span>'],
    ['paper', 'a paper = <span lang="cs">noviny</span>', 'some paper = <span lang="cs">papír</span>'],
    ['time', 'three times = <span lang="cs">třikrát</span>', 'no time = <span lang="cs">čas</span>'],
    ['room', 'a big room = <span lang="cs">pokoj</span>', 'no room = <span lang="cs">místo</span>'],
    ['experience', 'an experience = <span lang="cs">zážitek</span>', 'experience = <span lang="cs">praxe, zkušenosti</span>'],
    ['noise', 'a strange noise = <span lang="cs">zvuk</span>', 'too much noise = <span lang="cs">hluk</span>'],
  ])}`,
  steps: [
    ['1. Zkus před slovo dát číslo', ['Two bananas jde. Two rice nejde, takže rice je nepočitatelné.']],
    ['2. Nepočitatelné: bez a, bez -s', ['some rice, some information, good weather. Ne a rice, informations, a good weather.']],
    ['3. Sloveso v jednotném čísle', ['Peníze jsou = The money is. Zprávy jsou = The news is.']],
    ['4. Chceš jeden kus? Přidej a piece of', ['Jedna rada = a piece of advice. Dva kusy nábytku = two pieces of furniture.']],
  ],
  faq: [
    ['Why is news singular when it ends in -s?', 'The -s is part of the word, not a plural: The news is bad. One zpráva is a piece of news.', 'Proč je news jednotné číslo, když končí na -s?', 'To -s patří ke slovu, není to množné číslo: The news is bad. Jedna zpráva je a piece of news.'],
    ['Can I say a coffee?', 'Yes, in a café it means a cup of coffee: Two coffees, please. The drink in general is uncountable: I love coffee.', 'Můžu říct a coffee?', 'Ano, v kavárně to znamená šálek kávy: Two coffees, please. Káva obecně je nepočitatelná: I love coffee.'],
    ['How do I know if a word is countable?', 'Look in a learner’s dictionary. It writes countable or uncountable, or only C or U, next to the word.', 'Jak poznám, jestli je slovo počitatelné?', 'Podívej se do slovníku pro studenty angličtiny. U slova je napsáno countable nebo uncountable, někdy jen C nebo U.'],
  ],
  mistakes: ['informations, advices → information, advice', 'a good news → good news', 'The money are here → The money is here', 'a terrible weather → terrible weather', 'I have a new work → I have a new job', 'How much apples? → How many apples?'],
  links: ['Much, many, some, any', 'Articles', 'Singular and plural', 'There is, there are'],
  glyph: (Y) => `<circle cx="11" cy="13" r="3.500"/><circle cx="11" cy="23" r="3.500"/><path d="M20 10h9l-1.500 17h-6z"/><path d="M20.600 17c2-1.500 5 1.500 7.800 0" stroke="${Y}"/>`,
  worksheet: { gapHead: 'Write a, an or some.', rule: 'Countable: a banana, two bananas. Uncountable: some rice, no a, no -s. advice, information, news, money and furniture are uncountable.',
    gaps: [['I’d like ___ apple, please.', 'A2'], ['We need ___ bread.', 'A2'], ['Can I give you ___ advice?', 'B1'], ['There’s ___ letter for you.', 'A2'], ['She bought ___ new furniture.', 'B1'], ['He’s looking for ___ job.', 'A2']],
    choices: [['The news ___ bad.', ['is', 'are', 'were'], 'B1'], ['I need some ___.', ['information', 'informations', 'an information'], 'B1'], ['We had ___ weather.', ['lovely', 'a lovely', 'lovelies'], 'B1'], ['Two ___ of bread, please.', ['loaves', 'breads', 'bread'], 'B1'], ['How ___ money do you have?', ['much', 'many', 'few'], 'A2']] },
};
