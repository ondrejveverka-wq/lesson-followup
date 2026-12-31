module.exports = {
  name: 'Requests, offers and invitations', cz: 'Prosby, nabídky a pozvání', grammar: true, section: 'Grammar',
  ids: ['rq-choose-circle', 'rq-answer-quiz', 'rq-restaurant-dialogue', 'rq-polite-write'],
  also: ['polite-quiz', 'polite-could-gap', 'polite-replies-quiz'],
  intro: 'Could you …? asks the other person to do something. Can I …? asks if you may do something. Would you like …? offers or invites.',
  czIntro: 'Could you …? prosí druhého, aby něco udělal. Can I …? se ptá, jestli něco smíš ty. Would you like …? nabízí nebo zve.',
  chart: ({ czs, tbl, plainTbl }) => `<h2>Chart: what do you want to do?</h2>${czs('Tabulka: co chceš říct?')}
${tbl(['You want to', 'Say', 'Example'], [
    ['ask somebody to do something<br><span lang="cs">poprosit</span>', '<b>Can you / Could you</b> + verb', '<b>Could you</b> speak slowly, please?'],
    ['get something<br><span lang="cs">něco dostat</span>', '<b>Can I have / Could I have</b>', '<b>Can I have</b> the bill, please?'],
    ['ask if it is OK<br><span lang="cs">zeptat se, jestli smíš</span>', '<b>Can I / Could I / May I</b>', '<b>Can I</b> park here?'],
    ['offer to do something<br><span lang="cs">nabídnout pomoc</span>', '<b>Can I / Shall I</b>', '<b>Shall I</b> open the window?'],
    ['offer a thing<br><span lang="cs">nabídnout věc</span>', '<b>Would you like</b> + thing', '<b>Would you like</b> some water?'],
    ['invite<br><span lang="cs">pozvat</span>', '<b>Would you like to</b> + verb', '<b>Would you like to</b> join us?'],
  ])}
<h2>Who does it, you or I?</h2>${czs('Kdo to udělá, ty, nebo já?')}
<p><b>Could you</b> open the window? You do it. <b>Could I</b> open the window? I do it. Only one word is different, but it changes who gets up.</p>${czs('Could you open the window? Otevřeš ho ty. Could I open the window? Otevřu ho já. Liší se jediné slovo, ale rozhoduje, kdo vstane.')}
<h2>Would you like or do you like?</h2>${czs('Would you like, nebo do you like?')}
<p><b>Do you like</b> coffee? <span lang="cs">Máš rád kávu?</span> It asks what you enjoy in general. <b>Would you like</b> a coffee? <span lang="cs">Dáš si kávu?</span> It is an offer, now.</p>
<p>For yourself say <b>I’d like</b>: I’d like two tickets, please. It is softer than I want.</p>${czs('Za sebe řekni I’d like: I’d like two tickets, please. Zní to jemněji než I want.')}
<h2>More ways to ask</h2>${czs('Další způsoby, jak se zeptat')}
${plainTbl(['Phrase', 'Example', 'The answer that means yes'], [
    ['Is it OK if I …?', '<b>Is it OK if I</b> leave early?', 'Yes, of course.'],
    ['Do you mind if I …?', '<b>Do you mind if I</b> sit here?', '<b>No</b>, go ahead.'],
    ['Do you think you could …?', '<b>Do you think you could</b> drive me home?', 'Sure.'],
  ])}
<p>Be careful with <b>do you mind</b>. The question is “Is it a problem for you?”, so the friendly answer is <b>no</b>.</p>${czs('Pozor na do you mind. Ptáš se „vadí ti to?“, a proto je vstřícná odpověď no (nevadí).')}
<h2>How to answer</h2>${czs('Jak odpovědět')}
${tbl(['', 'Yes', 'No'], [
    ['a request', 'Sure. Of course. No problem.', 'I’m sorry, I can’t. I’m busy.'],
    ['an offer', 'Yes, please. That would be nice.', 'No, thank you. I’m fine, thanks.'],
    ['an invitation', 'I’d love to. That sounds great.', 'I’d love to, but I’m working.'],
  ])}`,
  steps: [
    ['1. Chci, abys něco udělal', ['Can you …? mezi kamarády, Could you …? zdvořileji. Potom sloveso bez to: Could you help me?']],
    ['2. Chci něco já', ['Can I have …? v obchodě a restauraci. Can I …? Could I …? když se ptám, jestli smím. May I …? je formálnější.']],
    ['3. Nabízím nebo zvu', ['Would you like a drink? Would you like to come? Před slovesem je to, před věcí ne.']],
    ['4. Odpověz celou frází', ['Na nabídku Yes, please nebo No, thank you. Samotné no zní tvrdě.']],
  ],
  faq: [
    ['Is can I impolite?', 'No. With please it is fine in a shop or a café. Could I is a little more careful, may I is more formal.', 'Je can I nezdvořilé?', 'Ne. S please je v obchodě i kavárně v pořádku. Could I je o něco opatrnější, may I formálnější.'],
    ['When do I use shall I?', 'When you offer to do something for somebody: Shall I call a taxi? Shall we means “let’s”: Shall we go?', 'Kdy použiju shall I?', 'Když nabízíš, že něco uděláš: Shall I call a taxi? (Mám zavolat taxi?) Shall we navrhuje společnou věc: Shall we go? (Půjdeme?)'],
    ['Could you is the past, isn’t it?', 'Not here. In a request could is about now, it only sounds softer.', 'Could je přece minulý čas, ne?', 'Tady ne. V prosbě mluví could o přítomnosti, jen zní jemněji.'],
    ['Why some and not any in Would you like some tea?', 'In offers we use some, because we expect the answer yes.', 'Proč je ve větě Would you like some tea? some, a ne any?', 'V nabídkách se používá some, protože čekáme odpověď ano.'],
  ],
  mistakes: ['Do you like a coffee? → Would you like a coffee?', 'Can you to help me? → Can you help me?', 'Would you like go with us? → Would you like to go with us?', 'I want a beer → I’d like a beer, please', 'I would like a tea? → Would you like some tea?', 'Do you mind if I sit here? Yes, sit down. → No, please sit down.'],
  links: ['Polite questions', 'Modal verbs', 'Questions', 'Much, many, some, any'],
  glyph: (Y) => `<path d="M8 15h14v8a5 5 0 0 1-5 5h-4a5 5 0 0 1-5-5z"/><path d="M22 17h3a3 3 0 0 1 0 6h-3"/><path d="M12 11c-1-2 1-2.500 0-4M18 11c-1-2 1-2.500 0-4" stroke="${Y}"/>`,
  worksheet: { gapHead: 'Write one word.', rule: 'Could you …? = please do it. Can I …? = is it OK if I do it? Would you like …? = an offer. Would you like to …? = an invitation. Do you mind …? The friendly answer is No.',
    gaps: [['___ you help me with this bag, please?', 'A2'], ['Can I ___ a glass of water, please?', 'A2'], ['Would you ___ some more soup?', 'A2'], ['Would you like ___ come with us?', 'A2'], ['___ I carry that for you?', 'B1'], ['Do you ___ if I open the window?', 'B1'], ['Is it OK ___ I leave early?', 'B1']],
    choices: [['___ a cup of tea?', ['Would you like', 'Do you like', 'Are you like'], 'A2'], ['Could you ___ the door?', ['close', 'to close', 'closing'], 'A2'], ['Would you like some cake? — ___.', ['Yes, please', 'Yes, I like', 'Yes, I would it'], 'A2'], ['___ a single ticket to Brno, please.', ['I’d like', 'I like', 'I’m like'], 'A2'], ['Do you mind if I sit here? — ___, go ahead.', ['No', 'Yes', 'Please'], 'B1']] },
};
