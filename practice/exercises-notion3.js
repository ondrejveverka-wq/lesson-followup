/* Third batch from Ondřej's lesson notes (Notion "Lecture Topic Original"):
   giving feedback, past continuous at the zoo, modal verbs, conjunctions, describing a home. */
Object.assign(window.EXERCISES, {

  /* ===== GIVING FEEDBACK (A2-B2) ===== */
  "feedback-gap": {
    type: "gap", level: "B1", pack: "Giving feedback",
    title: "Petra gives Tomáš feedback",
    description: "A team leader talks about a presentation. Fill in the feedback phrase.",
    instructions: "Use: That said · I'd suggest · Your strength is · What if you · I noticed that · Next time, consider · However · I appreciate how you · You could try · One thing that worked well was",
    items: [
      { text: "___ you used a lot of real data to support your points.", answer: "I noticed that" },
      { text: "___ your opening story. It grabbed everyone's attention.", answer: "One thing that worked well was" },
      { text: "___ explaining complicated numbers in a simple way.", answer: "Your strength is" },
      { text: "And ___ stayed so calm when people interrupted with questions.", answer: "I appreciate how you" },
      { text: "___, a few of your slides had too much text.", answer: "However" },
      { text: "___, the structure was really strong, so it's an easy thing to fix.", answer: "That said" },
      { text: "For the text, ___ using bullet points instead of full sentences.", answer: "you could try" },
      { text: "___ added one or two images to the busiest slides?", answer: "What if you" },
      { text: "___ rehearsing the timing once more before the real thing.", answer: "I'd suggest" },
      { text: "And ___ sending the slides out a day early.", answer: "next time, consider" },
    ],
  },
  "feedback-soften-quiz": {
    type: "quiz", level: "B1", pack: "Giving feedback",
    title: "Too direct? Make it softer",
    description: "Czech speakers often go straight to the problem. Choose the friendlier version.",
    items: [
      { q: "You must change this.", options: ["Change this now.", "I'd suggest changing this.", "This must be changed by you."], answer: 1 },
      { q: "Do it like this instead.", options: ["You could try doing it like this.", "Do it like this, OK?", "You have to do it like this."], answer: 0 },
      { q: "This is wrong.", options: ["This is very wrong.", "Wrong again.", "What if you tried a different approach?"], answer: 2 },
      { q: "Your work has problems.", options: ["I noticed that a few things didn't go as planned.", "Your work is bad.", "There are problems, fix them."], answer: 0 },
      { q: "This part is bad.", options: ["This part is terrible.", "However, this part could be stronger.", "I don't like this part."], answer: 1 },
      { q: "You're late again. Fix it.", options: ["You're always late.", "Late again? Unacceptable.", "Next time, consider messaging me if you're going to be late."], answer: 2 },
    ],
  },
  "feedback-wheel": {
    type: "wheel", level: "B1", pack: "Giving feedback",
    title: "Talk about feedback",
    description: "Spin and answer. Then ask a follow-up question.",
    instructions: "Spin and answer. Then ask a follow-up question.",
    items: [
      "A time someone gave you good feedback",
      "Is it easy for you to give feedback?",
      "Feedback or criticism: what's the difference?",
      "Friend, stranger or boss: who is easiest?",
      "How do you react to negative feedback?",
      "Are Czechs direct or indirect?",
      "Give feedback on today's lesson",
      "Give feedback to a roommate about chores",
    ],
  },

  /* ===== PAST CONTINUOUS AT THE ZOO (B1) ===== */
  "zoo-actions-match": {
    type: "match", level: "B1", pack: "Past simple and past continuous",
    title: "Yesterday at the zoo",
    description: "Strange things were happening! Match the animal with what it was doing.",
    pairs: [
      ["The monkey was…", "stealing someone's sandwich"], ["The elephant was…", "painting with its trunk"],
      ["The penguin was…", "dancing in front of the visitors"], ["The parrot was…", "copying people's words"],
      ["The tiger was…", "chasing a red ball"], ["The giraffe was…", "eating leaves from a tall branch"],
      ["The bear was…", "sleeping under a tree"], ["The dolphin was…", "splashing in the water"],
    ],
  },
  "zoo-mistakes-gap": {
    type: "gap", level: "B1", pack: "Past simple and past continuous",
    title: "At the zoo: past simple or past continuous?",
    description: "Write the correct form of the verb in brackets.",
    instructions: "Type the verb in the past simple or past continuous.",
    items: [
      { text: "The lion slept near the rocks when the visitors first ___ (see) it.", answer: "saw" },
      { text: "The monkeys ___ (play) with a plastic bottle while the zookeeper was cleaning their cage.", answer: "were playing" },
      { text: "The elephant was drinking water when a child ___ (shout) its name.", answer: "shouted" },
      { text: "The tiger ___ (run) around the cage when it suddenly saw the red ball.", answer: "was running" },
      { text: "The parrot was copying people's words while we ___ (walk) past its cage.", answer: "were walking" },
      { text: "What was the giraffe ___ (eat) when you took the photo?", answer: "eating" },
      { text: "Two dolphins were swimming in the pool when the show ___ (begin).", answer: "began" },
      { text: "While the bear ___ (sleep) under a tree, two boys pointed at it.", answer: "was sleeping" },
      { text: "The penguins were standing quietly when one of them ___ (jump) into the water.", answer: "jumped" },
      { text: "I was watching the zebras when one of them ___ (look) straight at me.", answer: "looked" },
      { text: "The owl was sitting on a branch when we ___ (enter) the forest area.", answer: "entered" },
    ],
  },
  "zoo-when-wheel": {
    type: "wheel", level: "B1", pack: "Past simple and past continuous",
    title: "…when suddenly!",
    description: "Spin and finish the sentence with when + past simple.",
    instructions: "Spin and finish the sentence with when + past simple.",
    items: [
      "The tiger was chasing a red ball when…",
      "The parrot was copying people's words when…",
      "The elephant was painting with its trunk when…",
      "The giraffe was eating leaves when…",
      "The bear was sleeping under a tree when…",
      "The penguin was dancing when…",
      "The monkey was stealing a sandwich when…",
      "The dolphin was splashing in the water when…",
    ],
  },

  /* ===== MODAL VERBS (B1) ===== */
  "modals-quiz": {
    type: "quiz", level: "B1", pack: "Modal verbs: can, might, should, would",
    title: "can, might, should, would?",
    description: "Možnost, schopnost, rada, podmínka. Choose the best modal.",
    items: [
      { q: "She ___ be at home, but I'm not sure.", options: ["must", "might", "can"], answer: 1, explain: "Not sure → might (možná)." },
      { q: "You ___ see a doctor. That cough sounds bad.", options: ["should", "would", "can"], answer: 0, explain: "Advice → should." },
      { q: "I ___ play the piano when I was five.", options: ["could", "should", "might"], answer: 0, explain: "Ability in the past → could." },
      { q: "He said he ___ call me, but he never did.", options: ["should", "would", "can"], answer: 1, explain: "will in reported speech → would." },
      { q: "We ___ go to Spain next year if we save enough money.", options: ["might", "would have", "must"], answer: 0 },
      { q: "___ I open the window? It's a bit hot in here.", options: ["May", "Would", "Should"], answer: 0, explain: "Asking for permission → May I…? / Can I…?" },
      { q: "If I were you, I ___ not do that.", options: ["may", "would", "can"], answer: 1 },
      { q: "You ___ be more careful with your phone.", options: ["should", "may", "can"], answer: 0 },
      { q: "They ___ not have heard the announcement. It was very quiet.", options: ["might", "can", "should"], answer: 0 },
      { q: "We ___ watch a movie tonight if everyone finishes early.", options: ["would", "might", "must"], answer: 1 },
    ],
  },
  "modals-gap": {
    type: "gap", level: "B1", pack: "Modal verbs: can, might, should, would",
    title: "Modal verbs: fill the gap",
    description: "can, could, may, might, should or would?",
    instructions: "Type one modal verb. Sometimes more than one is correct.",
    items: [
      { text: "I ___ help you with your homework if you like.", answer: ["can", "could"] },
      { text: "He ___ be working late again. He often does.", answer: ["might", "may", "could"] },
      { text: "You ___ take an umbrella. It looks like rain.", answer: ["should", "must"] },
      { text: "I ___ run 5 km without stopping. Not bad, right?", answer: ["can", "could"] },
      { text: "You ___ check your answers before you submit the test.", answer: ["should", "must"] },
      { text: "If I had more money, I ___ buy a better laptop.", answer: ["would", "could"] },
      { text: "___ you like to join us for dinner?", answer: "Would" },
      { text: "You ___ not talk during the exam. It's against the rules.", answer: ["may", "should", "must"] },
    ],
  },
  "modals-meaning-sort": {
    type: "sort", level: "A2", pack: "Modal verbs: can, might, should, would",
    title: "What does the modal mean?",
    description: "Ability, possibility, advice or condition?",
    categories: [
      { name: "Ability (schopnost)", items: ["I can swim.", "She could read at four."] },
      { name: "Possibility (možnost)", items: ["It might rain tomorrow.", "He may come later."] },
      { name: "Advice (rada)", items: ["You should study more.", "You should talk to him."] },
      { name: "Condition (podmínka)", items: ["I would help if I had time.", "I would buy it, but it's expensive."] },
    ],
  },

  /* ===== CONJUNCTIONS (A2-B1) ===== */
  "conjunctions-quiz": {
    type: "quiz", level: "A2", pack: "Conjunctions: and, but, so, because",
    title: "and, but, or, so, because?",
    description: "Choose the word that connects the sentence.",
    items: [
      { q: "I like my job, ___ sometimes it's stressful.", options: ["but", "so", "or"], answer: 0, explain: "but = contrast." },
      { q: "I like my job ___ my colleagues are friendly.", options: ["so", "because", "or"], answer: 1, explain: "because = reason." },
      { q: "I like my job, ___ I want to stay there longer.", options: ["so", "but", "because"], answer: 0, explain: "so = result." },
      { q: "Do you want tea ___ coffee?", options: ["and", "or", "so"], answer: 1, explain: "or = choice." },
      { q: "I'll lend you my phone ___ you promise to be careful.", options: ["if", "but", "or"], answer: 0 },
      { q: "I eat fruit ___ vegetables every day.", options: ["and", "or", "because"], answer: 0, explain: "and = add information." },
      { q: "This is the place ___ we met.", options: ["when", "where", "so"], answer: 1, explain: "where = place." },
      { q: "I remember the day ___ we moved to Prague.", options: ["where", "when", "but"], answer: 1, explain: "when = time." },
      { q: "I'm tired today ___ I didn't sleep well.", options: ["so", "because", "or"], answer: 1 },
      { q: "I didn't sleep well, ___ I'm tired today.", options: ["so", "because", "where"], answer: 0 },
    ],
  },
  "conjunctions-wheel": {
    type: "wheel", level: "A2", pack: "Conjunctions: and, but, so, because",
    title: "Finish the sentence",
    description: "Spin, say the sentence, add and, but, so, because, when or where, and one more detail.",
    instructions: "Spin, say the sentence, add and, but, so, because, when or where, and one more detail.",
    items: [
      "I like my job…", "I don't like vegetables…", "I want to travel…", "I'm learning English…",
      "I usually go to bed early…", "I want to save money…", "I can't decide…", "I'm going to start exercising…",
      "I need a holiday…", "I'll call you…", "I won't go out…", "I love Czech food…",
    ],
  },

  /* ===== DESCRIBING A HOME (B2) ===== */
  "home-adjectives-match": {
    type: "match", level: "B2", pack: "Describing a home",
    title: "Describing a flat",
    description: "Match the adjective with its meaning.",
    pairs: [
      ["spacious", "lots of space, not crowded"], ["well-maintained", "kept in good condition"],
      ["fully equipped", "has everything you need"], ["renovated", "recently updated"],
      ["snug", "small but cosy"], ["run-down", "in poor condition from neglect"],
      ["cramped", "uncomfortably small"], ["damp", "wet, often with mould"],
      ["shabby", "worn out and old-looking"], ["unfurnished", "no furniture included"],
    ],
  },
  "home-adjectives-sort": {
    type: "sort", level: "B2", pack: "Describing a home",
    title: "Would you rent it?",
    description: "Is the word good news or bad news for a flat?",
    categories: [
      { name: "Good news", items: ["spacious", "well-maintained", "fully equipped", "renovated", "snug"] },
      { name: "Bad news", items: ["run-down", "cramped", "damp", "shabby"] },
    ],
  },
});
