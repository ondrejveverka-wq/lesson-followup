module.exports = {
  name: 'Would rather and prefer', cz: 'Radši bych, dávám přednost', grammar: true, section: 'Grammar',
  match: /^would rather and prefer/i,
  ids: ['wr-pattern-circle', 'wr-answer-quiz', 'wr-form-gap', 'wr-fix-write'], also: ['would-rather-b2-quiz'],
  intro: 'I’d rather + verb without to: I’d rather stay. I’d prefer + to + verb: I’d prefer to stay. In general use prefer: I prefer tea to coffee.',
  czIntro: 'I’d rather + sloveso bez to: I’d rather stay (radši zůstanu). I’d prefer + to + sloveso: I’d prefer to stay. Obecně řekni prefer: I prefer tea to coffee (mám radši čaj než kávu).',
  chart: ({ czs, tbl }) => `<h2>Chart: three ways to say radši</h2>${czs('Tabulka: tři způsoby, jak říct radši')}
${tbl(['', 'What comes next', 'Example'], [
    ['I’d rather', 'verb without to', 'I’d rather <b>walk</b>.'],
    ['I’d prefer', 'to + verb, or a noun', 'I’d prefer <b>to walk</b>. I’d prefer <b>tea</b>.'],
    ['I prefer', '-ing, to + verb, or a noun', 'I prefer <b>walking</b>. I prefer <b>to walk</b>. I prefer <b>tea</b>.'],
  ])}
<p><b>I’d</b> = I would: what you want this time. <b>I prefer</b> = what you like in general.</p>${czs('I’d = I would: co chceš tentokrát. I prefer = co máš rád obecně.')}
<h2>Than or to?</h2>${czs('Česky „než“: than, nebo to?')}
${tbl(['', 'Example'], [
    ['rather … than', 'I’d rather cook <b>than</b> clean.'],
    ['prefer … to', 'I prefer cats <b>to</b> dogs. I prefer cooking <b>to</b> cleaning.'],
    ['prefer to … rather than', 'I’d prefer to cook <b>rather than</b> clean.'],
  ])}
<h2>I’d rather you didn’t</h2>${czs('Byl bych radši, kdybys ne-')}
<p>When you want <b>another person</b> to do something, use a past form. The meaning is now or the future: I’d rather you <b>came</b> tomorrow. I’d rather he <b>didn’t know</b>.</p>${czs('Když chceš, aby něco udělal někdo jiný, použij minulý tvar. Význam je ale teď nebo v budoucnosti: I’d rather you came tomorrow (byl bych radši, kdybys přišel zítra). Čeština to má podobně: „kdybys přišel“.')}
<h2>How to say no</h2>${czs('Jak odmítnout')}
<p>“Do you want to go out?” “<b>I’d rather not</b>, thanks.” In a sentence: I’d rather <b>not go</b> out tonight.</p>${czs('I’d rather not = radši ne. Ve větě: I’d rather not go out tonight.')}`,
  steps: [
    ['1. Obecně, nebo teď?', ['Mám radši léto = I prefer summer. Radši bych zůstal = I’d rather stay.']],
    ['2. Rather bez to, prefer s to', ['I’d rather go. I’d prefer to go.']],
    ['3. Než', ['Po rather than, po prefer to: I’d rather read than write. I prefer reading to writing.']],
    ['4. Někdo jiný: minulý tvar', ['Radši mi zavolej zítra = I’d rather you called me tomorrow.']],
  ],
  faq: [
    ['What is I’d rather short for?', 'I would rather, not I had rather. In questions you hear it: Would you rather stay?', 'Z čeho je I’d rather zkrácené?', 'I would rather, ne I had rather. V otázce je to slyšet: Would you rather stay?'],
    ['Can I say I rather go?', 'No, would is necessary: I’d rather go. The d is quiet, so you may not hear it, but write it.', 'Můžu říct I rather go?', 'Ne, would tam být musí: I’d rather go. To d je tiché, možná ho neuslyšíš, ale napiš ho.'],
    ['Can I say I like tea more than coffee?', 'Yes, it is correct and simple. I prefer tea to coffee means the same.', 'Můžu říct I like tea more than coffee?', 'Ano, je to správně a jednoduché. I prefer tea to coffee znamená totéž.'],
  ],
  mistakes: ['I’d rather to stay → I’d rather stay', 'I prefer tea than coffee → I prefer tea to coffee', 'I’d prefer stay here → I’d prefer to stay here', 'I’d rather you don’t smoke → I’d rather you didn’t smoke', 'I don’t would rather go → I’d rather not go'],
  links: ['Verbs with -ing or to', 'Wishes', 'Requests, offers and invitations', 'Modal verbs'],
  glyph: (Y) => `<path d="M18 28V17M18 17L9 8M9 14V8h6"/><path d="M18 17l9-9M21 8h6v6" stroke="${Y}"/>`,
  worksheet: { gapHead: 'Write the verb in the right form.', rule: 'I’d rather + verb: I’d rather stay. I’d prefer + to: I’d prefer to stay. rather A than B, prefer A to B. I’d rather you + past form.',
    gaps: [['I’d rather ___ at home tonight. (stay)', 'B1'], ['I’d prefer ___ by train. (go)', 'B1'], ['I’d rather you ___ me tomorrow. (call)', 'B2'], ['I’d rather she ___ it. (not see)', 'B2'], ['Would you rather ___ now or later? (eat)', 'B1'], ['I’d rather walk than ___ the bus. (take)', 'B1']],
    choices: [['I prefer summer ___ winter.', ['to', 'than', 'from'], 'B1'], ['I’d rather cook ___ clean.', ['than', 'to', 'from'], 'B1'], ['“Shall we go out?” “I’d ___.”', ['rather not', 'not rather', 'rather don’t'], 'B1'], ['I’d rather you ___ in the car.', ['didn’t eat', 'don’t eat', 'not eat'], 'B2'], ['___ you prefer tea or coffee?', ['Would', 'Are', 'Have'], 'B1']] },
};
