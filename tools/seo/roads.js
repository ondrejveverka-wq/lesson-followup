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
    mail: true,
    after: ['ps-he-gap', 'ps-order', 'listen-restaurant-a1'],
    later: [['ps-dodoes-quiz', 'steps-ps1-2'], ['ps-negative-gap', 'steps-ps2-3']],
  },
  'The verb be': {
    mail: true,
    after: ['be-order', 'steps-be-2', 'listen-train-a1'],
    later: [['steps-be-3', 'mistake-20-fix'], ['ps-be-or-do-circle', 'ps-sort-be-or-do']],
  },
  'Present perfect': {
    mail: true,
    after: ['pp-basic-gap', 'pp-for-since', 'listen-viewing-b1'],
    later: [['just-yet-gap', 'steps-pp-2'], ['past-or-perfect', 'steps-pp-past-2']],
  },
  'Past continuous': {
    mail: true,
    after: ['zoo-mistakes-gap', 'pastcont-mistakes-circle', 'listen-dancing-b2'],
    later: [['zoo-actions-match', 'usa-pastcont-gap'], ['usa-mixed-gap', 'usa-quiz']],
  },
  'Future forms': {
    mail: true,
    after: ['steps-goingto-3', 'present-for-future-quiz', 'listen-delivery-b1'],
    later: [['ppf-gap', 'present-for-future-gap'], ['future-continuous-quiz', 'ppf-order']],
  },
  'Modal verbs': {
    mail: true,
    after: ['modals-meaning-sort', 'have-to-quiz', 'listen-hotel-a2'],
    later: [['modals-quiz', 'kinball-quiz'], ['modals-gap', 'deduction-quiz-b1']],
  },
  'Conditionals': {
    mail: true,
    after: ['conjunctions-b1-quiz', 'third-conditional-gap', 'listen-launch-b2'],
    later: [['if-alternatives-quiz', 'third-conditional-quiz'], ['b2-mixed-conditionals', 'if-alternatives-match']],
  },
  'Passive voice': {
    mail: true,
    after: ['passive-gap', 'passive-order', 'listen-four-day-week-b2'],
    later: [['budapest-passive-gap', 'passive-b2-gap'], ['reporting-passive-gap', 'b2-reporting-passive']],
  },
  'Articles': {
    mail: true,
    after: ['articles-gap', 'mistake-06-choose', 'listen-eiffel-b1'],
    later: [['articles-gap-b1', 'mistake-06-fix'], ['articles-quiz-b1', 'articles-b2-quiz']],
  },
  'Prepositions': {
    mail: true,
    after: ['prep-time-quiz', 'prep-place-quiz', 'listen-pharmacy-a1'],
    later: [['prepositions-gap', 'dep-prep-gap'], ['prep-dependent-gap', 'b2-prepositions-adjectives']],
  },
  'Comparatives and superlatives': {
    mail: true,
    after: ['comp-gap', 'steps-compare-2', 'listen-shopping-a2'],
    later: [['superlative-gap', 'mistake-19-fix'], ['compare-sup-quiz', 'steps-compare-3']],
  },
  'Much, many, some, any': {
    mail: true,
    after: ['few-little-quiz', 'mistake-04-choose', 'listen-toast-a2'],
    later: [['mistake-04-fix', 'mistake-05-choose'], ['mistake-05-fix', 'both-either-quiz']],
  },
  'Linking words': {
    mail: true,
    after: ['linking-quiz', 'linking-gap', 'listen-shortest-war-b1'],
    later: [['linking-contrast-quiz', 'linking-order'], ['linking-contrast-gap', 'linking-reason-quiz']],
  },
  'Questions': {
    mail: true,
    after: ['question-order', 'past-questions-gap', 'listen-interview-a2'],
    later: [['mistake-11-choose', 'mistake-11-fix'], ['ps-question-gap', 'ps-question-order2']],
  },
  'Pronouns and possessives': {
    mail: true,
    after: ['pron-quiz', 'pron-gap', 'listen-whose-bag-a1'],
    later: [['this-that-quiz', 'reflexive-quiz'], ['reflexive-gap', 'reflexive-match']],
  },
  'Word formation': {
    mail: true,
    after: ['mistake-13-choose', 'word-formation-gap', 'listen-inventor-b1'],
    later: [['negative-prefix-quiz', 'mistake-13-fix'], ['word-formation-b2-gap', 'make-verbs-gap']],
  },
  'Phrasal verbs': {
    mail: true,
    after: ['pv-gap', 'pv-relationships-match', 'listen-monday-b1'],
    later: [['pv-relationships-gap', 'phrasal-b2-match'], ['phrasal-b2-gap', 'b2-phrasal-quiz']],
  },
  'Idioms': {
    mail: true,
    after: ['idioms-b2-match', 'idioms-money-time-b2', 'listen-party-b2'],
    later: [['idioms-money-time-quiz-b2', 'everyday-idioms'], ['c1-idioms', 'idioms-c1-match']],
  },
  'Question tags': {
    mail: true,
    after: ['tags-gap', 'tags-build-order', 'listen-neighbours-b1'],
    later: [['tags-fix-write', 'ps-short-answer-gap'], ['question-tags-b2-quiz', 'tags-special-quiz']],
  },
  'Present continuous': {
    mail: true,
    after: ['pc-now-gap', 'pc-mistakes-circle', 'listen-airport-a2'],
    later: [['ps-pc-gap', 'state-verbs-sort'], ['action-state-sort', 'future-forms-quiz-b2']],
  },
  'Reported speech': {
    mail: true,
    after: ['rs-time-words-quiz', 'rs-gap', 'listen-gossip-b2'],
    later: [['rs-questions-order', 'rs-quiz'], ['reported-q-gap', 'b2-reported-questions']],
  },
  'Present perfect continuous': {
    mail: true,
    after: ['ppc-evidence-quiz', 'ppc-questions-order', 'listen-delay-b1'],
    later: [['ppc-mixed-circle', 'ppc-form-write'], ['ppc-how-long-gap', 'ppc-or-simple-quiz']],
  },
  'Polite questions': {
    mail: true,
    after: ['polite-choose-circle', 'polite-replies-quiz', 'listen-lost-tourist-b1'],
    later: [['indirect-q-order', 'mistake-12-choose'], ['indirect-fix-write', 'mistake-12-fix']],
  },
  'Verbs with -ing or to': {
    mail: true,
    after: ['mistake-14-choose', 'ing-to-meaning-quiz', 'listen-hobby-b1'],
    later: [['mistake-14-fix', 'ing-to-b2-quiz'], ['ing-to-b2-gap', 'verb-patterns-c1-gap']],
  },
  'Collocations': {
    mail: true,
    after: ['collocations-quiz', 'crime-gap-b2', 'listen-storm-b2'],
    later: [['collocations-c1-quiz', 'c1-collocations-match'], ['c1-verb-noun-gap', 'intensifiers-c1-quiz']],
  },
  'Inversion and cleft sentences': {
    mail: true,
    after: ['inversion-gap-c1', 'c1-cleft-sentences', 'listen-museum-c1'],
    later: [['inversion-fix-write', 'inversion-quiz-c1'], ['inversion-hardly-quiz', 'c1-inversion']],
  },
  'Make or do': {
    mail: true,
    after: ['make-do-phrases-quiz', 'make-do-build-order', 'listen-mess-a2'],
    later: [['make-do-work-gap', 'mistake-08-choose'], ['make-or-do', 'make-do-odd-circle']],
  },
  'Past perfect': {
    mail: true,
    after: ['pperf-join-write', 'past-perfect-cont-quiz-b2', 'listen-brothers-b2'],
    later: [['pastperfect-gap', 'pperf-mistakes-circle'], ['pastperfect-order', 'narrative-gap-b2']],
  },
  'Relative clauses': {
    mail: true,
    after: ['relative-quiz', 'rel-join-write', 'listen-wedding-photo-b1'],
    later: [['b2-relative-clauses', 'relative-b2-gap'], ['rel-commas-quiz', 'relative-b2-quiz']],
  },
  'So, such, too, enough': {
    mail: true,
    after: ['so-such-gap', 'enough-order', 'listen-camping-b1'],
    later: [['so-that-gap', 'too-enough-write'], ['so-such-b2-quiz', 'so-such-mix-circle']],
  },
  'Wishes': {
    mail: true,
    after: ['wish-past-gap', 'wish-build-order', 'listen-village-b2'],
    later: [['wish-would-quiz', 'wish-gap'], ['wish-rewrite-write', 'unreal-past-c1-quiz']],
  },
  'There is, there are': {
    mail: true,
    after: ['there-it-circle', 'there-order', 'listen-new-flat-a2'],
    later: [['there-past-gap', 'steps-there-3'], ['there-some-any-gap', 'there-fix-write']],
  },
  'Have something done': {
    mail: true,
    after: ['cause-who-quiz', 'cause-tenses-gap', 'listen-renovation-b1'],
    later: [['causative-b2-gap', 'cause-bad-luck-circle'], ['causative-b2-order', 'cause-rewrite-write']],
  },
  'Used to': {
    mail: true,
    after: ['used-questions-order', 'used-now-write', 'listen-grandma-b1'],
    later: [['used-be-get-gap', 'b2-used-to-get-used-to'], ['used-to-quiz-b2', 'used-fix-write']],
  },
  'Say, tell, speak, talk': {
    mail: true,
    after: ['say-tell-phrases-gap', 'say-tell-order-circle', 'listen-secret-recipe-b1'],
    later: [['say-tell-quiz', 'say-tell-order'], ['say-tell-fix-b1-write', 'say-tell-quiz-b2']],
  },
  'False friends': {
    mail: true,
    after: ['ff-things-quiz', 'mistake-16-choose', 'listen-chef-b1'],
    later: [['ff-actually-order', 'mistake-16-fix'], ['ff-meaning-b2-quiz', 'ff-swap-write']],
  },
  'All, every, whole, each, none': {
    after: ['ae-day-gap', 'ae-team-order', 'listen-class-trip-b1'],
    later: [['ae-everybody-gap', 'ae-fix-write'], ['ae-verb-quiz', 'ae-survey-write']],
  },
  'Dependent prepositions': {
    after: ['dp-feelings-gap', 'dp-noun-quiz', 'listen-career-advice-b1'],
    later: [['dp-verb-gap', 'dp-hotel-order'], ['dp-noun-gap', 'dp-fix-write']],
  },
  'During, for, while, by, until': {
    after: ['dw-deadline-circle', 'dw-which-quiz', 'listen-night-train-b1'],
    later: [['dw-word-gap', 'dw-present-order'], ['dw-fix-write', 'dw-fix-two-write']],
  },
  'Bored or boring': {
    after: ['ei-which-quiz', 'ei-after-gap', 'listen-after-film-b1'],
    later: [['ei-museum-dialogue', 'ei-story-order'], ['ei-people-write', 'ei-fix-write']],
  },
  'Future continuous and future perfect': {
    after: ['fc-which-quiz', 'fc-trip-order', 'listen-next-summer-b2'],
    later: [['fc-plans-gap', 'fc-fix-write'], ['fc-form-gap', 'fc-report-write']],
  },
};
