module.exports = {
  name: 'Should, ought to, had better', cz: 'Měl bys, radši bys měl', grammar: true, section: 'Grammar',
  ids: ['sh-advice-circle', 'sh-better-quiz', 'sh-have-circle', 'sh-supposed-gap', 'sh-fix-write'],
  seo: { title: 'Should, ought to, had better: rules and examples', h1: 'Should, ought to, had better and supposed to', desc: 'You should go = it’s a good idea. You’d better go = or there will be a problem. You should have gone = you didn’t. Czech help, exercises and a free worksheet.' },
  intro: 'You should go = it is a good idea. You’d better go = do it now, or there will be a problem. You should have gone = you didn’t, and that was a mistake.',
  czIntro: 'You should go = měl bys jít. You’d better go = radši jdi, nebo bude problém. You should have gone = měl jsi jít, ale nešel jsi.',
  chart: ({ czs, tbl, pic, photoGrid }) => `<h2>Chart: four ways to give advice</h2>${czs('Tabulka: čtyři způsoby, jak poradit')}
${tbl(['', 'Meaning', 'Example'], [
    ['<b>should</b>', 'it is a good idea', 'You <b>should drink</b> more water.'],
    ['<b>ought to</b>', 'the same as should', 'You <b>ought to drink</b> more water.'],
    ['<b>had better</b> (’d better)', 'do it now, or there will be a problem', 'It’s icy. You<b>’d better drive</b> slowly.'],
    ['<b>be supposed to</b>', 'it is the plan or the rule', 'We<b>’re supposed to be</b> there at six.'],
  ])}
<p>Should and had better take the verb <b>without to</b>. Only ought needs to. They never take -s: she <b>should</b>, he<b>’d better</b>.</p>${czs('Po should a had better je sloveso bez to. To má jen ought. Koncovku -s nepřidáváš: she should, he’d better.')}
${photoGrid([
  ['weather', 'A red umbrella in the rain', 'You <b>should take</b> an umbrella.', 'Měl by sis vzít deštník.'],
  ['fuel', 'A petrol station at night', 'We<b>’d better stop</b> for petrol.', 'Radši zastavíme na benzin.'],
  ['injury', 'A nurse puts a bandage on a leg', 'She <b>should have been</b> more careful.', 'Měla být opatrnější.'],
  ['museum', 'A person looks at paintings', 'You<b>’re not supposed to</b> touch them.', 'Nemá se na ně sahat.'],
])}
<h2>Not and questions</h2>${czs('Zápor a otázka')}
${tbl(['', 'Example'], [
    ['Not', 'You <b>shouldn’t</b> work so late. You<b>’d better not</b> tell him.'],
    ['Question', '<b>Should I</b> call her? <b>Do you think I should</b> call her?'],
    ['With I think', 'I think you <b>should</b> go. I <b>don’t think you should</b> go.'],
  ])}
<h2>Should or had better?</h2>${czs('Should, nebo had better?')}
<p>Use <b>had better</b> only for one real situation, now or soon, when something bad will happen if you don’t do it: You’d better leave now, or you’ll miss the train. For a tip, an opinion or advice in general use <b>should</b>: It’s a great book. You should read it.</p>${czs('Had better je jen pro jednu konkrétní situaci, teď nebo brzy, když jinak nastane problém: You’d better leave now, or you’ll miss the train. Pro tip, názor nebo obecnou radu je should: You should read it.')}
<p>There is <b>had</b> in it, but the meaning is now or the future, never the past.</p>${czs('Je v tom had, ale význam je teď nebo v budoucnosti, nikdy minulost.')}
<h2>Should have: it is too late</h2>${czs('Měl jsem: už je pozdě')}
<p>I <b>should have studied</b> more = I didn’t, and that was a mistake. I <b>shouldn’t have said</b> that = I said it, and that was a mistake.</p>${czs('I should have studied = měl jsem se učit, ale neučil jsem se. I shouldn’t have said that = neměl jsem to říkat, ale řekl jsem to.')}
<h2>Should = I expect it</h2>${czs('Should = čekám to')}
<p>She<b> should be</b> here by now = I expect her, but she isn’t here. The test <b>shouldn’t be</b> hard = I don’t think it will be hard.</p>${czs('She should be here by now = už tu měla být. The test shouldn’t be hard = ten test by neměl být těžký.')}
<h2>Supposed to: the plan, the rule and what people say</h2>${czs('Supposed to: plán, pravidlo a co se říká')}
${tbl(['', 'Example'], [
    ['the plan (but real life is different)', 'He <b>was supposed to</b> call me, but he didn’t.'],
    ['the rule', 'You<b>’re not supposed to</b> park here.'],
    ['people say', 'This film <b>is supposed to be</b> good.'],
  ])}
<h2>Suggest, recommend and it’s time</h2>${czs('Suggest, recommend a it’s time')}
<p>After suggest and recommend say <b>I suggest (that) you take</b> a taxi, or <b>I suggest you should take</b> a taxi. Never “I suggest you to take”.</p>${czs('Po suggest a recommend řekni I suggest you take a taxi nebo I suggest you should take a taxi. Nikdy „I suggest you to take“.')}
<p><b>It’s time to go</b> = now is the time. <b>It’s time you went</b> = you should already be on your way. The past form means now.</p>${czs('It’s time to go = je čas jít. It’s time you went = už jsi měl dávno jít. Minulý tvar tu znamená teď.')}`,
  steps: [
    ['1. Rada = should', ['Měl bys odpočívat = You should rest. Neměl bys kouřit = You shouldn’t smoke.']],
    ['2. Hrozí problém = had better', ['Radši si vezmi deštník = You’d better take an umbrella. Radši to neříkej = You’d better not say it.']],
    ['3. Už je pozdě = should have + třetí tvar', ['Měl jsem ti zavolat = I should have called you.']],
    ['4. Plán nebo pravidlo = be supposed to', ['Mám tam být v pět = I’m supposed to be there at five. Tady se nemá jíst = You’re not supposed to eat here.']],
  ],
  faq: [
    ['Is should as strong as must?', 'No. You should apologise = it would be good. You must apologise = there is no choice.', 'Je should stejně silné jako must?', 'Ne. You should apologise = bylo by dobré se omluvit. You must apologise = musíš, jinak to nejde.'],
    ['What is ’d in you’d better?', 'It is had: you had better. It is never would. You often hear only “you better”, but write you’d better.', 'Co je to ’d v you’d better?', 'Je to had: you had better. Nikdy would. V řeči často slyšíš jen „you better“, ale piš you’d better.'],
    ['Should or ought to?', 'They mean the same. Cambridge says that ought to is more formal and less common, so should is always a safe choice.', 'Should, nebo ought to?', 'Znamenají totéž. Podle Cambridge je ought to formálnější a méně časté, takže should je vždycky dobrá volba.'],
  ],
  mistakes: ['You should to go → You should go', 'You’d better to go → You’d better go', 'You’d not better go → You’d better not go', 'I should told him → I should have told him', 'I suggest you to wait → I suggest you wait', 'It’s time we go → It’s time we went'],
  links: ['Modal verbs', 'Must be, might be, can\'t be', 'Would rather and prefer', 'Subjunctive and reporting verbs'],
  glyph: (Y) => `<path d="M8 9h20v13H17l-5 5v-5H8z"/><path d="M13 15.500l3.500 3 6-5.500" stroke="${Y}"/>`,
  worksheet: { gapHead: 'Write one word: should, shouldn’t, better, supposed or have.', rule: 'should = good idea. ’d better = or there will be a problem. should have + third form = too late. be supposed to = the plan or the rule.',
    gaps: [['You look ill. You ___ see a doctor.', 'A2'], ['It’s late. We’d ___ go home.', 'B1'], ['You ___ eat so many sweets. It’s bad for you.', 'A2'], ['I’m ___ to be at work at eight.', 'B1'], ['I should ___ called you yesterday. I’m sorry.', 'B1'], ['You’re not ___ to use your phone here.', 'B1']],
    choices: [['You’d better ___ late.', ['not be', 'don’t be', 'not to be'], 'B1'], ['It’s a great film. You ___ see it.', ['should', 'had better', 'ought'], 'B1'], ['I shouldn’t ___ so much. I feel sick.', ['have eaten', 'ate', 'eaten'], 'B1'], ['It’s time we ___ home.', ['went', 'go', 'going'], 'B1'], ['___ I open the window?', ['Should', 'Do I should', 'Ought'], 'A2']] },
};
