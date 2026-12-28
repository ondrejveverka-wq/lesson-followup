module.exports = {
  name: 'Say, tell, speak, talk', cz: 'Říct, povědět, mluvit: say, tell, speak, talk', grammar: true, section: 'Words and phrases',
  ids: ['say-tell-gap', 'say-tell-quiz', 'mistake-09-choose', 'mistake-09-fix'],
  intro: 'All four are about using your voice, but the sentence around them is different. Say is about the words, tell needs a person, talk is a conversation, and speak is for languages and more formal situations.',
  czIntro: 'Všechna čtyři slovesa jsou o mluvení, ale liší se větou kolem. Say je o slovech, tell potřebuje osobu, talk je rozhovor a speak používáme u jazyků a ve formálnějších situacích.',
  chart: ({ czs, tbl }) => `<h2>Chart: say, tell, speak, talk</h2>${czs('Tabulka: say, tell, speak, talk')}
${tbl(['', 'What comes next', 'Example'], [
    ['say<br><small>said</small>', 'the words', 'She <b>said</b> “Good morning”. She <b>said</b> (that) she was ill.'],
    ['tell<br><small>told</small>', 'a person + the information', 'She <b>told me</b> (that) she was ill.'],
    ['talk<br><small>talked</small>', 'to / with a person, about something', 'We <b>talked about</b> the holiday.'],
    ['speak<br><small>spoke, spoken</small>', 'a language, or to a person', 'He <b>speaks</b> Italian. Can I <b>speak to</b> Mr Novák?'],
  ])}
<h2>Say or tell?</h2>${czs('Say, nebo tell?')}
<p>Look for the person right after the verb. There is one: <b>tell</b>. There is none: <b>say</b>. He <b>told us</b> the news. He <b>said</b> it was good news.</p>${czs('Podívej se, jestli hned za slovesem stojí osoba. Stojí: tell (He told us the news). Nestojí: say (He said it was good news).')}
<p>If you want a person after say, you need <b>to</b>: What did you <b>say to</b> him? After tell there is no to: What did you <b>tell</b> him?</p>${czs('Když chceš po say osobu, přidej to: What did you say to him? Po tell žádné to není: What did you tell him?')}
<p>For an instruction use <b>tell somebody to do</b> something: The nurse <b>told me to wait</b>. The negative is <b>not to</b>: She <b>told me not to worry</b>.</p>${czs('Pokyn: tell somebody to do something. The nurse told me to wait = Sestra mi řekla, ať počkám. Zápor: She told me not to worry.')}
<h2>Fixed phrases</h2>${czs('Ustálená spojení')}
${tbl(['say', 'tell'], [
    ['say hello, goodbye, sorry, thank you', 'tell the truth, tell a lie'],
    ['say yes or no', 'tell a story, a joke, a secret'],
    ['say a word, say nothing', 'tell the time (= read the clock)'],
    ['say something in English', 'tell the difference'],
  ]).replace('<tbody>', '<tbody class="plain2">')}
<style>.pschart tbody.plain2 th{font-weight:400;background:none}</style>
<p>So tell can stand without a person in these phrases: He is <b>telling lies</b>.</p>${czs('V těchto spojeních může tell stát i bez osoby: He is telling lies.')}
<h2>Speak or talk?</h2>${czs('Speak, nebo talk?')}
<p>Often both are fine: I need to <b>speak to</b> you. I need to <b>talk to</b> you. <b>Speak</b> sounds a little more formal. <b>Talk</b> is a conversation between people: They <b>talked</b> all night.</p>${czs('Často jde obojí. Speak zní o trochu formálněji. Talk je rozhovor mezi lidmi: They talked all night.')}
<p>For languages use only <b>speak</b>: Do you <b>speak</b> English? On the phone: Could I <b>speak to</b> Jana, please?</p>${czs('U jazyků jen speak: Do you speak English? Do telefonu: Could I speak to Jana, please?')}`,
  steps: [
    ['1. „Řekl mi“ = told me', ['Komu? mně, jí, nám: told me, told her, told us.', 'Bez osoby: He said it was late.']],
    ['2. „Řekni to anglicky“ = say it', ['Jde o slova, proto Say it in English. Zeptat se můžeš: How do you say this in English?']],
    ['3. „Řekla, ať…“ = told … to', ['Řekla nám, ať jdeme domů = She told us to go home. Ne „said us that we go“.']],
    ['4. „Mluvit“ = speak nebo talk', ['Jazyk: speak Czech. Povídat si: talk about work.']],
  ],
  faq: [
    ['Is “He said me” wrong?', 'Yes. Say He told me or He said to me. Told me is more common when you report information.', 'Je „He said me“ špatně?', 'Ano. Řekni He told me nebo He said to me. Když předáváš informaci, je běžnější told me.'],
    ['How do I ask for a word in English?', 'How do you say “rohlík” in English? Not “How do you tell” and not “How to say”.', 'Jak se zeptám na anglické slovo?', 'How do you say “rohlík” in English? Ne „How do you tell“ ani „How to say“.'],
    ['Can I use tell with “that”?', 'Yes, but the person comes first: I told my boss that I was leaving. In speaking you can leave out that.', 'Můžu po tell použít „that“?', 'Ano, ale nejdřív je osoba: I told my boss that I was leaving. V řeči můžeš that vynechat.'],
  ],
  mistakes: ['He said me his name → He told me his name', 'She told that she was tired → She said that she was tired', 'Can you say me the time? → Can you tell me the time?', 'Do you talk English? → Do you speak English?', 'She said us to wait → She told us to wait', 'I told to him → I told him'],
  links: ['Reported speech', 'Make or do', 'Polite questions'],
  glyph: (Y) => `<path d="M8 9h13v9h-7l-3 3v-3H8z"/><path d="M28 15v9h-2v3l-3-3h-6v-3" stroke="${Y}"/>`,
  worksheet: { gapHead: 'Write the correct form of say, tell, speak or talk.', rule: 'tell + person: She told me her name. say + words, no person: She said hello. speak a language. talk about something.',
    gaps: [['Nobody ___ me about the meeting.', 'A2'], ['My son can ___ three languages.', 'A2'], ['She ___ goodbye and closed the door.', 'A2'], ['We often ___ about football at lunch.', 'A2'], ['Can you ___ us the way to the castle?', 'A2'], ['What did the teacher ___ to you?', 'A2'], ['Don’t worry, I will never ___ your secret.', 'B1']],
    choices: [['He ___ he would be late.', ['said', 'told', 'spoke'], 'A2'], ['The doctor ___ me to stay in bed.', ['told', 'said', 'spoke'], 'B1'], ['How do you ___ this word in English?', ['say', 'tell', 'talk'], 'A2'], ['My uncle ___ the best jokes.', ['tells', 'says', 'speaks'], 'A2'], ['Hello, could I ___ to Mrs Black, please?', ['speak', 'say', 'tell'], 'A2']] },
};
