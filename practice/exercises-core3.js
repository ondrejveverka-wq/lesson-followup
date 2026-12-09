/* Core syllabus B1–B2, part 2: deduction, narrative tenses and the big vocabulary topics
   (topic list after English Vocabulary in Use; all sentences written for this site). Added 4 Dec 2026. */
(function () {
const G = 'grammar', V = 'vocab';
const ADD = {
  /* ---------- B1 · must / might / can't (present) ---------- */
  'deduction-quiz-b1': {
    type: 'quiz', level: 'B1', pack: "must, might, can't: guessing", area: G,
    title: "He must be tired / She can't be at home",
    description: 'must = I am sure it is true. can\'t = I am sure it is not. might = maybe.',
    items: [
      { q: "He's worked 12 hours today. He ___ be tired.", options: ['must', "can't", 'might not'], answer: 0 },
      { q: "She ___ be at home. Her car isn't there.", options: ['must', "can't", 'has to'], answer: 1, explain: "The opposite of must (sure) is can't, not mustn't." },
      { q: "Take an umbrella. It ___ rain later.", options: ['must', 'might', "can't"], answer: 1 },
      { q: 'Someone is at the door. It ___ be the postman – he always comes at ten.', options: ['must', "can't", 'mustn\'t'], answer: 0 },
      { q: "That ___ be true! It's impossible.", options: ["mustn't", "can't", 'might'], answer: 1 },
      { q: "I'm not sure where Jana is. She ___ be in the gym.", options: ['could', 'must', "can't"], answer: 0, explain: 'could / might / may = maybe.' },
      { q: "You've just eaten a big lunch. You ___ be hungry!", options: ["can't", 'must', 'might'], answer: 0 },
      { q: "They're speaking Portuguese. They ___ be from Brazil or Portugal.", options: ['might', "can't", 'have to'], answer: 0 },
    ],
  },

  /* ---------- B2 · narrative tenses ---------- */
  'narrative-gap-b2': {
    type: 'gap', level: 'B2', pack: 'Narrative tenses: telling a story', area: G,
    title: 'Tell the story: past simple, continuous, perfect',
    description: 'When I arrived, the party had started and everyone was dancing.',
    instructions: 'Write the verb in the right past tense.',
    items: [
      { text: 'It ___ when I left the house. (rain)', answer: 'was raining', hint: 'background → past continuous' },
      { text: "When I got to the station, the train ___. I missed it. (already / leave)", answer: 'had already left', hint: 'earlier past → past perfect' },
      { text: 'While I was waiting, I ___ an old friend. (see)', answer: 'saw' },
      { text: "We ___ for an hour when the bus finally came. (wait)", answer: ['had been waiting', 'had waited'] },
      { text: "I ___ him for years, so I didn't recognise him at first. (not see)", answer: ["hadn't seen", 'had not seen'] },
      { text: 'He ___ a red jacket and a big smile. (wear)', answer: 'was wearing' },
      { text: 'We ___ a coffee and talked for hours. (have)', answer: 'had' },
      { text: "When I got home, I realised I ___ my keys at the café. (leave)", answer: 'had left' },
      { text: 'Luckily, my flatmate ___ TV, so he let me in. (watch)', answer: 'was watching' },
      { text: "By midnight I ___ the whole story to three people. (tell)", answer: 'had told' },
    ],
  },

  /* ---------- B2 · past deduction ---------- */
  'deduction-past-quiz-b2': {
    type: 'quiz', level: 'B2', pack: "must, might, can't: guessing", area: G,
    title: 'must have, might have, can\'t have',
    description: 'Guessing about the past.',
    items: [
      { q: "The ground is wet. It ___ rained in the night.", options: ['must have', "can't have", 'should have'], answer: 0 },
      { q: "She ___ seen me. She didn't say hello.", options: ["can't have", "mustn't have", 'must'], answer: 0 },
      { q: "I can't find my wallet. I ___ left it in the taxi.", options: ['might have', 'must', 'can have'], answer: 0 },
      { q: "He passed without studying? He ___ cheated!", options: ['must have', 'can\'t have', 'should'], answer: 0 },
      { q: 'You ___ told me! I would have helped. (criticism)', options: ['should have', 'must have', 'might'], answer: 0, explain: 'should have = it was a good idea, but you didn\'t.' },
      { q: "They ___ got lost – they have GPS.", options: ["can't have", 'must have', 'might'], answer: 0 },
    ],
  },

  /* ---------- B1 vocab · work ---------- */
  'work-match-b1': {
    type: 'match', level: 'B1', pack: 'Work and jobs (B1)', area: V,
    title: 'Talking about work',
    description: 'salary, apply, resign, colleague…',
    instructions: 'Tap the word, then the meaning.',
    pairs: [
      ['salary', 'money you get every month'],
      ['apply for a job', 'send your CV and ask for the job'],
      ['resign', 'leave your job (your decision)'],
      ['be fired', 'lose your job (their decision)'],
      ['colleague', 'a person you work with'],
      ['overtime', 'extra hours after normal work'],
      ['promotion', 'a better position at work'],
      ['deadline', 'the last day to finish something'],
    ],
  },
  'work-gap-b1': {
    type: 'gap', level: 'B1', pack: 'Work and jobs (B1)', area: V,
    title: 'Work: fill the gap',
    description: 'Words and phrases about jobs.',
    instructions: 'Write the missing word.',
    items: [
      { text: "I'm going to ___ for a job at the new hotel.", answer: 'apply' },
      { text: 'She got a ___ and now she is the team leader.', answer: 'promotion' },
      { text: "We have to finish the project by Friday. That's the ___.", answer: 'deadline' },
      { text: 'He works ___ time: only mornings.', answer: 'part', hint: 'only some hours, not the whole day' },
      { text: 'My job is great, but the ___ is low. (money)', answer: ['salary', 'pay'] },
      { text: 'She was ___ because she was always late.', answer: ['fired', 'sacked', 'dismissed'] },
      { text: 'I work from home, so I don\'t have to ___ every day. (travel to work)', answer: 'commute' },
      { text: "I'm self-___. I have my own company.", answer: 'employed' },
    ],
  },

  /* ---------- B1 vocab · relationships ---------- */
  'relationships-match-b1': {
    type: 'match', level: 'B1', pack: 'Relationships', area: V,
    title: 'Relationships: phrases',
    description: 'get on with, fall out, break up…',
    instructions: 'Tap the phrase, then the meaning.',
    pairs: [
      ['get on well with', 'have a good relationship'],
      ['fall out with', 'have an argument and stop talking'],
      ['break up', 'end a relationship'],
      ['go out with', 'be in a relationship with'],
      ['fall in love', 'start to love somebody'],
      ['get engaged', 'agree to marry'],
      ['make up', 'become friends again'],
      ['look after', 'take care of'],
    ],
  },

  /* ---------- A2/B1 vocab · describing people ---------- */
  'appearance-sort': {
    type: 'sort', level: 'A2', pack: 'Describing people: appearance', area: V,
    title: 'Hair, body or face?',
    description: 'curly, slim, freckles, bald…',
    instructions: 'Drag each word into the right box (or tap it, then the box).',
    categories: [
      { name: 'Hair', items: ['curly', 'straight', 'blonde', 'bald', 'ponytail', 'wavy'] },
      { name: 'Body', items: ['slim', 'tall', 'overweight', 'well-built', 'short', 'skinny'] },
      { name: 'Face', items: ['freckles', 'a beard', 'wrinkles', 'a moustache', 'dimples', 'a scar'] },
    ],
  },
  'appearance-quiz': {
    type: 'quiz', level: 'B1', pack: 'Describing people: appearance', area: V,
    title: 'What does he look like?',
    description: 'look like, be like, like – three different questions.',
    items: [
      { q: '"What does she look like?" asks about…', options: ['her appearance', 'her personality', 'her hobbies'], answer: 0 },
      { q: '"What is she like?" asks about…', options: ['her appearance', 'her personality (mostly)', 'what she likes'], answer: 1 },
      { q: '"What does she like?" asks about…', options: ['what she enjoys', 'her face', 'her character'], answer: 0 },
      { q: 'He has ___ hair.', options: ['a long', 'long', 'longs'], answer: 1, explain: 'hair is uncountable: long hair, not a long hair.' },
      { q: "She's in her ___.", options: ['thirties', 'thirty', 'thirty years'], answer: 0, explain: 'She is about 30–39.' },
      { q: 'Polite word for "fat":', options: ['overweight / a bit big', 'thick', 'heavy man'], answer: 0 },
      { q: 'He ___ like his father.', options: ['looks', 'sees', 'watches'], answer: 0 },
      { q: 'Correct order:', options: ['long black straight hair', 'black long straight hair'], answer: 0, explain: 'size/length → shape → colour (often: long straight black hair).' },
    ],
  },

  /* ---------- B1 vocab · travel and holidays ---------- */
  'travel-quiz-b1': {
    type: 'quiz', level: 'B1', pack: 'Travel and holidays (B1)', area: V,
    title: 'travel, trip or journey?',
    description: 'And other travel words people mix up.',
    items: [
      { q: 'How was your ___ to London? (the whole holiday)', options: ['trip', 'travel', 'journey'], answer: 0, explain: 'trip = going somewhere and coming back.' },
      { q: 'The ___ from Prague to Vienna takes four hours.', options: ['travel', 'journey', 'trip'], answer: 1, explain: 'journey = going from A to B.' },
      { q: 'I love ___. (the activity in general)', options: ['travelling', 'travel', 'trips'], answer: 0, explain: 'travel is mostly a verb or uncountable; "a travel" is wrong.' },
      { q: 'We ___ a room with a sea view.', options: ['booked', 'reserved for', 'ordered'], answer: 0 },
      { q: 'The flight was ___, so we waited three hours.', options: ['delayed', 'late off', 'postponed off'], answer: 0 },
      { q: 'Your bags are your ___.', options: ['luggage', 'luggages', 'baggages'], answer: 0, explain: 'luggage / baggage: uncountable.' },
      { q: 'Where do you show your passport?', options: ['at passport control', 'at the luggage', 'at the gate keeper'], answer: 0 },
      { q: '"Sightseeing" means…', options: ['visiting famous places', 'eye test', 'watching TV'], answer: 0 },
    ],
  },

  /* ---------- B2 vocab · crime ---------- */
  'crime-sort-b2': {
    type: 'sort', level: 'B2', pack: 'Crime and the law (B2)', area: V,
    title: 'Crime, criminal or punishment?',
    description: 'burglary, a shoplifter, a fine…',
    instructions: 'Drag each word into the right box (or tap it, then the box).',
    categories: [
      { name: 'Crime', items: ['burglary', 'fraud', 'shoplifting', 'kidnapping', 'vandalism'] },
      { name: 'Person', items: ['a burglar', 'a pickpocket', 'a witness', 'a suspect', 'a judge'] },
      { name: 'Punishment', items: ['a fine', 'community service', 'a prison sentence', 'a suspended sentence', 'a driving ban'] },
    ],
  },
  'crime-gap-b2': {
    type: 'gap', level: 'B2', pack: 'Crime and the law (B2)', area: V,
    title: 'Crime: verbs and collocations',
    description: 'commit a crime, be arrested, plead guilty…',
    instructions: 'Write the missing word.',
    items: [
      { text: 'He ___ a crime when he was only 16.', answer: 'committed', hint: 'not "did a crime"' },
      { text: 'The police ___ two men last night.', answer: 'arrested' },
      { text: 'She was ___ with theft. (officially accused)', answer: 'charged' },
      { text: 'He pleaded ___ and said sorry.', answer: 'guilty' },
      { text: 'The jury found her not guilty, so she was ___.', answer: 'acquitted', hint: 'osvobozena' },
      { text: 'He was ___ to five years in prison.', answer: 'sentenced' },
      { text: 'Someone ___ my bike! (take illegally)', answer: 'stole' },
      { text: 'They ___ a bank in the centre. (rob/steal?)', answer: 'robbed', hint: 'rob a place/person, steal a thing' },
    ],
  },

  /* ---------- B2 vocab · news and media ---------- */
  'media-match-b2': {
    type: 'match', level: 'B2', pack: 'News and media (B2)', area: V,
    title: 'News words',
    description: 'headline, biased, a source, clickbait…',
    instructions: 'Tap the word, then the meaning.',
    pairs: [
      ['headline', 'the title of a news story'],
      ['biased', 'not fair, showing one side'],
      ['a source', 'where information comes from'],
      ['clickbait', 'a title made just to get clicks'],
      ['go viral', 'spread very fast online'],
      ['a tabloid', 'a newspaper with gossip and big photos'],
      ['fake news', 'false stories made to look true'],
      ['a correspondent', 'a reporter in another place or country'],
    ],
  },

  /* ---------- C1 · discourse markers ---------- */
  'discourse-quiz-c1': {
    type: 'quiz', level: 'C1', pack: 'Discourse markers: mind you, as it happens', area: V,
    title: 'Mind you, as it happens, that said',
    description: 'Small phrases that make spoken English sound natural.',
    items: [
      { q: "The hotel was expensive. ___, the view was amazing.", options: ['Mind you', 'As a result', 'In addition'], answer: 0, explain: 'mind you = but remember (adds a contrast).' },
      { q: "Do you know any lawyers? – ___, my sister is one!", options: ['As it happens', 'In other words', 'Anyway'], answer: 0, explain: 'as it happens = by chance, actually.' },
      { q: "It's a great city. ___, I wouldn't want to live there.", options: ['That said', 'Therefore', 'For instance'], answer: 0 },
      { q: "So he lost his job, his car broke… ___, it was a bad week.", options: ['In short', 'On the contrary', 'Besides'], answer: 0 },
      { q: "I'm not tired. ___, I could go on all night!", options: ['On the contrary', 'Mind you', 'All in all'], answer: 0 },
      { q: "___, where was I? Oh yes, the party.", options: ['Anyway', 'Nevertheless', 'Hence'], answer: 0, explain: 'anyway = back to the main topic.' },
      { q: "He's not stupid. ___, he's very clever – just lazy.", options: ['If anything', 'As it happens', 'Even so'], answer: 0 },
      { q: "___, the plan worked better than we expected.", options: ['All in all', 'Mind you', 'Not to mention'], answer: 0 },
    ],
  },
};
Object.assign(window.EXERCISES, ADD);
})();
