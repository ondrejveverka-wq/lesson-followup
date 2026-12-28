module.exports = {
  name: 'Ellipsis and substitution', cz: 'Vynechávání a zastupování slov', grammar: true, section: 'Grammar',
  ids: ['ellipsis-c1-quiz', 'ell-to-gap', 'ell-one-such-quiz', 'ell-cut-write', 'ell-formal-circle', 'ell-build-order'],
  intro: '“Coming?” “I’d love to, but I can’t.” Good speakers leave out everything the listener already knows, or put one small word in its place: so, one, those, do so. That is ellipsis and substitution.',
  czIntro: '„Coming?“ „I’d love to, but I can’t.“ Dobří mluvčí vynechají všechno, co posluchač už ví, nebo to nahradí jedním malým slovem: so, one, those, do so. Vynechání se říká elipsa, nahrazení substituce.',
  chart: ({ czs, tbl, plainTbl }) => `<h2>Leave it out: ellipsis</h2>${czs('Vynech to: elipsa')}
${tbl(['Where', 'Full', 'Short'], [
    ['after and, but, or', 'He sat down and he opened a book.', 'He sat down and <b>opened</b> a book.'],
    ['after a helping verb', 'I can’t swim, but Eva can swim.', 'I can’t swim, but Eva <b>can</b>.'],
    ['after to', 'Come if you want to come.', 'Come if you <b>want to</b>.'],
    ['two helping verbs', 'Did he call? He should have called.', 'Did he call? He <b>should have</b>.'],
  ])}
<p>The helping verb comes from the full sentence. If there is none, use do, does or did: She types faster than I <b>do</b>.</p>${czs('Pomocné sloveso vezmi z celé věty. Když tam žádné není, použij do, does nebo did: She types faster than I do.')}
<p>After before, after, when, while and because the subject has to stay: We left before <b>it</b> started.</p>${czs('Po before, after, when, while a because podmět vynechat nejde: We left before it started.')}
<h2>In friendly conversation</h2>${czs('V přátelském hovoru')}
${plainTbl(['What we mean', 'What we say'], [
    ['Do you want some tea?', 'Want some tea?'],
    ['Have you got a pen?', 'Got a pen?'],
    ['Are you coming tomorrow?', 'You coming tomorrow?'],
    ['I don’t know. It depends.', 'Don’t know. Depends.'],
  ])}
<p>Only the beginning can go, and only when the meaning is clear. Don’t do it in a formal e-mail.</p>${czs('Zmizet může jen začátek a jen když je význam jasný. Do formálního mailu to nepatří.')}
<h2>Use a small word: substitution</h2>${czs('Použij malé slovo: substituce')}
${tbl(['Word', 'Stands for', 'Example'], [
    ['so, not', 'a whole clause', 'Is it open? I think <b>so</b>. I hope <b>not</b>.'],
    ['one, ones', 'a countable noun', 'The red shoes or the black <b>ones</b>?'],
    ['that of, those of', 'a noun in formal comparing', 'The rent here is higher than <b>that of</b> a flat in Brno.'],
    ['those who', 'the people who', '<b>Those who</b> disagree can write to us.'],
    ['such', 'of this kind', 'Fights are rare, but <b>such</b> things happen.'],
    ['do so', 'an action, formal', 'He was told to leave and he <b>did so</b>.'],
  ])}
<p>One can’t replace something you can’t count: not “I’d like some fresh one” about milk, but <b>I’d like some fresh milk</b>.</p>${czs('One nemůže zastoupit nepočitatelné slovo. O mléku neřekneš „some fresh one“, ale some fresh milk.')}
<h2>Me too in good English</h2>${czs('„Já taky“ v dobré angličtině')}
${plainTbl(['They say', 'You agree'], [
    ['I’m tired.', '<b>So am I.</b>'],
    ['I love this town.', '<b>So do I.</b>'],
    ['I haven’t paid yet.', '<b>Neither have I.</b>'],
    ['I couldn’t sleep.', '<b>Neither could I.</b>'],
  ])}
<p>The order is the same as in a question. The helping verb is the same as in their sentence.</p>${czs('Pořádek slov je jako v otázce a pomocné sloveso je stejné jako ve větě toho druhého.')}`,
  steps: [
    ['1. Najdi, co se opakuje', ['I wanted to call her, but I forgot to call her. Opakuje se call her.']],
    ['2. Nech první malé slovo', ['I wanted to call her, but I forgot to. Sloveso zmizí, to zůstane. Čech ho rád vynechá taky, a to je chyba.']],
    ['3. V odpovědi nepoužívej it', ['Myslím, že ano = I think so, ne „I think it“. Doufám, že ne = I hope not.']],
    ['4. Ve formálním textu sáhni po those, such, do so', ['Místo druhého „prices“ napiš those, místo „requests like this“ such requests.']],
  ],
  faq: [
    ['I think so, but I don’t think so. Why not “I think not”?', 'With think the normal negative is I don’t think so. With hope and be afraid it is I hope not and I’m afraid not.', 'I think so, ale I don’t think so. Proč ne „I think not“?', 'U think je běžný zápor I don’t think so. U hope a be afraid je to I hope not a I’m afraid not.'],
    ['Do it or do so?', 'Do so is formal and repeats the same action: She asked me to sign, and I did so. In conversation do it is more natural: OK, I’ll do it.', 'Do it, nebo do so?', 'Do so je formální a opakuje stejný děj: She asked me to sign, and I did so. V hovoru je přirozenější do it: OK, I’ll do it.'],
    ['Can I always drop to?', 'No. After want, would like, have, need and used the to stays: You don’t have to. After if you like and when you want it can go: Come when you want.', 'Můžu to vždycky vynechat?', 'Ne. Po would like, have, need a used to zůstává: You don’t have to. Jen po if you like nebo when you want zmizet může: Come when you want.'],
  ],
  mistakes: ['I’d love but I can’t → I’d love to, but I can’t', 'I think yes → I think so', 'So I do (já taky) → So do I', 'If yes, call me → If so, call me', 'Our flat is bigger than of our neighbours → Our flat is bigger than that of our neighbours', 'I hope no → I hope not'],
  links: ['Pronouns and possessives', 'Questions', 'Question tags', 'Comparatives and superlatives'],
  glyph: (Y) => `<path d="M8 18h5M23 18h5"/><path d="M16 18v.2M18 18v.2M20 18v.2" stroke="${Y}" stroke-width="3"/><path d="M8 12h20M8 24h20"/>`,
  worksheet: { gapHead: 'Write one word.', rule: 'Leave out what is clear: I’d love to. I can’t, but she can. If so. Use a small word: I think so, I hope not, the black ones, those of last year, such things, do so. So do I. Neither do I.',
    gaps: [['I was going to phone you, but I forgot ___.', 'C1'], ['“Is the museum free?” “I believe ___.”', 'B2'], ['He eats much more than I ___.', 'B2'], ['Wages here are lower than ___ in Germany.', 'C1'], ['“I haven’t got a clue.” “Neither ___ I.”', 'B2'], ['I like the green chairs, but not the blue ___.', 'B2']],
    choices: [['Is there a lift? If ___, we’ll take the piano up.', ['so', 'yes', 'it'], 'C1'], ['“Will they win?” “I hope ___.”', ['not', 'no', 'don’t'], 'B2'], ['You may leave now if you wish to ___.', ['do so', 'so do', 'do such'], 'C1'], ['___ who know him like him.', ['Those', 'Them', 'These'], 'C1'], ['“I’m starving.” “___.”', ['So am I', 'So I am', 'So do I'], 'B2']] },
};
