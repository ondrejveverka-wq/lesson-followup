module.exports = {
  name: 'Bored or boring', cz: 'Přídavná jména na -ed a -ing', grammar: true, section: 'Grammar',
  ids: ['ei-feel-circle', 'ei-form-gap', 'ei-which-quiz', 'ei-fix-write'],
  also: ['ed-ing-quiz', 'mistake-13-choose', 'mistake-13-fix'],
  intro: 'Use -ed for the feeling: I’m bored. Use -ing for the thing or person that gives you the feeling: The film is boring.',
  czIntro: 'Tvar na -ed říká, co kdo cítí: I’m bored (nudím se). Tvar na -ing říká, co ten pocit způsobuje: The film is boring (film je nudný).',
  chart: ({ czs, tbl, plainTbl }) => `<h2>Chart: who feels it, what causes it</h2>${czs('Tabulka: kdo to cítí a co to způsobuje')}
${plainTbl(['-ing: the cause', '-ed: the feeling', 'Česky'], [
    ['The film was <b>boring</b>.', 'I was <b>bored</b>.', 'nudný, znuděný'],
    ['Her job is <b>tiring</b>.', 'She’s <b>tired</b>.', 'únavný, unavený'],
    ['It’s an <b>interesting</b> book.', 'I’m <b>interested</b> in it.', 'zajímavý, zajímat se'],
    ['The news was <b>shocking</b>.', 'We were <b>shocked</b>.', 'šokující, šokovaný'],
    ['The map is <b>confusing</b>.', 'I’m <b>confused</b>.', 'matoucí, zmatený'],
    ['What an <b>exciting</b> match!', 'The fans were <b>excited</b>.', 'napínavý, nadšený'],
    ['The result was <b>disappointing</b>.', 'He was <b>disappointed</b>.', 'neuspokojivý, zklamaný'],
    ['It was so <b>embarrassing</b>!', 'I was <b>embarrassed</b>.', 'trapný, v rozpacích'],
  ])}
<h2>Can a person be -ing?</h2>${czs('Může být -ing i člověk?')}
<p>Yes, when the person gives other people the feeling. My neighbour <b>is boring</b>: he only talks about his car. My neighbour <b>is bored</b>: he has nothing to do.</p>${czs('Ano, když ten pocit vyvolává v ostatních. My neighbour is boring: mluví jen o autě a nudí tím ostatní. My neighbour is bored: nudí se sám, nemá co dělat.')}
<h2>Which small word comes next?</h2>${czs('Jaká předložka následuje?')}
${tbl(['Adjective', 'Example'], [
    ['interested <b>in</b>', 'Is she interested <b>in</b> cars?'],
    ['bored <b>with</b>', 'I’m bored <b>with</b> this game.'],
    ['excited <b>about</b>', 'We’re excited <b>about</b> the trip.'],
    ['worried <b>about</b>', 'She’s worried <b>about</b> the exam.'],
    ['frightened <b>of</b>', 'He’s frightened <b>of</b> the dark.'],
    ['surprised <b>at / by</b>', 'I was surprised <b>by</b> the price.'],
    ['disappointed <b>with</b>', 'They were disappointed <b>with</b> the room.'],
  ])}`,
  steps: [
    ['1. Zeptej se: kdo to cítí?', ['Cítím to já, ty, oni: -ed. I’m tired. They were surprised.']],
    ['2. Co ten pocit způsobuje?', ['Věc, událost nebo člověk, kvůli kterému to cítíš: -ing. The trip was tiring. The news was surprising.']],
    ['3. Pozor na „nudím se“ a „zajímám se“', ['V češtině je tu sloveso, v angličtině be + -ed: I’m bored. I’m interested in history.', '„I’m boring“ znamená „jsem nudný člověk“.']],
    ['4. It’s + -ing', ['O situaci mluv s -ing: It’s annoying. It’s surprising that he came.']],
  ],
  faq: [
    ['Is relaxed the same as relaxing?', 'No. A holiday is relaxing, and after it you are relaxed.', 'Je relaxed totéž co relaxing?', 'Ne. Dovolená je relaxing (uvolňující) a ty jsi po ní relaxed (uvolněný).'],
    ['Do all adjectives have both forms?', 'No. You say a delicious cake and a scary film. The pairs come from verbs such as bore, tire, surprise or shock.', 'Mají oba tvary všechna přídavná jména?', 'Ne. Řekneš a delicious cake nebo a scary film. Dvojice vznikají ze sloves jako bore, tire, surprise nebo shock.'],
    ['How do I say “těším se”?', 'I’m excited about it, or I’m looking forward to it.', 'Jak řeknu „těším se“?', 'I’m excited about it, nebo I’m looking forward to it.'],
  ],
  mistakes: ['I’m boring, let’s go out → I’m bored, let’s go out', 'I’m interesting in music → I’m interested in music', 'The lesson was very bored → The lesson was very boring', 'It’s a very excited game → It’s a very exciting game', 'I’m exciting about the trip → I’m excited about the trip', 'The weather was disappointed → The weather was disappointing'],
  links: ['Adjectives and adverbs', 'Word formation', 'Comparatives and superlatives', 'Prepositions'],
  glyph: (Y) => `<circle cx="18" cy="18" r="11"/><path d="M13 23h10" stroke="${Y}"/><path d="M12 15h4M20 15h4"/>`,
  worksheet: { gapHead: 'Change the word in brackets: -ed or -ing.', rule: '-ed = how you feel: I’m tired. -ing = what causes the feeling: The work is tiring. A boring person makes other people bored.',
    gaps: [['The lesson was so ___ that I fell asleep. (bore)', 'A2'], ['Are you ___ in sport? (interest)', 'A2'], ['We were ___ by the price. (shock)', 'A2'], ['Driving at night is ___. (tire)', 'A2'], ['She’s ___ about the wedding. (excite)', 'A2'], ['The instructions are ___. (confuse)', 'B1'], ['He looked ___ when he lost. (disappoint)', 'B1']],
    choices: [['I’m ___. There’s nothing to do.', ['bored', 'boring', 'bore'], 'A2'], ['It was a very ___ holiday.', ['relaxing', 'relaxed', 'relax'], 'A2'], ['My son is ___ of the dark.', ['frightened', 'frightening', 'fright'], 'A2'], ['It’s ___ that nobody came.', ['surprising', 'surprised', 'surprise'], 'B1'], ['I was so ___! I forgot her name.', ['embarrassed', 'embarrassing', 'embarrass'], 'B1']] },
};
