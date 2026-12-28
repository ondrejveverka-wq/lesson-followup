/* The learning road of a topic page (28 Dec 2026, Ondrej's idea). Only for people who press "Start learning"; everybody else just opens an exercise.
   The road: the four exercises of the topic path (topicPath in build.js), the explanation in the middle, three more exercises (one of them a listening),
   then two exercises 2 days later and two more 3 days after that. Then the topic is completed.
   To put a road on another topic: add it here. The topic needs an explanation (EXPLAINED in build.js), exercises that end with a result, and none of them twice. build.js checks it.
   mail: true = the road offers the two reminder e-mails. Only for a topic that the live server knows (ROAD_TOPICS in teacher-worker/src/roads.js, then a deploy).
   The listening of a road uses the grammar of its topic (for example Modal verbs: "Could I change rooms?").
   The road itself is drawn by practice/road.js; the end screen of an exercise on the road is in practice/app.js (EX_ROAD). */
'use strict';
module.exports = {
  'Past simple': {
    after: ['past-simple-order', 'steps-past-2', 'listen-hachiko-a2'],
    later: [['past-gap', 'mistake-18-fix'], ['budapest-story-gap', 'steps-past-3']],
    mail: true,
  },
  'Present simple': {
    after: ['ps-he-gap', 'ps-order', 'listen-restaurant-a1'],
    later: [['ps-dodoes-quiz', 'steps-ps1-2'], ['ps-negative-gap', 'steps-ps2-3']],
    mail: true,
  },
  'The verb be': {
    after: ['be-order', 'steps-be-2', 'listen-train-a1'],
    later: [['steps-be-3', 'mistake-20-fix'], ['ps-be-or-do-circle', 'ps-sort-be-or-do']],
    mail: true,
  },
  'Present perfect': {
    after: ['pp-basic-gap', 'pp-for-since', 'listen-viewing-b1'],
    later: [['just-yet-gap', 'steps-pp-2'], ['past-or-perfect', 'steps-pp-past-2']],
    mail: true,
  },
  'Past continuous': {
    after: ['zoo-mistakes-gap', 'pastcont-mistakes-circle', 'listen-dancing-b2'],
    later: [['zoo-actions-match', 'usa-pastcont-gap'], ['usa-mixed-gap', 'usa-quiz']],
    mail: true,
  },
  'Future forms': {
    after: ['steps-goingto-3', 'present-for-future-quiz', 'listen-delivery-b1'],
    later: [['ppf-gap', 'present-for-future-gap'], ['future-continuous-quiz', 'ppf-order']],
    mail: true,
  },
  'Modal verbs': {
    after: ['modals-meaning-sort', 'have-to-quiz', 'listen-hotel-a2'],
    later: [['modals-quiz', 'kinball-quiz'], ['modals-gap', 'deduction-quiz-b1']],
    mail: true,
  },
  'Conditionals': {
    after: ['conjunctions-b1-quiz', 'third-conditional-gap', 'listen-launch-b2'],
    later: [['if-alternatives-quiz', 'third-conditional-quiz'], ['b2-mixed-conditionals', 'if-alternatives-match']],
    mail: true,
  },
  'Passive voice': {
    after: ['passive-gap', 'passive-order', 'listen-four-day-week-b2'],
    later: [['budapest-passive-gap', 'passive-b2-gap'], ['reporting-passive-gap', 'b2-reporting-passive']],
    mail: true,
  },
  'Articles': {
    after: ['articles-gap', 'mistake-06-choose', 'listen-eiffel-b1'],
    later: [['articles-gap-b1', 'mistake-06-fix'], ['articles-quiz-b1', 'articles-b2-quiz']],
    mail: true,
  },
  'Prepositions': {
    after: ['prep-time-quiz', 'prep-place-quiz', 'listen-pharmacy-a1'],
    later: [['prepositions-gap', 'dep-prep-gap'], ['prep-dependent-gap', 'b2-prepositions-adjectives']],
    mail: true,
  },
  'Comparatives and superlatives': {
    after: ['comp-gap', 'steps-compare-2', 'listen-shopping-a2'],
    later: [['superlative-gap', 'mistake-19-fix'], ['compare-sup-quiz', 'steps-compare-3']],
    mail: true,
  },
  'Much, many, some, any': {
    after: ['few-little-quiz', 'mistake-04-choose', 'listen-toast-a2'],
    later: [['mistake-04-fix', 'mistake-05-choose'], ['mistake-05-fix', 'both-either-quiz']],
    mail: true,
  },
  'Linking words': {
    after: ['linking-quiz', 'linking-gap', 'listen-shortest-war-b1'],
    later: [['linking-contrast-quiz', 'linking-order'], ['linking-contrast-gap', 'linking-reason-quiz']],
    mail: true,
  },
};
