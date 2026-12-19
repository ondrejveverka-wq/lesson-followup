/* Topic vocabulary: food and restaurants, housing, shopping, family and relationships (19 Dec 2026).
   Each topic has a multiple choice and a gap fill. `pack` holds the topic name. */
Object.assign(window.EXERCISES = window.EXERCISES || {}, {

  "food-quiz": {
    type: "quiz", level: "A2", pack: "Food and restaurants", area: "vocab", tags: ["vocabulary", "food", "restaurant"],
    title: "Food and restaurants: multiple choice",
    description: "Choose the best word for eating out and cooking.",
    items: [
      { q: "Can I see the ___, please? I want to choose my food.", options: ["menu", "bill", "recipe"], answer: 0 },
      { q: "We have finished. Can we have the ___, please?", options: ["bill", "menu", "tip"], answer: 0 },
      { q: "I am a vegetarian, so I do not eat ___.", options: ["meat", "bread", "rice"], answer: 0 },
      { q: "Mix the eggs and the flour in a big ___.", options: ["bowl", "fork", "knife"], answer: 0 },
      { q: "You eat soup with a ___.", options: ["spoon", "fork", "plate"], answer: 0 },
      { q: "I'd like a table ___ two, please.", options: ["for", "to", "at"], answer: 0 },
      { q: "The soup is ___ hot. Wait a minute.", options: ["too", "enough", "very much"], answer: 0 },
      { q: "In many countries, it is polite to leave a ___ for the waiter.", options: ["tip", "bill", "starter"], answer: 0, explain: "a tip = extra money for good service" },
    ],
  },
  "food-gap": {
    type: "gap", level: "A2", pack: "Food and restaurants", area: "vocab", tags: ["vocabulary", "food", "restaurant"],
    title: "Food and restaurants: fill the gap",
    description: "Write one word.",
    items: [
      { text: "Are you ready to ___? (the waiter asks about your food)", answer: "order" },
      { text: "I'd ___ the fish, please.", answer: ["like", "have", "take"] },
      { text: "Can we have the ___, please? (we want to pay)", answer: "bill" },
      { text: "For ___ , I have a salad. For the main course, I have chicken. (the first dish)", answer: ["starter", "a starter"] },
      { text: "Is this dish ___ or spicy? (not hot with pepper)", answer: "mild" },
      { text: "I am ___ to nuts. I cannot eat them.", answer: "allergic" },
    ],
  },

  "housing-quiz": {
    type: "quiz", level: "A2", pack: "Housing", area: "vocab", tags: ["vocabulary", "housing", "renting"],
    title: "Housing: multiple choice",
    description: "Choose the best word about homes and renting.",
    items: [
      { q: "I do not own my flat. I pay ___ every month.", options: ["rent", "tax", "a deposit"], answer: 0 },
      { q: "A place outside a window where you can sit is a ___.", options: ["balcony", "basement", "ceiling"], answer: 0 },
      { q: "The ___ is the person who owns the flat.", options: ["landlord", "neighbour", "tenant"], answer: 0 },
      { q: "The ___ is the person who rents the flat.", options: ["tenant", "landlord", "owner"], answer: 0 },
      { q: "The flat is ___ — there is a sofa, a bed and a table.", options: ["furnished", "empty", "unfurnished"], answer: 0 },
      { q: "We cook in the ___.", options: ["kitchen", "bathroom", "hall"], answer: 0 },
      { q: "My flat is on the ___ floor. There is only one floor above me.", options: ["second", "two", "twice"], answer: 0 },
      { q: "Are the ___ included? I mean electricity, water and gas.", options: ["bills", "stairs", "rooms"], answer: 0 },
    ],
  },
  "housing-gap": {
    type: "gap", level: "B1", pack: "Housing", area: "vocab", tags: ["vocabulary", "housing", "renting"],
    title: "Housing: fill the gap",
    description: "Write one word.",
    items: [
      { text: "The flat is ___ rent. (it can be rented)", answer: "for" },
      { text: "I pay one month's ___ when I sign the contract, and I get it back when I leave. (money for safety)", answer: "deposit" },
      { text: "We moved ___ last week. (we started living there)", answer: "in" },
      { text: "The rent is 15,000 crowns, ___ the bills. (the bills are also in the price)", answer: "including" },
      { text: "If the heating breaks, ask the ___ to fix it. (the owner)", answer: "landlord" },
      { text: "Our flat has a lovely ___ of the river. (what you see from the window)", answer: "view" },
    ],
  },

  "shopping-quiz": {
    type: "quiz", level: "A2", pack: "Shopping", area: "vocab", tags: ["vocabulary", "shopping", "clothes"],
    title: "Shopping: multiple choice",
    description: "Choose the best word for shopping.",
    items: [
      { q: "These shoes are ___ sale. They are 30% cheaper.", options: ["on", "in", "at"], answer: 0 },
      { q: "Can I ___ this jacket ___? (put it on to see if it fits)", options: ["try / on", "wear / out", "make / up"], answer: 0 },
      { q: "Keep the ___ . You need it if you want to return the shirt.", options: ["receipt", "recipe", "reception"], answer: 0 },
      { q: "Do you have this in a bigger ___?", options: ["size", "number", "measure"], answer: 0 },
      { q: "The shirt does not ___ me. It is too tight.", options: ["fit", "match", "suit"], answer: 0 },
      { q: "I'm just ___, thank you. (to the shop assistant)", options: ["looking", "watching", "seeing"], answer: 0 },
      { q: "Can I pay by ___? I do not have any cash.", options: ["card", "check", "paper"], answer: 0 },
      { q: "I want to return this and get a ___. (my money back)", options: ["refund", "receipt", "discount"], answer: 0 },
    ],
  },
  "shopping-gap": {
    type: "gap", level: "B1", pack: "Shopping", area: "vocab", tags: ["vocabulary", "shopping", "prices"],
    title: "Shopping: fill the gap",
    description: "Write one word.",
    items: [
      { text: "How much does this ___? (price)", answer: "cost" },
      { text: "It is too expensive. Is there a ___? (a lower price)", answer: "discount" },
      { text: "The shop is ___ on Sundays. (it does not open)", answer: "closed" },
      { text: "I bought it online, but it was the wrong colour, so I ___ it. (I sent it back)", answer: ["returned", "sent back"] },
      { text: "These trousers are a bit ___. I need a bigger size. (not loose)", answer: "tight" },
      { text: "It is a bargain: it is ___ half price. (50% cheaper than usual)", answer: ["at", "for", "half"] },
    ],
  },

  "family-quiz": {
    type: "quiz", level: "B1", pack: "Family and relationships", area: "vocab", tags: ["vocabulary", "family", "relationships"],
    title: "Family and relationships: multiple choice",
    description: "Choose the best word about family, friends and relationships.",
    items: [
      { q: "My mother's sister is my ___.", options: ["aunt", "cousin", "niece"], answer: 0 },
      { q: "My brother's daughter is my ___.", options: ["niece", "nephew", "cousin"], answer: 0 },
      { q: "She and her sister do not ___ . They argue all the time.", options: ["get on", "get up", "get in"], answer: 0 },
      { q: "I ___ my grandmother. She is very kind and funny. (I want to be like her)", options: ["look up to", "look after", "look for"], answer: 0 },
      { q: "She ___ her three little brothers while her parents are at work.", options: ["looks after", "looks up to", "looks like"], answer: 0 },
      { q: "My brother and I are very different, but we ___ well.", options: ["get on", "turn up", "set off"], answer: 0 },
      { q: "They ___ last year and now they are friends again. (they stopped having a quarrel)", options: ["made up", "broke down", "gave up"], answer: 0 },
      { q: "He has been my friend for twenty years. I can always ___ him.", options: ["rely on", "look at", "stand for"], answer: 0 },
    ],
  },
  "family-gap": {
    type: "gap", level: "B1", pack: "Family and relationships", area: "vocab", tags: ["vocabulary", "family", "relationships"],
    title: "Family and relationships: fill the gap",
    description: "Write one word.",
    items: [
      { text: "My husband's mother is my mother-in-___.", answer: "law" },
      { text: "We have known each other ___ we were children.", answer: "since" },
      { text: "She takes ___ her father. They both have red hair and a loud laugh.", answer: "after" },
      { text: "They got ___ last year after ten years of marriage. (they ended the marriage)", answer: "divorced" },
      { text: "I grew ___ in a small village, with two brothers.", answer: "up" },
      { text: "I am an only ___. I have no brothers or sisters.", answer: "child" },
    ],
  },
});
