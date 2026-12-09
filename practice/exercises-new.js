/* New topics (9 Dec 2026): small talk, idioms by topic, news and media, past perfect continuous,
   future forms B2, articles B1+, C1 inversion. All sentences written for this site. */
(function () {
const G = 'grammar', V = 'vocab', O = 'other';
const ADD = {
  /* ---------- Small talk ---------- */
  'small-talk-match-a2': {
    type: 'match', level: 'A2', pack: 'Small talk: start, keep going, finish', area: V, tags: ['small talk', 'speaking', 'phrases'],
    title: 'Small talk: what do you say back?',
    description: 'Match each question or comment with a natural answer.',
    pairs: [
      ['How was your weekend?', 'Really nice, thanks. We went to the mountains.'],
      ['Lovely weather today, isn’t it?', 'Yes, finally! I hope it stays like this.'],
      ['Have you been busy?', 'Crazy busy. It’s the end of the month.'],
      ['Did you find the place OK?', 'Yes, no problem. The map helped.'],
      ['Any plans for the summer?', 'Not yet. Maybe Croatia again.'],
      ['How do you know Petra?', 'We worked together years ago.'],
      ['Well, it was nice talking to you.', 'You too. See you around!'],
      ['Can I get you a drink?', 'Oh, thanks. Just water, please.'],
    ],
  },
  'small-talk-quiz-b1': {
    type: 'quiz', level: 'B1', pack: 'Small talk: start, keep going, finish', area: V, tags: ['small talk', 'speaking', 'phrases'],
    title: 'Keep the conversation going',
    description: 'Short answers kill small talk. Pick the answer that keeps it going.',
    items: [
      { q: '“Do you like living in Brno?”', options: ['Yes, I love it. The centre is small, so you walk everywhere. Have you been?', 'Yes.', 'Yes, I do like it.'], answer: 0, explain: 'Answer, add one detail, ask something back.' },
      { q: '“Busy day?”', options: ['Very. Three meetings before lunch. How about you?', 'Yes, busy.', 'No.'], answer: 0 },
      { q: 'You want to leave the conversation politely.', options: ['Anyway, I should let you go. Great to catch up!', 'Bye. I am going now.', 'Stop, please. I must go.'], answer: 0, explain: '“I should let you go” sounds kind: you leave, but it sounds like you think of them.' },
      { q: 'You forgot the person’s name.', options: ['Sorry, remind me of your name again?', 'What is your name? I forgot it.', 'Who are you?'], answer: 0 },
      { q: 'Someone says: “I’ve just come back from Japan.”', options: ['Oh wow! What was the best thing you ate there?', 'OK.', 'Japan is in Asia.'], answer: 0, explain: 'A specific question is easier to answer than “How was it?”' },
      { q: 'Which topic is usually SAFE with a new colleague?', options: ['the weekend, travel, food', 'salary', 'politics and religion'], answer: 0 },
      { q: '“So, what do you do?”', options: ['I’m in logistics. I plan how goods get from factories to shops. And you?', 'Logistics.', 'I do my job.'], answer: 0 },
      { q: 'There’s a long silence at a party. You say:', options: ['So, how do you know the host?', 'Silence is nice.', 'Why don’t you talk?'], answer: 0, explain: '“How do you know…?” works at almost every party.' },
    ],
  },
  'small-talk-dialogue-b1': {
    type: 'dialogue', level: 'B1', pack: 'Small talk: start, keep going, finish', area: V, tags: ['small talk', 'speaking', 'work'],
    title: 'At the coffee machine',
    description: 'Two colleagues meet on Monday morning. Write the missing words.',
    instructions: 'Write the missing words. The words in brackets help. Then read it out loud with a partner.',
    lines: [
      ['A', 'Morning! How was your {weekend}? (Saturday and Sunday)'],
      ['B', 'Not bad, thanks. We finally went to that new place by the river. Have you {been} there yet? (visited)'],
      ['A', "No, but I've heard it's great. Was it {worth} it? (good enough for the money)"],
      ['B', "Definitely. The coffee's amazing. What {about} you? Anything fun? (and you?)"],
      ['A', "Not really. I {spent|was} the whole Sunday painting the kitchen. (used time)"],
      ['B', 'Oh no! What colour did you {go} for? (choose)'],
      ['A', 'Light green. My wife chose it, of course.'],
      ['B', "Ha! Anyway, I should {let} you go. Have a good one! (allow)"],
    ],
  },
  'small-talk-wheel-b1': {
    type: 'wheel', level: 'B1', pack: 'Small talk: start, keep going, finish', area: O, tags: ['small talk', 'speaking'],
    title: 'Small talk practice: one minute each',
    description: 'Answer, add one detail, then ask something back.',
    instructions: 'Spin the wheel. Answer for one minute, then ask your partner the same.',
    items: [
      'What was the best thing about last weekend?',
      'Where did you have your best coffee this year?',
      'What’s the next trip you’re looking forward to?',
      'Have you seen anything good on TV or Netflix lately?',
      'What do you usually do on Friday evenings?',
      'What’s the most annoying thing about your commute?',
      'Where would you take a foreign friend in your town?',
      'What did you have for your last really good meal out?',
    ],
  },

  /* ---------- Idioms by topic ---------- */
  'idioms-money-time-b2': {
    type: 'match', level: 'B2', pack: 'Idioms by topic: money and time', area: V, tags: ['idioms', 'money', 'time'],
    title: 'Money and time idioms',
    description: 'cost an arm and a leg · in the nick of time · tighten your belt',
    pairs: [
      ['cost an arm and a leg', 'be very expensive'],
      ['tighten your belt', 'spend less money than before'],
      ['make ends meet', 'have just enough money to live'],
      ['a rip-off', 'something that costs far too much'],
      ['in the nick of time', 'at the last possible moment'],
      ['kill time', 'do something while you wait'],
      ['call it a day', 'stop working for today'],
      ['on the dot', 'exactly at that time'],
    ],
  },
  'idioms-money-time-quiz-b2': {
    type: 'quiz', level: 'B2', pack: 'Idioms by topic: money and time', area: V, tags: ['idioms', 'money', 'time'],
    title: 'Which idiom fits?',
    description: 'Choose the idiom that fits the sentence.',
    items: [
      { q: 'We got to the gate ___. They were just closing it.', options: ['in the nick of time', 'on the dot', 'in no time'], answer: 0 },
      { q: '€9 for a small water? What a ___!', options: ['rip-off', 'bargain', 'windfall'], answer: 0 },
      { q: 'Since I lost my job, we’ve had to ___.', options: ['tighten our belts', 'kill time', 'break the bank'], answer: 0 },
      { q: 'It’s seven o’clock. Let’s ___ and finish tomorrow.', options: ['call it a day', 'make ends meet', 'save the day'], answer: 0 },
      { q: 'The meeting starts at 9 ___. Don’t be late.', options: ['on the dot', 'in the nick of time', 'at the drop of a hat'], answer: 0 },
      { q: 'Prague flats ___ these days.', options: ['cost an arm and a leg', 'cost peanuts', 'kill time'], answer: 0 },
      { q: 'With two kids and one salary, it’s hard to ___.', options: ['make ends meet', 'call it a day', 'tighten the time'], answer: 0 },
      { q: 'My train was late, so I ___ in the bookshop.', options: ['killed time', 'saved time', 'called it a day'], answer: 0 },
    ],
  },
  'idioms-food-b1': {
    type: 'match', level: 'B1', pack: 'Idioms by topic: food', area: V, tags: ['idioms', 'food'],
    title: 'Food idioms: a piece of cake',
    description: 'English is full of food. What do these really mean?',
    pairs: [
      ['a piece of cake', 'very easy'],
      ['not my cup of tea', 'not something I like'],
      ['spill the beans', 'tell a secret'],
      ['the best thing since sliced bread', 'a great new idea'],
      ['in a nutshell', 'in a few words'],
      ['take something with a pinch of salt', 'not believe it completely'],
      ['bring home the bacon', 'earn money for the family'],
      ['a couch potato', 'a person who watches TV all day'],
    ],
  },
  'idioms-food-gap-b1': {
    type: 'gap', level: 'B1', pack: 'Idioms by topic: food', area: V, tags: ['idioms', 'food'],
    title: 'Food idioms: write the missing word',
    description: 'Each gap is one food word.',
    instructions: 'Write one word: cake, tea, beans, bread, nutshell, salt, bacon, potato.',
    items: [
      { text: "Don't worry about the test. It's a piece of ___.", answer: 'cake' },
      { text: "Opera isn't really my cup of ___.", answer: 'tea' },
      { text: "Who spilled the ___? It was supposed to be a surprise party!", answer: 'beans' },
      { text: "He thinks his new app is the best thing since sliced ___.", answer: 'bread' },
      { text: "In a ___, the project is late and over budget.", answer: 'nutshell' },
      { text: "He says he speaks six languages, but take that with a pinch of ___.", answer: 'salt' },
      { text: "In their family, she's the one who brings home the ___.", answer: 'bacon' },
      { text: "Get off the sofa! You're turning into a couch ___.", answer: 'potato' },
    ],
  },

  /* ---------- The news and media ---------- */
  'media-words-b2': {
    type: 'match', level: 'B2', pack: 'The news and media', area: V, tags: ['media', 'news'],
    title: 'News words: headline, source, clickbait',
    description: 'Words you need to talk about the news.',
    pairs: [
      ['a headline', 'the title of a news story'],
      ['clickbait', 'a title made only to get clicks'],
      ['a source', 'where the information comes from'],
      ['breaking news', 'news that is happening right now'],
      ['biased', 'showing only one side'],
      ['to go viral', 'to spread very fast online'],
      ['fact-check', 'find out if something is true'],
      ['a paywall', 'you must pay to read the article'],
    ],
  },
  'media-gap-b2': {
    type: 'gap', shuffle: false, level: 'B2', pack: 'The news and media', area: V, tags: ['media', 'news'],
    title: 'The story that wasn’t true',
    description: 'In 1957 the BBC showed Swiss farmers picking spaghetti from trees. It was an April Fool. Fill the gaps.',
    instructions: 'Write one word: viral, headline, source, fact-check, biased, hoax, broadcast, believed.',
    items: [
      { text: 'On 1 April 1957 the BBC ___ a short film about a spaghetti harvest in Switzerland.', answer: ['broadcast', 'broadcasted'] },
      { text: 'Hundreds of viewers ___ it and called to ask how to grow their own spaghetti tree.', answer: 'believed' },
      { text: 'The BBC was a trusted ___, so nobody thought it could be a joke.', answer: 'source' },
      { text: 'Today we call a story like this a ___.', answer: 'hoax' },
      { text: 'If it happened today, the video would go ___ in an hour.', answer: 'viral' },
      { text: 'Before you share a shocking ___, read the whole article.', answer: 'headline' },
      { text: 'Websites like Snopes ___ stories for you.', answer: ['fact-check', 'factcheck'] },
      { text: 'A ___ article shows only one side of the story.', answer: 'biased' },
    ],
  },
  'media-wheel-b2': {
    type: 'wheel', level: 'B2', pack: 'The news and media', area: O, tags: ['media', 'news', 'speaking'],
    title: 'You and the news',
    description: 'Talk about how you get your news.',
    instructions: 'Spin the wheel and talk for one minute.',
    items: [
      'Where did you read the last news story you remember?',
      'Have you ever shared something that turned out to be fake?',
      'Would you pay for a newspaper online? How much?',
      'Which news story from this year surprised you most?',
      'Your grandmother sends you a shocking video. What do you do?',
      'Do you read the article or just the headline? Be honest.',
      'Which app do you open first in the morning?',
      'What was the last thing you saw go viral?',
    ],
  },

  /* ---------- Past perfect continuous ---------- */
  'past-perfect-cont-quiz-b2': {
    type: 'quiz', level: 'B2', pack: 'Past perfect continuous: had been doing', area: G, tags: ['past perfect continuous', 'past perfect', 'narrative tenses'],
    title: 'had done or had been doing?',
    description: 'had been + -ing = a long action before another past moment, often with a visible result.',
    items: [
      { q: 'Her eyes were red. She ___.', options: ['had been crying', 'had cried', 'was cry'], answer: 0, explain: 'A long action with a result you can see.' },
      { q: 'By 2010 he ___ three books.', options: ['had written', 'had been writing', 'has written'], answer: 0, explain: 'Three books = finished, counted → past perfect simple.' },
      { q: 'We ___ for an hour when the bus finally came.', options: ['had been waiting', 'had waited', 'have been waiting'], answer: 0, explain: 'for an hour + duration → had been waiting.' },
      { q: 'The ground was wet. It ___ all night.', options: ['had been raining', 'has rained', 'had rain'], answer: 0 },
      { q: 'When I arrived, they ___ the cake. There was none left.', options: ['had eaten', 'had been eating', 'were eaten'], answer: 0, explain: 'The cake is gone = finished → had eaten.' },
      { q: 'She was tired because she ___ since 6 a.m.', options: ['had been working', 'had worked', 'was working'], answer: 0 },
      { q: 'How long ___ there before you moved to Prague?', options: ['had you been living', 'have you lived', 'did you living'], answer: 0 },
      { q: 'I ___ him before. This was our first meeting.', options: ['had never met', 'had never been meeting', 'never met'], answer: 0, explain: 'State/experience → simple, not continuous.' },
    ],
  },

  /* ---------- Future forms B2 ---------- */
  'future-forms-quiz-b2': {
    type: 'quiz', level: 'B2', pack: 'Future forms: will, going to, present continuous', area: G, tags: ['future', 'will', 'going to'],
    title: 'Which future?',
    description: 'will · going to · present continuous · future continuous · future perfect',
    items: [
      { q: 'Look at those clouds. It ___ rain.', options: ["'s going to", "'ll", 'is raining'], answer: 0, explain: 'Evidence now → going to.' },
      { q: "I ___ my dentist at 3 tomorrow. It's in my calendar.", options: ["'m seeing", "'ll see", 'see'], answer: 0, explain: 'Fixed arrangement → present continuous.' },
      { q: "The phone's ringing. — I ___ it!", options: ["'ll get", "'m going to get", 'get'], answer: 0, explain: 'Decision at this moment → will.' },
      { q: 'This time next week I ___ on a beach in Greece.', options: ["'ll be lying", "'ll lie", 'lie'], answer: 0, explain: 'In progress at a future time → future continuous.' },
      { q: 'By the time you get home, I ___ dinner.', options: ["'ll have made", "'ll make", 'make'], answer: 0, explain: 'Finished before a future moment → future perfect.' },
      { q: 'The train ___ at 7.15, so don’t be late.', options: ['leaves', 'will be leaving', 'is going to leave'], answer: 0, explain: 'Timetables → present simple.' },
      { q: "I've decided. I ___ learn to drive this year.", options: ["'m going to", "'ll be", "'m learning to"], answer: 0, explain: 'A plan decided before → going to.' },
      { q: "___ you be using the car tonight? I'd love to borrow it.", options: ['Will', 'Are', 'Do'], answer: 0, explain: 'Will you be + -ing = a polite question about plans.' },
    ],
  },

  /* ---------- Articles B1+ ---------- */
  'articles-gap-b1': {
    type: 'gap', shuffle: false, level: 'B1', pack: 'Articles: a, the or nothing', area: G, tags: ['articles', 'Czech mistakes'],
    title: 'The man who sold the Eiffel Tower',
    description: 'A true story from 1925. Write a, an, the, or – (nothing).',
    instructions: 'Write a, an, the, or a dash (–) for no article.',
    items: [
      { text: 'In 1925, ___ man called Victor Lustig read a newspaper article in Paris.', answer: 'a' },
      { text: 'The article said that ___ Eiffel Tower was expensive to repair.', answer: 'the' },
      { text: 'Lustig had ___ idea: he would sell it.', answer: 'an' },
      { text: 'He invited six businessmen to ___ expensive hotel.', answer: 'an' },
      { text: 'He told them that ___ government wanted to sell the tower for scrap metal.', answer: 'the' },
      { text: 'One of ___ businessmen paid him a lot of money.', answer: 'the' },
      { text: 'Lustig took ___ money and went to Vienna.', answer: 'the' },
      { text: 'The businessman was too embarrassed to go to ___ police.', answer: 'the' },
      { text: '___ people still call Lustig "the man who sold the Eiffel Tower".', answer: ['-', '–', 'nothing', 'no article'] },
    ],
  },

  /* ---------- C1 inversion ---------- */
  'inversion-quiz-c1': {
    type: 'quiz', level: 'C1', pack: 'Inversion and cleft sentences', area: G, tags: ['inversion', 'emphasis', 'formal'],
    title: 'Never have I … : inversion',
    description: 'After a negative word at the start, the verb comes before the subject.',
    items: [
      { q: 'Never ___ such a beautiful sunset.', options: ['have I seen', 'I have seen', 'I saw'], answer: 0 },
      { q: 'Not only ___ late, but he also forgot the tickets.', options: ['was he', 'he was', 'he is'], answer: 0 },
      { q: 'Hardly ___ sat down when the phone rang.', options: ['had I', 'I had', 'did I'], answer: 0, explain: 'Hardly had … when …' },
      { q: 'Under no circumstances ___ open this door.', options: ['should you', 'you should', 'you must'], answer: 0 },
      { q: 'Little ___ that she was about to become famous.', options: ['did she know', 'she knew', 'knew she'], answer: 0 },
      { q: 'Only after the meeting ___ how serious it was.', options: ['did I realise', 'I realised', 'I did realise'], answer: 0 },
      { q: '___ known, I would have called you.', options: ['Had I', 'If I', 'I had'], answer: 0, explain: 'Had I known = If I had known.' },
      { q: 'Rarely ___ a film that makes me cry.', options: ['do I watch', 'I watch', 'I do watch'], answer: 0 },
    ],
  },
};
Object.assign(window.EXERCISES = window.EXERCISES || {}, ADD);
})();
