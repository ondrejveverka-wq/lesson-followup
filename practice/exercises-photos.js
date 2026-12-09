/* Photo exercises (Dec 2026). Real photos from Unsplash (Unsplash License), in img/u/. */
Object.assign(window.EXERCISES, {

  "photo-cafe-menu": {
    type: "quiz", level: "A1", pack: "Food and drink", area: "vocab", photo: "coffee",
    title: "At the café: what is it? (photos)",
    description: "Look at the photo and choose the right word from the menu.",
    items: [
      { img: "u/i_espresso.webp", q: "What is it?", options: ["an espresso", "a latte", "a tea"], answer: 0, explain: "An espresso is a small, strong coffee." },
      { img: "u/i_cappuccino.webp", q: "What is it?", options: ["a cappuccino", "a hot chocolate", "an orange juice"], answer: 0, explain: "A cappuccino has milk foam on top." },
      { img: "u/i_latte.webp", q: "What is it?", options: ["a latte", "an espresso", "a muffin"], answer: 0, explain: "A latte is a coffee with a lot of milk, often in a tall glass." },
      { img: "u/i_tea.webp", q: "What is it?", options: ["a cup of tea", "a glass of juice", "a sandwich"], answer: 0 },
      { img: "u/i_hotchoc.webp", q: "What is it?", options: ["a hot chocolate", "a cappuccino", "a cheesecake"], answer: 0, explain: "This one has marshmallows on top." },
      { img: "u/i_croissant.webp", q: "What is it?", options: ["a croissant", "a muffin", "a sandwich"], answer: 0 },
      { img: "u/i_cheesecake.webp", q: "What is it?", options: ["a piece of cheesecake", "a croissant", "a cup of tea"], answer: 0, explain: "We say a piece (or a slice) of cake." },
      { img: "u/i_muffin.webp", q: "What is it?", options: ["a muffin", "a croissant", "an espresso"], answer: 0 },
      { img: "u/i_sandwich.webp", q: "What is it?", options: ["a sandwich", "a cheesecake", "a latte"], answer: 0 },
      { img: "u/i_oj.webp", q: "What is it?", options: ["a glass of orange juice", "a cup of tea", "a hot chocolate"], answer: 0, explain: "A glass for cold drinks, a cup for hot drinks." },
    ],
  },

  "photo-airport": {
    type: "match", level: "A2", pack: "Travel situations", area: "vocab", photo: "airport",
    title: "At the airport (photos)",
    description: "Match each photo with the right airport word.",
    pairs: [
      ["img:u/i_checkin.webp", "check-in desk"],
      ["img:u/i_passport.webp", "passport"],
      ["img:u/i_boarding.webp", "boarding pass"],
      ["img:u/i_security.webp", "security check"],
      ["img:u/i_gate.webp", "gate"],
      ["img:u/i_departures.webp", "departures board"],
      ["img:u/i_reclaim.webp", "baggage reclaim"],
      ["img:u/i_suitcase.webp", "suitcase"],
    ],
  },

  "photo-clothes": {
    type: "flip", level: "A1", pack: "Clothes", area: "vocab", photo: "winterclothes",
    title: "Clothes in photos",
    description: "Look at the photo, say the word, then flip the card.",
    cards: [
      ["img:u/i_scarf.webp", "a scarf", "šála"],
      ["img:u/i_gloves.webp", "gloves", "rukavice"],
      ["img:u/i_hat.webp", "a woolly hat", "čepice"],
      ["img:u/i_boots.webp", "boots", "boty (vysoké)"],
      ["img:u/i_jacket.webp", "a winter jacket", "zimní bunda"],
      ["img:u/i_jumper.webp", "jumpers", "svetry"],
      ["img:u/i_dress.webp", "a dress", "šaty"],
      ["img:u/i_trainers.webp", "trainers", "tenisky"],
    ],
  },

  "photo-cooking": {
    type: "match", level: "A2", pack: "Cooking: verbs and recipes", area: "vocab", photo: "cooking",
    title: "Cooking verbs in photos",
    description: "What is the cook doing? Match the photo and the verb.",
    pairs: [
      ["img:u/i_boil.webp", "boil"],
      ["img:u/i_fry.webp", "fry"],
      ["img:u/i_chop.webp", "chop"],
      ["img:u/i_bake.webp", "bake"],
      ["img:u/i_grill.webp", "grill"],
      ["img:u/i_stir.webp", "stir"],
      ["img:u/i_peel.webp", "peel"],
      ["img:u/i_pour.webp", "pour"],
    ],
  },

  "photo-town": {
    type: "quiz", level: "A2", pack: "In town: places and directions", area: "vocab", photo: "citystreet",
    title: "Places in town (photos)",
    description: "Where can you do it? Look at the photo and choose.",
    items: [
      { img: "u/i_pharmacy.webp", q: "You need medicine for a cold. Where do you go?", options: ["to the pharmacy", "to the library", "to the bakery"], answer: 0, explain: "British English also says the chemist's." },
      { img: "u/i_bakery.webp", q: "You want fresh bread and rolls. Where do you go?", options: ["to the bakery", "to the post office", "to the hospital"], answer: 0 },
      { img: "u/i_postoffice.webp", q: "You want to send a parcel. Where do you go?", options: ["to the post office", "to the pharmacy", "to the bus stop"], answer: 0 },
      { img: "u/i_bankb.webp", q: "You need some cash. What do you use?", options: ["a cash machine", "a check-in desk", "a bus stop"], answer: 0, explain: "Also an ATM (American English)." },
      { img: "u/i_library.webp", q: "You want to borrow a book. Where do you go?", options: ["to the library", "to the supermarket", "to the bakery"], answer: 0, explain: "Careful: a library = knihovna, a bookshop = knihkupectví." },
      { img: "u/i_supermarket.webp", q: "You need milk, pasta and shampoo. Where do you go?", options: ["to the supermarket", "to the post office", "to the library"], answer: 0 },
      { img: "u/i_hospital.webp", q: "Someone breaks a leg. Where do they go?", options: ["to hospital", "to the bakery", "to the bus stop"], answer: 0, explain: "British English: go to hospital (no the)." },
      { img: "u/i_busstop.webp", q: "You want to take the bus. Where do you wait?", options: ["at the bus stop", "at the pharmacy", "in the library"], answer: 0 },
    ],
  },

  "photo-describe-speak": {
    type: "speak", level: "A2", pack: "Speaking prompts", area: "other", photo: "speaking",
    title: "Describe the photo (speaking)",
    description: "Look at the photo and talk about it for one minute.",
    prompts: [
      { img: "u/cafe.webp", q: "Where is this? What is the man doing? Would you like to work here?", a: "This is a café. A barista is pouring a coffee. I think it's a nice job, but it's hard work in the morning rush.", help: "In the photo I can see… · He is …ing · I'd like / I wouldn't like…" },
      { img: "u/airport.webp", q: "Where is this? When did you last fly? Where did you go?", a: "This is an airport. I last flew in summer. I went to Spain with my family.", help: "I last flew… · I went to… · The flight was…" },
      { img: "u/family.webp", q: "What are these people doing? What do you do with your family at the weekend?", a: "They are having a picnic in the park. At the weekend we usually go for a walk or have lunch together.", help: "They are …ing · We usually… · Sometimes we…" },
      { img: "u/weather.webp", q: "What's the weather like? What do you do on a rainy day?", a: "It's raining and the person has a red umbrella. On a rainy day I stay at home, read a book or watch a film.", help: "It's raining / cold / grey · On a rainy day I…" },
      { img: "u/groceries.webp", q: "Where is this? Where do you buy fruit and vegetables?", a: "It's a market stall with fresh vegetables. I usually buy vegetables at the supermarket, but in summer I go to the farmers' market.", help: "There are a lot of… · I usually buy… · I prefer…" },
      { img: "u/meeting.webp", q: "What's happening here? Do you like meetings? Why or why not?", a: "A man is talking to his colleagues in a meeting. I don't mind short meetings, but long meetings are boring.", help: "He is presenting… · I like / don't like… because…" },
    ],
  },
});
