/* Grammar and vocabulary topics (not tied to one lesson pack).
   Each topic has at least one multiple choice and one gap fill. `pack` holds the topic name. */
Object.assign(window.EXERCISES, {

  /* ===== LINKING WORDS ===== */
  "linking-quiz": {
    type: "quiz", level: "B1", pack: "Linking words",
    title: "Linking words: multiple choice",
    description: "Choose the best linking word.",
    items: [
      { q: "I was tired, ___ I went to bed early.", options: ["so", "but", "although"], answer: 0, explain: "so = result" },
      { q: "I went to bed early ___ I was tired.", options: ["because", "so", "however"], answer: 0, explain: "because = reason" },
      { q: "___ she was ill, she came to work.", options: ["Although", "Because", "So"], answer: 0, explain: "although = contrast, followed by a clause" },
      { q: "He is clever. ___, he never studies.", options: ["However", "Because", "Unless"], answer: 0 },
      { q: "She passed the exam ___ the difficult questions.", options: ["despite", "although", "because"], answer: 0, explain: "despite + noun / -ing" },
      { q: "I'll text you ___ the plane lands.", options: ["as soon as", "unless", "despite"], answer: 0 },
      { q: "You won't pass ___ you study.", options: ["unless", "although", "so"], answer: 0, explain: "unless = if not" },
      { q: "I like tea, ___ my sister prefers coffee.", options: ["while", "so", "because"], answer: 0 },
    ],
  },
  "linking-gap": {
    type: "gap", level: "B1", pack: "Linking words",
    title: "Linking words: fill the gap",
    description: "Write one linking word.",
    items: [
      { text: "It was cold, ___ we stayed at home.", answer: "so" },
      { text: "I stayed at home ___ it was cold.", answer: "because" },
      { text: "___ he was ill, he went to work.", answer: ["although", "though"] },
      { text: "I'll go out ___ it rains. (if it doesn't rain)", answer: "unless" },
      { text: "He's rich. ___, he isn't happy.", answer: "however" },
      { text: "We went out ___ the rain.", answer: "despite" },
      { text: "She cooked dinner ___ he washed the dishes.", answer: "while" },
    ],
  },
  "linking-sort": {
    type: "sort", level: "B1", pack: "Linking words",
    title: "What does it show?",
    description: "Sort the linking words by their job.",
    categories: [
      { name: "Contrast", items: ["but", "however", "although", "despite", "whereas"] },
      { name: "Reason", items: ["because", "since", "as", "due to"] },
      { name: "Result", items: ["so", "therefore", "as a result", "that's why"] },
      { name: "Addition", items: ["and", "also", "moreover", "in addition"] },
    ],
  },
  "linking-order": {
    type: "order", level: "B1", pack: "Linking words",
    title: "Linking words: sentence order",
    description: "Put the words in the right order.",
    items: [
      { text: "Although it was late, we kept working.", alt: ["We kept working although it was late."], hint: "Ačkoli bylo pozdě, pracovali jsme dál." },
      { text: "He stayed at home because he was ill.", alt: ["Because he was ill he stayed at home."], hint: "Zůstal doma, protože byl nemocný." },
      { text: "She is clever. However, she never studies.", hint: "Je chytrá, nicméně se nikdy neučí." },
      { text: "I won't go unless you come with me.", alt: ["Unless you come with me I won't go."], hint: "Nepůjdu, pokud nepůjdeš se mnou." },
    ],
  },

  /* ===== PREPOSITIONS (PŘEDLOŽKY) ===== */
  "prep-time-quiz": {
    type: "quiz", level: "A2", pack: "Prepositions",
    title: "in, on, at: time",
    description: "Choose the correct preposition.",
    items: [
      { q: "The lesson starts ___ 5 o'clock.", options: ["at", "on", "in"], answer: 0 },
      { q: "My birthday is ___ June.", options: ["in", "on", "at"], answer: 0 },
      { q: "See you ___ Monday!", options: ["on", "in", "at"], answer: 0 },
      { q: "We always have a party ___ New Year's Eve.", options: ["on", "at", "in"], answer: 0 },
      { q: "She was born ___ 1998.", options: ["in", "on", "at"], answer: 0 },
      { q: "I don't like walking home ___ night.", options: ["at", "on", "in"], answer: 0 },
    ],
  },
  "prep-place-quiz": {
    type: "quiz", level: "A2", pack: "Prepositions",
    title: "in, on, at, under: place",
    description: "Choose the correct preposition.",
    items: [
      { q: "The keys are ___ the table.", options: ["on", "in", "at"], answer: 0 },
      { q: "She lives ___ Brno.", options: ["in", "on", "at"], answer: 0 },
      { q: "I'm ___ the bus stop.", options: ["at", "in", "on"], answer: 0 },
      { q: "The cat is ___ the chair. (below it)", options: ["under", "over", "between"], answer: 0 },
      { q: "The bank is ___ the post office and the cinema.", options: ["between", "among", "behind"], answer: 0 },
      { q: "He is ___ work right now.", options: ["at", "on", "in"], answer: 0 },
    ],
  },
  "prep-gap": {
    type: "gap", level: "A2", pack: "Prepositions",
    title: "Prepositions: fill the gap",
    description: "Write one preposition.",
    items: [
      { text: "I get up ___ seven o'clock.", answer: "at" },
      { text: "We're going on holiday ___ August.", answer: "in" },
      { text: "The shop opens ___ Saturday.", answer: "on" },
      { text: "I'm interested ___ music.", answer: "in" },
      { text: "She is good ___ maths.", answer: "at" },
      { text: "He is afraid ___ dogs.", answer: "of" },
      { text: "I'm waiting ___ the bus.", answer: "for" },
    ],
  },
  "prep-dependent-gap": {
    type: "gap", level: "B1", pack: "Prepositions",
    title: "Verb + preposition",
    description: "Write the missing preposition.",
    items: [
      { text: "Do you agree ___ Tom?", answer: "with" },
      { text: "Our trip depends ___ the price.", answer: "on" },
      { text: "She is looking ___ her keys.", answer: "for" },
      { text: "She apologised ___ the mess.", answer: "for" },
      { text: "I'm thinking ___ changing my job.", answer: "about" },
      { text: "Listen ___ me, please.", answer: "to" },
    ],
  },

  /* ===== CONDITIONALS ===== */
  "cond-quiz": {
    type: "quiz", level: "B1", pack: "Conditionals (0, 1, 2, 3)",
    title: "Conditionals: which type?",
    description: "Choose the correct form.",
    items: [
      { q: "If you heat water to 100°C, it ___.", options: ["boils", "boiled", "would boil"], answer: 0, explain: "Zero: always true." },
      { q: "If it rains tomorrow, I ___ at home.", options: ["will stay", "would stay", "stay"], answer: 0, explain: "First: real future." },
      { q: "If I had more time, I ___ a book.", options: ["would write", "will write", "wrote"], answer: 0, explain: "Second: unreal present." },
      { q: "If she had studied, she ___ the exam.", options: ["would have passed", "would pass", "will pass"], answer: 0, explain: "Third: unreal past." },
      { q: "If I ___ you, I'd call him.", options: ["were", "am", "will be"], answer: 0 },
      { q: "I'll buy it if it ___ cheap.", options: ["is", "will be", "would be"], answer: 0, explain: "No will after if." },
    ],
  },
  "cond-gap": {
    type: "gap", level: "B1", pack: "Conditionals (0, 1, 2, 3)",
    title: "Conditionals: fill the gap",
    description: "Write the correct verb form.",
    items: [
      { text: "If you press this button, the door ___ (open).", answer: "opens" },
      { text: "If it rains, we ___ (stay) at home.", answer: "will stay" },
      { text: "If I ___ (win) the lottery, I would travel the world.", answer: "won" },
      { text: "If I were rich, I ___ (buy) a big house.", answer: "would buy" },
      { text: "If he had left earlier, he ___ (not / miss) the train.", answer: ["wouldn't have missed", "would not have missed"] },
      { text: "If we had known, we ___ (help) you.", answer: ["would have helped"] },
    ],
  },
  "cond-order": {
    type: "order", level: "B1", pack: "Conditionals (0, 1, 2, 3)",
    title: "Conditionals: sentence order",
    description: "Put the words in the right order.",
    items: [
      { text: "If it rains, we will stay at home.", alt: ["We will stay at home if it rains."], hint: "Když bude pršet, zůstaneme doma." },
      { text: "If I were you, I would apologise.", alt: ["I would apologise if I were you."], hint: "Být tebou, omluvil bych se." },
      { text: "If she had called, I would have answered.", alt: ["I would have answered if she had called."], hint: "Kdyby zavolala, byl bych to zvedl." },
    ],
  },

  /* ===== REPORTED SPEECH ===== */
  "rs-quiz": {
    type: "quiz", level: "B2", pack: "Reported speech",
    title: "Reported speech: multiple choice",
    description: "Choose the correct reported sentence.",
    items: [
      { q: "\"I am hungry,\" he said.", options: ["He said he was hungry.", "He told he was hungry.", "He said I was hungry."], answer: 0 },
      { q: "\"I saw her yesterday,\" he said.", options: ["He said he had seen her the day before.", "He told he had seen her the day before.", "He said he has seen her the day before."], answer: 0 },
      { q: "\"Where do you live?\" she asked me.", options: ["She asked me where I lived.", "She asked me where did I live.", "She asked me where I live did."], answer: 0 },
      { q: "\"Close the window,\" he said to me.", options: ["He told me to close the window.", "He told me close the window.", "He said me to close the window."], answer: 0 },
      { q: "\"Don't be late,\" she said.", options: ["She told us not to be late.", "She told us to not being late.", "She said us not be late."], answer: 0 },
    ],
  },

  /* ===== PASSIVE VOICE ===== */
  "passive-quiz": {
    type: "quiz", level: "B1", pack: "Passive voice",
    title: "Passive voice: multiple choice",
    description: "Choose the correct passive form.",
    items: [
      { q: "English ___ all over the world.", options: ["is spoken", "speaks", "is speaking"], answer: 0 },
      { q: "The bridge ___ in 1990.", options: ["was built", "built", "is built"], answer: 0 },
      { q: "The letters ___ yesterday.", options: ["were sent", "was sent", "sent"], answer: 0 },
      { q: "A new school ___ next year.", options: ["will be built", "will build", "is building"], answer: 0 },
      { q: "The window ___ by the children.", options: ["was broken", "broke", "has break"], answer: 0 },
      { q: "My car ___ right now.", options: ["is being repaired", "is repaired", "repairs"], answer: 0 },
    ],
  },
  "passive-gap": {
    type: "gap", level: "B1", pack: "Passive voice",
    title: "Passive voice: fill the gap",
    description: "Write the passive form.",
    items: [
      { text: "The Mona Lisa ___ (paint) by Leonardo da Vinci.", answer: ["was painted"] },
      { text: "Cars ___ (make) in this factory.", answer: ["are made", "were made", "are being made"] },
      { text: "The report ___ (finish) tomorrow.", answer: ["will be finished"] },
      { text: "Two people ___ (arrest) last night.", answer: ["were arrested"] },
      { text: "The room ___ (clean) every day.", answer: ["is cleaned"] },
    ],
  },
  "passive-order": {
    type: "order", level: "B1", pack: "Passive voice",
    title: "Passive voice: sentence order",
    description: "Put the words in the right order.",
    items: [
      { text: "The window was broken by the children.", hint: "Okno rozbily děti." },
      { text: "English is spoken all over the world.", hint: "Anglicky se mluví po celém světě." },
      { text: "The letters will be sent tomorrow.", hint: "Dopisy budou odeslány zítra." },
    ],
  },

  /* ===== PAST SIMPLE vs PAST CONTINUOUS ===== */
  "pastcont-quiz": {
    type: "quiz", level: "A2", pack: "Past simple and past continuous",
    title: "Past simple or past continuous?",
    description: "Choose the correct form.",
    items: [
      { q: "I ___ TV when the phone rang.", options: ["was watching", "watched", "watch"], answer: 0 },
      { q: "She ___ the door and went in.", options: ["opened", "was opening", "opens"], answer: 0 },
      { q: "While we ___, it started to snow.", options: ["were walking", "walked", "walk"], answer: 0 },
      { q: "What ___ you doing at 8 last night?", options: ["were", "did", "are"], answer: 0 },
      { q: "He ___ his keys on Monday.", options: ["lost", "was losing", "loses"], answer: 0 },
    ],
  },
  "pastcont-gap": {
    type: "gap", level: "A2", pack: "Past simple and past continuous",
    title: "Past simple and continuous: fill the gap",
    description: "Write the correct form.",
    items: [
      { text: "I ___ (cook) when she arrived.", answer: "was cooking" },
      { text: "They ___ (play) football when it started to rain.", answer: "were playing" },
      { text: "He ___ (break) his leg last year.", answer: "broke" },
      { text: "While I ___ (read), the lights went out.", answer: "was reading" },
      { text: "We ___ (see) a film last Friday.", answer: "saw" },
    ],
  },

  /* ===== PRESENT PERFECT ===== */
  "pp-basic-quiz": {
    type: "quiz", level: "A2", pack: "Present Perfect",
    title: "Present perfect: multiple choice",
    description: "Choose the correct form.",
    items: [
      { q: "We ___ to Vienna twice this year.", options: ["have been", "were", "have be"], answer: 0 },
      { q: "She ___ her homework yet.", options: ["hasn't finished", "didn't finished", "hasn't finish"], answer: 0 },
      { q: "Have you ___ sushi?", options: ["ever eaten", "ever ate", "ever eat"], answer: 0 },
      { q: "We have lived here ___ 2015.", options: ["since", "for", "from"], answer: 0 },
      { q: "He has worked here ___ five years.", options: ["for", "since", "during"], answer: 0 },
      { q: "I ___ my keys. Can you help me find them?", options: ["have lost", "lose", "was losing"], answer: 0 },
    ],
  },
  "pp-basic-gap": {
    type: "gap", level: "A2", pack: "Present Perfect",
    title: "Present perfect: fill the gap",
    description: "Write the correct form.",
    items: [
      { text: "I ___ (visit) Paris twice.", answer: "have visited" },
      { text: "She ___ (never / try) sushi.", answer: "has never tried" },
      { text: "They have lived here ___ ten years.", answer: "for" },
      { text: "We have known him ___ 2010.", answer: "since" },
      { text: "___ you ever been to London?", answer: "have" },
      { text: "He ___ (just / leave).", answer: "has just left" },
    ],
  },

  /* ===== FUTURE: WILL / GOING TO ===== */
  "future-quiz": {
    type: "quiz", level: "A2", pack: "Future: will and going to",
    title: "will or going to?",
    description: "Choose the best form.",
    items: [
      { q: "Look at those clouds! It ___ rain.", options: ["is going to", "will", "is"], answer: 0, explain: "Evidence now → going to." },
      { q: "The phone is ringing. — I ___ get it.", options: ["'ll", "am going to", "am"], answer: 0, explain: "A decision at the moment → will." },
      { q: "I ___ visit my grandma this weekend. I've already planned it.", options: ["am going to", "will", "visit"], answer: 0 },
      { q: "I think she ___ pass the exam.", options: ["will", "is going", "goes"], answer: 0 },
      { q: "We ___ to the cinema tonight. We've bought tickets.", options: ["are going", "will go", "go"], answer: 0 },
    ],
  },
  "future-gap": {
    type: "gap", level: "A2", pack: "Future: will and going to",
    title: "Future: fill the gap",
    description: "Write will or going to, with the verb.",
    items: [
      { text: "Wait! I ___ (help) you with that bag.", answer: ["will help", "'ll help"] },
      { text: "She ___ (have) a baby in May.", answer: ["is going to have", "'s going to have", "is having", "'s having"] },
      { text: "I think it ___ (be) sunny tomorrow.", answer: ["will be", "'ll be"] },
      { text: "We ___ (fly) to Rome next week. We have the tickets.", answer: ["are going to fly", "'re going to fly", "are flying", "'re flying"] },
      { text: "I promise I ___ (not / tell) anyone.", answer: ["won't tell", "will not tell"] },
    ],
  },

  /* ===== ARTICLES ===== */
  "articles-gap": {
    type: "gap", level: "A2", pack: "Articles",
    title: "a, an, the or nothing",
    description: "Write a, an, the, or – (for no article).",
    items: [
      { text: "I have ___ apple and an orange.", answer: "an", hint: "one apple" },
      { text: "She is ___ doctor.", answer: "a" },
      { text: "___ sun is very hot today.", answer: "the" },
      { text: "I love ___ music. (in general)", answer: ["-", "–", "nothing"] },
      { text: "Can you close ___ window, please? (the one we both see)", answer: "the" },
    ],
  },

  /* ===== COUNTABLE / UNCOUNTABLE; MUCH / MANY ===== */
  "much-many-quiz": {
    type: "quiz", level: "A1", pack: "Much, many, some, any",
    title: "much, many, some, any",
    description: "Choose the correct word.",
    items: [
      { q: "How ___ water do you drink a day?", options: ["much", "many", "some"], answer: 0 },
      { q: "How ___ apples do you want?", options: ["many", "much", "any"], answer: 0 },
      { q: "I don't have ___ money.", options: ["any", "some", "a"], answer: 0 },
      { q: "There are ___ eggs in the fridge.", options: ["some", "any", "much"], answer: 0 },
      { q: "Is there ___ milk left?", options: ["any", "a", "many"], answer: 0 },
      { q: "We have a ___ of friends.", options: ["lot", "much", "many"], answer: 0 },
    ],
  },
  "much-many-gap": {
    type: "gap", level: "A1", pack: "Much, many, some, any",
    title: "much, many, some, any: fill the gap",
    description: "Write the correct word.",
    items: [
      { text: "How ___ people are there in your class?", answer: "many" },
      { text: "How ___ time do we have?", answer: "much" },
      { text: "I'd like ___ coffee, please.", answer: "some" },
      { text: "We don't have ___ milk.", answer: ["any", "much"] },
      { text: "She doesn't eat ___ meat.", answer: ["much", "any"] },
    ],
  },

  /* ===== ADVERBS OF FREQUENCY ===== */
  "freq-quiz": {
    type: "quiz", level: "A1", pack: "Adverbs of frequency",
    title: "always, usually, sometimes, never",
    description: "Choose the correct sentence.",
    items: [
      { q: "Which sentence is correct?", options: ["I always drink coffee in the morning.", "I drink always coffee in the morning.", "Always I drink coffee in the morning."], answer: 0 },
      { q: "Which sentence is correct?", options: ["She is never late.", "She never is late.", "She is late never."], answer: 0 },
      { q: "100% of the time:", options: ["always", "sometimes", "never"], answer: 0 },
      { q: "50% of the time:", options: ["sometimes", "always", "never"], answer: 0 },
      { q: "___ do you go to the gym? — Twice a week.", options: ["How often", "How long", "How much"], answer: 0 },
    ],
  },
  "freq-gap": {
    type: "gap", level: "A1", pack: "Adverbs of frequency",
    title: "Adverbs of frequency: fill the gap",
    description: "Write the missing word.",
    items: [
      { text: "I ___ eat breakfast. (every day)", answer: "always" },
      { text: "He ___ watches TV. (0%)", answer: "never" },
      { text: "We ___ go to the cinema. (about once a month)", answer: ["sometimes", "rarely", "occasionally"] },
      { text: "She is ___ on time. (almost always)", answer: "usually" },
      { text: "How ___ do you cook?", answer: "often" },
    ],
  },

  /* ===== LIKE / DISLIKE; GERUND & INFINITIVE ===== */
  "gerund-quiz": {
    type: "quiz", level: "B1", pack: "Gerund or infinitive",
    title: "-ing or to + verb?",
    description: "Choose the correct form.",
    items: [
      { q: "I enjoy ___ to music.", options: ["listening", "to listen", "listen"], answer: 0 },
      { q: "She decided ___ a new job.", options: ["to find", "finding", "find"], answer: 0 },
      { q: "He avoids ___ in the rain.", options: ["walking", "to walk", "walk"], answer: 0 },
      { q: "We hope ___ you soon.", options: ["to see", "seeing", "see"], answer: 0 },
      { q: "I'm interested in ___ Spanish.", options: ["learning", "to learn", "learn"], answer: 0 },
      { q: "I'd like ___ a coffee.", options: ["to have", "having", "have"], answer: 0 },
    ],
  },
  "gerund-gap": {
    type: "gap", level: "B1", pack: "Gerund or infinitive",
    title: "-ing or to + verb: fill the gap",
    description: "Write the correct form of the verb.",
    items: [
      { text: "I love ___ (swim).", answer: ["swimming", "to swim"] },
      { text: "She wants ___ (learn) French.", answer: "to learn" },
      { text: "He finished ___ (write) the report.", answer: "writing" },
      { text: "They agreed ___ (help) us.", answer: "to help" },
      { text: "I'm thinking of ___ (move) to Prague.", answer: "moving" },
    ],
  },

  /* ===== AGREEING & DISAGREEING; OPINIONS ===== */
  "opinion-quiz": {
    type: "quiz", level: "B1", pack: "Agreeing and disagreeing",
    title: "Agreeing and disagreeing",
    description: "Choose the best phrase.",
    items: [
      { q: "You think the same as the other person. You say:", options: ["I totally agree.", "I'm not so sure.", "That's wrong."], answer: 0 },
      { q: "You politely disagree. You say:", options: ["I see your point, but I think…", "You're wrong.", "No way."], answer: 0 },
      { q: "You want to give your opinion. You say:", options: ["In my opinion,", "On the contrary,", "By the way,"], answer: 0 },
      { q: "You partly agree. You say:", options: ["I partly agree, but…", "I fully agree.", "I never agree."], answer: 0 },
      { q: "___ my view, it's a great idea.", options: ["In", "On", "At"], answer: 0 },
    ],
  },
  "opinion-gap": {
    type: "gap", level: "B1", pack: "Agreeing and disagreeing",
    title: "Opinions: fill the gap",
    description: "Complete the phrase.",
    items: [
      { text: "I couldn't agree ___.", answer: "more" },
      { text: "I see your ___, but I disagree.", answer: "point" },
      { text: "I'm not ___ sure about that.", answer: "so", hint: "I have doubts" },
      { text: "As ___ as I'm concerned, it's too expensive.", answer: "far" },
      { text: "That's a good ___.", answer: "point" },
    ],
  },

  /* ===== POSSESSIVES & PRONOUNS ===== */
  "pron-quiz": {
    type: "quiz", level: "A1", pack: "Possessives and pronouns",
    title: "my, mine, me, myself",
    description: "Choose the correct word.",
    items: [
      { q: "This is ___ book. (belongs to me)", options: ["my", "mine", "me"], answer: 0 },
      { q: "This book is ___.", options: ["mine", "my", "me"], answer: 0 },
      { q: "Please call ___ tomorrow.", options: ["me", "I", "my"], answer: 0 },
      { q: "She likes ___ job. (her own)", options: ["her", "she", "hers"], answer: 0 },
      { q: "Is that car ___? (belongs to you)", options: ["yours", "your", "you"], answer: 0 },
      { q: "They love ___ children.", options: ["their", "theirs", "they"], answer: 0 },
    ],
  },
  "pron-gap": {
    type: "gap", level: "A1", pack: "Possessives and pronouns",
    title: "Possessives: fill the gap",
    description: "Write the correct word.",
    items: [
      { text: "That's not my pen. ___ is blue.", answer: "mine" },
      { text: "Give ___ the book, please. (to me)", answer: "me" },
      { text: "He loves ___ wife. (his own)", answer: "his" },
      { text: "We like ___ teacher. (our)", answer: "our" },
      { text: "These bags are ___. (they belong to us)", answer: "ours" },
    ],
  },

  /* ===== WISH / IF ONLY / HAD BETTER ===== */
  "wish-quiz": {
    type: "quiz", level: "B2", pack: "Wish, if only, had better",
    title: "wish, if only, had better",
    description: "Choose the correct form.",
    items: [
      { q: "I wish I ___ more free time. (I don't have it)", options: ["had", "have", "would have"], answer: 0 },
      { q: "I wish I ___ the exam. (I failed)", options: ["had passed", "passed", "would pass"], answer: 0 },
      { q: "You ___ see a doctor. (strong advice)", options: ["had better", "have better", "would better"], answer: 0 },
      { q: "If only he ___ listen!", options: ["would", "will", "does"], answer: 0 },
      { q: "You'd better ___ now, or you'll miss the train.", options: ["leave", "to leave", "leaving"], answer: 0 },
    ],
  },
  "wish-gap": {
    type: "gap", level: "B2", pack: "Wish, if only, had better",
    title: "wish and had better: fill the gap",
    description: "Complete the sentence.",
    items: [
      { text: "I wish I ___ (live) by the sea.", answer: ["lived"] },
      { text: "I wish I ___ (not / eat) so much.", answer: ["hadn't eaten", "had not eaten"] },
      { text: "You had ___ hurry, or we'll be late.", answer: "better" },
      { text: "If only I ___ (know) the answer!", answer: ["knew"] },
      { text: "She wishes she ___ (can) play the piano.", answer: ["could"] },
    ],
  },

  /* ===== PHRASAL VERBS ===== */
  "pv-quiz": {
    type: "quiz", level: "B1", pack: "Phrasal verbs",
    title: "Phrasal verbs: multiple choice",
    description: "Choose the correct particle or meaning.",
    items: [
      { q: "Please ___ your shoes before you come in.", options: ["take off", "take on", "take up"], answer: 0 },
      { q: "He's looking ___ his glasses everywhere.", options: ["for", "after", "up"], answer: 0 },
      { q: "\"Give up\" means…", options: ["stop trying", "give a present", "stand up"], answer: 0 },
      { q: "The plane ___ at 8:00.", options: ["took off", "took in", "took up"], answer: 0 },
      { q: "Can you ___ the music? It's too loud.", options: ["turn down", "turn on", "turn into"], answer: 0 },
      { q: "She ___ her grandmother. (takes care of)", options: ["looks after", "looks for", "looks at"], answer: 0 },
    ],
  },
  "pv-gap": {
    type: "gap", level: "B1", pack: "Phrasal verbs",
    title: "Phrasal verbs: fill the gap",
    description: "Write the missing particle.",
    items: [
      { text: "Please turn ___ the light. It's dark.", answer: "on" },
      { text: "I get ___ with my neighbours. We're friends.", answer: "along" },
      { text: "We ran ___ of milk.", answer: "out" },
      { text: "He gave ___ smoking last year.", answer: "up" },
      { text: "Can you fill ___ this form?", answer: "in" },
    ],
  },

  /* ===== COMPARATIVES ===== */
  "comp-gap": {
    type: "gap", level: "A2", pack: "Comparing Adjectives",
    title: "Comparatives: fill the gap",
    description: "Write the correct form.",
    items: [
      { text: "A car is ___ (fast) than a bike.", answer: "faster" },
      { text: "This book is ___ (interesting) than that one.", answer: "more interesting" },
      { text: "Everest is the ___ (high) mountain in the world.", answer: "highest" },
      { text: "Today is ___ (good) than yesterday.", answer: "better" },
      { text: "She is as tall ___ her brother.", answer: "as" },
    ],
  },

  /* ===== QUESTIONS ===== */
  "questions-quiz": {
    type: "quiz", level: "A1", pack: "Questions and question words",
    title: "Question words",
    description: "Choose the correct question word.",
    items: [
      { q: "___ is your name? — Anna.", options: ["What", "Where", "When"], answer: 0 },
      { q: "___ do you live? — In Brno.", options: ["Where", "Who", "Why"], answer: 0 },
      { q: "___ is your birthday? — In May.", options: ["When", "What", "How"], answer: 0 },
      { q: "___ is that man? — My uncle.", options: ["Who", "Where", "How much"], answer: 0 },
      { q: "___ are you late? — The bus was slow.", options: ["Why", "What", "Who"], answer: 0 },
      { q: "___ old are you?", options: ["How", "What", "Which"], answer: 0 },
    ],
  },
  "questions-gap": {
    type: "gap", level: "A1", pack: "Questions and question words",
    title: "Questions: fill the gap",
    description: "Write the missing word.",
    items: [
      { text: "___ do you work? — In a bank.", answer: "where" },
      { text: "___ does she get up? — At six.", answer: ["when", "what time"], hint: "time" },
      { text: "___ do you like tea? — Because it's relaxing.", answer: "why" },
      { text: "___ many brothers do you have?", answer: "how" },
      { text: "___ you speak English?", answer: ["do", "can"] },
    ],
  },

  "rs-gap": {
    type: "gap", level: "B2", pack: "Reported speech",
    title: "Reported speech: fill the gap",
    description: "Write the reported form.",
    items: [
      { text: "\"I'm busy,\" she said. → She said she ___ busy.", answer: "was" },
      { text: "\"I will help,\" he said. → He said he ___ help.", answer: "would" },
      { text: "\"I have seen it,\" she said. → She said she ___ seen it.", answer: "had" },
      { text: "\"Do you smoke?\" he asked. → He asked me ___ I smoked.", answer: ["if", "whether"] },
      { text: "\"Don't go!\" she said. → She told me ___ to go.", answer: "not" },
    ],
  },
  "articles-quiz2": {
    type: "quiz", level: "A2", pack: "Articles",
    title: "Articles: multiple choice",
    description: "Choose a, an, the or no article.",
    items: [
      { q: "I have ___ umbrella.", options: ["an", "a", "the"], answer: 0 },
      { q: "She is ___ engineer.", options: ["an", "a", "the"], answer: 0 },
      { q: "___ Moon goes around the Earth.", options: ["The", "A", "An"], answer: 0 },
      { q: "I love ___ pizza. (in general)", options: ["no article", "the", "a"], answer: 0 },
      { q: "Can I have ___ glass of water?", options: ["a", "an", "the"], answer: 0 },
    ],
  },
  "comp-quiz": {
    type: "quiz", level: "A2", pack: "Comparing Adjectives",
    title: "Comparatives: multiple choice",
    description: "Choose the correct form.",
    items: [
      { q: "This box is ___ than that one.", options: ["heavier", "more heavy", "heaviest"], answer: 0 },
      { q: "This is the ___ film I've ever seen.", options: ["best", "better", "most good"], answer: 0 },
      { q: "She is ___ than her sister.", options: ["more intelligent", "intelligenter", "most intelligent"], answer: 0 },
      { q: "Prague is not as big ___ London.", options: ["as", "than", "like"], answer: 0 },
      { q: "Tom runs ___ than Jack.", options: ["faster", "more fast", "fastest"], answer: 0 },
    ],
  },

  /* ===== STUDENTS LOGISTICS (A1: to be, short forms, spelling) ===== */
  "logistics-quiz": {
    type: "quiz", level: "A1", pack: "Students Logistics",
    title: "Is it ready? To be at work",
    description: "Choose the correct word.",
    items: [
      { q: "___ the parcel ready?", options: ["Is", "Are", "Am"], answer: 0 },
      { q: "___ Tom and Anna here?", options: ["Are", "Is", "Do"], answer: 0 },
      { q: "The truck ___ late.", options: ["is", "are", "am"], answer: 0 },
      { q: "He ___ the driver. (short form)", options: ["'s", "'re", "'m"], answer: 0 },
      { q: "They ___ in the warehouse. (short form)", options: ["'re", "'s", "'m"], answer: 0 },
      { q: "Is Mr Novak in the office? — No, he ___.", options: ["isn't", "aren't", "doesn't"], answer: 0 },
    ],
  },
  "logistics-gap": {
    type: "gap", level: "A1", pack: "Students Logistics",
    title: "Logistics: fill the gap",
    description: "Write the missing word.",
    items: [
      { text: "___ the report ready? — Yes, it is.", answer: "is" },
      { text: "I ___ the dispatcher. (short form: I'm)", answer: "am" },
      { text: "We ___ at the warehouse.", answer: "are" },
      { text: "She ___ not here. (short form: isn't)", answer: "is" },
      { text: "Can you ___ that, please? (say each letter)", answer: "spell" },
      { text: "My email is orders at quickbox ___ com.", answer: "dot" },
    ],
  },
  "logistics-order": {
    type: "order", level: "A1", pack: "Students Logistics",
    title: "Logistics: build the question",
    description: "Put the words in the right order.",
    items: [
      { text: "Is the truck late?", hint: "Je kamion pozdě?" },
      { text: "Is the invoice ready?", hint: "Je faktura hotová?" },
      { text: "Is Anna the driver?", hint: "Je Anna řidička?" },
      { text: "Can you spell that, please?", hint: "Můžete to prosím hláskovat?" },
    ],
  },

  /* ===== LINKING WORDS: contrast, reason and result, addition (technology theme) ===== */
  "linking-contrast-quiz": {
    type: "quiz", level: "B1", pack: "Linking words",
    title: "Contrast: although, however, despite",
    description: "Choose the right word. Watch the punctuation too.",
    items: [
      { q: "Translation apps are handy. ___, they can make odd mistakes.", options: ["However", "Although", "Because"], answer: 0 },
      { q: "___ the app is free, it has a lot of adverts.", options: ["Although", "However", "So"], answer: 0 },
      { q: "She still bought it, ___ the high price.", options: ["despite", "although", "however"], answer: 0, explain: "despite + noun" },
      { q: "He loves gadgets, ___ his brother hates them.", options: ["whereas", "because", "so"], answer: 0 },
      { q: "Which sentence is correct?", options: ["Phones are useful. However, they distract us.", "Phones are useful however they distract us.", "Phones are useful, however, they distract us."], answer: 0 },
      { q: "Which sentence is correct?", options: ["Although it was cheap, the laptop was excellent.", "Although it was cheap but the laptop was excellent.", "However it was cheap, the laptop was excellent."], answer: 0 },
    ],
  },
  "linking-contrast-gap": {
    type: "gap", level: "B1", pack: "Linking words",
    title: "Contrast: fill the gap",
    description: "Write one linking word.",
    items: [
      { text: "___ the battery is small, it lasts two days.", answer: ["although", "though"] },
      { text: "The camera is great. ___, the screen is too dark.", answer: ["however", "but"] },
      { text: "I bought it ___ the bad reviews.", answer: ["despite", "in spite of"] },
      { text: "Anna uses paper notes, ___ Tom prefers apps.", answer: ["whereas", "while"] },
      { text: "The test was hard. I passed it, ___. (at the end of the sentence)", answer: ["though", "however"] },
    ],
  },
  "linking-contrast-quiz-2": {
    type: "quiz", level: "B1", pack: "Linking words",
    title: "Contrast: although, however, despite · Volume 2",
    description: "A bit harder: though, even though, in spite of, nevertheless, despite the fact that. With surprising facts.",
    rule: { en: ["although / though / even though + a sentence: Even though it was cold, we swam.", "despite / in spite of + a noun or -ing: Despite the cold… · In spite of being tired…", "despite the fact that + a sentence: Despite the fact that it was cold, we swam.", "However, / Nevertheless, start a new sentence (with a comma). However can also go in the middle: …, however, …", "though can go at the end: It was cold. We swam, though.", "whereas / while compare two different things: I like tea, whereas my wife likes coffee."] },
    items: [
      { q: "Penguins are birds. ___, they can't fly.", options: ["However", "Although", "Because"], answer: 0, explain: "A new sentence → However + comma." },
      { q: "___ the fact that the Sahara is a desert, it sometimes snows there.", options: ["Although", "Despite", "However"], answer: 1, explain: "despite the fact that + a whole sentence." },
      { q: "Tiny tardigrades can survive in space, ___ it is freezing cold there.", options: ["despite", "even though", "however"], answer: 1, explain: "even though + a whole sentence (it is freezing cold)." },
      { q: "Koalas sleep up to 20 hours a day. Horses, ___, sleep only about three.", options: ["although", "whereas", "however"], answer: 2, explain: "however can go in the middle of a sentence, between commas." },
      { q: "The Great Wall of China is huge. You can't see it from space with your eyes, ___.", options: ["although", "though", "despite"], answer: 1, explain: "though can go at the end of a sentence. although can't." },
      { q: "___ weighing only three grams, some hummingbirds fly 800 km without a stop.", options: ["Although", "In spite of", "However"], answer: 1, explain: "in spite of + -ing (weighing)." },
      { q: "Everest is the highest mountain above the sea. ___, Mauna Kea in Hawaii is taller from its base on the sea floor.", options: ["Whereas", "Nevertheless", "Despite"], answer: 1, explain: "Nevertheless = However (more formal), at the start of a new sentence." },
      { q: "___ in Britain cars drive on the left, in Czechia they drive on the right.", options: ["While", "Despite", "However"], answer: 0, explain: "While (= whereas) compares two different facts. It can start the sentence." },
      { q: "Bananas are berries, ___ strawberries are not.", options: ["despite", "nevertheless", "whereas"], answer: 2, explain: "whereas joins two different facts in one sentence. nevertheless needs a new sentence." },
      { q: "Which sentence is correct?", options: ["In spite of they have no bones, octopuses can open jars.", "In spite of having no bones, octopuses can open jars.", "In spite of have no bones, octopuses can open jars."], answer: 1, explain: "in spite of + -ing (having). Never + a whole sentence." },
      { q: "Which sentence is correct?", options: ["Despite she had a broken toe, she finished the marathon.", "Even though her broken toe, she finished the marathon.", "Even though she had a broken toe, she finished the marathon."], answer: 2, explain: "even though + a sentence; despite + a noun. Here we have a sentence (she had…)." },
      { q: "Which sentence is correct?", options: ["The Moon looks white; however, it is actually dark grey.", "The Moon looks white, however it is actually dark grey.", "The Moon looks white however, it is actually dark grey."], answer: 0, explain: "However joins two sentences with a full stop or a semicolon, and a comma after it." },
    ],
  },
  "linking-contrast-quiz-3": {
    type: "quiz", level: "B1", pack: "Linking words",
    title: "Contrast: although, however, despite · Volume 3",
    description: "Harder again: even if or even though, still, on the other hand, despite + -ing. With surprising facts.",
    rule: { en: ["even though + a fact: Even though it is cold, we swim. even if = maybe, a possibility: Even if it rains, we will go.", "despite / in spite of + a noun or -ing (never of after despite): Despite being small…", "Still, / Even so, / Nevertheless, start a new sentence and mean However.", "on the other hand compares two sides; it often goes between commas.", "while / whereas join two different facts in one sentence, with a comma, never a semicolon."] },
    items: [
      { q: "___ it is called a koala bear, the koala is not a bear at all.", options: ["Despite", "Even though", "However"], answer: 1, explain: "Even though + a whole sentence (it is called…)." },
      { q: "Venus is further from the Sun than Mercury. ___, it is the hottest planet in our solar system.", options: ["Even so", "Whereas", "Despite"], answer: 0, explain: "Even so = However, at the start of a new sentence." },
      { q: "___ having no brain, jellyfish have lived in the oceans for over 500 million years.", options: ["Although", "Despite", "Even though"], answer: 1, explain: "Despite + -ing (having)." },
      { q: "Oxford University is older than the Aztec Empire. Harvard, ___, was founded only in 1636.", options: ["on the other hand", "although", "despite"], answer: 0, explain: "on the other hand compares two sides and can go in the middle, between commas." },
      { q: "Iceland has no mosquitoes at all, ___ its neighbour Greenland has millions of them.", options: ["despite", "nevertheless", "whereas"], answer: 2, explain: "whereas joins two different facts in one sentence." },
      { q: "The Eiffel Tower was built to stand for only 20 years. It is still there, ___.", options: ["although", "though", "despite"], answer: 1, explain: "though can end a sentence. although cannot." },
      { q: "___ the sky is cloudy tomorrow, we will watch the eclipse online.", options: ["Even if", "Even though", "Despite"], answer: 0, explain: "even if = maybe it will be cloudy, we don't know yet." },
      { q: "Australia is wider than the Moon. ___, it is not the biggest country in the world.", options: ["Whereas", "Still", "In spite of"], answer: 1, explain: "Still, = However, at the start of a new sentence (spoken English)." },
      { q: "Cleopatra lived in ancient Egypt. ___, she lived closer in time to the first Moon landing than to the building of the Great Pyramid.", options: ["Nevertheless", "Despite", "While"], answer: 0, explain: "Nevertheless starts a new sentence, with a comma." },
      { q: "Which sentence is correct?", options: ["Despite of the heavy rain, the festival went on.", "Despite it rained heavily, the festival went on.", "Despite the heavy rain, the festival went on."], answer: 2, explain: "despite + a noun. Never despite of, never despite + a sentence." },
      { q: "Which sentence is correct?", options: ["Honey never goes off, while milk does.", "Honey never goes off; while milk does.", "Honey never goes off. While milk does."], answer: 0, explain: "while joins the two parts of one sentence, with a comma." },
      { q: "Which sentence is correct?", options: ["Even if the Volga is Europe's longest river, it doesn't reach any ocean.", "Even though the Volga is Europe's longest river, it doesn't reach any ocean.", "Even though of being Europe's longest river, the Volga doesn't reach any ocean."], answer: 1, explain: "It is a fact, so even though. The Volga flows into the Caspian Sea, which is a lake." },
    ],
  },
  "linking-reason-quiz": {
    type: "quiz", level: "B2", pack: "Linking words",
    title: "Reason and result: because, so, due to, therefore",
    description: "Choose the correct word.",
    items: [
      { q: "The server crashed ___ a power cut.", options: ["because of", "because", "so"], answer: 0, explain: "because of + noun" },
      { q: "The server crashed ___ there was a power cut.", options: ["because", "because of", "due to"], answer: 0, explain: "because + clause" },
      { q: "The data was wrong. ___, the report was useless.", options: ["Therefore", "Due to", "Because"], answer: 0 },
      { q: "___ the delay, we missed the meeting.", options: ["Owing to", "Owing", "Therefore"], answer: 0 },
      { q: "The update failed, ___ I couldn't log in.", options: ["so", "due to", "because of"], answer: 0 },
      { q: "Which sentence is correct?", options: ["Due to heavy traffic, we were late.", "Due to there was heavy traffic, we were late.", "Because of there was heavy traffic, we were late."], answer: 0 },
    ],
  },
  "linking-reason-gap": {
    type: "gap", level: "B2", pack: "Linking words",
    title: "Reason and result: fill the gap",
    description: "Write one or two words.",
    items: [
      { text: "The flight was cancelled ___ the storm.", answer: ["because of", "due to", "owing to"] },
      { text: "The shop was closed, ___ we went home.", answer: "so" },
      { text: "The app crashed. ___, we lost all the data.", answer: ["as a result", "therefore", "consequently"] },
      { text: "We stayed in ___ it was raining.", answer: ["because", "since", "as"] },
      { text: "The project succeeded ___ to a great team.", answer: "thanks" },
    ],
  },
  "linking-addition-quiz": {
    type: "quiz", level: "B2", pack: "Linking words",
    title: "Addition: also, moreover, besides",
    description: "Choose the correct word or position.",
    items: [
      { q: "The agent is cheap. ___, it is reliable. (formal)", options: ["Moreover", "Although", "Despite"], answer: 0 },
      { q: "I can't go. It's too far. ___, I have no time. (informal)", options: ["Besides", "However", "Despite"], answer: 0 },
      { q: "Which sentence is correct?", options: ["She also speaks French.", "She speaks also French.", "Also she speaks French is."], answer: 0 },
      { q: "He is clever, and he is ___ very kind.", options: ["also", "moreover", "besides"], answer: 0 },
      { q: "Which is best in a formal report?", options: ["Furthermore, costs have fallen.", "Plus, costs have fallen.", "What's more, costs have fallen."], answer: 0 },
    ],
  },
  "linking-addition-gap": {
    type: "gap", level: "B2", pack: "Linking words",
    title: "Addition: fill the gap",
    description: "Write one word.",
    items: [
      { text: "The hotel is cheap. ___, it is close to the beach.", answer: ["moreover", "furthermore", "also", "besides"] },
      { text: "I love pizza, and I love pasta ___.", answer: ["too", "as well"] },
      { text: "He is not only clever ___ also kind.", answer: "but" },
      { text: "In ___ to the salary, you get a company car.", answer: "addition" },
      { text: "I don't want to go. ___, I'm very tired.", answer: ["besides", "also"] },
    ],
  },

  /* ===== C1 SPEAKING: LINKING & INTERACTION (Cambridge Part 3 style) ===== */
  "c1-link-quiz": {
    type: "quiz", level: "C1", pack: "C1 Speaking: Linking & Interaction",
    title: "C1 linking phrases",
    description: "Choose the most natural C1 phrase.",
    items: [
      { q: "You partly agree with a point. You say:", options: ["That's true to some extent, but…", "I agree. OK.", "Yes, I agree."], answer: 0 },
      { q: "You want to add a strong point on the other side:", options: ["That said, …", "And also, …", "Because, …"], answer: 0 },
      { q: "You politely disagree:", options: ["I see your point, but I'm not convinced.", "You are wrong.", "I don't know."], answer: 0 },
      { q: "You build on what your partner said:", options: ["Building on that, …", "Next, …", "Also, …"], answer: 0 },
      { q: "You want to close the discussion:", options: ["So are we agreed on…?", "OK. Finished.", "I don't care."], answer: 0 },
      { q: "She was nervous. ___, she gave an excellent talk.", options: ["Even so", "As a result", "Provided that"], answer: 0 },
      { q: "You'll succeed, ___ you keep practising.", options: ["provided that", "whereas", "despite"], answer: 0 },
      { q: "___ the high cost, many people still buy it.", options: ["In spite of", "Although", "Whereas"], answer: 0 },
    ],
  },
  "c1-link-gap": {
    type: "gap", level: "C1", pack: "C1 Speaking: Linking & Interaction",
    title: "C1 linking: fill the gap",
    description: "Complete the phrase.",
    items: [
      { text: "Cats are independent, ___ dogs need constant attention.", answer: ["whereas", "while"] },
      { text: "I see your ___, but I'm not convinced.", answer: "point" },
      { text: "That's true to some ___.", answer: "extent" },
      { text: "The two go hand in ___.", answer: "hand" },
      { text: "It's only an advantage ___ you plan ahead.", answer: "if" },
      { text: "All things ___, I think it's worth it.", answer: "considered" },
      { text: "___ the end of the day, it's your decision.", answer: "at" },
    ],
  },
  "c1-vocab-match": {
    type: "match", level: "C1", pack: "C1 Speaking: Linking & Interaction",
    title: "C1 words: simpler word to C1 word",
    description: "Match the everyday word with the C1 word.",
    pairs: [
      ["very bad", "unbearable"],
      ["not as good as people say", "overrated"],
      ["stressed", "overwhelmed"],
      ["nervous about what will happen", "apprehensive"],
      ["long and boring", "tedious"],
      ["you can depend on it", "reliable"],
    ],
  },
  "c1-memory": {
    type: "memory", level: "C1", pack: "C1 Speaking: Linking & Interaction",
    title: "C1 words memory",
    description: "Find the pairs: C1 word and meaning.",
    pairs: [
      ["viable", "able to survive financially"],
      ["crucial", "extremely important"],
      ["reluctant", "not wanting to do something"],
      ["justify", "give a good reason for"],
      ["integrate", "become part of a community"],
      ["resentful", "angry about unfair treatment"],
    ],
  },
});
