/* Long texts for the whole test of the B1 Preliminary road (2 Jan 2027). All texts are our own. Same form as hidden-exercises.js, the one-line reasons are at the end. */
const ADD = {};
const add = (slug, title, instructions, paras, items) => { ADD[slug] = { type: 'story', exam: true, level: 'B1', pack: 'B1 Preliminary: exam practice', area: 'grammar', tags: ['exam', 'reading'], title, description: instructions, instructions, pages: [paras], words: {}, items }; };
const L8 = 'ABCDEFGH'.split('');
add('hid-b1p-test-2', 'Our test, Part 2: a day out', 'Choose the best place for each person. Three places are not needed.', [
  'A. Kingsley Farm. Feed the goats and the hens, or play on the big wooden playground. Bus 12 stops at the gate. Open every day from nine to three.',
  'B. Marley Wildlife Park. See lions, monkeys and giraffes from your own car. There is a small beach for children by the lake. Open from ten to six.',
  'C. Heron Lake. Hire a canoe or a board for the day. Our teachers help beginners, and the price includes everything you need to wear. It gets busy at weekends.',
  'D. Seven Bridges. A fast and exciting day on the river for people who have done it before. Bring your own boat and helmet.',
  'E. Old Mill Valley. A quiet path through the forest, twelve kilometres long, where you will hardly meet anybody. Half way there is a small café with home-made soup and cakes.',
  'F. Brook Castle. Six hundred years of history in one afternoon. Climb the two hundred steps to the tower with our guide. Closed on Mondays.',
  'G. Steam Railway. Sit in a hundred-year-old train while a guide tells you how people used to live in the valley. There are no stairs anywhere. Saturdays and Sundays only.',
  'H. The Glass House. Make a bowl or a vase with your own hands and take it home the same day. Saturdays from nine to twelve.',
], [['A', 'Marta wants to take her two small children to see some animals. She hasn’t got a car and has to be home by four.', 'Marta chce vzít dvě malé děti za zvířaty. Nemá auto a do čtyř musí být doma.'],
  ['E', 'Igor and Pavla love walking in nature, but not with crowds of people. They don’t want to carry any food.', 'Igor a Pavla chodí rádi přírodou, ale ne v davu. Jídlo s sebou nosit nechtějí.'],
  ['G', 'Kamil is interested in the past. He has hurt his leg and can’t walk far. He is only free on Sunday.', 'Kamila zajímá minulost. Má zraněnou nohu a nemůže daleko chodit. Volno má jen v neděli.'],
  ['C', 'Sofia and her friends would like to try a sport on the water. They have never done it and have no equipment.', 'Sofia s přáteli chtějí zkusit nějaký sport na vodě. Nikdy to nedělali a nemají vybavení.'],
  ['H', 'Mr and Mrs Pokorný would like to learn to make something. They want to be back in time for lunch.', 'Pokorní by se rádi naučili něco vyrobit. Na oběd chtějí být zpátky.'],
].map(([a, q, cz]) => ({ q, options: L8, answer: L8.indexOf(a), cz })));
add('hid-b1p-test-3', 'Our test, Part 3: my summer in the Lost Property Office', 'Read the text. Choose the right answer for each question.', [
  'When I told my friends that I had a summer job at the railway station, they imagined me driving trains. In fact, I spent two months in a room without windows, surrounded by umbrellas. I had wanted to work in the café next door, but somebody else had got the job first. So I said yes to the Lost Property Office, and I wasn’t very happy about it.',
  'Most of the things that people forget are boring: gloves, phones, single shoes. But in my first week somebody brought in a wedding cake. It was nearly as tall as I am, and there was a note on it that said “Don’t touch!” My boss, Irena, has worked there for nineteen years. She put the cake in the fridge, wrote a number on it and went on eating her sandwich. I tried to be as calm as she was, but I kept opening the fridge to see if it was still there.',
  'People think that the job is about things. Really, it is about talking. You can’t just give a bag to the first person who asks for it. Irena taught me never to say “Is this yours?” but “What is inside?” One man described his rucksack perfectly, and then he started telling me about the letters in it. His wife had written them before she died, and he carried them everywhere. The next day he came back with a box of biscuits. I had never felt so useful, and all I had done was take something off a shelf.',
  'Not everybody is so nice. Some people shout, as if we had hidden their things on purpose. At first I thought about them all evening and couldn’t sleep. Then I noticed that most of them were simply afraid: of missing a flight, or of telling their mother that her ring had gone. Once I knew that, I started offering them a chair before I said anything, and it worked better than any explanation.',
  'In September the café rang to say that they had a free place. I thanked them and said no. Irena is keeping my chair for next summer. And the cake? Nobody ever came for it. We waited for five days, and then we looked at each other and took out two forks. It was lemon.',
], [
  { q: 'How did the writer feel about getting this job?', options: ['excited about working with trains', 'disappointed, because it wasn’t the first choice', 'worried about having no experience', 'pleased to work near friends'], answer: 1, cz: 'Jaký měl autor z té práce pocit, když ji dostal?' },
  { q: 'What do we learn about Irena from the story of the cake?', options: ['She forgot about it.', 'She was angry with the person who lost it.', 'She asked the writer to watch it.', 'She was used to unusual things.'], answer: 3, cz: 'Co se z příběhu o dortu dozvíme o Ireně?' },
  { q: 'What does the writer say about the man with the rucksack?', options: ['What was in the bag meant a lot to him.', 'He couldn’t say what was in it.', 'His wife had left it on a train.', 'He wanted to pay for the help.'], answer: 0, cz: 'Co autor říká o muži s batohem?' },
  { q: 'What helped the writer with people who shouted?', options: ['explaining the rules to them', 'asking Irena to talk to them', 'understanding why they did it', 'thinking about something else in the evening'], answer: 2, cz: 'Co autorovi pomohlo s lidmi, kteří křičeli?' },
  { q: 'What would the writer most likely say about the summer?', options: ['“I learned that people should take better care of their things.”', '“It wasn’t the job I wanted, but it’s the one I want now.”', '“It was easy money, and I hardly had to talk to anybody.”', '“I enjoyed it, but next year I’ll try the café.”'], answer: 1, cz: 'Co by autor o tom létě nejspíš řekl?' },
]);
add('hid-b1p-test-4', 'Our test, Part 4: the bus without wheels', 'Five sentences are missing from the text. Choose the right sentence for each gap. Three are not needed.', [
  'In a small town in the hills, thirty children go to school every morning on a bus that has no wheels. (1) ___ The “driver” is an adult in a yellow jacket, and the passengers walk behind in pairs.',
  'The idea came from two parents, Petra and Milan. Every morning the street in front of the school was full of cars, and one day a boy was nearly hit. (2) ___ If somebody went with the children, they thought, they could all walk.',
  'At the beginning only four children came. (3) ___ After a month, however, the four passengers looked so happy that their friends wanted to join them.',
  'Today the bus has three lines, and each of them has its own stops and a timetable. If you are late, nobody will wait for you. (4) ___ Teachers say that the children are more awake now, and that the first lesson is much quieter.',
  'The drivers are usually parents, but not always. Mr Kadlec is seventy-six and lives alone. (5) ___ “I used to drive a real bus,” he says. “This one is much more fun.”',
  'The missing sentences:',
  'A. Some parents were afraid that theirs would be cold or tired.',
  'B. They bought a bigger car for the school.',
  'C. It has no engine and no seats either.',
  'D. Tickets cost much more than they used to.',
  'E. He has walked the longest line every Tuesday for two years.',
  'F. They decided that they had to do something.',
  'G. That is why lessons now start an hour later.',
  'H. It leaves on time in rain and snow too.',
], [...'CFAHE'].map((a, i) => ({ q: `Which sentence fits gap (${i + 1})?`, options: L8, answer: L8.indexOf(a), cz: `Která věta patří do mezery (${i + 1})?` })));
Object.assign(window.EXERCISES, ADD);
Object.assign(window.EXPLAIN = window.EXPLAIN || {}, {
'hid-b1p-test-2': [
  [0, 'There are goats and hens, the bus stops at the gate and it closes at three. In B you need a car.', 'Jsou tam kozy a slepice, autobus staví u brány a zavírají ve tři. Do B potřebuješ auto.'],
  [1, 'You “hardly meet anybody” and a café is half way. C is by a lake, but it “gets busy”.', 'Skoro nikoho tam nepotkáš a v půlce je kavárna. U jezera (C) bývá plno.'],
  [2, 'History, no stairs, open on Sundays. In F there are two hundred steps.', 'Historie, žádné schody a v neděli otevřeno. V F je dvě stě schodů.'],
  [3, 'Teachers help beginners and you get everything you need. D is only for people who “have done it before”.', 'Začátečníkům pomůžou a vybavení je v ceně. D je jen pro zkušené.'],
  [4, 'You make a bowl or a vase and finish at twelve.', 'Vyrobíš si misku nebo vázu a ve dvanáct je konec.']
],
'hid-b1p-test-3': [
  [0, '“I had wanted to work in the café”, so this was only the second choice.', 'Autor chtěl do kavárny, tohle byla až druhá volba.'],
  [1, 'She gave the cake a number “and went on eating her sandwich”: after nineteen years nothing surprises her.', 'Dala dortu číslo a jedla dál. Po devatenácti letech ji nic nepřekvapí.'],
  [2, 'The letters were from his wife, “and he carried them everywhere”.', 'Dopisy byly od jeho ženy a nosil je všude s sebou.'],
  [3, '“Most of them were simply afraid.” Once the writer knew that, it was easier.', 'Většina z nich se jen bála. Když to autor pochopil, šlo to líp.'],
  [4, 'The writer refused the café and is coming back next summer.', 'Kavárnu odmítl a příští léto se vrátí.']
],
'hid-b1p-test-4': [
  [0, '“It” is the bus without wheels, and “either” adds more things that it hasn’t got.', '„It“ je autobus bez kol a „either“ přidává, co dalšího nemá.'],
  [1, '“They” are Petra and Milan, and the next sentence says what they thought of.', '„They“ jsou Petra a Milan a další věta říká, co vymysleli.'],
  [2, 'It explains why only four came, and “theirs” means their children.', 'Vysvětluje, proč přišly jen čtyři děti. „Theirs“ jsou jejich děti.'],
  [3, 'The sentences before it are about the timetable, and “it” is the bus.', 'Věty před mezerou jsou o jízdním řádu a „it“ je autobus.'],
  [4, '“He” is Mr Kadlec, and then we hear what he says.', '„He“ je pan Kadlec a hned potom slyšíme, co říká.']
]
});
