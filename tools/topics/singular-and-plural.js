module.exports = {
  name: 'Singular and plural', cz: 'Jednotné a množné číslo', grammar: true, section: 'Grammar',
  ids: ['pl-spelling-gap', 'pl-is-or-are-circle', 'pl-pair-quiz', 'pl-fix-write'],
  also: ['plurals-gap', 'keys-plurals', 'keys-gap'],
  intro: 'For more than one, add -s: one key, two keys. Some words change (man, men), some always take are (trousers, police, people), and news always takes is.',
  czIntro: 'Když je věcí víc, přidej -s: one key, two keys. Některá slova se mění celá (man, men), u jiných je vždy are (trousers, police, people) a news má vždy is.',
  chart: ({ czs, tbl, plainTbl }) => `<h2>Chart: how to make the plural</h2>${czs('Tabulka: jak vytvořit množné číslo')}
${plainTbl(['The word ends in', 'What to do', 'Example'], [
    ['most words', '+ <b>s</b>', 'key, key<b>s</b>; phone, phone<b>s</b>'],
    ['-s, -ss, -sh, -ch, -x', '+ <b>es</b>', 'bus, bus<b>es</b>; box, box<b>es</b>; watch, watch<b>es</b>'],
    ['consonant + y', 'y → <b>ies</b>', 'city, cit<b>ies</b>; baby, bab<b>ies</b>'],
    ['vowel + y', '+ <b>s</b>', 'boy, boy<b>s</b>; day, day<b>s</b>'],
    ['some words in -o', '+ <b>es</b>', 'tomato, tomato<b>es</b>; potato, potato<b>es</b> (but photos, pianos)'],
    ['some words in -f, -fe', 'f → <b>ves</b>', 'knife, kni<b>ves</b>; shelf, shel<b>ves</b>'],
  ])}
<h2>Words that change completely</h2>${czs('Slova, která se mění celá')}
${tbl(['One', 'More', 'Česky'], [
    ['man, woman', 'men, women', 'muž, žena'],
    ['child', 'children', 'dítě'],
    ['person', 'people', 'člověk, lidé'],
    ['foot, tooth', 'feet, teeth', 'noha, zub'],
    ['mouse', 'mice', 'myš'],
    ['sheep, fish', 'sheep, fish', 'ovce, ryba'],
  ])}
<h2>One thing, but are: trousers</h2>${czs('Jedna věc, ale are: kalhoty')}
<p>Things with two parts are plural in English: <b>trousers</b>, <b>jeans</b>, <b>shorts</b>, <b>glasses</b>, <b>scissors</b>. So: My jeans <b>are</b> dirty. Where <b>are</b> my glasses?</p>${czs('Věci ze dvou částí jsou v angličtině množné, podobně jako české kalhoty, brýle a nůžky: My jeans are dirty.')}
<p>Do not say “a trousers”. To count them, use <b>a pair of</b>: a pair of jeans, two pairs of glasses.</p>${czs('Neříkej „a trousers“. Když je chceš počítat, použij a pair of: a pair of jeans (jedny džíny), two pairs of glasses (dvoje brýle).')}
<h2>It ends in -s, but is: news</h2>${czs('Končí na -s, ale is: news')}
<p><b>News</b> is singular: The news <b>is</b> good. School subjects and sports in -ics too: Physics <b>is</b> hard. Gymnastics <b>is</b> on TV. And <b>maths is</b> easy for her.</p>${czs('News je jednotné číslo: The news is good. Stejně tak předměty a sporty na -ics: Physics is hard. A také maths is easy.')}
<h2>No -s, but are: people and police</h2>${czs('Bez -s, ale are: people a police')}
<p><b>People</b> <b>are</b> waiting outside. The <b>police</b> <b>are</b> here. One of them is <b>a police officer</b>, not “a police”.</p>${czs('People are waiting outside. The police are here. Jeden policista je a police officer, ne „a police“.')}
<p>With <b>family</b>, <b>team</b> or <b>government</b> you can use both: My team <b>is</b> or <b>are</b> playing well. Think of one group, or of the people in it.</p>${czs('U slov family, team nebo government jde obojí: buď myslíš na celek (is), nebo na jednotlivé lidi (are).')}
<h2>Ten years is a long time</h2>${czs('Deset let je dlouhá doba')}
<p>An amount of money, time or distance is one thing: Twenty euros <b>is</b> too much. Five kilometres <b>is</b> not far.</p>${czs('Částku, dobu nebo vzdálenost bereme jako jeden celek: Twenty euros is too much. Five kilometres is not far.')}`,
  steps: [
    ['1. Nejdřív koncovka', ['Většinou stačí -s. Po sykavkách (bus, box, watch) přidej -es, jinak by se slovo nedalo vyslovit.', 'City má před y souhlásku, proto cities. Boy má před y samohlásku, proto boys.']],
    ['2. Nauč se pár výjimek', ['Man, men. Woman, women. Child, children. Foot, feet. Tooth, teeth. Person, people. Už žádné další -s nepřidávej: childrens je špatně.']],
    ['3. Is, nebo are?', ['Are: trousers, jeans, glasses, scissors, people, police.', 'Is: news, maths, physics a každá částka nebo doba.']],
    ['4. Zprávy a peníze', ['Česky „zprávy jsou“, anglicky the news is. Česky „peníze jsou“, anglicky the money is.']],
  ],
  faq: [
    ['Is it people is or people are?', 'People are. People is the plural of person: Many people are here. Persons is found mostly in very formal texts.', 'Je správně people is, nebo people are?', 'People are. People je množné číslo od person: Many people are here. Persons najdeš hlavně ve velmi formálních textech.'],
    ['How do I say “jedna zpráva”?', 'Some news or a piece of news: I have some good news. Never a news.', 'Jak řeknu „jedna zpráva“?', 'Some news nebo a piece of news: I have some good news. Nikdy ne a news.'],
    ['Why is it glasses are, when I have only one?', 'Because there are two glasses in the frame, one for each eye. For one set say a pair of glasses.', 'Proč glasses are, když mám jen jedny?', 'Protože jsou v obroučkách dvě skla, pro každé oko jedno. Jedny brýle jsou a pair of glasses.'],
    ['How do you say women?', 'The first vowel changes too: woman is /ˈwʊmən/, women is /ˈwɪmɪn/.', 'Jak se čte women?', 'Mění se i první samohláska: woman čti „vumen“, women „vimin“.'],
  ],
  mistakes: ['two childs → two children', 'a new jeans → a new pair of jeans', 'The news are good → The news is good', 'The police is here → The police are here', 'People is nice here → People are nice here', 'three womans → three women', 'My trousers is wet → My trousers are wet'],
  links: ['Articles', 'Much, many, some, any', 'There is, there are', 'Clothes'],
  glyph: (Y) => `<circle cx="11" cy="18" r="5"/><circle cx="24" cy="12.500" r="4.500" stroke="${Y}"/><circle cx="24" cy="24.500" r="4.500" stroke="${Y}"/>`,
  worksheet: { gapHead: 'Write the plural of the word in brackets, or is / are.', rule: 'Trousers, glasses, scissors, people, police: are. News, maths, physics, ten euros: is. One set of a thing with two parts: a pair of jeans.',
    gaps: [['I have two ___ (child).', 'A1'], ['There are three ___ (box) in the hall.', 'A1'], ['We visited five ___ (city) in Italy.', 'A1'], ['My ___ (foot) are cold.', 'A2'], ['The news ___ good today.', 'A2'], ['Where ___ my glasses?', 'A2'], ['The police ___ outside.', 'A2']],
    choices: [['I need a new ___ of jeans.', ['pair', 'piece', 'two'], 'A2'], ['Ten euros ___ enough.', ['is', 'are', 'be'], 'A2'], ['A lot of ___ like coffee.', ['people', 'persones', 'peoples'], 'A1'], ['Maths ___ easy for her.', ['is', 'are', 'be'], 'A2'], ['I have ___ for you.', ['some news', 'a news', 'two news'], 'A2']] },
};
