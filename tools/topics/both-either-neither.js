module.exports = {
  name: 'Both, either, neither', cz: 'Oba, jeden z dvou, ani jeden', grammar: true, section: 'Grammar',
  ids: ['be-two-circle', 'be-pair-gap', 'be-of-quiz', 'be-verb-circle', 'be-fix-write'],
  seo: { title: 'Both, either, neither: rules, chart and exercises', h1: 'Both, either, neither', desc: 'Both = the two of them. Either = one or the other. Neither = not one and not the other. Chart with Czech help, exercises and a free worksheet.' },
  intro: 'For two people or things: both = the two of them, either = one or the other, neither = not one and not the other. Both shops are open. Neither shop is open.',
  czIntro: 'Pro dva lidi nebo dvě věci: both = oba, either = jeden, nebo druhý, neither = ani jeden. Both shops are open. Neither shop is open.',
  chart: ({ czs, tbl, pic, photoGrid }) => `<h2>Chart: two of them</h2>${czs('Tabulka: jsou dva')}
${tbl(['', 'Meaning', 'Example'], [
    ['<b>both</b> + plural', 'the two of them', '<b>Both</b> hotels <b>are</b> nice.'],
    ['<b>either</b> + singular', 'one or the other', 'We can stay at <b>either</b> hotel.'],
    ['<b>neither</b> + singular', 'not one and not the other', '<b>Neither</b> hotel <b>is</b> cheap.'],
  ])}
<p>You can use them alone, too. “Tea or coffee?” “<b>Either</b>. I don’t mind.” “<b>Neither</b>, thanks.”</p>${czs('Můžou stát i samy: „Tea or coffee?“ „Either“ (cokoli z toho). „Neither, thanks“ (ani jedno, díky).')}
${photoGrid([
  ['wedding', 'A bride and a groom', '<b>Both of them</b> are smiling.', 'Oba se usmívají.'],
  ['colleagues', 'Two women sit at a table', '<b>Neither of them</b> is standing.', 'Ani jedna z nich nestojí.'],
])}
<h2>Both of, either of, neither of</h2>${czs('Se slovem of')}
${tbl(['', 'Example'], [
    ['before the, my, these', '<b>both of the</b> hotels, <b>either of my</b> brothers, <b>neither of these</b> photos'],
    ['before us, you, them', '<b>both of us</b>, <b>either of you</b>, <b>neither of them</b>'],
    ['after both you can leave out of', '<b>both the</b> hotels, <b>both my</b> brothers (but always both <b>of</b> us)'],
  ])}
<p>Never “the both hotels”. The goes after both: both <b>the</b> hotels.</p>${czs('Nikdy „the both hotels“. The patří až za both: both the hotels.')}
<h2>One negative is enough</h2>${czs('Jeden zápor stačí')}
<p>Neither is already negative: <b>Neither of them came</b>. Or say it with not and either: I <b>don’t</b> like <b>either</b> of them. The verb after <b>neither of</b> is singular. In informal speaking many people use the plural: Neither of them <b>is</b> ready, neither of them <b>are</b> ready.</p>${czs('Neither už zápor má: Neither of them came (nepřišel ani jeden). Nebo to řekni přes not a either: I don’t like either of them. Po neither of je sloveso v jednotném čísle, v běžné řeči často i v množném.')}
<h2>In pairs: and, or, nor</h2>${czs('Ve dvojicích: and, or, nor')}
${tbl(['', 'Example', 'Czech'], [
    ['<b>both … and</b>', 'She’s <b>both</b> funny <b>and</b> clever.', '<span lang="cs">vtipná i chytrá</span>'],
    ['<b>either … or</b>', 'It’s <b>either</b> Monday <b>or</b> Tuesday.', '<span lang="cs">buď pondělí, nebo úterý</span>'],
    ['<b>neither … nor</b>', '<b>Neither</b> Tom <b>nor</b> Eva called.', '<span lang="cs">ani Tom, ani Eva</span>'],
  ])}
<h2>Two, or more than two?</h2>${czs('Dva, nebo víc?')}
${tbl(['', 'Two', 'Three or more'], [
    ['everybody', '<b>both</b> of them', '<b>all</b> of them'],
    ['it doesn’t matter which', '<b>either</b> of them', '<b>any</b> of them'],
    ['nobody', '<b>neither</b> of them', '<b>none</b> of them'],
  ])}`,
  steps: [
    ['1. Jsou dva?', ['Ano: both, either, neither. Je jich víc: all, any, none.']],
    ['2. Oba, jeden z nich, ani jeden', ['Oba = both. Kterýkoli z těch dvou = either. Ani jeden = neither.']],
    ['3. Us, you, them chtějí of', ['My oba = both of us. Ani jeden z nich = neither of them.']],
    ['4. Zápor jen jednou', ['Nepřišel ani jeden = Neither of them came. Ne „didn’t come“.']],
  ],
  faq: [
    ['Both of us are or we are both?', 'Both are correct: Both of us are tired. We are both tired. With another verb: We both like tea.', 'Both of us are, nebo we are both?', 'Obojí je správně: Both of us are tired. We are both tired. S jiným slovesem: We both like tea.'],
    ['How do I say “I don’t like it either”?', 'After a negative sentence either means also: “I don’t like it.” “I don’t like it either.” More in Short answers, so do I.', 'Jak je to s „I don’t like it either“?', 'Za zápornou větou znamená either „taky ne“: „I don’t like it.“ „I don’t like it either.“ Víc v článku Short answers, so do I.'],
    ['How do I say the word either?', 'There are two ways, EYE-ther and EE-ther. Both are correct. It is the same with neither.', 'Jak se either čte?', 'Dvěma způsoby, zhruba „ajdr“ a „ídr“ s th uprostřed. Správně je obojí a u neither je to stejné.'],
  ],
  mistakes: ['both us → both of us', 'the both hotels → both hotels, both the hotels', 'Neither of them didn’t come → Neither of them came', 'neither hotels → neither hotel', 'either tea and coffee → either tea or coffee', 'none of my two brothers → neither of my two brothers'],
  links: ['All, every, whole, each, none', 'Short answers, so do I', 'Much, many, some, any', 'Pronouns and possessives'],
  glyph: (Y) => `<circle cx="13" cy="18" r="6"/><circle cx="23" cy="18" r="6" stroke="${Y}"/>`,
  worksheet: { gapHead: 'Write both, either or neither.', rule: 'Two people or things: both + plural, either + singular, neither + singular. both of us, neither of them. both … and, either … or, neither … nor.',
    gaps: [['I have two sisters and ___ of them are teachers.', 'B1'], ['“Red or blue?” “___. I don’t mind.”', 'B1'], ['___ answer is right. They are both wrong.', 'B1'], ['She speaks ___ Czech and English.', 'B1'], ['It’s ___ his car or his brother’s.', 'B1'], ['I didn’t like ___ of the two films.', 'B1']],
    choices: [['___ were late.', ['Both of us', 'Both us', 'The both'], 'B1'], ['Neither of them ___.', ['called', 'didn’t call', 'not called'], 'B1'], ['Neither Jan ___ Petr can drive.', ['nor', 'and', 'but'], 'B1'], ['We have six chairs and ___ of them is broken.', ['none', 'neither', 'either'], 'B1'], ['Both ___ are open.', ['shops', 'shop', 'of shops'], 'B1']] },
};
