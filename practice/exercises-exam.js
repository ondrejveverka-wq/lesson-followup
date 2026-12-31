/* Exam reading tasks with a longer text (31 Dec 2026): B1 Preliminary Reading Parts 2-4, maturita Parts 6-8 B2 First Reading Parts 5-7 and C1 Advanced Reading Parts 5-8, all texts our own.
   Type 'story' with exam: true: the whole text on one page, the questions under it, options in a fixed order (story.js).
   Czech under a question is in the item (cz); the reasons are in tools/explain/17-exam.txt. */
(function () {
const ADD = {};
const add = (slug, pack, title, instructions, paras, items) => { ADD[slug] = { type: 'story', exam: true, level: /^[BC]2|^C1/.test(pack) ? pack.slice(0, 2) : 'B1', pack, area: 'grammar', tags: ['exam', 'reading'], title, description: instructions, instructions, pages: [paras], items }; };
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
add("cae-r5-queue", "C1 Advanced: exam practice", "Reading Part 5: in praise of waiting", "Read the text. Choose the answer which fits best according to the text.", [
  "I have spent much of my working life trying to abolish queues. As a consultant to airports, clinics and ticket offices, I was hired to make waiting disappear, and for years I assumed that this was what everyone wanted. It took an embarrassingly long time to notice that people do not mind waiting nearly as much as they mind what waiting tells them about their place in the world.",
  "Consider two passengers who each wait twenty minutes for their suitcases. One is made to walk for eighteen minutes to a distant carousel and waits two; the other strolls for two minutes and stands for eighteen. The clock treats them identically. The passengers do not. An airport which moved its baggage hall further from the gates received fewer complaints, not because anything had become faster, but because nobody was left standing still with nothing to think about except the delay.",
  "It would be easy to conclude that the trick is distraction, and plenty of firms have concluded exactly that, installing screens wherever a line might form. I am less convinced. A screen playing adverts at full volume announces that somebody has thought about your boredom and decided to sell it. What calms people is information they can use: how long, why, and whether anyone is aware of them. A receptionist who says “the doctor is about half an hour behind, I’m afraid” has not shortened the wait by a second, yet she has handed the patient a decision. He can go for a coffee. He can ring work.",
  "Fairness matters more still. I have watched patient crowds turn hostile in an instant when a second till opened and those at the back rushed to it. No one at the front had lost any time. What they had lost was the sense that suffering was being shared out according to a rule. The single line that feeds several counters is often slower to look at and no quicker on average, but it cannot be jumped, and people will choose it gladly.",
  "None of this is an argument for making anyone wait who need not. A queue for insulin is not improved by clever signs, and I distrust colleagues who speak of “managing perceptions” when they mean that they would rather not hire another pharmacist. My point is narrower. Where some delay is unavoidable, we owe people more than speed. We owe them the dignity of knowing what is happening to them.",
], [
  {"q": "What did the writer eventually realise about queues?", "options": ["People dislike them less than consultants are told.", "The meaning people read into a wait matters more than its length.", "They cannot be removed from airports or clinics.", "Most complaints about them are unjustified."], "answer": 1, "cz": "Co autor nakonec o frontách pochopil?"},
  {"q": "The baggage hall example is used to show that", "options": ["walking is healthier than standing.", "airports can reduce delays by changing their layout.", "the same length of wait can be experienced very differently.", "passengers rarely judge time accurately."], "answer": 2, "cz": "K čemu slouží příklad se zavazadly?"},
  {"q": "What is the writer’s attitude to screens in waiting areas?", "options": ["They help if the volume is low.", "They are the best solution firms have found.", "They may suggest that the customer’s boredom is being used.", "They are too expensive for what they achieve."], "answer": 2, "cz": "Jaký má autor postoj k obrazovkám ve frontách?"},
  {"q": "According to the writer, the receptionist’s remark is useful because it", "options": ["lets the patient choose what to do with the time.", "makes the wait feel shorter than it is.", "shows that the doctor is very busy.", "discourages patients from complaining."], "answer": 0, "cz": "Proč je věta recepční užitečná?"},
  {"q": "Why did the crowd become angry when a second till opened?", "options": ["The people at the front had to wait longer.", "The new till was slower than the first one.", "The order they had accepted was no longer respected.", "Nobody had told them why it had been closed."], "answer": 2, "cz": "Proč se dav naštval, když se otevřela druhá pokladna?"},
  {"q": "In the last paragraph, the writer is concerned that", "options": ["their ideas may be used as an excuse for poor service.", "pharmacies are not given enough advice.", "speed is no longer valued in health care.", "colleagues are copying their methods."], "answer": 0, "cz": "Čeho se autor v posledním odstavci obává?"},
]);
add("cae-r6-homework", "C1 Advanced: exam practice", "Reading Part 6: four views on homework", "Read what four teachers think. For each question choose A, B, C or D.", [
  "A. Homework is where a language is actually learnt. Two lessons a week cannot compete with the thirty minutes a learner spends alone, struggling to say something. I set little, but I set it every time, and I never set what I will not look at. An exercise nobody checks teaches a student that it did not matter.",
  "B. I stopped giving compulsory homework to adults three years ago. They have jobs and children, and the ones who failed to do it began to skip lessons out of embarrassment. I suggest things instead: a podcast, a message to write. Less gets done on paper, but the group has stayed together, and that was the point.",
  "C. The research I have read is far more cautious than either side of the staffroom argument. Practice helps when it is short, spread out and followed by feedback. A long task done the night before the lesson helps very little. So my quarrel is not with homework but with the worksheet handed out in the last thirty seconds.",
  "D. My students design their own. At the end of a lesson each one writes down one thing to do before we meet again, and next week they tell a partner how it went. Some choose absurdly easy tasks at first. I let them. I would sooner see a small promise kept than an ambitious one forgotten, and I do not need to mark any of it.",
], [
  {"q": "Which teacher shares A’s view that practice away from class needs a response to be worth doing?", "options": ["A", "B", "C", "D"], "answer": 2, "cz": "Kdo stejně jako A říká, že domácí práce potřebuje zpětnou vazbu?"},
  {"q": "Which teacher differs from A about whether the teacher has to check the work?", "options": ["A", "B", "C", "D"], "answer": 3, "cz": "Kdo se s A neshodne v tom, jestli má učitel práci kontrolovat?"},
  {"q": "Which teacher is most concerned about the effect homework can have on attendance?", "options": ["A", "B", "C", "D"], "answer": 1, "cz": "Koho nejvíc trápí vliv úkolů na docházku?"},
  {"q": "Which teacher questions the way tasks are usually set rather than the idea of setting them?", "options": ["A", "B", "C", "D"], "answer": 2, "cz": "Kdo nekritizuje úkoly samotné, ale způsob zadávání?"},
]);
add("cae-r7-allotment", "C1 Advanced: exam practice", "Reading Part 7: the garden behind the depot", "Six paragraphs have been removed from the text. Choose the right paragraph for each gap. There is one extra paragraph.", [
  "Behind the bus depot, on land that the city had forgotten it owned, there are forty-three small gardens. I went there to write about vegetables and came away with a story about rules.",
  "(1) ___",
  "For the first few years this worked beautifully. There were eight gardeners, they all knew one another, and whatever needed deciding was decided over the fence.",
  "(2) ___",
  "The first serious quarrel was about water. There is one tap. In a dry July, someone ran a hose from it all night, and by morning the pressure had gone and so, very nearly, had the friendship of a dozen people.",
  "(3) ___",
  "It lasted a fortnight. The timetable took no account of shift workers, the retired claimed the cool evenings, and a woman who grows rice in a bath objected, reasonably, that rice does not care what day it is.",
  "(4) ___",
  "Nobody expected much of this. Yet it has now survived six summers, which is longer than any version written by the committee.",
  "(5) ___",
  "The city, meanwhile, has remembered the land. A proposal to build a car park there was published in the spring.",
  "(6) ___",
  "Whether that will be enough, nobody knows. When I left, the woman with the rice was filling her bath, one bucket at a time.",
  "The missing paragraphs:",
  "A. What replaced it was not a better timetable but a short conversation every Saturday. Whoever turns up says what they need that week, and the others fit around it. Nothing is written down.",
  "B. The gardeners’ reply was unusual. Instead of a petition, they invited the planning officers to lunch and served them nothing that had not been grown within twenty metres of the table.",
  "C. The land was first dug by drivers from the depot, who grew potatoes there on their breaks. Nobody gave them permission and nobody asked them to stop.",
  "D. Why should something so informal work? The oldest member believes it is because a rule made on Saturday can be unmade the following Saturday, so nobody has to fight to the death over it.",
  "E. The committee’s answer was a timetable. Each plot received two hours on fixed days, printed, laminated and nailed to the shed.",
  "F. Vegetables are expensive in the city centre, and several shops have closed in the past year. Prices are unlikely to fall soon.",
  "G. Then the waiting list grew. Newcomers arrived who did not know which pear tree belonged to nobody and which to a man with strong feelings.",
], [
  {"q": "Which paragraph fits gap (1)?", "options": ["A", "B", "C", "D", "E", "F", "G"], "answer": 2, "cz": "Který odstavec patří do mezery (1)?"},
  {"q": "Which paragraph fits gap (2)?", "options": ["A", "B", "C", "D", "E", "F", "G"], "answer": 6, "cz": "Který odstavec patří do mezery (2)?"},
  {"q": "Which paragraph fits gap (3)?", "options": ["A", "B", "C", "D", "E", "F", "G"], "answer": 4, "cz": "Který odstavec patří do mezery (3)?"},
  {"q": "Which paragraph fits gap (4)?", "options": ["A", "B", "C", "D", "E", "F", "G"], "answer": 0, "cz": "Který odstavec patří do mezery (4)?"},
  {"q": "Which paragraph fits gap (5)?", "options": ["A", "B", "C", "D", "E", "F", "G"], "answer": 3, "cz": "Který odstavec patří do mezery (5)?"},
  {"q": "Which paragraph fits gap (6)?", "options": ["A", "B", "C", "D", "E", "F", "G"], "answer": 1, "cz": "Který odstavec patří do mezery (6)?"},
]);
add("cae-r8-change", "C1 Advanced: exam practice", "Reading Part 8: changing career after forty", "Which person says each thing? Choose A, B, C or D. You can use a letter more than once.", [
  "A. Hana. I was a bank manager until I was forty-six, and now I restore furniture. People assume it was a dream, but I had never held a chisel. A neighbour showed me how to repair one chair, and I discovered that I could lose a whole afternoon without looking at the clock. I earn about a third of what I did. I had worked that out beforehand, to the crown, and I kept one day a week of consulting for two years until the workshop could stand on its own.",
  "B. Marek. Redundancy made the decision for me. I spent three months applying for the job I had just lost, only at other firms, and hearing nothing. My daughter suggested nursing, as a joke. I am the oldest on my ward by some distance, and patients who will not listen to a twenty-year-old will listen to me. What nobody warned me about was being a beginner again, having someone half my age correct the way I fold a sheet.",
  "C. Ivana. I did not leave teaching because I disliked children. I left because I had stopped being curious about them, and that frightened me. Now I guide walking tours. The odd thing is that I am still teaching; I have merely got rid of the marking. Some former colleagues treat it as a long holiday and ask when I am coming back. I used to explain. Now I just say that the weather has been lovely.",
  "D. Tomas. My change was slow and rather dull. I took one evening course in accounting, then another, while still driving lorries, and it was five years before I moved into an office. There was no moment of revelation. I simply got tired of my back hurting. If I am honest, I miss the road more than I expected, especially the silence, and I am not certain I would choose the same way again.",
], [
  {"q": "Who planned the financial side carefully?", "options": ["A", "B", "C", "D"], "answer": 0, "cz": "Kdo si pečlivě spočítal peníze?"},
  {"q": "Who at first looked only for more of the same work?", "options": ["A", "B", "C", "D"], "answer": 1, "cz": "Kdo zpočátku hledal jen stejnou práci?"},
  {"q": "Who finds that their age can be an advantage?", "options": ["A", "B", "C", "D"], "answer": 1, "cz": "Komu věk pomáhá?"},
  {"q": "Who admits to some doubt about the decision?", "options": ["A", "B", "C", "D"], "answer": 3, "cz": "Kdo připouští pochybnosti?"},
  {"q": "Who says that others do not take the new job seriously?", "options": ["A", "B", "C", "D"], "answer": 2, "cz": "Komu okolí novou práci nevěří?"},
  {"q": "Who made the move gradually while keeping a full-time job?", "options": ["A", "B", "C", "D"], "answer": 3, "cz": "Kdo přecházel postupně a přitom pracoval naplno?"},
  {"q": "Who found the new interest through someone living nearby?", "options": ["A", "B", "C", "D"], "answer": 0, "cz": "Kdo se k novému oboru dostal přes souseda?"},
  {"q": "Who was not prepared for how it would feel to learn from younger people?", "options": ["A", "B", "C", "D"], "answer": 1, "cz": "Kdo nečekal, jaké to bude učit se od mladších?"},
  {"q": "Who noticed that the new work has much in common with the old one?", "options": ["A", "B", "C", "D"], "answer": 2, "cz": "Kdo zjistil, že nová práce se té staré hodně podobá?"},
  {"q": "Who left because of a worrying change in their own attitude?", "options": ["A", "B", "C", "D"], "answer": 2, "cz": "Kdo odešel, protože se znepokojivě změnil jeho postoj?"},
]);
Object.assign(window.EXERCISES = window.EXERCISES || {}, ADD);
})();
