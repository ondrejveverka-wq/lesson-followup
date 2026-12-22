/* Sixth batch from Ondřej's lesson notes (Notion "Lecture Topic Original"):
   hotel problems (Egypt hotel), a trip to Budapest, prom and graduation, speaking for teens. */
Object.assign(window.EXERCISES, {

  /* ===== HOTEL PROBLEMS (A2-B1), added to Hotel stay ===== */
  "hotel-problems-match": {
    type: "match", level: "A2", pack: "Hotel stay",
    title: "Problem and solution",
    description: "The guest has a problem. Match it with the receptionist's answer.",
    instructions: "Match the guest's problem with the receptionist's answer.",
    pairs: [
      ["I lost my room key.", "Here is your new key."],
      ["The shower is broken.", "I'll send someone to fix it right away."],
      ["My room is too noisy.", "We can change your room if you prefer."],
      ["There are no towels.", "I'll bring you some towels now."],
      ["I think there's a mistake with my reservation.", "Let me check. What name is it under?"],
      ["I'd like to make a complaint.", "Let me make a note of it for the manager."],
    ],
  },
  "hotel-roles-sort": {
    type: "sort", level: "A2", pack: "Hotel stay",
    title: "Guest or receptionist?",
    description: "Who says it?",
    instructions: "Who says it: the guest or the receptionist?",
    categories: [
      { name: "Guest 🧳", items: ["Excuse me, I have a problem with my room.", "Can I have a different room, please?", "Can someone fix it, please?", "I need a new key, please."] },
      { name: "Receptionist 🛎️", items: ["I'm sorry to hear that. Let me check.", "What room number are you in?", "Please wait a moment.", "Is there anything else you need?"] },
    ],
  },
  "hotel-problems-wheel": {
    type: "wheel", level: "A2", pack: "Hotel stay",
    title: "Hotel roleplay: what's the problem?",
    description: "Spin a problem. The guest explains politely, the receptionist apologises and offers a solution. Then switch roles.",
    instructions: "Spin a problem. The guest explains politely, the receptionist apologises and offers a solution. Then switch roles.",
    items: [
      "❄️ The air conditioning is broken.", "🚿 There are no towels.", "🔊 The room is very noisy at night.", "🚽 The toilet doesn't flush.",
      "🔑 You lost your room key.", "🧹 The room is not clean.", "⏰ The wake-up call didn't happen.", "🕷️ There is a spider in the room!",
      "🌡️ It's too hot in the room.", "💵 You were charged for something you didn't use.", "🛏️ The bed is very uncomfortable.", "🛗 The lift isn't working.",
    ],
  },

  /* ===== A TRIP TO BUDAPEST (A2-B1) ===== */
  "budapest-story-gap": {
    type: "gap", level: "A2", pack: "A trip to Budapest",
    title: "Lost in Budapest (past simple)",
    description: "A holiday story that started well and ended badly. Put the verbs in the past simple.",
    instructions: "Type the past simple of the verb in brackets.",
    items: [
      { text: "Last summer, I ___ (go) to Budapest with my friends.", answer: "went" },
      { text: "I ___ (take) a small map with me, but after some time, I got lost.", answer: "took" },
      { text: "Then I ___ (find) a small café next to the Danube.", answer: "found" },
      { text: "I sat down and ___ (order) a piece of cake and a coffee.", answer: "ordered" },
      { text: "I ___ (think): getting lost is not so bad!", answer: "thought" },
      { text: "After one hour, I ___ (decide) to go back.", answer: "decided" },
      { text: "When I stood up, I ___ (realise) that my wallet was gone.", answer: ["realised", "realized"] },
      { text: "I ___ (have) no money to pay for the cake.", answer: "had" },
      { text: "In the end, my friends ___ (come) to help me.", answer: "came" },
      { text: "I will never ___ (forget) that experience.", answer: "forget", hint: "will + base form" },
    ],
  },
  "budapest-story-quiz": {
    type: "quiz", level: "A2", pack: "A trip to Budapest",
    title: "Lost in Budapest: what happened?",
    description: "Questions about the story.",
    instructions: "Last summer I went to Budapest. I got lost, found a quiet café by the Danube and ordered cake and coffee. When I stood up, my wallet was gone. The waiter was angry. My friends came and paid the bill.",
    items: [
      { q: "Why did the writer get lost?", options: ["The writer explored the streets alone.", "The writer took the wrong bus.", "The writer's phone died."], answer: 0 },
      { q: "Where was the café?", options: ["Next to the hotel", "Next to the Danube", "At the station"], answer: 1 },
      { q: "Why did the café feel special?", options: ["It was full of tourists.", "It was quiet and not full of tourists.", "It was very cheap."], answer: 1 },
      { q: "What was the problem?", options: ["The cake was bad.", "The writer's wallet was gone.", "The café was closed."], answer: 1 },
      { q: "How did it end?", options: ["The waiter paid.", "The writer's friends came to help.", "The writer ran away."], answer: 1 },
      { q: "\"My wallet was stolen.\" stolen = ", options: ["ztracený", "ukradený", "zapomenutý"], answer: 1 },
    ],
  },
  "budapest-passive-gap": {
    type: "gap", level: "B1", pack: "A trip to Budapest",
    title: "School trip invitation (passive)",
    description: "The school is inviting students to Budapest. Use the passive: will be + third form, or is/are + third form.",
    instructions: "Type the third form (past participle) of the verb in brackets.",
    items: [
      { text: "The journey will be ___ (organise) by our school.", answer: ["organised", "organized"] },
      { text: "A hotel in the city centre is ___ (book) for all participants.", answer: "booked" },
      { text: "Breakfast and dinner are ___ (include) in the price.", answer: "included" },
      { text: "A sightseeing tour will be ___ (prepare) by a professional guide.", answer: "prepared" },
      { text: "A boat trip on the Danube will also be ___ (offer).", answer: "offered" },
      { text: "The trip will be ___ (hold) from Friday to Sunday.", answer: "held" },
      { text: "More information will be ___ (give) in the school office.", answer: "given" },
      { text: "You are kindly ___ (ask) to register before 10th September.", answer: "asked" },
    ],
  },
  "trip-planning-sort": {
    type: "sort", level: "A2", pack: "A trip to Budapest",
    title: "Planning phrases",
    description: "What does each phrase do?",
    instructions: "Sort the phrases: asking, suggesting, agreeing or disagreeing?",
    categories: [
      { name: "Asking for opinions", items: ["What do you think?", "Which do you prefer?"] },
      { name: "Suggesting", items: ["How about going by train?", "Why don't we stay in a hostel?", "We could eat at a market."] },
      { name: "Agreeing", items: ["That's a good idea.", "OK, let's do that.", "Exactly!"] },
      { name: "Disagreeing", items: ["I don't think so.", "That's too expensive.", "What about a bus instead?"] },
    ],
  },
  "budapest-plan-wheel": {
    type: "wheel", level: "A2", pack: "A trip to Budapest",
    title: "Plan the trip: cheap or comfortable?",
    description: "Student A wants cheap and simple, Student B wants comfortable and expensive. Spin and agree.",
    instructions: "Student A wants cheap and simple (hostel, bus, picnic). Student B wants comfortable (hotel, plane, restaurants). Spin, discuss and agree.",
    items: ["🏨 Where will you stay?", "🚆 How will you get there?", "📅 What will you do?", "🍽 Where will you eat?", "💰 How much will you spend?", "⏰ How long will you stay?", "👩‍👩‍👦 Who books what?"],
  },

  /* ===== PROM AND GRADUATION (A2-B1) ===== */
  "prom-gap": {
    type: "gap", level: "A2", pack: "Prom and graduation",
    title: "Prom night: fill the gap",
    description: "Words for a prom or a graduation ball.",
    instructions: "Use: after-party · wear · corsage · suit · dance floor · gown · took · celebrated · formal clothes · get dressed",
    items: [
      { text: "Before prom, I went shopping for a beautiful ___.", answer: ["gown", "dress"] },
      { text: "He looked very elegant in his black ___ and tie.", answer: "suit" },
      { text: "At the graduation party, everyone was wearing ___.", answer: "formal clothes" },
      { text: "She forgot to ___ early, so she arrived at prom late.", answer: "get dressed" },
      { text: "Many students ___ by dancing all night.", answer: "celebrated" },
      { text: "She pinned a beautiful ___ on her dress.", answer: "corsage", hint: "a small flower decoration" },
      { text: "After the ceremony, we went to an ___ at a friend's house.", answer: "after-party" },
      { text: "Let's go to the ___ and dance!", answer: "dance floor" },
      { text: "We ___ a lot of pictures before leaving the house.", answer: "took" },
      { text: "What will you ___ to the graduation ball?", answer: "wear" },
    ],
  },
  "prom-wear-quiz": {
    type: "quiz", level: "A2", pack: "Prom and graduation",
    title: "get dressed, wear or put on?",
    description: "Czech oblékat se can be three different things in English.",
    instructions: "get dressed = obléknout se · wear = mít na sobě · put on = obléct si (něco)",
    items: [
      { q: "At the prom, he ___ a black suit and a red bow tie.", options: ["wore", "got dressed", "put"], answer: 0, explain: "wear = have clothes on your body." },
      { q: "She ___ quickly because she was late.", options: ["wore", "got dressed", "dressed on"], answer: 1, explain: "get dressed = put all your clothes on." },
      { q: "It's cold. ___ your jacket!", options: ["Dress", "Put on", "Get dressed"], answer: 1, explain: "put on = the action of putting one thing on." },
      { q: "What are you going to ___ to the ball?", options: ["wear", "get dressed", "dress"], answer: 0 },
      { q: "Most guys ___ a suit and tie to prom.", options: ["get dressed", "wear", "put"], answer: 1 },
    ],
  },
  "prom-wheel": {
    type: "wheel", level: "A2", pack: "Prom and graduation",
    title: "Talk about prom",
    description: "Spin and answer.",
    instructions: "Spin and answer. Add one detail or example.",
    items: [
      "Have you ever been to a prom or graduation party?", "What do people wear to these events?", "How do Czech students celebrate finishing school?",
      "You're invited to a graduation ball. How do you prepare?", "Plan your ideal party: place, food, music", "Would you like a big graduation party? Why?",
    ],
  },

  /* ===== SPEAKING FOR TEENS (B1) ===== */
  "teen-debate-wheel": {
    type: "wheel", level: "B1", pack: "Speaking for teens (B1)",
    title: "School debate",
    description: "Spin a motion. 1 minute for, 1 minute against, then your opinion.",
    instructions: "Spin a motion. 1 minute for, 1 minute against, 30 seconds to sum up. Use: To begin with… / On the other hand… / In conclusion…",
    items: [
      "Homework should be limited to 30 minutes a day.", "PE should be optional after age 15.", "School should start at 9 a.m.",
      "Phones should be allowed at break time only.", "Energy drinks should be banned at school.", "Students should wear school uniforms.",
      "Teens should have weekend part-time jobs.", "Online lessons are better than lessons at school.",
    ],
  },
  "story-ladder-order": {
    type: "order", level: "B1", pack: "Speaking for teens (B1)",
    title: "Story ladder: tell a small challenge",
    description: "Six steps for a good short story. Build each step's sentence, then tell your own story.",
    instructions: "Build the sentences in story order. Then tell your own small challenge in six steps.",
    items: [
      { text: "Last Monday, I was at school.", alt: ["I was at school last Monday."], hint: "1 Setting: when and where" },
      { text: "I wanted to finish my project.", hint: "2 Goal: what you wanted" },
      { text: "But the printer stopped working.", hint: "3 Problem: what went wrong" },
      { text: "I tried to print it at the library.", hint: "4 Attempt: what you tried" },
      { text: "In the end, I handed it in on time.", alt: ["I handed it in on time in the end."], hint: "5 Result: what happened" },
      { text: "Next time, I will print it the day before.", alt: ["I will print it the day before next time."], hint: "6 Reflection: what you learned" },
    ],
  },
  "teen-talks-wheel": {
    type: "wheel", level: "B1", pack: "Speaking for teens (B1)",
    title: "Two-minute talk",
    description: "Spin a topic and talk for two minutes.",
    instructions: "Talk for two minutes: First… For example… Also… On the other hand… So in the end, I think…",
    items: [
      "My best way to relax after school", "A subject I'm improving at, and how", "Social media habits that help or hurt me",
      "Part-time jobs for teens: pros and cons", "A trip I'd love our class to take", "One school rule I would change",
    ],
  },
});
