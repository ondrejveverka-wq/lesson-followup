module.exports = {
  name: 'Two nouns together', cz: 'Dvě podstatná jména: ’s, of, nebo nic', grammar: true, section: 'Grammar',
  ids: ['nn-choose-circle', 'nn-kind-quiz', 'nn-make-write', 'nn-fix-write'],
  also: ['poss-s-quiz', 'family-possessive-s'],
  intro: 'English joins two nouns in three ways. ’s for people: Tom’s bike. Of for things: the end of the road. Noun + noun for a kind of thing: a bus driver.',
  czIntro: 'Angličtina spojuje dvě podstatná jména třemi způsoby. ’s u lidí: Tom’s bike (Tomovo kolo). Of u věcí: the end of the road (konec silnice). Dvě jména vedle sebe pro druh věci: a bus driver (řidič autobusu).',
  chart: ({ czs, tbl, plainTbl }) => `<h2>Chart: three ways</h2>${czs('Tabulka: tři způsoby')}
${tbl(['', 'Use it for', 'Example'], [
    ['’s', 'people and animals: whose is it?', '<b>Eva’s</b> phone, the <b>dog’s</b> bed'],
    ['of', 'things and parts of things', 'the name <b>of the street</b>, the end <b>of the film</b>'],
    ['noun + noun', 'what kind of thing is it?', 'a <b>train ticket</b>, a <b>garden chair</b>'],
  ])}
<h2>Where does the apostrophe go?</h2>${czs('Kam patří apostrof?')}
${plainTbl(['Who', 'Write', 'Example'], [
    ['one person', '’s', 'my <b>friend’s</b> car <span lang="cs">(jeden kamarád)</span>'],
    ['more people, the word ends in -s', 's’', 'my <b>friends’</b> car <span lang="cs">(víc kamarádů)</span>'],
    ['more people, no -s', '’s', 'the <b>children’s</b> room, <b>women’s</b> shoes'],
    ['two names', 'only the last one', '<b>Petr and Jana’s</b> flat'],
  ])}
<h2>A bus driver: the main word is last</h2>${czs('A bus driver: hlavní slovo je poslední')}
<p>The first noun works like an adjective. A <b>horse race</b> is a race. A <b>race horse</b> is a horse.</p>${czs('První slovo funguje jako přídavné jméno. A horse race je závod (dostih). A race horse je kůň (závodní).')}
<p>The first noun is normally singular, also with numbers: a <b>shoe</b> shop, a <b>ten-year-old</b> girl, a <b>three-day</b> trip. But: The trip took three <b>days</b>.</p>${czs('První slovo bývá v jednotném čísle, i s číslovkou: a shoe shop, a ten-year-old girl, a three-day trip. Ale: The trip took three days.')}
<h2>A wine glass or a glass of wine?</h2>${czs('A wine glass, nebo a glass of wine?')}
<p><b>A wine glass</b> is the glass, maybe empty. <b>A glass of wine</b> has wine in it. The same with a coffee cup and a cup of coffee.</p>${czs('A wine glass je sklenice na víno, třeba prázdná. A glass of wine je sklenka vína. Stejně tak a coffee cup a a cup of coffee.')}
<h2>Time and places can have ’s too</h2>${czs('Čas a místa mohou mít také ’s')}
<p><b>Today’s</b> lunch, <b>next week’s</b> lesson, <b>two weeks’</b> holiday, <b>Prague’s</b> restaurants.</p>${czs('Today’s lunch (dnešní oběd), next week’s lesson (hodina příští týden), two weeks’ holiday (dva týdny dovolené), Prague’s restaurants (pražské restaurace).')}`,
  steps: [
    ['1. Čí to je?', ['Člověk nebo zvíře: ’s. Česky „kolo mého bratra“, anglicky my brother’s bike. Pořadí je opačné.']],
    ['2. Část věci: of', ['The top of the page, the beginning of the book, the name of the street.']],
    ['3. Jaký druh?', ['Lístek na vlak = a train ticket. Zahradní židle = a garden chair. Česká předložka i přídavné jméno zmizí.', 'Hlavní slovo je vždycky na konci.']],
    ['4. Bez -s uprostřed', ['A toothbrush, a car park, a five-minute walk.']],
  ],
  faq: [
    ['Do I write one word or two?', 'There is no clear rule: a bus stop, a toothbrush. When you are not sure, write two words or check a dictionary.', 'Píše se to dohromady, nebo zvlášť?', 'Jasné pravidlo není: a bus stop, a toothbrush. Když si nejsi jistý, napiš dvě slova nebo se podívej do slovníku.'],
    ['Can I say the company’s director?', 'Yes. With companies, governments and other groups of people both ’s and of are fine.', 'Můžu říct the company’s director?', 'Ano. U firem, vlád a jiných skupin lidí jde ’s i of.'],
    ['Is it James’ or James’s?', 'You will see both. James’s is the form the grammar book uses with a similar name, Chris.', 'James’, nebo James’s?', 'Uvidíš obojí. James’s odpovídá tomu, jak učebnice píše podobné jméno Chris.'],
    ['Can ’s stand alone?', 'Yes: This bag is Jana’s. Also for homes: We’re at Petr’s.', 'Může ’s stát samo?', 'Ano: This bag is Jana’s. A také o něčím domově: We’re at Petr’s (jsme u Petra).'],
  ],
  mistakes: ['the bike of my brother → my brother’s bike', 'a driver of bus → a bus driver', 'a shoes shop → a shoe shop', 'a two-days trip → a two-day trip', 'the childrens’ toys → the children’s toys', 'my parent’s house (mum and dad) → my parents’ house', 'the street’s name → the name of the street'],
  links: ['Pronouns and possessives', 'Family Trees', 'Singular and plural', 'Word formation'],
  glyph: (Y) => `<circle cx="13" cy="18" r="7"/><circle cx="23" cy="18" r="7" stroke="${Y}"/>`,
  worksheet: { gapHead: 'Join the words in brackets. Use ’s, of or noun + noun.', rule: 'People: Eva’s phone. Things: the end of the street. A kind of thing: a train ticket (main word last, first word singular). More people: my friends’ car, but children’s, women’s.',
    gaps: [['This is ___. (bike / Tom)', 'B1'], ['I need a ___. (ticket / bus)', 'B1'], ['What’s the ___? (name / this song)', 'B1'], ['Where’s the ___? (room / children)', 'B1'], ['She’s an ___. (teacher / English)', 'B1'], ['We sat on ___. (chairs / garden)', 'B1']],
    choices: [['It’s a ___ walk.', ['ten-minute', 'ten-minutes', 'ten minutes’s'], 'B1'], ['My ___ names are Eva and Jan.', ['parents’', 'parent’s', 'parents'], 'B1'], ['I’d like ___, I’m thirsty.', ['a glass of water', 'a water glass', 'a water’s glass'], 'B1'], ['He works in a ___.', ['shoe shop', 'shoes shop', 'shop of shoe'], 'B1'], ['Sign at the ___.', ['bottom of the page', 'page’s bottom', 'page bottom of'], 'B1']] },
};
