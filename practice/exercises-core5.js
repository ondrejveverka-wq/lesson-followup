/* be or do? (A1–A2) and Business English (B1–C1). All sentences written for this site. Added 5 Dec 2026.
   tags: extra words for search and the chips on each card. 'business' puts an exercise under 💼 Business. */
(function () {
const G = 'grammar', V = 'vocab';
const BEDO = ['be', 'do / does', 'be vs do', 'negatives', 'questions', 'Czech mistakes'];
const BIZ = ['business'];
const ADD = {
  /* ---------- be or do? ---------- */
  'be-do-quiz-a1': {
    type: 'quiz', level: 'A1', pack: 'be or do? I’m not / I don’t', area: G, tags: BEDO,
    title: "I'm not at work or I don't work there?",
    description: 'be (am / is / are) + a place, an adjective, a job. do / does + a verb (work, like, live).',
    items: [
      { q: "I ___ at work today. I'm at home.", options: ['am not', "don't", "doesn't"], answer: 0, explain: 'at work = a place → be: I’m not at work.' },
      { q: "I ___ work there any more.", options: ["don't", 'am not', "isn't"], answer: 0, explain: 'work = a verb → don’t.' },
      { q: '___ you tired?', options: ['Are', 'Do', 'Does'], answer: 0, explain: 'tired = an adjective → be.' },
      { q: '___ they live in Prague?', options: ['Do', 'Are', 'Is'], answer: 0, explain: 'live = a verb → do.' },
      { q: 'She ___ from Brno.', options: ['is', 'does', 'do'], answer: 0 },
      { q: 'She ___ live in Brno.', options: ["doesn't", "isn't", "don't"], answer: 0 },
      { q: 'Where ___ he work?', options: ['does', 'is', 'do'], answer: 0 },
      { q: 'Where ___ he now?', options: ['is', 'does', 'do'], answer: 0 },
      { q: 'They ___ hungry.', options: ["aren't", "don't", "doesn't"], answer: 0 },
      { q: 'We ___ have a car.', options: ["don't", "aren't", "doesn't"], answer: 0 },
      { q: '___ it expensive?', options: ['Is', 'Does', 'Do'], answer: 0 },
      { q: '___ it cost a lot?', options: ['Does', 'Is', 'Do'], answer: 0 },
    ],
  },
  'be-do-gap-a1': {
    type: 'gap', level: 'A1', pack: 'be or do? I’m not / I don’t', area: G, tags: BEDO,
    title: "be or do? Write the missing word",
    description: "I'm not a teacher. · He doesn't like football. · Is she married? · Does she speak English?",
    instructions: "Write am / is / are / do / does, or a negative: 'm not, isn't, aren't, don't, doesn't.",
    items: [
      { text: "I ___ a teacher. I'm a student.", answer: ["'m not", 'am not'] },
      { text: "He ___ like football. He hates it.", answer: ["doesn't", 'does not'] },
      { text: '___ your sister married?', answer: 'Is' },
      { text: '___ your sister speak English?', answer: 'Does' },
      { text: "We ___ at home. We're on holiday.", answer: ["aren't", 'are not', "'re not"] },
      { text: "They ___ eat meat. They're vegetarian.", answer: ["don't", 'do not'] },
      { text: 'What ___ you doing? (now)', answer: 'are', explain: 'doing now = present continuous → be + -ing.' },
      { text: 'What ___ you do? (your job)', answer: 'do' },
      { text: 'The water ___ very cold. Don\'t swim!', answer: 'is' },
      { text: "My phone ___ work. It's broken.", answer: ["doesn't", 'does not'] },
    ],
  },
  'be-do-sort-a1': {
    type: 'sort', level: 'A1', pack: 'be or do? I’m not / I don’t', area: G, tags: BEDO,
    title: "I'm not … or I don't …?",
    description: 'Which words go with I’m not, which with I don’t?',
    instructions: 'Put each word under I’m not or I don’t.',
    categories: [
      { name: "I'm not …", items: ['tired', 'at home', 'hungry', 'from Spain', '25 years old', 'a doctor', 'late'] },
      { name: "I don't …", items: ['work here', 'like pizza', 'live here', 'play tennis', 'speak German', 'have a dog', 'get up early'] },
    ],
  },
  'be-do-past-quiz-a2': {
    type: 'quiz', level: 'A2', pack: 'be or do? I’m not / I don’t', area: G, tags: BEDO.concat(['past simple', 'was / were']),
    title: "I wasn't or I didn't?",
    description: 'In the past: was / were + a place or an adjective. did / didn’t + a verb.',
    items: [
      { q: 'I ___ at home yesterday.', options: ["wasn't", "didn't"], answer: 0 },
      { q: 'I ___ go out yesterday.', options: ["didn't", "wasn't"], answer: 0 },
      { q: '___ the children happy at the zoo?', options: ['Were', 'Did'], answer: 0 },
      { q: '___ you see the film?', options: ['Did', 'Were'], answer: 0 },
      { q: 'She ___ born in 1990.', options: ['was', 'did'], answer: 0, explain: 'be born → I was born, she was born.' },
      { q: 'What ___ you buy at the market?', options: ['did', 'were'], answer: 0 },
      { q: 'Where ___ you at ten o\'clock?', options: ['were', 'did'], answer: 0 },
      { q: 'It ___ rain at all last week.', options: ["didn't", "wasn't"], answer: 0 },
      { q: 'It ___ very sunny last week.', options: ["wasn't", "didn't"], answer: 0 },
    ],
  },

  /* ---------- Business English ---------- */
  'biz-email-match-b1': {
    type: 'match', level: 'B1', pack: 'Business English: e-mails', area: V, tags: BIZ.concat(['e-mail', 'formal']),
    title: 'E-mail phrases: what are they for?',
    description: 'I am writing to… · Please find attached… · I look forward to hearing from you.',
    pairs: [
      ['I am writing to…', 'say why you are writing'],
      ['Please find attached…', 'there is a file with the e-mail'],
      ['Could you let me know…?', 'ask for information'],
      ['I apologise for the delay.', 'say sorry for writing late'],
      ['Further to our call, …', 'talk about an earlier conversation'],
      ['Please do not hesitate to contact me.', 'offer more help'],
      ['I look forward to hearing from you.', 'a polite ending: please reply'],
      ['Kind regards', 'the last words before your name'],
    ],
  },
  'biz-email-gap-b2': {
    type: 'gap', level: 'B2', pack: 'Business English: e-mails', area: V, tags: BIZ.concat(['e-mail', 'formal', 'prepositions']),
    title: 'Write a professional e-mail',
    description: 'Please find attached… · with regard to… · I would be grateful if…',
    instructions: 'Write one word.',
    items: [
      { text: 'Please find ___ the invoice for March.', answer: 'attached' },
      { text: 'I am writing ___ regard to your order.', answer: 'with' },
      { text: '___ to our meeting yesterday, here are the next steps.', answer: 'Further' },
      { text: 'I look forward to ___ from you.', answer: 'hearing' },
      { text: 'Thank you ___ your quick reply.', answer: 'for' },
      { text: 'I would be grateful ___ you could send me the contract.', answer: 'if' },
      { text: 'As ___ in my last e-mail, the price includes delivery.', answer: 'mentioned' },
      { text: 'Could we ___ the meeting to Friday?', answer: ['move', 'postpone', 'reschedule'] },
      { text: 'Please let me know if you have any ___.', answer: ['questions', 'queries'] },
    ],
  },
  'biz-meetings-quiz-b1': {
    type: 'quiz', level: 'B1', pack: 'Business English: meetings and phone calls', area: V, tags: BIZ.concat(['meetings', 'speaking']),
    title: 'Meeting language: Shall we get started?',
    description: 'Start, interrupt, disagree politely and finish a meeting.',
    items: [
      { q: 'OK, everyone is here. Shall we get ___?', options: ['started', 'starting', 'start'], answer: 0 },
      { q: 'Sorry, can I come ___ here?', options: ['in', 'on', 'up'], answer: 0, explain: 'come in = interrupt politely.' },
      { q: "Let's move ___ to the next point.", options: ['on', 'up', 'over'], answer: 0 },
      { q: "I'm afraid I don't ___ with you on that.", options: ['agree', 'accept', 'think'], answer: 0 },
      { q: 'To ___ up, we agreed on three things.', options: ['sum', 'close', 'finish'], answer: 0 },
      { q: "Who's taking the ___ today?", options: ['minutes', 'protocol', 'records'], answer: 0, explain: 'minutes = the written notes of a meeting. Protocol is a false friend.' },
      { q: 'Is there any other ___?', options: ['business', 'thing', 'point'], answer: 0, explain: 'Any other business (AOB) = the last point on the agenda.' },
      { q: "Sorry, I didn't catch that. Could you ___ it, please?", options: ['repeat', 'again', 'say again'], answer: 0 },
      { q: "Let's ___ a short break and continue at eleven.", options: ['take', 'make', 'do'], answer: 0 },
    ],
  },
  'biz-phone-order-b1': {
    type: 'order', level: 'B1', pack: 'Business English: meetings and phone calls', area: V, tags: BIZ.concat(['phone calls', 'speaking']),
    title: 'On the phone at work: build it',
    description: 'Put the words in order.',
    items: [
      { text: 'Could I speak to Mr Novák, please?', hint: 'Mohl bych mluvit s panem Novákem?' },
      { text: "I'm afraid he's in a meeting.", hint: 'Bohužel je na schůzce.' },
      { text: 'Can I take a message?', hint: 'Mohu mu něco vyřídit?' },
      { text: 'Could you ask him to call me back?', hint: 'Mohl byste ho požádat, aby mi zavolal zpátky?' },
      { text: "Who's calling, please?", hint: 'Kdo volá, prosím?' },
      { text: "I'll put you through.", hint: 'Přepojím vás.' },
    ],
  },
  'biz-words-sort-b2': {
    type: 'sort', level: 'B2', pack: 'Business English: words and collocations', area: V, tags: BIZ,
    title: 'Money, people or meetings?',
    description: 'profit, invoice, client, supplier, agenda, minutes…',
    instructions: 'Put each word in the right group.',
    categories: [
      { name: 'Money', items: ['profit', 'invoice', 'budget', 'revenue', 'loss'] },
      { name: 'People', items: ['colleague', 'client', 'supplier', 'shareholder', 'line manager'] },
      { name: 'Meetings', items: ['agenda', 'minutes', 'the chair', 'action points', 'any other business'] },
    ],
  },
  'biz-false-friends-b2': {
    type: 'quiz', level: 'B2', pack: 'Business English: words and collocations', area: V, tags: BIZ.concat(['false friends', 'Czech mistakes']),
    title: 'Czech false friends at work: actual, control, provision',
    description: 'aktuální is not actual, kontrolovat is not control, provize is not provision.',
    items: [
      { q: 'What is the ___ situation on the market?', options: ['current', 'actual', 'eventual'], answer: 0, explain: 'aktuální = current. actual = skutečný.' },
      { q: 'We could ___ meet next week, if that suits you.', options: ['possibly', 'eventually', 'actually'], answer: 0, explain: 'eventuálně = possibly. eventually = nakonec.' },
      { q: 'Our ___ has lower prices than we do.', options: ['competition', 'concurrence', 'competency'], answer: 0, explain: 'konkurence = competition.' },
      { q: 'Sales staff get a 3% ___ on every sale.', options: ['commission', 'provision', 'prevision'], answer: 0, explain: 'provize = commission.' },
      { q: 'Can you send me a ___ about your products?', options: ['brochure', 'prospect', 'prospection'], answer: 0, explain: 'prospekt = brochure or leaflet. a prospect = a possible customer.' },
      { q: 'Nike is a famous sports ___.', options: ['brand', 'mark', 'marque'], answer: 0, explain: 'značka = brand.' },
      { q: 'Please ___ the numbers before you send the report.', options: ['check', 'control', 'revise'], answer: 0, explain: 'kontrolovat = check. control = řídit, ovládat.' },
      { q: "We're organising a company ___ in June.", options: ['event', 'action', 'happening'], answer: 0, explain: 'akce = event (or a sale in a shop).' },
    ],
  },
  'biz-negotiation-c1': {
    type: 'quiz', level: 'C1', pack: 'Business English: negotiating', area: V, tags: BIZ.concat(['negotiating', 'speaking', 'formal']),
    title: 'Negotiating: provided that, meet halfway, common ground',
    description: 'Make offers, set conditions and say no politely.',
    items: [
      { q: "We'd be willing to offer a 5% discount, ___ you sign today.", options: ['provided', 'unless', 'despite'], answer: 0 },
      { q: "I'm afraid that's not ___ for us.", options: ['acceptable', 'accepted', 'accepting'], answer: 0 },
      { q: 'Could you come ___ a little on the price?', options: ['down', 'off', 'out'], answer: 0 },
      { q: "Let's try to find some common ___.", options: ['ground', 'place', 'point'], answer: 0 },
      { q: 'We need to ___ a compromise by Friday.', options: ['reach', 'arrive', 'find out'], answer: 0 },
      { q: "How about we meet you ___? 50 each.", options: ['halfway', 'in the middle way', 'at half'], answer: 0 },
      { q: 'If you can guarantee delivery, we ___ consider a longer contract.', options: ['would', 'will be', 'were'], answer: 0 },
      { q: "I see where you're coming ___, but our costs have gone up.", options: ['from', 'to', 'out'], answer: 0 },
      { q: 'Let me run that ___ my manager first.', options: ['by', 'over', 'with'], answer: 0, explain: 'run something by someone = ask them what they think.' },
    ],
  },
  'biz-vocab-match-c1': {
    type: 'match', level: 'C1', pack: 'Business English: words and collocations', area: V, tags: BIZ,
    title: 'Business words: stakeholder, bottleneck, streamline',
    description: 'Words from reports, meetings and LinkedIn.',
    pairs: [
      ['stakeholder', 'anyone affected by a project or company'],
      ['bottleneck', 'the slow part that holds everything up'],
      ['turnover', 'the money a company takes in (UK)'],
      ['outsource', 'pay another company to do the work'],
      ['benchmark', 'a standard you compare things with'],
      ['streamline', 'make a process simpler and faster'],
      ['overheads', 'regular costs like rent and electricity'],
      ['deliverable', 'something a project must produce'],
    ],
  },
};
Object.assign(window.EXERCISES = window.EXERCISES || {}, ADD);
/* older exercises that are also Business English */
['work-flip', 'work-match-b1', 'work-gap-b1', 'formal-informal', 'register-match-c1', 'register-quiz-c1', 'academic-c1-match', 'hedging-c1-quiz', 'phrasal-b2-match', 'phrasal-b2-gap', 'debate-quiz']
  .forEach((k) => { const e = window.EXERCISES[k]; if (e) e.tags = (e.tags || []).concat('business'); });
})();
