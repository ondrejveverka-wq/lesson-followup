module.exports = {
  name: 'Linking words', cz: 'Spojovací výrazy', grammar: false, section: 'Words and phrases',
  also: ['c1-link-quiz', 'c1-link-gap', 'debate-gap', 'mfy-livecam-quiz-b2', 'mfy-livecam-gap-b2', 'mfy-livecam-write-b2'],
  intro: 'Linking words show how two ideas belong together: contrast (although, however, despite), reason (because, due to), result (so, therefore), addition (also, moreover) and condition (unless, in case). The meaning is usually easy. The difficult part is what comes after the word: a whole clause, only a noun, or a new sentence with a comma.',
  czIntro: 'Spojovací výrazy ukazují, jak k sobě dvě myšlenky patří: protiklad (although, however, despite), důvod (because, due to), výsledek (so, therefore), přidání (also, moreover) a podmínka (unless, in case). Význam bývá snadný. Těžší je, co po nich následuje: celá věta, jen podstatné jméno, nebo nová věta s čárkou.',
  chart: ({ czs, tbl }) => `<h2>Chart: three groups of linking words</h2>${czs('Tabulka: tři skupiny spojovacích výrazů')}
<p>First ask what comes next. That decides which word fits.</p>${czs('Nejdřív se podívej, co následuje. Podle toho vybereš správné slovo.')}
${tbl(['', '+ subject + verb', '+ noun or -ing', 'new sentence + comma'], [
    ['Contrast', '<b>although</b>, <b>even though</b>, <b>though</b>, <b>but</b>, <b>while</b>, <b>whereas</b>', '<b>despite</b>, <b>in spite of</b>', '<b>However,</b> <b>On the other hand,</b>'],
    ['Reason', '<b>because</b>, <b>as</b>, <b>since</b>', '<b>because of</b>, <b>due to</b>, <b>owing to</b>, <b>thanks to</b>', ''],
    ['Result', '<b>so</b>', '', '<b>Therefore,</b> <b>As a result,</b>'],
    ['Addition', '<b>and</b>', '<b>as well as</b>, <b>in addition to</b>, <b>besides</b>', '<b>Moreover,</b> <b>In addition,</b> <b>Besides,</b>'],
  ])}
<p><b>One idea, three ways:</b></p>${czs('Jedna myšlenka třemi způsoby:')}
<ul><li><b>Although</b> the tickets were expensive, we went to the concert.</li><li><b>Despite</b> the high price, we went to the concert.</li><li>The tickets were expensive. <b>However,</b> we went to the concert.</li></ul>
<h2>Contrast: although, despite, however</h2>${czs('Protiklad: although, despite, however')}
<p><b>Although</b>, <b>though</b> and <b>even though</b> need a subject and a verb. <b>Even though</b> is the strongest. In speaking, <b>though</b> often comes at the end: The room was small. I liked the view, <b>though</b>.</p>${czs('Po although, though a even though je podmět a sloveso. Even though je nejsilnější. V mluvené řeči stojí though často na konci věty a znamená „ale, i když“.')}
<p><b>Despite</b> and <b>in spite of</b> mean the same. After them use a noun, a pronoun or -ing: despite the noise, despite this, despite <b>feeling</b> ill. There is no “of” after despite. If you need a whole clause, say <b>despite the fact that</b> she felt ill.</p>${czs('Despite a in spite of znamenají totéž (navzdory). Následuje podstatné jméno, zájmeno nebo tvar -ing. Po despite není of. Když potřebuješ celou větu, řekni despite the fact that.')}
<p><b>However</b> does not join two clauses. Put a full stop (or a semicolon) before it and a comma after it.</p>${czs('However dvě věty nespojí. Před ním je tečka (nebo středník), za ním čárka.')}
<p><b>While</b> and <b>whereas</b> compare two things: My sister loves the mountains, <b>whereas</b> I prefer the sea.</p>${czs('While a whereas porovnávají dvě věci (zatímco, kdežto).')}
<h2>Reason and result</h2>${czs('Důvod a výsledek')}
<p><b>Because</b> + subject + verb, <b>because of</b> + noun: We were late <b>because</b> the road was closed. We were late <b>because of</b> the snow. <b>Due to</b> and <b>owing to</b> work like because of and sound more formal.</p>${czs('Because + celá věta (protože), because of + podstatné jméno (kvůli). Due to a owing to fungují jako because of a znějí formálněji.')}
<p><b>So</b> gives the result: The road was closed, <b>so</b> we were late. In a formal text you can write: The road was closed. <b>Therefore,</b> we were late.</p>${czs('So uvádí výsledek (takže). Ve formálním textu můžeš použít therefore (proto).')}
<h2>Condition: unless, as long as, in case</h2>${czs('Podmínka: unless, as long as, in case')}
${tbl(['', 'Meaning', 'Example'], [
    ['unless', 'if … not<br><span lang="cs">pokud ne</span>', 'You won’t get a seat <b>unless</b> you book today.'],
    ['as long as, provided (that)', 'only if<br><span lang="cs">pokud, pod podmínkou že</span>', 'You can stay here <b>as long as</b> you are quiet.'],
    ['in case', 'because it is possible<br><span lang="cs">pro případ, že</span>', 'Take a sandwich <b>in case</b> you get hungry.'],
  ])}
<p>After these words use a present form for the future, not will.</p>${czs('Po těchto výrazech mluvíme o budoucnosti přítomným časem, ne s will.')}
<h2>Formal or informal?</h2>${czs('Formální, nebo neformální?')}
${tbl(['Everyday', 'More formal'], [['but', 'however, whereas'], ['so', 'therefore, as a result, consequently'], ['because of', 'due to, owing to'], ['also, besides', 'moreover, furthermore, in addition']])}`,
  steps: [
    ['1. Podívej se, co následuje', ['Podmět a sloveso: although, even though, because, so. Although it was late, … = Ačkoli bylo pozdě, …', 'Jen podstatné jméno nebo -ing: despite, in spite of, because of, due to. Despite the weather… = Navzdory počasí…', 'Nová věta: However, Therefore, Moreover. Před slovem je tečka, za ním čárka.']],
    ['2. Although a but nikdy spolu', ['Na jeden protiklad stačí jedno slovo: Although he was ill, he came. Nebo: He was ill, but he came.']],
    ['3. Kvůli, nebo protože?', ['Protože = because + věta: because it was raining. Kvůli = because of + podstatné jméno: because of the rain.']],
    ['4. Unless už zápor obsahuje', ['Unless you hurry = pokud si nepospíšíš. Druhý zápor nepřidávej: ne unless you don’t hurry.']],
  ],
  faq: [
    ['What is the difference between although and despite?', 'The meaning is the same, the grammar is not. After although comes a subject and a verb: although it was cold. After despite comes a noun, a pronoun or -ing: despite the cold.', 'Jaký je rozdíl mezi although a despite?', 'Význam je stejný, stavba věty ne. Po although je podmět a sloveso: although it was cold. Po despite je podstatné jméno, zájmeno nebo -ing: despite the cold.'],
    ['Can I use however like but?', 'Not in the same place. But joins two parts of one sentence: It is small, but it is cosy. However starts a new sentence: It is small. However, it is cosy.', 'Můžu použít however jako but?', 'Ne na stejném místě. But spojuje dvě části jedné věty: It is small, but it is cosy. However začíná novou větu: It is small. However, it is cosy.'],
    ['Is in case the same as if?', 'No. If: I will buy some milk if we need it (first I will find out). In case: I will buy some milk in case we need it (I buy it now, to be ready).', 'Je in case totéž co if?', 'Ne. If: koupím mléko, pokud ho budeme potřebovat (nejdřív to zjistím). In case: koupím mléko pro případ, že ho budeme potřebovat (koupím ho hned).'],
    ['Do I need a comma?', 'When although, because or unless starts the sentence, put a comma after the first part: Although it is old, it works. When it is in the middle, you usually do not need one: It works although it is old.', 'Potřebuju čárku?', 'Když věta začíná slovem although, because nebo unless, napiš čárku po první části: Although it is old, it works. Uprostřed věty čárka většinou není: It works although it is old. Pozor, v češtině před „ačkoli“ a „protože“ čárka je.'],
  ],
  mistakes: ['Despite of the rain → Despite the rain', 'Despite it was raining → Although it was raining', 'Although it was cheap, but it was good → Although it was cheap, it was good', 'because of it was late → because it was late', 'It was late, however we stayed → It was late. However, we stayed', 'unless you don’t hurry → unless you hurry'],
  links: ['Conditionals', 'Relative clauses', 'Prepositions'],
  worksheet: { gapHead: 'Write one word: although, despite, however, because, so, unless or whereas.', rule: 'although, because, so, unless + subject + verb. despite, because of + noun or -ing. However starts a new sentence and has a comma after it.',
    gaps: [['We missed the start of the film ___ the bus was late.', 'B1'], ['The bus was late, ___ we missed the start of the film.', 'B1'], ['___ the soup was cold, I ate it all.', 'B1'], ['___ the cold soup, it was a nice dinner.', 'B1'], ['The hotel is very modern. ___, the rooms are quite small.', 'B1'], ['You can’t open this door ___ you have a key.', 'B1'], ['My brother is very quiet, ___ I talk all the time.', 'B2']],
    choices: [['___ feeling tired, she finished the report.', ['Despite', 'Although', 'However'], 'B1'], ['The match was cancelled ___ the snow.', ['because of', 'because', 'so'], 'B1'], ['Take my number ___ you get lost.', ['in case', 'unless', 'despite'], 'B2'], ['You can use my bike ___ you bring it back by six.', ['as long as', 'unless', 'in case'], 'B2'], ['Sales fell in May. ___, we had to close one shop.', ['As a result', 'Although', 'Due to'], 'B2']] },
};
