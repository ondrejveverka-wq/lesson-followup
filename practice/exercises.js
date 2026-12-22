/* All exercises live here. Add a new one = add a new entry. The key becomes the link:
   play.html?e=<key>
   Types: match | quiz | gap | flip   (see README.md for the format of each) */
window.EXERCISES = {
  'phrasal-verbs': {
    type: 'match',
    level: 'B1',
    title: 'Phrasal verbs',
    description: 'Match each phrasal verb with its meaning.',
    instructions: 'Tap a phrasal verb, then tap its meaning.',
    pairs: [
      ['give up', 'stop trying'],
      ['look after', 'take care of'],
      ['turn down', 'refuse'],
      ['put off', 'postpone'],
      ['run out of', 'have none left'],
      ['find out', 'discover'],
    ],
  },

  'past-or-perfect': {
    type: 'quiz',
    level: 'B1',
    title: 'Past simple or present perfect?',
    description: 'Choose the correct tense.',
    items: [
      { q: 'I ___ to Italy three times.', options: ['went', 'have been', 'was going'], answer: 1, explain: 'Life experience, no finished time → present perfect.' },
      { q: 'We ___ our keys yesterday.', options: ['have lost', 'lost', 'lose'], answer: 1, explain: 'Yesterday = finished time → past simple.' },
      { q: 'She ___ here since 2019.', options: ['lives', 'lived', 'has lived'], answer: 2, explain: 'Since + point in time → present perfect.' },
      { q: '___ you ever tried sushi?', options: ['Did', 'Have', 'Were'], answer: 1 },
      { q: 'He ___ the email an hour ago.', options: ['sent', 'has sent', 'has been sending'], answer: 0, explain: '"An hour ago" → past simple.' },
      { q: 'They ___ yet.', options: ["didn't arrive", "haven't arrived", "aren't arriving"], answer: 1, explain: '"Yet" usually goes with present perfect.' },
    ],
  },

  'at-the-cafe': {
    type: 'gap',
    level: 'A2',
    title: 'At the café',
    description: 'Type the missing word.',
    instructions: 'Type the missing word and press Enter.',
    items: [
      { text: 'Could I ___ a flat white, please?', answer: ['have', 'get'], hint: 'ordering politely' },
      { text: 'Is that for here or to ___?', answer: ['go', 'take away'], hint: 'takeaway' },
      { text: 'Can I pay by ___?', answer: 'card', hint: 'not cash' },
      { text: 'Could we have the ___, please?', answer: 'bill', hint: 'at the end of the meal (UK)' },
      { text: "I'll ___ a table for two.", answer: ['book', 'reserve'], hint: 'before you arrive' },
      { text: 'Keep the ___. (extra money for the waiter)', answer: 'change', hint: 'what you get back' },
    ],
  },

  'cafe-words': {
    type: 'flip',
    level: 'A2',
    title: 'Café vocabulary',
    description: 'Flip the cards: English → Czech.',
    instructions: 'Click the card (or press space) to flip it. Arrow keys to move.',
    cards: [
      ['to order', 'objednat si'],
      ['the bill', 'účet'],
      ['a tip', 'spropitné', 'In the UK about 10 %'],
      ['a refill', 'doplnění / doliti'],
      ['takeaway', 's sebou'],
      ['a queue', 'fronta'],
      ['a booking', 'rezervace'],
    ],
  },

  'speaking-wheel': {
    type: 'wheel',
    level: 'B1',
    title: 'Speaking wheel',
    description: 'Spin and talk for one minute.',
    items: ['Your perfect weekend', 'A place you want to visit', 'Your favourite café', 'A skill you want to learn', 'Your morning routine', 'A film you would recommend', "Something you can't live without", 'Your best holiday'],
  },

  'countable-uncountable': {
    type: 'sort',
    level: 'A2',
    title: 'Countable or uncountable?',
    description: 'Sort the nouns into the right box.',
    categories: [
      { name: 'Countable', items: ['apple', 'chair', 'student', 'egg', 'idea'] },
      { name: 'Uncountable', items: ['water', 'advice', 'money', 'rice', 'information'] },
    ],
  },

  'word-order': {
    type: 'order',
    level: 'B1',
    title: 'Put the words in order',
    description: 'Build the sentence by tapping the words.',
    items: [
      { text: 'She has lived here since 2019.', hint: 'Žije tu od roku 2019.' },
      { text: 'Could you tell me where the station is?', hint: 'Mohl byste mi říct, kde je nádraží?' },
      { text: 'I have never been to Scotland.', hint: 'Nikdy jsem nebyl ve Skotsku.' },
      { text: 'What time does the shop open?', hint: 'V kolik se otevírá obchod?' },
      { text: "We didn't see anything yesterday.", alt: ["Yesterday we didn't see anything."], hint: 'Včera jsme nic neviděli.' },
    ],
  },

  'opposites-memory': {
    type: 'memory',
    level: 'A2',
    title: 'Opposites memory',
    description: 'Turn two cards and find the opposites.',
    pairs: [['hot', 'cold'], ['early', 'late'], ['cheap', 'expensive'], ['easy', 'difficult'], ['fast', 'slow'], ['empty', 'full']],
  },

  /* ---------- MATCHING ---------- */
  'travel-vocab': {
    type: 'match', level: 'B1',
    title: 'Travel words',
    description: 'Match the travel word with its meaning.',
    instructions: 'Tap a word, then tap its meaning.',
    pairs: [
      ['delay', 'when something happens later than planned'],
      ['luggage', 'the bags you take on a trip'],
      ['boarding pass', 'the document you need to get on a plane'],
      ['itinerary', 'a detailed plan of a journey'],
      ['fare', 'the price of a ticket'],
      ['customs', 'where your bags are checked when you enter a country'],
    ],
  },
  'everyday-idioms': {
    type: 'match', level: 'B2',
    title: 'Everyday idioms',
    description: 'Match the idiom with what it means.',
    instructions: 'Tap an idiom, then tap its meaning.',
    pairs: [
      ['a piece of cake', 'very easy'],
      ['under the weather', 'slightly ill'],
      ['break the ice', 'start a conversation in an awkward situation'],
      ['once in a blue moon', 'very rarely'],
      ['hit the books', 'study hard'],
      ['call it a day', 'stop working for today'],
    ],
  },

  /* ---------- QUIZ ---------- */
  'make-or-do': {
    type: 'quiz', level: 'B1',
    title: 'Make or do?',
    description: 'Choose the correct verb.',
    items: [
      { q: 'I need to ___ the washing-up.', options: ['make', 'do', 'have'], answer: 1 },
      { q: "Let's ___ a plan for the weekend.", options: ['make', 'do', 'take'], answer: 0 },
      { q: 'I have to ___ the shopping after work.', options: ['make', 'do', 'give'], answer: 1, explain: 'do the shopping' },
      { q: 'I always ___ mistakes when I speak fast.', options: ['do', 'take', 'make'], answer: 2, explain: 'make a mistake' },
      { q: 'She has to ___ her homework before dinner.', options: ['do', 'make', 'have'], answer: 0 },
      { q: "It's hard to ___ a decision.", options: ['do', 'make', 'take'], answer: 1, explain: 'make a decision' },
      { q: 'We ___ business with companies in Germany.', options: ['make', 'do', 'have'], answer: 1, explain: 'do business' },
    ],
  },
  'articles-quiz': {
    type: 'quiz', level: 'A2',
    title: 'a, an, the or nothing?',
    description: 'Choose the correct article.',
    items: [
      { q: "I'd like ___ apple, please.", options: ['a', 'an', 'the'], answer: 1, explain: 'An before a vowel sound.' },
      { q: 'She plays ___ guitar in a band.', options: ['a', 'the', '(nothing)'], answer: 1, explain: 'the + musical instrument' },
      { q: 'I love ___ music.', options: ['the', 'a', '(nothing)'], answer: 2, explain: 'No article for things in general.' },
      { q: 'Prague is ___ capital of the Czech Republic.', options: ['a', 'the', '(nothing)'], answer: 1, explain: 'There is only one capital.' },
      { q: 'He works as ___ engineer.', options: ['a', 'an', 'the'], answer: 1 },
      { q: 'Could you close ___ window? It is cold.', options: ['a', 'the', '(nothing)'], answer: 1, explain: 'We both know which window.' },
    ],
  },
  'conditionals-quiz': {
    type: 'quiz', level: 'B1',
    title: 'First or second conditional?',
    description: 'Choose the correct form.',
    items: [
      { q: 'If it rains tomorrow, we ___ at home.', options: ['will stay', 'would stay', 'stayed'], answer: 0, explain: 'Real possibility → first conditional.' },
      { q: 'If I won the lottery, I ___ travel the world.', options: ['will', 'would', 'am going to'], answer: 1, explain: 'Unlikely → second conditional.' },
      { q: "If you ___ hard, you'll pass the exam.", options: ['study', 'will study', 'studied'], answer: 0, explain: 'After "if" we use the present, not "will".' },
      { q: 'If I ___ you, I would see a doctor.', options: ['am', 'was being', 'were'], answer: 2, explain: '"If I were you" is the standard advice phrase.' },
      { q: "What will you do if you ___ the job?", options: ["don't get", "won't get", "didn't get"], answer: 0 },
      { q: "She'd be happier if she ___ more.", options: ['sleeps', 'slept', 'will sleep'], answer: 1 },
    ],
  },

  /* ---------- GAP FILL ---------- */
  'prepositions-gap': {
    type: 'gap', level: 'A2',
    title: 'Prepositions: in, on, at, of, to',
    description: 'Type the missing preposition.',
    items: [
      { text: 'The school year starts ___ September.', answer: 'in', hint: 'month' },
      { text: 'The meeting is ___ Friday.', answer: 'on', hint: 'day' },
      { text: 'The meeting starts ___ 3 p.m.', answer: 'at', hint: 'clock time' },
      { text: 'My cousin works ___ Ostrava.', answer: 'in', hint: 'city' },
      { text: "I'm really good ___ cooking.", answer: 'at', hint: 'good ___' },
      { text: "He's afraid ___ spiders.", answer: 'of', hint: 'afraid ___' },
      { text: 'We arrived ___ the airport early.', answer: 'at', hint: 'arrive at a place' },
    ],
  },
  'email-phrases': {
    type: 'gap', level: 'B1',
    title: 'Emails and phone calls',
    description: 'Complete the useful phrases.',
    items: [
      { text: "I'm writing ___ ask about your opening hours.", answer: 'to', hint: 'purpose' },
      { text: 'Please find the document ___.', answer: 'attached', hint: 'in the email' },
      { text: 'I look forward ___ hearing from you.', answer: 'to', hint: 'look forward ___' },
      { text: 'Could you call me ___ later?', answer: 'back', hint: 'return a call' },
      { text: "Sorry, I can't hear you. The line is ___ up.", answer: 'breaking', hint: 'bad connection' },
      { text: 'Best ___, Ondřej', answer: 'regards', hint: 'ending an email' },
    ],
  },
  'irregular-past': {
    type: 'gap', level: 'A2',
    title: 'Irregular past simple',
    description: 'Write the past form of the verb in brackets.',
    instructions: 'Type the past simple form.',
    items: [
      { text: 'Yesterday I ___ (buy) a new jacket.', answer: 'bought', hint: 'buy' },
      { text: 'She ___ (write) me a long letter.', answer: 'wrote', hint: 'write' },
      { text: 'We ___ (meet) at the station.', answer: 'met', hint: 'meet' },
      { text: 'He ___ (forget) his keys again.', answer: 'forgot', hint: 'forget' },
      { text: 'They ___ (drink) too much coffee.', answer: 'drank', hint: 'drink' },
      { text: 'Our teacher ___ (teach) us a new song.', answer: 'taught', hint: 'teach' },
      { text: 'I ___ (can) not sleep last night.', answer: ["couldn't", 'could not'], hint: 'can' },
    ],
  },

  /* ---------- FLIP CARDS ---------- */
  'travel-flip': {
    type: 'flip', level: 'B1',
    title: 'Travel vocabulary',
    description: 'English → Czech.',
    instructions: 'Click the card (or press space) to flip it. Arrow keys to move.',
    cards: [
      ['a delay', 'zpoždění'], ['luggage', 'zavazadla'], ['a boarding pass', 'palubní vstupenka'],
      ['a fare', 'jízdné'], ['an itinerary', 'itinerář / plán cesty'], ['to book', 'rezervovat'],
      ['sightseeing', 'prohlídka památek'], ['customs', 'celnice'],
    ],
  },
  'work-flip': {
    type: 'flip', level: 'B2',
    title: 'Work vocabulary',
    description: 'English → Czech.',
    instructions: 'Click the card (or press space) to flip it. Arrow keys to move.',
    cards: [
      ['a deadline', 'termín'], ['to hire', 'najmout'], ['a salary', 'plat'], ['a colleague', 'kolega'],
      ['to resign', 'dát výpověď'], ['a promotion', 'povýšení'], ['workload', 'pracovní vytížení'],
      ['to attend a meeting', 'zúčastnit se schůzky'],
    ],
  },

  /* ---------- WHEEL ---------- */
  'would-you-rather': {
    type: 'wheel', level: 'A2',
    title: 'This or that?',
    description: 'Choose one and say why.',
    items: ['Cats or dogs?', 'Beach or mountains?', 'Early bird or night owl?', 'Cook or eat out?', 'Book or film?', 'Summer or winter?', 'City or village?', 'Tea or coffee?'],
  },
  'past-speaking-wheel': {
    type: 'wheel', level: 'B1',
    title: 'Tell me about… (past tenses)',
    description: 'Speaking prompts for past simple and past continuous.',
    items: ['Your first job', 'A time you were late', 'The best meal you ever had', 'A trip that went wrong', 'Your childhood home', 'A person who inspired you', 'Something you lost', 'Last weekend'],
  },

  /* ---------- SORTING ---------- */
  'food-sort': {
    type: 'sort', level: 'A2',
    title: 'Food groups',
    description: 'Sort the food into the right box.',
    categories: [
      { name: 'Fruit', items: ['pear', 'plum', 'cherry', 'grape'] },
      { name: 'Vegetables', items: ['carrot', 'onion', 'cabbage', 'leek'] },
      { name: 'Dairy', items: ['cheese', 'yoghurt', 'butter', 'cream'] },
    ],
  },
  'regular-irregular': {
    type: 'sort', level: 'A2',
    title: 'Regular or irregular past?',
    description: 'Is the past simple regular (-ed) or irregular?',
    categories: [
      { name: 'Regular (-ed)', items: ['walk', 'work', 'watch', 'listen', 'play'] },
      { name: 'Irregular', items: ['go', 'eat', 'see', 'write', 'buy'] },
    ],
  },
  'formal-informal': {
    type: 'sort', level: 'B2',
    title: 'Formal or informal?',
    description: 'Sort the phrases by style.',
    categories: [
      { name: 'Formal', items: ['I look forward to hearing from you.', 'Dear Sir or Madam,', 'Yours sincerely,', 'I would be grateful if you could…'] },
      { name: 'Informal', items: ['Cheers!', 'See you soon!', 'Hiya,', 'Thanks a lot!'] },
    ],
  },

  /* ---------- WORD ORDER ---------- */
  'question-order': {
    type: 'order', level: 'B1',
    title: 'Questions: word order',
    description: 'Build the question.',
    items: [
      { text: 'Where did you go on holiday?', hint: 'Kam jsi jel na dovolenou?' },
      { text: 'How long have you lived here?', hint: 'Jak dlouho tu bydlíš?' },
      { text: 'Do you know what time it is?', hint: 'Víš, kolik je hodin?' },
      { text: 'What are you doing this weekend?', hint: 'Co děláš o víkendu?' },
      { text: 'Have you ever eaten snails?', hint: 'Jedl jsi někdy šneky?' },
    ],
  },
  'past-simple-order': {
    type: 'order', level: 'A2',
    title: 'Past simple sentences',
    description: 'Build the sentence.',
    items: [
      { text: 'I met my best friend at university.', alt: ["At university I met my best friend."], hint: 'Svou nejlepší kamarádku jsem poznal na univerzitě.' },
      { text: "They didn't enjoy the film.", hint: 'Film je nebavil.' },
      { text: 'Did she call you last night?', hint: 'Volala ti včera večer?' },
      { text: 'He bought a new car last month.', alt: ["Last month he bought a new car."], hint: 'Minulý měsíc si koupil nové auto.' },
      { text: 'We stayed at home because it rained.', alt: ["Because it rained we stayed at home."], hint: 'Zůstali jsme doma, protože pršelo.' },
    ],
  },

  /* ---------- MEMORY ---------- */
  'phrasal-memory': {
    type: 'memory', level: 'B2',
    title: 'Phrasal verbs memory',
    description: 'Find each phrasal verb and its meaning.',
    pairs: [['carry on', 'continue'], ['set up', 'start / establish'], ['turn up', 'arrive'], ['get over', 'recover from'], ['sort out', 'solve'], ['cut down on', 'reduce']],
  },
  'food-memory-cz': {
    type: 'memory', level: 'A2',
    title: 'Food: English – Czech',
    description: 'Match the English word with the Czech one.',
    pairs: [['bread', 'chléb'], ['cheese', 'sýr'], ['milk', 'mléko'], ['apple', 'jablko'], ['water', 'voda'], ['chicken', 'kuře']],
  },
};
