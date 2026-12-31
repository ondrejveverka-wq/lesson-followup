module.exports = {
  name: 'Must be, might be, can\'t be', cz: 'Musí být, možná je, nemůže být', grammar: true, section: 'Grammar',
  ids: ['mc-present-circle', 'mc-door-quiz', 'mc-form-gap', 'mc-past-circle', 'mc-fix-write'],
  seo: { title: 'Must be, might be, can’t be: how sure are you?', h1: 'Must be, might be, can’t be: how sure are you?', desc: 'Must be = I’m sure it is. Might be = perhaps. Can’t be = I’m sure it isn’t. The same for the past: must have been. Czech help, exercises and a free worksheet.' },
  intro: 'It must be true = I’m sure it is. It might be true = perhaps. It can’t be true = I’m sure it isn’t. For the past add have + the third form: It must have been true.',
  czIntro: 'It must be true = určitě je. It might be true = možná je. It can’t be true = určitě není. Pro minulost přidej have + třetí tvar: It must have been true.',
  chart: ({ czs, tbl, pic, photoGrid }) => `<h2>Chart: how sure are you now?</h2>${czs('Tabulka: jak jistý si jsi teď?')}
${tbl(['', 'You think', 'Example'], [
    ['<b>must</b>', 'I’m sure it is', 'The lights are on. They <b>must be</b> at home.'],
    ['<b>might</b>, <b>may</b>, <b>could</b>', 'perhaps it is', 'I don’t know where she is. She <b>might be</b> at work.'],
    ['<b>might not</b>, <b>may not</b>', 'perhaps it isn’t', 'Call first. They <b>might not be</b> open.'],
    ['<b>can’t</b>', 'I’m sure it isn’t', 'He <b>can’t be</b> ten. He’s taller than me!'],
  ])}
<p>After all of them use the verb <b>without to</b>: must be, might know, can’t have. When something is happening right now, use <b>be + -ing</b>: He isn’t answering. He <b>might be driving</b>.</p>${czs('Po všech je sloveso bez to: must be, might know, can’t have. Když se něco děje právě teď, řekni be + -ing: He might be driving (možná řídí).')}
${photoGrid([
  ['winterclothes', 'A person in a warm coat and a scarf', 'It <b>must be</b> cold there.', 'Tam musí být zima.'],
  ['dog', 'A dog looks at you', 'He <b>might be</b> hungry.', 'Možná má hlad.'],
  ['party', 'Friends laughing around a table', 'They <b>must be having</b> fun.', 'Určitě se dobře baví.'],
  ['halloween', 'Two pumpkins with candles', 'It <b>can’t be</b> summer.', 'Léto to být nemůže.'],
])}
<h2>The opposite of must be is can’t be</h2>${czs('Opak „určitě je“ je can’t be')}
<p>He <b>must be</b> at home. The opposite is he <b>can’t be</b> at home. <b>Mustn’t</b> means something else: you are not allowed to do it. You mustn’t smoke here.</p>${czs('Určitě je doma = He must be at home. Určitě není doma = He can’t be at home. Mustn’t znamená „nesmíš“: You mustn’t smoke here.')}
<h2>Guess about the past</h2>${czs('Dohady o minulosti')}
${tbl(['', 'Form', 'Example'], [
    ['I’m sure it happened', 'must have + third form', 'The ground is wet. It <b>must have rained</b>.'],
    ['Perhaps it happened', 'might have, may have, could have', 'She’s late. She <b>might have missed</b> the bus.'],
    ['Perhaps it didn’t', 'might not have', 'He <b>might not have seen</b> your message.'],
    ['I’m sure it didn’t', 'can’t have, couldn’t have', 'They <b>can’t have finished</b> already!'],
  ])}
<p>Compare: She <b>might not have</b> got it = perhaps she didn’t. She <b>couldn’t have</b> got it = it was impossible.</p>${czs('Porovnej: She might not have got it = možná to nedostala. She couldn’t have got it = nebylo možné, aby to dostala.')}
<h2>Plans that are not certain</h2>${czs('Plány, které nejsou jisté')}
<p>I<b>’m going</b> to Greece in May = the plan is ready. I <b>might go</b> to Greece in May = perhaps. In a sentence with if that is not real, use might, not may: If I had more time, I <b>might learn</b> Greek.</p>${czs('I’m going to Greece = plán je hotový. I might go to Greece = možná pojedu. Ve větě s if, která není skutečná, je might, ne may: If I had more time, I might learn Greek.')}
<p><b>We might as well walk</b> = there is no better idea, so why not. The next bus is in an hour. We <b>might as well</b> walk.</p>${czs('We might as well walk = to můžeme rovnou jít pěšky, nic lepšího stejně nevymyslíme.')}`,
  steps: [
    ['1. Jak jistý si jsi?', ['Určitě ano = must. Možná = might nebo may. Určitě ne = can’t.', 'Čeština říká „musí být doma“ úplně stejně: He must be at home.']],
    ['2. Potom sloveso bez to', ['He must be tired. She might know. It can’t be true.']],
    ['3. Právě teď: be + -ing', ['He might be sleeping = možná spí.']],
    ['4. Minulost: have + třetí tvar', ['Musel zaspat = He must have overslept. Možná zapomněla = She might have forgotten. To nemohl být on = It can’t have been him.']],
  ],
  faq: [
    ['Is there a difference between may and might?', 'Usually you can use both: It may rain, it might rain. In an unreal sentence with if, only might works: If I knew him better, I might ask.', 'Je rozdíl mezi may a might?', 'Většinou můžeš říct obojí: It may rain, it might rain. V neskutečné větě s if jde jen might: If I knew him better, I might ask.'],
    ['What is the difference between maybe and may be?', 'Maybe is one word and means perhaps: Maybe he’s ill. May be is two words, a verb: He may be ill.', 'Jaký je rozdíl mezi maybe a may be?', 'Maybe je jedno slovo a znamená možná: Maybe he’s ill. May be jsou dvě slova, sloveso: He may be ill.'],
    ['Can I say it could be true?', 'Yes. Could be means the same as might be. But couldn’t be is not “perhaps not”. It means it is impossible.', 'Můžu říct it could be true?', 'Ano, could be je totéž co might be. Ale couldn’t be neznamená „možná ne“. Znamená, že je to vyloučené.'],
  ],
  mistakes: ['It mustn’t be true! → It can’t be true!', 'He must to be ill → He must be ill', 'She maybe at home → She may be at home', 'It must rained → It must have rained', 'He might sleeping → He might be sleeping'],
  links: ['Modal verbs', 'Should, ought to, had better', 'Would', 'Conditionals'],
  glyph: (Y) => `<path d="M8 27h20"/><path d="M11 27v-4M18 27v-9M25 27V9" stroke="${Y}"/><path d="M8 14a6 6 0 0 1 8-4"/>`,
  worksheet: { gapHead: 'Write must, might or can’t.', rule: 'must be = I’m sure it is. might be = perhaps. can’t be = I’m sure it isn’t. The past: must have, might have, can’t have + third form.',
    gaps: [['She’s wearing a ring. She ___ be married.', 'B1'], ['I’m not sure. It ___ be on the second floor.', 'B1'], ['You’ve just eaten! You ___ be hungry.', 'B1'], ['He knows every street here. He ___ live here.', 'B1'], ['Take a jacket. It ___ get cold later.', 'B1'], ['That ___ be his car. His car is blue.', 'B1']],
    choices: [['The street is wet. It ___.', ['must have rained', 'must rain', 'must rained'], 'B2'], ['He isn’t answering. He ___.', ['might be driving', 'might driving', 'might to drive'], 'B1'], ['It ___ be true! I don’t believe you.', ['can’t', 'mustn’t', 'might'], 'B1'], ['She ___ the bus. I don’t know.', ['might have missed', 'might missed', 'can’t have missed'], 'B2'], ['___ he’s ill.', ['Maybe', 'May be', 'Might'], 'B1']] },
};
