/* Grammar topics that had too few exercises for their own page: present perfect continuous, past continuous, question tags.
   Written for the site, rules checked against Murphy's English Grammar in Use (own sentences). Added 24 Dec 2026. */
(function () {
const ADD = {
  /* ---------- Present perfect continuous ---------- */
  'ppc-how-long-gap': {
    type: 'gap', level: 'B1', pack: 'Present perfect continuous',
    title: 'How long have you been …? Fill the gap',
    description: 'Write the missing part of have / has been + -ing.',
    instructions: 'Use the verb in brackets and press Enter.',
    items: [
      { text: 'How long have you ___ (learn) English?', answer: ['been learning'] },
      { text: 'She has been ___ (wait) for the bus for twenty minutes.', answer: ['waiting'] },
      { text: 'Why are your hands dirty? I ___ (work) in the garden.', answer: ["have been working", "'ve been working"] },
      { text: 'It ___ (snow) since the morning. The roads are white.', answer: ['has been snowing', "'s been snowing"] },
      { text: 'We ___ (not / sleep) well recently.', answer: ["haven't been sleeping", 'have not been sleeping'] },
      { text: 'Tom ___ (play) tennis since he was eight.', answer: ['has been playing', "'s been playing"] },
    ],
  },
  'ppc-or-simple-quiz': {
    type: 'quiz', level: 'B1', pack: 'Present perfect continuous',
    title: 'Been doing or done?',
    description: 'The activity (continuous) or the result and the number (simple)?',
    items: [
      { q: 'Why are you so tired?', options: ['What have you been doing?', 'What have you done?', 'What did you do?'], answer: 0 },
      { q: 'She has been writing emails all morning. She ___ six so far.', options: ['has written', 'has been writing', 'writes'], answer: 0 },
      { q: 'Paul ___ for two hours and he is still working.', options: ['has been working', 'is working', 'works'], answer: 0 },
      { q: 'I ___ the book. Here, you can have it.', options: ['have finished', 'have been finishing', 'finish'], answer: 0 },
      { q: 'The ground is wet. It ___.', options: ['has been raining', 'is raining', 'rains'], answer: 0 },
      { q: 'How many emails ___ today?', options: ['have you written', 'have you been writing', 'are you writing'], answer: 0 },
    ],
  },
  'ppc-mistakes-circle': {
    type: 'circle', level: 'B1', pack: 'Present perfect continuous',
    title: 'Common mistakes: since and for',
    description: 'Choose the right form. A mistake many Czech speakers make.',
    instructions: 'Tap the right form.',
    items: [
      { text: 'I {have been living|am living|live} here since 2015.' },
      { text: 'How long {have you been learning|do you learn|are you learning} English?' },
      { text: 'She {has been working|is working|works} here for three years.' },
      { text: 'It {has been raining|is raining|rains} all day and it is still raining.' },
      { text: 'We {have been waiting|are waiting|waited} since seven o\u2019clock.' },
      { text: 'I {have known|have been knowing|am knowing} her for ten years.' },
    ],
  },

  /* ---------- Past continuous ---------- */
  'pastcont-form-gap': {
    type: 'gap', level: 'A2', pack: 'Past continuous',
    title: 'was / were + -ing: fill the gap',
    description: 'Write the past continuous of the verb in brackets.',
    instructions: 'Use the verb in brackets and press Enter.',
    items: [
      { text: 'At eight o\u2019clock last night I ___ (cook) dinner.', answer: ['was cooking'] },
      { text: 'They ___ (not / watch) TV. They were asleep.', answer: ["weren't watching", 'were not watching'] },
      { text: 'What were you ___ (do) at ten o\u2019clock?', answer: ['doing'] },
      { text: 'She ___ (talk) on the phone when I came in.', answer: ['was talking'] },
      { text: 'We ___ (play) football when it started to rain.', answer: ['were playing'] },
      { text: 'It ___ (rain) all morning, so we stayed at home.', answer: ['was raining'] },
    ],
  },
  'pastcont-interrupted-quiz': {
    type: 'quiz', level: 'A2', pack: 'Past continuous',
    title: 'In the middle of something',
    description: 'Past continuous for the longer action, past simple for the short one.',
    items: [
      { q: 'I ___ home when it started to snow.', options: ['was walking', 'walked', 'am walking'], answer: 0 },
      { q: 'The children ___ when we got home.', options: ['were sleeping', 'slept', 'sleep'], answer: 0 },
      { q: 'I ___ a wallet on the bus. It was lying under a seat.', options: ['found', 'was finding', 'find'], answer: 0 },
      { q: 'We ___ dinner when somebody knocked on the door.', options: ['were having', 'had', 'have'], answer: 0 },
      { q: 'She ___ the answer, so she kept quiet.', options: ["didn't know", "wasn't knowing", "doesn't know"], answer: 0, explain: 'Know is a state verb: we do not normally use it in the continuous.' },
    ],
  },
  'pastcont-mistakes-circle': {
    type: 'circle', level: 'B1', pack: 'Past continuous',
    title: 'Common mistakes: was doing',
    description: 'Choose the right form. A mistake many Czech speakers make.',
    instructions: 'Tap the right form.',
    items: [
      { text: 'I {was reading|read|am reading} a book when you called.' },
      { text: 'They {weren\u2019t listening|not were listening|weren\u2019t listen} to the teacher.' },
      { text: 'What {were you doing|you were doing|did you doing} at nine o\u2019clock?' },
      { text: 'We {were having|had|have} dinner when the lights went out.' },
      { text: 'He {was driving|were driving|was drive} to work when he had an accident.' },
      { text: 'I {knew|was knowing|have been knowing} the answer, but I said nothing.' },
    ],
  },

  /* ---------- Question tags ---------- */
  'tags-a2-quiz': {
    type: 'quiz', level: 'A2', pack: 'Question tags',
    title: 'You are a teacher, aren\u2019t you?',
    description: 'A positive sentence gets a negative tag, a negative sentence a positive tag.',
    items: [
      { q: 'You are a teacher, ___?', options: ["aren't you", "don't you", 'are you'], answer: 0 },
      { q: "He doesn't smoke, ___?", options: ['does he', "doesn't he", 'is he'], answer: 0 },
      { q: 'They live in Prague, ___?', options: ["don't they", "aren't they", 'do they'], answer: 0 },
      { q: "She can't swim, ___?", options: ['can she', "can't she", 'does she'], answer: 0 },
      { q: 'We were late, ___?', options: ["weren't we", "didn't we", 'were we'], answer: 0 },
      { q: 'He will come, ___?', options: ["won't he", "doesn't he", 'will he'], answer: 0 },
    ],
  },
  'tags-a2-gap': {
    type: 'gap', level: 'A2', pack: 'Question tags',
    title: 'Question tags: write the tag',
    description: 'Write only the tag, for example: isn\'t it',
    items: [
      { text: 'You like pizza, ___?', answer: ["don't you", 'do not you'] },
      { text: "She isn't from Brno, ___?", answer: ['is she'] },
      { text: "They didn't call, ___?", answer: ['did they'] },
      { text: "He's a nurse, ___?", answer: ["isn't he"] },
      { text: 'We can park here, ___?', answer: ["can't we"] },
      { text: 'It was cold yesterday, ___?', answer: ["wasn't it"] },
    ],
  },
  'tags-special-quiz': {
    type: 'quiz', level: 'B2', pack: 'Question tags',
    title: 'Let\u2019s \u2026 shall we? Don\u2019t \u2026 will you?',
    description: 'The special cases of question tags.',
    items: [
      { q: 'Let\u2019s have a coffee, ___?', options: ['shall we', "don't we", 'will you'], answer: 0 },
      { q: 'Don\u2019t be late, ___?', options: ['will you', 'do you', 'shall we'], answer: 0 },
      { q: 'I\u2019m right, ___?', options: ["aren't I", "amn't I", "isn't I"], answer: 0 },
      { q: 'You couldn\u2019t help me with this box, ___?', options: ['could you', "couldn't you", 'did you'], answer: 0 },
      { q: 'There were no free tables, ___?', options: ['were there', "weren't there", 'were they'], answer: 0 },
      { q: 'Eva should see a doctor, ___?', options: ["shouldn't she", "doesn't she", "won't she"], answer: 0 },
    ],
  },
  'too-enough-gap': {
    type: 'gap', level: 'A2', pack: 'too, enough, so, such',
    title: 'too, enough, too much, too many: fill the gap',
    description: 'Write too, enough, too much or too many.',
    items: [
      { text: 'This jacket is ___ small for me. Do you have a bigger one?', answer: ['too', 'much too', 'far too'] },
      { text: "I can't buy the bike. I don't have ___ money.", answer: ['enough'] },
      { text: "There are ___ chairs in this room. We can't move.", answer: ['too many'] },
      { text: "She isn't tall ___ to reach the top shelf.", answer: ['enough'] },
      { text: "I can't sleep. There is ___ noise outside.", answer: ['too much'] },
      { text: 'Slow down! You are driving ___ fast.', answer: ['too', 'much too', 'far too'] },
      { text: 'Is the soup warm ___, or should I heat it up?', answer: ['enough'] },
      { text: "It's ___ late to call her now. She is asleep.", answer: ['too', 'much too', 'far too'] },
    ],
  },
  'say-tell-gap': {
    type: 'gap', level: 'A2', pack: 'say or tell',
    title: 'say or tell? Write the right form',
    description: 'Write say, says, said, tell, tells or told.',
    items: [
      { text: 'She ___ me her name, but I forgot it.', answer: ['told'] },
      { text: 'What did he ___? I didn\u2019t hear it.', answer: ['say'] },
      { text: 'Grandma always ___ us funny stories at Christmas.', answer: ['tells', 'told'] },
      { text: 'Please ___ hello to your parents for me.', answer: ['say'] },
      { text: 'My boss ___ to me, \u201cGood job!\u201d', answer: ['said'] },
      { text: 'Can you ___ me the time, please?', answer: ['tell'] },
      { text: 'He walked out and didn\u2019t ___ goodbye.', answer: ['say'] },
      { text: 'Are you ___ the truth? (-ing)', answer: ['telling'] },
    ],
  },
};
Object.keys(ADD).forEach((k) => { ADD[k].area = 'grammar'; });
Object.assign(window.EXERCISES, ADD);
})();
