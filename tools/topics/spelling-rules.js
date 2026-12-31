module.exports = {
  name: 'Spelling rules', cz: 'Pravopis: koncovky -s, -ing, -ed, -er, -ly', grammar: true, section: 'Grammar',
  ids: ['spr-s-gap', 'spr-ing-circle', 'spr-ed-gap', 'spr-adj-quiz', 'spr-fix-write'],
  seo: { title: 'English spelling rules: studies, stopped, making, bigger', h1: 'Spelling rules', desc: 'Why study, studies but play, plays. When to double a letter and when e goes away. Four rules with drawings, Czech help, exercises and a free worksheet.' },
  intro: 'When you add an ending such as -s, -ing, -ed, -er or -ly, the word sometimes changes: city, cities; stop, stopping; make, making. There are four rules, and the same four work for nouns, verbs and adjectives.',
  czIntro: 'Když ke slovu přidáš koncovku -s, -ing, -ed, -er nebo -ly, slovo se někdy změní: city, cities; stop, stopping; make, making. Pravidla jsou čtyři a platí pro podstatná jména, slovesa i přídavná jména.',
  chart: ({ czs, tbl, pic, photoGrid }) => `<h2>Rule 1: -s or -es?</h2>${czs('Pravidlo 1: -s, nebo -es?')}
<p>After <b>s, sh, ch, x</b> add <b>-es</b>, because -s alone would be hard to say.</p>${czs('Po s, sh, ch, x přidej -es, samotné -s by se špatně vyslovovalo.')}
${tbl(['Ends in', 'Add', 'Examples'], [
    ['s, sh, ch, x', '<b>-es</b>', 'bus<b>es</b>, wash<b>es</b>, watch<b>es</b>, box<b>es</b>'],
    ['go, do, potato, tomato', '<b>-es</b>', 'go<b>es</b>, do<b>es</b>, potato<b>es</b>, tomato<b>es</b>'],
    ['the rest', '<b>-s</b>', 'book<b>s</b>, work<b>s</b>, dog<b>s</b>'],
  ])}
<h2>Rule 2: words with y at the end</h2>${czs('Pravidlo 2: slova s y na konci')}
${pic('spell-y')}
<p>Look at the letter before y. After a consonant y changes. After a vowel (a, e, o, u) it stays.</p>${czs('Podívej se na písmeno před y. Po souhlásce se y mění. Po samohlásce (a, e, o, u) zůstává.')}
${tbl(['', 'try, easy', 'play'], [
    ['-s', 'tr<b>ies</b>', 'pla<b>ys</b>'],
    ['-ed', 'tr<b>ied</b>', 'pla<b>yed</b>'],
    ['-er, -est', 'eas<b>ier</b>, eas<b>iest</b>', ''],
    ['-ly', 'eas<b>ily</b>', ''],
    ['-ing', 'tr<b>ying</b>', 'pla<b>ying</b>'],
  ])}
<p>Before <b>-ing</b> y never changes: studying, trying. Three past forms are different: <b>paid, said, laid</b>.</p>${czs('Před -ing se y nemění nikdy: studying, trying. Tři minulé tvary jsou jiné: paid, said, laid.')}
<h2>Rule 3: words with e at the end</h2>${czs('Pravidlo 3: slova s e na konci')}
${pic('spell-e')}
${tbl(['Ending', 'What happens', 'Examples'], [
    ['-ing', 'e goes away', 'writ<b>ing</b>, liv<b>ing</b>, com<b>ing</b>'],
    ['-ed, -er, -est', 'add only -d, -r, -st', 'live<b>d</b>, nice<b>r</b>, nice<b>st</b>'],
    ['-ly', 'e stays', 'nice<b>ly</b>, safe<b>ly</b>'],
    ['-le + -ly', 'e changes to y', 'gentle, gent<b>ly</b>; possible, possib<b>ly</b>'],
    ['-ie + -ing', 'ie changes to y', 'lie, l<b>ying</b>; die, d<b>ying</b>'],
  ])}
<h2>Rule 4: double the last letter?</h2>${czs('Pravidlo 4: zdvojit poslední písmeno?')}
${pic('spell-double')}
<p>It works the same for adjectives: big, bi<b>gg</b>er; hot, ho<b>tt</b>est; but cheap, cheaper and long, longer.</p>${czs('Stejně je to u přídavných jmen: big, bigger; hot, hottest; ale cheap, cheaper a long, longer.')}
<p>In a longer word listen to the stress. If the end is strong, double: be<b>GIN</b>, begi<b>nn</b>ing. If it is weak, don’t: <b>O</b>pen, opening. We never double w, x or y: showing, fixed, played.</p>${czs('U delšího slova poslouchej přízvuk. Je na konci: zdvoj (beGIN, beginning). Není na konci: nezdvojuj (Open, opening). W, x a y se nezdvojují nikdy: showing, fixed, played.')}
<p>British English doubles <b>l</b> even without the stress: travel, trave<b>ll</b>ing. American English doesn’t: traveling.</p>${czs('Britská angličtina zdvojuje l i bez přízvuku: travelling. Americká ne: traveling.')}`,
  steps: [
    ['1. Podívej se na konec slova', ['Končí na y, e, nebo na jednu souhlásku?']],
    ['2. Y', ['Souhláska před ním: y se mění (tried). Samohláska: zůstává (played). Před -ing vždycky zůstává.']],
    ['3. E', ['Před -ing pryč (making). Jinak přidej jen d, r, st (danced, nicer).']],
    ['4. Jedna samohláska a jedna souhláska', ['Zdvoj: stopped, bigger. Dvě a dvě ne: rained, helped.']],
  ],
  faq: [
    ['Is it travelling or traveling?', 'Travelling is British, traveling is American. Choose one and keep it in the whole text.', 'Travelling, nebo traveling?', 'Travelling je britské, traveling americké. Vyber si jedno a drž se ho v celém textu.'],
    ['Why visited but preferred?', 'The stress. VISit is strong at the beginning, so one t. PreFER is strong at the end, so double r.', 'Proč visited, ale preferred?', 'Kvůli přízvuku. VISit má přízvuk na začátku, proto jedno t. PreFER na konci, proto dvě r.'],
    ['Are there more words like potatoes?', 'Potatoes and tomatoes are the ones you need most. Many others take only -s: photos, pianos, videos.', 'Je víc slov jako potatoes?', 'Nejvíc potřebuješ potatoes a tomatoes. Hodně dalších má jen -s: photos, pianos, videos.'],
  ],
  mistakes: ['studys → studies', 'plaied → played', 'writeing → writing', 'stoped → stopped', 'swiming → swimming', 'happend → happened'],
  links: ['Present simple', 'Past simple', 'Singular and plural', 'Comparatives and superlatives', 'Adjectives and adverbs', 'American and British grammar'],
  glyph: (Y) => `<path d="M8 26l3-1 14-14-2-2L9 23z"/><path d="M22 26h6M25 23v6" stroke="${Y}"/>`,
  worksheet: { gapHead: 'Write the word with the right ending.', rule: 'watch, watches. city, cities, but boy, boys. make, making. stop, stopping, but rain, raining and help, helping. big, bigger. easy, easily.',
    gaps: [['Two ___ (baby) are crying.', 'A2'], ['She ___ (wash) her hair every day.', 'A2'], ['I’m ___ (write) a letter.', 'A2'], ['We ___ (stop) at the red light.', 'B1'], ['He ___ (carry) my bag yesterday.', 'B1'], ['My room is ___ (big) than yours.', 'A2']],
    choices: [['They are ___ in the sea.', ['swimming', 'swiming', 'swimmeing'], 'A2'], ['She ___ French at school.', ['studies', 'studys', 'studyes'], 'A2'], ['He ___ the piano last night.', ['played', 'plaied', 'plaid'], 'A2'], ['It’s ___ to rain.', ['beginning', 'begining', 'beggining'], 'B1'], ['I ___ found your house.', ['easily', 'easyly', 'easely'], 'B1']] },
};
