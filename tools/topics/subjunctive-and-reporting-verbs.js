module.exports = {
  name: 'Subjunctive and reporting verbs', cz: 'Konjunktiv a slovesa suggest, insist, urge', grammar: true, section: 'Grammar',
  ids: ['subj-form-circle', 'subj-gap', 'report-pattern-quiz', 'report-verbs-write'],
  intro: 'I suggest he go home. No mistake there: after suggest, insist or it is vital that, formal English uses the bare verb, without -s. And when you report what people said, every verb has its own pattern: urge him to go, deny doing it, insist on paying.',
  czIntro: 'I suggest he go home. To není chyba: po suggest, insist nebo it is vital that používá formální angličtina holé sloveso bez -s. A když převyprávíš, co kdo řekl, má každé sloveso svou vazbu: urge him to go, deny doing it, insist on paying.',
  chart: ({ czs, tbl, plainTbl }) => `<h2>The subjunctive: a verb that never changes</h2>${czs('Konjunktiv: sloveso, které se nemění')}
<p>When somebody wants, asks or advises that something should happen, the verb after <b>that</b> can stay in its base form for every person and every time.</p>${czs('Když někdo chce, žádá nebo radí, aby se něco stalo, může sloveso za that zůstat v základním tvaru, a to pro všechny osoby a časy. Česky je tam „aby“.')}
${tbl(['', 'Example'], [
    ['he, she, it', 'I suggest that he <b>see</b> a doctor.'],
    ['the past', 'They insisted that she <b>stay</b>.'],
    ['be', 'It is vital that you <b>be</b> honest.'],
    ['negative', 'We asked that the door <b>not be</b> locked.'],
    ['passive', 'She demanded that the photo <b>be deleted</b>.'],
  ])}
<h2>Which words start it</h2>${czs('Po kterých slovech ho najdeš')}
${tbl(['Group', 'Words'], [
    ['verbs', 'suggest, recommend, propose, advise, insist, demand, request, ask, order'],
    ['it is … that', 'important, essential, vital, crucial, necessary, urgent, advisable'],
  ])}
<h2>Four ways to say it</h2>${czs('Čtyři možnosti, jak to říct')}
${plainTbl(['Sentence', 'Style'], [
    ['I suggest that he <b>see</b> a doctor.', 'formal, and the usual choice in American English'],
    ['I suggest that he <b>should see</b> a doctor.', 'common in British English'],
    ['I suggested that he <b>saw</b> a doctor.', 'a normal tense, also heard in British English'],
    ['I think he <b>should see</b> a doctor.', 'everyday speaking'],
  ])}
<p>Careful with insist and suggest. When they talk about a fact, use a normal tense: He insists that he <b>is</b> innocent. The photo suggests that she <b>was</b> there.</p>${czs('Pozor na insist a suggest. Když mluví o faktu, je za nimi normální čas: He insists that he is innocent (tvrdí, že je nevinný). The photo suggests that she was there (z fotky to vypadá, že tam byla).')}
<h2>Chart: patterns of reporting verbs</h2>${czs('Tabulka: vazby sloves, kterými převyprávíme řeč')}
${tbl(['Pattern', 'Verbs', 'Example'], [
    ['to do', 'agree, offer, promise, refuse, threaten', 'He <b>refused to pay</b>.'],
    ['somebody to do', 'advise, encourage, invite, remind, tell, urge, warn', 'She <b>urged me to apply</b>.'],
    ['doing', 'admit, deny, recommend, suggest', 'They <b>denied taking</b> it.'],
    ['preposition + doing', 'apologise for, insist on, object to', 'He <b>insisted on driving</b>.'],
    ['somebody + preposition + doing', 'accuse of, blame for, congratulate on', 'They <b>accused him of cheating</b>.'],
    ['that', 'admit, claim, deny, explain, insist, promise, suggest', 'She <b>claimed that</b> it was a joke.'],
  ])}
<p>Suggest and explain never take a person right after them. Not suggest me, not explain me, but <b>suggest to me that</b> and <b>explain to me</b>.</p>${czs('Suggest a explain nikdy nemají osobu hned za sebou. Ne „suggest me“ ani „explain me“, ale suggest to me that, explain to me.')}
<h2>Old phrases that are still alive</h2>${czs('Staré fráze, které pořád žijí')}
<p><b>Come what may</b> (whatever happens), <b>be that as it may</b> (that may be true, but), <b>God save the King</b>. They are all subjunctives. Learn them as they are.</p>${czs('Come what may = děj se co děj. Be that as it may = budiž, ale. God save the King = Bůh ochraňuj krále. Všechno jsou to konjunktivy, nauč se je jako celek.')}`,
  steps: [
    ['1. Hledej „aby“', ['Doporučuju, aby šel. Trvám na tom, aby přišla. Je nutné, aby to věděl. Když je v češtině „aby“ po žádosti nebo radě, hodí se konjunktiv.']],
    ['2. Dej sloveso do základního tvaru', ['he go, she be, it be done. Žádné -s, žádné to, žádný minulý čas.']],
    ['3. V záporu jen not', ['that he not go, that it not be opened. Bez don’t a doesn’t.']],
    ['4. Slovesa se uč i s vazbou', ['Ne „urge = naléhat“, ale „urge somebody to do something“. Ušetří ti to většinu chyb.']],
  ],
  faq: [
    ['Do I have to use the subjunctive?', 'No. In British English should is just as good: I suggest that he should go. But you need to recognise it, and it looks good in formal writing.', 'Musím konjunktiv používat?', 'Ne. V britské angličtině je stejně dobré should: I suggest that he should go. Měl bys ho ale poznat a ve formálním textu vypadá dobře.'],
    ['Suggest doing or suggest that?', 'Suggest doing usually includes me: I suggest taking a taxi. Suggest that names the person: I suggest that you take a taxi.', 'Suggest doing, nebo suggest that?', 'Suggest doing většinou zahrnuje i mě: I suggest taking a taxi. Suggest that řekne, kdo to má udělat: I suggest that you take a taxi.'],
    ['Is “If I were you” a subjunctive too?', 'Yes, that is the past subjunctive. It talks about something unreal. More about it is on the page Advanced conditionals.', 'Je i „If I were you“ konjunktiv?', 'Ano, je to konjunktiv minulý a mluví o něčem neskutečném. Víc je na stránce Advanced conditionals.'],
  ],
  mistakes: ['He suggested me to wait → He suggested that I wait', 'She insisted to pay → She insisted on paying', 'They accused him for lying → They accused him of lying', 'I recommend that he not to go → I recommend that he not go', 'He denied to know her → He denied knowing her', 'It is important that she to be there → It is important that she be there'],
  links: ['Reported speech', 'Verbs with -ing or to', 'Say, tell, speak, talk', 'Advanced conditionals'],
  glyph: (Y) => `<path d="M8 10h20v12H17l-5 4v-4H8z"/><path d="M18 13v4M18 19.500v.2" stroke="${Y}"/>`,
  worksheet: { gapHead: 'Write one or two words.', rule: 'Suggest, insist, demand, it is vital that + base form: that he go, that it be done, that she not know. Patterns: urge somebody to do, deny doing, insist on doing, accuse somebody of doing.',
    gaps: [['We suggest that he ___ (find) a better lawyer.', 'C1'], ['It is essential that the room ___ (be) locked at night.', 'C1'], ['She apologised ___ breaking the vase.', 'B2'], ['He insisted ___ carrying the bags himself.', 'B2'], ['My aunt urged us ___ (stay) for dinner.', 'C1'], ['The driver denied ___ (use) his phone.', 'B2']],
    choices: [['I recommend that she ___ alone.', ['not travel', 'not to travel', 'not travelling'], 'C1'], ['He offered ___ me home.', ['to drive', 'driving', 'that he drive'], 'B2'], ['She suggested ___ to the owner.', ['talking', 'to talk', 'me to talk'], 'B2'], ['They demanded that the text ___.', ['be changed', 'is change', 'to be changed'], 'C1'], ['The guide warned us ___ the monkeys.', ['not to feed', 'to not feeding', 'don’t feed'], 'B2']] },
};
