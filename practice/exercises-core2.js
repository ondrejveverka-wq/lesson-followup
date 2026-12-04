/* Core syllabus B1–C1 and the typical Czech mistakes.
   Topics follow the order of English Grammar in Use / English Vocabulary in Use; every sentence is written for this site.
   Added 4 Dec 2026. */
(function () {
const G = 'grammar', V = 'vocab';
const ADD = {
  /* ---------- B1 · articles ---------- */
  'articles-gap-b1': {
    type: 'gap', level: 'B1', pack: 'Articles: a, the or nothing', area: G,
    title: 'a, the or nothing?',
    description: 'Czech has no articles, so this is the hardest one. Rules in the hints.',
    instructions: 'Write a, an, the, or - for no article.',
    items: [
      { text: 'I bought ___ new phone yesterday.', answer: 'a', hint: 'first time we mention it → a' },
      { text: 'I bought a new phone. ___ phone is great.', answer: 'The', hint: 'we know which one → the' },
      { text: '___ life is too short.', answer: ['-', 'nothing', 'x', 'no'], hint: 'things in general → no article' },
      { text: 'She plays ___ piano beautifully.', answer: 'the', hint: 'musical instruments → the' },
      { text: 'We usually play ___ tennis on Sundays.', answer: ['-', 'nothing', 'x', 'no'], hint: 'sports → no article' },
      { text: "He's ___ engineer.", answer: 'an', hint: 'jobs → a / an' },
      { text: 'I love ___ dogs.', answer: ['-', 'nothing', 'x', 'no'], hint: 'all dogs in general → no article' },
      { text: '___ moon looks huge tonight.', answer: 'The', hint: 'only one → the' },
      { text: "Let's have ___ dinner at home.", answer: ['-', 'nothing', 'x', 'no'], hint: 'meals → usually no article' },
      { text: "He's in ___ hospital. He broke his leg.", answer: ['-', 'nothing', 'x', 'no'], hint: 'in hospital, at school, in prison = as a patient / pupil' },
      { text: 'We went to ___ Alps last winter.', answer: 'the', hint: 'mountain ranges, rivers, seas → the' },
      { text: 'She lives in ___ Czech Republic.', answer: 'the', hint: 'the + Republic / Kingdom / States' },
    ],
  },
  'articles-quiz-b1': {
    type: 'quiz', level: 'B1', pack: 'Articles: a, the or nothing', area: G,
    title: 'Which sentence is right?',
    description: 'Typical article mistakes of Czech speakers.',
    items: [
      { q: 'Which is right?', options: ['I go to work by the car.', 'I go to work by car.', 'I go to work by a car.'], answer: 1, explain: 'by car, by bus, by train – no article.' },
      { q: 'Which is right?', options: ['The money is not everything.', 'Money is not everything.'], answer: 1, explain: 'In general → no article.' },
      { q: 'Which is right?', options: ['What a beautiful day!', 'What beautiful day!'], answer: 0 },
      { q: 'Which is right?', options: ['He is the best player in team.', 'He is the best player in the team.'], answer: 1, explain: 'superlatives → the, and "the team" = our team.' },
      { q: 'Which is right?', options: ['I have a headache.', 'I have headache.'], answer: 0, explain: 'a headache, a cold, a temperature.' },
      { q: 'Which is right?', options: ['Can you close a window, please?', 'Can you close the window, please?'], answer: 1, explain: 'We both know which window → the.' },
      { q: 'Which is right?', options: ['She speaks the English.', 'She speaks English.'], answer: 1, explain: 'Languages → no article. (But: the English = English people.)' },
      { q: 'Which is right?', options: ['Twice a week.', 'Twice the week.', 'Twice in week.'], answer: 0, explain: 'a = per: twice a week, 50 km an hour.' },
    ],
  },

  /* ---------- B1 · prepositions after words ---------- */
  'dep-prep-gap': {
    type: 'gap', level: 'B1', pack: 'Words + prepositions: good at, depend on', area: G,
    title: 'good at, interested in, depend on',
    description: 'The preposition after a word is often different from Czech.',
    instructions: 'Write the preposition.',
    items: [
      { text: "I'm not very good ___ maths.", answer: 'at', hint: 'dobrý V matematice → good AT' },
      { text: 'Are you interested ___ art?', answer: 'in' },
      { text: 'It depends ___ the weather.', answer: 'on', hint: 'záleží NA → depends ON (not of!)' },
      { text: "I'm afraid ___ spiders.", answer: 'of' },
      { text: 'She is married ___ a Spanish man.', answer: 'to', hint: 'vdaná ZA → married TO' },
      { text: "We're waiting ___ the bus.", answer: 'for', hint: 'čekat NA → wait FOR' },
      { text: "Listen ___ me!", answer: 'to' },
      { text: 'I agree ___ you.', answer: 'with', hint: 'not "I am agree"!' },
      { text: "He's always thinking ___ food.", answer: 'about', hint: 'myslet NA → think ABOUT / OF' },
      { text: "I'm looking forward ___ the holiday.", answer: 'to' },
      { text: "Thank you ___ your help.", answer: 'for' },
      { text: "She's very different ___ her sister.", answer: 'from' },
      { text: "I'm tired ___ waiting.", answer: 'of', hint: 'tired of = mám dost' },
      { text: "Who does this bag belong ___?", answer: 'to' },
    ],
  },

  /* ---------- B1 · future time clauses ---------- */
  'time-clauses-quiz': {
    type: 'quiz', level: 'B1', pack: 'when, as soon as, before + present', area: G,
    title: 'When I get home… (not will get)',
    description: 'After when, as soon as, before, after, until → present tense for the future.',
    items: [
      { q: "I'll call you when I ___ home.", options: ['will get', 'get', 'got'], answer: 1, explain: 'when + present simple, even about the future.' },
      { q: "As soon as the film ___, we'll go for a drink.", options: ['finishes', 'will finish', 'is finish'], answer: 0 },
      { q: "Don't go until I ___ you.", options: ['tell', 'will tell', 'am telling'], answer: 0 },
      { q: "Before you ___, check the windows.", options: ['will leave', 'leave', 'are leave'], answer: 1 },
      { q: "When I ___ finished, I'll send it to you.", options: ['will have', 'have', 'had'], answer: 1, explain: 'when + present perfect = after it is done.' },
      { q: "I don't know when he ___ back. (a question about the time)", options: ['comes', 'will come'], answer: 1, explain: 'Here "when" asks a question (kdy?). Then will is fine.' },
      { q: "We'll start the meeting after everybody ___.", options: ['arrives', 'will arrive'], answer: 0 },
      { q: "If it ___ tomorrow, we'll stay at home.", options: ['rains', 'will rain'], answer: 0 },
    ],
  },

  /* ---------- B1 · say / tell, make / let ---------- */
  'say-tell-quiz': {
    type: 'quiz', level: 'B1', pack: 'say or tell? make or let?', area: G,
    title: 'say, tell, make, let',
    description: 'tell SOMEBODY, say SOMETHING. make = force, let = allow.',
    items: [
      { q: 'She ___ me that she was tired.', options: ['said', 'told'], answer: 1, explain: 'tell + person: told me.' },
      { q: 'He ___ that he was busy.', options: ['said', 'told'], answer: 0 },
      { q: 'Can you ___ me the way to the station?', options: ['say', 'tell'], answer: 1 },
      { q: 'What did you ___ to him?', options: ['say', 'tell'], answer: 0, explain: 'say something TO somebody.' },
      { q: "He always ___ jokes.", options: ['says', 'tells'], answer: 1, explain: 'tell a joke, tell a story, tell the truth, tell a lie.' },
      { q: 'My parents ___ me stay out late. They were cool.', options: ['let', 'made'], answer: 0 },
      { q: 'My boss ___ me work on Saturday. I had no choice.', options: ['let', 'made'], answer: 1 },
      { q: "Let me ___ you.", options: ['help', 'to help', 'helping'], answer: 0, explain: 'make / let + person + verb without to.' },
      { q: 'The film made me ___.', options: ['cry', 'to cry', 'crying'], answer: 0 },
    ],
  },

  /* ---------- B1 vocab · Czech false friends ---------- */
  'false-friends-quiz': {
    type: 'quiz', level: 'B1', pack: 'Czech false friends', area: V,
    title: 'False friends: actual, eventually, sympathetic…',
    description: 'English words that look Czech but mean something else.',
    items: [
      { q: '"Actually" means…', options: ['aktuálně', 'vlastně, ve skutečnosti'], answer: 1, explain: 'aktuálně = currently / at the moment.' },
      { q: '"Eventually" means…', options: ['eventuálně', 'nakonec'], answer: 1, explain: 'eventuálně = possibly / or else.' },
      { q: '"Sympathetic" means…', options: ['sympatický', 'soucitný, chápavý'], answer: 1, explain: 'sympatický = nice / likeable.' },
      { q: '"Gymnasium" in English is…', options: ['gymnázium', 'tělocvična'], answer: 1, explain: 'gymnázium = grammar school / secondary school.' },
      { q: '"A recipe" is…', options: ['recept na jídlo', 'recept od lékaře'], answer: 0, explain: 'from a doctor = a prescription.' },
      { q: '"Pathetic" means…', options: ['patetický, dojemný', 'ubohý, žalostný'], answer: 1 },
      { q: '"A novel" is…', options: ['novela zákona', 'román'], answer: 1 },
      { q: '"Ordinary" means…', options: ['ordinérní, sprostý', 'obyčejný'], answer: 1 },
      { q: '"A chef" is…', options: ['šéf', 'šéfkuchař'], answer: 1, explain: 'šéf = a boss.' },
      { q: '"Concurrence" in English means…', options: ['konkurence', 'shoda, souběh'], answer: 1, explain: 'konkurence = competition.' },
      { q: '"Evidence" means…', options: ['evidence, seznam', 'důkaz(y)'], answer: 1, explain: 'evidence (uncountable) = důkazy. Evidence = a register / records.' },
      { q: '"A billion" is…', options: ['bilion (10¹²)', 'miliarda (10⁹)'], answer: 1 },
    ],
  },
  'false-friends-match': {
    type: 'match', level: 'B1', pack: 'Czech false friends', area: V,
    title: 'Say it right: Czech word → English word',
    description: 'How to say the Czech word correctly.',
    instructions: 'Tap the Czech word, then the right English word.',
    pairs: [
      ['aktuálně', 'currently'],
      ['eventuálně', 'possibly'],
      ['sympatický', 'nice, likeable'],
      ['konkurence', 'competition'],
      ['recept (od lékaře)', 'prescription'],
      ['kontrolovat', 'check'],
      ['šéf', 'boss'],
      ['blamáž', 'embarrassment'],
    ],
  },

  /* ---------- B1 · typical Czech mistakes ---------- */
  'czech-mistakes-quiz': {
    type: 'quiz', level: 'B1', pack: 'Typical Czech mistakes', area: G,
    title: 'Find the right sentence',
    description: '"I am agree", "I have 30 years"… mistakes Czech speakers make.',
    items: [
      { q: 'Which is right?', options: ['I am agree.', 'I agree.'], answer: 1, explain: 'agree is a verb. No am.' },
      { q: 'Which is right?', options: ['I have 30 years.', "I'm 30."], answer: 1 },
      { q: 'Which is right?', options: ['I live here for five years.', "I've lived here for five years."], answer: 1, explain: 'From the past until now → present perfect.' },
      { q: 'Which is right?', options: ["I'm looking forward to see you.", "I'm looking forward to seeing you."], answer: 1, explain: 'look forward to + -ing.' },
      { q: 'Which is right?', options: ['It depends of you.', 'It depends on you.'], answer: 1 },
      { q: 'Which is right?', options: ["Can you explain me this?", 'Can you explain this to me?'], answer: 1, explain: 'explain something TO somebody.' },
      { q: 'Which is right?', options: ['I must go to the doctor yesterday.', 'I had to go to the doctor yesterday.'], answer: 1 },
      { q: 'Which is right?', options: ['The informations are wrong.', 'The information is wrong.'], answer: 1, explain: 'information, advice, news, furniture – uncountable, no -s.' },
      { q: 'Which is right?', options: ['How do you call it in English?', 'What do you call it in English?'], answer: 1 },
      { q: 'Which is right?', options: ['I want that you come.', 'I want you to come.'], answer: 1, explain: 'want + person + to.' },
      { q: 'Which is right?', options: ['She is more older than me.', 'She is older than me.'], answer: 1 },
      { q: 'Which is right?', options: ["I don't know where is the bank.", "I don't know where the bank is."], answer: 1, explain: 'Indirect question → normal word order.' },
    ],
  },

  /* ---------- B1 vocab · take, have, catch, miss ---------- */
  'collocations-sort-b1': {
    type: 'sort', level: 'B1', pack: 'Collocations: take, have, catch, miss', area: V,
    title: 'take, have, catch or miss?',
    description: 'Words that go together.',
    instructions: 'Tap a phrase, then the verb.',
    categories: [
      { name: 'take', items: ['a photo', 'a taxi', 'your time', 'a break'] },
      { name: 'have', items: ['a shower', 'fun', 'a look', 'a party'] },
      { name: 'catch', items: ['a cold', 'the bus', 'a fish', 'fire'] },
      { name: 'miss', items: ['the train', 'a chance', 'you', 'a lesson'] },
    ],
  },

  /* ---------- B2 · used to / be used to / get used to ---------- */
  'used-to-quiz-b2': {
    type: 'quiz', level: 'B2', pack: 'used to, be used to, get used to', area: G,
    title: 'used to do or be used to doing?',
    description: 'used to = dříve. be used to = jsem zvyklý. get used to = zvykám si.',
    items: [
      { q: 'I ___ smoke, but I stopped ten years ago.', options: ['used to', 'am used to', 'get used to'], answer: 0 },
      { q: "I'm a nurse, so I ___ working at night.", options: ['used to', "'m used to", 'use to'], answer: 1, explain: 'be used to + -ing = I know it, it is normal for me.' },
      { q: "It's hard, but I'm slowly ___ driving on the left.", options: ['used to', 'getting used to', 'using to'], answer: 1 },
      { q: 'Did you ___ live in Brno?', options: ['used to', 'use to'], answer: 1, explain: 'After did: use to (no -d).' },
      { q: "I can't ___ the noise. It's terrible.", options: ['get used to', 'used to'], answer: 0 },
      { q: "We ___ go camping every summer when I was a kid.", options: ['used to', 'were used to'], answer: 0 },
      { q: "She isn't used to ___ so early.", options: ['get up', 'getting up'], answer: 1 },
      { q: 'There ___ be a cinema here.', options: ['used to', 'is used to'], answer: 0 },
    ],
  },

  /* ---------- B2 · passive reporting ---------- */
  'reporting-passive-gap': {
    type: 'gap', level: 'B2', pack: 'It is said that… / He is said to…', area: G,
    title: 'He is said to be rich',
    description: 'Formal reporting, like in the news.',
    instructions: 'Write the missing word.',
    items: [
      { text: 'People say he is very rich. → He is ___ to be very rich.', answer: 'said' },
      { text: 'They think the thief is still in the city. → The thief is thought ___ be in the city.', answer: 'to' },
      { text: 'People believe the castle was built in 1300. → The castle is believed to ___ been built in 1300.', answer: 'have', hint: 'past → to have + past participle' },
      { text: 'It is ___ that the company will close. (they expect)', answer: 'expected' },
      { text: 'She is known ___ speak six languages.', answer: 'to' },
      { text: 'The president is reported to ___ resigned.', answer: 'have' },
      { text: "You're ___ to wear a helmet here. (it's the rule)", answer: 'supposed', hint: 'be supposed to = mít (podle pravidel)' },
      { text: 'It is ___ that ten people were injured. (they report)', answer: 'reported' },
    ],
  },

  /* ---------- B2 vocab · phrasal verbs ---------- */
  'phrasal-b2-match': {
    type: 'match', level: 'B2', pack: 'Phrasal verbs for work and life (B2)', area: V,
    title: 'Phrasal verbs: meaning',
    description: 'come up with, put off, turn down, carry out…',
    instructions: 'Tap the phrasal verb, then the meaning.',
    pairs: [
      ['come up with', 'think of an idea'],
      ['put off', 'do it later'],
      ['turn down', 'say no to an offer'],
      ['carry out', 'do (a test, a plan)'],
      ['run out of', 'have no more'],
      ['get over', 'feel better after something bad'],
      ['look into', 'investigate'],
      ['bring up', 'mention a topic'],
      ['figure out', 'understand, solve'],
      ['give up', 'stop trying'],
    ],
  },
  'phrasal-b2-gap': {
    type: 'gap', level: 'B2', pack: 'Phrasal verbs for work and life (B2)', area: V,
    title: 'Phrasal verbs in sentences',
    description: 'Write the missing particle: up, off, down, out, over, into.',
    instructions: 'Write the missing word.',
    items: [
      { text: "We've run ___ of milk. Can you buy some?", answer: 'out' },
      { text: "Don't put ___ the dentist. Call them today!", answer: 'off' },
      { text: 'She turned ___ the job because the pay was low.', answer: 'down' },
      { text: 'Who came ___ with this crazy idea?', answer: 'up' },
      { text: 'It took him months to get ___ the break-up.', answer: 'over' },
      { text: "The police are looking ___ the case.", answer: 'into' },
      { text: "I can't figure ___ how this machine works.", answer: 'out' },
      { text: "Please don't bring ___ politics at dinner.", answer: 'up' },
      { text: 'The scientists carried ___ a lot of tests.', answer: 'out' },
      { text: "Never give ___! You're almost there.", answer: 'up' },
    ],
  },

  /* ---------- B2 vocab · idioms ---------- */
  'idioms-b2-match': {
    type: 'match', level: 'B2', pack: 'Everyday idioms (B2)', area: V,
    title: 'Idioms: what do they mean?',
    description: 'a piece of cake, break the ice, on the fence…',
    instructions: 'Tap the idiom, then the meaning.',
    pairs: [
      ['a piece of cake', 'very easy'],
      ['break the ice', 'start a conversation in a new group'],
      ['on the fence', "can't decide"],
      ['cost an arm and a leg', 'be very expensive'],
      ['under the weather', 'a bit ill'],
      ['hit the nail on the head', 'say exactly the right thing'],
      ['once in a blue moon', 'very rarely'],
      ['the last straw', 'the final problem that makes you angry'],
    ],
  },
  'idioms-b2-quiz': {
    type: 'quiz', level: 'B2', pack: 'Everyday idioms (B2)', area: V,
    title: 'Use the idiom',
    description: 'Choose the idiom that fits.',
    items: [
      { q: "The exam was ___. I finished in 20 minutes.", options: ['a piece of cake', 'the last straw', 'on the fence'], answer: 0 },
      { q: 'I usually play a game to ___ with new students.', options: ['break the ice', 'hit the nail on the head'], answer: 0 },
      { q: "I'm ___ about the new job. Good money, but a long commute.", options: ['under the weather', 'on the fence'], answer: 1 },
      { q: "I'm not coming in today. I'm feeling a bit ___.", options: ['under the weather', 'once in a blue moon'], answer: 0 },
      { q: 'That new phone ___!', options: ['cost an arm and a leg', 'broke the ice'], answer: 0 },
      { q: 'We meet ___, maybe once every two years.', options: ['once in a blue moon', 'a piece of cake'], answer: 0 },
      { q: "He was late again – that was ___. I left.", options: ['the last straw', 'on the fence'], answer: 0 },
      { q: '"Exactly! You\'ve ___."', options: ['hit the nail on the head', 'cost an arm and a leg'], answer: 0 },
    ],
  },

  /* ---------- C1 · inversion ---------- */
  'inversion-gap-c1': {
    type: 'gap', level: 'C1', pack: 'Inversion: Never have I…', area: G,
    title: 'Never have I seen…',
    description: 'Negative adverb first → question word order. Formal and emphatic.',
    instructions: 'Write the missing word.',
    items: [
      { text: '___ have I seen such a beautiful view. (never)', answer: 'Never' },
      { text: 'Not only ___ she sing, but she also plays the guitar.', answer: 'does' },
      { text: 'Hardly had we arrived ___ it started to rain.', answer: 'when', hint: 'Hardly … when / No sooner … than' },
      { text: 'No sooner had he sat down ___ the phone rang.', answer: 'than' },
      { text: 'Under no circumstances ___ you open this door.', answer: 'should' },
      { text: 'Little ___ they know what was waiting for them.', answer: 'did' },
      { text: 'Only later ___ I realise my mistake.', answer: 'did' },
      { text: 'Rarely ___ we see such talent.', answer: 'do' },
      { text: "Should you ___ any questions, please call me. (= If you have…)", answer: 'have' },
      { text: "___ I known, I would have helped. (= If I had known)", answer: 'Had' },
    ],
  },
  'inversion-order-c1': {
    type: 'order', level: 'C1', pack: 'Inversion: Never have I…', area: G,
    title: 'Build the inversion',
    description: 'Put the words in order.',
    items: [
      { text: 'Never have I felt so tired.', hint: 'Nikdy jsem nebyl tak unavený.' },
      { text: 'Not only is it cheap, but it is also fast.', hint: 'Je to nejen levné, ale i rychlé.' },
      { text: 'Rarely do we eat out these days.', hint: 'Dnes jen zřídka jíme venku.' },
      { text: 'Had I known, I would have come.', hint: 'Kdybych to věděl, přišel bych.' },
      { text: 'Under no circumstances should you sign it.', hint: 'V žádném případě to nepodepisujte.' },
    ],
  },

  /* ---------- C1 · cleft sentences ---------- */
  'cleft-gap-c1': {
    type: 'gap', level: 'C1', pack: 'Cleft sentences: What I need is…', area: G,
    title: "What I need is… / It was Tom who…",
    description: 'Put the important part in focus.',
    instructions: 'Write the missing word.',
    items: [
      { text: 'I need a holiday. → ___ I need is a holiday.', answer: 'What' },
      { text: 'Tom broke the window. → It ___ Tom who broke the window.', answer: 'was' },
      { text: "I don't like his attitude. → What I don't like ___ his attitude.", answer: 'is' },
      { text: 'She called me at midnight. → It was at midnight ___ she called me.', answer: 'that' },
      { text: 'The noise annoys me. → What annoys me ___ the noise.', answer: 'is' },
      { text: "He just left. → All he ___ was leave.", answer: 'did', hint: 'All he did was + verb' },
      { text: "I went to Paris because of love. → The reason ___ I went to Paris was love.", answer: ['why', 'that'] },
      { text: "We met in Rome. → The place ___ we met was Rome.", answer: ['where', 'that'] },
    ],
  },

  /* ---------- C1 · word formation with prefixes ---------- */
  'prefix-gap-c1': {
    type: 'gap', level: 'C1', pack: 'Prefixes: mis-, over-, under-, dis-', area: V,
    title: 'misunderstand, overestimate, underpaid',
    description: 'One prefix changes the whole meaning.',
    instructions: 'Write the word with the right prefix.',
    items: [
      { text: "Sorry, I ___ you. I thought you said Tuesday. (understood)", answer: 'misunderstood' },
      { text: 'Nurses are badly ___. (paid)', answer: 'underpaid', hint: 'too little' },
      { text: 'We ___ the traffic and arrived late. (estimated – too little)', answer: 'underestimated' },
      { text: "I ___ and missed my train. (slept – too long)", answer: 'overslept' },
      { text: 'I completely ___ with you. (agree – not)', answer: 'disagree' },
      { text: 'The steak was ___. It was black. (cooked – too much)', answer: 'overcooked' },
      { text: "That's ___. It's not allowed. (legal)", answer: 'illegal' },
      { text: 'His story is totally ___. (believable)', answer: 'unbelievable' },
      { text: 'You ___ the word. It\'s "receipt", not "reciept". (spelled)', answer: ['misspelled', 'misspelt'] },
      { text: 'This is ___. I asked for it last week! (acceptable)', answer: 'unacceptable' },
    ],
  },

  /* ---------- C1 · formal and informal ---------- */
  'register-match-c1': {
    type: 'match', level: 'C1', pack: 'Formal or informal?', area: V,
    title: 'Formal word ↔ everyday word',
    description: 'For emails, reports and the C1 writing exam.',
    instructions: 'Tap the formal word, then the everyday one.',
    pairs: [
      ['obtain', 'get'],
      ['require', 'need'],
      ['commence', 'start'],
      ['assist', 'help'],
      ['inform', 'tell'],
      ['purchase', 'buy'],
      ['sufficient', 'enough'],
      ['regarding', 'about'],
      ['subsequently', 'later'],
      ['nevertheless', 'but still'],
    ],
  },
  'register-quiz-c1': {
    type: 'quiz', level: 'C1', pack: 'Formal or informal?', area: V,
    title: 'Which fits a formal email?',
    description: 'Choose the more formal version.',
    items: [
      { q: 'Start of an email to a client:', options: ['Hi guys!', 'Dear Ms Novak,', 'Hey Jana,'], answer: 1 },
      { q: 'Asking:', options: ['Can you send me…?', 'I would be grateful if you could send me…', 'Send me…'], answer: 1 },
      { q: 'Saying sorry:', options: ['Sorry for being late with this.', 'I apologise for the delay.'], answer: 1 },
      { q: 'Giving bad news:', options: ['Unfortunately, we are unable to…', "Sadly, we can't…"], answer: 0 },
      { q: 'Ending:', options: ['I look forward to hearing from you.', 'Speak soon!', 'Bye for now'], answer: 0 },
      { q: 'Attaching a file:', options: ["Here's the file.", 'Please find attached the report.'], answer: 1 },
      { q: 'Asking for a reply:', options: ['Let me know.', 'Please do not hesitate to contact me.'], answer: 1 },
      { q: 'Closing line before your name:', options: ['Kind regards,', 'Cheers,', 'XOXO'], answer: 0 },
    ],
  },

  /* ---------- C1 · advanced collocations ---------- */
  'collocations-c1-quiz': {
    type: 'quiz', level: 'C1', pack: 'Strong collocations (C1)', area: V,
    title: 'heavy rain, a fierce debate, highly unlikely',
    description: 'Native speakers put these words together.',
    items: [
      { q: 'We had ___ rain all night.', options: ['strong', 'heavy', 'big'], answer: 1 },
      { q: "It's ___ unlikely that he'll come.", options: ['highly', 'strongly', 'heavily'], answer: 0 },
      { q: 'There was a ___ debate in parliament.', options: ['fierce', 'hard', 'big'], answer: 0 },
      { q: 'She ___ a lot of attention.', options: ['attracted', 'pulled', 'made'], answer: 0 },
      { q: "I'm ___ aware of the problem.", options: ['fully', 'heavily', 'strongly'], answer: 0 },
      { q: 'The company ___ a huge profit.', options: ['made', 'did', 'won'], answer: 0 },
      { q: 'He ___ a serious mistake.', options: ['did', 'made', 'took'], answer: 1 },
      { q: 'We need to ___ a balance between work and life.', options: ['make', 'strike', 'hit'], answer: 1 },
      { q: "It's a ___ coincidence!", options: ['pure', 'clean', 'strong'], answer: 0 },
      { q: 'The plan was a ___ failure.', options: ['deep', 'complete', 'strong'], answer: 1 },
    ],
  },
};
Object.assign(window.EXERCISES, ADD);
})();
