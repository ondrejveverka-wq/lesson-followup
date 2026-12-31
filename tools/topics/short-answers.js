module.exports = {
  name: 'Short answers, so do I', cz: 'Krátké odpovědi, „já taky“', grammar: true, section: 'Grammar',
  ids: ['so-neither-quiz', 'so-neither-wheel', 'sa-short-gap', 'sa-think-so-quiz', 'sa-really-circle', 'sa-lunch-dialogue'],
  also: ['ellipsis-c1-quiz'],
  intro: 'Do not repeat the whole sentence. Repeat only the helping verb: Yes, I do. No, she can’t. So do I. Neither do I.',
  czIntro: 'Neopakuj celou větu, stačí pomocné sloveso: Yes, I do. No, she can’t. „Já taky“ je So do I, „já taky ne“ je Neither do I.',
  chart: ({ czs, tbl, plainTbl }) => `<h2>Chart: take the verb from the question</h2>${czs('Tabulka: vezmi sloveso z otázky')}
${plainTbl(['Question', 'Yes', 'No'], [
    ['<b>Do</b> you like fish?', 'Yes, I <b>do</b>.', 'No, I <b>don’t</b>.'],
    ['<b>Is</b> she at home?', 'Yes, she <b>is</b>.', 'No, she <b>isn’t</b>.'],
    ['<b>Can</b> he swim?', 'Yes, he <b>can</b>.', 'No, he <b>can’t</b>.'],
    ['<b>Did</b> they win?', 'Yes, they <b>did</b>.', 'No, they <b>didn’t</b>.'],
    ['<b>Have</b> you eaten?', 'Yes, I <b>have</b>.', 'No, I <b>haven’t</b>.'],
  ])}
<p>In a short yes, use the full form: Yes, I <b>am</b>, not “Yes, I’m”.</p>${czs('V krátkém „ano“ použij celý tvar: Yes, I am, ne „Yes, I’m“.')}
<h2>Me too: so do I, neither do I</h2>${czs('Já taky: so do I, neither do I')}
${plainTbl(['Somebody says', 'You agree', 'Česky'], [
    ['I <b>love</b> coffee.', '<b>So do</b> I.', 'Já taky.'],
    ['I’<b>m</b> cold.', '<b>So am</b> I.', 'Mně taky.'],
    ['I <b>went</b> home early.', '<b>So did</b> I.', 'Já taky.'],
    ['I <b>don’t</b> smoke.', '<b>Neither do</b> I.', 'Já taky ne.'],
    ['I <b>can’t</b> sleep.', '<b>Neither can</b> I.', 'Já taky ne.'],
  ])}
<p>The verb comes before the person: so <b>do I</b>, not “so I do”. You can also say <b>Nor do I</b> or <b>I don’t either</b>. With friends, <b>Me too</b> is enough.</p>${czs('Sloveso stojí před osobou: so do I, ne „so I do“. Můžeš říct i Nor do I nebo I don’t either. Mezi kamarády stačí Me too.')}
<p>And when it is different for you: “I love coffee.” “<b>I don’t.</b>” “I can’t swim.” “<b>I can.</b>”</p>${czs('A když to máš jinak: „I love coffee.“ „I don’t.“ (Já ne.) „I can’t swim.“ „I can.“ (Já ano.)')}
<h2>I think so, I hope not</h2>${czs('Myslím, že ano. Doufám, že ne.')}
${plainTbl(['Yes', 'No', 'Česky'], [
    ['I think <b>so</b>.', 'I <b>don’t</b> think <b>so</b>.', 'Myslím, že ano / ne.'],
    ['I hope <b>so</b>.', 'I hope <b>not</b>.', 'Doufám, že ano / ne.'],
    ['I’m afraid <b>so</b>.', 'I’m afraid <b>not</b>.', 'Bohužel ano / ne.'],
    ['I guess <b>so</b>.', 'I guess <b>not</b>.', 'Asi ano / ne.'],
  ])}
<h2>Oh, did you? Show that you listen</h2>${czs('Oh, did you? Ukaž, že posloucháš')}
<p>“I bought a boat.” “<b>Did you?</b>” It is a small question that means “Really? Tell me more.” Use the same helping verb as the sentence.</p>${czs('„I bought a boat.“ „Did you?“ (Vážně?) Krátká otázka říká: zajímá mě to, povídej dál. Pomocné sloveso musí odpovídat větě.')}`,
  steps: [
    ['1. Poslouchej první slovo otázky', ['Do you …? Yes, I do. Is she …? Yes, she is. Can they …? No, they can’t. První slovo otázky je zároveň konec odpovědi.']],
    ['2. „Já taky“', ['Věta je kladná: so + pomocné sloveso + I. I like it. So do I.', 'Když ve větě pomocné sloveso není (I like, I went), vezmi do nebo did.']],
    ['3. „Já taky ne“', ['Věta je záporná: neither + pomocné sloveso + I. I don’t know. Neither do I. Další zápor nepřidávej: „Neither don’t I“ je špatně.']],
    ['4. „Myslím, že ano“', ['I think so, I hope so. Pozor na zápor: I don’t think so, ale I hope not.']],
  ],
  faq: [
    ['Can I just say yes or no?', 'Yes, but alone it can sound cold. Yes, I do or No, sorry, I don’t is friendlier.', 'Můžu říct jen yes nebo no?', 'Můžeš, ale samotné to může znít stroze. Yes, I do nebo No, sorry, I don’t je přátelštější.'],
    ['Is Me neither correct?', 'Yes, in everyday talk. In writing and in an exam use Neither do I.', 'Je Me neither správně?', 'Ano, v běžné řeči. Písemně a u zkoušky použij Neither do I.'],
    ['What about other people, not I?', 'It works for everybody: My sister is a nurse and so is her husband. Tom can’t come and neither can Eva.', 'Funguje to i pro jiné osoby než I?', 'Funguje pro všechny: My sister is a nurse and so is her husband. Tom can’t come and neither can Eva.'],
    ['Why I don’t think so, but I hope not?', 'Think takes the negative at the front, hope and be afraid take not at the end.', 'Proč I don’t think so, ale I hope not?', 'U think stojí zápor vepředu, u hope a be afraid je not až na konci.'],
  ],
  mistakes: ['Do you like it? Yes, I like. → Yes, I do.', 'Are you ready? Yes, I’m. → Yes, I am.', 'I’m tired. So I am. → So am I.', 'I don’t know. So do I. → Neither do I.', 'Neither don’t I → Neither do I', 'I think yes → I think so', 'I don’t hope so → I hope not'],
  links: ['Question tags', 'Questions', 'The verb be', 'Ellipsis and substitution'],
  glyph: (Y) => `<path d="M6 9h15v10H12l-4 4v-4H6z"/><path d="M16 23h10l4 4v-4h0V13h-5" stroke="${Y}"/>`,
  worksheet: { gapHead: 'Write one or two words.', rule: 'Take the helping verb from the question: Do you …? Yes, I do. I agree: So do I. I agree with a negative: Neither do I. I think so, I hope not.',
    gaps: [['Can you ski? — No, I ___.', 'A2'], ['Did Eva call? — Yes, she ___.', 'A2'], ['Are they late? — No, they ___.', 'A2'], ['I love summer. — So ___ I.', 'A2'], ['I’m not tired. — Neither ___ I.', 'A2'], ['Will it rain? — I hope ___.', 'B1'], ['We’ve sold our car. — Oh, ___ you?', 'B1']],
    choices: [['Is the bank open? — ___.', ['I think so', 'I think yes', 'I think it'], 'A2'], ['I don’t eat meat. — ___.', ['Neither do I', 'So do I', 'Neither I do'], 'A2'], ['I went to bed late. — ___.', ['So did I', 'So went I', 'So I did'], 'A2'], ['Are you Czech? — Yes, ___.', ['I am', 'I’m', 'I do'], 'A2'], ['Is the train late again? — ___.', ['I’m afraid so', 'I’m afraid yes', 'I’m afraid it'], 'B1']] },
};
