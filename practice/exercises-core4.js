/* Core syllabus B2 and C1, part 3: the grammar and vocabulary topics that were still missing
   (topic list after English Grammar in Use / English Vocabulary in Use; all sentences written for this site). Added 5 Dec 2026. */
(function () {
const G = 'grammar', V = 'vocab';
const ADD = {
  /* =================================== B2 =================================== */

  /* ---------- Relative clauses ---------- */
  'relative-b2-quiz': {
    type: 'quiz', level: 'B2', pack: 'Relative clauses: who, which, whose, where', area: G,
    title: 'who, which, whose, where, what?',
    description: 'My sister, who lives in Brno… · the café where we met · the man whose car…',
    items: [
      { q: 'My sister, ___ lives in Brno, is a doctor.', options: ['who', 'that', 'which'], answer: 0, explain: 'After a comma: who or which. Never that.' },
      { q: 'This is the café ___ we first met.', options: ['where', 'which', 'who'], answer: 0 },
      { q: 'The man ___ car was stolen called the police.', options: ['whose', "who's", 'which'], answer: 0, explain: "whose = his / her / their. who's = who is." },
      { q: 'I lost the book ___ you lent me.', options: ['that', 'who', 'where'], answer: 0, explain: 'that or which for things. Here you can also leave it out.' },
      { q: 'He passed all his exams, ___ surprised everyone.', options: ['which', 'what', 'that'], answer: 0, explain: 'which can mean "and this" – it talks about the whole sentence before it.' },
      { q: 'Do you remember the year ___ we moved to Prague?', options: ['when', 'which', 'who'], answer: 0 },
      { q: 'The people ___ I work with are really friendly.', options: ['who', 'whose', 'which'], answer: 0 },
      { q: 'Prague, ___ is the capital, is always full of tourists.', options: ['which', 'that', 'where'], answer: 0 },
      { q: "___ I don't understand is why he left.", options: ['What', 'That', 'Which'], answer: 0, explain: 'what = the thing that.' },
    ],
  },
  'relative-b2-gap': {
    type: 'gap', level: 'B2', pack: 'Relative clauses: who, which, whose, where', area: G,
    title: 'Relative clauses: fill the gap',
    description: 'Write who, which, whose, where or when.',
    instructions: 'Write one word: who, which, whose, where or when.',
    items: [
      { text: 'Ondřej is the teacher ___ helped me with my English.', answer: ['who', 'that'] },
      { text: 'The hotel ___ we stayed had a great view of the sea.', answer: 'where' },
      { text: 'I have a friend ___ brother plays in a band.', answer: 'whose' },
      { text: 'Our flat, ___ we bought last year, is already too small.', answer: 'which', explain: 'After a comma: which, not that.' },
      { text: 'Summer is the time ___ everyone goes on holiday.', answer: ['when', 'that'] },
      { text: "She's the woman ___ dog bit me!", answer: 'whose' },
      { text: 'We missed the train, ___ meant we were late for the wedding.', answer: 'which' },
      { text: 'This is the village ___ my grandparents were born.', answer: 'where' },
    ],
  },

  /* ---------- Verb + -ing or to ---------- */
  'ing-to-b2-quiz': {
    type: 'quiz', level: 'B2', pack: 'Verb + -ing or to: remember, stop, try', area: G,
    title: 'remember doing or remember to do?',
    description: 'Some verbs change their meaning: stop smoking / stop to smoke, try to open / try opening.',
    items: [
      { q: 'I remember ___ this film as a child. I loved it.', options: ['watching', 'to watch'], answer: 0, explain: 'remember + -ing = a memory of the past.' },
      { q: 'Remember ___ the lights before you leave.', options: ['to turn off', 'turning off'], answer: 0, explain: 'remember + to = don’t forget to do it.' },
      { q: 'He stopped ___ a coffee on the way to work.', options: ['to buy', 'buying'], answer: 0, explain: 'stop + to = stop in order to do something.' },
      { q: 'I stopped ___ meat two years ago.', options: ['eating', 'to eat'], answer: 0, explain: 'stop + -ing = I don’t do it any more.' },
      { q: 'I tried ___ the window, but it was stuck.', options: ['to open', 'opening'], answer: 0, explain: 'try + to = make an effort.' },
      { q: "If you can't sleep, try ___ a warm bath.", options: ['having', 'to have'], answer: 0, explain: 'try + -ing = do it and see if it helps.' },
      { q: 'We regret ___ you that the flight has been cancelled.', options: ['to tell', 'telling'], answer: 0, explain: 'regret + to = formal: I’m sorry to say this now.' },
      { q: 'I regret ___ so much money last summer.', options: ['spending', 'to spend'], answer: 0 },
      { q: 'The car is dirty. It needs ___.', options: ['washing', 'to wash'], answer: 0, explain: 'needs washing = needs to be washed.' },
      { q: "I'll never forget ___ the sea for the first time.", options: ['seeing', 'to see'], answer: 0 },
    ],
  },
  'ing-to-b2-gap': {
    type: 'gap', level: 'B2', pack: 'Verb + -ing or to: remember, stop, try', area: G,
    title: '-ing or to? Fill the gap',
    description: 'enjoy doing, refuse to do, used to doing, no use complaining…',
    instructions: 'Write the verb in the right form: -ing or to + verb.',
    items: [
      { text: "I'm thinking of ___ a new job. (look for)", answer: 'looking for', hint: 'after a preposition → -ing' },
      { text: 'She refused ___ the contract. (sign)', answer: 'to sign' },
      { text: 'Would you mind ___ the window? (close)', answer: 'closing' },
      { text: "We can't afford ___ a new car this year. (buy)", answer: 'to buy' },
      { text: 'He admitted ___ the money. (take)', answer: ['taking', 'having taken'] },
      { text: 'They persuaded me ___ the team. (join)', answer: 'to join' },
      { text: "I'm not used to ___ up so early. (get)", answer: 'getting', hint: 'be used to + -ing' },
      { text: "It's no use ___ about it now. (complain)", answer: 'complaining' },
      { text: 'She seems ___ a lot about cars. (know)', answer: 'to know' },
      { text: 'I avoid ___ in the rush hour. (drive)', answer: 'driving' },
    ],
  },

  /* ---------- have something done ---------- */
  'causative-b2-gap': {
    type: 'gap', level: 'B2', pack: 'have / get something done', area: G,
    title: 'I had my hair cut',
    description: 'Someone else does it for you: I had my car repaired. I’m getting my eyes tested.',
    instructions: 'Write one word in the gap.',
    items: [
      { text: 'I ___ my hair cut yesterday. It looks great.', answer: ['had', 'got'] },
      { text: "We're ___ our kitchen painted next week.", answer: ['having', 'getting'] },
      { text: 'I need to have my phone ___. The screen is broken. (repair)', answer: 'repaired' },
      { text: 'We had a new boiler ___ last winter. (install)', answer: 'installed' },
      { text: "He's going to get his tooth ___ out tomorrow. (take)", answer: 'taken' },
      { text: 'She ___ her bag stolen on the tram. Poor thing!', answer: 'had', explain: 'have something done can also mean something bad happened to you.' },
      { text: 'Have you ever had your photo ___ by a professional? (take)', answer: 'taken' },
      { text: "They're having their house ___ after the flood. (rebuild)", answer: 'rebuilt' },
    ],
  },
  'causative-b2-order': {
    type: 'order', level: 'B2', pack: 'have / get something done', area: G,
    title: 'have something done: build it',
    description: 'Put the words in order.',
    items: [
      { text: 'I had my car washed yesterday.', hint: 'Včera jsem si nechal umýt auto.' },
      { text: 'She is having her nails done.', hint: 'Právě si nechává udělat nehty.' },
      { text: 'We need to get the roof repaired.', hint: 'Musíme si nechat opravit střechu.' },
      { text: 'Where do you have your hair cut?', hint: 'Kde se necháváš stříhat?' },
      { text: 'He got his passport renewed.', hint: 'Nechal si obnovit pas.' },
      { text: 'You should get your eyes tested.', hint: 'Měl by sis nechat vyšetřit oči.' },
    ],
  },

  /* ---------- Passive (all tenses) ---------- */
  'passive-b2-gap': {
    type: 'gap', level: 'B2', pack: 'The passive: all tenses', area: G,
    title: 'is being built, has been sold, had been eaten',
    description: 'The passive in every tense: be + past participle.',
    instructions: 'Write the verb in the passive. Use the tense in brackets if there is one.',
    items: [
      { text: 'A new bridge ___ over the river at the moment. (build)', answer: 'is being built', hint: 'now → is being + past participle' },
      { text: 'Sorry, all the tickets ___. (sell, present perfect)', answer: 'have been sold' },
      { text: 'The results ___ next week. (will / announce)', answer: 'will be announced' },
      { text: 'I hate ___ what to do. (tell)', answer: 'being told', hint: 'hate + -ing → being + past participle' },
      { text: 'When we arrived, all the food ___. (eat, past perfect)', answer: 'had been eaten' },
      { text: 'My bike ___ while I was in the shop. (steal)', answer: 'was stolen' },
      { text: 'The meeting ___ until next Monday. (postpone, present perfect)', answer: 'has been postponed' },
      { text: "She doesn't like ___ at. (laugh)", answer: 'being laughed' },
      { text: 'These windows should ___ more often. (clean)', answer: 'be cleaned', hint: 'modal + be + past participle' },
    ],
  },

  /* ---------- Question tags ---------- */
  'question-tags-b2-quiz': {
    type: 'quiz', level: 'B2', pack: 'Question tags: isn’t it? did you?', area: G,
    title: "You're coming, aren't you?",
    description: 'Positive sentence → negative tag. Negative sentence → positive tag.',
    items: [
      { q: "You're coming tonight, ___?", options: ["aren't you", "don't you", "isn't it"], answer: 0 },
      { q: "She didn't call, ___?", options: ['did she', "didn't she", 'does she'], answer: 0 },
      { q: "Let's go for a walk, ___?", options: ['shall we', 'will we', "don't we"], answer: 0 },
      { q: "I'm late again, ___?", options: ["aren't I", "am not I", "isn't I"], answer: 0, explain: "I'm … → aren't I? (a special form)" },
      { q: 'Nobody saw it, ___?', options: ['did they', "didn't they", 'did he'], answer: 0, explain: 'nobody is negative → positive tag, and we use they.' },
      { q: 'Close the door, ___?', options: ['will you', 'do you', "don't you"], answer: 0 },
      { q: "You've never been to Japan, ___?", options: ['have you', "haven't you", 'did you'], answer: 0, explain: 'never makes the sentence negative.' },
      { q: "There's no milk left, ___?", options: ['is there', "isn't there", "isn't it"], answer: 0 },
      { q: "He'd already left, ___?", options: ["hadn't he", "wouldn't he", "didn't he"], answer: 0, explain: "'d + past participle (left) = had." },
    ],
  },

  /* ---------- so, such, too, enough ---------- */
  'so-such-b2-quiz': {
    type: 'quiz', level: 'B2', pack: 'so, such, too, enough', area: G,
    title: 'so tired, such a nice day, too hot, old enough',
    description: 'so + adjective · such (a) + noun · too + adjective · adjective + enough.',
    items: [
      { q: 'It was ___ a nice day that we went to the beach.', options: ['such', 'so', 'too'], answer: 0 },
      { q: 'The film was ___ long that I fell asleep.', options: ['so', 'such', 'enough'], answer: 0 },
      { q: "He isn't old ___ to drive.", options: ['enough', 'too', 'so'], answer: 0, explain: 'enough comes after the adjective.' },
      { q: 'This coffee is ___ hot to drink.', options: ['too', 'so', 'enough'], answer: 0 },
      { q: "We had ___ fun that we didn't want to leave.", options: ['so much', 'so many', 'too much'], answer: 0 },
      { q: "There weren't ___ chairs for everyone.", options: ['enough', 'too many', 'so'], answer: 0, explain: 'enough comes before a noun.' },
      { q: "They're ___ nice people!", options: ['such', 'so', 'such a'], answer: 0, explain: 'Plural noun: such, without a.' },
      { q: "I've never seen ___ big dog.", options: ['such a', 'so', 'too'], answer: 0 },
      { q: 'The test was ___ difficult for most students.', options: ['too', 'such', 'enough'], answer: 0 },
    ],
  },

  /* ---------- the more…, the better ---------- */
  'the-more-b2-order': {
    type: 'order', level: 'B2', pack: 'Comparatives: the more…, the better', area: G,
    title: 'The more you practise, the better you get',
    description: 'Put the words in order.',
    items: [
      { text: 'The more you practise, the better you get.', hint: 'Čím víc trénuješ, tím jsi lepší.' },
      { text: 'The sooner we leave, the better.', hint: 'Čím dřív vyrazíme, tím líp.' },
      { text: 'The older I get, the less I worry.', hint: 'Čím jsem starší, tím méně se trápím.' },
      { text: 'The harder you work, the more you earn.', hint: 'Čím tvrději pracuješ, tím víc vyděláš.' },
      { text: 'The more I read, the less I understand.', hint: 'Čím víc čtu, tím míň rozumím.' },
      { text: 'The bigger the city, the higher the rents.', hint: 'Čím větší město, tím vyšší nájmy.' },
    ],
  },

  /* ---------- both, neither, either, each, none ---------- */
  'quantifiers-b2-quiz': {
    type: 'quiz', level: 'B2', pack: 'both, neither, either, none, each', area: G,
    title: 'both, neither, either, none, each',
    description: 'two things: both / neither / either · more than two: all / none / each.',
    items: [
      { q: '___ of my parents speak English. They only speak Czech.', options: ['Neither', 'None', 'Both'], answer: 0, explain: 'Two people, not one of them → neither.' },
      { q: "I've got two brothers. ___ of them live in Prague.", options: ['Both', 'All', 'Either'], answer: 0 },
      { q: 'You can take ___ bus. They both go to the centre.', options: ['either', 'both', 'neither'], answer: 0, explain: 'either = one or the other, it doesn’t matter which.' },
      { q: '___ of the five students passed. The test was very hard.', options: ['None', 'Neither', 'No'], answer: 0, explain: 'More than two → none.' },
      { q: '___ student gets a certificate at the end.', options: ['Each', 'All', 'Both'], answer: 0 },
      { q: "I didn't like ___ of the two films.", options: ['either', 'neither', 'both'], answer: 0, explain: "didn't + either = neither." },
      { q: 'We spent ___ day at the beach.', options: ['the whole', 'all', 'whole'], answer: 0 },
      { q: 'Hardly ___ came to the meeting.', options: ['anyone', 'someone', 'no one'], answer: 0, explain: 'hardly is almost negative → anyone.' },
      { q: "There's ___ time left. Hurry up!", options: ['little', 'few', 'a few'], answer: 0, explain: 'time is uncountable → little.' },
    ],
  },

  /* ---------- would rather, prefer, had better, be supposed to ---------- */
  'would-rather-b2-quiz': {
    type: 'quiz', level: 'B2', pack: "would rather, prefer, be supposed to", area: G,
    title: "I'd rather stay · you'd better go · you're supposed to…",
    description: "would rather + verb · would rather you + past · prefer X to Y · be supposed to.",
    items: [
      { q: "I'd rather ___ at home tonight.", options: ['stay', 'to stay', 'staying'], answer: 0 },
      { q: "I'd rather you ___ smoke in here.", options: ["didn't", "don't", "won't"], answer: 0, explain: 'would rather + another person + past simple.' },
      { q: 'I prefer tea ___ coffee.', options: ['to', 'than', 'from'], answer: 0 },
      { q: "I'd prefer ___ by train.", options: ['to go', 'go', 'going'], answer: 0 },
      { q: "You'd better ___ now or you'll miss the bus.", options: ['leave', 'to leave', 'leaving'], answer: 0 },
      { q: 'You ___ wear jeans to work, but everyone does.', options: ["aren't supposed to", "don't supposed to", "mustn't to"], answer: 0 },
      { q: 'The film was supposed ___ at eight, but it started late.', options: ['to start', 'start', 'starting'], answer: 0 },
      { q: "I'd rather walk ___ take a taxi.", options: ['than', 'to', 'that'], answer: 0 },
      { q: "We'd better not ___ late again.", options: ['be', 'to be', 'being'], answer: 0 },
    ],
  },

  /* ---------- words people mix up ---------- */
  'confusing-words-b2-quiz': {
    type: 'quiz', level: 'B2', pack: 'Words people often mix up', area: V,
    title: 'rise or raise? rob or steal? affect or effect?',
    description: 'Pairs of words that look alike but mean different things.',
    items: [
      { q: 'Prices ___ again last month.', options: ['rose', 'raised', 'arose'], answer: 0, explain: 'rise – rose – risen: goes up by itself (no object).' },
      { q: 'Can you ___ your hand if you know the answer?', options: ['raise', 'rise', 'arise'], answer: 0, explain: 'raise something: you lift it (there is an object).' },
      { q: "I'm going to ___ down for half an hour.", options: ['lie', 'lay', 'lain'], answer: 0, explain: 'lie down (yourself) · lay the table (something).' },
      { q: 'Two men ___ the bank and escaped in a van.', options: ['robbed', 'stole', 'borrowed'], answer: 0, explain: 'rob a place or a person · steal a thing.' },
      { q: 'Could you ___ me your pen for a minute?', options: ['lend', 'borrow', 'rent'], answer: 0, explain: 'lend = give for a time · borrow = take for a time.' },
      { q: 'This song ___ me of my holiday in Greece.', options: ['reminds', 'remembers', 'recalls'], answer: 0 },
      { q: 'Stress can ___ your sleep.', options: ['affect', 'effect', 'infect'], answer: 0, explain: 'affect = verb · effect = noun.' },
      { q: 'The ___ of the storm were felt across the country.', options: ['effects', 'affects', 'effections'], answer: 0 },
      { q: "She's very ___. She cries at every sad film.", options: ['sensitive', 'sensible', 'sensual'], answer: 0, explain: 'sensible = rozumný. A classic false friend!' },
      { q: 'A small car is more ___. It uses less petrol.', options: ['economical', 'economic', 'economy'], answer: 0, explain: 'economical = saves money · economic = about the economy.' },
    ],
  },

  /* ---------- word formation ---------- */
  'word-formation-b2-gap': {
    type: 'gap', level: 'B2', pack: 'Word formation: suffixes', area: V,
    title: 'decide → decision, help → helpful',
    description: 'Make a new word from the word in brackets.',
    instructions: 'Change the word in brackets so it fits the sentence.',
    items: [
      { text: 'Her ___ to leave surprised everyone. (decide)', answer: 'decision' },
      { text: 'The hotel staff were very ___. (help)', answer: 'helpful' },
      { text: 'We need more ___ about the course. (inform)', answer: 'information' },
      { text: "It's ___ to drive without a seat belt. (danger)", answer: 'dangerous' },
      { text: 'The ___ of the new hospital took two years. (construct)', answer: 'construction' },
      { text: 'He was ___ for the job. He had no experience. (suitable)', answer: 'unsuitable', hint: 'a negative prefix' },
      { text: 'Thank you for your ___. (patient)', answer: 'patience' },
      { text: 'She spoke very ___ about her childhood. (emotion)', answer: 'emotionally' },
      { text: 'The ___ between the two cities is 200 km. (distant)', answer: 'distance' },
      { text: 'There is a ___ of nurses in many hospitals. (short)', answer: 'shortage' },
    ],
  },

  /* ---------- environment ---------- */
  'environment-b2-match': {
    type: 'match', level: 'B2', pack: 'The environment (B2)', area: V,
    title: 'Environment words',
    description: 'carbon footprint, drought, renewable energy, landfill…',
    pairs: [
      ['carbon footprint', 'how much CO₂ your life produces'],
      ['renewable energy', 'power from the sun, wind or water'],
      ['endangered species', 'animals that may soon disappear'],
      ['deforestation', 'cutting down forests'],
      ['landfill', 'a place where rubbish is buried'],
      ['emissions', 'gases that cars and factories send into the air'],
      ['drought', 'a long time with no rain'],
      ['biodegradable', 'it breaks down naturally'],
    ],
  },

  /* ---------- health ---------- */
  'health-b2-gap': {
    type: 'gap', level: 'B2', pack: 'Health and medicine (B2)', area: V,
    title: 'At the doctor’s: prescription, sprained, recover',
    description: 'Words for illness, injuries and getting better.',
    instructions: 'Write one word. The hint helps.',
    items: [
      { text: "I think I've ___ a cold. My nose is running.", answer: 'caught', hint: 'past participle of catch' },
      { text: 'She had to have an ___ on her knee.', answer: 'operation', hint: 'a surgeon does it' },
      { text: 'The doctor gave me a ___ for antibiotics.', answer: 'prescription', hint: 'the paper you take to the pharmacy' },
      { text: 'He ___ his ankle playing football.', answer: ['sprained', 'twisted'], hint: 'hurt it by turning it badly' },
      { text: "Wash the cut so it doesn't get ___.", answer: 'infected', hint: 'bacteria get in' },
      { text: "I'm ___ to cats. I start sneezing.", answer: 'allergic' },
      { text: 'After the flu, it took me two weeks to ___.', answer: 'recover', hint: 'get better' },
      { text: 'Take two of these ___ three times a day.', answer: ['tablets', 'pills'] },
      { text: 'She fainted and was taken to hospital in an ___.', answer: 'ambulance' },
    ],
  },

  /* ---------- phrasal verbs with get and take ---------- */
  'phrasal-get-take-b2-match': {
    type: 'match', level: 'B2', pack: 'Phrasal verbs for work and life (B2)', area: V,
    title: 'Phrasal verbs with get and take',
    description: 'get by, get away with, take after, take up…',
    pairs: [
      ['get along with', 'have a good relationship with'],
      ['get away with', 'do something wrong and not be punished'],
      ['get by', 'have just enough money to live'],
      ['get round to', 'finally find time to do something'],
      ['get through', 'survive a difficult time'],
      ['take up', 'start a new hobby'],
      ['take after', 'look or act like a parent'],
      ['take over', 'take control of a company'],
      ['take off', '(a plane) leave the ground'],
    ],
  },

  /* ---------- compound adjectives ---------- */
  'compound-adj-b2-gap': {
    type: 'gap', level: 'B2', pack: 'Compound adjectives: open-minded, well-paid', area: V,
    title: 'open-minded, time-consuming, well-known',
    description: 'Two words, one adjective.',
    instructions: 'Write the missing part of the adjective.',
    items: [
      { text: "She's very ___-minded. She listens to new ideas.", answer: 'open' },
      { text: 'Filling in all these forms is very time-___.', answer: 'consuming' },
      { text: "He's a ___-known actor. Everyone knows him.", answer: 'well' },
      { text: "I'm ___-sighted, so I need glasses to see the board.", answer: ['short', 'near'] },
      { text: "It's a ___-paid job. I earn very little.", answer: ['badly', 'poorly', 'low'] },
      { text: 'Their children are very ___-behaved. They are always polite.', answer: 'well' },
      { text: "She's very ___-going. Nothing stresses her.", answer: 'easy' },
      { text: 'It was a ___-minute decision. We booked the night before.', answer: 'last' },
      { text: 'We bought a ___-hand car. It was much cheaper.', answer: 'second' },
    ],
  },

  /* =================================== C1 =================================== */

  /* ---------- modals in the past (C1) ---------- */
  'modals-past-c1-quiz': {
    type: 'quiz', level: 'C1', pack: "needn't have, should have, would have", area: G,
    title: "needn't have or didn't need to?",
    description: "needn't have done = you did it, but it wasn't necessary. didn't need to = it wasn't necessary (so you probably didn't).",
    items: [
      { q: 'I ___ cooked. They had already eaten.', options: ["needn't have", "didn't need to", "mustn't have"], answer: 0, explain: 'I cooked, but it was not necessary.' },
      { q: 'I ___ take a taxi, because Petr gave me a lift.', options: ["didn't need to", "needn't have", "mustn't"], answer: 0, explain: 'It wasn’t necessary, so I didn’t take one.' },
      { q: 'You ___ told me! I would have helped.', options: ['should have', 'must have', "needn't have"], answer: 0 },
      { q: 'I ___ come to the party, but I was ill.', options: ['would have', 'will have', 'must have'], answer: 0 },
      { q: 'She ___ been badly hurt. Luckily, she was wearing a helmet.', options: ['could have', 'must have', 'should have'], answer: 0, explain: 'could have = it was possible, but it didn’t happen.' },
      { q: "He ___ forgotten. He's never late.", options: ['must have', 'should have', "needn't have"], answer: 0 },
      { q: 'They ___ have arrived by now. The plane landed an hour ago.', options: ['should', "needn't", "can't"], answer: 0, explain: 'should have = I expect it is true.' },
      { q: 'We ___ have left earlier. We missed the start.', options: ['ought to', 'can', 'must'], answer: 0 },
    ],
  },

  /* ---------- future forms (C1) ---------- */
  'future-c1-quiz': {
    type: 'quiz', level: 'C1', pack: 'Future: be about to, be due to, be bound to', area: G,
    title: 'about to, due to, bound to, on the verge of',
    description: 'More ways to talk about the future than will and going to.',
    items: [
      { q: 'Hurry up! The train is ___ leave.', options: ['about to', 'due for', 'bound for'], answer: 0, explain: 'be about to = in a moment.' },
      { q: 'The new law is ___ to come into force in January.', options: ['due', 'about', 'verge'], answer: 0, explain: 'be due to = planned for a time.' },
      { q: 'The company is on the ___ of bankruptcy.', options: ['verge', 'line', 'side'], answer: 0, explain: 'on the verge of + noun / -ing = very close to.' },
      { q: "Don't worry, you're ___ to pass. You've studied so hard.", options: ['bound', 'due', 'about'], answer: 0, explain: 'be bound to = it is sure to happen.' },
      { q: 'I was ___ the point of giving up when I finally found the answer.', options: ['on', 'by', 'in'], answer: 0 },
      { q: 'Prices are ___ to rise again next year, experts say.', options: ['set', 'about', 'verge'], answer: 0, explain: 'be set to = expected to (typical in the news).' },
      { q: 'The President ___ visit Prague next month.', options: ['is to', 'is about', 'is verging'], answer: 0, explain: 'be to + verb = a formal, official plan.' },
      { q: 'By 2030, I ___ here for twenty years.', options: ['will have lived', 'will live', 'am living'], answer: 0 },
      { q: 'This time next week I ___ on a beach in Croatia.', options: ['will be lying', 'will lie', 'lie'], answer: 0 },
    ],
  },

  /* ---------- formal conditionals (C1) ---------- */
  'formal-conditionals-c1-gap': {
    type: 'gap', level: 'C1', pack: 'Formal conditionals: Had I known, Should you…', area: G,
    title: 'Should you need help… / Were it not for…',
    description: 'Conditionals without if: Had I known… Should you need… Were I you… But for…',
    instructions: 'Write one word.',
    items: [
      { text: '___ you need any help, just call me.', answer: 'Should' },
      { text: '___ I known about the problem, I would have fixed it.', answer: 'Had' },
      { text: '___ I in your position, I would accept the offer.', answer: 'Were' },
      { text: '___ for your help, I would never have finished.', answer: 'But', explain: 'But for = without.' },
      { text: '___ it not for the rain, we would be sitting outside now.', answer: 'Were' },
      { text: '___ the weather be bad, the concert will move indoors.', answer: 'Should' },
      { text: 'Take a map; ___ you might get lost.', answer: 'otherwise' },
      { text: '___ you won the lottery, what would you do first?', answer: ['Supposing', 'Suppose', 'If'] },
      { text: '___ he not missed the bus, he would have got the job.', answer: 'Had' },
    ],
  },
  'formal-conditionals-c1-order': {
    type: 'order', level: 'C1', pack: 'Formal conditionals: Had I known, Should you…', area: G,
    title: 'Formal conditionals: build it',
    description: 'Put the words in order.',
    items: [
      { text: 'Should you have any questions, please ask.', hint: 'Kdybyste měli nějaké otázky, zeptejte se.' },
      { text: 'Were I you, I would say no.', hint: 'Být tebou, řekl bych ne.' },
      { text: 'Had it not been for her, we would have lost.', hint: 'Nebýt jí, prohráli bychom.' },
      { text: 'Should anything go wrong, call me immediately.', hint: 'Kdyby se cokoli pokazilo, hned mi zavolej.' },
      { text: 'Had we left earlier, we would have caught the train.', hint: 'Kdybychom vyrazili dřív, stihli bychom vlak.' },
    ],
  },

  /* ---------- unreal past: it's time, as if, wish (C1) ---------- */
  'unreal-past-c1-quiz': {
    type: 'quiz', level: 'C1', pack: "It's time we went, as if, I wish", area: G,
    title: "It's high time we went · as if he were the boss",
    description: 'Past forms that talk about now: it’s time, as if, if only, suppose, suggest that…',
    items: [
      { q: "It's high time we ___ home.", options: ['went', 'go', 'will go'], answer: 0, explain: "It's (high) time + past simple." },
      { q: 'The doctor suggested that he ___ less salt.', options: ['eat', 'will eat', 'ate'], answer: 0, explain: 'suggest / insist / recommend that + base form (formal).' },
      { q: 'He talks as if he ___ the boss.', options: ['were', 'is being', 'will be'], answer: 0 },
      { q: 'It is essential that every student ___ the form.', options: ['sign', 'signed', 'will sign'], answer: 0 },
      { q: 'If only I ___ more time!', options: ['had', 'have', 'will have'], answer: 0 },
      { q: 'I wish you ___ stop interrupting me.', options: ['would', 'will', 'did'], answer: 0, explain: 'wish + would = this annoys me.' },
      { q: 'I wish I ___ to the party. Everyone says it was great.', options: ['had gone', 'went', 'would go'], answer: 0 },
      { q: 'Suppose he ___ the truth. What would you do?', options: ['knew', 'knows', 'will know'], answer: 0 },
      { q: "It's about time you ___ a job.", options: ['got', 'get', 'will get'], answer: 0 },
    ],
  },

  /* ---------- concession (C1) ---------- */
  'concession-c1-gap': {
    type: 'gap', level: 'C1', pack: 'Contrast: albeit, much as, however hard', area: G,
    title: 'albeit, much as, however hard, strange as it may seem',
    description: 'Advanced ways to say although.',
    instructions: 'Write one word.',
    items: [
      { text: "___ hard I try, I can't remember her name.", answer: 'However', explain: 'However + adjective / adverb = it doesn’t matter how.' },
      { text: "___ as I like him, I don't trust him.", answer: 'Much', explain: 'Much as = although (with like, love, admire…).' },
      { text: 'It was a good result, ___ not a perfect one.', answer: 'albeit', explain: 'albeit = although (formal, before an adjective or noun).' },
      { text: 'My brother loves sport, ___ I prefer reading.', answer: ['whereas', 'while', 'whilst', 'but'] },
      { text: "The hotel was expensive. ___, we enjoyed every minute.", answer: ['Nevertheless', 'Nonetheless', 'Still'] },
      { text: '___ having no experience, she got the job.', answer: 'Despite' },
      { text: 'Tired ___ he was, he kept working.', answer: ['as', 'though'], explain: 'Adjective + as + subject + verb = although he was tired.' },
      { text: "The plan is risky. It is, ___, our best option.", answer: ['nevertheless', 'nonetheless', 'however'] },
      { text: "Strange ___ it may seem, I've never seen the sea.", answer: ['as', 'though'] },
    ],
  },

  /* ---------- intensifying collocations (C1) ---------- */
  'intensifiers-c1-quiz': {
    type: 'quiz', level: 'C1', pack: 'Strong collocations (C1)', area: V,
    title: 'bitterly disappointed, utterly ridiculous, sorely missed',
    description: 'Which adverb goes with which adjective? Native speakers choose these without thinking.',
    items: [
      { q: 'I was ___ disappointed with the result.', options: ['bitterly', 'heavily', 'strongly'], answer: 0 },
      { q: "That's ___ ridiculous!", options: ['utterly', 'highly', 'deeply'], answer: 0 },
      { q: 'I was ___ moved by her speech.', options: ['deeply', 'bitterly', 'strongly'], answer: 0 },
      { q: 'This restaurant comes ___ recommended.', options: ['highly', 'deeply', 'strongly'], answer: 0 },
      { q: "I'm ___ aware of the risks.", options: ['fully', 'heavily', 'bitterly'], answer: 0 },
      { q: 'The internet was ___ slow today.', options: ['painfully', 'deeply', 'highly'], answer: 0 },
      { q: 'I would ___ advise you to see a lawyer.', options: ['strongly', 'highly', 'deeply'], answer: 0 },
      { q: 'He will be ___ missed by all his colleagues.', options: ['sorely', 'heavily', 'highly'], answer: 0 },
      { q: "It's ___ unlikely that she'll come.", options: ['highly', 'deeply', 'heavily'], answer: 0 },
      { q: 'People are ___ divided on this issue.', options: ['deeply', 'fully', 'highly'], answer: 0 },
    ],
  },

  /* ---------- idioms (C1) ---------- */
  'idioms-c1-match': {
    type: 'match', level: 'C1', pack: 'Idioms (C1)', area: V,
    title: 'bite the bullet, sit on the fence…',
    description: 'Idioms you hear at work and in the news.',
    pairs: [
      ['bite the bullet', 'do something unpleasant you can’t avoid'],
      ['a blessing in disguise', 'something bad that turns out to be good'],
      ['cut corners', 'do something cheaply or badly to save time'],
      ['the elephant in the room', 'a big problem nobody talks about'],
      ['sit on the fence', 'refuse to choose a side'],
      ['a far cry from', 'very different from'],
      ['go the extra mile', 'do more than you have to'],
      ['jump on the bandwagon', 'do something because it is popular'],
      ['beat around the bush', 'avoid saying something directly'],
    ],
  },

  /* ---------- phrasal verbs (C1) ---------- */
  'phrasal-c1-gap': {
    type: 'gap', level: 'C1', pack: 'Phrasal verbs (C1)', area: V,
    title: 'iron out, fall through, play down, stem from',
    description: 'Phrasal verbs from work, the news and serious conversation.',
    instructions: 'Write one word. The hint gives the meaning.',
    items: [
      { text: 'We need to ___ out a few problems before the launch.', answer: 'iron', hint: 'solve small problems' },
      { text: 'The deal ___ through at the last minute.', answer: 'fell', hint: 'failed, didn’t happen' },
      { text: 'I must brush ___ on my German before the trip.', answer: 'up', hint: 'practise and improve' },
      { text: 'Most of his problems stem ___ his childhood.', answer: 'from', hint: '= have their origin in' },
      { text: 'The government tried to play ___ the crisis.', answer: 'down', hint: 'make it seem less important' },
      { text: "The film didn't live ___ to my expectations.", answer: 'up', hint: 'was not as good as I hoped' },
      { text: 'The report glossed ___ the most serious mistakes.', answer: 'over', hint: 'treated them as unimportant' },
      { text: 'What brought ___ the change in his attitude?', answer: 'about', hint: 'caused' },
      { text: 'She came ___ with a brilliant solution.', answer: 'up', hint: 'thought of' },
    ],
  },

  /* ---------- precise verbs (C1) ---------- */
  'precise-verbs-c1-quiz': {
    type: 'quiz', level: 'C1', pack: 'Precise verbs: glance, stroll, mutter', area: V,
    title: 'glance or stare? stroll or limp?',
    description: 'Instead of look, walk and say: the exact verb.',
    items: [
      { q: 'She ___ at her watch and hurried out.', options: ['glanced', 'stared', 'gazed'], answer: 0, explain: 'glance = a quick look.' },
      { q: 'He ___ at the stranger for so long that it got awkward.', options: ['stared', 'glanced', 'glimpsed'], answer: 0, explain: 'stare = look for a long time, often rudely.' },
      { q: 'I only caught a ___ of the singer before she left.', options: ['glimpse', 'glance', 'stare'], answer: 0, explain: 'catch a glimpse = see for a very short moment.' },
      { q: 'We ___ along the beach, enjoying the sunset.', options: ['strolled', 'marched', 'rushed'], answer: 0, explain: 'stroll = walk slowly, for pleasure.' },
      { q: 'After the accident, he ___ to the car on his bad leg.', options: ['limped', 'strolled', 'strode'], answer: 0 },
      { q: "'I don't care,' he ___ so quietly that nobody heard.", options: ['muttered', 'shouted', 'announced'], answer: 0 },
      { q: 'The children ___ at the funny dog.', options: ['giggled', 'sobbed', 'sighed'], answer: 0 },
      { q: 'He ___ with relief when the exam was over.', options: ['sighed', 'giggled', 'whispered'], answer: 0 },
      { q: 'She ___ into the room, full of confidence.', options: ['strode', 'crept', 'limped'], answer: 0, explain: 'stride = walk with long, confident steps.' },
    ],
  },

  /* ---------- verb + preposition + -ing (C1) ---------- */
  'verb-patterns-c1-gap': {
    type: 'gap', level: 'C1', pack: 'Words + prepositions', area: G,
    title: 'object to doing, insist on doing, deter from doing',
    description: 'Verb or adjective + preposition + -ing.',
    instructions: 'Write the preposition.',
    items: [
      { text: 'I object ___ being treated like a child.', answer: 'to' },
      { text: "She's accustomed ___ working long hours.", answer: 'to' },
      { text: 'He insisted ___ paying for dinner.', answer: 'on' },
      { text: 'They finally succeeded ___ finding a flat.', answer: 'in' },
      { text: 'High prices deter young people ___ buying houses.', answer: 'from' },
      { text: "I'm looking forward ___ hearing from you.", answer: 'to' },
      { text: 'She was accused ___ lying to the police.', answer: 'of' },
      { text: 'Nothing will prevent me ___ going.', answer: 'from' },
      { text: 'He apologised ___ being late.', answer: 'for' },
      { text: 'They congratulated her ___ winning the award.', answer: 'on' },
    ],
  },

  /* ---------- ellipsis and substitution (C1) ---------- */
  'ellipsis-c1-quiz': {
    type: 'quiz', level: 'C1', pack: 'Short answers: I hope so, Neither do I', area: G,
    title: "I hope not · So have I · I had to",
    description: 'Don’t repeat the whole sentence: use so, not, neither, to or an auxiliary.',
    items: [
      { q: "'Will it rain tomorrow?' 'I hope ___.'", options: ['not', 'no', "don't"], answer: 0 },
      { q: "'Is he coming?' 'I think ___.'", options: ['so', 'it', 'that'], answer: 0 },
      { q: "'I don't like horror films.' '___ do I.'", options: ['Neither', 'So', 'Either'], answer: 0 },
      { q: "'I've finished.' '___ have I.'", options: ['So', 'Neither', 'Too'], answer: 0 },
      { q: "I didn't want to go, but I had ___.", options: ['to', 'it', 'so'], answer: 0 },
      { q: "Are you free on Friday? If ___, let's meet.", options: ['so', 'yes', 'it'], answer: 0 },
      { q: 'He said he would call, but he ___.', options: ["didn't", "didn't call it", "wasn't"], answer: 0 },
      { q: "'Have you lost your keys again?' 'I'm afraid ___.'", options: ['so', 'yes', 'it'], answer: 0 },
    ],
  },

  /* ---------- academic verbs (C1) ---------- */
  'academic-c1-match': {
    type: 'match', level: 'C1', pack: 'Formal or informal?', area: V,
    title: 'Academic verbs: assess, enhance, undermine',
    description: 'Verbs for reports, essays and serious discussion.',
    pairs: [
      ['assess', 'judge how good or important something is'],
      ['enhance', 'make better'],
      ['undermine', 'make weaker, little by little'],
      ['allocate', 'give money or time for a purpose'],
      ['advocate', 'publicly support an idea'],
      ['implement', 'put a plan into action'],
      ['derive from', 'come from'],
      ['constitute', 'be or form something'],
      ['substantiate', 'prove with evidence'],
    ],
  },

  /* ---------- word formation (C1) ---------- */
  'word-formation-c1-gap': {
    type: 'gap', level: 'C1', pack: 'Word formation: suffixes', area: V,
    title: 'fail → failure, refuse → refusal',
    description: 'Harder word formation: nouns, negative prefixes and adverbs.',
    instructions: 'Change the word in brackets so it fits the sentence.',
    items: [
      { text: 'The ___ of the plan surprised nobody. (fail)', answer: 'failure' },
      { text: 'His ___ to admit mistakes is the real problem. (refuse)', answer: 'refusal' },
      { text: 'There is a growing ___ that we need to change. (aware)', answer: 'awareness' },
      { text: 'The new rules are completely ___. Nobody can follow them. (practice)', answer: 'impractical' },
      { text: 'She is famous for her ___. (generous)', answer: 'generosity' },
      { text: 'The ___ of the factory will cost 300 jobs. (close)', answer: 'closure' },
      { text: 'The difference is statistically ___. (signify)', answer: ['significant', 'insignificant'] },
      { text: 'We need to ___ the whole process. (simple)', answer: 'simplify' },
      { text: 'The film was ___ long. I almost left. (bear)', answer: 'unbearably' },
      { text: 'They have very different opinions; the ___ is huge. (diverge)', answer: 'divergence' },
    ],
  },

  /* ---------- hedging (C1) ---------- */
  'hedging-c1-quiz': {
    type: 'quiz', level: 'C1', pack: 'Hedging: It would appear that…', area: V,
    title: 'It would appear that… · arguably · to some extent',
    description: 'Careful language: say what you think without sounding too sure.',
    items: [
      { q: 'It ___ that the plan has failed.', options: ['would appear', 'appears to', 'is appearing'], answer: 0 },
      { q: 'Young people ___ to spend more time online.', options: ['tend', 'are tending', 'tending'], answer: 0 },
      { q: 'This is ___ the best film of the decade.', options: ['arguably', 'arguing', 'argued'], answer: 0, explain: 'arguably = you could say this (and I think it’s true).' },
      { q: 'The results ___ that the drug works.', options: ['suggest', 'are suggesting to', 'suggests'], answer: 0 },
      { q: 'There ___ to be a problem with your order.', options: ['seems', 'seem', 'is seeming'], answer: 0 },
      { q: 'It is ___ that prices will fall this year.', options: ['unlikely', 'unlike', 'unlikelihood'], answer: 0 },
      { q: '___ speaking, the project was a success.', options: ['Broadly', 'Broad', 'Broaden'], answer: 0 },
      { q: 'To some ___, I agree with you.', options: ['extent', 'extend', 'extension'], answer: 0 },
      { q: 'This may ___ be true in some cases.', options: ['well', 'good', 'much'], answer: 0, explain: 'may well = it is quite possible.' },
    ],
  },
};
Object.assign(window.EXERCISES = window.EXERCISES || {}, ADD);
})();
