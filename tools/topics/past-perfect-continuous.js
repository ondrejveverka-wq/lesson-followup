module.exports = {
  name: 'Past perfect continuous', cz: 'Had been doing', grammar: true, section: 'Grammar',
  match: /^past perfect continuous$/i,
  ids: ['pc-why-circle', 'pc-compare-quiz', 'pc-form-gap', 'pc-fix-write'], also: ['past-perfect-cont-quiz-b2'],
  intro: 'Had been + -ing says what was going on before another moment in the past: The ground was wet. It had been raining. It is the present perfect continuous moved one step back.',
  czIntro: 'Had been + -ing říká, co se dělo před jinou chvílí v minulosti: The ground was wet. It had been raining (předtím pršelo). Je to předpřítomný průběhový čas posunutý o krok zpátky.',
  chart: ({ czs, tbl }) => `<h2>Chart: three times, one bus stop</h2>${czs('Tabulka: tři časy, jedna zastávka')}
${tbl(['', 'Example', 'When?'], [
    ['have been waiting', 'I’m cold. I <b>have been waiting</b> for an hour.', 'before now'],
    ['was waiting', 'I <b>was waiting</b> for the bus when I met Petr.', 'at that moment'],
    ['had been waiting', 'I <b>had been waiting</b> for an hour when the bus came.', 'before that moment'],
  ])}
<h2>How to make it</h2>${czs('Jak se tvoří')}
${tbl(['', 'Form', 'Example'], [
    ['+', 'had been + -ing', 'She <b>had been working</b> all day.'],
    ['−', 'hadn’t been + -ing', 'She <b>hadn’t been sleeping</b> well.'],
    ['?', 'had + person + been + -ing', 'How long <b>had</b> you <b>been waiting</b>?'],
  ])}
<p>Good news: <b>had</b> is the same for everybody. I had, she had, they had.</p>${czs('Dobrá zpráva: had je pro všechny osoby stejné.')}
<h2>When do I use it?</h2>${czs('Kdy to použiju?')}
<p><b>1. To explain a result in the past.</b> His hands were blue. He <b>had been painting</b> the fence.</p>${czs('Vysvětluješ výsledek v minulosti: His hands were blue. He had been painting the fence (předtím natíral plot).')}
<p><b>2. To say how long, up to a past moment.</b> They <b>had been driving</b> for three hours when they ran out of petrol.</p>${czs('Říkáš, jak dlouho to do té chvíle trvalo: They had been driving for three hours when they ran out of petrol.')}
<h2>Had done or had been doing?</h2>${czs('Had done, nebo had been doing?')}
<p>I <b>had been reading</b> all evening: you think about the activity. I <b>had read</b> forty pages: you count the result. With state verbs such as know use only <b>had known</b>.</p>${czs('Had been reading: myslíš na činnost. Had read forty pages: počítáš výsledek. U stavových sloves jako know jen had known.')}`,
  steps: [
    ['1. Jsi v minulosti?', ['The grass was wet. Ano, vyprávíš o minulosti.']],
    ['2. Dělo se to ještě předtím?', ['Předtím pršelo = It had been raining.']],
    ['3. Čeština má jeden minulý čas', ['„Čekal jsem hodinu, když přijel“: čekání skončilo příjezdem, proto had been waiting.']],
    ['4. Stavová slovesa', ['Znali jsme se roky = We had known each other for years. Bez -ing.']],
  ],
  faq: [
    ['Do I need this tense in everyday English?', 'You need to understand it. When you speak, you can often tell the story in order: It rained all night and in the morning the grass was wet.', 'Potřebuju tenhle čas v běžné angličtině?', 'Potřebuješ mu rozumět. Když mluvíš, často stačí vyprávět popořadě: It rained all night and in the morning the grass was wet.'],
    ['What is the difference between it was raining and it had been raining?', 'It was raining when I went out: rain at that moment, take an umbrella. It had been raining: the rain was over, but the street was wet.', 'Jaký je rozdíl mezi it was raining a it had been raining?', 'It was raining when I went out: v tu chvíli pršelo, vezmi si deštník. It had been raining: déšť skončil, ale ulice byla mokrá.'],
    ['Is I’d been the same as I had been?', 'Yes. I’d is short for I had here. Before a verb without an ending, I’d can also be I would.', 'Je I’d been totéž co I had been?', 'Ano, I’d je tady zkrácené I had. Před slovesem bez koncovky může být I’d i I would.'],
  ],
  mistakes: ['I was tired because I have been running → I was tired because I had been running', 'She had been work → She had been working', 'How long you had been waiting? → How long had you been waiting?', 'I had been knowing him → I had known him', 'I was waiting for an hour when he came → I had been waiting for an hour when he came'],
  links: ['Past perfect', 'Present perfect continuous', 'Past continuous', 'Past simple'],
  glyph: (Y) => `<path d="M31 18H7M11 14l-4 4 4 4"/><path d="M12 11h9" stroke="${Y}"/><circle cx="24" cy="18" r="3.2" fill="${Y}" stroke="none"/>`,
  worksheet: { gapHead: 'Write the verb with had been + -ing.', rule: 'had been + -ing: it was going on before another moment in the past. Same for everybody: I had, she had. No -ing with know, have (= own), like.',
    gaps: [['Her hands were dirty. She ___ in the garden. (work)', 'B1'], ['We ___ for an hour when the bus came. (wait)', 'B1'], ['He was out of breath because he ___. (run)', 'B1'], ['The roads were white. It ___ all night. (snow)', 'B1'], ['I ___ well, so I went to the doctor. (not sleep)', 'B2'], ['How long ___ before you found a job? (you look)', 'B2']],
    choices: [['I’m tired. I ___ all day.', ['have been working', 'had been working', 'had worked'], 'B2'], ['We ___ each other for years before we got married.', ['had known', 'had been knowing', 'have known'], 'B2'], ['When you rang, I ___ a shower.', ['was having', 'had been having', 'have had'], 'B2'], ['They ___ been driving for long.', ['hadn’t', 'didn’t', 'weren’t'], 'B2'], ['She had been ___ all morning.', ['cooking', 'cook', 'cooked'], 'B1']] },
};
