/* Fifth batch from Ondřej's lesson notes (Notion "Lecture Topic Original"):
   introducing yourself, casual questions, talking about the past and the future,
   speaking phrases, planning a party. */
Object.assign(window.EXERCISES, {

  /* ===== INTRODUCING YOURSELF (A1-A2) ===== */
  "intro-order": {
    type: "order", level: "A1", pack: "Introducing yourself",
    title: "The safe version: 4 sentences that always work",
    description: "Build the sentences. Then say them about you.",
    items: [
      { text: "Hello, my name is Martin.", hint: "Dobrý den, jmenuji se Martin." },
      { text: "I come from Brno.", hint: "Pocházím z Brna." },
      { text: "I work as an engineer.", hint: "Pracuji jako inženýr." },
      { text: "Nice to meet you.", hint: "Rád vás poznávám." },
      { text: "I play the guitar in my free time.", hint: "Ve volném čase hraji na kytaru." },
      { text: "This is my colleague, Kate.", hint: "Tohle je moje kolegyně Kate." },
    ],
  },
  "intro-match": {
    type: "match", level: "A1", pack: "Introducing yourself",
    title: "Introduce yourself: English – Czech",
    description: "Match the phrase with its Czech meaning.",
    pairs: [
      ["My name is…", "Jmenuji se…"], ["I come from…", "Pocházím z…"], ["I live in…", "Bydlím v…"],
      ["I'm 25 years old.", "Je mi 25 let."], ["I work as…", "Pracuji jako…"], ["I study…", "Studuji…"],
      ["Nice to meet you.", "Rád vás poznávám."],
    ],
  },
  "intro-eva-quiz": {
    type: "quiz", level: "A2", pack: "Introducing yourself",
    title: "Eva introduces herself at a meeting",
    description: "Read Eva's short introduction and answer the questions.",
    instructions: "\"Good morning everyone. My name is Eva Nováková. I come from Brno, but now I live in Prague. I work as a project assistant in the IT department. I have been in the company for six months. In my free time, I like reading books and going for walks. I am very glad to be here today. Nice to meet you all.\"",
    items: [
      { q: "What is Eva's job?", options: ["She is a teacher.", "She is a project assistant.", "She is an IT manager."], answer: 1 },
      { q: "Where does she live now?", options: ["In Brno", "In Prague", "In Ostrava"], answer: 1, explain: "She comes from Brno, but now she lives in Prague." },
      { q: "How long has she worked in the company?", options: ["For six months", "For six years", "Since Monday"], answer: 0 },
      { q: "What does she like doing in her free time?", options: ["Playing football", "Cooking", "Reading books and going for walks"], answer: 2 },
      { q: "How does she feel about the meeting?", options: ["Nervous", "Glad to be there", "Bored"], answer: 1 },
      { q: "Your boss asks: \"How long have you worked here?\" You say:", options: ["Since two years.", "For two years.", "Two years ago."], answer: 1, explain: "for + a period (for two years), since + a start point (since 2023)." },
    ],
  },

  /* ===== CASUAL QUESTIONS (A2-B1) ===== */
  "casual-questions-flip": {
    type: "flip", level: "A2", pack: "Casual questions",
    title: "Casual questions: say it in English",
    description: "Read the Czech, say the English question, then flip and check.",
    cards: [
      ["Co jsi dělal o víkendu?", "What did you do this weekend?"],
      ["Kdy budeš připravený?", "When will you be ready?"],
      ["Kam pojedeš o víkendu?", "Where are you going this weekend?"],
      ["Co jsi měl dneska k obědu?", "What did you have for lunch today?"],
      ["Jak ses sem dostal?", "How did you get here?"],
      ["Viděl jsi ten nový seriál na Netflixu?", "Have you seen the new series on Netflix?"],
      ["Kdy vstáváš o víkendech?", "What time do you get up at the weekend?"],
      ["Byl jsi někdy v zahraničí sám?", "Have you ever been abroad alone?"],
      ["Máš dneska nějaké plány po lekci?", "Do you have any plans after class today?"],
      ["Máš radši kafe nebo čaj?", "Do you prefer coffee or tea?"],
      ["Co bys dělal, kdybys měl zítra volno?", "What would you do if you had tomorrow off?"],
      ["Už jsi někdy ztratil peněženku?", "Have you ever lost your wallet?"],
      ["Kolik hodin jsi dneska v noci spal?", "How many hours did you sleep last night?"],
      ["Co tě dneska potěšilo?", "What made you happy today?"],
      ["Kam bys chtěl jet na dovolenou?", "Where would you like to go on holiday?"],
    ],
  },
  "casual-questions-quiz": {
    type: "quiz", level: "A2", pack: "Casual questions",
    title: "Which question is correct?",
    description: "Small mistakes Czech speakers often make in questions.",
    items: [
      { q: "Co jsi dělal o víkendu?", options: ["What you did this weekend?", "What did you do this weekend?", "What did you did this weekend?"], answer: 1, explain: "did + base verb: did you do." },
      { q: "Kdy budeš připravený?", options: ["When will you be ready?", "When you will be ready?", "When are you be ready?"], answer: 0 },
      { q: "Kam pojedeš o víkendu?", options: ["Where you go this weekend?", "Where are you going this weekend?", "Where will you going this weekend?"], answer: 1, explain: "A plan: present continuous." },
      { q: "Kdy vstáváš o víkendech?", options: ["What time do you get up at the weekend?", "What time you get up at the weekend?", "What time are you get up?"], answer: 0 },
      { q: "Byl jsi někdy v zahraničí sám?", options: ["Were you ever abroad alone?", "Have you ever been abroad alone?", "Did you ever be abroad alone?"], answer: 1, explain: "ever + experience → present perfect." },
      { q: "Co bys dělal, kdybys měl zítra volno?", options: ["What will you do if you have tomorrow off?", "What would you do if you had tomorrow off?", "What would you do if you would have tomorrow off?"], answer: 1, explain: "Second conditional: if + past, would + verb." },
      { q: "Kolik hodin jsi spal?", options: ["How many hours did you sleep?", "How much hours did you sleep?", "How many hours you slept?"], answer: 0 },
      { q: "Máš radši kafe nebo čaj?", options: ["Do you prefer coffee or tea?", "Are you prefer coffee or tea?", "You prefer more coffee or tea?"], answer: 0 },
    ],
  },

  /* ===== TALKING ABOUT THE PAST (A2) ===== */
  "tell-me-past-wheel": {
    type: "wheel", level: "A2", pack: "Talking about the past",
    title: "Tell me about the last time…",
    description: "Spin and talk in the past simple. Your partner asks one follow-up question.",
    instructions: "Spin and talk in the past simple. Your partner asks one follow-up question.",
    items: [
      "…the last holiday you had", "…the last time you went shopping", "…your last visit to a restaurant", "…the last time you did sport",
      "…the last film you watched", "…the last time you travelled by train or bus", "…the last time you cooked something special", "…the last party you went to",
      "…the last time you helped someone", "…the last time you were surprised", "…the last time you met someone new", "…the last time you felt proud of yourself",
    ],
  },
  "irregular-story-wheel": {
    type: "wheel", level: "A2", pack: "Talking about the past",
    title: "Irregular verbs story game",
    description: "Spin three times. Make a short story with all three verbs in the past. Yesterday I went…, met…, ate…",
    instructions: "Spin three times. Make a short story with all three verbs in the past. Yesterday I went…, met…, ate…",
    items: ["go", "meet", "eat", "find", "see", "buy", "lose", "take", "give", "come", "drink", "forget", "break", "write", "sleep", "leave"],
  },
  "past-questions-gap": {
    type: "gap", level: "A2", pack: "Talking about the past",
    title: "Ask about the story",
    description: "Make the follow-up question in the past simple.",
    instructions: "Type the missing word: did, was or were.",
    items: [
      { text: "Where ___ you go?", answer: "did" },
      { text: "Who ___ you meet?", answer: "did" },
      { text: "What kind of ice cream ___ you eat?", answer: "did" },
      { text: "Who ___ you with?", answer: "were" },
      { text: "What ___ the occasion?", answer: "was" },
      { text: "How ___ the person react?", answer: "did" },
      { text: "___ it interesting?", answer: "Was" },
      { text: "What ___ you like about the film?", answer: "did" },
    ],
  },

  /* ===== TALKING ABOUT THE FUTURE (A2-B1) ===== */
  "future-talks-wheel": {
    type: "wheel", level: "A2", pack: "Future: will and going to",
    title: "Two-minute talk about the future",
    description: "First, say what will happen. Next, explain why. Finally, say how you feel about it.",
    instructions: "First, say what will happen. Next, explain why. Finally, say how you feel about it.",
    items: [
      "My job in 5 years", "Where I will live in the future", "How my free time will change", "One new skill I will learn",
      "My next holiday", "What my life will be like in 10 years", "The future of technology", "What schools will be like in 50 years",
      "The future of travel", "What people will eat in the future", "What cities will look like", "The future of sport",
    ],
  },
  "future-opinions-wheel": {
    type: "wheel", level: "B1", pack: "Future: will and going to",
    title: "Will it happen? Agree or disagree",
    description: "Spin and react in 30 seconds. I think it will… / I don't think it will…",
    instructions: "Spin and react in 30 seconds. I think it will… / I don't think it will…",
    items: [
      "People will live to 100 easily.", "Many jobs will disappear because of AI.", "We will have fewer close friends.", "People will travel to other planets.",
      "Most learning will happen online.", "Paper books will disappear.", "Most people will work from home.", "People will not use cash.",
    ],
  },

  /* ===== SPEAKING PHRASES ===== */
  "speaking-phrases-sort": {
    type: "sort", level: "A2", pack: "Agreeing and disagreeing",
    title: "Handy language for speaking",
    description: "What does each phrase do?",
    categories: [
      { name: "Buying time", items: ["Let me think…", "That's a good question…"] },
      { name: "Hedging (softening)", items: ["I'm not sure, but I guess…", "Maybe…", "It seems…"] },
      { name: "Agreeing", items: ["I agree with you.", "That's true.", "I think so too."] },
      { name: "Disagreeing politely", items: ["I see your point, but…", "I'm not convinced.", "I'm not sure about that."] },
    ],
  },

  /* ===== PLAN A PARTY (A2) ===== */
  "party-order": {
    type: "order", level: "A2", pack: "Plan a party",
    title: "Let's plan a party!",
    description: "Build the sentences for agreeing on a plan.",
    items: [
      { text: "How about having the party at my house?", hint: "Co kdybychom tu párty udělali u mě?" },
      { text: "It's a good idea, but your house is small.", hint: "Dobrý nápad, ale máš malý dům." },
      { text: "What about the park?", hint: "Co třeba park?" },
      { text: "We could order pizza.", hint: "Mohli bychom objednat pizzu." },
      { text: "I think we should make a playlist.", hint: "Myslím, že bychom měli udělat playlist." },
      { text: "Yes, I completely agree.", hint: "Ano, úplně souhlasím." },
    ],
  },
  "party-wheel": {
    type: "wheel", level: "A2", pack: "Plan a party",
    title: "Plan the party: decide together",
    description: "Spin and agree with your group. Use: I think we should… / Maybe we could… / Let's agree on…",
    instructions: "Spin and agree with your group. Use: I think we should… / Maybe we could… / Let's agree on…",
    items: ["Date and time 🗓️", "Place 🏠", "Guests 👨‍👩‍👧", "Food and drinks 🍕", "Music 🎶", "Budget 💰", "A theme?", "A small gift 🎁"],
  },
  "party-problems-wheel": {
    type: "wheel", level: "B1", pack: "Plan a party",
    title: "Oh no! A problem",
    description: "Something changed. Find a new plan together.",
    instructions: "Something changed. Find a new plan together.",
    items: [
      "5 more people are coming.", "The restaurant is closed.", "Your budget is 30% lower.", "One guest is vegetarian.",
      "You must finish by 9 p.m.", "It's going to rain.", "The DJ cancelled.", "A colleague can't eat gluten.",
    ],
  },
});
