/* Exam reading tasks with a longer text (31 Dec 2026): B1 Preliminary Reading Parts 2-4, maturita Parts 6-8 and B2 First Reading Parts 5-7, all texts our own.
   Type 'story' with exam: true: the whole text on one page, the questions under it, options in a fixed order (story.js).
   Czech under a question is in the item (cz); the reasons are in tools/explain/17-exam.txt. */
(function () {
const ADD = {};
const add = (slug, pack, title, instructions, paras, items) => { ADD[slug] = { type: 'story', exam: true, level: pack.slice(0, 2) === 'B2' ? 'B2' : 'B1', pack, area: 'grammar', tags: ['exam', 'reading'], title, description: instructions, instructions, pages: [paras], items }; };
add("b1x-r2-courses", "B1 Preliminary: exam practice", "Reading Part 2: which weekend course?", "Choose the best course for each person. Three courses are not needed.", [
  "A. Wild Food Walk. Saturdays, 9 to 1. Learn which plants you can eat. Lots of walking on hills. Adults and teenagers.",
  "B. Bread at Home. Sunday afternoons. Bake three kinds of bread and take them home. No experience needed.",
  "C. Phone Photography. Saturday afternoons, indoors and on flat city streets. You only need your phone.",
  "D. Family Cooking. Saturday mornings. One adult with one child aged 6 to 10. Simple hot meals.",
  "E. Climbing Start. Sunday mornings at the indoor wall. Beginners aged 16 and over. All equipment provided.",
  "F. Camera Master. Four Sundays, all day. For people who already own a good camera and know the basics.",
  "G. Night Sky. Friday evenings. Meet on the hill and look at stars. Bring warm clothes.",
  "H. Speak Up. Sunday afternoons. Practise talking in front of a group in a small, friendly class.",
], [
  {"q": "Petr works on Saturdays. He wants to make something he can eat and has never cooked.", "options": ["A", "B", "C", "D", "E", "F", "G", "H"], "answer": 1, "cz": "Petr v sobotu pracuje. Chce udělat něco k jídlu a nikdy nevařil."},
  {"q": "Lucie would like better pictures for her online shop. She has no camera and is only free on Saturdays.", "options": ["A", "B", "C", "D", "E", "F", "G", "H"], "answer": 2, "cz": "Lucie chce lepší fotky do e-shopu. Nemá foťák a volno má jen v sobotu."},
  {"q": "Marek is 17, wants a sport he has never tried, has no equipment and prefers mornings.", "options": ["A", "B", "C", "D", "E", "F", "G", "H"], "answer": 4, "cz": "Markovi je 17, chce nový sport, nemá vybavení a radši chodí dopoledne."},
  {"q": "Jana wants to do something with her eight-year-old son on a weekend morning.", "options": ["A", "B", "C", "D", "E", "F", "G", "H"], "answer": 3, "cz": "Jana chce o víkendu dopoledne něco dělat s osmiletým synem."},
  {"q": "Tomáš has to give a talk at work soon and gets nervous. He is free on Sundays after lunch.", "options": ["A", "B", "C", "D", "E", "F", "G", "H"], "answer": 7, "cz": "Tomáš má brzy v práci prezentaci a bývá nervózní. Volno má v neděli po obědě."},
]);
add("b1x-r3-clothes", "B1 Preliminary: exam practice", "Reading Part 3: a year without new clothes", "Read the text. Choose the right answer for each question.", [
  "Last January I told my friends that I would not buy any new clothes for a whole year. They laughed. I was the person who came home from town with a bag almost every Saturday, so I understood why.",
  "The idea did not come from a film about pollution, although I had seen a few. It came from moving house. I carried box after box up the stairs, and by the fourth one I was angry with myself. Some of the things inside still had their price labels on.",
  "The first two months were easy, because I felt proud and told everybody. March was harder. I was invited to a wedding and nothing seemed right. In the end I borrowed a dress from my neighbour, and we have been friends ever since. That was something I had not expected: needing help made me talk to people.",
  "I did break the rule once. In November my only winter boots split, and I bought a new pair. I could have repaired them, but it was snowing and the shop was next door.",
  "The year is over now. I shop again, but not often. The biggest change is not in my cupboard. It is that I no longer go into town just because I am bored.",
], [
  {"q": "Why did her friends laugh?", "options": ["She often talked about pollution.", "She was known for shopping a lot.", "She had tried this before.", "She had no money."], "answer": 1, "cz": "Proč se kamarádi smáli?"},
  {"q": "What gave her the idea?", "options": ["a film", "seeing how much she owned when she moved", "a friend's advice", "high prices"], "answer": 1, "cz": "Co ji na to přivedlo?"},
  {"q": "What surprised her about the wedding?", "options": ["how much it cost", "that she enjoyed it", "that her old dress still fitted", "that borrowing brought her closer to someone"], "answer": 3, "cz": "Co ji u svatby překvapilo?"},
  {"q": "What does she say about the boots?", "options": ["She repaired them.", "She chose the easy way.", "She borrowed another pair.", "They did not count as clothes."], "answer": 1, "cz": "Co říká o botách?"},
  {"q": "What would she most likely say now?", "options": ["\"I'll never buy clothes again.\"", "\"It was a waste of a year.\"", "\"I shop less, and not to fill my time.\"", "\"Everyone should be made to do this.\""], "answer": 2, "cz": "Co by teď nejspíš řekla?"},
]);
add("b1x-r4-postbox", "B1 Preliminary: exam practice", "Reading Part 4: the very slow post office", "Five sentences are missing from the text. Choose the right sentence for each gap. Three are not needed.", [
  "In our town there is a post box that does not send letters for a year. You write a letter, put it in, and twelve months later it arrives. (1) ___ Many people write to themselves.",
  "The idea belongs to Eva, who runs the café next to the box. (2) ___ When she finally opened it, she cried and laughed at the same time.",
  "At first she expected only a few letters. (3) ___ Now she has to keep them in large boxes, sorted by month.",
  "There are some rules. You must write the full address and pay for the stamp. (4) ___ If you move house, you can come to the café and change it.",
  "Some letters are for children who are still very small. (5) ___ Eva says that is the best kind, because nobody knows what the answer will be.",
  "The missing sentences:",
  "A. She once found an old letter from her own school days.",
  "B. However, more than two hundred arrived in the first month.",
  "C. You can also change your mind about the address.",
  "D. You can choose who gets it.",
  "E. Their parents will give it to them when they are older.",
  "F. The café closes early on Mondays.",
  "G. Stamps used to be much cheaper.",
  "H. So she decided to stop the whole thing.",
], [
  {"q": "Which sentence fits gap (1)?", "options": ["A", "B", "C", "D", "E", "F", "G", "H"], "answer": 3, "cz": "Která věta patří do mezery (1)?"},
  {"q": "Which sentence fits gap (2)?", "options": ["A", "B", "C", "D", "E", "F", "G", "H"], "answer": 0, "cz": "Která věta patří do mezery (2)?"},
  {"q": "Which sentence fits gap (3)?", "options": ["A", "B", "C", "D", "E", "F", "G", "H"], "answer": 1, "cz": "Která věta patří do mezery (3)?"},
  {"q": "Which sentence fits gap (4)?", "options": ["A", "B", "C", "D", "E", "F", "G", "H"], "answer": 2, "cz": "Která věta patří do mezery (4)?"},
  {"q": "Which sentence fits gap (5)?", "options": ["A", "B", "C", "D", "E", "F", "G", "H"], "answer": 4, "cz": "Která věta patří do mezery (5)?"},
]);
add("mat-6-hostel", "Maturita: exam practice", "Maturita Part 6: the hostel by the lake", "Read the text. Is each sentence true or false?", [
  "The Lake House opened in 2015 in an old school. A German teacher, who had spent her holidays here as a child, bought the building when the school closed.",
  "There are 14 rooms, and most of them have four beds. Only two rooms have their own bathroom. Breakfast is included in the price; dinner is not, but guests can cook in the old school kitchen, which is open until 11 p.m.",
  "Bikes can be borrowed for free, one per person, for up to a day. Boats cost extra. From October to April the hostel is open only at weekends. Dogs are welcome on the ground floor. Guests who book for more than three nights get one night at half price.",
], [
  {"q": "The building was once a school.", "options": ["True", "False"], "answer": 0, "cz": "Budova bývala škola."},
  {"q": "The idea for the hostel came from a local man.", "options": ["True", "False"], "answer": 1, "cz": "S nápadem přišel místní muž."},
  {"q": "Most rooms have their own bathroom.", "options": ["True", "False"], "answer": 1, "cz": "Většina pokojů má koupelnu."},
  {"q": "Guests can make their own dinner.", "options": ["True", "False"], "answer": 0, "cz": "Hosté si můžou uvařit večeři."},
  {"q": "The kitchen closes at midnight.", "options": ["True", "False"], "answer": 1, "cz": "Kuchyně zavírá o půlnoci."},
  {"q": "You pay nothing to borrow a bike.", "options": ["True", "False"], "answer": 0, "cz": "Půjčení kola nic nestojí."},
  {"q": "Boats are included in the price.", "options": ["True", "False"], "answer": 1, "cz": "Lodě jsou v ceně."},
  {"q": "In January you cannot stay there on a Tuesday.", "options": ["True", "False"], "answer": 0, "cz": "V lednu tam v úterý nemůžeš spát."},
  {"q": "Dogs may sleep on the first floor.", "options": ["True", "False"], "answer": 1, "cz": "Psi můžou spát v prvním patře."},
  {"q": "A four-night stay includes a cheaper night.", "options": ["True", "False"], "answer": 0, "cz": "Při čtyřech nocích je jedna levnější."},
]);
add("mat-7-clock", "Maturita: exam practice", "Maturita Part 7: my grandfather’s clock", "Read the text. Choose the right answer for each question.", [
  "When my grandfather died, nobody wanted his clock. It was tall, brown and loud, and it had not shown the right time for years. My mother said it would look silly in our small flat. I took it anyway, mainly because I felt sorry for it.",
  "I knew nothing about clocks. I watched videos, bought a few tools and opened the back. Inside there was a folded piece of paper with dates in my grandfather's handwriting. Every date had a short note: \"cleaned\", \"new spring\", and once, \"Anna born\". Anna is my mother.",
  "I showed her the paper. She read it twice and then sat down without saying anything. Later she told me that her father had never been good at talking about feelings. She had not known that he wrote her birthday anywhere.",
  "The clock still loses five minutes a day. I could pay someone to repair it properly, but I like setting it every morning. It is the only time of the day when I am not in a hurry.",
], [
  {"q": "Why did the writer take the clock?", "options": ["It was worth a lot.", "Her mother asked her to.", "She felt sorry that nobody wanted it.", "She needed a clock."], "answer": 2, "cz": "Proč si hodiny vzala?"},
  {"q": "What did she find inside?", "options": ["money", "a letter to herself", "instructions", "notes with dates"], "answer": 3, "cz": "Co našla uvnitř?"},
  {"q": "How did her mother react?", "options": ["She was deeply touched.", "She was angry.", "She found it funny.", "She did not believe it."], "answer": 0, "cz": "Jak reagovala mamka?"},
  {"q": "What do we learn about the grandfather?", "options": ["He repaired clocks for a living.", "He did not often show his feelings.", "He forgot birthdays.", "He disliked the clock."], "answer": 1, "cz": "Co se dozvídáme o dědovi?"},
  {"q": "Why has she not had the clock fully repaired?", "options": ["It is too expensive.", "Nobody can repair it.", "She enjoys the daily routine.", "Her mother likes it as it is."], "answer": 2, "cz": "Proč je nenechala opravit?"},
]);
add("mat-8-tours", "Maturita: exam practice", "Maturita Part 8: which city tour?", "Choose the best tour for each person. Two tours are not needed.", [
  "A. Bus Tour. Every day, 1 hour, stay in your seat. Guide speaks English and German. 450 CZK.",
  "B. Old Town Walk. Every day at 10, 3 hours, many steps. Free; you give what you like.",
  "C. Night Ghost Walk. Friday and Saturday at 9 p.m. Not for children under 12. 300 CZK.",
  "D. River Boat. April to October, 2 hours, lunch included. 900 CZK.",
  "E. Bike Ride. Weekends, 4 hours, bring your own bike or borrow one. 500 CZK.",
  "F. Kids' Treasure Hunt. Sundays at 2 p.m., for families with children aged 5 to 10. 200 CZK per child.",
  "G. Food Tour. Monday to Friday, 3 hours, tasting in five places, vegetarian choice. 1,200 CZK.",
], [
  {"q": "Karel has a bad knee and only one hour free.", "options": ["A", "B", "C", "D", "E", "F", "G"], "answer": 0, "cz": "Karla bolí koleno a má jen hodinu."},
  {"q": "Sofia is a student with almost no money and likes walking.", "options": ["A", "B", "C", "D", "E", "F", "G"], "answer": 1, "cz": "Sofia studuje, skoro nemá peníze a ráda chodí."},
  {"q": "The Nováks want something for their six-year-old on Sunday afternoon.", "options": ["A", "B", "C", "D", "E", "F", "G"], "answer": 5, "cz": "Novákovi chtějí v neděli odpoledne něco pro šestileté dítě."},
  {"q": "Ines does not eat meat and wants to try local dishes on a Wednesday.", "options": ["A", "B", "C", "D", "E", "F", "G"], "answer": 6, "cz": "Ines nejí maso a chce ve středu ochutnat místní jídla."},
  {"q": "Ben loves sport, has no bike here and is free on Saturday.", "options": ["A", "B", "C", "D", "E", "F", "G"], "answer": 4, "cz": "Ben má rád sport, nemá tu kolo a v sobotu má volno."},
]);
add("b2x-r5-repair", "B2 First: exam practice", "Reading Part 5: the Saturday repair table", "Read the text. Choose the right answer for each question.", [
  "When I first walked into the repair café, I was carrying a toaster and very little hope. The café is not really a café. It is a church hall where, on the second Saturday of every month, volunteers sit behind long tables and try to mend whatever people bring them: lamps, radios, trousers, chairs.",
  "I had expected to hand over the toaster, drink a coffee and collect it later. That is not how it works. A retired electrician called Milan pushed a screwdriver across the table towards me. “You take the screws out,” he said, “and I’ll tell you when to stop.” I told him I was hopeless with tools. He said that was what everybody told him, and waited.",
  "It took twenty minutes to find the fault, which turned out to be a single loose wire. A shop would probably not have looked for it, because looking costs more than a new toaster. Milan is not sentimental about this. Some things, he says, are built so that they cannot be opened, and then even he gives up. What annoys him is not that objects break. It is that people assume nothing can be done.",
  "The organisers count what they save from the bin, and they are proud of the figure. But when I asked the woman who started the group why she still does it after six years, she did not mention rubbish at all. She talked about an old man who came every month for a year, usually with nothing broken. He simply liked having somewhere to go where someone would ask what he used to do for a living.",
  "My toaster works. I am not sure I could repair it again on my own, and I will not pretend that I have become a different person. But last week, when the handle came off a kitchen drawer, I found myself looking for the screws before I looked for a shop.",
], [
  {"q": "How did the writer feel when they first arrived?", "options": ["sure the toaster would be fixed", "doubtful that anything could be done", "worried about the price", "annoyed at having to wait"], "answer": 1, "cz": "Jak se autor cítil, když přišel?"},
  {"q": "What surprised the writer about the way the café works?", "options": ["visitors are expected to do some of the work", "the volunteers are all electricians", "coffee is not available", "you have to leave things overnight"], "answer": 0, "cz": "Co autora překvapilo na tom, jak to funguje?"},
  {"q": "What does Milan find most annoying?", "options": ["objects that break easily", "shops that charge too much", "people taking it for granted that repair is impossible", "visitors who cannot use tools"], "answer": 2, "cz": "Co Milana štve nejvíc?"},
  {"q": "Why does the woman mention the old man?", "options": ["to show that some things cannot be repaired", "to show that the café gives people more than repairs", "to explain how the group saves rubbish", "to complain about people who waste their time"], "answer": 1, "cz": "Proč paní zmiňuje starého pána?"},
  {"q": "What does the writer say about their own skills now?", "options": ["they can mend most things", "they have completely changed", "they have not learned anything", "they are more willing to try"], "answer": 3, "cz": "Co autor říká o svých dovednostech?"},
  {"q": "What is the best title for the text?", "options": ["How to repair a toaster", "The end of the repair shop", "More than mending", "Why new things break"], "answer": 2, "cz": "Jaký je nejlepší název?"},
]);
add("b2x-r6-night", "B2 First: exam practice", "Reading Part 6: sleeping in a museum", "Six sentences are missing from the text. Choose the right sentence for each gap. One is not needed.", [
  "Our city museum now lets families spend the night among the exhibits. I took my nine-year-old daughter, who had been talking about it for weeks. (1) ___",
  "We arrived at seven with sleeping bags and more snacks than any two people could eat. A guide took our group of thirty to the main hall. (2) ___ Only then were we given torches.",
  "The tour in the dark was the best part. (3) ___ Under a torch, a stone face that I had walked past a dozen times suddenly seemed to be listening.",
  "Bedtime was less magical. We had been given a space under the skeleton of a whale. (4) ___ Somebody’s father snored from about midnight until six.",
  "I lay awake and watched my daughter, who was fast asleep. (5) ___ I do not often get an hour like that.",
  "Would I do it again? My back says no. (6) ___ She has already asked about the date of the next one.",
  "The missing sentences:",
  "A. There, she explained the rules: no running, no touching and no food near the glass cases.",
  "B. Things that look ordinary by day become strange at night.",
  "C. I, on the other hand, had agreed mainly because I could not think of a good excuse.",
  "D. It is enormous, and it is a long way from being soft underneath.",
  "E. With nothing to do and no phone signal, I simply looked at the shapes above us.",
  "F. My daughter, however, has a different opinion.",
  "G. The ticket office is closed on public holidays.",
], [
  {"q": "Which sentence fits gap (1)?", "options": ["A", "B", "C", "D", "E", "F", "G"], "answer": 2, "cz": "Která věta patří do mezery (1)?"},
  {"q": "Which sentence fits gap (2)?", "options": ["A", "B", "C", "D", "E", "F", "G"], "answer": 0, "cz": "Která věta patří do mezery (2)?"},
  {"q": "Which sentence fits gap (3)?", "options": ["A", "B", "C", "D", "E", "F", "G"], "answer": 1, "cz": "Která věta patří do mezery (3)?"},
  {"q": "Which sentence fits gap (4)?", "options": ["A", "B", "C", "D", "E", "F", "G"], "answer": 3, "cz": "Která věta patří do mezery (4)?"},
  {"q": "Which sentence fits gap (5)?", "options": ["A", "B", "C", "D", "E", "F", "G"], "answer": 4, "cz": "Která věta patří do mezery (5)?"},
  {"q": "Which sentence fits gap (6)?", "options": ["A", "B", "C", "D", "E", "F", "G"], "answer": 5, "cz": "Která věta patří do mezery (6)?"},
]);
add("b2x-r7-languages", "B2 First: exam practice", "Reading Part 7: how four people learn a language", "Which person says each thing? Choose A, B, C or D. You can use a letter more than once.", [
  "A. Nadia. I learn Italian on the tram. It is thirty-five minutes each way, so that is more than an hour a day that used to disappear. I use an app for words, but the real progress came when I started reading the adverts out loud in my head. I have never had a lesson. Sometimes I think I should, because nobody has ever corrected my pronunciation.",
  "B. Petr. I tried apps for two years and could order a coffee in four languages. Then I joined an evening class. It costs money and it is on a cold night, and that is exactly why it works: I have paid, and people notice if I am not there. Our teacher makes us talk from the first minute. I hated that in September.",
  "C. Irena. My grandchildren live in Canada, and they answer me in English even when I speak Czech. So at sixty-eight I decided to catch up. I watch their favourite cartoons with subtitles and write down what I do not understand. On Sundays they explain it to me. They are very strict teachers, and they laugh a lot.",
  "D. Ondra. I work in a hotel at night. Between two and five almost nothing happens, so I write. I keep a diary in German, badly. Once a week a colleague from Austria marks it in red. I used to be embarrassed by all the red. Now I count the mistakes that do not come back, and that number keeps growing.",
], [
  {"q": "Who was unable to say much after a long time with one method?", "options": ["A", "B", "C", "D"], "answer": 1, "cz": "Kdo toho po dlouhé době s jednou metodou moc neuměl říct?"},
  {"q": "Who uses time that was wasted before?", "options": ["A", "B", "C", "D"], "answer": 0, "cz": "Kdo využívá čas, který dřív utíkal?"},
  {"q": "Who learns from members of their own family?", "options": ["A", "B", "C", "D"], "answer": 2, "cz": "Kdo se učí od své rodiny?"},
  {"q": "Who has a written text corrected regularly?", "options": ["A", "B", "C", "D"], "answer": 3, "cz": "Komu někdo pravidelně opravuje psaný text?"},
  {"q": "Who says that nobody has checked how they sound?", "options": ["A", "B", "C", "D"], "answer": 0, "cz": "Komu nikdo nezkontroloval výslovnost?"},
  {"q": "Who is helped by having spent money?", "options": ["A", "B", "C", "D"], "answer": 1, "cz": "Komu pomáhá, že zaplatil?"},
  {"q": "Who did not like part of the method at first?", "options": ["A", "B", "C", "D"], "answer": 1, "cz": "Komu se zpočátku část metody nelíbila?"},
  {"q": "Who has changed the way they feel about their mistakes?", "options": ["A", "B", "C", "D"], "answer": 3, "cz": "Kdo změnil pohled na své chyby?"},
  {"q": "Who started because of a communication problem at home?", "options": ["A", "B", "C", "D"], "answer": 2, "cz": "Kdo začal kvůli problému s domluvou v rodině?"},
  {"q": "Who studies during quiet hours at work?", "options": ["A", "B", "C", "D"], "answer": 3, "cz": "Kdo se učí v klidných hodinách v práci?"},
]);
Object.assign(window.EXERCISES = window.EXERCISES || {}, ADD);
})();
