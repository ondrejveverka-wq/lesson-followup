/* Vocabulary areas, so there is always something ready for a topic.
   Written for the site (not from a lesson pack). Czech words: Ondřej to check. Added 4 Dec 2026. */
(function () {
const ADD = {
  /* ---------- Daily routine ---------- */
  'routine-match': {
    type: 'match', level: 'A1', pack: 'Daily routine',
    title: 'My day: English – Czech',
    description: 'wake up, get dressed, have breakfast…',
    instructions: 'Tap the English, then the Czech.',
    pairs: [['wake up', 'probudit se'], ['get up', 'vstát'], ['get dressed', 'obléknout se'], ['have breakfast', 'snídat'], ['brush my teeth', 'čistit si zuby'], ['go to work', 'jít do práce'], ['have a shower', 'osprchovat se'], ['go to bed', 'jít spát']],
  },
  'routine-order': {
    type: 'order', level: 'A1', pack: 'Daily routine',
    title: 'My morning',
    description: 'Put the words in order.',
    items: [
      { text: 'I wake up at six.', alt: ["At six I wake up."], hint: 'Budím se v šest.' },
      { text: 'Then I have a shower.', hint: 'Pak se osprchuju.' },
      { text: 'I usually have coffee for breakfast.', alt: ["For breakfast I usually have coffee.", "I have coffee for breakfast usually."], hint: 'Ke snídani obvykle piju kávu.' },
      { text: 'I go to work by tram.', hint: 'Do práce jezdím tramvají.' },
      { text: 'She gets home at five.', hint: 'Domů přijde v pět.' },
    ],
  },
  'routine-wheel': {
    type: 'wheel', level: 'A1', pack: 'Daily routine',
    title: 'What time do you…?',
    description: 'Ask and answer about your day.',
    items: ['wake up', 'have breakfast', 'leave home', 'start work', 'have lunch', 'finish work', 'do sport', 'cook dinner', 'watch TV', 'go to bed', 'check your phone', 'go shopping'],
  },

  /* ---------- Weather ---------- */
  'weather-match': {
    type: 'match', level: 'A2', pack: 'Weather',
    title: 'Weather words',
    description: 'Match the word and the meaning.',
    pairs: [['sunny', 'the sun is shining'], ['foggy', 'you can\'t see far'], ['windy', 'the trees are moving'], ['freezing', 'very, very cold'], ['a storm', 'rain, wind and lightning'], ['humid', 'hot and wet air'], ['a shower', 'short rain'], ['boiling', 'very, very hot']],
  },
  'weather-gap': {
    type: 'gap', level: 'A2', pack: 'Weather',
    title: "What's the weather like?",
    description: 'Write the weather word.',
    items: [
      { text: 'Take an umbrella. It is ___ (rain).', answer: 'raining' },
      { text: "It's ___ today. Wear your sunglasses. (sun)", answer: 'sunny' },
      { text: "It's minus ten. It's ___!", answer: ['freezing', 'cold'] },
      { text: 'The weather ___ says it will snow tomorrow.', answer: 'forecast' },
      { text: 'There was thunder and ___ all night.', answer: 'lightning' },
      { text: "It's very ___ (cloud) today. No sun at all.", answer: 'cloudy' },
    ],
  },

  /* ---------- Clothes ---------- */
  'clothes-sort': {
    type: 'sort', level: 'A1', pack: 'Clothes',
    title: 'Summer or winter?',
    description: 'Which clothes for which season?',
    categories: [
      { name: 'Summer', items: ['shorts', 'sandals', 'a T-shirt', 'a sun hat', 'a swimsuit'] },
      { name: 'Winter', items: ['a scarf', 'gloves', 'boots', 'a coat', 'a hat'] },
    ],
  },
  'clothes-quiz': {
    type: 'quiz', level: 'A2', pack: 'Clothes',
    title: 'wear, put on, try on, take off',
    description: 'Clothes verbs.',
    items: [
      { q: 'Can I ___ these jeans? Where is the changing room?', options: ['try on', 'put on', 'wear'], answer: 0 },
      { q: 'It\'s cold. ___ your coat.', options: ['Put on', 'Fit', 'Dress'], answer: 0 },
      { q: 'She always ___ black.', options: ['wears', 'puts on', 'tries on'], answer: 0 },
      { q: 'Please ___ your shoes. The floor is clean.', options: ['take off', 'take out', 'put off'], answer: 0 },
      { q: 'This dress doesn\'t ___ me. It\'s too big.', options: ['fit', 'suit', 'wear'], answer: 0, explain: 'fit = the right size; suit = it looks good on you' },
      { q: 'Red really ___ you!', options: ['suits', 'fits', 'wears'], answer: 0 },
    ],
  },

  /* ---------- Feelings ---------- */
  'feelings-match': {
    type: 'match', level: 'A2', pack: 'Feelings and emotions',
    title: 'How do you feel?',
    description: 'Match the feeling and the situation.',
    pairs: [['nervous', 'before an exam'], ['proud', 'my child won a prize'], ['jealous', 'my friend has a better job'], ['relieved', 'the test was negative'], ['disappointed', 'my team lost'], ['embarrassed', 'I fell over in the street'], ['lonely', 'nobody calls me'], ['grateful', 'my neighbour helped me']],
  },
  'feelings-wheel': {
    type: 'wheel', level: 'B1', pack: 'Feelings and emotions',
    title: 'The last time I felt…',
    description: 'Tell a short story about the feeling.',
    items: ['proud', 'nervous', 'embarrassed', 'relieved', 'angry', 'surprised', 'disappointed', 'excited', 'jealous', 'grateful', 'stressed', 'confused'],
  },

  /* ---------- Personality ---------- */
  'personality-match': {
    type: 'match', level: 'B1', pack: 'Personality',
    title: 'What kind of person?',
    description: 'Match the adjective and the description.',
    pairs: [['generous', 'likes giving things to others'], ['stubborn', 'never changes their mind'], ['reliable', 'you can always count on them'], ['shy', 'quiet with new people'], ['bossy', 'tells everyone what to do'], ['lazy', "doesn't want to work"], ['honest', 'always tells the truth'], ['easy-going', 'relaxed, not easily upset']],
  },
  'personality-opposites': {
    type: 'memory', level: 'B1', pack: 'Personality',
    title: 'Personality opposites',
    description: 'Find the opposite pairs.',
    pairs: [['generous', 'mean'], ['polite', 'rude'], ['hard-working', 'lazy'], ['patient', 'impatient'], ['honest', 'dishonest'], ['outgoing', 'shy']],
  },

  /* ---------- Money ---------- */
  'money-gap': {
    type: 'gap', level: 'B1', pack: 'Money and banking',
    title: 'Money verbs',
    description: 'spend, save, lend, borrow, owe, afford…',
    items: [
      { text: "Can you ___ me 200 crowns? I'll pay you back tomorrow.", answer: 'lend' },
      { text: 'Can I ___ your pen?', answer: 'borrow' },
      { text: "I can't ___ a new car. It's too expensive.", answer: 'afford' },
      { text: 'I ___ him 500 crowns. I must pay him back.', answer: 'owe' },
      { text: 'We are ___ money for a holiday.', answer: 'saving' },
      { text: 'How much did you ___ on that jacket?', answer: 'spend' },
      { text: 'Can I pay by ___? I have no cash.', answer: 'card' },
      { text: 'Prices go up every year. That is ___.', answer: 'inflation' },
    ],
  },
  'money-match': {
    type: 'match', level: 'B1', pack: 'Money and banking',
    title: 'At the bank: English – Czech',
    description: 'Bank words.',
    pairs: [['a loan', 'půjčka'], ['a mortgage', 'hypotéka'], ['a bank account', 'bankovní účet'], ['interest', 'úrok'], ['a bill', 'účet (k zaplacení)'], ['a receipt', 'účtenka'], ['change', 'drobné'], ['a salary', 'plat']],
  },

  /* ---------- Technology ---------- */
  'tech-gap': {
    type: 'gap', level: 'A2', pack: 'Technology and computers',
    title: 'Computer verbs',
    description: 'download, log in, save, charge…',
    items: [
      { text: 'My phone is dead. I need to ___ it.', answer: 'charge' },
      { text: "Don't forget to ___ the file before you close it.", answer: 'save' },
      { text: 'Type your password to log ___.', answer: 'in' },
      { text: 'You can ___ the app for free.', answer: 'download' },
      { text: 'The computer is slow. Try to ___ it. (turn off and on again)', answer: 'restart' },
      { text: "I can't connect. The Wi-Fi is ___.", answer: 'down' },
      { text: 'Click on the ___ to open the website.', answer: 'link' },
    ],
  },
  'tech-wheel': {
    type: 'wheel', level: 'B1', pack: 'Technology and computers',
    title: 'Tech talk',
    description: 'Talk for one minute.',
    items: ['Your first phone', 'An app you love', 'An app you hate', 'Screen time: how much?', 'AI: good or bad?', 'Online shopping', 'Social media', 'A day without internet', 'Passwords', 'Robots at work', 'Gaming', 'Tech for old people'],
  },

  /* ---------- Environment ---------- */
  'environment-match': {
    type: 'match', level: 'B1', pack: 'Environment and nature',
    title: 'Environment words',
    description: 'Match the word and the meaning.',
    pairs: [['recycle', 'use old things to make new ones'], ['pollution', 'dirty air, water or land'], ['climate change', 'the world is getting warmer'], ['waste', 'things we throw away'], ['renewable energy', 'power from the sun or wind'], ['endangered', 'soon there may be none left'], ['a drought', 'a long time with no rain'], ['a flood', 'too much water on the land']],
  },
  'environment-wheel': {
    type: 'wheel', level: 'B1', pack: 'Environment and nature',
    title: 'Green or not?',
    description: 'What do you do? What should we do?',
    items: ['Plastic bags', 'Flying on holiday', 'Electric cars', 'Eating meat', 'Recycling at home', 'Fast fashion', 'Saving water', 'Public transport', 'Buying local food', 'Turning off lights', 'Second-hand things', 'Nuclear power'],
  },

  /* ---------- School and education ---------- */
  'education-quiz': {
    type: 'quiz', level: 'B1', pack: 'School and education',
    title: 'School words',
    description: 'Czech learners mix these up.',
    items: [
      { q: 'I ___ the exam! I got an A.', options: ['passed', 'made', 'did through'], answer: 0 },
      { q: 'She ___ the exam, so she must take it again.', options: ['failed', 'lost', 'missed'], answer: 0 },
      { q: 'Tomorrow I ___ an exam in maths.', options: ['have / take', 'write / make', 'pass / do'], answer: 0, explain: 'take an exam = dělat zkoušku; pass = udělat ji' },
      { q: 'He ___ economics at university.', options: ['studied', 'learned to', 'taught'], answer: 0 },
      { q: 'My teacher gave us a lot of ___.', options: ['homeworks', 'homework', 'home work'], answer: 1 },
      { q: 'Primary school = ___', options: ['základní škola', 'střední škola', 'vysoká škola'], answer: 0 },
      { q: 'She has a degree ___ law.', options: ['in', 'of', 'from'], answer: 0 },
    ],
  },

  /* ---------- Transport ---------- */
  'transport-sort': {
    type: 'sort', level: 'A2', pack: 'Transport and travel',
    title: 'get on or get in?',
    description: 'We get on big transport and get in small transport.',
    categories: [
      { name: 'get on / off', items: ['a bus', 'a train', 'a plane', 'a tram', 'a bike', 'a ship'] },
      { name: 'get in / out of', items: ['a car', 'a taxi', 'a small boat', 'a lift'] },
    ],
  },
  'transport-gap': {
    type: 'gap', level: 'A2', pack: 'Transport and travel',
    title: 'At the station',
    description: 'Travel words.',
    items: [
      { text: 'A ___ ticket is there and back.', answer: 'return' },
      { text: 'A ___ ticket is only there.', answer: ['single', 'one-way'] },
      { text: 'The train leaves from ___ 4.', answer: 'platform' },
      { text: "Sorry, I'm late. I ___ the bus.", answer: 'missed' },
      { text: 'We go to work ___ car.', answer: 'by' },
      { text: 'I walk to work. I go there ___ foot.', answer: 'on' },
      { text: 'The flight was ___ (late) by two hours.', answer: 'delayed' },
    ],
  },

  /* ---------- Sport and hobbies ---------- */
  'sport-sort': {
    type: 'sort', level: 'A2', pack: 'Sport and free time',
    title: 'play, go or do?',
    description: 'play football, go swimming, do yoga.',
    categories: [
      { name: 'play', items: ['football', 'tennis', 'chess', 'the guitar', 'volleyball'] },
      { name: 'go', items: ['swimming', 'skiing', 'running', 'fishing', 'cycling'] },
      { name: 'do', items: ['yoga', 'karate', 'exercise', 'gymnastics', 'sport'] },
    ],
  },
  'hobbies-wheel': {
    type: 'wheel', level: 'A2', pack: 'Sport and free time',
    title: 'Free time questions',
    description: 'Ask your partner. Ask one more question!',
    items: ['What do you do at the weekend?', 'Do you play any sport?', 'What did you do last Saturday?', 'What hobby do you want to try?', 'Do you like watching sport?', 'Are you a morning or evening person?', 'What do you do to relax?', 'Do you collect anything?', 'What was your hobby as a child?', 'Do you prefer books or films?'],
  },

  /* ---------- Health ---------- */
  'health-match': {
    type: 'match', level: 'A2', pack: 'Health: at the doctor\'s',
    title: "What's the matter?",
    description: 'Match the problem and the advice.',
    pairs: [["I've got a headache.", 'Take a painkiller.'], ["I've got a cough.", 'Drink hot tea with honey.'], ["I've got a temperature.", 'Stay in bed.'], ["I've got toothache.", 'Go to the dentist.'], ["I've cut my finger.", 'Put a plaster on it.'], ["I can't sleep.", "Don't drink coffee in the evening."]],
  },
  'health-gap': {
    type: 'gap', level: 'B1', pack: 'Health: at the doctor\'s',
    title: 'At the doctor\'s: fill the gap',
    description: 'symptoms, prescription, appointment…',
    items: [
      { text: "I'd like to make an ___ with Dr Novák.", answer: 'appointment' },
      { text: 'I took the ___ to the pharmacy and got my medicine.', answer: 'prescription' },
      { text: 'Take this medicine three times a ___.', answer: 'day' },
      { text: 'I feel ___ . I think I\'m going to be sick.', answer: ['sick', 'ill'] },
      { text: "I'm allergic ___ penicillin.", answer: 'to' },
      { text: 'My ankle is ___ . I can\'t walk. (swell)', answer: 'swollen' },
    ],
  },

  /* ---------- Collocations ---------- */
  'collocations-quiz': {
    type: 'quiz', level: 'B2', pack: 'Collocations',
    title: 'Which word goes with it?',
    description: 'Words that go together.',
    items: [
      { q: '___ a decision', options: ['make', 'do', 'take part'], answer: 0 },
      { q: '___ a mistake', options: ['do', 'make', 'have'], answer: 1 },
      { q: '___ attention', options: ['give', 'pay', 'take'], answer: 1 },
      { q: '___ a risk', options: ['take', 'make', 'do'], answer: 0 },
      { q: 'heavy ___', options: ['rain', 'wind', 'sun'], answer: 0 },
      { q: 'a ___ coffee', options: ['strong', 'powerful', 'heavy'], answer: 0 },
      { q: '___ a promise', options: ['keep', 'hold', 'stay'], answer: 0 },
      { q: '___ time', options: ['spend', 'pass by', 'use up'], answer: 0 },
      { q: 'highly ___', options: ['recommended', 'thanked', 'liked'], answer: 0 },
      { q: '___ an effort', options: ['make', 'do', 'give'], answer: 0 },
    ],
  },
};
Object.keys(ADD).forEach((k) => { ADD[k].area = 'vocab'; });
Object.assign(window.EXERCISES, ADD);
})();
