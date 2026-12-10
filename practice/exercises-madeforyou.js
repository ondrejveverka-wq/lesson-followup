/* "Made for you" sets: built from Ondra's "Create an activity" requests on the site.
   8 Dec 2026: B2, one student who uses simple linking words (but, so, and) instead of
   advanced ones. Topic: live cams, the Shibuya crossing in Tokyo and a safari waterhole. */
(function () {
const G = 'grammar', S = 'speaking';
const P = 'Made for you: live cams and linking words';
const T = ['linking words', 'live cams', 'Tokyo', 'safari', 'animals', 'travel', 'B2'];
const ADD = {
  'mfy-livecam-quiz-b2': {
    type: 'quiz', level: 'B2', pack: P, area: G, tags: T.concat(['moreover', 'consequently', 'whereas']),
    title: 'Live cams: upgrade the linking word',
    description: 'The simple word is in brackets. Choose the advanced word that means the same.',
    instructions: 'Read the sentence and the simple word in brackets. Choose the advanced linking word that fits.',
    items: [
      { q: 'The Shibuya crossing cam is free to watch. ___, it runs 24 hours a day. (= and also)', options: ['Moreover', 'Whereas', 'Consequently'], answer: 0, explain: 'Moreover adds one more point. It starts a new sentence, with a comma.' },
      { q: 'Tokyo is eight hours ahead of Prague in winter. ___, the crossing is almost empty when I watch it after dinner. (= so)', options: ['Nevertheless', 'Consequently', 'Whereas'], answer: 1, explain: 'Consequently = so, as a result. 20:00 in Prague is 04:00 in Tokyo.' },
      { q: 'The waterhole cam is in the Kenyan bush, ___ the Tokyo cam stands in the middle of a huge city. (= but)', options: ['moreover', 'as a result', 'whereas'], answer: 2, explain: 'whereas compares two different things in one sentence.' },
      { q: '___ the blurry picture, thousands of people watch the safari cam every night. (= the picture is bad, but…)', options: ['Although', 'However', 'Despite'], answer: 2, explain: 'Despite + a noun (the blurry picture). Although needs a whole sentence.' },
      { q: 'The lions slept all afternoon. ___, nothing happened on the cam until sunset. (= so)', options: ['As a result', 'In addition', 'Even though'], answer: 0 },
      { q: '___ the stream keeps working, we can watch the river crossing live. (= if)', options: ['Unless', 'Provided that', 'Whereas'], answer: 1, explain: 'Provided that = only if. Unless = if not.' },
      { q: 'Hippos stay in the water during the day ___ protect their skin from the sun. (= to)', options: ['so as to', 'so that', 'in order that'], answer: 0, explain: 'so as to + verb. so that and in order that need a whole sentence.' },
      { q: 'Night cams use infrared light. ___, you can see animals that are invisible to the human eye in the dark. (= because of this)', options: ['Thus', 'Whereas', 'Nonetheless'], answer: 0 },
      { q: '___ showing the famous crossing, the Shibuya cam also shows the giant video screens. (= and also)', options: ['In addition to', 'Owing to', 'Even though'], answer: 0, explain: 'In addition to + -ing (showing).' },
      { q: 'The stream stopped for an hour ___ a power cut. (= because of)', options: ['because', 'consequently', 'owing to'], answer: 2, explain: 'owing to + a noun (a power cut). because needs a whole sentence.' },
    ],
    rule: { en: [
      'Adding: and also → Moreover, / Furthermore, / What is more, (new sentence) · in addition to + -ing.',
      'Result: so → Consequently, / As a result, / Therefore, / Thus,',
      'Contrast: but → whereas / while (two different things) · Nevertheless, / Nonetheless, (new sentence) · although + sentence · despite + noun or -ing.',
      'Reason: because of → owing to / due to + noun.',
      'Condition: if → provided that / as long as · if not → unless.',
      'Purpose: to → so as to / in order to + verb · so that + sentence.',
    ] },
  },
  'mfy-livecam-gap-b2': {
    type: 'gap', level: 'B2', pack: P, area: G, tags: T.concat(['nevertheless', 'unless', 'provided that']),
    title: 'Live cams: write the advanced word',
    description: 'Each sentence needs an advanced linking word. The hint gives the simple word.',
    instructions: 'Write an advanced linking word (one, two or three words). Do not use the simple word from the hint.',
    items: [
      { text: '___ it was 3 a.m. in Tokyo, the crossing was not completely empty.', answer: ['even though', 'although', 'though'], hint: 'simple word: but' },
      { text: 'The cam has no sound. ___, it is strangely relaxing to watch.', answer: ['nevertheless', 'nonetheless', 'even so', 'still', 'however'], hint: 'simple word: but' },
      { text: 'I keep the safari cam open ___ I can see the animals when they come to drink.', answer: ['so that', 'in order that'], hint: 'simple word: so' },
      { text: 'The rain finally stopped. ___, the zebras came back to the river.', answer: ['consequently', 'as a result', 'therefore', 'thus'], hint: 'simple word: so' },
      { text: '___ the time difference, I usually watch Tokyo in the morning.', answer: ['owing to', 'due to', 'on account of'], hint: 'simple words: because of' },
      { text: 'The Tokyo cam shows crowds of people, ___ the safari cam shows wild animals.', answer: ['whereas', 'while', 'whilst'], hint: 'simple word: but' },
      { text: 'You will not see the lions hunt ___ you watch late at night.', answer: ['unless'], hint: 'simple words: if not' },
      { text: '___ sharing one planet, Tokyo and the Masai Mara look like two different worlds on screen.', answer: ['despite', 'in spite of'], hint: 'simple word: but' },
      { text: 'The camera can zoom in on a single bird. ___, it can turn a full 360 degrees.', answer: ['moreover', 'furthermore', 'in addition', 'what is more', 'what\'s more'], hint: 'simple word: also' },
      { text: 'Leave the stream running all night ___ your internet connection is fast enough.', answer: ['provided that', 'providing that', 'as long as', 'provided', 'providing'], hint: 'simple word: if' },
    ],
  },
  'mfy-livecam-write-b2': {
    type: 'write', level: 'B2', pack: P, area: G, tags: T.concat(['joining sentences']),
    title: 'Live cams: join the two sentences',
    description: 'Make one better sentence (or two) with the linking word in brackets.',
    instructions: 'Join the two sentences with the word in brackets. Start with the words given.',
    items: [
      { prompt: 'It was raining in Tokyo. People still crossed the street. (even though)', start: 'Even though', answer: ['Even though it was raining in Tokyo, people still crossed the street.'] },
      { prompt: 'The giraffe was thirsty. It waited for the lions to leave. (although)', start: 'Although', answer: ['Although the giraffe was thirsty, it waited for the lions to leave.'] },
      { prompt: 'The camera is old. It shows every detail. (in spite of + being)', start: 'In spite of', answer: ['In spite of being old, the camera shows every detail.', 'In spite of being old, it shows every detail.'] },
      { prompt: 'Shibuya is noisy at night. The waterhole is silent. (whereas)', start: 'Shibuya is noisy at night,', answer: ['Shibuya is noisy at night, whereas the waterhole is silent.'] },
      { prompt: 'The zebras saw a crocodile. They ran away. (as a result)', start: 'The zebras saw a crocodile.', answer: ['The zebras saw a crocodile. As a result, they ran away.', 'The zebras saw a crocodile. As a result they ran away.'] },
      { prompt: 'The cam works in the dark. It has an infrared light. (owing to + its)', start: 'The cam works in the dark', answer: ['The cam works in the dark owing to its infrared light.', 'The cam works in the dark, owing to its infrared light.'] },
      { prompt: 'You can watch the migration live. Your connection must be good. (provided that)', start: 'You can watch the migration live', answer: ['You can watch the migration live provided that your connection is good.', 'You can watch the migration live, provided that your connection is good.'] },
      { prompt: 'The crossing is famous. It appears in many films. (moreover)', start: 'The crossing is famous.', answer: ['The crossing is famous. Moreover, it appears in many films.', 'The crossing is famous. Moreover, it also appears in many films.'] },
    ],
  },
  'mfy-livecam-speak-b2': {
    type: 'speak', level: 'B2', pack: P, area: S, tags: T.concat(['speaking']),
    title: 'Live cams: say it with better linking words',
    description: 'Short speaking tasks. Use at least one advanced linking word in every answer.',
    instructions: 'Read the task. Answer out loud in two or three sentences. Then show a possible answer.',
    prompts: [
      ['Describe what you might see on the Shibuya crossing cam at rush hour. Compare people and cars.', 'Hundreds of people cross at the same time, whereas the cars wait patiently at the lights.', 'whereas · while · meanwhile'],
      ['Why do people watch live cams? Give two reasons.', 'Firstly, it is surprisingly relaxing. Moreover, you can see places you may never visit.', 'firstly · moreover · what is more'],
      ['Tokyo cam or safari cam: which one would you choose? Why?', 'I would choose the safari cam, even though nothing happens for hours, because the moment an elephant arrives is magic.', 'even though · nevertheless · because of this'],
      ['Have you ever stayed up late to watch something live? What happened the next day?', 'I once watched a rocket launch at 2 a.m. Consequently, I was exhausted at work the next day.', 'consequently · as a result · despite'],
      ['A friend says live cams are a waste of time. Disagree politely.', 'I see your point. Nevertheless, a cam can teach you more about animals than a whole documentary.', 'nevertheless · on the other hand · admittedly'],
      ['Explain the time difference between Prague and Tokyo to a friend.', 'Tokyo is eight hours ahead in winter. Therefore, when we have lunch, people there are going to bed.', 'therefore · consequently · whereas'],
      ['Which animal would you most like to see at the waterhole, and why?', 'I would love to see a leopard, owing to how rarely they appear during the day.', 'owing to · due to · in addition to'],
      ['Would you like to go on a real safari? What could stop you?', 'I would love to, provided that I could afford it. Unless the flights get cheaper, though, it will stay a dream.', 'provided that · unless · owing to'],
    ],
  },
  'extreme-adj-match-2': {
    type: 'match', level: 'B1', pack: 'Extreme adjectives: freezing, starving, huge', area: 'vocab', tags: ['adjectives'],
    title: 'very cold = freezing · Volume 2',
    description: 'More strong words that already mean "very".',
    instructions: 'Tap the normal words, then the strong adjective with the same meaning.',
    pairs: [
      ['very happy', 'delighted'],
      ['very good', 'brilliant'],
      ['very funny', 'hilarious'],
      ['very clean', 'spotless'],
      ['very surprised', 'astonished'],
      ['very crowded', 'packed'],
      ['very beautiful', 'gorgeous'],
      ['very interesting', 'fascinating'],
      ['very wet', 'soaked'],
      ['very old', 'ancient'],
    ],
  },
  'dispatch-match-2': {
    type: 'match', level: 'B1', pack: 'Dispatch Desk', area: 'vocab', tags: ['logistics'],
    title: 'Logistics words · Volume 2',
    description: 'More words from the warehouse and the road.',
    instructions: 'Tap a word, then its meaning.',
    pairs: [
      ['a warehouse', 'a large building where goods are stored'],
      ['a forklift', 'a small vehicle that lifts heavy loads'],
      ['a delivery note', 'a paper listing what arrives with the goods'],
      ['a supplier', 'a company that provides goods to another company'],
      ['a loading bay', 'the place where lorries are filled or emptied'],
      ['stock', 'goods kept ready to sell or use'],
      ['a deadline', 'the latest time something must be done'],
      ['to unload', 'to take goods out of a vehicle'],
      ['customs', 'the officials who check goods crossing a border'],
      ['a consignment', 'a group of goods sent together to one buyer'],
    ],
  },
};
Object.assign(window.EXERCISES = window.EXERCISES || {}, ADD);
})();
