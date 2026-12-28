/* More lesson packs + the missing basics (multiple choice and gap fill) for packs that had none.
   New practice items aimed at each pack's grammar and vocabulary. */
Object.assign(window.EXERCISES, {

  /* ===== THE ANIMAL CLOCK (A2: present simple, frequency adverbs, does + no -s) ===== */
  "animal-clock-quiz": {
    type: "quiz", level: "A2", pack: "The Animal Clock",
    title: "Frequency words",
    description: "How often? Choose the right word or the right place.",
    items: [
      { q: "Which word means 0% of the time?", options: ["never", "hardly ever", "sometimes"], answer: 0 },
      { q: "Which word means almost never?", options: ["usually", "hardly ever", "often"], answer: 1 },
      { q: "Choose the correct sentence.", options: ["She always is late.", "She is always late.", "She is late always."], answer: 1, explain: "After BE the frequency word goes after it: is always." },
      { q: "Choose the correct sentence.", options: ["He usually gets up at six.", "He gets usually up at six.", "He gets up usually at six."], answer: 0, explain: "Before other verbs it goes before the verb." },
      { q: "___ do owls hunt? — Every night.", options: ["How often", "How long", "How many"], answer: 0 },
      { q: "Does a dog ___ meat?", options: ["eat", "eats", "eating"], answer: 0, explain: "After does the verb has no -s." },
    ],
  },
  "animal-clock-gap": {
    type: "gap", level: "A2", pack: "The Animal Clock",
    title: "Animals: present simple",
    description: "Complete the sentences about animals.",
    items: [
      { text: "A bear ___ (sleep) for most of the winter.", answer: "sleeps" },
      { text: "Owls ___ (hunt) at night.", answer: "hunt" },
      { text: "Does a cow ___ eggs?", answer: "lay", hint: "hens do it" },
      { text: "My cat ___ (never / eat) fish.", answer: "never eats" },
      { text: "How often ___ you walk the dog?", answer: "do" },
      { text: "Birds ___ (not / have) teeth.", answer: ["don't have", "do not have"] },
    ],
  },

  /* ===== APPLE VS THE EU (B1–B2: reported speech, reporting verbs) ===== */
  "reported-quiz": {
    type: "quiz", level: "B2", pack: "Apple vs the EU",
    title: "Reported speech",
    description: "Choose the correct reported form.",
    items: [
      { q: "\"I'm tired,\" she said. → She said she ___ tired.", options: ["am", "was", "were"], answer: 1 },
      { q: "\"We will launch it next year,\" he said. → He said they ___ launch it the following year.", options: ["will", "would", "are going to"], answer: 1 },
      { q: "\"I have finished,\" she said. → She said she ___ finished.", options: ["having", "had", "have"], answer: 1 },
      { q: "\"Do you like it?\" he asked. → He asked me ___ I liked it.", options: ["that", "if", "what"], answer: 1 },
      { q: "\"I'll help you,\" he said. → He ___ to help me.", options: ["promised", "denied", "warned"], answer: 0 },
      { q: "\"Don't touch it!\" she said. → She ___ me not to touch it.", options: ["told", "said", "spoke"], answer: 0 },
    ],
  },
  "reported-gap": {
    type: "gap", level: "B2", pack: "Apple vs the EU",
    title: "Reported speech: backshift",
    description: "Write the verb in the reported sentence.",
    items: [
      { text: "\"I live in Brno,\" he said. → He said he ___ in Brno.", answer: "lived" },
      { text: "\"We are ready,\" they said. → They said they ___ ready.", answer: "were" },
      { text: "\"I can swim,\" she said. → She said she ___ swim.", answer: "could" },
      { text: "\"I will call you,\" he said. → He said he ___ call me.", answer: "would" },
      { text: "\"Where do you work?\" she asked. → She asked me where I ___.", answer: "worked" },
    ],
  },

  /* ===== CULTURE & CORRIDA (B1: customs, used to, present continuous) ===== */
  "culture-vocab-match": {
    type: "match", level: "B1", pack: "Culture & Corrida",
    title: "Customs and traditions: key words",
    description: "Match each word with its meaning.",
    pairs: [
      ["shocking", "very surprising in a bad way"],
      ["cruel", "causing pain on purpose"],
      ["a tradition", "a custom passed down for many years"],
      ["a ritual", "a fixed set of actions done at a ceremony"],
      ["to ban", "to forbid officially"],
      ["an outsider", "a person who is not part of a group"],
    ],
  },
  "culture-quiz": {
    type: "quiz", level: "B1", pack: "Culture & Corrida",
    title: "used to, be used to, -ing/-ed",
    description: "Choose the correct form.",
    items: [
      { q: "I'm not used to ___ so early.", options: ["get up", "getting up", "got up"], answer: 1, explain: "be used to + -ing = it's normal for me." },
      { q: "When I was a child, I ___ play outside every day.", options: ["used to", "am used to", "use to"], answer: 0 },
      { q: "Look! The people ___ in the street.", options: ["dance", "are dancing", "dances"], answer: 1 },
      { q: "Many visitors find the custom ___.", options: ["shocking", "shocked", "shock"], answer: 0 },
      { q: "She was ___ by the ritual.", options: ["shocking", "shocked", "shock"], answer: 1, explain: "-ed = how a person feels; -ing = what causes it." },
    ],
  },
  "culture-gap": {
    type: "gap", level: "B1", pack: "Culture & Corrida",
    title: "Customs: fill the gap",
    description: "Complete the sentences.",
    items: [
      { text: "I'm not used ___ spicy food.", answer: "to" },
      { text: "He ___ to live in a village, but now he lives in Prague.", answer: "used" },
      { text: "Tourists sometimes feel like ___ at local festivals.", answer: "outsiders", hint: "people who don't belong" },
      { text: "Right now the crowd ___ (cheer).", answer: "is cheering" },
      { text: "It is an old ___ that parents pass on to their children.", answer: ["tradition", "custom"] },
    ],
  },

  /* ===== MY DOG, YOUR DOG (A1–A2: negatives and questions) ===== */
  "dog-quiz": {
    type: "quiz", level: "A1", pack: "My Dog, Your Dog",
    title: "don't, doesn't, isn't, aren't",
    description: "Choose the correct word.",
    items: [
      { q: "My dog ___ like cats.", options: ["don't", "doesn't", "isn't"], answer: 1 },
      { q: "___ your dogs friendly?", options: ["Do", "Does", "Are"], answer: 2 },
      { q: "I ___ have a cat.", options: ["don't", "doesn't", "aren't"], answer: 0 },
      { q: "___ she walk the dog every day?", options: ["Do", "Does", "Is"], answer: 1 },
      { q: "The dog ___ hungry.", options: ["isn't", "doesn't", "don't"], answer: 0 },
      { q: "We ___ afraid of dogs.", options: ["don't", "aren't", "isn't"], answer: 1 },
    ],
  },
  "dog-gap": {
    type: "gap", level: "A1", pack: "My Dog, Your Dog",
    title: "Negatives and questions",
    description: "Write the missing words.",
    items: [
      { text: "My dog ___ (not / eat) fish.", answer: ["doesn't eat", "does not eat"] },
      { text: "___ you have a pet?", answer: "do" },
      { text: "Our cats ___ not at home.", answer: "are" },
      { text: "___ he like dogs?", answer: "does" },
      { text: "They ___ (not / walk) the dog in the rain.", answer: ["don't walk", "do not walk"] },
      { text: "The dog ___ not very big.", answer: "is" },
    ],
  },

  /* ===== DISPATCH DESK (logistics English) ===== */
  "dispatch-match": {
    type: "match", level: "B1", pack: "Dispatch Desk",
    title: "Logistics words",
    description: "Match the word with its meaning.",
    pairs: [
      ["a shipment", "goods sent from one place to another"],
      ["a pallet", "a flat platform for stacking goods"],
      ["a delay", "when something arrives later than planned"],
      ["an invoice", "a document asking for payment"],
      ["a route", "the way a vehicle travels"],
      ["to load", "to put goods into a vehicle"],
    ],
  },
  "dispatch-quiz": {
    type: "quiz", level: "B1", pack: "Dispatch Desk",
    title: "Dispatch language",
    description: "Choose the correct word or phrase.",
    items: [
      { q: "The truck is stuck in traffic. It will arrive ___.", options: ["late", "lately", "lateness"], answer: 0 },
      { q: "We need to ___ the goods before 5 p.m.", options: ["dispatch", "dispatched", "dispatching"], answer: 0 },
      { q: "The shipment is ___ to arrive on Monday.", options: ["expected", "expecting", "expect"], answer: 0 },
      { q: "Which is the politest way to ask for an update?", options: ["Could you update me on the delivery, please?", "Tell me the delivery now.", "Where delivery?"], answer: 0 },
      { q: "The driver ___ at the warehouse at 8:00 yesterday.", options: ["arrived", "arrive", "arriving"], answer: 0 },
    ],
  },
  "dispatch-gap": {
    type: "gap", level: "B1", pack: "Dispatch Desk",
    title: "Dispatch: fill the gap",
    description: "Complete the phone-call and email phrases.",
    items: [
      { text: "The truck is delayed. It ___ (arrive) tomorrow.", answer: "will arrive" },
      { text: "Please send me the ___ for this delivery.", answer: "invoice", hint: "document asking for payment" },
      { text: "We ___ (load) the pallets right now.", answer: "are loading" },
      { text: "Could you confirm the ___ time, please? (when it arrives)", answer: ["delivery", "arrival"] },
      { text: "I'm calling ___ the shipment from Brno.", answer: ["about", "regarding"] },
    ],
  },

  /* ===== ENGLISH GAMES (A2–B2) ===== */
  "games-famous-order": {
    type: "order", level: "A2", pack: "English Games",
    title: "Famous Person: yes/no questions",
    description: "Build the questions you ask in the game.",
    items: [
      { text: "Is she alive?", hint: "Žije?" },
      { text: "Is he a singer?", hint: "Je to zpěvák?" },
      { text: "Does she live in Europe?", hint: "Žije v Evropě?" },
      { text: "Did he win a prize?", hint: "Vyhrál nějakou cenu?" },
      { text: "Is she famous for sport?", hint: "Je známá sportem?" },
    ],
  },
  "games-quiz": {
    type: "quiz", level: "A2", pack: "English Games",
    title: "Game questions: which is correct?",
    description: "Choose the correct question or sentence.",
    items: [
      { q: "Famous Person: which question is correct?", options: ["Is he a footballer?", "He is a footballer?", "Does he a footballer?"], answer: 0 },
      { q: "Famous Person: which question is correct?", options: ["Is she live in Asia?", "Does she live in Asia?", "She lives in Asia?"], answer: 1 },
      { q: "Did he ___ a Nobel Prize?", options: ["win", "won", "wins"], answer: 0 },
      { q: "Two Truths and a Lie: \"I ___ a cat when I was a child.\"", options: ["had", "have", "has"], answer: 0 },
      { q: "Hangman: you want to guess a letter. You say:", options: ["Is there an A?", "There is A?", "Does A?"], answer: 0 },
    ],
  },
  "games-gap": {
    type: "gap", level: "A2", pack: "English Games",
    title: "Games: fill the gap",
    description: "Complete the game language.",
    items: [
      { text: "Is she ___ singer?", answer: "a" },
      { text: "___ he live in Prague?", answer: "does" },
      { text: "I have ___ been to Japan. (it's a lie!)", answer: "never" },
      { text: "Whose turn ___ it?", answer: "is" },
      { text: "Name five animals that start ___ the letter B.", answer: "with" },
    ],
  },
  "games-categories-wheel": {
    type: "wheel", level: "A2", pack: "English Games",
    title: "Categories wheel",
    description: "Spin a category. Name as many words as you can in 30 seconds.",
    items: ["Animals", "Food", "Jobs", "Countries", "Things in a kitchen", "Sports", "Clothes", "Things you take on holiday"],
  },

  /* ===== KIN-BALL: RULES OF THE GAME (A2–B2: have to / must not / not allowed to) ===== */
  "kinball-quiz": {
    type: "quiz", level: "B1", pack: "Kin-Ball: Rules of the Game",
    title: "have to, must not, don't have to",
    description: "Rules and obligations.",
    items: [
      { q: "You ___ touch the ball with your head. It's against the rules.", options: ["must not", "don't have to", "have to"], answer: 0 },
      { q: "You ___ wear a special uniform. It's optional.", options: ["don't have to", "must not", "have to"], answer: 0 },
      { q: "In a library you ___ talk loudly.", options: ["are not allowed to", "have to", "don't have to"], answer: 0 },
      { q: "At the airport you ___ show your passport.", options: ["have to", "don't have to", "are allowed to"], answer: 0 },
      { q: "If you ___ the ball, the other team gets a point.", options: ["drop", "will drop", "dropped"], answer: 0, explain: "Zero conditional: if + present, present." },
      { q: "If you heat ice, it ___.", options: ["melts", "will melt", "melted"], answer: 0 },
    ],
  },
  "kinball-gap": {
    type: "gap", level: "B1", pack: "Kin-Ball: Rules of the Game",
    title: "Explaining the rules",
    description: "Complete the rule.",
    items: [
      { text: "You are not ___ to touch the ball with your hands.", answer: "allowed" },
      { text: "You ___ to wear a helmet. It's the rule.", answer: "have" },
      { text: "You ___ bring a ball. We already have one.", answer: ["don't have to", "do not have to", "needn't"] },
      { text: "If you press the button, the machine ___ (start).", answer: "starts" },
      { text: "Players ___ not hit the ball downwards.", answer: "must" },
    ],
  },

  /* ===== ARE THE APPS TO BLAME? (B1–B2: lawsuit vocabulary) ===== */
  "lawsuit-match": {
    type: "match", level: "B2", pack: "Are the Apps to Blame? (Lawsuit)",
    title: "Court and addiction words",
    description: "Match the word with its meaning.",
    pairs: [
      ["addicted", "unable to stop doing something"],
      ["a jury", "citizens who decide a court case"],
      ["liable", "legally responsible"],
      ["damages", "money paid to someone who was harmed"],
      ["to sue", "to take someone to court"],
      ["a verdict", "the decision of a court"],
      ["a notification", "an alert on your phone"],
      ["infinite scroll", "a feed that never ends"],
    ],
  },
  "lawsuit-quiz": {
    type: "quiz", level: "B2", pack: "Are the Apps to Blame? (Lawsuit)",
    title: "Court language",
    description: "Choose the correct word.",
    items: [
      { q: "The company was found ___ for the harm.", options: ["liable", "able", "likely"], answer: 0 },
      { q: "She ___ the company for millions.", options: ["sued", "judged", "accused"], answer: 0 },
      { q: "The jury reached a ___ after two days.", options: ["verdict", "verbal", "vertigo"], answer: 0 },
      { q: "He's ___ to his phone. He can't stop.", options: ["addicted", "addictive", "addiction"], answer: 0 },
      { q: "These apps are very ___.", options: ["addictive", "addicted", "addiction"], answer: 0 },
      { q: "The court ordered the company to pay ___.", options: ["damages", "damage", "damaging"], answer: 0 },
    ],
  },
  "lawsuit-gap": {
    type: "gap", level: "B2", pack: "Are the Apps to Blame? (Lawsuit)",
    title: "Lawsuit: fill the gap",
    description: "Complete the sentence.",
    items: [
      { text: "She decided to ___ the company.", answer: "sue" },
      { text: "The ___ decided that the company was responsible.", answer: "jury" },
      { text: "I spend too much time ___ (scroll) on my phone.", answer: "scrolling" },
      { text: "He is ___ to his phone.", answer: "addicted" },
      { text: "The company is ___ for the damage.", answer: ["liable", "responsible"] },
    ],
  },

  /* ===== THE FEAR LADDER (B1–B2: scared / scary, luck and superstition) ===== */
  "fear-quiz": {
    type: "quiz", level: "B1", pack: "The Fear Ladder",
    title: "scared or scary?",
    description: "Feelings (-ed) or things that cause them (-ing).",
    items: [
      { q: "That film was really ___.", options: ["scary", "scared"], answer: 0 },
      { q: "I'm ___ of spiders.", options: ["afraid", "frightening", "scary"], answer: 0 },
      { q: "She felt ___ when the lights went out.", options: ["terrified", "terrifying"], answer: 0 },
      { q: "The old house looks very ___.", options: ["frightening", "frightened"], answer: 0 },
      { q: "Many people believe a broken mirror brings bad ___.", options: ["luck", "lucky", "fortune"], answer: 0 },
      { q: "He was ___ by the noise.", options: ["frightened", "frightening"], answer: 0 },
    ],
  },
  "fear-gap": {
    type: "gap", level: "B1", pack: "The Fear Ladder",
    title: "Fear words: fill the gap",
    description: "Complete the sentence.",
    items: [
      { text: "I'm ___ of the dark.", answer: ["afraid", "scared"] },
      { text: "It was a ___ (frighten) story.", answer: "frightening" },
      { text: "She was ___ (terrify) when she saw the ghost.", answer: "terrified" },
      { text: "Walking alone at night can be ___ (scare).", answer: "scary" },
      { text: "Friday the 13th is thought to be an ___ day.", answer: "unlucky" },
    ],
  },

  /* ===== ART CRIME FILES (B1+–B2: must have / can't have / might have, crime words) ===== */
  "crime-quiz": {
    type: "quiz", level: "B2", pack: "Art Crime Files (True Crime)",
    title: "Who did it? must have, can't have, might have",
    description: "Use the clues.",
    items: [
      { q: "The window was locked from inside, so the thief ___ come through it.", options: ["can't have", "must have", "should have"], answer: 0 },
      { q: "The guard heard a noise. Someone ___ been in the room.", options: ["must have", "can't have", "shouldn't have"], answer: 0 },
      { q: "I'm not sure who did it. It ___ been the cleaner.", options: ["might have", "must have", "can't have"], answer: 0 },
      { q: "A person suspected of a crime is a ___.", options: ["suspect", "victim", "witness"], answer: 0 },
      { q: "A fake painting made to look real is a ___.", options: ["forgery", "portrait", "landscape"], answer: 0 },
      { q: "The police look for ___ at the crime scene.", options: ["evidence", "evident", "evidently"], answer: 0 },
    ],
  },
  "crime-gap": {
    type: "gap", level: "B2", pack: "Art Crime Files (True Crime)",
    title: "Crime: fill the gap",
    description: "Complete the sentence.",
    items: [
      { text: "He ___ have taken it. He was abroad that week.", answer: ["can't", "cannot"] },
      { text: "She ___ have forgotten the keys; they aren't here.", answer: "must" },
      { text: "The thief ___ have escaped by car. We don't know.", answer: ["might", "could", "may"] },
      { text: "The police found new ___ in the case.", answer: "evidence" },
      { text: "The ___ saw the thief and called the police.", answer: "witness" },
    ],
  },

  /* ===== THE OVERLOOKED STORY OF AMERICA (B2: used to, past continuous) ===== */
  "usa-quiz": {
    type: "quiz", level: "B2", pack: "The Overlooked Story of America",
    title: "used to and past continuous",
    description: "Choose the correct form.",
    items: [
      { q: "People ___ travel by horse, but now they drive cars.", options: ["used to", "were used to", "use to"], answer: 0 },
      { q: "Women ___ vote in many countries a hundred years ago.", options: ["didn't use to", "weren't used to", "don't use to"], answer: 0, explain: "Negative: didn't use to (no -d)." },
      { q: "What ___ you doing at 8 p.m. last night?", options: ["were", "did", "was"], answer: 0 },
      { q: "I ___ living in Texas when it happened.", options: ["was", "were", "did"], answer: 0 },
      { q: "At noon yesterday it ___ raining.", options: ["was", "is", "used to"], answer: 0 },
    ],
  },
  "usa-gap": {
    type: "gap", level: "B2", pack: "The Overlooked Story of America",
    title: "Then and now",
    description: "Complete the sentence.",
    items: [
      { text: "Years ago, people ___ to write letters.", answer: "used" },
      { text: "She ___ (not / use) to like coffee, but now she loves it.", answer: "didn't use" },
      { text: "While I ___ (walk) home, it started to rain.", answer: "was walking" },
      { text: "They ___ (watch) TV when the lights went out.", answer: "were watching" },
      { text: "What ___ you doing at ten o'clock?", answer: "were" },
    ],
  },

  /* ===== NAMES & SPELLING (A1–A2) ===== */
  "spelling-quiz": {
    type: "quiz", level: "A2", pack: "Names & Spelling",
    title: "Which spelling is correct?",
    description: "Choose the correct spelling.",
    items: [
      { q: "Choose the correct spelling.", options: ["Wensday", "Wednesday", "Wendsday"], answer: 1 },
      { q: "Choose the correct spelling.", options: ["necessary", "neccessary", "necesary"], answer: 0 },
      { q: "Choose the correct spelling.", options: ["beutiful", "beatiful", "beautiful"], answer: 2 },
      { q: "Choose the correct spelling.", options: ["definately", "definitely", "definitly"], answer: 1 },
      { q: "Choose the correct spelling.", options: ["Febuary", "February", "Feburary"], answer: 1 },
      { q: "How do you ask someone to say each letter?", options: ["Can you spell that, please?", "Can you say that, please?", "Can you read that, please?"], answer: 0 },
    ],
  },
  "spelling-gap": {
    type: "gap", level: "A2", pack: "Names & Spelling",
    title: "Spelling your name",
    description: "Complete the conversation.",
    items: [
      { text: "Can you ___ your name, please?", answer: "spell" },
      { text: "My surname ___ Novák.", answer: "is" },
      { text: "It's N-O-V-___-K.", answer: "a", hint: "the letter A" },
      { text: "Is that one L ___ two?", answer: "or" },
      { text: "How ___ you spell \"Wednesday\"?", answer: "do" },
    ],
  },

  /* ===== HE / SHE / IT (A1: subject pronouns) ===== */
  "hesheit-quiz": {
    type: "quiz", level: "A1", pack: "He / She / It",
    title: "he, she, it, we, they",
    description: "Choose the correct pronoun.",
    items: [
      { q: "Anna is my sister. ___ is a nurse.", options: ["She", "He", "It"], answer: 0 },
      { q: "My dog is small. ___ is cute.", options: ["She", "He", "It"], answer: 2 },
      { q: "Tom and I are friends. ___ are at school.", options: ["We", "They", "You"], answer: 0 },
      { q: "This is my brother. ___ name is Jan.", options: ["His", "Her", "Its"], answer: 0 },
      { q: "Look at the cat! ___ is hungry.", options: ["He", "It", "They"], answer: 1 },
      { q: "Ana and Eva are twins. ___ are 20.", options: ["We", "She", "They"], answer: 2 },
    ],
  },
  "hesheit-gap": {
    type: "gap", level: "A1", pack: "He / She / It",
    title: "Write the pronoun",
    description: "Write he, she, it, we or they.",
    items: [
      { text: "Peter is a teacher. ___ works in Brno.", answer: "he" },
      { text: "My mother is tall. ___ is 40.", answer: "she" },
      { text: "The book is old. ___ is interesting.", answer: "it" },
      { text: "My friends are nice. ___ live near me.", answer: "they" },
      { text: "Tom and I are students. ___ study English.", answer: "we" },
    ],
  },

  /* ===== VACATION SERIES (A2) ===== */
  "vacation-quiz": {
    type: "quiz", level: "A2", pack: "Vacation Series",
    title: "On holiday",
    description: "Choose the correct word.",
    items: [
      { q: "We ___ a hotel for two nights.", options: ["booked", "booking", "books"], answer: 0 },
      { q: "I'd like a room with a ___ of the sea.", options: ["view", "look", "sight"], answer: 0 },
      { q: "We ___ sightseeing yesterday.", options: ["went", "go", "gone"], answer: 0 },
      { q: "We need to ___ our suitcases tonight.", options: ["pack", "book", "lose"], answer: 0 },
      { q: "How long are you staying? — ___ a week.", options: ["For", "Since", "During"], answer: 0 },
    ],
  },
  "vacation-gap": {
    type: "gap", level: "A2", pack: "Vacation Series",
    title: "Holiday: fill the gap",
    description: "Complete the sentence.",
    items: [
      { text: "We stayed ___ a small hotel near the beach.", answer: "in" },
      { text: "I'm ___ (go) to the sea tomorrow.", answer: "going" },
      { text: "She ___ (lose) her passport on holiday.", answer: "lost" },
      { text: "We ___ (visit) three cities last summer.", answer: "visited" },
      { text: "How long ___ you stay in Italy?", answer: "did" },
    ],
  },

  /* ===== JUST A MINUTE (speaking game) ===== */
  "just-a-minute-wheel": {
    type: "wheel", level: "B1", pack: "Just a Minute",
    title: "Just a minute",
    description: "Spin a topic. Talk for one minute without stopping.",
    items: ["My favourite place", "A day I will never forget", "Why I love or hate Mondays", "My dream job", "An object I could not live without", "The best advice I ever got", "A hobby I would like to try", "My perfect dinner"],
  },
  "just-a-minute-quiz": {
    type: "quiz", level: "B1", pack: "Just a Minute",
    title: "Keep talking: useful phrases",
    description: "Which phrase helps you keep going?",
    items: [
      { q: "You need a moment to think. You say:", options: ["Let me think…", "I don't know.", "Next question."], answer: 0 },
      { q: "You forgot a word. You say:", options: ["It's a thing that…", "Forget it.", "I can't talk."], answer: 0 },
      { q: "To give an example you say:", options: ["For example,", "Because of,", "On the other hand,"], answer: 0 },
      { q: "To change the topic a little you say:", options: ["By the way,", "Therefore,", "In conclusion,"], answer: 0 },
    ],
  },
  "just-a-minute-gap": {
    type: "gap", level: "B1", pack: "Just a Minute",
    title: "Keep talking: fill the gap",
    description: "Complete the useful phrase.",
    items: [
      { text: "Well, let me ___ for a moment.", answer: "think" },
      { text: "What I ___ to say is that it was fun.", answer: "want" },
      { text: "It's hard to ___ in words.", answer: ["explain", "say", "describe"] },
      { text: "To be ___, I didn't enjoy it.", answer: "honest" },
      { text: "As I was ___, the first thing I did was call her.", answer: "saying" },
    ],
  },

  /* ===== MISSING BASICS FOR PACKS ALREADY DONE ===== */
  "keys-gap": {
    type: "gap", level: "A1", pack: "Where Are My Keys?",
    title: "a / an and plurals: fill the gap",
    description: "Complete the sentence.",
    items: [
      { text: "She has ___ orange cat.", answer: "an" },
      { text: "I have ___ phone.", answer: "a" },
      { text: "One box, two ___.", answer: "boxes" },
      { text: "One city, two ___.", answer: "cities" },
      { text: "One woman, two ___.", answer: "women" },
      { text: "___ are my keys. (two keys, near me)", answer: "these" },
    ],
  },
  "short-answers-gap": {
    type: "gap", level: "A2", pack: "Short Answers",
    title: "Short answers: fill the gap",
    description: "Write the short answer.",
    items: [
      { text: "Do you like tea? — Yes, I ___.", answer: "do" },
      { text: "Is she a nurse? — No, she ___.", answer: ["isn't", "is not"] },
      { text: "Does he work here? — Yes, he ___.", answer: "does" },
      { text: "Are they happy? — Yes, they ___.", answer: "are" },
      { text: "Have you got a pen? — No, I ___.", answer: ["haven't", "have not"] },
      { text: "Is there a bank near here? — Yes, there ___.", answer: "is" },
    ],
  },
  "countries-quiz": {
    type: "quiz", level: "A2", pack: "Countries & Nationalities",
    title: "Countries and nationalities",
    description: "Choose the correct word.",
    items: [
      { q: "She is from Spain. She is ___.", options: ["Spanish", "Spain", "Spaniard"], answer: 0 },
      { q: "He is from Japan. He is ___.", options: ["Japanese", "Japan", "Japonese"], answer: 0 },
      { q: "Where ___ you from?", options: ["are", "is", "do"], answer: 0 },
      { q: "They are from France. They are ___.", options: ["French", "Frence", "France"], answer: 0 },
      { q: "Is Brazil in Europe? — No, it ___.", options: ["isn't", "doesn't", "aren't"], answer: 0 },
      { q: "I ___ from Mexico.", options: ["am", "is", "are"], answer: 0 },
    ],
  },
  "jobs-quiz": {
    type: "quiz", level: "A2", pack: "Describe the Job",
    title: "Jobs: multiple choice",
    description: "Choose the correct job or phrase.",
    items: [
      { q: "A person who repairs cars is a ___.", options: ["mechanic", "chef", "nurse"], answer: 0 },
      { q: "A person who writes computer code is a ___.", options: ["programmer", "graphic designer", "taxi driver"], answer: 0 },
      { q: "A ___ cooks food in a restaurant.", options: ["chef", "waiter", "cleaner"], answer: 0 },
      { q: "He ___ a taxi.", options: ["drives", "drive", "driving"], answer: 0 },
      { q: "A firefighter ___ fires.", options: ["puts out", "puts up", "puts off"], answer: 0 },
      { q: "She works ___ a nurse.", options: ["as", "at", "for"], answer: 0 },
    ],
  },
  "body-quiz": {
    type: "quiz", level: "A2", pack: "Body Parts & Injuries",
    title: "Body and injuries: multiple choice",
    description: "Choose the correct word.",
    items: [
      { q: "I ___ my ankle yesterday.", options: ["sprained", "sprain", "sprains"], answer: 0 },
      { q: "Where does it hurt? — My ___ hurts.", options: ["back", "backs", "backing"], answer: 0 },
      { q: "She ___ her arm when she fell.", options: ["broke", "broken", "breaked"], answer: 0 },
      { q: "He has a ___ on his knee. It's dark blue.", options: ["bruise", "burn", "cut"], answer: 0 },
      { q: "I have a headache. My head ___.", options: ["hurts", "hurt", "hurting"], answer: 0 },
      { q: "You should ___ the doctor.", options: ["see", "look", "watch"], answer: 0 },
    ],
  },
  "ppf-gap": {
    type: "gap", level: "A2", pack: "Past, Present, Future",
    title: "Past, present, future: fill the gap",
    description: "Write the correct form.",
    items: [
      { text: "Yesterday we ___ (go) to the cinema.", answer: "went" },
      { text: "Tomorrow I ___ (call) the doctor.", answer: ["will call", "'ll call", "am going to call", "'m going to call", "am calling", "'m calling"] },
      { text: "She usually ___ (drink) tea in the morning.", answer: "drinks" },
      { text: "Last year they ___ (move) to Brno.", answer: "moved" },
      { text: "He ___ (not / like) fish.", answer: ["doesn't like", "does not like"] },
    ],
  },
  "modal-past-gap": {
    type: "gap", level: "B2", pack: "Modals in the Past",
    title: "Modals in the past: fill the gap",
    description: "Complete with have or the past participle.",
    items: [
      { text: "He must ___ forgotten about the meeting.", answer: "have" },
      { text: "She can't ___ seen us.", answer: "have" },
      { text: "You should ___ called me.", answer: "have" },
      { text: "They might have ___ (take) the wrong bus.", answer: "taken" },
      { text: "I shouldn't have ___ (eat) so much cake.", answer: "eaten" },
    ],
  },
  "worth-it-quiz": {
    type: "quiz", level: "B1", pack: "Is It Worth It?",
    title: "Giving opinions: multiple choice",
    description: "Choose the correct phrase.",
    items: [
      { q: "I'd say it's not worth ___ so much money.", options: ["spending", "to spend", "spend"], answer: 0 },
      { q: "I ___ with you. That's what I think too.", options: ["agree", "am agree", "am agreeing"], answer: 0 },
      { q: "I don't ___ with you.", options: ["agree", "agrees", "am agree"], answer: 0 },
      { q: "It depends ___ the price.", options: ["on", "of", "from"], answer: 0 },
      { q: "That's a good point, ___ I'm not sure.", options: ["but", "because", "so"], answer: 0 },
    ],
  },
  "fuel-quiz": {
    type: "quiz", level: "B1", pack: "What Fuels You?",
    title: "runs on, powered by…: multiple choice",
    description: "Choose the correct phrase.",
    items: [
      { q: "A car ___ petrol.", options: ["runs on", "runs in", "runs at"], answer: 0 },
      { q: "This phone is ___ a battery.", options: ["powered by", "power by", "powering by"], answer: 0 },
      { q: "Success ___ hard work.", options: ["depends on", "depends of", "depends to"], answer: 0 },
      { q: "She is ___ a strong dream.", options: ["driven by", "driven for", "drive by"], answer: 0 },
      { q: "This job ___ a lot of patience.", options: ["requires", "requests", "requiring"], answer: 0 },
    ],
  },
  "city-quiz": {
    type: "quiz", level: "B1", pack: "City vs Countryside",
    title: "City or countryside: comparing",
    description: "Choose the correct form.",
    items: [
      { q: "Prague is ___ than a small village.", options: ["bigger", "more big", "biggest"], answer: 0 },
      { q: "The countryside is ___ peaceful than the city.", options: ["more", "most", "much"], answer: 0 },
      { q: "Cities have ___ traffic.", options: ["more", "most", "many"], answer: 0 },
      { q: "In a village, life is ___ stressful.", options: ["less", "least", "lesser"], answer: 0 },
      { q: "For many young people the city is the ___ exciting place.", options: ["most", "more", "much"], answer: 0 },
    ],
  },
  "city-gap": {
    type: "gap", level: "B1", pack: "City vs Countryside",
    title: "City or countryside: fill the gap",
    description: "Write the comparative or superlative.",
    items: [
      { text: "A village is ___ (quiet) than a city.", answer: "quieter" },
      { text: "Rent is ___ (expensive) in the city.", answer: "more expensive" },
      { text: "The ___ (good) thing about the countryside is the fresh air.", answer: "best" },
      { text: "There are ___ (many) jobs in the city.", answer: "more" },
      { text: "Life in the village is ___ (slow).", answer: "slower" },
    ],
  },
  "debate-quiz": {
    type: "quiz", level: "B2", pack: "The Great Classroom Debate",
    title: "Debate phrases",
    description: "Choose the best phrase.",
    items: [
      { q: "I strongly ___ with that statement.", options: ["disagree", "disagreeing", "disagrees"], answer: 0 },
      { q: "On the one hand, it's cheap. ___, it's not safe.", options: ["On the other hand", "In addition", "For example"], answer: 0 },
      { q: "___ I agree with you, I think there are some problems.", options: ["Although", "Because", "So"], answer: 0 },
      { q: "I'd like to ___ a point.", options: ["make", "do", "say"], answer: 0 },
      { q: "That's true. ___, it costs a lot.", options: ["However", "Because", "Also"], answer: 0 },
    ],
  },
  "debate-gap": {
    type: "gap", level: "B2", pack: "The Great Classroom Debate",
    title: "Debate: linking words",
    description: "Complete the sentence.",
    items: [
      { text: "He is rich, ___ he is not happy.", answer: "but" },
      { text: "I like it ___ it is cheap.", answer: "because" },
      { text: "___ the film was long, nobody left early.", answer: ["although", "though"] },
      { text: "It was late, ___ we went home.", answer: "so" },
      { text: "My boss doesn't agree ___ my plan.", answer: "with" },
    ],
  },
  "pta-quiz": {
    type: "quiz", level: "A2", pack: "Passive to Active",
    title: "Describe it: which word?",
    description: "Guess the word from the description.",
    items: [
      { q: "It's a thing you open doors with.", options: ["key", "coin", "spoon"], answer: 0 },
      { q: "It's a place where you buy bread.", options: ["bakery", "butcher's", "library"], answer: 0 },
      { q: "It's something you use to eat soup.", options: ["spoon", "fork", "knife"], answer: 0 },
      { q: "It's a person who teaches at school.", options: ["teacher", "doctor", "driver"], answer: 0 },
      { q: "You forgot a word. Which phrase helps?", options: ["It's a thing that…", "I don't know.", "Forget it."], answer: 0 },
    ],
  },
  "pta-gap": {
    type: "gap", level: "A2", pack: "Passive to Active",
    title: "Describe it: fill the gap",
    description: "Use who, that, where, like or for.",
    items: [
      { text: "It's something ___ you use to open a door.", answer: "that" },
      { text: "It's a person ___ works in a hospital.", answer: "who" },
      { text: "It's a place ___ you can borrow books.", answer: "where" },
      { text: "It looks ___ a small round metal thing.", answer: "like" },
      { text: "It's used ___ cutting paper.", answer: "for" },
    ],
  },
});
