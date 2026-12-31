module.exports = {
  name: 'To, for, so that', cz: 'Proč? Abych… (účel)', grammar: true, section: 'Grammar',
  ids: ['sp-why-quiz', 'purpose-circle', 'purpose-write', 'sp-word-gap', 'sp-fix-write'],
  match: /Why\? to, so that/i,
  intro: 'To say why you do something, use to + verb: I called to ask. Use for + noun: I went out for bread. Use so that + person + verb: Speak up so that I can hear you.',
  czIntro: 'Účel (proč, abych) vyjádříš třemi způsoby: to + sloveso (I called to ask), for + podstatné jméno (I went out for bread), so that + osoba + sloveso (Speak up so that I can hear you).',
  chart: ({ czs, tbl, plainTbl }) => `<h2>Chart: what comes next?</h2>${czs('Tabulka: co následuje?')}
${tbl(['', 'What comes next', 'Example'], [
    ['to', 'a verb', 'I went to the shop <b>to buy</b> milk.'],
    ['for', 'a noun', 'I went to the shop <b>for milk</b>.'],
    ['so that', 'person + verb', 'I bought milk <b>so that we could</b> make pancakes.'],
  ])}
<p>Never put <b>for</b> and <b>to</b> together: “for to buy” does not exist in modern English.</p>${czs('For a to nikdy nedávej vedle sebe: „for to buy“ se v dnešní angličtině neříká.')}
<h2>When do I need so that?</h2>${czs('Kdy potřebuju so that?')}
<p>Usually when somebody else does the second thing, or with <b>can, could, will, would</b>: I’ll write it down <b>so that you don’t forget</b>. He spoke slowly <b>so that everybody could</b> understand.</p>${czs('Většinou když druhou věc dělá někdo jiný, nebo s can, could, will, would: I’ll write it down so that you don’t forget (abys nezapomněl).')}
<p>In everyday talk people often leave out <b>that</b>: Turn it down <b>so I can</b> sleep.</p>${czs('V běžné řeči that často vypadne: Turn it down so I can sleep.')}
<h2>Not to? Use so as not to</h2>${czs('Abych ne-')}
<p>For a negative reason say <b>so as not to</b>, <b>in order not to</b> or <b>so that I don’t</b>: She took off her shoes <b>so as not to</b> wake the baby.</p>${czs('Záporný účel: so as not to, in order not to nebo so that I don’t. She took off her shoes so as not to wake the baby (aby nevzbudila miminko).')}
<p><b>In order to</b> means the same as <b>to</b>, but it is more formal.</p>${czs('In order to znamená totéž co to, jen je formálnější.')}
<h2>For + -ing: what is it for?</h2>${czs('For + -ing: k čemu to je?')}
<p>When you say what a thing is used for, use <b>for + -ing</b>: This is a pan <b>for frying</b> eggs. When you say why a person does something, use <b>to</b>: I bought a pan <b>to fry</b> eggs.</p>${czs('K čemu věc slouží: for + -ing (a pan for frying eggs). Proč něco dělá člověk: to (I bought a pan to fry eggs).')}
<h2>Something to eat, nobody to talk to</h2>${czs('Něco k jídlu, nikdo na povídání')}
<p>Something <b>to drink</b>, a lot of work <b>to do</b>, a place <b>to sleep</b>, time <b>to think</b>. The preposition stays at the end: a chair <b>to sit on</b>.</p>${czs('Something to drink (něco k pití), work to do (práce), a place to sleep (místo na spaní), time to think (čas na přemýšlení). Předložka zůstává na konci: a chair to sit on.')}`,
  steps: [
    ['1. Česky „abych“ se stejnou osobou', ['Volám, abych se zeptal = I’m calling to ask. Žádné that ani I navíc.']],
    ['2. „Aby“ s jinou osobou', ['Mluv nahlas, abych tě slyšel = Speak up so that I can hear you.']],
    ['3. „Pro“ a „na“ + věc', ['Jdu pro chleba = I’m going for bread. Jdeme na procházku = We’re going for a walk.']],
    ['4. Otázka', ['What for? nebo Why? K čemu to je? = What’s it for?']],
  ],
  faq: [
    ['Can I say that instead of so that?', 'No. “I called that I ask” is a Czech sentence with English words. Say I called to ask.', 'Můžu místo so that říct jen that?', 'Ne. „I called that I ask“ je česká věta anglickými slovy. Řekni I called to ask.'],
    ['Is so the same as so that?', 'Not always. So that gives the aim. So alone can also give the result: It was cold, so I went home.', 'Je so totéž co so that?', 'Ne vždy. So that říká účel. Samotné so může říkat i výsledek: It was cold, so I went home (a tak).'],
    ['I want that you come, is it possible?', 'No. After want say the person and to: I want you to come.', 'Jde říct I want that you come?', 'Ne. Po want patří osoba a to: I want you to come.'],
  ],
  mistakes: ['I came for to help → I came to help', 'I went there for seeing her → I went there to see her', 'I’m calling that I ask → I’m calling to ask', 'Speak up that I hear you → Speak up so that I can hear you', 'We went to a walk → We went for a walk', 'I have something for eat → I have something to eat'],
  links: ['Verbs with -ing or to', 'Linking words', 'Prepositions', 'Modal verbs'],
  glyph: (Y) => `<circle cx="18" cy="18" r="11"/><circle cx="18" cy="18" r="5" stroke="${Y}"/><path d="M18 18L29 7"/>`,
  worksheet: { gapHead: 'Write to, for or so that.', rule: 'to + verb: I called to ask. for + noun: I went for bread. so that + person + verb: Speak up so that I can hear you. Never “for to”.',
    gaps: [['I’m going to the station ___ meet my aunt.', 'A2'], ['Let’s go out ___ a pizza.', 'A2'], ['She wrote it down ___ she wouldn’t forget.', 'B1'], ['What do you use this ___?', 'B1'], ['I need some time ___ think.', 'A2'], ['Leave the light on ___ I can see.', 'B1'], ['We bought a present ___ Jana.', 'A2']],
    choices: [['I went to London ___ English.', ['to learn', 'for learn', 'for to learn'], 'A2'], ['Is there anything ___ in the fridge?', ['to eat', 'for eat', 'eating'], 'A2'], ['He whispered ___ wake the baby.', ['so as not to', 'to not that', 'for not'], 'B1'], ['Come early ___ we can talk.', ['so that', 'to', 'for'], 'B1'], ['This brush is ___ shoes.', ['for cleaning', 'to clean of', 'for clean'], 'B1']] },
};
