/* Fourth batch from Ondřej's lesson notes (Notion "Lecture Topic Original"):
   the UK and US/UK English, this/that/these/those, have you ever, hotel stay,
   polite English at a business dinner, conjunctions B1-B2, advice clinic. */
Object.assign(window.EXERCISES, {

  /* ===== THE UK AND BRITISH ENGLISH (A2-B1) ===== */
  "us-uk-match": {
    type: "match", level: "A2", pack: "The UK and British English",
    title: "American or British?",
    description: "Match the American word with the British word.",
    pairs: [
      ["cookie (US)", "biscuit (UK)"], ["apartment (US)", "flat (UK)"], ["elevator (US)", "lift (UK)"],
      ["trash can (US)", "bin (UK)"], ["soccer (US)", "football (UK)"], ["candy (US)", "sweets (UK)"],
      ["vacation (US)", "holiday (UK)"], ["truck (US)", "lorry (UK)"], ["pants (US)", "trousers (UK)"],
      ["drugstore (US)", "chemist (UK)"],
    ],
  },
  "us-uk-memory": {
    type: "memory", level: "A2", pack: "The UK and British English",
    title: "US / UK memory",
    description: "Find the American and British pairs.",
    pairs: [
      ["cookie", "biscuit"], ["elevator", "lift"], ["candy", "sweets"],
      ["truck", "lorry"], ["pants", "trousers"], ["apartment", "flat"],
    ],
  },
  "uk-true-false": {
    type: "quiz", level: "B1", pack: "The UK and British English",
    title: "The UK: true or false?",
    description: "Guess, then read why. Can you say it in a full sentence?",
    items: [
      { q: "British people say \"sorry\" even when it is not their fault.", options: ["True", "False"], answer: 0, explain: "A well-known habit: apologising is almost automatic." },
      { q: "In the UK, pubs close at midnight every night.", options: ["True", "False"], answer: 1, explain: "Traditionally 11 pm, though the rules have relaxed and vary." },
      { q: "\"I'm fine\" in British English always means the person is fine.", options: ["True", "False"], answer: 1, explain: "Understatement: \"I'm fine\" can mean the opposite." },
      { q: "Fish and chips was traditionally wrapped in newspaper.", options: ["True", "False"], answer: 0, explain: "Yes, historically. Hygiene rules changed this." },
      { q: "England, Scotland, Wales and Northern Ireland play as separate football teams.", options: ["True", "False"], answer: 0 },
      { q: "British people drink more tea than any other nation.", options: ["True", "False"], answer: 1, explain: "Turkey drinks more per person, but tea is a strong British image." },
      { q: "Cutting in a queue is considered very rude.", options: ["True", "False"], answer: 0, explain: "One of the strongest British social rules." },
      { q: "In Britain, \"chips\" and \"crisps\" are the same thing.", options: ["True", "False"], answer: 1, explain: "Chips = hot fried potatoes. Crisps = the thin packet snack (American: chips)." },
      { q: "The UK is made up of four nations.", options: ["True", "False"], answer: 0, explain: "England, Scotland, Wales and Northern Ireland." },
      { q: "\"Well, it could be worse\" is a typical British reaction to a disaster.", options: ["True", "False"], answer: 0, explain: "This is understatement: saying less than you mean." },
    ],
  },
  "uk-wheel": {
    type: "wheel", level: "A2", pack: "The UK and British English",
    title: "Talk about the UK",
    description: "Spin and answer in two or three sentences.",
    instructions: "Spin and answer in two or three sentences.",
    items: [
      "Name the four nations of the UK",
      "What is understatement? Give an example",
      "Why do British people go to the pub?",
      "Why might a Scot be annoyed if you call them English?",
      "Queueing: is it the same in Czechia?",
      "Tea or coffee? What do Czechs drink?",
      "Have you been to the UK? Would you like to go?",
      "British or American English: which do you prefer?",
    ],
  },

  /* ===== THIS, THAT, THESE, THOSE (A1-A2) ===== */
  "this-that-quiz": {
    type: "quiz", level: "A1", pack: "This, that, these, those",
    title: "this, that, these or those?",
    description: "this = tento (blízko), that = tamten (daleko), these = tyhle, those = tamty.",
    items: [
      { q: "(far) Who are ___ people over there?", options: ["this", "that", "these", "those"], answer: 3 },
      { q: "(near, in my hand) ___ shoes are too big.", options: ["This", "That", "These", "Those"], answer: 2 },
      { q: "(introducing someone next to you) ___ is my best friend, Anna.", options: ["This", "These", "Those"], answer: 0, explain: "We introduce people with This is…" },
      { q: "(far) I don't know ___ man standing by the door.", options: ["this", "that", "these", "those"], answer: 1 },
      { q: "(near) ___ apples in my basket are delicious.", options: ["This", "That", "These", "Those"], answer: 2 },
      { q: "(far) How much is ___ T-shirt in the shop window?", options: ["this", "that", "these", "those"], answer: 1 },
      { q: "(far) Excuse me, are ___ your keys on the floor over there?", options: ["this", "that", "these", "those"], answer: 3 },
      { q: "(far) ___ house across the street looks very old.", options: ["This", "That", "These", "Those"], answer: 1 },
      { q: "(near, in a photo you are holding) ___ are my grandparents.", options: ["This", "That", "These", "Those"], answer: 2 },
      { q: "(far) ___ dogs in the park are very noisy.", options: ["This", "That", "These", "Those"], answer: 3 },
    ],
  },
  "this-that-sort": {
    type: "sort", level: "A1", pack: "This, that, these, those",
    title: "One or many? Near or far?",
    description: "Put each phrase in the right box.",
    categories: [
      { name: "this (one, near)", items: ["this book", "this cup"] },
      { name: "that (one, far)", items: ["that car", "that house"] },
      { name: "these (many, near)", items: ["these shoes", "these keys"] },
      { name: "those (many, far)", items: ["those people", "those birds"] },
    ],
  },

  /* ===== HAVE YOU EVER…? (A2) ===== */
  "have-you-ever-gap": {
    type: "gap", level: "A2", pack: "Present Perfect",
    title: "Have you ever…? (third form)",
    description: "Write the past participle of the verb in brackets.",
    instructions: "Type the third form: go → been / gone, eat → eaten…",
    items: [
      { text: "Have you ever ___ (fly) on an airplane?", answer: "flown" },
      { text: "Have you ever ___ (eat) something strange?", answer: "eaten" },
      { text: "Have you ever ___ (lose) your phone or keys?", answer: "lost" },
      { text: "Have you ever ___ (meet) a famous person?", answer: "met" },
      { text: "Have you ever ___ (forget) an important date?", answer: "forgotten" },
      { text: "Have you ever ___ (see) a musical in English?", answer: "seen" },
      { text: "Have you ever ___ (take) a selfie with someone interesting?", answer: "taken" },
      { text: "Have you ever ___ (sleep) in a tent?", answer: "slept" },
      { text: "Have you ever ___ (break) a bone?", answer: "broken" },
      { text: "Have you ever ___ (drive) a car?", answer: "driven" },
      { text: "Have you ever ___ (read) an English book from start to finish?", answer: "read" },
      { text: "Have you ever ___ (help) a stranger?", answer: "helped" },
    ],
  },
  "have-you-ever-wheel": {
    type: "wheel", level: "A2", pack: "Present Perfect",
    title: "Have you ever…?",
    description: "Spin and ask. Answer: Yes, I have, it was… / No, I haven't, but…",
    instructions: "Spin and ask. Answer: Yes, I have, it was… / No, I haven't, but…",
    items: [
      "…been to another country?", "…flown on an airplane?", "…eaten something strange?", "…lost your phone?",
      "…met a famous person?", "…forgotten an important date?", "…slept in a tent?", "…broken a bone?",
      "…been late for work?", "…helped a stranger?", "…tried a new hobby?", "…made pizza at home?",
    ],
  },

  /* ===== HOTEL STAY (A2) ===== */
  "hotel-match": {
    type: "match", level: "A2", pack: "Hotel stay",
    title: "Hotel words: English – Czech",
    description: "Match the hotel word with the Czech word.",
    pairs: [
      ["reservation", "rezervace"], ["reception desk", "recepce"], ["towel", "ručník"],
      ["air conditioning", "klimatizace"], ["complaint", "stížnost"], ["wake-up call", "buzení telefonem"],
      ["review", "recenze"], ["view", "výhled"], ["balcony", "balkon"],
    ],
  },
  "hotel-sort": {
    type: "sort", level: "A2", pack: "Hotel stay",
    title: "Peter's hotel or Anna's hotel?",
    description: "Peter's stay in Egypt was awful. Anna's was amazing. Sort what they said.",
    categories: [
      { name: "Peter", items: ["They didn't have my reservation.", "There weren't any towels.", "The air conditioning was broken.", "The walls were so thin.", "There was a nightclub next to the hotel."] },
      { name: "Anna", items: ["They gave me fresh towels every day.", "The staff were super friendly.", "I could see the ocean.", "I had a private balcony.", "My room was very quiet."] },
    ],
  },
  "hotel-quiz": {
    type: "quiz", level: "A2", pack: "Hotel stay",
    title: "At the hotel: was or were, some or any?",
    description: "Grammar from the hotel dialogue.",
    items: [
      { q: "There ___ any towels in my room.", options: ["wasn't", "weren't"], answer: 1, explain: "towels = plural → there weren't." },
      { q: "There ___ a nightclub next to the hotel.", options: ["was", "were"], answer: 0 },
      { q: "They didn't offer ___ solution.", options: ["some", "any"], answer: 1, explain: "Negative sentence → any." },
      { q: "Would you like ___ fresh towels?", options: ["some", "any"], answer: 0, explain: "Offers use some." },
      { q: "The bed was hard and ___.", options: ["noise", "noisy", "noisily"], answer: 1 },
      { q: "The staff were very ___.", options: ["help", "helpful", "helpless"], answer: 1 },
      { q: "I had to wait at reception ___ over an hour.", options: ["for", "since", "during"], answer: 0 },
      { q: "Always check the hotel ___ online before you book.", options: ["reviews", "receipts", "recipes"], answer: 0 },
    ],
  },

  /* ===== POLITE ENGLISH: DINNER WITH THE BOSS (A2-B1) ===== */
  "polite-quiz": {
    type: "quiz", level: "A2", pack: "Polite English: dinner with the boss",
    title: "Make it polite",
    description: "You are at a business dinner. Choose the more polite sentence.",
    items: [
      { q: "I want the chicken.", options: ["I'd like the chicken, please.", "Give me the chicken.", "Chicken. Now."], answer: 0 },
      { q: "Give me water.", options: ["Water for me.", "Could I have still water, please?", "I want water."], answer: 1 },
      { q: "Waiter!", options: ["Hey you!", "Waiter, come!", "Excuse me, could we order, please?"], answer: 2 },
      { q: "I don't understand.", options: ["What?", "I'm not sure. Could you explain, please?", "Say again."], answer: 1 },
      { q: "Pay now?", options: ["Shall we pay now?", "Pay?", "You pay now."], answer: 0 },
      { q: "No alcohol for me.", options: ["No, I don't drink.", "I'm afraid I don't drink alcohol.", "Never!"], answer: 1 },
      { q: "You didn't hear the question.", options: ["What did you say?", "Huh?", "Could you repeat that, please?"], answer: 2 },
      { q: "You don't agree with your boss.", options: ["No, that's wrong.", "I see your point; however…", "You're wrong."], answer: 1 },
    ],
  },
  "polite-match": {
    type: "match", level: "A2", pack: "Polite English: dinner with the boss",
    title: "Polite phrases: English – Czech",
    description: "Match the phrase with its Czech meaning.",
    pairs: [
      ["I'd like…", "rád/a bych"], ["Could you…?", "mohl byste…?"], ["May I…?", "smím…?"],
      ["Shall we…?", "co kdybychom…?"], ["I'm afraid…", "obávám se…"], ["split the bill", "rozdělit účet"],
      ["contribution", "příspěvek"],
    ],
  },
  "boss-questions-wheel": {
    type: "wheel", level: "A2", pack: "Polite English: dinner with the boss",
    title: "Your boss asks…",
    description: "Spin and answer. Present, past or future? Watch the tense!",
    instructions: "Spin and answer. Present, past or future? Watch the tense!",
    items: [
      "What do you do?", "How do you get to work?", "Do you have any hobbies?", "Where did you grow up?",
      "When did you start at the company?", "What did you do last weekend?", "Will you have a starter?", "Will you travel anywhere next month?",
    ],
  },

  /* ===== CONJUNCTIONS B1-B2 ===== */
  "conjunctions-b1-quiz": {
    type: "quiz", level: "B1", pack: "Conjunctions: and, but, so, because",
    title: "until, unless, when, if?",
    description: "Choose the correct conjunction.",
    items: [
      { q: "I'll call you ___ I arrive.", options: ["when", "unless", "before"], answer: 0 },
      { q: "We waited ___ the bus came.", options: ["before", "until", "after"], answer: 1 },
      { q: "I won't go to the party ___ you come with me.", options: ["because", "unless", "after"], answer: 1, explain: "unless = if not (ledaže)." },
      { q: "I'll help you with your homework ___ you help me with mine.", options: ["so", "if", "although"], answer: 1 },
      { q: "She wanted to go out, ___ she didn't have any money.", options: ["but", "because", "until"], answer: 0 },
      { q: "He was tired, ___ he went to bed early.", options: ["if", "so", "although"], answer: 1 },
      { q: "Wash your hands ___ you eat.", options: ["before", "until", "unless"], answer: 0 },
      { q: "___ it was raining, we went out.", options: ["Although", "Because", "So"], answer: 0, explain: "although = ačkoli." },
    ],
  },
  "conjunctions-b2-quiz": {
    type: "quiz", level: "B2", pack: "Conjunctions: and, but, so, because",
    title: "in case, although, provided that…",
    description: "Advanced linking. Choose the best option.",
    items: [
      { q: "I'll take my umbrella ___ it rains later.", options: ["in case", "unless", "although"], answer: 0, explain: "in case = pro případ, že." },
      { q: "He didn't get the job, ___ he was very well qualified.", options: ["because", "although", "so"], answer: 1 },
      { q: "We'll start the meeting ___ everyone arrives.", options: ["until", "when", "unless"], answer: 1 },
      { q: "She works full-time. ___, she studies in the evenings.", options: ["Moreover", "Because", "Unless"], answer: 0, explain: "moreover = navíc." },
      { q: "We left early, ___ we missed the traffic jam.", options: ["so", "despite", "whereas"], answer: 0 },
      { q: "You can borrow my car ___ you drive carefully.", options: ["provided that", "although", "unless"], answer: 0 },
      { q: "He loves the countryside. ___, his wife prefers the city.", options: ["On the other hand", "Therefore", "Because of"], answer: 0 },
      { q: "I wrote down her number ___ I forgot it.", options: ["unless", "in case", "although"], answer: 1 },
      { q: "___ being ill, he went to work.", options: ["Despite", "Although", "Even though"], answer: 0, explain: "despite + -ing / noun. although + a full sentence." },
      { q: "She loves jazz, ___ I prefer rock.", options: ["whereas", "therefore", "in case"], answer: 0 },
    ],
  },
  "conjunctions-match": {
    type: "match", level: "B2", pack: "Conjunctions: and, but, so, because",
    title: "Conjunctions: English – Czech",
    description: "Match the linking word with its Czech meaning.",
    pairs: [
      ["although", "ačkoli"], ["unless", "ledaže"], ["as soon as", "jakmile"], ["so that", "aby"],
      ["whereas", "zatímco"], ["in case", "pro případ, že"], ["despite", "navzdory"], ["therefore", "proto"],
    ],
  },

  /* ===== ADVICE CLINIC (modal verbs) ===== */
  "advice-clinic-wheel": {
    type: "wheel", level: "A2", pack: "Modal verbs: can, might, should, would",
    title: "Advice clinic",
    description: "Spin a problem. Your partner gives advice with should, could, must, might or can.",
    instructions: "Spin a problem. Your partner gives advice with should, could, must, might or can.",
    items: [
      "I'm always tired.", "I can't sleep at night.", "I'm always late.", "I have a headache.",
      "My back hurts.", "My roommate is messy.", "I don't know how to say no.", "I have an exam tomorrow and I didn't study.",
      "My boss gives me too many tasks.", "I'm scared to speak English at work.", "I missed the last train.", "My phone battery is dead.",
    ],
  },
});
