module.exports = {
  name: 'All English tenses', cz: 'Přehled anglických časů', grammar: true, section: 'Grammar',
  ids: ['tns-now-circle', 'tns-past-circle', 'tns-name-quiz', 'tns-form-gap', 'tns-fix-write'],
  seo: { title: 'All English tenses in one chart, with time lines and exercises', h1: 'All English tenses in one place', desc: 'All English tenses on three time lines: now, past, future. Form, question, negative and meaning, with Czech help, exercises and a free worksheet.' },
  intro: 'English has two times, present and past, and each has four forms: I cook, I am cooking, I have cooked, I have been cooking. For the future we use will, going to and the present. Look at the time lines first, then at the chart.',
  czIntro: 'Angličtina má dva časy, přítomný a minulý, a každý má čtyři podoby: I cook, I am cooking, I have cooked, I have been cooking. O budoucnosti mluvíme pomocí will, going to a přítomného času. Nejdřív se podívej na časové osy, potom na tabulku.',
  chart: ({ czs, tbl, pic, photoGrid }) => `<h2>Now: four ways to say it</h2>${czs('Teď: čtyři možnosti')}
${pic('tenses-now')}
<h2>Yesterday at eight</h2>${czs('Včera v osm')}
${pic('tenses-then')}
<h2>Tomorrow at eight</h2>${czs('Zítra v osm')}
${pic('tenses-future')}
<p>There is no special future ending in English. We use <b>will</b>, <b>going to</b> or a present tense: I’m meeting Eva tomorrow. When to use which is in Future forms.</p>${czs('Budoucí koncovka v angličtině není. Používáme will, going to nebo přítomný čas: I’m meeting Eva tomorrow. Kdy co, to je v článku Future forms.')}
<h2>Chart: form, question, negative</h2>${czs('Tabulka: tvar, otázka, zápor')}
${tbl(['Tense', 'Positive', 'Question', 'Negative'], [
    ['Present simple', 'She cook<b>s</b>.', '<b>Does</b> she cook?', 'She <b>doesn’t</b> cook.'],
    ['Present continuous', 'She<b>’s</b> cook<b>ing</b>.', '<b>Is</b> she cooking?', 'She <b>isn’t</b> cooking.'],
    ['Present perfect', 'She<b>’s</b> cook<b>ed</b>.', '<b>Has</b> she cooked?', 'She <b>hasn’t</b> cooked.'],
    ['Present perfect continuous', 'She<b>’s been</b> cook<b>ing</b>.', '<b>Has</b> she been cooking?', 'She <b>hasn’t</b> been cooking.'],
    ['Past simple', 'She cook<b>ed</b>.', '<b>Did</b> she cook?', 'She <b>didn’t</b> cook.'],
    ['Past continuous', 'She <b>was</b> cook<b>ing</b>.', '<b>Was</b> she cooking?', 'She <b>wasn’t</b> cooking.'],
    ['Past perfect', 'She<b>’d</b> cook<b>ed</b>.', '<b>Had</b> she cooked?', 'She <b>hadn’t</b> cooked.'],
    ['Past perfect continuous', 'She<b>’d been</b> cook<b>ing</b>.', '<b>Had</b> she been cooking?', 'She <b>hadn’t</b> been cooking.'],
  ])}
<p>The question moves one small word to the front: <b>Is</b> she cooking? The simple tenses have no small word, so they borrow <b>do, does, did</b>.</p>${czs('V otázce jde dopředu jedno pomocné slovo: Is she cooking? Prosté časy žádné nemají, tak si půjčují do, does, did.')}
<h2>What each one means</h2>${czs('Co který znamená')}
${tbl(['', 'Think of', 'Czech'], [
    ['<b>simple</b><br>I cook, I cooked', 'a habit, a fact, one finished thing', '<span lang="cs">zvyk, fakt, jedna hotová věc</span>'],
    ['<b>continuous</b><br>am, was + -ing', 'in the middle of it', '<span lang="cs">zrovna to probíhá nebo probíhalo</span>'],
    ['<b>perfect</b><br>have, had + third form', 'before now, before then', '<span lang="cs">do teď, nebo před něčím v minulosti</span>'],
    ['<b>perfect continuous</b><br>have, had been + -ing', 'how long until now, until then', '<span lang="cs">jak dlouho až do teď nebo do tehdy</span>'],
  ])}
${photoGrid([
  ['train', 'A steam train in a forest', 'The train <b>is coming</b>.', 'Vlak zrovna přijíždí.'],
  ['museum', 'A woman stands in front of paintings', 'She <b>has been looking</b> at the paintings for an hour.', 'Už hodinu se dívá na obrazy.'],
])}
<h2>Small words that help you choose</h2>${czs('Slovíčka, která napovídají')}
${tbl(['Word', 'Usual tense'], [
    ['every day, usually, never', 'present simple: I never <b>cook</b>.'],
    ['now, at the moment, Look!', 'present continuous: I’m <b>cooking</b>.'],
    ['yesterday, last year, in 2015, ago', 'past simple: I <b>cooked</b> yesterday.'],
    ['ever, yet, since, so far', 'present perfect: I <b>haven’t cooked</b> yet.'],
  ])}
<p>Some verbs are states, not actions: know, like, want, need. They don’t take -ing: I <b>know</b> her. I <b>have known</b> her for years.</p>${czs('Některá slovesa jsou stavy, ne děje: know, like, want, need. Nemají -ing: I know her. I have known her for years.')}`,
  steps: [
    ['1. Kdy to je?', ['Teď, nebo v minulosti? Podle toho am, have nebo was, had.']],
    ['2. Je to uprostřed děje?', ['Ano: be + -ing. I’m cooking. I was cooking.']],
    ['3. Díváš se zpátky z nějaké chvíle?', ['Z teď: have + třetí tvar. Z minulosti: had + třetí tvar.']],
    ['4. Nic z toho?', ['Prostý čas: I cook (zvyk), I cooked (hotovo, víme kdy).']],
  ],
  faq: [
    ['How many tenses are there in English?', 'Books count them differently, often twelve when they add will. In this article you have the eight present and past forms and three forms with will.', 'Kolik je v angličtině časů?', 'Učebnice je počítají různě, často dvanáct, když přidají will. Tady máš osm přítomných a minulých tvarů a tři tvary s will.'],
    ['Which tenses should I learn first?', 'Present simple, present continuous and past simple. Then the present perfect and the future. The past perfect can wait.', 'Které časy se učit jako první?', 'Present simple, present continuous a past simple. Potom present perfect a budoucnost. Past perfect počká.'],
    ['Why does Czech need fewer tenses?', 'Czech shows the same thing inside the verb: vařil jsem and uvařil jsem. English uses was cooking and cooked.', 'Proč má čeština časů míň?', 'Čeština to samé ukáže uvnitř slovesa: vařil jsem, uvařil jsem. Angličtina na to má was cooking a cooked.'],
  ],
  mistakes: ['I am knowing her → I know her', 'I have seen him yesterday → I saw him yesterday', 'I live here since May → I’ve lived here since May', 'Did you went? → Did you go?', 'She cook → She cooks', 'What do you do now? → What are you doing now?'],
  links: ['Present simple', 'Present continuous', 'Past simple', 'Past continuous', 'Present perfect', 'Present perfect continuous', 'Past perfect', 'Future forms'],
  glyph: (Y) => `<path d="M6 18h24M26 14l4 4-4 4"/><circle cx="12" cy="18" r="3" fill="${Y}" stroke="none"/><circle cx="20" cy="18" r="3" fill="${Y}" stroke="none"/>`,
  worksheet: { gapHead: 'Write the verb in the right tense.', rule: 'simple = habit or finished: I cook, I cooked. continuous = in the middle: I’m cooking, I was cooking. perfect = before now or then: I’ve cooked, I’d cooked.',
    gaps: [['My brother ___ (play) tennis every Friday.', 'A2'], ['Listen! Somebody ___ (sing).', 'A2'], ['We ___ (move) here in 2018.', 'A2'], ['I ___ (not / finish) my homework yet.', 'B1'], ['It ___ (rain) when I got up.', 'B1'], ['She was hungry because she ___ (not / eat) all day.', 'B1']],
    choices: [['I ___ him last week.', ['met', 'have met', 'meet'], 'A2'], ['How long ___ here?', ['have you lived', 'do you live', 'are you living'], 'B1'], ['I ___ coffee. Tea, please.', ['don’t like', 'am not liking', 'not like'], 'A2'], ['This time tomorrow I ___ on the beach.', ['will be lying', 'have lain', 'lie'], 'B1'], ['The film ___ when we came in.', ['had started', 'has started', 'starts'], 'B1']] },
};
