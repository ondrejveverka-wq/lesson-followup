module.exports = {
  name: 'Worth doing, afraid to do', cz: 'Stojí za to, bát se, vidět někoho něco dělat', grammar: true, section: 'Grammar',
  ids: ['wa-worth-circle', 'wa-adj-quiz', 'wa-see-quiz', 'wa-fix-write'],
  intro: 'Some phrases take -ing: It’s worth seeing. There’s no point in waiting. Adjectives often take to: easy to use, surprised to see you. After see and hear: I saw him leave (all of it), I saw him leaving (a part).',
  czIntro: 'Některá spojení mají -ing: It’s worth seeing (stojí to za vidění), There’s no point in waiting (nemá smysl čekat). Přídavná jména mívají to: easy to use, surprised to see you. Po see a hear: I saw him leave (celé), I saw him leaving (kousek).',
  chart: ({ czs, tbl }) => `<h2>Chart: phrases with -ing</h2>${czs('Tabulka: spojení s -ing')}
${tbl(['', 'Czech', 'Example'], [
    ['it’s worth', '<span lang="cs">stojí za to</span>', 'It’s worth <b>trying</b>.'],
    ['there’s no point in', '<span lang="cs">nemá smysl</span>', 'There’s no point in <b>waiting</b>.'],
    ['it’s no use, it’s no good', '<span lang="cs">nemá cenu</span>', 'It’s no use <b>asking</b> him.'],
    ['have trouble', '<span lang="cs">mít potíže</span>', 'I had trouble <b>sleeping</b>.'],
    ['spend, waste time', '<span lang="cs">trávit, ztrácet čas</span>', 'I spent an hour <b>looking</b> for it.'],
    ['be busy', '<span lang="cs">mít plné ruce práce</span>', 'She’s busy <b>packing</b>.'],
  ])}
<p>Without a verb say <b>worth it</b>: The tickets were expensive, but it was <b>worth it</b>.</p>${czs('Bez slovesa: worth it. It was worth it (stálo to za to).')}
<h2>Adjective + to</h2>${czs('Přídavné jméno + to')}
${tbl(['', 'Example'], [
    ['easy, hard, safe', 'This phone is easy <b>to use</b>.'],
    ['glad, sorry, surprised', 'I’m glad <b>to see</b> you.'],
    ['nice, kind of you', 'It was kind of you <b>to help</b>.'],
    ['the first, the last', 'She was the last <b>to leave</b>.'],
  ])}
<p>Do not repeat the thing at the end: This phone is easy to use, not “to use it”.</p>${czs('Na konci věc neopakuj: This phone is easy to use, ne „to use it“.')}
<h2>Afraid to or afraid of?</h2>${czs('Afraid to, nebo afraid of?')}
${tbl(['', 'Meaning', 'Example'], [
    ['afraid to do', 'you don’t want to do it', 'He’s afraid <b>to swim</b> in the lake.'],
    ['afraid of doing', 'it could happen to you', 'He’s afraid <b>of drowning</b>.'],
  ])}
<p>Also: <b>interested in learning</b> (I would like to do it), <b>interested to hear</b> (it was interesting for me). <b>Sorry for shouting</b> (I did it), <b>sorry to hear that</b> (bad news).</p>${czs('Taky: interested in learning (chtěl bych to dělat), interested to hear (zaujalo mě to). Sorry for shouting (omluva za něco, co jsem udělal), sorry to hear that (to je mi líto).')}
<h2>I saw him leave, I saw him leaving</h2>${czs('Viděl jsem ho odejít, viděl jsem ho odcházet')}
${tbl(['', 'What you saw', 'Example'], [
    ['see him do', 'everything, start to end', 'I saw her <b>fall</b> and <b>get up</b>.'],
    ['see him doing', 'a part in the middle', 'I saw her <b>waiting</b> outside.'],
  ])}
<p>The same goes for <b>hear, watch</b> and <b>feel</b>. After <b>smell</b> and <b>find</b> use -ing: I found him <b>sleeping</b>.</p>${czs('Stejně fungují hear, watch a feel. Po smell a find je -ing: I found him sleeping (našel jsem ho, jak spí).')}`,
  steps: [
    ['1. Stojí za to, nemá smysl', ['Čeština má infinitiv (nemá smysl čekat), angličtina -ing: no point in waiting.']],
    ['2. Lehké, těžké, milé', ['Těžko pochopitelný = hard to understand. Milé od tebe = nice of you.']],
    ['3. Bojím se', ['Bojím se tam jít = I’m afraid to go there. Bojím se, že spadnu = I’m afraid of falling.']],
    ['4. Odejít, nebo odcházet?', ['Tady čeština pomáhá: viděl jsem ho odejít = leave, odcházet = leaving.']],
  ],
  faq: [
    ['Can I say it’s worth to see?', 'No. After worth the verb has -ing: it’s worth seeing.', 'Můžu říct it’s worth to see?', 'Ne. Po worth má sloveso -ing: it’s worth seeing.'],
    ['Do I say no point in or no point of?', 'There’s no point in doing it, but What’s the point of doing it?', 'No point in, nebo no point of?', 'There’s no point in doing it, ale What’s the point of doing it?'],
    ['Is the difference between see him do and see him doing always important?', 'No. Often both are fine: I’ve never heard her sing, I’ve never heard her singing.', 'Je rozdíl mezi see him do a see him doing vždycky důležitý?', 'Ne. Často jdou obě možnosti: I’ve never heard her sing, I’ve never heard her singing.'],
  ],
  mistakes: ['It’s worth to visit → It’s worth visiting', 'There’s no point to wait → There’s no point in waiting', 'I saw him to go → I saw him go', 'It was nice from you → It was nice of you', 'This book is hard to read it → This book is hard to read', 'I’m interested to buy it → I’m interested in buying it'],
  links: ['Verbs with -ing or to', 'Dependent prepositions', 'To, for, so that', 'Bored or boring'],
  glyph: (Y) => `<path d="M18 7l3.2 6.8 7.3.9-5.4 5 1.4 7.3-6.5-3.6-6.5 3.6 1.4-7.3-5.4-5 7.3-.9z" stroke="${Y}"/>`,
  worksheet: { gapHead: 'Write the verb with to, with -ing, or alone.', rule: 'worth, no point in, no use, busy, spend time + -ing. easy, glad, the first + to. see him do = all of it, see him doing = a part.',
    gaps: [['The film is worth ___. (see)', 'B1'], ['There’s no point in ___. (argue)', 'B1'], ['Is the app easy ___? (use)', 'B1'], ['I was surprised ___ you there. (see)', 'B1'], ['He spends hours ___ games. (play)', 'B1'], ['I can smell something ___. (burn)', 'B2'], ['She was the first ___. (arrive)', 'B2']],
    choices: [['It was kind ___ to help.', ['of you', 'from you', 'by you'], 'B1'], ['I walked slowly because I was afraid of ___.', ['falling', 'to fall', 'fall'], 'B2'], ['I saw him ___ the door and leave.', ['close', 'to close', 'closed'], 'B2'], ['I’m sorry ___ that.', ['to hear', 'for hear', 'hearing to'], 'B1'], ['She’s busy ___.', ['working', 'to work', 'work'], 'B1']] },
};
