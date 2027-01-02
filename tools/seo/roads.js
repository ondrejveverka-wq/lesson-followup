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
    after: ['tell-past-simple-quiz', 'steps-past-2', 'listen-hachiko-a2'],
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
    after: ['tell-present-perfect-quiz', 'pp-for-since', 'listen-viewing-b1'],
    later: [['just-yet-gap', 'steps-pp-2'], ['past-or-perfect', 'steps-pp-past-2']],
  },
  'Past continuous': {
    mail: true,
    after: ['tell-past-continuous-quiz', 'pastcont-mistakes-circle', 'listen-dancing-b2'],
    later: [['zoo-actions-match', 'usa-pastcont-gap'], ['usa-mixed-gap', 'usa-quiz']],
  },
  'Future forms': {
    mail: true,
    after: ['tell-future-quiz', 'present-for-future-quiz', 'listen-delivery-b1'],
    later: [['ppf-gap', 'present-for-future-gap'], ['future-continuous-quiz', 'ppf-order']],
  },
  'Modal verbs': {
    mail: true,
    after: ['tell-modal-verbs-quiz', 'have-to-quiz', 'listen-hotel-a2'],
    later: [['modals-quiz', 'kinball-quiz'], ['modals-gap', 'deduction-quiz-b1']],
  },
  'Conditionals': {
    mail: true,
    after: ['tell-conditionals-quiz', 'third-conditional-gap', 'listen-launch-b2'],
    later: [['if-alternatives-quiz', 'third-conditional-quiz'], ['b2-mixed-conditionals', 'if-alternatives-match']],
  },
  'Passive voice': {
    mail: true,
    after: ['tell-passive-quiz', 'passive-gap', 'listen-four-day-week-b2'],
    later: [['budapest-passive-gap', 'passive-b2-gap'], ['reporting-passive-gap', 'b2-reporting-passive']],
  },
  'Articles': {
    mail: true,
    after: ['tell-articles-quiz', 'mistake-06-choose', 'listen-eiffel-b1'],
    later: [['articles-gap-b1', 'mistake-06-fix'], ['articles-quiz-b1', 'articles-b2-quiz']],
  },
  'Prepositions': {
    mail: true,
    after: ['prep-time-quiz', 'prep-place-quiz', 'listen-pharmacy-a1'],
    later: [['prepositions-gap', 'dep-prep-gap'], ['prep-dependent-gap', 'b2-prepositions-adjectives']],
  },
  'Comparatives and superlatives': {
    mail: true,
    after: ['tell-comparing-quiz', 'comp-gap', 'listen-shopping-a2'],
    later: [['superlative-gap', 'mistake-19-fix'], ['compare-sup-quiz', 'steps-compare-3']],
  },
  'Much, many, some, any': {
    mail: true,
    after: ['tell-few-some-quiz', 'mistake-04-choose', 'listen-toast-a2'],
    later: [['mistake-04-fix', 'mistake-05-choose'], ['mistake-05-fix', 'both-either-quiz']],
  },
  'Linking words': {
    mail: true,
    after: ['tell-linking-words-quiz', 'linking-gap', 'listen-shortest-war-b1'],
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
    after: ['tell-tags-quiz', 'tags-build-order', 'listen-neighbours-b1'],
    later: [['tags-fix-write', 'ps-short-answer-gap'], ['question-tags-b2-quiz', 'tags-special-quiz']],
  },
  'Present continuous': {
    mail: true,
    after: ['tell-present-quiz', 'pc-mistakes-circle', 'listen-airport-a2'],
    later: [['ps-pc-gap', 'state-verbs-sort'], ['action-state-sort', 'future-forms-quiz-b2']],
  },
  'Reported speech': {
    mail: true,
    after: ['tell-reported-speech-quiz', 'rs-gap', 'listen-gossip-b2'],
    later: [['rs-questions-order', 'rs-quiz'], ['reported-q-gap', 'b2-reported-questions']],
  },
  'Present perfect continuous': {
    mail: true,
    after: ['tell-ppc-quiz', 'ppc-questions-order', 'listen-delay-b1'],
    later: [['ppc-mixed-circle', 'ppc-form-write'], ['ppc-how-long-gap', 'ppc-or-simple-quiz']],
  },
  'Polite questions': {
    mail: true,
    after: ['polite-choose-circle', 'polite-replies-quiz', 'listen-lost-tourist-b1'],
    later: [['indirect-q-order', 'mistake-12-choose'], ['indirect-fix-write', 'mistake-12-fix']],
  },
  'Verbs with -ing or to': {
    mail: true,
    after: ['tell-ing-or-to-quiz', 'ing-to-meaning-quiz', 'listen-hobby-b1'],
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
    after: ['tell-past-perfect-quiz', 'past-perfect-cont-quiz-b2', 'listen-brothers-b2'],
    later: [['pastperfect-gap', 'pperf-mistakes-circle'], ['pastperfect-order', 'narrative-gap-b2']],
  },
  'Relative clauses': {
    mail: true,
    after: ['tell-relative-clauses-quiz', 'rel-join-write', 'listen-wedding-photo-b1'],
    later: [['b2-relative-clauses', 'relative-b2-gap'], ['rel-commas-quiz', 'relative-b2-quiz']],
  },
  'So, such, too, enough': {
    mail: true,
    after: ['tell-too-enough-quiz', 'enough-order', 'listen-camping-b1'],
    later: [['so-that-gap', 'too-enough-write'], ['so-such-b2-quiz', 'so-such-mix-circle']],
  },
  'Wishes': {
    mail: true,
    after: ['tell-wishes-quiz', 'wish-build-order', 'listen-village-b2'],
    later: [['wish-would-quiz', 'wish-gap'], ['wish-rewrite-write', 'unreal-past-c1-quiz']],
  },
  'There is, there are': {
    mail: true,
    after: ['there-it-circle', 'there-order', 'listen-new-flat-a2'],
    later: [['there-past-gap', 'steps-there-3'], ['there-some-any-gap', 'there-fix-write']],
  },
  'Have something done': {
    mail: true,
    after: ['tell-have-done-quiz', 'cause-tenses-gap', 'listen-renovation-b1'],
    later: [['causative-b2-gap', 'cause-bad-luck-circle'], ['causative-b2-order', 'cause-rewrite-write']],
  },
  'Used to': {
    mail: true,
    after: ['tell-used-to-quiz', 'used-now-write', 'listen-grandma-b1'],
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
    mail: true,
    after: ['ae-day-gap', 'ae-team-order', 'listen-class-trip-b1'],
    later: [['ae-everybody-gap', 'ae-fix-write'], ['ae-verb-quiz', 'ae-survey-write']],
  },
  'Dependent prepositions': {
    mail: true,
    after: ['tell-dependent-prepositions-quiz', 'dp-noun-quiz', 'listen-career-advice-b1'],
    later: [['dp-verb-gap', 'dp-hotel-order'], ['dp-noun-gap', 'dp-fix-write']],
  },
  'During, for, while, by, until': {
    mail: true,
    after: ['dw-deadline-circle', 'dw-which-quiz', 'listen-night-train-b1'],
    later: [['dw-word-gap', 'dw-present-order'], ['dw-fix-write', 'dw-fix-two-write']],
  },
  'Bored or boring': {
    mail: true,
    after: ['ei-which-quiz', 'ei-after-gap', 'listen-after-film-b1'],
    later: [['ei-museum-dialogue', 'ei-story-order'], ['ei-people-write', 'ei-fix-write']],
  },
  'Future continuous and future perfect': {
    mail: true,
    after: ['tell-future-time-quiz', 'fc-trip-order', 'listen-next-summer-b2'],
    later: [['fc-plans-gap', 'fc-fix-write'], ['fc-form-gap', 'fc-report-write']],
  },
  'Adjectives and adverbs': {
    mail: true,
    after: ['av-hardly-quiz', 'av-fix-write', 'listen-adverbs-inventor'],
    later: [['av-hard-gap', 'av-senses-circle'], ['av-exam-order', 'av-driver-dialogue']],
  },
  'Requests, offers and invitations': {
    mail: true,
    after: ['rq-restaurant-dialogue', 'rq-polite-write', 'listen-requests-restaurant'],
    later: [['rq-favour-quiz', 'rq-reply-circle'], ['rq-invite-order', 'rq-fix-write']],
  },
  'Two nouns together': {
    mail: true,
    after: ['nn-make-write', 'nn-fix-write', 'listen-nouns-library'],
    later: [['nn-shop-quiz', 'nn-home-circle'], ['nn-station-order', 'nn-trip-gap']],
  },
  'Clothes': {
    mail: true,
    after: ['clothes-quiz', 'clothes-wear-circle', 'listen-clothes-jacket'],
    later: [['clothes-shop-quiz', 'clothes-morning-gap'], ['clothes-suitcase-order', 'clothes-fix-write']],
  },
  'Irregular verbs': {
    mail: true,
    after: ['iv-third-gap', 'iv-have-quiz', 'listen-irregular-eiffel'],
    later: [['iv-pairs-circle', 'iv-fix-write'], ['iv-done-circle', 'iv-news-order']],
  },
  'Be used to, get used to': {
    mail: true,
    after: ['beused-habit-write', 'beused-job-gap', 'listen-usedto-grandma'],
    later: [['beused-abroad-dialogue', 'beused-meaning-quiz'], ['beused-form-gap', 'beused-order']],
  },
  'Ellipsis and substitution': {
    mail: true,
    after: ['ellipsis-c1-quiz', 'ell-short-quiz', 'listen-ellipsis-extracts'],
    later: [['ell-leave-order', 'ell-cut-write'], ['ell-formal-circle', 'ell-build-order']],
  },
  'Hedging and impersonal passives': {
    mail: true,
    after: ['hedging-c1-quiz', 'hedge-soft-order', 'listen-hedging-emu'],
    later: [['hedge-passive-write', 'hedge-word-gap'], ['hedge-soften-quiz', 'hedge-build-order']],
  },
  'Telling the time': {
    mail: true,
    after: ['time-quiz', 'time-day-quiz', 'listen-time-nighttrain'],
    later: [['time-past-to-quiz', 'time-when-gap'], ['time-station-dialogue', 'clock-hours-quiz']],
  },
  'Spelling and numbers': {
    mail: true,
    after: ['spelling-quiz', 'spelling-gap', 'listen-numbers-flats'],
    later: [['spell-letters-a-m', 'spell-letters-n-z'], ['spell-letters-all', 'spell-letters-tricky']],
  },
  'Rooms, things and furniture': {
    mail: true,
    after: ['house-match', 'room-where-gap', 'listen-rooms-flat'],
    later: [['room-there-circle', 'room-move-dialogue'], ['room-do-gap', 'room-fix-write']],
  },
  'Shopping': {
    mail: true,
    after: ['shopping-traps-quiz', 'shopping-order', 'listen-shopping-pharmacy'],
    later: [['shopping-quiz', 'shopping-gap'], ['shop-return-dialogue', 'shop-fix-write']],
  },
  'Countries & Nationalities': {
    mail: true,
    after: ['countries-quiz', 'cty-language-quiz', 'listen-countries-toast'],
    later: [['cty-people-gap', 'cty-capital-circle'], ['cty-meet-dialogue', 'cty-fix-write']],
  },
  'Hotel stay': {
    mail: true,
    after: ['hotel-sort', 'hotel-problems-match', 'listen-hotel-words'],
    later: [['htl-words-quiz', 'htl-polite-order'], ['htl-problem-gap', 'htl-fix-write']],
  },
  'Business English': {
    mail: true,
    after: ['biz-email-gap-b2', 'biz-phone-order-b1', 'listen-business-launch'],
    later: [['biz-words-sort-b2', 'biz-false-friends-b2'], ['biz-negotiation-c1', 'biz-vocab-match-c1']],
  },
  'Small talk: start, keep going, finish': {
    mail: true,
    after: ['small-talk-dialogue-b1', 'smt-keep-circle', 'listen-smalltalk-neighbours'],
    later: [['smt-finish-order', 'smt-question-gap'], ['smt-party-dialogue', 'smt-fix-write']],
  },
  'All English tenses': {
    mail: true,
    after: ['tns-past-circle', 'tns-name-quiz', 'listen-tenses-yearoff'],
    later: [['tns-form-gap', 'tns-fix-write'], ['tenses-story-gap', 'tenses-mark-order']],
  },
  'In, on, at: places': {
    mail: true,
    after: ['inat-top-gap', 'inat-fix-write', 'listen-places-tourist'],
    later: [['place-town-dialogue', 'place-map-order'], ['place-fix-circle', 'place-photo-gap']],
  },
  'Phrasal verbs: on, off': {
    mail: true,
    after: ['pvof-off-gap', 'pvof-fix-write', 'listen-pvonoff-monday'],
    later: [['pvon-meet-order', 'pvon-fix-write'], ['pvon-screen-circle', 'pvon-day-gap']],
  },
  'Phrasal verbs: up, down': {
    mail: true,
    after: ['pvud-up-quiz', 'pvud-put-gap', 'listen-pvupdown-monday'],
    later: [['pvud-fix-write', 'pvup-volume-circle'], ['pvup-plan-gap', 'pvup-life-order']],
  },
  'Short forms': {
    mail: true,
    after: ['shf-s-quiz', 'shf-fix-write', 'listen-shortforms-airport'],
    later: [['short-talk-dialogue', 'short-neg-circle'], ['short-meaning-gap', 'short-fix-circle']],
  },
  'How often?': {
    mail: true,
    after: ['l-dispatch-desk-5-gap-84', 'l-dispatch-desk-5-flip-85', 'listen-howoften-train'],
    later: [['l-dispatch-desk-5-match-86', 'l-dispatch-desk-5-gap-87'], ['howoften-order', 'howoften-gap']],
  },
  'Still, yet, already, even': {
    mail: true,
    after: ['tell-still-yet-quiz', 'sy-order-order', 'listen-stillyet-bookkeeping'],
    later: [['sy-uz-jeste-quiz', 'sy-house-gap'], ['sy-if-order', 'sy-fix-write']],
  },
  'Have and have got': {
    mail: true,
    after: ['hg-have-or-got-gap', 'hg-lost-bag-dialogue', 'listen-new-flatmate-a2'],
    later: [['hg-day-gap', 'hg-doctor-order'], ['hg-mistakes-write', 'hg-friend-circle']],
  },
  'Like, as, as if': {
    mail: true,
    after: ['tell-like-as-quiz', 'la-real-quiz', 'listen-old-photo-b1'],
    later: [['la-word-gap', 'la-fix-write'], ['la-look-order', 'la-fix-mail-write']],
  },
  'Past perfect continuous': {
    mail: true,
    after: ['pc-form-gap', 'pc-fix-write', 'listen-lost-walkers-b2'],
    later: [['pc-result-quiz', 'pc-kitchen-gap'], ['pc-match-order', 'pc-story-write']],
  },
  'Quite, pretty, rather, fairly': {
    mail: true,
    after: ['qp-place-circle', 'qp-meaning-quiz', 'listen-house-viewing-b1'],
    later: [['qp-small-gap', 'qp-fix-write'], ['qp-chat-order', 'qp-opinion-write']],
  },
  'To, for, so that': {
    mail: true,
    after: ['purpose-write', 'sp-word-gap', 'listen-errands-b1'],
    later: [['sp-fix-write', 'sp-shop-circle'], ['sp-plan-order', 'sp-reason-gap']],
  },
  'Would rather and prefer': {
    mail: true,
    after: ['tell-would-rather-quiz', 'wr-form-gap', 'listen-saturday-plans-b1'],
    later: [['wr-fix-write', 'wr-evening-quiz'], ['wr-travel-order', 'wr-fix-chat-write']],
  },
  'Advanced conditionals': {
    mail: true,
    after: ['formal-conditionals-c1-gap', 'formal-conditionals-c1-order', 'listen-event-plan-c1'],
    later: [['advcond-inversion-order', 'advcond-inversion-write'], ['advcond-suppose-quiz', 'advcond-build-order']],
  },
  'Concession and contrast': {
    mail: true,
    after: ['concession-c1-gap', 'conc-rewrite-circle', 'listen-four-day-week-c1'],
    later: [['conc-word-quiz', 'conc-notso-gap'], ['conc-rewrite-write', 'conc-build-order']],
  },
  'Mixed conditionals': {
    mail: true,
    after: ['tell-mixed-if-quiz', 'mixed-cond-gap', 'listen-what-if-b2'],
    later: [['mixedcond-regret-write', 'mixedcond-true-quiz'], ['mixedcond-chain-order', 'advcond-time-circle']],
  },
  'Nominalisation': {
    mail: true,
    after: ['nom-style-quiz', 'nom-news-order', 'listen-essay-feedback-c1'],
    later: [['nom-noun-gap', 'nom-rewrite-write'], ['nom-verb-circle', 'nom-build-order']],
  },
  'Participle clauses': {
    mail: true,
    after: ['pcl-report-write', 'pcl-form-circle', 'listen-museum-guide-b2'],
    later: [['pcl-reduced-gap', 'pcl-dangling-quiz'], ['pcl-join-write', 'pcl-build-order']],
  },
  'Subjunctive and reporting verbs': {
    mail: true,
    after: ['subj-report-quiz', 'subj-news-order', 'listen-school-board-c1'],
    later: [['subj-style-write', 'subj-form-circle'], ['subj-gap', 'report-verbs-write']],
  },
  'The UK and British English': {
    mail: true,
    after: ['uk-true-false', 'ukw-countries-quiz', 'listen-two-englishes-a2'],
    later: [['ukw-polite-order', 'ukw-phrases-circle'], ['ukw-visit-dialogue', 'ukw-spelling-write']],
  },
  'Family Trees': {
    mail: true,
    after: ['family-his-her-their', 'family-possessive-s', 'listen-family-album-a1'],
    later: [['fam-parents-gap', 'fam-photo-dialogue'], ['fam-order', 'fam-fix-write']],
  },
  'Cooking: verbs and recipes': {
    mail: true,
    after: ['cooking-verbs-gap', 'cooking-speak', 'listen-pancake-night-a2'],
    later: [['photo-cooking', 'cook-recipe-order'], ['cook-amount-gap', 'cook-fix-write']],
  },
  'Body Parts & Injuries': {
    mail: true,
    after: ['doctor-order', 'body-quiz', 'listen-football-ankle-a2'],
    later: [['body-hurt-gap', 'body-my-circle'], ['body-field-dialogue', 'body-fix-write']],
  },
  'At the doctor and in hospital': {
    mail: true,
    after: ['hospital-dialogue-b1', 'hospital-quiz-a2', 'listen-clinic-visit-b1'],
    later: [['hospital-gap-b1', 'hospital-speak-b1'], ['doc-appoint-dialogue', 'doc-symptom-write']],
  },
  'Diplomatic English': {
    mail: true,
    after: ['dip-soften-quiz', 'dip-phrase-gap', 'listen-border-talks-c1'],
    later: [['dip-build-order', 'dip-soften-order'], ['dip-refuse-write', 'dip-meaning-circle']],
  },
  'C1 Speaking: Linking & Interaction': {
    mail: true,
    after: ['c1-link-gap', 'c1s-agree-quiz', 'listen-speaking-exam-c1'],
    later: [['c1s-signpost-order', 'c1s-fix-write'], ['c1s-talk-dialogue', 'c1s-contrast-gap']],
  },
  "Must be, might be, can't be": {
    mail: true,
    after: ['tell-must-be-quiz', 'mc-fix-write', 'listen-empty-house-b2'],
    later: [['maybe-proof-circle', 'maybe-detective-dialogue'], ['maybe-order', 'maybe-reply-gap']],
  },
  'Should, ought to, had better': {
    mail: true,
    after: ['tell-should-quiz', 'sh-fix-write', 'listen-interview-advice-b1'],
    later: [['should-past-order', 'should-advice-quiz'], ['should-regret-write', 'should-house-circle']],
  },
  'Would': {
    mail: true,
    after: ['tell-would-quiz', 'wd-have-quiz', 'listen-island-year-b1'],
    later: [['wd-fix-write', 'would-habit-quiz'], ['would-imagine-gap', 'would-fix-circle']],
  },
  'Unless, as long as, in case': {
    mail: true,
    after: ['tell-unless-quiz', 'un-fix-write', 'listen-borrow-tent-b1'],
    later: [['unless-join-order', 'unless-word-quiz'], ['unless-fix-gap', 'unless-trip-circle']],
  },
  'Countable and uncountable': {
    mail: true,
    after: ['cu-advice-quiz', 'cu-two-circle', 'listen-picnic-list-a2'],
    later: [['cu-fix-write', 'count-shop-dialogue'], ['count-travel-order', 'count-kitchen-gap']],
  },
  'Both, either, neither': {
    mail: true,
    after: ['tell-both-neither-quiz', 'be-fix-write', 'listen-two-cafes-b1'],
    later: [['both-join-order', 'both-pick-quiz'], ['both-reply-gap', 'both-fix-write']],
  },
  'In, on, by: fixed phrases': {
    mail: true,
    after: ['fixp-na-quiz', 'fixp-phrase-gap', 'listen-lost-meeting-b1'],
    later: [['fixp-fix-write', 'fixed-means-order'], ['fixed-news-gap', 'fixed-fix-write']],
  },
  'Adjective order': {
    mail: true,
    after: ['ao-build-order', 'ao-which-circle', 'listen-flat-viewing-b1'],
    later: [['ao-fix-write', 'ao-after-be-gap'], ['ao-room-order', 'ao-ad-write']],
  },
  'Short answers, so do I': {
    mail: true,
    after: ['so-neither-quiz', 'sa-short-gap', 'listen-weekend-talk-a2'],
    later: [['sa-really-circle', 'sa-lunch-dialogue'], ['sa-yesno-quiz', 'sa-fix-write']],
  },
  'Singular and plural': {
    mail: true,
    after: ['pl-pair-quiz', 'pl-fix-write', 'listen-market-list-a2'],
    later: [['pl-news-circle', 'pl-shop-gap'], ['pl-home-order', 'pl-travel-gap']],
  },
  'The with names': {
    mail: true,
    after: ['tn-trip-dialogue', 'tn-fix-write', 'listen-gap-year-map-b1'],
    later: [['tn-map-quiz', 'tn-people-gap'], ['tn-geo-order', 'tn-hotel-write']],
  },
  'Word order': {
    mail: true,
    after: ['wo-place-time-order', 'wo-which-circle', 'listen-daily-routine-a2'],
    later: [['wo-fix-write', 'wo-news-order'], ['wo-school-gap', 'wo-question-order']],
  },
  'Worth doing, afraid to do': {
    mail: true,
    after: ['wa-worth-circle', 'wa-adj-quiz', 'listen-first-jump-b1'],
    later: [['wa-see-quiz', 'wa-fix-write'], ['wa-window-gap', 'wa-busy-order']],
  },
  'Phrasal verbs: in, out': {
    mail: true,
    after: ['pvio-move-circle', 'pvio-meaning-quiz', 'listen-hostel-arrival-b1'],
    later: [['pvio-out-gap', 'pvio-it-order'], ['pvio-fix-write', 'pvin-order']],
  },
  'Phrasal verbs: away, back': {
    mail: true,
    after: ['pvab-back-gap', 'pvab-it-order', 'listen-back-from-trip-b1'],
    later: [['pvab-fix-write', 'pvaway-mean-quiz'], ['pvaway-things-gap', 'pvaway-reply-order']],
  },
  'Spelling rules': {
    mail: true,
    after: ['spr-ed-gap', 'spr-adj-quiz', 'listen-spelling-bee-b1'],
    later: [['spr-fix-write', 'spell-past-write'], ['spell-adj-circle', 'spell-ie-order']],
  },
  'American and British grammar': {
    mail: true,
    after: ['amb-spell-gap', 'amb-fix-write', 'listen-penfriends-b1'],
    later: [['amer-meaning-quiz', 'amer-british-write'], ['amer-circle', 'amer-words-gap']],
  },
  'Accounting': {
    mail: true,
    after: ['acc-study-a2-gap', 'acc-sentences-a2-order', 'listen-exam-prep-b1'],
    later: [['acc-terms-b1-match', 'acc-mistakes-b1-circle'], ['acc-reports-b1-quiz', 'acc-doubleentry-b1-gap']],
  },
};
