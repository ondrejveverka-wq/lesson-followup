/* Long texts for the whole test of the A2 Key road (2 Jan 2027). All texts are our own. Same form as hidden-exercises.js, the one-line reasons are at the end. */
const ADD = {};
const add = (slug, title, instructions, paras, items) => { ADD[slug] = { type: 'story', exam: true, level: 'A2', pack: 'A2 Key: exam practice', area: 'grammar', tags: ['exam', 'reading'], title, description: instructions, instructions, pages: [paras], words: {}, items }; };
add("hid-a2k-test-2", "Our test, Part 2: three new homes", "Read about three people. Choose the right person for each question.", [
  "Lída. Last year we moved from Prague to a village with one shop and no cinema. My children were unhappy at first, but now they are outside all day. I still have the same job, but I do it from my kitchen. I miss going out in the evening. And I had to learn to drive, because there are only two buses a day.",
  "Marek. I live on a boat! I bought it from my uncle two years ago. It was very old, so I spent all summer painting it. In winter it’s cold, but I have a small fire and three good blankets. When I don’t like my neighbours, I just move. The only problem is the kitchen. It’s so small that I usually eat in cafés.",
  "Sonya. I study in Brno, and flats there are very expensive. So I live with Mrs Malá, who is 81. I don’t pay much, but I do the shopping and help her with her computer. She tells me stories about the city and teaches me to play cards. She always wins! My friends think it’s strange, but they love her cakes."
], [
  {"q": "Who did a lot of work on the new home?", "options": ["Lída", "Marek", "Sonya"], "answer": 1, "cz": "Kdo měl s novým domovem hodně práce?"},
  {"q": "Who needed to learn something after moving?", "options": ["Lída", "Marek", "Sonya"], "answer": 0, "cz": "Kdo se po stěhování musel něco naučit?"},
  {"q": "Who helps an older person?", "options": ["Lída", "Marek", "Sonya"], "answer": 2, "cz": "Kdo pomáhá staršímu člověku?"},
  {"q": "Who doesn’t often cook at home?", "options": ["Lída", "Marek", "Sonya"], "answer": 1, "cz": "Kdo doma moc nevaří?"},
  {"q": "Who works at home?", "options": ["Lída", "Marek", "Sonya"], "answer": 0, "cz": "Kdo pracuje doma?"},
  {"q": "Who chose the home because of money?", "options": ["Lída", "Marek", "Sonya"], "answer": 2, "cz": "Kdo si bydlení vybral kvůli penězům?"},
  {"q": "Who got the home from somebody in the family?", "options": ["Lída", "Marek", "Sonya"], "answer": 1, "cz": "Kdo má svůj domov od někoho z rodiny?"}
]);
add("hid-a2k-test-3", "Our test, Part 3: the repair café", "Read the text. Choose the right answer for each question.", [
  "There is a café in our town where nothing is new. The cups are different colours and the chairs are all different sizes. But on the first Saturday of the month nobody comes for the coffee. People bring broken things: lamps, radios, toys, coats without buttons. Other people sit at long tables and repair them for free.",
  "I went there with my grandmother’s radio. It didn’t work, but I didn’t want to throw it away. I gave it to a girl with short hair, and I was a little worried, because she looked about fifteen. “Sit down,” she said. “You’re going to help me.”",
  "Her name was Bety. She showed me how to open the radio, and she asked me to clean every part with a small brush. It took an hour. Bety only watched me and told me what to do next. Then we found a small part that was broken, and I put in a new one.",
  "We turned it on. First there was only noise, and then there was music. The whole café stopped talking. An old man at the next table stood up and asked Bety’s mother to dance.",
  "I wanted to pay, but Bety said no. “Come back next month,” she said, “and help somebody else.” So now, on the first Saturday of the month, I sit at the long table. I’m not very good at it. But I have my own small brush."
], [
  {"q": "Why do people come to the café on the first Saturday of the month?", "options": ["to drink coffee for free", "to buy old things", "to have their things repaired"], "answer": 2, "cz": "Proč lidé první sobotu v měsíci do kavárny chodí?"},
  {"q": "Why was the writer worried?", "options": ["Bety was very young.", "The radio was expensive.", "There were too many people."], "answer": 0, "cz": "Proč měl autor obavy?"},
  {"q": "What did Bety do?", "options": ["She repaired the radio without any help.", "She taught the writer how to repair the radio.", "She asked her mother to repair it."], "answer": 1, "cz": "Co Bety udělala?"},
  {"q": "What happened when the music started?", "options": ["Everybody was quiet.", "Everybody went home.", "Everybody danced."], "answer": 0, "cz": "Co se stalo, když začala hrát hudba?"},
  {"q": "What does the writer do at the café now?", "options": ["sells old radios", "plays music", "repairs things for other people"], "answer": 2, "cz": "Co autor v kavárně dělá teď?"}
]);
Object.assign(window.EXERCISES, ADD);
Object.assign(window.EXPLAIN = window.EXPLAIN || {}, {
"hid-a2k-test-2": [
  [0,"He spent all summer painting the boat.","Celé léto loď natíral."],
  [1,"She had to learn to drive, because there are only two buses a day.","Musela se naučit řídit, autobusy jezdí jen dva denně."],
  [2,"She does the shopping for Mrs Malá, who is 81.","Nakupuje paní Malé, které je 81."],
  [3,"The kitchen is so small that he eats in cafés.","Kuchyň je tak malá, že jí v kavárnách."],
  [4,"She does her job from her kitchen.","Pracuje z kuchyně."],
  [5,"Flats in Brno are very expensive, and here she doesn’t pay much.","Byty v Brně jsou drahé a tady platí málo."],
  [6,"He bought the boat from his uncle.","Loď koupil od strýce."]
],
"hid-a2k-test-3": [
  [0,"They bring broken things, and other people repair them.","Nosí rozbité věci a jiní jim je opraví."],
  [1,"“She looked about fifteen.”","Vypadala asi na patnáct."],
  [2,"She told the writer what to do, and the writer did the work.","Říkala, co má autor dělat, a práci udělal on sám."],
  [3,"“The whole café stopped talking.” Only the old man wanted to dance.","Celá kavárna ztichla. Tančit chtěl jen starý pán."],
  [4,"Once a month the writer sits at the long table with a small brush.","Jednou za měsíc sedí u dlouhého stolu se štětečkem a opravuje."]
]
});
