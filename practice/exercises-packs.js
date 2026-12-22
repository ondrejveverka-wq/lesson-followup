/* Activities built around Ondřej's lesson packs.
   Each one has a `pack` field = the lesson it belongs to. The items are NEW practice items
   aimed at the same grammar and vocabulary; they are not copies of the pack worksheets. */
Object.assign(window.EXERCISES, {

  /* ===== WHERE ARE MY KEYS? (A1: a/an, plurals, this/that/these/those) ===== */
  "keys-a-an": {
    type: "quiz", level: "A1", pack: "Where Are My Keys?",
    title: "a or an?",
    description: "Choose a or an for everyday objects.",
    items: [
      { q: "It's ___ umbrella.", options: ["a", "an"], answer: 1, explain: "An before a vowel sound." },
      { q: "It's ___ phone.", options: ["a", "an"], answer: 0 },
      { q: "It's ___ eraser.", options: ["a", "an"], answer: 1 },
      { q: "It's ___ wallet.", options: ["a", "an"], answer: 0 },
      { q: "It's ___ ID card.", options: ["a", "an"], answer: 1, explain: "I-D starts with the sound \"eye\"." },
      { q: "It's ___ pen.", options: ["a", "an"], answer: 0 },
      { q: "It's ___ apple.", options: ["a", "an"], answer: 1 },
      { q: "It's ___ key.", options: ["a", "an"], answer: 0 },
    ],
  },
  "keys-plurals": {
    type: "sort", level: "A1", pack: "Where Are My Keys?",
    title: "Make the plural",
    description: "How do these nouns make their plural?",
    categories: [
      { name: "+ s", items: ["key", "book", "pen", "phone"] },
      { name: "+ es", items: ["box", "watch", "bus", "dress"] },
      { name: "y → ies", items: ["city", "baby", "party", "lady"] },
      { name: "Irregular", items: ["man", "woman", "child", "foot"] },
    ],
  },
  "keys-this-that": {
    type: "quiz", level: "A1", pack: "Where Are My Keys?",
    title: "This, that, these or those?",
    description: "Near or far? One or more than one?",
    items: [
      { q: "You hold one pen in your hand. \"___ is my pen.\"", options: ["This", "That", "These", "Those"], answer: 0 },
      { q: "Two bags are on the other side of the room. \"___ are my bags.\"", options: ["This", "That", "These", "Those"], answer: 3 },
      { q: "One bus is across the street. \"___ is my bus.\"", options: ["This", "That", "These", "Those"], answer: 1 },
      { q: "You hold three keys. \"___ are my keys.\"", options: ["This", "That", "These", "Those"], answer: 2 },
      { q: "One cup is next to you. \"___ is my coffee.\"", options: ["This", "That", "These", "Those"], answer: 0 },
      { q: "Five birds are far away in the sky. \"___ are beautiful.\"", options: ["This", "That", "These", "Those"], answer: 3 },
    ],
  },

  /* ===== FAMILY TREES (A0/A1: family words, his / her / their, 's) ===== */
  "family-words-memory": {
    type: "memory", level: "A1", pack: "Family Trees",
    title: "Family words: English – Czech",
    description: "Match the family word with its Czech meaning.",
    pairs: [["father", "táta"], ["mother", "máma"], ["son", "syn"], ["daughter", "dcera"], ["brother", "bratr"], ["sister", "sestra"], ["husband", "manžel"], ["wife", "manželka"]],
  },
  "family-his-her-their": {
    type: "quiz", level: "A1", pack: "Family Trees",
    title: "his, her or their?",
    description: "The owner decides: his, her or their.",
    instructions: "Remember: his / her depends on the OWNER, not on the thing.",
    items: [
      { q: "Tom is a man. This is ___ mother.", options: ["his", "her", "their"], answer: 0 },
      { q: "Anna is a woman. This is ___ husband.", options: ["his", "her", "their"], answer: 1, explain: "Anna is the owner → her." },
      { q: "Tom and Anna are married. These are ___ children.", options: ["his", "her", "their"], answer: 2 },
      { q: "Tom is Anna's husband. Tom is ___ husband.", options: ["his", "her", "their"], answer: 1, explain: "Anna owns the relationship → her husband." },
      { q: "Eva is Petr's daughter. Eva is ___ daughter.", options: ["his", "her", "their"], answer: 0 },
      { q: "Jana and Karel have a son, Adam. Adam is ___ son.", options: ["his", "her", "their"], answer: 2 },
    ],
  },
  "family-possessive-s": {
    type: "gap", level: "A1", pack: "Family Trees",
    title: "Whose is it? ('s)",
    description: "Add the possessive 's.",
    instructions: "Write the name with 's, for example: Tom's.",
    items: [
      { text: "Anna is ___ wife. (Tom)", answer: "Tom's" },
      { text: "Eva is ___ sister. (Adam)", answer: "Adam's" },
      { text: "Karel is ___ father. (Eva)", answer: "Eva's" },
      { text: "Jana is ___ mother. (Adam)", answer: "Adam's" },
      { text: "Petr is ___ brother. (Jana)", answer: "Jana's" },
    ],
  },

  /* ===== WHO IS MR. FOX? (A1–A2: present simple, 3rd person) ===== */
  "fox-third-person": {
    type: "gap", level: "A2", pack: "Who Is Mr. Fox?",
    title: "Present simple: he / she / it",
    description: "Complete the detective's notes.",
    instructions: "Write the correct form. Watch the -s, doesn't and does.",
    items: [
      { text: "The neighbour ___ (get up) at five every morning.", answer: "gets up" },
      { text: "He ___ (drink) only black tea.", answer: "drinks" },
      { text: "He ___ (not talk) to anybody.", answer: ["doesn't talk", "does not talk"] },
      { text: "___ he work at night?", answer: "does" },
      { text: "She ___ (watch) him from her window.", answer: "watches" },
      { text: "What ___ he do on Sundays?", answer: "does" },
      { text: "He ___ (go) out after midnight.", answer: "goes" },
      { text: "Mrs Lopez ___ (have) a good view of the street.", answer: "has" },
    ],
  },
  "fox-questions-order": {
    type: "order", level: "A2", pack: "Who Is Mr. Fox?",
    title: "Interview questions",
    description: "Build the detective's questions.",
    items: [
      { text: "Where does he work?", hint: "Kde pracuje?" },
      { text: "Does he have any friends?", hint: "Má nějaké přátele?" },
      { text: "What time does he come home?", hint: "V kolik chodí domů?" },
      { text: "Why doesn't he speak to anyone?", hint: "Proč s nikým nemluví?" },
      { text: "How does he pay for his coffee?", hint: "Jak platí za kávu?" },
    ],
  },
  "fox-error-quiz": {
    type: "quiz", level: "A2", pack: "Who Is Mr. Fox?",
    title: "Which sentence is correct?",
    description: "Spot the mistake before it happens to you.",
    items: [
      { q: "Choose the correct sentence.", options: ["He work in a bank.", "He works in a bank.", "He workes in a bank."], answer: 1 },
      { q: "Choose the correct sentence.", options: ["Does she likes tea?", "Do she like tea?", "Does she like tea?"], answer: 2, explain: "After does, the verb has no -s." },
      { q: "Choose the correct sentence.", options: ["She doesn't have a car.", "She doesn't has a car.", "She don't have a car."], answer: 0 },
      { q: "Choose the correct sentence.", options: ["He gos to bed late.", "He goes to bed late.", "He go to bed late."], answer: 1 },
    ],
  },

  /* ===== SHORT ANSWERS (A2–B1: the auxiliary comes back) ===== */
  "short-answers-quiz": {
    type: "quiz", level: "A2", pack: "Short Answers",
    title: "Choose the short answer",
    description: "The auxiliary always comes back.",
    items: [
      { q: "Do you like jazz? →", options: ["Yes, I like.", "Yes, I do.", "Yes, I am."], answer: 1 },
      { q: "Is she a teacher? →", options: ["Yes, she does.", "Yes, she is.", "Yes, is."], answer: 1 },
      { q: "Does he have a car? →", options: ["No, he doesn't.", "No, he isn't.", "No, he don't."], answer: 0 },
      { q: "Are you ready? →", options: ["Yes, I do.", "Yes, I'm.", "Yes, I am."], answer: 2, explain: "Never shorten \"Yes, I am\" to \"Yes, I'm\"." },
      { q: "Have they got a dog? →", options: ["Yes, they have.", "Yes, they do.", "Yes, they are."], answer: 0 },
      { q: "Is there a bank near here? →", options: ["Yes, there does.", "Yes, there is.", "Yes, it is."], answer: 1 },
      { q: "Do your parents live in Prague? →", options: ["No, they don't.", "No, they aren't.", "No, they doesn't."], answer: 0 },
    ],
  },
  "short-answers-match": {
    type: "match", level: "A2", pack: "Short Answers",
    title: "Question + short answer",
    description: "Match each question with its short answer.",
    instructions: "Tap a question, then its short answer.",
    pairs: [
      ["Do you smoke?", "No, I don't."],
      ["Is he tired?", "Yes, he is."],
      ["Does she work here?", "Yes, she does."],
      ["Are they Czech?", "No, they aren't."],
      ["Have you got a pen?", "Yes, I have."],
      ["Are there any eggs?", "Yes, there are."],
    ],
  },

  /* ===== COUNTRIES, NATIONALITIES & VERB BE (A2) ===== */
  "nationalities-match": {
    type: "match", level: "A2", pack: "Countries & Nationalities",
    title: "Country → nationality",
    description: "Match each country with its nationality.",
    pairs: [["Japan", "Japanese"], ["Switzerland", "Swiss"], ["Spain", "Spanish"], ["France", "French"], ["Italy", "Italian"], ["Mexico", "Mexican"], ["Turkey", "Turkish"], ["the USA", "American"]],
  },
  "nationalities-sort": {
    type: "sort", level: "A2", pack: "Countries & Nationalities",
    title: "Nationality endings",
    description: "Sort the nationalities by their ending.",
    categories: [
      { name: "-an / -ian", items: ["Italian", "Mexican", "Brazilian", "Australian"] },
      { name: "-ish", items: ["Spanish", "Turkish", "Polish", "Danish"] },
      { name: "-ese", items: ["Japanese", "Chinese", "Portuguese", "Vietnamese"] },
    ],
  },
  "be-gap": {
    type: "gap", level: "A2", pack: "Countries & Nationalities",
    title: "Verb BE: am, is, are",
    description: "Complete with the correct form of BE.",
    items: [
      { text: "I ___ from the Czech Republic.", answer: "am" },
      { text: "She ___ Japanese.", answer: "is" },
      { text: "We ___ not Italian. We're Spanish.", answer: "are" },
      { text: "___ you from Switzerland?", answer: "are" },
      { text: "Where ___ he from?", answer: "is" },
      { text: "They ___ in Mexico on holiday.", answer: "are" },
    ],
  },

  /* ===== DESCRIBE THE JOB (A2) ===== */
  "jobs-match": {
    type: "match", level: "A2", pack: "Describe the Job",
    title: "What do they do?",
    description: "Match the job with what the person does.",
    pairs: [
      ["a firefighter", "puts out fires"],
      ["a nurse", "helps patients in a hospital"],
      ["a chef", "cooks in a restaurant"],
      ["a mechanic", "repairs cars"],
      ["a taxi driver", "drives passengers around the city"],
      ["a programmer", "writes computer code"],
      ["a graphic designer", "creates logos and posters"],
      ["a police officer", "keeps people safe and catches criminals"],
    ],
  },
  "jobs-prepositions": {
    type: "gap", level: "A2", pack: "Describe the Job",
    title: "works as / in / at / for",
    description: "Choose the right preposition.",
    instructions: "as = the job · in/at = the place · for = the company.",
    items: [
      { text: "She works ___ a chef.", answer: "as", hint: "the job" },
      { text: "He works ___ a hospital.", answer: ["in", "at"], hint: "the place" },
      { text: "My brother works ___ a mechanic.", answer: "as", hint: "the job" },
      { text: "She works ___ a big software company.", answer: "for", hint: "the company" },
      { text: "He works ___ the airport.", answer: ["at", "in"], hint: "the place" },
      { text: "I work ___ a programmer.", answer: "as", hint: "the job" },
    ],
  },
  "jobs-sort": {
    type: "sort", level: "A2", pack: "Describe the Job",
    title: "Where do they work?",
    description: "Sort the jobs by the place where people usually work.",
    categories: [
      { name: "Outside / on the road", items: ["taxi driver", "firefighter", "postman", "builder"] },
      { name: "In an office", items: ["office worker", "programmer", "accountant", "graphic designer"] },
      { name: "In a kitchen or shop", items: ["chef", "waiter", "shop assistant", "baker"] },
    ],
  },

  /* ===== BODY PARTS, INJURIES & PAST SIMPLE (A2+) ===== */
  "body-flip": {
    type: "flip", level: "A2", pack: "Body Parts & Injuries",
    title: "Body parts",
    description: "English → Czech.",
    instructions: "Click the card (or press space) to flip it.",
    cards: [["ankle", "kotník"], ["knee", "koleno"], ["wrist", "zápěstí"], ["shoulder", "rameno"], ["elbow", "loket"], ["neck", "krk"], ["back", "záda"], ["chest", "hrudník"]],
  },
  "injuries-match": {
    type: "match", level: "A2", pack: "Body Parts & Injuries",
    title: "Injury words",
    description: "Match the injury word with its meaning.",
    pairs: [
      ["a bruise", "a dark mark on your skin after a knock"],
      ["a sprain", "when you twist a joint, for example your ankle"],
      ["a burn", "damage to your skin from heat"],
      ["a cut", "a small opening in your skin"],
      ["a fracture", "a broken bone"],
      ["swollen", "bigger than normal because of an injury"],
    ],
  },
  "injuries-past-gap": {
    type: "gap", level: "A2", pack: "Body Parts & Injuries",
    title: "What happened? (past simple)",
    description: "Write the past simple of the verb.",
    items: [
      { text: "Tom ___ (sprain) his ankle at football.", answer: "sprained" },
      { text: "Anna ___ (burn) her hand on a hot pan.", answer: ["burnt", "burned"] },
      { text: "I ___ (cut) my finger with a knife yesterday.", answer: "cut", hint: "same as the present" },
      { text: "She ___ (break) her wrist when she fell.", answer: "broke" },
      { text: "He ___ (hurt) his back lifting a box.", answer: "hurt", hint: "same as the present" },
      { text: "They ___ (fall) off their bikes.", answer: "fell" },
    ],
  },
  "doctor-order": {
    type: "order", level: "A2", pack: "Body Parts & Injuries",
    title: "At the doctor's",
    description: "Build the sentences from the doctor's visit.",
    items: [
      { text: "What seems to be the problem?", hint: "V čem je problém?" },
      { text: "I fell off my bike yesterday.", hint: "Včera jsem spadl z kola." },
      { text: "Does it hurt when I touch it?", hint: "Bolí to, když se toho dotknu?" },
      { text: "You should rest for a few days.", hint: "Měl byste pár dní odpočívat." },
      { text: "Take a painkiller twice a day.", hint: "Berte lék proti bolesti dvakrát denně." },
    ],
  },

  /* ===== PAST, PRESENT, FUTURE (A2–B1) ===== */
  "ppf-quiz": {
    type: "quiz", level: "A2", pack: "Past, Present, Future",
    title: "Which tense?",
    description: "Look at the time word and choose the tense.",
    items: [
      { q: "Every Sunday my grandma ___ a cake.", options: ["bakes", "baked", "will bake"], answer: 0, explain: "\"Every Sunday\" = routine → present simple." },
      { q: "Last Sunday she ___ a cake.", options: ["bakes", "baked", "will bake"], answer: 1 },
      { q: "Next Sunday she ___ a cake for my birthday.", options: ["bakes", "baked", "will bake"], answer: 2 },
      { q: "___ you watch the match yesterday?", options: ["Did", "Do", "Will"], answer: 0 },
      { q: "I think it ___ tomorrow.", options: ["rains", "rained", "will rain"], answer: 2, explain: "\"I think\" + tomorrow = prediction → will." },
      { q: "He ___ coffee. He only drinks tea.", options: ["doesn't like", "didn't like", "won't like"], answer: 0 },
    ],
  },
  "ppf-order": {
    type: "order", level: "A2", pack: "Past, Present, Future",
    title: "Three tenses, three sentences",
    description: "Build the sentence.",
    items: [
      { text: "Every evening he cooks dinner for his family.", alt: ["He cooks dinner for his family every evening."], hint: "Každý večer vaří rodině večeři." },
      { text: "Last night we watched a documentary about whales.", alt: ["We watched a documentary about whales last night."], hint: "Včera večer jsme se dívali na dokument o velrybách." },
      { text: "Next month I am going to visit my cousin.", alt: ["I am going to visit my cousin next month."], hint: "Příští měsíc navštívím sestřenici." },
      { text: "Did they enjoy the concert on Friday?", hint: "Líbil se jim koncert v pátek?" },
      { text: "She doesn't drink milk in her coffee.", hint: "Nepije mléko do kávy." },
    ],
  },

  /* ===== PRESENT PERFECT (B1) ===== */
  "pp-for-since": {
    type: "gap", level: "B1", pack: "Present Perfect",
    title: "for or since?",
    description: "for = how long · since = the starting point.",
    items: [
      { text: "I've lived here ___ 2018.", answer: "since" },
      { text: "She has worked here ___ three years.", answer: "for" },
      { text: "We've known each other ___ ages.", answer: "for" },
      { text: "He hasn't called ___ Monday.", answer: "since" },
      { text: "They've been married ___ 2015.", answer: "since" },
      { text: "I haven't seen her ___ a long time.", answer: "for" },
    ],
  },
  "pp-correct-or-not": {
    type: "quiz", level: "B1", pack: "Present Perfect",
    title: "Correct or incorrect?",
    description: "Is the sentence right?",
    items: [
      { q: "\"I have visited Rome last summer.\"", options: ["Correct", "Incorrect"], answer: 1, explain: "\"Last summer\" is a finished time → I visited Rome last summer." },
      { q: "\"She has just left the office.\"", options: ["Correct", "Incorrect"], answer: 0 },
      { q: "\"We have seen that film yesterday.\"", options: ["Correct", "Incorrect"], answer: 1, explain: "\"Yesterday\" → past simple: we saw." },
      { q: "\"Have you finished your report yet?\"", options: ["Correct", "Incorrect"], answer: 0 },
      { q: "\"He has lived in Brno since he was a child.\"", options: ["Correct", "Incorrect"], answer: 0 },
      { q: "\"When have you moved to Prague?\"", options: ["Correct", "Incorrect"], answer: 1, explain: "With \"when\" we ask about a finished time: When did you move?" },
    ],
  },
  "pp-forms-sort": {
    type: "sort", level: "B1", pack: "Present Perfect",
    title: "Past simple vs past participle",
    description: "Is the past participle the same as the past simple?",
    categories: [
      { name: "Same (bought – bought)", items: ["buy", "make", "find", "tell"] },
      { name: "Different (went – gone)", items: ["go", "see", "eat", "write"] },
    ],
  },

  /* ===== MODAL VERBS IN THE PAST (B1–B2) ===== */
  "modal-past-quiz": {
    type: "quiz", level: "B2", pack: "Modals in the Past",
    title: "must have, can't have, might have…",
    description: "Guess what happened.",
    items: [
      { q: "The lights are off and nobody answers the door. They ___ gone out.", options: ["must have", "can't have", "should have"], answer: 0 },
      { q: "He was with me all evening, so he ___ taken your bike.", options: ["must have", "can't have", "might have"], answer: 1, explain: "Impossible → can't have (never mustn't have)." },
      { q: "I'm not sure where she is. She ___ missed the bus.", options: ["must have", "can't have", "might have"], answer: 2 },
      { q: "I failed the test because I didn't study. I ___ studied more.", options: ["should have", "must have", "can't have"], answer: 0 },
      { q: "You ___ shouted at him. It wasn't his fault.", options: ["shouldn't have", "mustn't have", "couldn't have"], answer: 0 },
      { q: "She got a perfect score. She ___ worked really hard.", options: ["must have", "can't have", "shouldn't have"], answer: 0 },
    ],
  },
  "modal-past-sort": {
    type: "sort", level: "B2", pack: "Modals in the Past",
    title: "Guess or regret?",
    description: "Is the speaker guessing what happened, or expressing regret / criticism?",
    categories: [
      { name: "Guessing what happened", items: ["He must have forgotten.", "She can't have known.", "They might have left.", "It must have been difficult."] },
      { name: "Regret or criticism", items: ["I should have called.", "You shouldn't have lied.", "We should have left earlier.", "I shouldn't have eaten so much."] },
    ],
  },
  "modal-past-order": {
    type: "order", level: "B2", pack: "Modals in the Past",
    title: "Modals in the past: build it",
    description: "Put the words in order.",
    items: [
      { text: "He must have missed the train.", hint: "Určitě zmeškal vlak." },
      { text: "You shouldn't have told her.", hint: "Neměl jsi jí to říkat." },
      { text: "She can't have finished already.", hint: "Určitě ještě neskončila." },
      { text: "We should have booked a table.", hint: "Měli jsme si rezervovat stůl." },
    ],
  },

  /* ===== PLANET EARTH, YOU ARE A CREW (B1–B2: past perfect) ===== */
  "pastperfect-gap": {
    type: "gap", level: "B2", pack: "Planet Earth, You Are a Crew",
    title: "Past perfect: had + past participle",
    description: "Write the past perfect of the verb.",
    instructions: "Write had / hadn't + the past participle.",
    items: [
      { text: "When we reached the station, the train ___ (already / leave).", answer: ["had already left", "had left"] },
      { text: "The crew realised they ___ (forget) one important tool.", answer: "had forgotten" },
      { text: "He found out that someone ___ (open) his letter.", answer: "had opened" },
      { text: "They ___ (not / eat) all day, so they were very hungry.", answer: ["hadn't eaten", "had not eaten"] },
      { text: "After the engine ___ (stop), the ship drifted for hours.", answer: "had stopped" },
      { text: "By the time I arrived, the meeting ___ (finish).", answer: "had finished" },
    ],
  },
  "pastperfect-first": {
    type: "quiz", level: "B2", pack: "Planet Earth, You Are a Crew",
    title: "What happened first?",
    description: "Past perfect shows the earlier event.",
    items: [
      { q: "When I got to the party, Anna had already left.", options: ["I arrived first", "Anna left first", "At the same time"], answer: 1 },
      { q: "She called him after she had finished work.", options: ["She called first", "She finished work first", "At the same time"], answer: 1 },
      { q: "By the time the doctor came, the patient had recovered.", options: ["The doctor came first", "The patient recovered first", "At the same time"], answer: 1 },
      { q: "He realised he had lost his phone.", options: ["He realised first", "He lost the phone first", "At the same time"], answer: 1 },
    ],
  },
  "pastperfect-order": {
    type: "order", level: "B2", pack: "Planet Earth, You Are a Crew",
    title: "Past perfect sentences",
    description: "Build the sentence.",
    items: [
      { text: "By the time we arrived, the meeting had finished.", alt: ["The meeting had finished by the time we arrived."], hint: "Než jsme dorazili, schůzka skončila." },
      { text: "She realised she had lost her keys.", hint: "Uvědomila si, že ztratila klíče." },
      { text: "He hadn't slept for two days.", hint: "Dva dny nespal." },
      { text: "Had you seen the film before?", hint: "Viděl jsi ten film už předtím?" },
    ],
  },

  /* ===== COMPARING ADJECTIVES (A2) ===== */
  "comparatives-quiz": {
    type: "quiz", level: "A2", pack: "Comparing Adjectives",
    title: "Comparative or superlative?",
    description: "Choose the correct form.",
    items: [
      { q: "My bag is ___ than yours.", options: ["heavier", "more heavy", "heavyer"], answer: 0 },
      { q: "This is the ___ film I have ever seen.", options: ["most boring", "boringest", "more boring"], answer: 0 },
      { q: "Her English is ___ than mine.", options: ["better", "gooder", "more good"], answer: 0 },
      { q: "Prague is ___ expensive than London.", options: ["less", "least", "lesser"], answer: 0, explain: "less + adjective = the opposite of more." },
      { q: "This is the ___ day of the year.", options: ["shorter", "shortest", "most short"], answer: 1 },
      { q: "This is the ___ restaurant in town.", options: ["worse", "worst", "baddest"], answer: 1 },
    ],
  },
  "comparatives-sort": {
    type: "sort", level: "A2", pack: "Comparing Adjectives",
    title: "Which pattern?",
    description: "Sort the adjectives by how they make the comparative.",
    categories: [
      { name: "-er / -est", items: ["tall", "cheap", "fast", "small"] },
      { name: "more / most", items: ["expensive", "interesting", "comfortable", "dangerous"] },
      { name: "Irregular", items: ["good", "bad", "far", "many"] },
    ],
  },
  "superlative-gap": {
    type: "gap", level: "A2", pack: "Comparing Adjectives",
    title: "Write the form",
    description: "Write the comparative or superlative.",
    instructions: "Write the whole phrase, for example: the tallest.",
    items: [
      { text: "Everest is ___ (high) mountain in the world.", answer: "the highest" },
      { text: "This is ___ (interesting) book I've read.", answer: "the most interesting" },
      { text: "My sister is ___ (young) than me.", answer: "younger" },
      { text: "Today is ___ (hot) day of the summer.", answer: "the hottest" },
      { text: "Trains are ___ (comfortable) than buses.", answer: "more comfortable" },
      { text: "He is ___ (good) player in the team.", answer: "the best" },
    ],
  },

  /* ===== PASSIVE TO ACTIVE (A2–B1 speaking) ===== */
  "describe-object-wheel": {
    type: "wheel", level: "A2", pack: "Passive to Active",
    title: "Describe it, don't name it",
    description: "Spin, then describe the object without saying its name.",
    items: ["a key", "a coin", "a bottle lid", "a cable", "a spoon", "a pencil", "an umbrella", "a remote control"],
  },
  "choose-and-explain-wheel": {
    type: "wheel", level: "A2", pack: "Passive to Active",
    title: "Choose and explain why",
    description: "Pick one and give a reason, in English, no Czech.",
    items: ["Tea or coffee? Why?", "Bus or bike? Why?", "Cinema or home? Why?", "Sweet or salty? Why?", "Morning or evening? Why?", "Mountains or sea? Why?", "Cook or order? Why?", "Walk or drive? Why?"],
  },

  /* ===== IS IT WORTH IT? (A2–B1: giving opinions) ===== */
  "worth-it-wheel": {
    type: "wheel", level: "B1", pack: "Is It Worth It?",
    title: "Is it worth it?",
    description: "Spin a statement, then give your opinion.",
    items: ["Buying a coffee every day instead of making one at home", "Paying more for organic food", "Working from home every day", "Taking a taxi instead of the bus", "Reading the book before the film", "Getting up at 5 a.m. to exercise", "Learning to drive in a big city", "Buying the newest phone every year"],
  },
  "opinion-phrases-gap": {
    type: "gap", level: "B1", pack: "Is It Worth It?",
    title: "Opinion phrases",
    description: "Complete the phrase.",
    items: [
      { text: "___ my opinion, it's too expensive.", answer: "in" },
      { text: "That's a good ___, but I'm not sure.", answer: "point" },
      { text: "As far ___ I'm concerned, it's worth it.", answer: "as" },
      { text: "I'd say it ___ on the price.", answer: "depends" },
      { text: "I don't agree. I think it's a waste ___ time.", answer: "of" },
    ],
  },

  /* ===== WHAT FUELS YOU? (A2–B1: runs on, driven by, depends on…) ===== */
  "fuel-match": {
    type: "match", level: "A2", pack: "What Fuels You?",
    title: "What does it run on?",
    description: "Match the machine or person with its fuel.",
    pairs: [["a car", "petrol"], ["a phone", "electricity"], ["a bicycle", "leg power"], ["a solar panel", "sunlight"], ["a steam train", "coal"], ["a human body", "food"]],
  },
  "fuel-phrases-gap": {
    type: "gap", level: "B1", pack: "What Fuels You?",
    title: "runs on, powered by, depends on…",
    description: "Complete the functional phrase.",
    items: [
      { text: "A car ___ on petrol.", answer: "runs", hint: "machine + fuel" },
      { text: "This phone is ___ by a small battery.", answer: "powered" },
      { text: "She is ___ by her dream of becoming a doctor.", answer: "driven", hint: "motivation" },
      { text: "Success ___ on hard work.", answer: "depends" },
      { text: "A marathon ___ a lot of energy.", answer: ["requires", "needs", "takes"] },
      { text: "These shoes are ___ for running.", answer: "made" },
    ],
  },

  /* ===== CITY VS COUNTRYSIDE (B1–B2) ===== */
  "city-country-sort": {
    type: "sort", level: "B1", pack: "City vs Countryside",
    title: "City or countryside?",
    description: "Where do you usually find it?",
    categories: [
      { name: "City", items: ["traffic", "museums", "nightlife", "shopping centres"] },
      { name: "Countryside", items: ["fresh air", "farms", "peace and quiet", "wildlife"] },
    ],
  },
  "city-country-wheel": {
    type: "wheel", level: "B1", pack: "City vs Countryside",
    title: "City or countryside? Discuss",
    description: "Spin a question and talk about it.",
    items: ["Which is cheaper to live in?", "Where would you raise children?", "Is it easier to make friends in a village?", "Which has better jobs?", "Where is it safer?", "Which is better for your health?", "Would you ever move? Why?", "Where do you feel happiest?"],
  },

  /* ===== THE GREAT CLASSROOM DEBATE (B1–B2) ===== */
  "debate-wheel": {
    type: "wheel", level: "B2", pack: "The Great Classroom Debate",
    title: "Debate wheel",
    description: "Spin a statement. Argue for it, then against it.",
    items: ["Homework should be banned.", "Everyone should learn a second language.", "Zoos should be closed.", "School uniforms are a good idea.", "Social media does more harm than good.", "City centres should ban cars.", "Money can buy happiness.", "Four-day work weeks are better."],
  },
});
