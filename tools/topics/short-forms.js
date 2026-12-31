module.exports = {
  name: 'Short forms', cz: 'Zkrácené tvary: I’m, don’t, he’s', grammar: true, section: 'Grammar',
  ids: ['shf-write-gap', 'shf-its-circle', 'shf-end-quiz', 'shf-s-quiz', 'shf-fix-write'],
  seo: { title: 'Short forms in English: I’m, don’t, won’t, he’s, I’d', h1: 'Short forms: I’m, don’t, he’s', desc: 'I am = I’m, do not = don’t, will not = won’t. What ’s and ’d mean, it’s or its, and when a short form is wrong. Charts with Czech, exercises, worksheet.' },
  intro: 'In speaking and in messages we make two words shorter: I am = I’m, do not = don’t. The apostrophe (’) stands where the letters are missing. In formal writing use the full words.',
  czIntro: 'V řeči a ve zprávách ze dvou slov uděláme jedno kratší: I am = I’m, do not = don’t. Apostrof (’) stojí tam, kde chybí písmena. Ve formálním textu piš celá slova.',
  chart: ({ czs, tbl, pic, photoGrid }) => `<h2>How it works</h2>${czs('Jak to funguje')}
${pic('short-how')}
<h2>Chart: positive short forms</h2>${czs('Tabulka: kladné zkrácené tvary')}
${tbl(['Short', 'Full', 'Examples'], [
    ['<b>’m</b>', 'am', 'I<b>’m</b> hungry.'],
    ['<b>’re</b>', 'are', 'you<b>’re</b>, we<b>’re</b>, they<b>’re</b>'],
    ['<b>’s</b>', 'is <b>or</b> has', 'she<b>’s</b> tall, she<b>’s</b> gone'],
    ['<b>’ve</b>', 'have', 'I<b>’ve</b>, you<b>’ve</b>, we<b>’ve</b>, they<b>’ve</b>'],
    ['<b>’ll</b>', 'will', 'I<b>’ll</b> help you.'],
    ['<b>’d</b>', 'would <b>or</b> had', 'I<b>’d</b> like tea, I<b>’d</b> forgotten'],
  ])}
<p>They also stand after question words, names and nouns: <b>What’s</b> that? <b>Eva’s</b> late. <b>There’s</b> a problem.</p>${czs('Stojí i za tázacími slovy, jmény a podstatnými jmény: What’s that? Eva’s late. There’s a problem.')}
<h2>Chart: negative short forms</h2>${czs('Tabulka: záporné zkrácené tvary')}
${tbl(['be', 'do, have', 'other verbs'], [
    ['is<b>n’t</b>', 'do<b>n’t</b>', 'ca<b>n’t</b> (cannot)'],
    ['are<b>n’t</b>', 'does<b>n’t</b>', '<b>won’t</b> (will not)'],
    ['was<b>n’t</b>', 'did<b>n’t</b>', 'could<b>n’t</b>, would<b>n’t</b>'],
    ['were<b>n’t</b>', 'have<b>n’t</b>, has<b>n’t</b>, had<b>n’t</b>', 'should<b>n’t</b>, must<b>n’t</b>'],
  ])}
<p>With is and are you can choose: she <b>isn’t</b> or she<b>’s not</b>, they <b>aren’t</b> or they<b>’re not</b>. With I there is only one: <b>I’m not</b>. Shorten only once: never “she’sn’t”.</p>${czs('U is a are si můžeš vybrat: she isn’t, nebo she’s not. U I je jen jedna možnost: I’m not. Zkracuj jen jednou, nikdy „she’sn’t“.')}
<h2>In questions</h2>${czs('V otázkách')}
<p>The negative short form goes to the front in one piece: <b>Don’t</b> you like it? <b>Isn’t</b> it nice? <b>Can’t</b> you swim?</p>${czs('Záporný zkrácený tvar jde dopředu celý: Don’t you like it? (Tobě se to nelíbí?) Isn’t it nice? Can’t you swim?')}
<h2>’s: is or has? ’d: would or had?</h2>${czs('’s: is, nebo has? ’d: would, nebo had?')}
${tbl(['', 'What follows', 'Full'], [
    ['She<b>’s</b> tired. He<b>’s</b> cooking.', 'adjective, noun or -ing', 'is'],
    ['She<b>’s</b> got a dog. He<b>’s</b> called.', 'got or the third form', 'has'],
    ['I<b>’d</b> help you. I<b>’d</b> like tea.', 'the first form', 'would'],
    ['I<b>’d</b> seen it before.', 'the third form', 'had'],
    ['Let<b>’s</b> go!', 'the first form', 'let <b>us</b>'],
  ])}
<p>After ’s the passive has the third form too: It’s made of wood = it <b>is</b> made. The meaning tells you.</p>${czs('Pozor na trpný rod, i tam je třetí tvar: It’s made of wood = it is made (je vyrobené). Rozhodne význam.')}
<h2>It’s or its?</h2>${czs('It’s, nebo its?')}
${pic('short-its')}
<p>Try to say <b>it is</b>. If it works, write <b>it’s</b>. The same trick works for <b>you’re</b> and your, <b>they’re</b> and their, <b>who’s</b> and whose.</p>${czs('Zkus říct it is. Když to jde, piš it’s. Stejně fungují you’re a your, they’re a their, who’s a whose.')}
<h2>Not at the end</h2>${czs('Na konci věty ne')}
${pic('short-end')}
<p>A positive short form can’t be the last word: Yes, I <b>am</b>. I don’t know where she <b>is</b>. A negative one can: No, I <b>don’t</b>.</p>${czs('Kladný zkrácený tvar nesmí být poslední: Yes, I am. I don’t know where she is. Záporný může: No, I don’t.')}`,
  steps: [
    ['1. Které písmeno vypadlo?', ['Tam patří apostrof: do not, don’t. Ne „do’nt“.']],
    ['2. Zkus to říct celé', ['Its, nebo it’s? Když jde it is, piš it’s.']],
    ['3. Je to poslední slovo?', ['Kladný tvar piš celý: Yes, I am. Zápor zkrátit můžeš: No, I’m not.']],
    ['4. Komu píšeš?', ['Kamarádovi krátce. V žádosti nebo ve škole v eseji celá slova.']],
  ],
  faq: [
    ['Can I use short forms in an e-mail?', 'To a friend or a colleague, yes. In a formal letter, an application or an essay write the full words.', 'Můžu je psát v e-mailu?', 'Kamarádovi nebo kolegovi ano. Ve formálním dopise, žádosti nebo eseji piš celá slova.'],
    ['Why is it “aren’t I?”', 'In questions am not becomes aren’t: I’m late, aren’t I? But in a sentence it is I’m not.', 'Proč se říká „aren’t I?“', 'V otázce se z am not stane aren’t: I’m late, aren’t I? V normální větě je ale I’m not.'],
    ['What about gonna and wanna?', 'They show how people say going to and want to. You hear them in songs. Don’t write them in school or at work.', 'A co gonna a wanna?', 'Ukazují, jak lidé vyslovují going to a want to. Slyšíš je v písničkách. Ve škole ani v práci je nepiš.'],
  ],
  mistakes: ['I amn’t → I’m not', 'do’nt → don’t', 'willn’t → won’t', 'Yes, I’m. → Yes, I am.', 'The dog hurt it’s leg → The dog hurt its leg', 'Your late → You’re late'],
  links: ['The verb be', 'Have and have got', 'Short answers, so do I', 'Pronouns and possessives', 'Spelling rules'],
  glyph: (Y) => `<path d="M8 25V11M8 11h0M14 25v-9M14 19q0-3 3.500-3t3.500 3v6M21 19q0-3 3.500-3t3.500 3v6"/><path d="M12.500 8q1.500 2-1 5" stroke="${Y}"/>`,
  worksheet: { gapHead: 'Write the short form of the words in brackets.', rule: 'I am = I’m, do not = don’t, will not = won’t. ’s = is or has, ’d = would or had. it’s = it is, its = belonging to it. Never at the end: Yes, I am.',
    gaps: [['___ (I am) hungry.', 'A2'], ['They ___ (do not) live here.', 'A2'], ['___ (it is) my birthday.', 'A2'], ['She ___ (cannot) swim.', 'A2'], ['I ___ (will not) be late.', 'A2'], ['___ (we have) got a new car.', 'A2']],
    choices: [['Are you ready? Yes, ___.', ['I am', 'I’m', 'I’am'], 'A2'], ['The cat is in ___ box.', ['its', 'it’s', 'its’'], 'A2'], ['He’s gone home. ’s = ___', ['has', 'is', 'was'], 'B1'], ['I’d like some water. ’d = ___', ['would', 'had', 'did'], 'B1'], ['___ my best friend.', ['You’re', 'Your', 'Youre'], 'A2']] },
};
