module.exports = {
  name: 'In, on, by: fixed phrases', cz: 'Ustálená spojení s in, on, by', grammar: true, section: 'Grammar',
  ids: ['fixp-by-circle', 'fixp-na-quiz', 'fixp-phrase-gap', 'fixp-with-circle', 'fixp-fix-write'],
  seo: { title: 'By bus, on foot, on holiday, in love: fixed phrases with exercises', h1: 'In, on, by: fixed phrases', desc: 'By bus but on foot, on holiday, in the rain, by mistake, on purpose. Fixed phrases with in, on, at and by in one chart, exercises and a free worksheet.' },
  intro: 'Some phrases have a fixed preposition: on holiday, in love, by bus, on purpose. There is often no logic in it, so learn the two or three words together, as one word.',
  czIntro: 'Některá spojení mají pevnou předložku: on holiday (na dovolené), in love (zamilovaný), by bus (autobusem), on purpose (schválně). Logika v tom často není, proto se uč celé spojení najednou.',
  chart: ({ czs, tbl, pic, photoGrid }) => `<h2>By bus, but on foot</h2>${czs('Autobusem, ale pěšky')}
${pic('by-or-in')}
${tbl(['How do you travel?', 'Examples'], [
    ['<b>by</b> + bus, car, train, plane, bike', 'I go to work <b>by bus</b>. (no the, no a, no my)'],
    ['<b>on foot</b>', 'It’s near. We can go <b>on foot</b>.'],
    ['with the, a, my: <b>in</b> a car or taxi', 'We came <b>in my car</b>. She left <b>in a taxi</b>.'],
    ['with the, a, my: <b>on</b> the rest', 'I was <b>on the bus</b>. He came <b>on his bike</b>.'],
  ])}
<p>By has nothing between: by car. As soon as you add my, the or a, by goes away: <b>in my car</b>, <b>on the train</b>.</p>${czs('Po by nic nevkládej: by car. Jakmile přidáš my, the nebo a, by zmizí: in my car, on the train.')}
${photoGrid([
  ['train', 'A steam train in a forest', 'They’re travelling <b>by train</b>.', 'Cestují vlakem.'],
  ['bank', 'A hand holds four bank cards', 'You can pay <b>by card</b>.', 'Můžeš platit kartou.'],
  ['citystreet', 'People cross a street', 'They’re going <b>on foot</b>.', 'Jdou pěšky.'],
])}
<h2>Chart: in, on, at, by</h2>${czs('Tabulka: in, on, at, by')}
${tbl(['', 'Phrase', 'Czech'], [
    ['<b>in</b>', 'in the rain, in the sun, in the dark', '<span lang="cs">v dešti, na slunci, potmě</span>'],
    ['', 'in English, in euros', '<span lang="cs">anglicky, v eurech</span>'],
    ['', 'in love, in a good mood', '<span lang="cs">zamilovaný, v dobré náladě</span>'],
    ['', 'in my opinion', '<span lang="cs">podle mě</span>'],
    ['<b>on</b>', 'on holiday, on a trip, on business', '<span lang="cs">na dovolené, na výletě, služebně</span>'],
    ['', 'on TV, on the radio, on the phone', '<span lang="cs">v televizi, v rádiu, po telefonu</span>'],
    ['', 'on fire, on strike, on a diet', '<span lang="cs">v plamenech, ve stávce, na dietě</span>'],
    ['', 'on purpose, on the whole', '<span lang="cs">schválně, celkově</span>'],
    ['<b>at</b>', 'at the age of ten, at 90 km an hour', '<span lang="cs">v deseti letech, devadesátkou</span>'],
    ['<b>by</b>', 'by mistake, by accident', '<span lang="cs">omylem</span>'],
    ['', 'by chance', '<span lang="cs">náhodou</span>'],
    ['', 'by hand, by post, by card', '<span lang="cs">ručně, poštou, kartou</span>'],
  ])}
<p>Two opposites that students mix up: <b>by mistake</b> (you didn’t want to) and <b>on purpose</b> (you wanted to).</p>${czs('Dva protiklady, které se pletou: by mistake (omylem) a on purpose (schválně).')}
<h2>By or with?</h2>${czs('By, nebo with?')}
${pic('who-or-tool')}
${tbl(['', 'Example', 'Czech'], [
    ['<b>by</b> + who did it', 'The cake was made <b>by</b> my dad.', '<span lang="cs">upekl ho táta</span>'],
    ['<b>with</b> + the thing you use', 'Cut it <b>with</b> a knife.', '<span lang="cs">nožem</span>'],
    ['<b>by</b> + author', 'a song <b>by</b> Adele, a book <b>by</b> Čapek', '<span lang="cs">od Adele, od Čapka</span>'],
    ['<b>by</b> + -ing: how', 'I learned it <b>by watching</b> films.', '<span lang="cs">díváním na filmy</span>'],
  ])}
<h2>Two more jobs for by</h2>${czs('Ještě dva významy by')}
<ul><li><b>next to:</b> Our table is <b>by</b> the window.${czs('u okna, vedle')}</li>
<li><b>how much:</b> The rent went up <b>by</b> five per cent.${czs('o pět procent')}</li></ul>
<p>With time, by means not later than: by Friday. That is in During, for, while, by, until.</p>${czs('U času znamená by „nejpozději do“: by Friday. Víc v článku During, for, while, by, until.')}`,
  steps: [
    ['1. Čím cestuješ?', ['by bus, by car, by train. Výjimka: on foot.']],
    ['2. Je tam my, the nebo a?', ['Pak ne by, ale in my car, in a taxi, on the bus, on my bike.']],
    ['3. Kdo, nebo čím?', ['Kdo to udělal: by my sister. Čím to udělal: with a knife.']],
    ['4. Zbytek se uč jako jedno slovo', ['onholiday, bymistake, inlove. Řekni si je pětkrát nahlas ve vlastní větě.']],
  ],
  faq: [
    ['Can I say by foot?', 'People will understand you, and you may hear it. The usual phrase is on foot, so use that one.', 'Můžu říct by foot?', 'Lidé ti porozumí a občas to uslyšíš. Obvyklé spojení je ale on foot, tak používej to.'],
    ['Is it by cash or in cash?', 'Pay in cash, or just pay cash. But pay by card.', 'By cash, nebo in cash?', 'Pay in cash, nebo jen pay cash. Ale pay by card.'],
    ['Is it on holiday or on holidays?', 'On holiday, without -s, even when it is long: They’re on holiday for three weeks. Americans say on vacation.', 'On holiday, nebo on holidays?', 'On holiday, bez -s, i když je dovolená dlouhá: They’re on holiday for three weeks. Američané říkají on vacation.'],
  ],
  mistakes: ['by my car → in my car', 'by the bus → by bus, on the bus', 'in TV → on TV', 'by a mistake → by mistake', 'a song from Adele → a song by Adele', 'on the rain → in the rain'],
  links: ['Prepositions', 'In, on, at: places', 'Dependent prepositions', 'Collocations'],
  glyph: (Y) => `<rect x="8" y="10" width="20" height="14" rx="3"/><path d="M8 17h20" stroke="${Y}"/><circle cx="13" cy="26" r="2" fill="${Y}" stroke="none"/><circle cx="23" cy="26" r="2" fill="${Y}" stroke="none"/>`,
  worksheet: { gapHead: 'Write in, on, by or with.', rule: 'by bus, by car, but on foot, in my car, on the bus. on holiday, on TV, on purpose. in love, in the rain, in English. by mistake, by chance.',
    gaps: [['I go to school ___ bus.', 'A2'], ['It isn’t far. We can go ___ foot.', 'A2'], ['She’s ___ holiday this week.', 'A2'], ['Sorry! I did it ___ mistake.', 'B1'], ['He cut the bread ___ a small knife.', 'B1'], ['They’re walking ___ the rain.', 'B1']],
    choices: [['We went there ___ car.', ['in my', 'by my', 'by the'], 'B1'], ['Is there anything good ___ TV?', ['on', 'in', 'at'], 'A2'], ['This book is ___ Karel Čapek.', ['by', 'from', 'with'], 'B1'], ['He did it ___ purpose.', ['on', 'by', 'in'], 'B1'], ['How do you say it ___ English?', ['in', 'on', 'by'], 'A2']] },
};
