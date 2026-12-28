/* The learning road of a topic page (28 Dec 2026, Ondrej's idea). Only for people who press "Start learning"; everybody else just opens an exercise.
   The road: the four exercises of the topic path (topicPath in build.js), the explanation in the middle, three more exercises (one of them a listening),
   then two exercises 2 days later and two more 3 days after that. Then the topic is completed.
   To put a road on another topic: add it here. The topic needs an explanation (EXPLAINED in build.js), exercises that end with a result, and none of them twice. build.js checks it.
   The road itself is drawn by practice/road.js; the end screen of an exercise on the road is in practice/app.js (EX_ROAD). */
'use strict';
module.exports = {
  'Past simple': {
    after: ['past-simple-order', 'steps-past-2', 'listen-hachiko-a2'],
    later: [['past-gap', 'mistake-18-fix'], ['budapest-story-gap', 'steps-past-3']],
  },
};
