module.exports = {
  name: 'Advanced conditionals', cz: 'Podmínkové věty pro pokročilé', grammar: true, section: 'Grammar',
  match: /^Advanced conditionals$/i, /* the road exercises of tools/roads carry the article's name */
  ids: ['formal-conditionals-c1-gap', 'formal-conditionals-c1-order', 'advcond-inversion-write', 'advcond-suppose-quiz', 'advcond-other-gap', 'advcond-build-order'], also: ['mixed-cond-quiz', 'mixed-cond-gap', 'advcond-time-circle'],
  intro: 'You know the four types. Real life mixes them: If I hadn’t missed that train, I wouldn’t be married to you now. Here are mixed conditionals, sentences without if, and the other phrases where a past form doesn’t mean the past.',
  czIntro: 'Čtyři typy už znáš. Život je ale míchá: If I hadn’t missed that train, I wouldn’t be married to you now. Tady najdeš smíšené podmínkové věty, věty bez if a další fráze, ve kterých minulý tvar neznamená minulost.',
  chart: ({ czs, tbl, plainTbl }) => `<h2>Mixed conditionals: ask when</h2>${czs('Smíšené podmínkové věty: ptej se kdy')}
<p>Each half has its own time. Decide about them separately.</p>${czs('Každá půlka věty má svůj vlastní čas. Rozhoduj o nich zvlášť.')}
${tbl(['If-part', 'Result', 'Example'], [
    ['then: had done', 'now: would do', 'If I <b>had slept</b> better, I <b>wouldn’t be</b> so tired now.'],
    ['always: did', 'then: would have done', 'If he <b>were</b> more careful, he <b>wouldn’t have broken</b> it.'],
  ])}
<p>The second type is about character or a general fact: he is a careless person, and that is why he broke it last week.</p>${czs('Druhý typ mluví o povaze nebo o něčem, co platí obecně: je nepozorný, a proto to minulý týden rozbil.')}
<p>Is this new for you? Start with the easier article: <a href="topic-mixed-conditionals.html"><b>Mixed conditionals</b></a>.</p>${czs('Je to pro tebe nové? Začni jednodušším článkem: Mixed conditionals.')}
<h2>Without if: had, should, were</h2>${czs('Bez if: had, should, were')}
${tbl(['With if', 'Without if'], [
    ['If you should see him, say hello.', '<b>Should you see</b> him, say hello.'],
    ['If she had asked, we would have helped.', '<b>Had she asked</b>, we would have helped.'],
    ['If the bank closed, we would be in trouble.', '<b>Were the bank to close</b>, we would be in trouble.'],
    ['If it weren’t for you, I’d be lost.', '<b>Were it not for you</b>, I’d be lost.'],
  ])}
<p>These sentences are formal. In the negative, <b>not</b> stands after the person: Had she <b>not</b> asked. The short form hadn’t doesn’t start such a sentence.</p>${czs('Tyto věty jsou formální. V záporu stojí not až za osobou: Had she not asked. Zkrácené hadn’t na začátku takové věty nebývá.')}
<h2>Other ways to say if</h2>${czs('Jak jinak říct if')}
${tbl(['Phrase', 'Meaning', 'Example'], [
    ['provided (that), as long as', 'only if', 'You can stay <b>provided that</b> you’re quiet.'],
    ['unless', 'if not', 'Don’t call <b>unless</b> it’s urgent.'],
    ['suppose, supposing', 'imagine that', '<b>Supposing</b> he says no, what then?'],
    ['but for + noun', 'if it hadn’t been for', '<b>But for</b> the snow, we’d have been on time.'],
    ['otherwise', 'if not, then', 'Write it down, <b>otherwise</b> you’ll forget.'],
    ['even if', 'it changes nothing', 'I’d do it again <b>even if</b> nobody paid me.'],
  ])}
<h2>A past form that is not past</h2>${czs('Minulý tvar, který není minulý')}
<p>When we only imagine something, English takes one step back in time. Now looks like the past, and the past looks like the past perfect.</p>${czs('Když si něco jen představujeme, angličtina udělá krok zpátky v čase. Přítomnost vypadá jako minulost a minulost jako předminulý čas.')}
${tbl(['Phrase', 'About now', 'About the past'], [
    ['I wish, if only', 'If only I <b>had</b> a garden!', 'If only I <b>had bought</b> it!'],
    ['would rather + person', 'I’d rather you <b>stayed</b>.', 'I’d rather you <b>had stayed</b>.'],
    ['as if, as though', 'He acts as if he <b>owned</b> the place.', 'She looked as if she <b>had been crying</b>.'],
    ['it’s (high) time', 'It’s high time we <b>left</b>.', ''],
  ])}
<p>After if only, as if and in the second conditional, careful English uses <b>were</b> for every person: if I were you, as if he were a king. In conversation you will also hear was.</p>${czs('Po if only, as if a v druhém typu používá pečlivá angličtina were pro všechny osoby: if I were you, as if he were a king. V hovoru uslyšíš i was.')}`,
  steps: [
    ['1. Rozděl větu na dvě půlky', ['Kdybych byl tehdy víc spal | nebyl bych teď unavený.']],
    ['2. U každé se zeptej: kdy?', ['Tehdy: had slept. Teď: wouldn’t be. Každá půlka dostane svůj tvar.']],
    ['3. Chceš to formálně? Vyhoď if', ['Had, should nebo were přesuň před osobu. Nic dalšího se nemění, jen u were přibude to: Were he to resign.']],
    ['4. Kéž by, jako by, radši bych, je čas', ['If only, as if, I’d rather, it’s time. Ve všech je minulý tvar, i když mluvíš o teď.']],
  ],
  faq: [
    ['Is “should” in “Should you need help” the same as “měl bys”?', 'No. Here it means “if by any chance”. It is polite, not an order.', 'Je „should“ v „Should you need help“ totéž co „měl bys“?', 'Ne. Tady znamená „kdyby snad“. Je to zdvořilé, žádný příkaz.'],
    ['Suppose he comes or suppose he came?', 'Both are possible. Comes: it may really happen. Came: we only imagine it.', 'Suppose he comes, nebo suppose he came?', 'Jde obojí. Comes: může se to opravdu stát. Came: jen si to představujeme.'],
    ['Can I use would in both halves?', 'Not in these types. The if-part has the past or the past perfect: If I had known, I would have come.', 'Můžu dát would do obou půlek?', 'V těchto typech ne. V části s if je minulý nebo předminulý čas: If I had known, I would have come.'],
  ],
  mistakes: ['If I would have known, I would have come → If I had known, I would have come', 'Hadn’t he called, I would be angry → Had he not called, I would be angry', 'It’s time we go → It’s time we went', 'I’d rather you don’t tell him → I’d rather you didn’t tell him', 'Should you will need help → Should you need help', 'Unless you don’t hurry, we’ll be late → Unless you hurry, we’ll be late'],
  links: ['Mixed conditionals', 'Conditionals', 'Wishes', 'Inversion and cleft sentences', 'Subjunctive and reporting verbs'],
  glyph: (Y) => `<path d="M9 18h6c4 0 4-7 8-7h4"/><path d="M15 18c4 0 4 7 8 7h4" stroke="${Y}"/><path d="M25 9l2 2-2 2M25 23l2 2-2 2"/>`,
  worksheet: { gapHead: 'Write the right form or one word.', rule: 'Each half has its own time: If I had slept (then), I wouldn’t be tired (now). Without if: Had I known. Should you need. Were he to leave. One step back: if only I knew, I’d rather you stayed, it’s time we went.',
    gaps: [['If I had learnt to drive, I ___ (not / need) a taxi now.', 'C1'], ['___ I known about the party, I would have come.', 'C1'], ['It’s high time you ___ (buy) a new coat.', 'C1'], ['I’d rather you ___ (not / open) the window. It’s cold.', 'C1'], ['___ you have any questions, please write to us.', 'C1'], ['He talks to me as if I ___ (be) a child.', 'C1']],
    choices: [['If she weren’t so stubborn, she ___ long ago.', ['would have apologised', 'had apologised', 'will apologise'], 'C1'], ['___ the lift break down, press the red button.', ['Should', 'Would', 'Had'], 'C1'], ['You can keep it, ___ you look after it.', ['provided', 'unless', 'otherwise'], 'C1'], ['If only I ___ younger!', ['were', 'am', 'would'], 'C1'], ['Had they ___ us, we would have waited.', ['told', 'tell', 'had told'], 'C1']] },
};
