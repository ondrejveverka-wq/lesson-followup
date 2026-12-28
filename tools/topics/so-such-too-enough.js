module.exports = {
  name: 'So, such, too, enough', cz: 'So, such, too, enough (tak, takový, příliš, dost)', grammar: true, section: 'Grammar',
  ids: ['so-such-gap', 'too-enough-quiz', 'so-such-b2-quiz', 'too-enough-gap'],
  intro: 'So and such make a word stronger: so tired, such a long day. Too means more than you want, and enough means as much as you need. The words are short, but each has its own place in the sentence.',
  czIntro: 'So a such zesilují význam: so tired (tak unavený), such a long day (tak dlouhý den). Too znamená víc, než chceš (příliš), a enough tolik, kolik potřebuješ (dost). Slova jsou krátká, ale každé má ve větě své místo.',
  chart: ({ czs, tbl }) => `<h2>Chart: where do they go?</h2>${czs('Tabulka: kam patří?')}
${tbl(['', 'With an adjective or adverb', 'With a noun'], [
    ['so', '<b>so</b> cold, <b>so</b> quickly', '<b>so much</b> snow, <b>so many</b> people'],
    ['such', '', '<b>such a</b> cold day, <b>such</b> cold hands'],
    ['too', '<b>too</b> cold, <b>too</b> quickly', '<b>too much</b> snow, <b>too many</b> people'],
    ['enough', 'warm <b>enough</b>, quickly <b>enough</b>', '<b>enough</b> snow, <b>enough</b> people'],
  ])}
<h2>So or such?</h2>${czs('So, nebo such?')}
<p>Look for the noun. No noun: <b>so</b>. The film was <b>so</b> sad. With a noun: <b>such</b>. It was <b>such</b> a sad film.</p>${czs('Hledej podstatné jméno. Není tam: so. The film was so sad. Je tam: such. It was such a sad film.')}
<p>One thing you can count needs <b>a / an</b> after such: such <b>a</b> nice flat, such <b>an</b> old car. With a plural or with something you cannot count there is no a: such nice flats, such awful weather.</p>${czs('Jedna věc, která se dá spočítat, má po such člen a / an: such a nice flat. U množného čísla a nepočitatelných slov a není: such nice flats, such awful weather.')}
<p>With <b>much, many, little</b> and <b>few</b> use so: <b>so many</b> questions, <b>so much</b> work. But: <b>such a lot of</b> work.</p>${czs('S much, many, little a few je so: so many questions. Ale: such a lot of work.')}
<p><b>So … that, such … that</b> shows the result: I was <b>so</b> tired <b>that</b> I went to bed at eight. It was <b>such a</b> good book <b>that</b> I read it twice. In speaking we often leave out that.</p>${czs('So … that a such … that ukazují výsledek (tak … že). V mluvené řeči that často vynecháme.')}
<h2>Very, so or too?</h2>${czs('Very, so, nebo too?')}
<p>The tea is <b>very</b> hot = just a fact. The tea is <b>too</b> hot = there is a problem, I can’t drink it. So “I am too happy” is usually wrong. Say: I am <b>so</b> happy!</p>${czs('Very hot = velmi horký, jen to říkám. Too hot = moc horký, je to problém a nemůžu ho pít. „I’m too happy“ proto většinou nedává smysl. Řekni I’m so happy!')}
<h2>Too and enough + to</h2>${czs('Too a enough + to')}
${tbl(['', 'Pattern', 'Example'], [
    ['too', 'too + adjective + to', 'I’m <b>too</b> tired <b>to</b> cook.<br><span lang="cs">Jsem moc unavený na to, abych vařil.</span>'],
    ['enough', 'adjective + enough + to', 'He is tall <b>enough to</b> reach it.<br><span lang="cs">Je dost vysoký, aby na to dosáhl.</span>'],
    ['for', '+ for + person', 'The coat is <b>too</b> big <b>for</b> me.<br><span lang="cs">Ten kabát je mi moc velký.</span>'],
  ])}
<p>Do not repeat the object at the end: The box is too heavy <b>to lift</b>, not “to lift it”.</p>${czs('Předmět na konci neopakuj: The box is too heavy to lift, ne „to lift it“.')}
<p><b>Not … enough</b> and <b>too</b> can say the same: The room is <b>too</b> small. The room is <b>not</b> big <b>enough</b>.</p>${czs('Not … enough a too mohou říct totéž: The room is too small = The room is not big enough.')}`,
  steps: [
    ['1. Je za slovem podstatné jméno?', ['Ne: so nice, so slowly.', 'Ano: such a nice place, such nice people.']],
    ['2. Enough: před, nebo za?', ['Za přídavným jménem a příslovcem: old enough, well enough.', 'Před podstatným jménem: enough time, enough chairs.', 'V češtině je „dost“ vždy vpředu (dost starý), proto se to plete.']],
    ['3. Moc, nebo velmi?', ['„Moc“ má dva významy. Moc hezký (velmi) = very nice, so nice. Moc drahý (příliš) = too expensive.', 'Too much + nepočitatelné slovo, too many + množné číslo: too much noise, too many cars. Před samotným přídavným jménem jen too: too loud.']],
  ],
  faq: [
    ['Is it “so nice weather” or “such nice weather”?', 'Such nice weather, because weather is a noun. Without the noun: The weather is so nice.', 'Říká se „so nice weather“, nebo „such nice weather“?', 'Such nice weather, protože weather je podstatné jméno. Bez něj: The weather is so nice.'],
    ['Why is “too much expensive” wrong?', 'Too much needs a noun: too much money. Before an adjective use only too: too expensive.', 'Proč je „too much expensive“ špatně?', 'Too much potřebuje podstatné jméno: too much money. Před přídavným jménem je jen too: too expensive.'],
    ['Can I say “thank you so much”?', 'Yes. So much is a warm, friendly way to say very much. With a verb it works too: I miss you so much.', 'Můžu říct „thank you so much“?', 'Ano. So much je vřelejší než very much. Funguje i se slovesem: I miss you so much.'],
  ],
  mistakes: ['It was so good film → It was such a good film', 'It is such cold → It is so cold', 'I am not enough old → I am not old enough', 'too much big → too big', 'too much people → too many people', 'It is too heavy to carry it → It is too heavy to carry'],
  links: ['Much, many, some, any', 'Comparatives and superlatives', 'Articles'],
  glyph: (Y) => `<path d="M11 27V14M18 27V9"/><path d="M25 27V9" stroke="${Y}"/><path d="M8 14h22" stroke-dasharray="1.500 4"/>`,
  worksheet: { gapHead: 'Write one word: so, such, too or enough.', rule: 'so + adjective. such (a) + adjective + noun. too + adjective = more than you want. adjective + enough, but enough + noun.',
    gaps: [['Your dog is ___ cute!', 'A2'], ['It was ___ a boring meeting.', 'B1'], ['We can’t swim today. The water is ___ cold.', 'A2'], ['My daughter is four. She isn’t old ___ for school.', 'A2'], ['Do we have ___ plates for ten people?', 'A2'], ['They have ___ lovely children.', 'B1'], ['The box was ___ heavy that nobody could move it.', 'B1']],
    choices: [['I made ___ many mistakes that I started again.', ['so', 'such', 'enough'], 'B1'], ['There is ___ sugar in this coffee.', ['too much', 'too many', 'too'], 'A2'], ['He doesn’t run ___ to win.', ['fast enough', 'enough fast', 'too fast'], 'A2'], ['The shelf is too high ___.', ['to reach', 'to reach it', 'for reach'], 'B1'], ['We had ___ good weather in June.', ['such', 'so', 'such a'], 'B1']] },
};
