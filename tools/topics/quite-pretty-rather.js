module.exports = {
  name: 'Quite, pretty, rather, fairly', cz: 'Docela, celkem, dost', grammar: true, section: 'Grammar',
  ids: ['qp-place-circle', 'qp-meaning-quiz', 'qp-small-gap', 'qp-fix-write'],
  intro: 'Quite and pretty mean more than a little, but less than very: quite good, pretty good. Fairly is weaker, rather often sounds negative. Say quite a big house, but a pretty big house.',
  czIntro: 'Quite a pretty znamenají víc než trochu, ale míň než velmi: quite good, pretty good (docela dobrý). Fairly je slabší, rather často zní záporně. Pozor na pořadí: quite a big house, ale a pretty big house.',
  chart: ({ czs, tbl }) => `<h2>Chart: how good was it?</h2>${czs('Tabulka: jak dobré to bylo?')}
${tbl(['', 'What you mean', 'Example'], [
    ['fairly', 'enough, but it could be better', 'The room was <b>fairly</b> clean.'],
    ['quite, pretty', 'more than a little, less than very', 'The room was <b>quite</b> big.'],
    ['rather', 'similar, often about bad things', 'The room was <b>rather</b> dark.'],
    ['very', 'a lot', 'The room was <b>very</b> noisy.'],
  ])}
<p><b>Rather</b> with a good word shows surprise: This soup is <b>rather nice</b>! = nicer than I expected.</p>${czs('Rather u kladného slova ukazuje překvapení: This soup is rather nice! = lepší, než jsem čekal.')}
<p><b>Pretty</b> is informal. Use it when you speak or chat, not in an essay.</p>${czs('Pretty je neformální. Patří do řeči a do chatu, ne do slohu.')}
<h2>Where does a go?</h2>${czs('Kam patří a?')}
${tbl(['', 'Example'], [
    ['quite a', 'It’s <b>quite a</b> long way.'],
    ['a pretty', 'It’s <b>a pretty</b> long way.'],
    ['a fairly', 'It’s <b>a fairly</b> long way.'],
  ])}
<h2>Only quite can do this</h2>${czs('Tohle umí jen quite')}
${tbl(['', 'Example'], [
    ['quite a + noun', 'It was <b>quite a party</b>.'],
    ['quite a lot', 'It costs <b>quite a lot</b>.'],
    ['quite + like, enjoy', 'I <b>quite like</b> Mondays.'],
  ])}
<h2>Careful: quite can mean completely</h2>${czs('Pozor: quite může znamenat úplně')}
<p>With words such as <b>sure, right, true, different, impossible</b>, quite = completely: You’re <b>quite right</b>. <b>Not quite</b> = not completely: I’m not quite sure.</p>${czs('Se slovy jako sure, right, true, different, impossible znamená quite „úplně“: You’re quite right (máte naprostou pravdu). Not quite = ne úplně: I’m not quite sure (nejsem si úplně jistý).')}
<p>In American English quite usually means very. Americans say <b>pretty good</b> for docela dobrý.</p>${czs('V americké angličtině quite obvykle znamená velmi. „Docela dobrý“ Američan řekne pretty good.')}`,
  steps: [
    ['1. Docela, celkem = quite nebo pretty', ['Docela dobrý film = quite a good film, a pretty good film.']],
    ['2. Zkontroluj a', ['Quite stojí před a, pretty, rather a fairly za a: a fairly small town.']],
    ['3. Docela se mi líbí', ['I quite like it. Quite před sloveso, pretty tady nejde.']],
    ['4. Quite right není „docela pravda“', ['You’re quite right = máte úplnou pravdu.']],
  ],
  faq: [
    ['Quite or quiet?', 'Two different words. Quiet = tichý, two syllables. Quite = docela, one syllable.', 'Quite, nebo quiet?', 'Dvě různá slova. Quiet = tichý, dvě slabiky. Quite = docela, jedna slabika.'],
    ['Doesn’t pretty mean hezký?', 'Yes, as an adjective: a pretty garden. Before another adjective it means docela: a pretty big garden.', 'Neznamená pretty hezký?', 'Ano, jako přídavné jméno: a pretty garden. Před jiným přídavným jménem znamená docela: a pretty big garden.'],
    ['An English friend said my cake was quite good. Is that bad?', 'Not bad, but not very good either. The voice tells you more than the word.', 'Anglický kamarád řekl, že můj dort je quite good. Je to špatně?', 'Špatně ne, ale velká chvála to taky není. Víc než slovo ti poví tón hlasu.'],
  ],
  mistakes: ['a quite big house → quite a big house', 'pretty a good idea → a pretty good idea', 'I like quite tea → I quite like tea', 'quite lot of people → quite a lot of people', 'It’s quiet cold today → It’s quite cold today'],
  links: ['So, such, too, enough', 'Adjectives and adverbs', 'Much, many, some, any', 'Comparatives and superlatives'],
  glyph: (Y) => `<path d="M8 27v-5M15 27v-9"/><path d="M22 27V14" stroke="${Y}"/><path d="M29 27V9"/>`,
  worksheet: { gapHead: 'Write a, an or quite.', rule: 'quite a big house, but a pretty big house. fairly < quite / pretty < very. rather: often about bad things. quite right, quite sure = completely.',
    gaps: [['It’s quite ___ long film.', 'B1'], ['She’s ___ pretty good cook.', 'B1'], ['It was ___ a surprise.', 'B1'], ['He has quite ___ lot of friends.', 'B1'], ['It’s quite ___ easy test.', 'B1'], ['I’m not ___ sure.', 'B1']],
    choices: [['I ___ like this song.', ['quite', 'pretty', 'fairly a'], 'B1'], ['They live in ___ small town.', ['a fairly', 'fairly a', 'fairly'], 'B1'], ['“You’re quite right” means you’re ___ right.', ['completely', 'a little', 'not'], 'B2'], ['The room was ___ big, but not very big.', ['quite', 'quiet', 'quite a'], 'B1'], ['It was ___ a good match.', ['quite', 'pretty', 'very'], 'B1']] },
};
