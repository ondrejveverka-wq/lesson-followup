/* Grammar for every level: one pack per grammar point, so there is always something ready.
   Written for the site (not from a lesson pack). Added 4 Dec 2026. */
(function () {
const ADD = {
  /* ---------- Yes, but only if… (answers with a condition) ---------- */
  'yes-but-wheel': {
    type: 'wheel', level: 'B1', pack: 'Yes, but only if…',
    title: 'Yes, but only if…',
    description: 'Spin a question. Say yes, but add a condition.',
    instructions: 'Spin. Answer: "Yes, as long as…", "Yes, but only if…", "Yes, provided that…" or "Yes, on condition that…". Then the other person can say: "Deal!" or "No way!"',
    items: [
      'Can I borrow your car?', 'Can I have a party at your flat?', 'Will you lend me 1,000 crowns?', 'Can I use your laptop?',
      'Can my dog stay with you?', 'Can I work from home on Friday?', 'Will you help me move?', 'Can I read your diary?',
      'Can we stay up late tonight?', 'Will you cook dinner tonight?', 'Can I wear your jacket?', 'Can I bring a friend?',
      'Will you come to the gym with me?', 'Can I have your Netflix password?', 'Can I leave work early?', 'Will you be my teammate?',
    ],
  },
  'yes-but-flip': {
    type: 'flip', level: 'B1', pack: 'Yes, but only if…',
    title: 'Yes, but…: model answers',
    description: 'Read the question, answer it with a condition, then flip for an example.',
    instructions: 'Say your answer out loud first. Then tap the card to see one possible answer.',
    cards: [
      ['Can I borrow your car?', 'Yes, as long as you fill it up.', 'as long as + present simple'],
      ['Can I have a party at your flat?', 'Yes, but only if you clean up afterwards.', 'only if + present simple'],
      ['Will you lend me some money?', 'Yes, provided that you pay me back by Friday.', 'provided (that) = if, a bit formal'],
      ['Can I use your phone?', "Yes, as long as you don't call abroad.", 'as long as + negative'],
      ['Can my brother stay with us?', 'Yes, on condition that he helps with the cooking.', 'on condition that = formal'],
      ['Can I work from home tomorrow?', 'Yes, as long as you answer your e-mails.', ''],
      ['Can I take a day off?', "Yes, but only if you've finished the report.", 'only if + present perfect'],
      ['Will you help me with my homework?', 'Yes, as long as you do the first part on your own.', ''],
      ['Can I bring my dog?', 'Yes, provided he stays in the garden.', 'provided without "that" is fine'],
      ['Can we watch a film tonight?', 'Yes, but not unless we finish the dishes first.', 'not unless = only if'],
    ],
  },
  'yes-but-gap': {
    type: 'gap', level: 'B1', pack: 'Yes, but only if…',
    title: 'Yes, but…: fill the gap',
    description: 'as long as, only if, provided, unless, on condition.',
    instructions: 'Write the missing word.',
    items: [
      { text: "Can I borrow your bike? Yes, as ___ as you bring it back today.", answer: 'long' },
      { text: "Can I come with you? Yes, but ___ if you're ready in five minutes.", answer: 'only' },
      { text: "Will you lend me your notes? Yes, ___ that you give them back tomorrow.", answer: ['provided', 'providing'] },
      { text: "Can I stay out late? No, ___ you call me at ten.", answer: 'unless', explain: 'unless = if not' },
      { text: "Can I use the car? Yes, on ___ that you drive carefully.", answer: 'condition' },
      { text: "Can we eat in the living room? Yes, as long as you ___ make a mess. (negative)", answer: ["don't", 'do not'] },
      { text: "Can I borrow your charger? Sure, as long as I ___ it back before I leave. (get)", answer: 'get', hint: 'present simple, not will' },
      { text: "Can I have a dog? Only if you ___ it for a walk every day. (take)", answer: 'take' },
    ],
  },
  'yes-but-quiz': {
    type: 'quiz', level: 'B1', pack: 'Yes, but only if…',
    title: 'Yes, but…: which answer is correct?',
    description: 'Choose the correct condition.',
    items: [
      { q: 'Can I borrow your car?', options: ['Yes, as long as you will be careful.', 'Yes, as long as you are careful.', 'Yes, as long you are careful.'], answer: 1, explain: 'After as long as we use the present simple, not will.' },
      { q: 'Can I go to the party?', options: ['Yes, but only if you are home by midnight.', 'Yes, but if only you are home by midnight.', 'Yes, but only when you will be home.'], answer: 0, explain: '"If only" means "I wish". Here we need "only if".' },
      { q: 'Can I use your laptop?', options: ['Yes, provided that you don\'t install anything.', 'Yes, provide you don\'t install anything.', 'Yes, providing that you won\'t install anything.'], answer: 0 },
      { q: 'Can I leave early?', options: ["No, unless you finish the report.", "Not unless you finish the report.", "Not if you finish the report."], answer: 1, explain: 'Not unless = only if.' },
      { q: 'Can I bring a friend?', options: ['Yes, on condition he brings food.', 'Yes, at condition that he brings food.', 'Yes, in condition that he brings food.'], answer: 0 },
      { q: 'Can I have a cat?', options: ["Yes, as long as you'll feed it.", 'Yes, as long as you feed it.', 'Yes, so long you feed it.'], answer: 1 },
    ],
  },

  /* ---------- Present simple and present continuous ---------- */
  'ps-pc-quiz': {
    type: 'quiz', level: 'A2', pack: 'Present simple or present continuous',
    title: 'I work or I am working?',
    description: 'Every day or right now?',
    items: [
      { q: 'Look! It ___.', options: ['snows', 'is snowing'], answer: 1, explain: 'Look! = right now.' },
      { q: 'She ___ in a bank. It is her job.', options: ['works', 'is working'], answer: 0 },
      { q: 'I ___ coffee every morning.', options: ['drink', 'am drinking'], answer: 0 },
      { q: "Be quiet, please. The baby ___.", options: ['sleeps', 'is sleeping'], answer: 1 },
      { q: 'We usually ___ by bus.', options: ['go', 'are going'], answer: 0 },
      { q: 'This week I ___ from home.', options: ['work', 'am working'], answer: 1, explain: 'A temporary situation: present continuous.' },
      { q: 'Water ___ at 100 degrees.', options: ['boils', 'is boiling'], answer: 0, explain: 'A fact: present simple.' },
      { q: 'What ___ you ___ now?', options: ['do … do', 'are … doing'], answer: 1 },
      { q: '___ you like jazz?', options: ['Do', 'Are'], answer: 0 },
      { q: 'He ___ TV at the moment.', options: ["doesn't watch", "isn't watching"], answer: 1 },
    ],
  },
  'ps-pc-gap': {
    type: 'gap', level: 'A2', pack: 'Present simple or present continuous',
    title: 'Present simple or continuous: fill the gap',
    description: 'Write the verb in the right form.',
    items: [
      { text: 'My brother ___ (live) in Brno.', answer: 'lives' },
      { text: "Shh! I ___ (talk) on the phone.", answer: ["'m talking", 'am talking'] },
      { text: 'She never ___ (eat) meat.', answer: 'eats' },
      { text: 'Why ___ you laughing?', answer: 'are' },
      { text: "It ___ (not rain) now. Let's go out.", answer: ["isn't raining", 'is not raining', "'s not raining"] },
      { text: 'How often ___ you go to the cinema?', answer: 'do' },
      { text: 'The train ___ (leave) at 7:15 every day.', answer: 'leaves' },
      { text: "I ___ (read) a great book this month.", answer: ["'m reading", 'am reading'] },
    ],
  },
  'state-verbs-sort': {
    type: 'sort', level: 'B1', pack: 'Present simple or present continuous',
    title: 'State verbs: no -ing!',
    description: 'Which verbs we (almost) never use in the continuous?',
    instructions: 'Drag each verb into the right box (or tap it, then the box).',
    categories: [
      { name: 'State (no -ing)', items: ['know', 'believe', 'want', 'need', 'belong', 'understand', 'prefer', 'own'] },
      { name: 'Action (-ing is fine)', items: ['run', 'cook', 'write', 'listen', 'build', 'study', 'travel', 'play'] },
    ],
  },

  /* ---------- Relative clauses ---------- */
  'relative-quiz': {
    type: 'quiz', level: 'B1', pack: 'Relative clauses: who, which, that, where',
    title: 'who, which, where or whose?',
    description: 'Choose the right relative pronoun.',
    items: [
      { q: 'That is the man ___ fixed my car.', options: ['who', 'which', 'where'], answer: 0 },
      { q: 'That\'s the hotel ___ we stayed last summer.', options: ['which', 'where', 'who'], answer: 1 },
      { q: 'I lost the phone ___ you gave me.', options: ['who', 'which', 'whose'], answer: 1 },
      { q: "He's the man ___ car is blocking my garage.", options: ['who', 'whose', "who's"], answer: 1 },
      { q: 'The film ___ we saw was boring.', options: ['that', 'where', 'who'], answer: 0 },
      { q: 'Prague is the city ___ I was born.', options: ['which', 'that', 'where'], answer: 2 },
      { q: 'A dentist is a person ___ looks after your teeth.', options: ['which', 'who', 'whose'], answer: 1 },
      { q: 'My laptop, ___ is very old, still works.', options: ['that', 'which', 'what'], answer: 1, explain: 'With commas we use which, not that.' },
    ],
  },
  'relative-gap': {
    type: 'gap', level: 'B1', pack: 'Relative clauses: who, which, that, where',
    title: 'Define it! (relative clauses)',
    description: 'Finish the definitions with who, which, where or whose.',
    items: [
      { text: 'A teacher is someone ___ helps people learn.', answer: ['who', 'that'] },
      { text: 'A fridge is a thing ___ keeps food cold.', answer: ['which', 'that'] },
      { text: 'A library is a place ___ you can borrow books.', answer: 'where' },
      { text: 'An orphan is a child ___ parents have died.', answer: 'whose' },
      { text: 'A vet is a doctor ___ treats animals.', answer: ['who', 'that'] },
      { text: 'A gym is a place ___ people do sport.', answer: 'where' },
      { text: 'A key is something ___ opens a door.', answer: ['which', 'that'] },
    ],
  },
  'relative-wheel': {
    type: 'wheel', level: 'B1', pack: 'Relative clauses: who, which, that, where',
    title: "Explain it, don't say it",
    description: 'Describe the word with who, which or where. Your partner guesses.',
    instructions: 'Spin. Say: "It\'s a person who… / a thing which… / a place where…". Don\'t say the word!',
    items: ['a hairdresser', 'an umbrella', 'a hospital', 'a pilot', 'a toothbrush', 'an airport', 'a neighbour', 'a wallet', 'a beach', 'a waiter', 'a microwave', 'a museum'],
  },

  /* ---------- too, enough, so, such ---------- */
  'too-enough-quiz': {
    type: 'quiz', level: 'A2', pack: 'too, enough, so, such',
    title: 'too or enough?',
    description: 'too big, not big enough, enough money…',
    items: [
      { q: "I can't drink this coffee. It's ___ hot.", options: ['too', 'enough', 'very enough'], answer: 0 },
      { q: "He isn't ___ to drive. He's only 15.", options: ['old enough', 'enough old', 'too old'], answer: 0, explain: 'adjective + enough' },
      { q: "We don't have ___ for a taxi.", options: ['money enough', 'enough money', 'too money'], answer: 1, explain: 'enough + noun' },
      { q: 'These shoes are ___. I need a bigger size.', options: ['too small', 'small enough', 'enough small'], answer: 0 },
      { q: 'There are ___ people here. I want to go home.', options: ['too much', 'too many', 'enough'], answer: 1 },
      { q: "I'm ___ tired to go out.", options: ['so', 'too', 'enough'], answer: 1 },
    ],
  },
  'so-such-gap': {
    type: 'gap', level: 'B1', pack: 'too, enough, so, such',
    title: 'so or such?',
    description: 'so + adjective, such (a) + noun.',
    items: [
      { text: 'It was ___ a good film!', answer: 'such' },
      { text: 'The weather is ___ nice today.', answer: 'so' },
      { text: 'They are ___ nice people.', answer: 'such' },
      { text: "I'm ___ hungry that I could eat a horse.", answer: 'so' },
      { text: 'It was ___ a long day that I fell asleep at eight.', answer: 'such' },
      { text: 'Why are you ___ late?', answer: 'so' },
      { text: "We had ___ fun at the party!", answer: 'such', explain: 'fun is a noun' },
    ],
  },

  /* ---------- Quantifiers ---------- */
  'few-little-quiz': {
    type: 'quiz', level: 'B1', pack: 'a few, a little, a lot of, no',
    title: 'a few, a little, few, little',
    description: 'For countable and uncountable nouns.',
    items: [
      { q: 'Can I have ___ milk in my tea?', options: ['a few', 'a little'], answer: 1, explain: 'milk is uncountable' },
      { q: "I've got ___ friends in London.", options: ['a few', 'a little'], answer: 0 },
      { q: 'Hurry up! We have very ___ time.', options: ['few', 'little'], answer: 1 },
      { q: '___ people came to the meeting. It was almost empty.', options: ['Few', 'A few'], answer: 0, explain: 'few (no a) = not many, negative' },
      { q: "There's ___ bread left. Let's make sandwiches.", options: ['a little', 'little'], answer: 0, explain: 'a little = some, positive' },
      { q: 'How ___ milk do you want?', options: ['many', 'much'], answer: 1 },
      { q: 'How ___ brothers have you got?', options: ['many', 'much'], answer: 0 },
      { q: 'There are ___ cars in the street today. It\'s a holiday.', options: ['no', 'any'], answer: 0 },
    ],
  },

  /* ---------- Question tags ---------- */
  'tags-quiz': {
    type: 'quiz', level: 'B1', pack: 'Question tags',
    title: "It's nice, isn't it?",
    description: 'Choose the right question tag.',
    items: [
      { q: "You're from Brno, ___?", options: ["aren't you", "don't you", "isn't it"], answer: 0 },
      { q: 'She likes coffee, ___?', options: ["isn't she", "doesn't she", "don't she"], answer: 1 },
      { q: "They didn't come, ___?", options: ['did they', "didn't they", 'were they'], answer: 0 },
      { q: "You can swim, ___?", options: ["can't you", "don't you", 'can you'], answer: 0 },
      { q: "It isn't cold today, ___?", options: ['is it', "isn't it", 'does it'], answer: 0 },
      { q: "He has finished, ___?", options: ["hasn't he", "didn't he", "isn't he"], answer: 0 },
      { q: "I'm late, ___?", options: ["amn't I", "aren't I", "isn't I"], answer: 1, explain: "I'm … aren't I? (a special one)" },
      { q: "Let's go, ___?", options: ['shall we', "don't we", 'will you'], answer: 0 },
    ],
  },
  'tags-gap': {
    type: 'gap', level: 'B1', pack: 'Question tags',
    title: 'Question tags: fill the gap',
    description: 'Write the tag, for example: isn\'t it',
    items: [
      { text: "It's a lovely day, ___?", answer: ["isn't it", 'is not it'] },
      { text: 'You work here, ___?', answer: ["don't you"] },
      { text: "We met last year, ___?", answer: ["didn't we"] },
      { text: "You won't tell anyone, ___?", answer: ['will you'] },
      { text: "They've been to Spain, ___?", answer: ["haven't they"] },
      { text: "She wasn't at home, ___?", answer: ['was she'] },
    ],
  },

  /* ---------- so do I / neither do I ---------- */
  'so-neither-quiz': {
    type: 'quiz', level: 'A2', pack: 'So do I, neither do I',
    title: 'So do I or neither do I?',
    description: 'Agree in the short way.',
    items: [
      { q: 'I love pizza.', options: ['So do I.', 'Neither do I.', 'So am I.'], answer: 0 },
      { q: "I don't like rain.", options: ['So do I.', 'Neither do I.', "I don't too."], answer: 1 },
      { q: "I'm tired.", options: ['So do I.', 'So am I.', 'Me neither.'], answer: 1 },
      { q: "I can't swim.", options: ['Neither can I.', 'So can I.', "Neither can't I."], answer: 0 },
      { q: 'I went to the concert.', options: ['So went I.', 'So did I.', 'So was I.'], answer: 1 },
      { q: "I haven't seen it.", options: ['Neither have I.', 'So have I.', "Neither haven't I."], answer: 0 },
      { q: 'I will be there.', options: ['So will I.', 'So am I.', 'So do I.'], answer: 0 },
    ],
  },
  'so-neither-wheel': {
    type: 'wheel', level: 'A2', pack: 'So do I, neither do I',
    title: 'Me too! Find what you share',
    description: 'Say a true sentence. Your partner answers: So do I / Neither do I / Really? I don\'t.',
    items: ['I like…', "I don't like…", 'I can…', "I can't…", "I'm afraid of…", 'Last weekend I…', "I've never…", 'Tomorrow I will…', 'I hate…', "I'm good at…", 'When I was a child, I…', "I didn't…"],
  },

  /* ---------- both, either, neither ---------- */
  'both-either-quiz': {
    type: 'quiz', level: 'B1', pack: 'both, either, neither',
    title: 'both, either or neither?',
    description: 'Talking about two things.',
    items: [
      { q: '___ my parents are teachers.', options: ['Both', 'Either', 'Neither'], answer: 0 },
      { q: 'You can have tea or coffee. ___ is fine.', options: ['Both', 'Either', 'Neither'], answer: 1 },
      { q: "___ of the films was good. They were both boring.", options: ['Both', 'Either', 'Neither'], answer: 2 },
      { q: "I don't like ___ of them.", options: ['both', 'either', 'neither'], answer: 1, explain: "don't + either = neither" },
      { q: '___ Tom and Anna speak German.', options: ['Both', 'Either', 'Neither'], answer: 0 },
      { q: 'Neither my brother ___ my sister smokes.', options: ['or', 'nor', 'and'], answer: 1 },
      { q: 'We can go ___ on Saturday or on Sunday.', options: ['both', 'either', 'neither'], answer: 1 },
    ],
  },

  /* ---------- there is / there are, have got, can ---------- */
  'there-is-gap': {
    type: 'gap', level: 'A1', pack: 'There is, there are',
    title: 'there is or there are?',
    description: 'Write is or are.',
    items: [
      { text: 'There ___ a cat in the garden.', answer: 'is' },
      { text: 'There ___ two banks in my street.', answer: 'are' },
      { text: '___ there a shop near here?', answer: 'Is' },
      { text: 'There ___ any milk in the fridge. (negative)', answer: ["isn't", 'is not'] },
      { text: 'How many people ___ there in your family?', answer: 'are' },
      { text: 'There ___ some apples on the table.', answer: 'are' },
      { text: '___ there any good restaurants in your town?', answer: 'Are' },
    ],
  },
  'have-got-quiz': {
    type: 'quiz', level: 'A1', pack: 'have got, has got',
    title: 'have got or has got?',
    description: 'I have got, she has got, have you got…?',
    items: [
      { q: 'I ___ two sisters.', options: ['have got', 'has got'], answer: 0 },
      { q: 'My dad ___ a red car.', options: ['have got', 'has got'], answer: 1 },
      { q: '___ you got a pen?', options: ['Have', 'Has', 'Do'], answer: 0 },
      { q: "She ___ got a dog. She's got a cat.", options: ["hasn't", "haven't", "doesn't"], answer: 0 },
      { q: 'We ___ a big garden.', options: ["'ve got", "'s got"], answer: 0 },
      { q: '___ your brother got a girlfriend?', options: ['Have', 'Has', 'Is'], answer: 1 },
      { q: "Have you got a car? Yes, I ___.", options: ['have', 'have got', 'do'], answer: 0, explain: 'Short answer: Yes, I have.' },
    ],
  },
  'can-ability-wheel': {
    type: 'wheel', level: 'A1', pack: 'can, can\'t',
    title: 'Can you…?',
    description: 'Ask your partner. Answer: Yes, I can. / No, I can\'t.',
    items: ['swim', 'cook pasta', 'ride a horse', 'play the guitar', 'speak German', 'drive a car', 'dance', 'ski', 'draw a cat', 'sing in English', 'run 5 km', 'type fast'],
  },
  'can-ability-gap': {
    type: 'gap', level: 'A1', pack: 'can, can\'t',
    title: "can or can't?",
    description: 'Write can or can\'t.',
    items: [
      { text: "Fish ___ swim.", answer: 'can' },
      { text: "Cats ___ fly.", answer: ["can't", 'cannot'] },
      { text: "Babies ___ drive.", answer: ["can't", 'cannot'] },
      { text: "Birds ___ fly.", answer: 'can' },
      { text: "___ you help me, please?", answer: 'Can' },
      { text: "Sorry, I ___ come tonight. I'm working.", answer: ["can't", 'cannot'] },
    ],
  },

  /* ---------- Object pronouns ---------- */
  'object-pronouns-quiz': {
    type: 'quiz', level: 'A1', pack: 'Object pronouns: me, him, her, us, them',
    title: 'I or me? she or her?',
    description: 'Choose the object pronoun.',
    items: [
      { q: 'Can you help ___?', options: ['I', 'me', 'my'], answer: 1 },
      { q: 'I love my grandma. I call ___ every Sunday.', options: ['she', 'her', 'hers'], answer: 1 },
      { q: 'Where are my keys? I can\'t find ___.', options: ['they', 'them', 'their'], answer: 1 },
      { q: "Tom is nice. I like ___.", options: ['him', 'he', 'his'], answer: 0 },
      { q: 'Come with ___! We are going to the park.', options: ['we', 'us', 'our'], answer: 1 },
      { q: 'This phone is old. I want to sell ___.', options: ['it', 'its', 'them'], answer: 0 },
    ],
  },

  /* ---------- Indirect questions ---------- */
  'indirect-q-order': {
    type: 'order', level: 'B1', pack: 'Polite questions: Could you tell me…?',
    title: 'Could you tell me where it is?',
    description: 'Indirect questions: no do, no question word order.',
    items: [
      { text: 'Could you tell me where the bank is?', hint: 'Mohl byste mi říct, kde je banka?' },
      { text: 'Do you know what time it starts?', hint: 'Víte, v kolik to začíná?' },
      { text: 'Can you tell me how much it costs?', hint: 'Můžete mi říct, kolik to stojí?' },
      { text: 'I wonder if she is coming.', hint: 'Zajímalo by mě, jestli přijde.' },
      { text: 'Do you know where he lives?', hint: 'Víte, kde bydlí?' },
      { text: 'Could you tell me when the shop opens?', hint: 'Mohl byste mi říct, kdy otevírá obchod?' },
    ],
  },
  'indirect-q-quiz': {
    type: 'quiz', level: 'B1', pack: 'Polite questions: Could you tell me…?',
    title: 'Which polite question is correct?',
    description: 'Spot the right word order.',
    items: [
      { q: 'Where is the bank?', options: ['Do you know where is the bank?', 'Do you know where the bank is?'], answer: 1 },
      { q: 'What time does the film start?', options: ['Can you tell me what time the film starts?', 'Can you tell me what time does the film start?'], answer: 0 },
      { q: 'Is she at home?', options: ['Do you know is she at home?', 'Do you know if she is at home?'], answer: 1, explain: 'Yes/no question → if or whether.' },
      { q: 'How much did it cost?', options: ['Could you tell me how much it cost?', 'Could you tell me how much did it cost?'], answer: 0 },
      { q: 'Why is he angry?', options: ['I wonder why he is angry.', 'I wonder why is he angry.'], answer: 0 },
    ],
  },

  /* ---------- have something done ---------- */
  'causative-quiz': {
    type: 'quiz', level: 'B1', pack: 'Have something done',
    title: 'I cut my hair or I had my hair cut?',
    description: 'Did you do it, or did someone do it for you?',
    items: [
      { q: 'A hairdresser cut my hair yesterday. I ___ yesterday.', options: ['cut my hair', 'had my hair cut', 'had cut my hair'], answer: 1 },
      { q: 'We ___ every year. A mechanic checks it.', options: ['have our car checked', 'have checked our car', 'check our car'], answer: 0 },
      { q: 'She is ___ painted next week.', options: ['having her flat', 'having painted her flat', 'had her flat'], answer: 0 },
      { q: 'I need to ___. My eyes are bad.', options: ['have my eyes test', 'have my eyes tested', 'test my eyes have'], answer: 1 },
      { q: 'Where do you ___ your suits ___?', options: ['have … clean', 'have … cleaned', 'get … clean'], answer: 1 },
      { q: 'He ___ stolen on holiday.', options: ['had his wallet', 'has his wallet', 'had stolen his wallet'], answer: 0, explain: 'have something done also = something bad happened to you.' },
    ],
  },
  'causative-gap': {
    type: 'gap', level: 'B1', pack: 'Have something done',
    title: 'Have something done: fill the gap',
    description: 'Write the past participle.',
    items: [
      { text: 'I had my car ___ last week. (repair)', answer: 'repaired' },
      { text: "We're having the kitchen ___ tomorrow. (paint)", answer: 'painted' },
      { text: 'She gets her nails ___ every month. (do)', answer: 'done' },
      { text: 'You should have that tooth ___. (check)', answer: 'checked' },
      { text: 'They had a new roof ___. (put on)', answer: 'put on' },
      { text: 'I had my photo ___ for my passport. (take)', answer: 'taken' },
    ],
  },

  /* ---------- used to / would ---------- */
  'used-to-gap': {
    type: 'gap', level: 'A2', pack: 'used to',
    title: 'When I was a child, I used to…',
    description: 'used to, didn\'t use to, did you use to…?',
    items: [
      { text: 'I ___ to have long hair. Now it is short.', answer: 'used' },
      { text: "We didn't ___ to have a car.", answer: 'use' },
      { text: 'Did you ___ to play football?', answer: 'use' },
      { text: 'My dad used to ___ (smoke), but he stopped.', answer: 'smoke' },
      { text: "There ___ to be a cinema here. Now it's a shop.", answer: 'used' },
      { text: 'She ___ to like coffee, but now she loves it. (negative)', answer: ["didn't use", 'did not use'] },
    ],
  },
  'used-to-wheel': {
    type: 'wheel', level: 'A2', pack: 'used to',
    title: 'Then and now',
    description: 'Talk about your childhood with used to.',
    items: ['your favourite food', 'your best friend', 'your bedroom', 'school', 'TV programmes', 'toys', 'holidays', 'what you wanted to be', 'your hair', 'music you liked', 'sports', 'things you were afraid of'],
  },

  /* ---------- Mixed conditionals ---------- */
  'mixed-cond-quiz': {
    type: 'quiz', level: 'C1', pack: 'Mixed conditionals',
    title: 'If I had studied, I would be…',
    description: 'Past cause, present result (and the other way).',
    items: [
      { q: "I didn't study medicine, so I'm not a doctor now.", options: ['If I studied medicine, I would be a doctor now.', 'If I had studied medicine, I would be a doctor now.', 'If I had studied medicine, I would have been a doctor now.'], answer: 1 },
      { q: "I'm not rich, so I didn't buy that house.", options: ['If I were rich, I would have bought that house.', 'If I had been rich, I would buy that house.', 'If I am rich, I would have bought it.'], answer: 0 },
      { q: 'She missed the train, so she isn\'t here now.', options: ["If she hadn't missed the train, she would be here now.", "If she didn't miss the train, she would be here now.", "If she hadn't missed the train, she would have been here now."], answer: 0 },
      { q: "He's afraid of flying, so he didn't come to Spain with us.", options: ["If he weren't afraid of flying, he would have come.", "If he hadn't been afraid, he would come.", "If he isn't afraid, he would have come."], answer: 0 },
      { q: "I didn't sleep last night, so I'm tired.", options: ["If I had slept, I wouldn't be tired.", "If I slept, I wouldn't have been tired.", "If I sleep, I won't be tired."], answer: 0 },
    ],
  },
  'mixed-cond-gap': {
    type: 'gap', level: 'C1', pack: 'Mixed conditionals',
    title: 'Mixed conditionals: fill the gap',
    description: 'Write two or three words.',
    items: [
      { text: "If I had taken the job in London, I ___ there now. (live)", answer: ["would live", "'d live", 'would be living', "'d be living"] },
      { text: "If you ___ so lazy, you would have passed the exam. (not be)", answer: ["weren't", 'were not', "wasn't"] },
      { text: "If we had left earlier, we ___ stuck in traffic now. (not be)", answer: ["wouldn't be", 'would not be'] },
      { text: "If she ___ French, she would have understood the film. (speak)", answer: ['spoke', 'could speak'] },
      { text: "If I hadn't met you, my life ___ very different today. (be)", answer: ['would be', "'d be"] },
    ],
  },

  /* ---------- Past perfect (general) ---------- */
  'past-perfect-quiz': {
    type: 'quiz', level: 'B1', pack: 'Past perfect',
    title: 'had gone or went?',
    description: 'Which happened first?',
    items: [
      { q: 'When we arrived, the film ___.', options: ['already started', 'had already started'], answer: 1, explain: 'The film started first.' },
      { q: "I ___ sushi before I went to Japan.", options: ['had never eaten', 'never eat'], answer: 0 },
      { q: 'She was tired because she ___ all day.', options: ['had worked', 'works'], answer: 0 },
      { q: 'I got up, ___ a shower and went to work.', options: ['had', 'had had'], answer: 0, explain: 'A list of actions in order: past simple is enough.' },
      { q: 'By the time the police came, the thief ___.', options: ['escaped', 'had escaped'], answer: 1 },
      { q: "He didn't come because nobody ___ him.", options: ['had invited', 'has invited'], answer: 0 },
    ],
  },

  /* ---------- -ed / -ing adjectives ---------- */
  'ed-ing-quiz': {
    type: 'quiz', level: 'A2', pack: 'bored or boring? (-ed / -ing)',
    title: 'bored or boring?',
    description: 'How you feel (-ed), what makes you feel it (-ing).',
    items: [
      { q: 'This lesson is so ___.', options: ['bored', 'boring'], answer: 1 },
      { q: "I'm ___. Let's do something!", options: ['bored', 'boring'], answer: 0 },
      { q: 'The news was really ___.', options: ['surprised', 'surprising'], answer: 1 },
      { q: 'She was ___ by the noise.', options: ['annoyed', 'annoying'], answer: 0 },
      { q: "I'm very ___ in history.", options: ['interested', 'interesting'], answer: 0 },
      { q: 'The flight was long and ___.', options: ['tired', 'tiring'], answer: 1 },
      { q: 'We were ___ when we heard the result.', options: ['excited', 'exciting'], answer: 0 },
      { q: 'That was an ___ moment. Everyone looked at me.', options: ['embarrassed', 'embarrassing'], answer: 1 },
    ],
  },

  /* ---------- Prepositions of movement ---------- */
  'prep-movement-quiz': {
    type: 'quiz', level: 'A2', pack: 'Prepositions of movement',
    title: 'into, across, through, along…',
    description: 'Where does it go?',
    items: [
      { q: 'The cat jumped ___ the box.', options: ['into', 'at', 'on'], answer: 0 },
      { q: 'We walked ___ the bridge.', options: ['across', 'into', 'out'], answer: 0 },
      { q: 'The train went ___ a long tunnel.', options: ['through', 'across', 'over'], answer: 0 },
      { q: 'She walked ___ the river every morning.', options: ['along', 'into', 'through'], answer: 0 },
      { q: 'The plane flew ___ the mountains.', options: ['over', 'into', 'out of'], answer: 0 },
      { q: 'He ran ___ the stairs to the 5th floor.', options: ['up', 'over', 'along'], answer: 0 },
      { q: 'Get ___ the car! We are late!', options: ['into', 'on', 'at'], answer: 0, explain: 'into a car / out of a car, but on / off a bus' },
      { q: 'Get ___ the bus at the next stop.', options: ['off', 'out', 'out of'], answer: 0 },
    ],
  },

  /* ---------- Passive (A2/B1 basics, past and present) ---------- */
  'passive-sort': {
    type: 'sort', level: 'B1', pack: 'Passive voice',
    title: 'Active or passive?',
    description: 'Who does it? Or what happens to it?',
    instructions: 'Drag each sentence into the right box (or tap it, then the box).',
    categories: [
      { name: 'Active', items: ['They built the bridge in 1900.', 'My mum makes great cakes.', 'Someone stole my bike.', 'Apple sells iPhones.'] },
      { name: 'Passive', items: ['The bridge was built in 1900.', 'Cheese is made from milk.', 'My bike was stolen.', 'iPhones are sold everywhere.'] },
    ],
  },

  /* ---------- Reported questions ---------- */
  'reported-q-gap': {
    type: 'gap', level: 'B2', pack: 'Reported speech',
    title: 'She asked me where I lived',
    description: 'Reported questions: no do, no question order.',
    items: [
      { text: '"Where do you live?" → She asked me where I ___.', answer: 'lived' },
      { text: '"Are you hungry?" → He asked me ___ I was hungry.', answer: ['if', 'whether'] },
      { text: '"What time is it?" → She asked me what time ___.', answer: 'it was' },
      { text: '"Have you finished?" → The boss asked if I ___ finished.', answer: 'had' },
      { text: '"Can you help me?" → He asked if I ___ help him.', answer: 'could' },
      { text: '"Why did you leave?" → They asked me why I ___ left.', answer: 'had' },
    ],
  },
};
Object.keys(ADD).forEach((k) => { ADD[k].area = 'grammar'; });
Object.assign(window.EXERCISES, ADD);
})();
