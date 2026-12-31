module.exports = {
  name: 'All, every, whole, each, none', cz: 'Všichni, každý, celý, žádný', grammar: true, section: 'Grammar',
  ids: ['ae-all-every-circle', 'ae-everybody-gap', 'ae-verb-quiz', 'ae-fix-write'],
  also: ['both-either-quiz', 'quantifiers-b2-quiz'],
  intro: 'Every goes with one noun and a singular verb: every child is. All goes with more: all children are. Whole means one complete thing: the whole day.',
  czIntro: 'Every má u sebe jednotné číslo: every child is (každé dítě je). All má množné: all children are (všechny děti jsou). Whole znamená jednu celou věc: the whole day (celý den).',
  chart: ({ czs, tbl, plainTbl }) => `<h2>Chart: which word goes with what</h2>${czs('Tabulka: co k čemu patří')}
${tbl(['Word', 'Goes with', 'Example'], [
    ['every<br><span lang="cs">každý</span>', 'one noun, singular verb', '<b>Every room has</b> a shower.'],
    ['each<br><span lang="cs">každý (jeden po druhém)</span>', 'one noun, singular verb', '<b>Each player gets</b> three cards.'],
    ['all<br><span lang="cs">všichni, všechen</span>', 'more things, or uncountable', '<b>All rooms have</b> a shower. <b>All the food was</b> cold.'],
    ['whole<br><span lang="cs">celý</span>', 'the / my + whole + one thing', 'We painted <b>the whole house</b>.'],
    ['none<br><span lang="cs">žádný z</span>', 'of the, of them, or alone', '<b>None of</b> them called.'],
  ])}
<h2>All or whole?</h2>${czs('All, nebo whole?')}
<p>For one complete thing you can count, use <b>the whole</b>: the whole cake, my whole life. For things you can’t count, use <b>all the</b>: all the water, all the money.</p>${czs('Jedna celá počitatelná věc: the whole cake (celý dort), my whole life. Nepočitatelné: all the water, all the money (všechny peníze).')}
<h2>Every day, all day</h2>${czs('Každý den, celý den')}
${plainTbl(['Phrase', 'Česky', 'Example'], [
    ['every day', 'každý den', 'I run <b>every day</b>.'],
    ['all day, the whole day', 'celý den', 'It rained <b>all day</b>.'],
    ['every time', 'pokaždé', '<b>Every time</b> I call, she’s busy.'],
    ['all the time', 'pořád', 'He complains <b>all the time</b>.'],
    ['every two weeks', 'každé dva týdny', 'We meet <b>every two weeks</b>.'],
  ])}
<p>All day, all night, all week have no <b>the</b>.</p>${czs('All day, all night a all week jsou bez the.')}
<h2>Everybody is here</h2>${czs('Everybody is here')}
<p><b>Everybody</b>, <b>everyone</b> and <b>everything</b> take a singular verb: Everybody <b>is</b> here. Then continue with <b>they</b>: Everybody brought <b>their</b> own lunch.</p>${czs('Everybody, everyone a everything mají sloveso v jednotném čísle: Everybody is here (všichni jsou tady). Dál ale pokračuj s they: Everybody brought their own lunch.')}
<p>Do not use <b>all</b> alone for people or things: <b>Everybody</b> laughed, not “All laughed”. <b>We all</b> laughed and <b>all of us</b> laughed are fine.</p>${czs('Samotné all pro „všichni“ nebo „všechno“ běžně nepoužívej: Everybody laughed, ne „All laughed“. We all laughed a all of us laughed jsou v pořádku.')}
<h2>With of</h2>${czs('Se slovem of')}
<p><b>All of us</b>, <b>each of them</b>, <b>none of you</b>: before us, you and them you need <b>of</b>. Every can’t do this, so say <b>every one of them</b>.</p>${czs('Před us, you a them patří of: all of us, each of them, none of you. S every to nejde, řekni every one of them.')}`,
  steps: [
    ['1. Každý, nebo všichni?', ['Každý student má = every student has. Všichni studenti mají = all students have.', 'Every nikdy nemá za sebou slovo s -s (kromě čísel: every two weeks).']],
    ['2. „Celý“', ['Celý dům = the whole house. Celý den = all day nebo the whole day. Všechno mléko = all the milk.']],
    ['3. „Všichni jsou“', ['Everybody is, everyone has. Česky množné číslo, anglicky jednotné.']],
    ['4. „Žádný z nich“', ['None of them. Samotné „žádný“ před podstatným jménem je no: no money, no friends.']],
  ],
  faq: [
    ['What is the difference between each and every?', 'Often you can use both. Each looks at things one by one, every sees the group. For two things only each works: a ring on each hand.', 'Jaký je rozdíl mezi each a every?', 'Často jde obojí. Each bere věci po jedné, every vidí celou skupinu. Pro dvě věci jde jen each: a ring on each hand.'],
    ['Is it none of them is or none of them are?', 'You will hear and read both.', 'None of them is, nebo none of them are?', 'Uslyšíš i přečteš obojí.'],
    ['What is the difference between everyone and every one?', 'Everyone means all people. Every one means each single thing or person: I’ve read every one of these books.', 'Jaký je rozdíl mezi everyone a every one?', 'Everyone jsou všichni lidé. Every one je každý jednotlivý kus nebo člověk: I’ve read every one of these books.'],
    ['Do I say all my friends or all of my friends?', 'Both. After all you can leave of out before my, the or these.', 'All my friends, nebo all of my friends?', 'Obojí. Po all můžeš of před my, the nebo these vynechat.'],
  ],
  mistakes: ['Every people → Everybody', 'Everybody are happy → Everybody is happy', 'every students → every student', 'all the day → all day', 'the whole money → all the money', 'All is ready → Everything is ready', 'every of them → every one of them'],
  links: ['Much, many, some, any', 'Singular and plural', 'Articles', 'Pronouns and possessives'],
  glyph: (Y) => `<circle cx="18" cy="18" r="11"/><path d="M18 7v22M7 18h22" /><path d="M18 18V7a11 11 0 0 1 11 11z" fill="${Y}" stroke="none"/>`,
  worksheet: { gapHead: 'Write all, every, each, whole or none.', rule: 'Every child is. All children are. The whole cake (one thing), all the money (uncountable). Every day = again and again, all day = from morning to evening. Everybody is.',
    gaps: [['I drink coffee ___ morning.', 'A2'], ['She slept ___ day.', 'A2'], ['He ate the ___ cake!', 'A2'], ['___ my friends speak English.', 'A2'], ['The tickets cost five euros ___.', 'B1'], ['___ of us knew the answer, so we lost.', 'B1'], ['We spent ___ the money.', 'B1']],
    choices: [['Everybody ___ here.', ['is', 'are', 'be'], 'A2'], ['Every ___ has a number.', ['room', 'rooms', 'of the rooms'], 'A2'], ['___ is ready. We can go.', ['Everything', 'All', 'Whole'], 'A2'], ['There’s a train ___ ten minutes.', ['every', 'all', 'whole'], 'A2'], ['I’ve read ___ one of his books.', ['every', 'all', 'whole'], 'B1']] },
};
