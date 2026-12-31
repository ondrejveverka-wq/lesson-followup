module.exports = {
  name: 'Future continuous and future perfect', cz: 'Will be doing, will have done', grammar: true, section: 'Grammar',
  match: /^future continuous and future perfect/i,
  ids: ['fc-time-circle', 'fc-which-quiz', 'fc-form-gap', 'fc-fix-write'], also: ['future-continuous-quiz', 'future-perfect-gap'],
  intro: 'Will be doing = you are in the middle of it at that time: At eight I’ll be watching the match. Will have done = it is finished before that time: By ten the match will have finished.',
  czIntro: 'Will be doing = v tu chvíli to bude probíhat: At eight I’ll be watching the match. Will have done = do té doby to bude hotové: By ten the match will have finished.',
  chart: ({ czs, tbl }) => `<h2>Chart: in the middle or finished?</h2>${czs('Tabulka: uprostřed děje, nebo hotovo?')}
${tbl(['', 'Form', 'Example'], [
    ['In the middle', 'will be + -ing', 'At noon we <b>will be walking</b> in the mountains.'],
    ['Finished before', 'will have + past participle', 'By noon we <b>will have walked</b> ten kilometres.'],
  ])}
<p>Imagine a match from eight to ten. At nine: they <b>will be playing</b>. At eleven: they <b>will have finished</b>.</p>${czs('Představ si zápas od osmi do deseti. V devět: they will be playing (budou hrát). V jedenáct: they will have finished (budou mít dohráno).')}
<h2>Questions and negatives</h2>${czs('Otázka a zápor')}
${tbl(['', 'Continuous', 'Perfect'], [
    ['+', 'I <b>will be working</b>.', 'I <b>will have finished</b>.'],
    ['−', 'I <b>won’t be working</b>.', 'I <b>won’t have finished</b>.'],
    ['?', '<b>Will</b> you <b>be working</b>?', '<b>Will</b> you <b>have finished</b>?'],
  ])}
<h2>Words that help you choose</h2>${czs('Slova, která ti pomůžou')}
${tbl(['', 'Words', 'Example'], [
    ['will be doing', 'at eight, this time tomorrow, then', '<b>This time tomorrow</b> I’ll be lying on the beach.'],
    ['will have done', 'by Friday, by then, by the time', '<b>By Friday</b> I’ll have read it.'],
  ])}
<p>After <b>by the time</b> use the present, not will: By the time we <b>get</b> there, the shop will have closed.</p>${czs('Po by the time je přítomný čas, ne will: By the time we get there, the shop will have closed (než tam dorazíme, bude zavřeno).')}
<h2>One more use: plans</h2>${czs('Ještě jedno použití: plány')}
<p>Will be doing can also be a plain future plan, close to going to: The band <b>will be playing</b> two new songs tonight. You often hear it in the news and on stage.</p>${czs('Will be doing může být i obyčejný plán, podobně jako going to: The band will be playing two new songs tonight.')}`,
  steps: [
    ['1. Najdi čas ve větě', ['V osm, zítra touhle dobou = bod. Do pátku, do té doby = hranice.']],
    ['2. Bod: will be + -ing', ['V osm budu večeřet = At eight I’ll be having dinner.']],
    ['3. Hranice: will have + příčestí', ['Do osmi budu po večeři = By eight I’ll have had dinner.']],
    ['4. Čeština to neukáže', ['„Budu pracovat“ může být will work i will be working. Rozhoduje, jestli myslíš průběh v určité chvíli.']],
  ],
  faq: [
    ['Can I just use will?', 'Often yes: I’ll finish it by Friday is fine. The future perfect shows more clearly that it is done before that time.', 'Můžu použít jenom will?', 'Často ano: I’ll finish it by Friday je v pořádku. Předbudoucí čas jasněji ukazuje, že to bude do té doby hotové.'],
    ['What is the difference between We’ll be eating at seven and We’ll eat at seven?', 'We’ll be eating: at seven we are in the middle of dinner. We’ll eat: dinner starts at seven.', 'Jaký je rozdíl mezi We’ll be eating at seven a We’ll eat at seven?', 'We’ll be eating: v sedm budeme uprostřed večeře. We’ll eat: v sedm večeře začne.'],
    ['Can I say I will be knowing?', 'No. State verbs such as know, like or want do not normally take -ing: I will know tomorrow.', 'Jde říct I will be knowing?', 'Ne. Stavová slovesa jako know, like nebo want běžně nemají -ing: I will know tomorrow.'],
  ],
  mistakes: ['She will has left → She will have left', 'I will be work at ten → I will be working at ten', 'Until Friday I’ll have finished → By Friday I’ll have finished', 'By the time we will come → By the time we come', 'I’ll have finish → I’ll have finished'],
  links: ['Future forms', 'Present perfect', 'Past continuous', 'During, for, while, by, until'],
  glyph: (Y) => `<path d="M5 18h26M27 14l4 4-4 4"/><circle cx="13" cy="18" r="3.5" fill="${Y}" stroke="none"/><path d="M22 11v14" stroke="${Y}"/>`,
  worksheet: { gapHead: 'Write the verb with will be + -ing or will have + past participle.', rule: 'In the middle at that time: will be + -ing. Finished before that time: will have + past participle. By the time + present.',
    gaps: [['This time tomorrow I ___ to London. (fly)', 'B1'], ['By nine the children ___ asleep. (fall)', 'B2'], ['At six we ___ dinner, so don’t call. (have)', 'B1'], ['She ___ the book by Sunday. (finish)', 'B1'], ['By the time you wake up, I ___. (leave)', 'B2'], ['At midnight they ___. (still dance)', 'B2']],
    choices: [['By the time we ___, the film will have started.', ['arrive', 'will arrive', 'arrived'], 'B2'], ['At ten tomorrow I ___ my exam.', ['will be taking', 'will have taken', 'have taken'], 'B1'], ['___ Friday I’ll have finished.', ['By', 'Until', 'For'], 'B1'], ['She ___ left by then.', ['will have', 'will has', 'will be'], 'B2'], ['In June we’ll ___ here for five years.', ['have lived', 'be lived', 'having lived'], 'B2']] },
};
