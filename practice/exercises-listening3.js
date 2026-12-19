/* Listening, third batch (19 Dec 2026): food, shopping, housing and family, A1 to B2. Same format as exercises-listening2.js.
   Audio: Google AI Studio (Gemini TTS), one narrator voice. Scripts written for this site. */
(function () {
const ADD = {
  'listen-restaurant-a1': {
    type: 'listen', level: 'A1', pack: 'Listening: everyday situations', area: 'other', tags: ['listening', 'food', 'restaurant', 'ordering', 'everyday English'],
    title: 'Lunch at a restaurant',
    description: 'Sara has lunch with her friend. She orders food and drinks.',
    audio: 'audio/listen-restaurant-a1.mp3',
    before: 'What do you eat for lunch? Do you eat at home or in a restaurant?',
    speakers: ['Sara'],
    lines: [
      ['Sara', "Today I have lunch with my friend Tom. We go to a small restaurant near the park. It is twelve o’clock and the restaurant is full."],
      ['Sara', "The waiter says, “Good afternoon. A table for two?” I say, “Yes, please.” He gives us the menu. There is soup, chicken, fish and pasta."],
      ['Sara', "Tom says, “I would like the chicken with rice.” I do not eat meat, so I take the pasta with cheese. The waiter asks, “What would you like to drink?” Tom orders a cola, and I order water."],
      ['Sara', "The food is very good. The pasta is hot and the cheese is lovely. After lunch, we have a coffee and one big piece of chocolate cake. We share it."],
      ['Sara', "Then I ask, “Can we have the bill, please?” The bill is thirty-two euros. We pay and we say, “Thank you!” It is a very nice lunch."],
    ],
    items: [
      { q: 'Where do Sara and Tom have lunch?', options: ['in a small restaurant', 'at home', 'in the park'], answer: 0 },
      { q: 'What does Tom eat?', options: ['chicken with rice', 'pasta with cheese', 'fish'], answer: 0 },
      { q: 'Why does Sara take the pasta?', options: ['She does not eat meat.', 'She does not like chicken.', 'The fish is finished.'], answer: 0 },
      { q: 'What does Sara drink with lunch?', options: ['water', 'cola', 'coffee'], answer: 0 },
      { q: 'What do they share after lunch?', options: ['a piece of chocolate cake', 'a pizza', 'a soup'], answer: 0 },
      { q: 'How much is the bill?', options: ['32 euros', '23 euros', '12 euros'], answer: 0 },
    ],
    words: [
      ['waiter', 'a man who brings food to your table in a restaurant', 'The waiter brings the menu.', 'číšník'],
      ['menu', 'the list of food and drinks in a restaurant', 'Can I see the menu, please?', 'jídelní lístek'],
      ['I would like…', 'a polite way to say “I want”', 'I would like a coffee, please.', 'Chtěl(a) bych…'],
      ['bill', 'the paper that shows how much you must pay', 'Can we have the bill, please?', 'účet'],
      ['share', 'to eat or use something together with another person', 'We share a cake.', 'dělit se'],
    ],
    ask: 'What do you order in a restaurant? Say it with “I would like…”.',
  },

  'listen-shopping-a2': {
    type: 'listen', level: 'A2', pack: 'Listening: everyday situations', area: 'other', tags: ['listening', 'shopping', 'clothes', 'sizes', 'prices', 'past simple'],
    title: 'The wrong size',
    description: 'Ben buys a jacket as a present. It does not fit. He goes back to the shop.',
    audio: 'audio/listen-shopping-a2.mp3',
    before: 'Do you buy clothes online or in a shop? Have you ever bought something that did not fit?',
    speakers: ['Ben'],
    lines: [
      ['Ben', "Last Saturday, I went shopping for my brother’s birthday. I wanted to buy him a jacket. I found a nice blue one in a big shop in the centre. It was on sale: sixty euros, not eighty."],
      ['Ben', "My brother is taller than me, so I asked the shop assistant for a large. She said, “Do you want to try it on?” I said, “No, it is a present.” That was a mistake."],
      ['Ben', "On Sunday, my brother opened the present. He put on the jacket, and the sleeves were too short. He looked like a boy in his older brother’s clothes. We laughed a lot, but I felt bad."],
      ['Ben', "On Monday, I went back to the shop with the receipt. The assistant was very helpful. She said, “I am sorry. We do not have the extra large in blue, but we have it in green.” I asked, “Can I get my money back?” She said, “Of course. Or you can take a different jacket.”"],
      ['Ben', "In the end, I took the green one. My brother says it is his favourite colour now. But next time, I am going to ask him for his size before I go shopping."],
    ],
    items: [
      { q: 'Why did Ben go shopping?', options: ['It was his brother’s birthday.', 'He needed a jacket.', 'It was a sale day.'], answer: 0 },
      { q: 'How much was the jacket?', options: ['60 euros', '80 euros', '20 euros'], answer: 0 },
      { q: 'Why did Ben not try on the jacket?', options: ['It was a present for somebody else.', 'The shop was full.', 'He did not have time.'], answer: 0 },
      { q: 'What was wrong with the jacket?', options: ['The sleeves were too short.', 'It was too long.', 'The colour was wrong.'], answer: 0 },
      { q: 'What did Ben take to the shop on Monday?', options: ['the receipt', 'his brother', 'a different jacket'], answer: 0 },
      { q: 'What did Ben buy in the end?', options: ['a green jacket', 'a blue jacket', 'nothing'], answer: 0 },
    ],
    words: [
      ['on sale', 'cheaper than usual for a short time', 'These shoes are on sale this week.', 've slevě'],
      ['try on', 'to put on clothes in the shop to see if they fit', 'Can I try this on?', 'vyzkoušet (oblečení)'],
      ['sleeve', 'the part of a jacket or shirt that covers your arm', 'The sleeves are too long.', 'rukáv'],
      ['receipt', 'the paper from the shop that shows you paid', 'Keep the receipt.', 'účtenka'],
      ['get your money back', 'to get the money again because you return something', 'You can get your money back in 14 days.', 'dostat peníze zpět'],
    ],
    ask: 'When did you last take something back to a shop? What was wrong?',
  },

  'listen-viewing-b1': {
    type: 'listen', level: 'B1', pack: 'Listening: everyday situations', area: 'other', tags: ['listening', 'housing', 'renting', 'flat', 'present perfect', 'opinions'],
    title: 'Looking for a flat',
    description: 'Hana is looking for a flat to rent. She tells us about three flats she saw this week.',
    audio: 'audio/listen-viewing-b1.mp3',
    before: 'What do you look at first when you choose a flat: the price, the place or the size?',
    speakers: ['Hana'],
    lines: [
      ['Hana', "I have been looking for a flat for almost a month, and this week I finally saw three. The first one was in a modern building near the metro. It was clean and bright, but it was very small and the rent was fourteen thousand crowns, without the bills. I would have to pay another three thousand for electricity and internet."],
      ['Hana', "The second flat was much bigger, and it had a lovely garden. But it was an hour from the centre by tram, and the owner wanted two months’ rent as a deposit. I like space, but I do not want to spend two hours a day on a tram."],
      ['Hana', "The third flat is the one I am thinking about. It is old, and the kitchen needs painting, but the rooms are high and sunny, and the neighbours seem friendly. A woman on the stairs told me that the house was quiet and that the owner lives on the ground floor and always fixes things quickly."],
      ['Hana', "The only problem is that I have to decide by Friday, because another couple wants to take it. The rent is sixteen thousand, including the bills, which is a bit more than I wanted. Tomorrow I am going to ask the owner if he can paint the kitchen. If he says yes, I will probably take it."],
    ],
    items: [
      { q: 'How long has Hana been looking for a flat?', options: ['almost a month', 'one week', 'three months'], answer: 0 },
      { q: 'What was the problem with the first flat?', options: ['It was too small.', 'It was dirty.', 'It was far from the metro.'], answer: 0 },
      { q: 'Why does she not want the second flat?', options: ['It is an hour from the centre.', 'It has no garden.', 'It is very old.'], answer: 0 },
      { q: 'What does she like about the third flat?', options: ['High, sunny rooms and friendly neighbours', 'The modern kitchen', 'The low rent'], answer: 0 },
      { q: 'Why must she decide by Friday?', options: ['Another couple wants the flat.', 'The owner is on holiday.', 'The deposit goes up.'], answer: 0 },
      { q: 'What will she ask the owner tomorrow?', options: ['If he can paint the kitchen.', 'If she can have a dog.', 'If he can lower the rent.'], answer: 0 },
    ],
    words: [
      ['rent', 'the money you pay every month to live in a flat', 'The rent is sixteen thousand crowns.', 'nájem'],
      ['deposit', 'money you give the owner at the start and get back when you leave', 'The deposit is two months’ rent.', 'kauce'],
      ['bills', 'payments for electricity, water, internet and so on', 'Are the bills included in the rent?', 'účty za služby'],
      ['including', 'with something added, not separate', 'The price is including breakfast.', 'včetně'],
      ['ground floor', 'the floor at street level', 'The owner lives on the ground floor.', 'přízemí'],
    ],
    ask: 'Which of the three flats would you choose? Why?',
  },

  'listen-brothers-b2': {
    type: 'listen', level: 'B2', pack: 'Listening: everyday situations', area: 'other', tags: ['listening', 'family', 'relationships', 'siblings', 'opinions', 'past perfect'],
    title: 'What my sister taught me',
    description: 'A woman talks about growing up with an older sister, and how their relationship changed.',
    audio: 'audio/listen-brothers-b2.mp3',
    before: 'Do you have brothers or sisters? Has your relationship with them changed since you were children?',
    speakers: ['Eva'],
    lines: [
      ['Eva', "When we were children, my older sister Jitka and I could not stand each other. She was four years older, which meant she was always right, and she never let me forget it. If I touched her things, she would not speak to me for days. I used to think that she was the most unfair person in the world."],
      ['Eva', "Things changed when I was fifteen and she left home to study in Brno. I had expected to enjoy having the room to myself. Instead I felt strangely empty. I even caught myself reading her old notes, which I would never have admitted to anybody."],
      ['Eva', "The turning point came when our grandmother died. Jitka took the train home that same night, and she was the only one who knew what to do. She called the relatives, she organised the funeral, and when everything was over, she sat down next to me and said, “You do not have to be strong. I am here.” I had never heard her speak like that."],
      ['Eva', "Now we are both in our thirties, and she is my closest friend. We do not talk every day, but if something goes wrong, she is the first person I call. What I have learnt is that the people who irritate you most when you are young can end up being the ones you rely on. And I only needed about twenty years to notice it."],
    ],
    items: [
      { q: 'What was Eva’s relationship with her sister like as a child?', options: ['They did not get on at all.', 'They were best friends.', 'They did not see each other.'], answer: 0 },
      { q: 'Why did Eva feel empty when Jitka left?', options: ['She missed her more than she had expected.', 'She was lonely at school.', 'She had no room of her own.'], answer: 0 },
      { q: 'What did Eva do that she would not admit?', options: ['She read her sister’s old notes.', 'She wrote her letters.', 'She wore her clothes.'], answer: 0 },
      { q: 'What was the turning point?', options: ['The death of their grandmother', 'Eva’s wedding', 'Jitka’s graduation'], answer: 0 },
      { q: 'What did Jitka say to Eva that day?', options: ['“You do not have to be strong. I am here.”', '“Do not cry.”', '“Call the relatives.”'], answer: 0 },
      { q: 'What is the main lesson Eva learnt?', options: ['People who annoy you young can become the ones you rely on.', 'Older siblings are always right.', 'It is better to live far apart.'], answer: 0 },
    ],
    words: [
      ['cannot stand', 'to really dislike someone or something', 'I cannot stand loud music.', 'nesnášet'],
      ['turning point', 'a moment when things start to change', 'Her illness was the turning point in her life.', 'zlomový okamžik'],
      ['admit', 'to say that something is true, especially when you do not want to', 'He admitted that he was wrong.', 'přiznat'],
      ['funeral', 'the ceremony when a dead person is buried', 'The whole family came to the funeral.', 'pohřeb'],
      ['rely on', 'to depend on someone or something', 'You can rely on me.', 'spolehnout se na'],
    ],
    ask: 'Who in your family has changed the most for you over the years? In what way?',
  },
};
Object.assign(window.EXERCISES = window.EXERCISES || {}, ADD);
})();
