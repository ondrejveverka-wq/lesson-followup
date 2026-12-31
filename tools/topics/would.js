module.exports = {
  name: 'Would', cz: 'Would: bych, bys, by', grammar: true, section: 'Grammar',
  ids: ['wd-will-circle', 'wd-refuse-circle', 'wd-polite-gap', 'wd-have-quiz', 'wd-fix-write'],
  seo: { title: 'Would in English: all the uses in one chart', h1: 'Would: all the uses in one place', desc: 'Would = bych, bys, by. I’d help you, he wouldn’t listen, would you like. All the uses with Czech help, exercises and a free worksheet.' },
  intro: 'Would (’d) + verb without to = something you only imagine: I’d help you, but I’m at work. For the past use would have + third form: I would have helped you.',
  czIntro: 'Would (’d) + sloveso bez to = něco, co si jen představuješ, česky bych, bys, by: I’d help you, but I’m at work. Pro minulost would have + třetí tvar: I would have helped you (byl bych ti pomohl).',
  chart: ({ czs, tbl, pic, photoGrid }) => `<h2>Chart: what would can do</h2>${czs('Tabulka: co všechno umí would')}
${tbl(['', 'Example'], [
    ['imagine something', 'I<b>’d live</b> by the sea, but my job is here.'],
    ['say what you would do', 'I <b>wouldn’t tell</b> him. (in your place)'],
    ['imagine a different past', 'You <b>would have liked</b> the party.'],
    ['be polite', '<b>Would you like</b> some tea? <b>Would you</b> close the door, please?'],
    ['will in the past', 'She said she<b>’d come</b>.'],
    ['refuse in the past', 'I asked, but he <b>wouldn’t help</b>.'],
    ['a habit in the past', 'Every summer we<b>’d go</b> to my grandma’s.'],
  ])}
<p>The form is always the same: I, you, she, they <b>would</b>. In speaking it is short: <b>I’d, you’d, she’d</b>. Not = <b>wouldn’t</b>. The question has no do: <b>Would you …?</b></p>${czs('Tvar je pořád stejný: I, you, she, they would. V řeči se zkracuje: I’d, you’d, she’d. Zápor je wouldn’t. Otázka je bez do: Would you …?')}
${photoGrid([
  ['holiday', 'A beach and the sea', 'I<b>’d love</b> to be there now.', 'Moc rád bych tam teď byl.'],
  ['coffee', 'A cup of coffee', '<b>Would you like</b> a coffee?', 'Dáš si kávu?'],
])}
<h2>I’ll or I’d?</h2>${czs('I’ll, nebo I’d?')}
<p>I<b>’ll</b> stay for dinner = I’m really staying. I<b>’d</b> stay for dinner, but I have to go = I’m not staying, I only say what I would like.</p>${czs('I’ll stay = opravdu zůstanu. I’d stay, but I have to go = zůstal bych, ale nemůžu.')}
<h2>Would and would have</h2>${czs('Would a would have')}
${tbl(['', 'Now or the future', 'The past'], [
    ['Yes', 'I <b>would call</b> her, but I don’t have her number.', 'I <b>would have called</b> her, but I didn’t have her number.'],
    ['Not', 'He <b>wouldn’t come</b> anyway.', 'He <b>wouldn’t have come</b> anyway.'],
  ])}
<p>Czech often says both the same way: „zavolal bych jí“. In English you have to choose: is it now, or is it over?</p>${czs('Čeština často řekne obojí stejně: „zavolal bych jí“. V angličtině si musíš vybrat: je to teď, nebo už je po všem?')}
<h2>He wouldn’t listen</h2>${czs('Nechtěl poslouchat')}
<p><b>Wouldn’t</b> can mean refused, for people and for things: I told him, but he <b>wouldn’t listen</b>. The door <b>wouldn’t open</b>.</p>${czs('Wouldn’t může znamenat nechtěl, odmítl, u lidí i u věcí: he wouldn’t listen (nechtěl poslouchat), the door wouldn’t open (dveře nešly otevřít).')}
<h2>We would swim every day</h2>${czs('Každý den jsme plavávali')}
<p>For actions that you repeated in the past you can use would or <a href="topic-used-to.html">used to</a>. For a state (live, have, be, like) only used to: We <b>used to live</b> in Brno.</p>${czs('Pro děj, který se v minulosti opakoval, můžeš říct would i used to. Pro stav (live, have, be, like) jen used to: We used to live in Brno.')}`,
  steps: [
    ['1. Bych, bys, by = would', ['Pomohl bych ti = I would help you, krátce I’d help you.']],
    ['2. Potom sloveso bez to', ['I would go, ne I would to go. Pozor: I’d like to go má to, protože patří k like.']],
    ['3. Už je po všem? Would have + třetí tvar', ['Byl bych přišel = I would have come. Líbilo by se ti to (včera) = You would have liked it.']],
    ['4. V části s if would nebývá', ['Kdybych měl čas, pomohl bych ti = If I had time, I would help you. Víc v článku Conditionals.']],
  ],
  faq: [
    ['Is I’d would or had?', 'Look at the next word. I’d go = I would go. I’d gone = I had gone. I’d better go = I had better go.', 'Je I’d would, nebo had?', 'Podívej se na další slovo. I’d go = I would go. I’d gone = I had gone. I’d better go = I had better go.'],
    ['Is would the past of will?', 'In reported speech yes: “I’ll come” becomes she said she’d come. In other sentences would is about imagination, not about the past.', 'Je would minulý čas od will?', 'V nepřímé řeči ano: z „I’ll come“ se stane she said she’d come. Jinde je would o představě, ne o minulosti.'],
    ['Can I say if I would have time?', 'No. After if use the past form: If I had time, I would come. Would goes in the other half.', 'Můžu říct if I would have time?', 'Ne. Po if je minulý tvar: If I had time, I would come. Would patří do druhé půlky.'],
  ],
  mistakes: ['I would to help you → I would help you', 'Do you would like tea? → Would you like tea?', 'I would had called → I would have called', 'She said she will come yesterday → She said she would come yesterday', 'We would live in Brno when I was small → We used to live in Brno when I was small'],
  links: ['Conditionals', 'Wishes', 'Used to', 'Would rather and prefer', 'Reported speech'],
  glyph: (Y) => `<path d="M11 21a5 5 0 0 1 .5-10 7 7 0 0 1 13.200 1.500A4.500 4.500 0 0 1 24 21z"/><circle cx="13" cy="25.500" r="1.600" stroke="${Y}"/><circle cx="9" cy="29" r="1" stroke="${Y}"/>`,
  worksheet: { gapHead: 'Write would, wouldn’t, will or would have.', rule: 'would + verb = I only imagine it. would have + third form = the past. wouldn’t = refused. Would you like …? = polite.',
    gaps: [['I ___ buy that car, but I don’t have the money.', 'B1'], ['___ you like something to drink?', 'B1'], ['I asked him three times, but he ___ tell me.', 'B1'], ['She said she ___ be late, and she was.', 'B1'], ['You ___ loved the concert. Why didn’t you come?', 'B2'], ['I promise I ___ call you tonight.', 'B1']],
    choices: [['I ___ that if I were you.', ['wouldn’t do', 'won’t do', 'didn’t do'], 'B1'], ['Would you mind ___ here?', ['waiting', 'to wait', 'wait'], 'B1'], ['I ___ you, but I lost your number.', ['would have called', 'would had called', 'will call'], 'B2'], ['We ___ in a small flat then.', ['used to live', 'would live', 'would to live'], 'B1'], ['I’d love ___ you.', ['to see', 'see', 'seeing'], 'B1']] },
};
