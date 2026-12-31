module.exports = {
  name: 'Like, as, as if', cz: 'Jako, jak, jako by', grammar: true, section: 'Grammar',
  ids: ['la-jako-circle', 'la-real-quiz', 'la-word-gap', 'la-fix-write'],
  intro: 'Like = similar: He talks like a teacher (he isn’t one). As = really in that job or role: He works as a teacher. As if + a whole sentence: It looks as if it’s going to rain.',
  czIntro: 'Like = podobný: He talks like a teacher (učitel není). As = opravdu v té práci nebo roli: He works as a teacher. As if + celá věta: It looks as if it’s going to rain (vypadá to, že bude pršet).',
  chart: ({ czs, tbl }) => `<h2>Chart: which jako?</h2>${czs('Tabulka: které jako?')}
${tbl(['', 'Meaning', 'Example'], [
    ['like + noun', 'similar, but not really', 'The water is <b>like</b> ice.'],
    ['as + noun', 'really, a job or a role', 'She works <b>as</b> a nurse.'],
    ['as if + sentence', 'it seems that', 'You sound <b>as if</b> you’re tired.'],
    ['such as, like', 'for example', 'big cities <b>such as</b> London'],
  ])}
<p>One question decides: <b>is it true?</b> As a teacher, I get up early (I am a teacher). You sound like a teacher (you are not).</p>${czs('Rozhodne jedna otázka: je to pravda? As a teacher, I get up early (jsem učitel). You sound like a teacher (nejsi, jen tak zníš).')}
<h2>As + person + verb</h2>${czs('As + osoba + sloveso: tak jak, jak')}
<p>Do it <b>as I showed you</b>. Leave it <b>as it is</b>. In this meaning you also hear <b>like</b>: Do it like I showed you.</p>${czs('Do it as I showed you (tak, jak jsem ti ukázal). V tomhle významu uslyšíš i like: Do it like I showed you.')}
<h2>Phrases to learn</h2>${czs('Spojení, která se nauč')}
${tbl(['', 'Czech', 'Example'], [
    ['as usual', '<span lang="cs">jako obvykle</span>', 'He’s late <b>as usual</b>.'],
    ['the same as', '<span lang="cs">stejný jako</span>', 'My shoes are <b>the same as</b> yours.'],
    ['as you know', '<span lang="cs">jak víš</span>', '<b>As you know</b>, I’m moving.'],
    ['like this', '<span lang="cs">takhle, takový</span>', 'Hold it <b>like this</b>.'],
  ])}
<h2>As if: jako by</h2>${czs('As if: jako by')}
<p>After <b>look, sound, feel</b> use <b>as if</b> or <b>like</b> before a sentence: It looks <b>as if</b> they’re out. It looks <b>like</b> they’re out. You can also say <b>as though</b>.</p>${czs('Po look, sound, feel je před větou as if nebo like: It looks as if they’re out (vypadá to, že nejsou doma). Jde i as though.')}
<p>When it is not true, you can use a past form: He spends money <b>as if he were</b> a millionaire. He isn’t.</p>${czs('Když to není pravda, můžeš použít minulý tvar: He spends money as if he were a millionaire (jako by byl milionář, ale není).')}
<h2>As has two more meanings</h2>${czs('As má ještě dva významy')}
<p><b>While:</b> I sang <b>as</b> I cooked. <b>Because:</b> <b>As</b> it was late, we took a taxi.</p>${czs('Zatímco: I sang as I cooked. Protože: As it was late, we took a taxi.')}`,
  steps: [
    ['1. Je to doopravdy?', ['Pracuje jako kuchař = He works as a cook. Vaří jako kuchař (ale není) = He cooks like a cook.']],
    ['2. Následuje this, that nebo osoba?', ['Takhle = like this. Jako ty = like you.']],
    ['3. Následuje celá věta?', ['Vypadá to, že… = It looks as if… nebo It looks like…']],
    ['4. Stejný jako', ['Vždycky the same as, nikdy the same like.']],
  ],
  faq: [
    ['What is he like? Does it mean what does he like?', 'No. What is he like? asks about his character: He’s funny. What does he like? asks about his hobbies: He likes football.', 'Znamená What is he like? co má rád?', 'Ne. What is he like? se ptá na povahu: He’s funny. What does he like? se ptá, co má rád: He likes football.'],
    ['Is it wrong to say like I said?', 'No, as I said and like I said are both fine.', 'Je chyba říct like I said?', 'Ne, as I said i like I said jsou v pořádku.'],
    ['He looks tired or he looks like tired?', 'He looks tired. Before an adjective there is no like: look tired, sound happy.', 'He looks tired, nebo he looks like tired?', 'He looks tired. Před přídavným jménem není like: look tired, sound happy.'],
  ],
  mistakes: ['I work like a teacher (it’s my job) → I work as a teacher', 'He looks as his dad → He looks like his dad', 'the same like mine → the same as mine', 'How you know → As you know', 'She looks like tired → She looks tired', 'Do it as this → Do it like this'],
  links: ['Comparatives and superlatives', 'Linking words', 'Wishes', 'Adjectives and adverbs'],
  glyph: (Y) => `<circle cx="13" cy="18" r="7"/><circle cx="23" cy="18" r="7" stroke="${Y}"/>`,
  worksheet: { gapHead: 'Write like, as or as if.', rule: 'like = similar: like ice. as = really, a job or role: works as a nurse. as if + sentence: looks as if it’s raining. the same as, as usual, like this.',
    gaps: [['My brother works ___ a driver.', 'B1'], ['The sea was ___ a warm bath.', 'B1'], ['It looks ___ nobody is at home.', 'B1'], ['Your coat is the same ___ mine.', 'B1'], ['He’s late, ___ usual.', 'B1'], ['Hold the pen ___ this.', 'B1'], ['We use this room ___ an office.', 'B1']],
    choices: [['She sings ___ an angel.', ['like', 'as', 'as if'], 'B1'], ['He talks ___ he knew everything.', ['as if', 'such as', 'than'], 'B2'], ['I like sports ___ tennis.', ['such as', 'as', 'as if'], 'B1'], ['___ you know, we’re closed today.', ['As', 'How', 'That'], 'B1'], ['You ___ tired.', ['look', 'look like', 'look as'], 'B1']] },
};
