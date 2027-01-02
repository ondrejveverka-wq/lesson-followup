/* Exam reading tasks with a longer text (31 Dec 2026): B1 Preliminary Reading Parts 2-4, maturita Parts 6-8 B2 First Reading Parts 5-7 and C1 Advanced Reading Parts 5-8, all texts our own.
   Type 'story' with exam: true: the whole text on one page, the questions under it, options in a fixed order (story.js).
   split: true = several short texts, every question under its own.
   Czech under a question is in the item (cz); the reasons are in tools/explain/17-exam.txt. */
(function () {
const ADD = {};
const add = (slug, pack, title, instructions, paras, items) => { ADD[slug] = { ...(/^mat-5-/.test(slug) ? { split: true } : {}), type: 'story', exam: true, level: /^(A2|B2|C1)/.test(pack) ? pack.slice(0, 2) : 'B1', pack, area: 'grammar', tags: ['exam', 'reading'], title, description: instructions, instructions, pages: [paras], items }; };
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
add("mat-6-dice", "Maturita: exam practice", "Maturita Part 6: the board game café", "Read the text. Is each sentence true or false?", [
  "The Dice House is a café where people play board games. It was opened in 2016 by Marta Bell, who used to teach maths. She had always used games in her lessons, and her pupils often stayed after school to finish them. One of those pupils, Sam, now works in the café as a cook.",
  "At first there were only sixty games, all of them from Marta’s living room. Today guests can choose from more than nine hundred. About half of them were presents from people who no longer play them. Marta checks every game herself, because a game with a missing piece is no fun. If only one piece is lost, she makes a new one from wood.",
  "You pay for your time, not for the games. The first hour costs £3 and every other hour £2, but nobody pays more than £9 a day. Students pay less from Monday to Thursday. You don’t have to buy any food or drink, but you can’t bring your own.",
  "If you don’t know what to play, just ask. There is always somebody who can explain the rules to you, and you don’t pay anything for it. On Wednesday evenings, people who come alone sit together at one big table. Two couples who met there have already got married.",
  "Children are welcome until 7 p.m. After that the café is only for people over 16. The quiet room at the back is for long games, and phones must be switched off there. You can book a table by phone or online, but for Saturdays you should do it at least a week before. The café is closed on the first Monday of every month, when all the games are cleaned and counted.",
], [
  {"q": "Marta was a teacher before she opened the café.", "options": ["True", "False"], "answer": 0, "cz": "Marta byla učitelka, než otevřela kavárnu."},
  {"q": "Sam used to teach at the same school as Marta.", "options": ["True", "False"], "answer": 1, "cz": "Sam učil na stejné škole jako Marta."},
  {"q": "All the games in the café used to belong to Marta.", "options": ["True", "False"], "answer": 1, "cz": "Všechny hry v kavárně dřív patřily Martě."},
  {"q": "Marta can replace a lost piece of a game.", "options": ["True", "False"], "answer": 0, "cz": "Marta umí nahradit ztracený dílek hry."},
  {"q": "If you stay for six hours, you pay £9.", "options": ["True", "False"], "answer": 0, "cz": "Když zůstaneš šest hodin, zaplatíš 9 liber."},
  {"q": "You have to buy a drink if you want to play.", "options": ["True", "False"], "answer": 1, "cz": "Když chceš hrát, musíš si koupit pití."},
  {"q": "It costs nothing when somebody explains a game to you.", "options": ["True", "False"], "answer": 0, "cz": "Když ti někdo vysvětlí hru, nic to nestojí."},
  {"q": "The big table on Wednesdays is for couples.", "options": ["True", "False"], "answer": 1, "cz": "Velký stůl je ve středu pro páry."},
  {"q": "A ten-year-old child can play there at eight in the evening.", "options": ["True", "False"], "answer": 1, "cz": "Desetileté dítě tam může hrát v osm večer."},
  {"q": "The café is open every Monday.", "options": ["True", "False"], "answer": 1, "cz": "Kavárna je otevřená každé pondělí."},
]);
add("mat-6-island", "Maturita: exam practice", "Maturita Part 6: a summer on an island", "Read the text. Is each sentence true or false?", [
  "Every summer the small island of Skerra, off the west coast of Scotland, looks for two people to run its only café and look after its old post office. The island has sixteen inhabitants, no cars and one shop, which opens twice a week. Last year more than eight thousand people from forty countries sent an application.",
  "Lucas and Irene, who spent last summer there, had been together for only four months when they applied. “Our parents thought we would split up by June,” says Irene. They didn’t. In fact they got married on the island in September, and all the inhabitants came to the wedding.",
  "The job || You work from the beginning of April to the end of September. The café is open from eleven to five, every day except Sunday. You bake the cakes yourselves, and you also meet the tourist boat, which comes once a day if the sea is calm. On stormy days nobody comes, and you have time to clean the windows.",
  "The house || You live for free in a stone house next to the café. Electricity comes from the wind, so you can’t always use the washing machine when you want to. There is internet in the café, but not in the house. Water has to be boiled before you drink it.",
  "The money || The pay is not high, but there is almost nothing to spend it on. Food from the mainland is brought by boat every second Thursday and you pay for it yourselves. Lucas and Irene saved enough for a long trip to South America.",
  "How to apply || Only couples or pairs of friends can apply. You don’t need any experience in a café, but at least one of you has to have a driving licence, because there is a tractor for carrying the boxes from the boat. Don’t send a CV. Send a video which is no longer than two minutes and tell us what you would miss most on the island. Applications close on 31 January. The islanders watch the best fifty videos together and choose the winners by voting.",
], [
  {"q": "Cars are not used on the island.", "options": ["True", "False"], "answer": 0, "cz": "Na ostrově se nejezdí auty."},
  {"q": "Lucas and Irene were married when they got the job.", "options": ["True", "False"], "answer": 1, "cz": "Lucas a Irene byli manželé, když práci dostali."},
  {"q": "The café is open at weekends, but only on one of the two days.", "options": ["True", "False"], "answer": 0, "cz": "Kavárna je o víkendu otevřená jen jeden ze dvou dnů."},
  {"q": "The tourist boat comes every day, whatever the weather.", "options": ["True", "False"], "answer": 1, "cz": "Loď s turisty připluje každý den za každého počasí."},
  {"q": "The workers have to pay rent for the house.", "options": ["True", "False"], "answer": 1, "cz": "Pracovníci musí za dům platit nájem."},
  {"q": "There is no internet in the house.", "options": ["True", "False"], "answer": 0, "cz": "V domě není internet."},
  {"q": "Food from the mainland comes once a week.", "options": ["True", "False"], "answer": 1, "cz": "Jídlo z pevniny přiváží jednou týdně."},
  {"q": "One person can’t apply alone.", "options": ["True", "False"], "answer": 0, "cz": "Jeden člověk se sám přihlásit nemůže."},
  {"q": "Both people need a driving licence.", "options": ["True", "False"], "answer": 1, "cz": "Řidičák musí mít oba."},
  {"q": "The people of the island decide who gets the job.", "options": ["True", "False"], "answer": 0, "cz": "O tom, kdo práci dostane, rozhodují obyvatelé ostrova."},
]);
add("mat-6-swap", "Maturita: exam practice", "Maturita Part 6: the school swap shop", "Read the text. Is each sentence true or false?", [
  "It started with a pair of football boots. Fourteen-year-old Amy Cole had grown out of hers after only two months, and her mother refused to buy new ones until the spring. Amy put up a notice at school: “My boots for your bigger boots.” She got nine answers in one day. A year later the Swap Shop at Northfield School has a room of its own, six volunteers and more than four hundred visitors a month.",
  "How it works || You bring something that you don’t need any more, and the volunteers give you between one and five points for it. Then you can choose other things for the same number of points. No money is used. If you don’t find anything you like, your points are written down and you can use them later, but only until the end of the school year.",
  "What you can bring || Clothes, shoes, books, games and sports equipment. Everything has to be clean and in one piece. We can’t take electrical things, because nobody can check if they are safe, and we don’t take food. School uniforms are so popular that we always give five points for them.",
  "Opening hours || The shop is open on Tuesdays and Thursdays during the lunch break, and on the first Friday of the month it stays open until six, so that parents can come too. During exam weeks it is closed.",
  "Who can come || At first the shop was only for students of Northfield. Since January, people who live in the area have been welcome as well, but only on the long Fridays. Younger children from the primary school can come with a teacher.",
  "What happens to the rest || Things that nobody has chosen for three months go to a charity in the city. Amy is now sixteen, and next year she will leave the school. She has already found somebody who will take over from her: her younger brother. “He’s terrible at tidying up,” she says, “but he never forgets a number.” And her first boots? They came back to the shop last week. She recognised them by the green laces.",
], [
  {"q": "Amy’s mother bought her new boots straight away.", "options": ["True", "False"], "answer": 1, "cz": "Amyina máma jí hned koupila nové kopačky."},
  {"q": "You can’t buy things in the shop for money.", "options": ["True", "False"], "answer": 0, "cz": "V obchodě se nedá nakupovat za peníze."},
  {"q": "You have to use your points on the same day.", "options": ["True", "False"], "answer": 1, "cz": "Body musíš použít ještě týž den."},
  {"q": "You can bring an old lamp to the shop.", "options": ["True", "False"], "answer": 1, "cz": "Do obchodu můžeš přinést starou lampu."},
  {"q": "You get the highest number of points for a school uniform.", "options": ["True", "False"], "answer": 0, "cz": "Za školní uniformu dostaneš nejvíc bodů."},
  {"q": "The shop is open twice every week of the school year.", "options": ["True", "False"], "answer": 1, "cz": "Obchod má otevřeno dvakrát týdně po celý školní rok."},
  {"q": "People from the area can come on any Tuesday.", "options": ["True", "False"], "answer": 1, "cz": "Lidé z okolí můžou přijít kterékoli úterý."},
  {"q": "Things that nobody wants are thrown away after three months.", "options": ["True", "False"], "answer": 1, "cz": "Věci, které nikdo nechce, po třech měsících vyhodí."},
  {"q": "Amy’s brother is going to run the shop after her.", "options": ["True", "False"], "answer": 0, "cz": "Obchod po Amy povede její bratr."},
  {"q": "Amy’s old boots are in the shop again.", "options": ["True", "False"], "answer": 0, "cz": "Amyiny staré kopačky jsou zase v obchodě."},
]);
add("mat-7-translator", "Maturita: exam practice", "Maturita Part 7: the wrong phone call", "Read the text. Choose the right answer for each question.", [
  "The phone rang at ten past six on a Monday evening. I was making pancakes, so my hands were covered in flour, and I nearly didn’t answer. An old man’s voice said, “Is that you, Karin? I’ve found the photographs.” I told him that I wasn’t Karin and that he had the wrong number. He apologised three times. Then he said something I didn’t expect: “What a pity. They’re really very good photographs.”",
  "I should have put the phone down. Instead I asked him what was in them. He told me about a trip to the Baltic Sea in 1961, a borrowed motorbike and a girl who couldn’t swim. We talked for forty minutes, and my pancakes burned. When my flatmate came home, she thought there had been a fire. I had to explain that I had been talking to somebody whose name I didn’t even know.",
  "He called again the next Monday, at the same time. This time it was not a mistake. His name was Arthur, he was eighty-four, and Karin was his sister, who had changed her number without telling him. He had found the right number by then, but he said that Karin didn’t want to hear the story about the motorbike any more. I didn’t mind hearing it twice. After a month I noticed that I was buying biscuits on Mondays and sitting down by the phone at six.",
  "People sometimes ask me if I felt sorry for him. I didn’t. I had moved to the city in September, I worked at home, and there were weeks when the only person I spoke to was the man in the bakery. Arthur asked me questions that nobody else asked: what I could see from my window, what I had cooked, if I had called my mother. He never gave me advice. He just remembered everything I had told him the week before.",
  "In June I took the train to his town to meet him for the first time. I had imagined a tall man with a beard. He was small, he had no hair at all, and he was holding a sign with my name on it, although we were the only two people on the platform. He had brought the photographs. The girl who couldn’t swim was his wife. She had died the winter before he called me. “I wanted to tell somebody who didn’t know the end,” he said.",
], [
  {"q": "1. Why did the old man call the writer the first time?", "options": ["He had dialled a wrong number.", "He wanted to sell some photographs.", "He was looking for a friend.", "He had known the writer’s mother."], "answer": 0, "cz": "Proč starý pán zavolal poprvé?"},
  {"q": "2. What happened during the first call?", "options": ["There was a fire in the flat.", "The writer called the police.", "The food was spoiled.", "The writer learned the man’s name."], "answer": 2, "cz": "Co se stalo během prvního telefonátu?"},
  {"q": "3. Why did Arthur go on calling the writer and not only his sister?", "options": ["His sister had changed her number again.", "The writer had asked him to call.", "He could not find his sister’s number.", "His sister was tired of his story."], "answer": 3, "cz": "Proč Arthur dál volal autorovi, a ne jen sestře?"},
  {"q": "4. What do we learn about the writer’s life at that time?", "options": ["The writer worked in a bakery.", "The writer was often alone.", "The writer had no family.", "The writer had a lot of advice from friends."], "answer": 1, "cz": "Co se dozvíme o tehdejším životě autora?"},
  {"q": "5. What is the main idea of the story?", "options": ["A mistake can start a friendship.", "Old people should not live alone.", "You should never talk to strangers.", "Photographs are better than memories."], "answer": 0, "cz": "Co je hlavní myšlenka příběhu?"},
]);
add("mat-8-gifts", "Maturita: exam practice", "Maturita Part 8: which workshop?", "Choose the best workshop for each person. Two workshops are not needed.", [
  "A. Pottery for Two || Make a bowl or a mug with a friend. You come twice: the second time you paint what you have made, so you can take it home only after two weeks. Saturday mornings. From 15 years of age. £45 for two people.",
  "B. Quick Candles || Come alone or in a group of up to ten. In one hour you make two candles and take them with you. Every weekday evening. From 8 years of age, no adult needed. £12 a person.",
  "C. Bread Basics || Learn to bake three kinds of bread and take them home warm. The workshop takes four hours and we start at six in the morning. Sundays only. Adults only. £30 a person.",
  "D. Chocolate Lab || Make twenty chocolates in two hours. Families are welcome and children under 12 can come with a parent. Please note that we use nuts and milk in all our recipes. Saturday and Sunday afternoons. £20 a person.",
  "E. Silver Ring || Our most expensive workshop, and the one people talk about for years. You work alone with a teacher and go home with your own silver ring. Three hours, any day you like. From 18 years of age. £110.",
  "F. Repair Your Bike || Bring your own bike and learn how to look after it. Small groups, no experience needed. Wednesday evenings, two hours. From 13 years of age. £15 a person.",
  "G. Vegan Sweets || Cook five desserts without milk, eggs or nuts. Two and a half hours, Sunday afternoons. Families are welcome, and children can come from the age of six. £25 a person.",
], [
  {"q": "Tereza wants to take her two children, who are six and nine, somewhere on Sunday afternoon. The younger one can’t eat nuts, and all three of them like cooking.", "options": ["A", "B", "C", "D", "E", "F", "G"], "answer": 6, "cz": "Tereza chce vzít v neděli odpoledne někam svoje děti, kterým je šest a devět. Mladší nesmí ořechy a všichni tři rádi vaří."},
  {"q": "Filip, who is sixteen, needs a present for his mother’s birthday. It is Thursday today and the birthday is tomorrow. He has £20.", "options": ["A", "B", "C", "D", "E", "F", "G"], "answer": 1, "cz": "Filip (16) potřebuje dárek k máminým narozeninám. Dnes je čtvrtek a narozeniny jsou zítra. Má 20 liber."},
  {"q": "Hanka and her best friend are both seventeen. They want to make something that they will use every day, and they don’t mind waiting for it. They are free on Saturdays.", "options": ["A", "B", "C", "D", "E", "F", "G"], "answer": 0, "cz": "Hance a její nejlepší kamarádce je sedmnáct. Chtějí si vyrobit něco, co budou denně používat, a nevadí jim počkat. Čas mají v sobotu."},
  {"q": "Mr Dvořák gets up very early and doesn’t like sweet things. He is retired, and he would like to learn something for his own kitchen.", "options": ["A", "B", "C", "D", "E", "F", "G"], "answer": 2, "cz": "Pan Dvořák vstává velmi brzy a nemá rád sladké. Je v důchodu a rád by se naučil něco do vlastní kuchyně."},
  {"q": "Olga’s friends have collected £120 for her thirtieth birthday. They want to give her something special that she can do by herself.", "options": ["A", "B", "C", "D", "E", "F", "G"], "answer": 4, "cz": "Olžini přátelé vybrali 120 liber k jejím třicátým narozeninám. Chtějí jí dát něco výjimečného, co může dělat sama."},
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
add("mat-5-town", "Maturita: exam practice", "Maturita Part 5: five texts about a town", "Read the five texts. Choose the right answer for each question.", [
  "The Yellow Bench || Three years ago Jitka Malá, a nurse from a small Moravian town, painted an old bench yellow and wrote one sentence on it: “Sit here if you don’t mind a chat.” She had noticed that many of her patients came to the doctor’s mostly to talk to somebody. At first people only laughed at the bench and took photos. Then a retired teacher sat down, and a student joined him. Now the bench is hardly ever empty. The town wanted to buy five more, but Jitka asked them not to. “One is enough,” she says. “That way you always know where to go.”",
  "Notice for everybody living in Lipová Street || On Thursday 14 May there will be no water in your street from 8 a.m. to 3 p.m. A lorry with drinking water will stand in front of the school. Please bring your own bottles, because we can’t give you any. We would also like to ask you not to park in the street from Wednesday evening, so that our machines can get to the pipes. Cars that are still there on Thursday morning will be moved to the car park behind the sports hall, and you will have to pay for it. If it rains, the work will be done a week later.",
  "From: Filip || Hi Nela, thanks for the invitation! I’d love to come on Saturday. I know you said I didn’t have to bring anything, but I’m going to make that potato salad you liked last time. There’s one small problem. My cousin is staying with us this weekend, and I can’t leave him at home alone. He’s thirteen, he’s quiet and he eats nearly everything. Would it be OK if he came too? If not, don’t worry, I’ll just come for coffee on Sunday instead. Let me know by Friday, please, so I know how many potatoes to buy.",
  "The cinema Svět was built in 1936, and it still has only one screen. When two big cinemas opened at the shopping centre, everybody thought that Svět would close. It nearly did. What saved it was not new technology or cheaper tickets. The owner, Pavel Hora, asked his visitors to choose the films themselves. Every month they vote online, and the three films with the most votes are shown. Before each film somebody from the audience says in two minutes why they voted for it. “I have seen films that I would never have chosen,” Pavel laughs, “and most of them were better than mine.”",
  "I’ve been running the town’s lost property office for eleven years. People think I spend my days with umbrellas and gloves, and it’s true that we get about two hundred umbrellas a year. But we have also had a wedding dress, a bag of onions and a tortoise. The tortoise was collected the same day. The wedding dress has been here since 2019. What surprises me most is not what people lose. It’s how few of them come and ask. They’re sure that nobody would bring their phone or wallet here, so they don’t even call. In fact, four out of five wallets come to us with the money still inside.",
], [
  {"q": "Why doesn’t Jitka want more yellow benches?", "options": ["She thinks the town should save the money.", "People should know exactly where they can meet.", "Most people only take photos of the bench.", "She has no time to paint them."], "answer": 1, "cz": "Proč Jitka nechce víc žlutých laviček?"},
  {"q": "What do people in Lipová Street have to do before Thursday morning?", "options": ["get drinking water at the school", "buy water in bottles", "pay for the car park", "move their cars"], "answer": 3, "cz": "Co musí lidé z Lipové ulice udělat do čtvrtka ráno?"},
  {"q": "Why is Filip writing to Nela?", "options": ["to ask if he can bring somebody", "to say that he can’t come on Saturday", "to ask for a recipe", "to invite her for coffee"], "answer": 0, "cz": "Proč Filip píše Nele?"},
  {"q": "What is the best title for this text?", "options": ["New Cinemas Open at the Shopping Centre", "How to Make a Film in Two Minutes", "The Cinema Where Visitors Choose", "Cheaper Tickets Save an Old Cinema"], "answer": 2, "cz": "Jaký je nejlepší název pro tenhle text?"},
  {"q": "What surprises the writer most?", "options": ["that people lose strange things", "that many people don’t try to find their things", "that somebody forgot a wedding dress", "that wallets come back without money"], "answer": 1, "cz": "Co autora překvapuje nejvíc?"},
]);
add("mat-5-school", "Maturita: exam practice", "Maturita Part 5: five texts about school", "Read the five texts. Choose the right answer for each question.", [
  "Lessons Start Later || Since September, the first lesson at Oakfield School has started at 9:15 instead of 8:00. The idea didn’t come from the students, as many parents thought. It was the maths teacher, Mr Patel, who noticed that the results of his morning tests were always worse than those after lunch. The school agreed to try it for three months. The results got a little better, but something else changed much more: students stopped being late. In January the parents voted, and the new time is going to stay. Only the bus company isn’t happy, because it has to run one more bus every morning.",
  "School trip to Kraków, 10 to 12 June || The price is 3,900 CZK. It includes the coach, two nights in a hostel and breakfasts. Please bring the money to the school office by 15 May. Lunches and dinners are not included, so take about 150 zlotys with you. You will also need your identity card: last year two students had to stay at home because they remembered it only at the coach. If you are under 15, your parents must sign the form on the back of this page. The coach leaves at 6:30 from the car park, not from the school gate, because the street is being repaired.",
  "When I was fourteen, I failed a geography test and wrote a fake mark into my notebook. My father looked at it, said “Well done” and took me for an ice cream. I felt terrible the whole evening. The next morning I told him everything. I expected him to shout, but he only said that he had known from the start, because I had written the date wrong. “I wanted to see how long the ice cream would taste good,” he said. I have been a teacher for twenty years now. When one of my pupils lies to me, I always think of that ice cream first.",
  "Looking for a language partner || My name is Aiko, I’m 22 and I came to Olomouc in September to study music. I can already order food and buy a ticket in Czech, but when people talk to me at normal speed, I’m lost. I’m not looking for a teacher, because I have lessons at the university twice a week. I’d like to meet somebody who would just talk to me in Czech for an hour over a cup of tea. In return, I can teach you Japanese, or I can help you with the piano. I’m free on weekdays after six, never at weekends. Write to me, please. In easy Czech!",
  "Our school canteen used to throw away forty kilos of food every day. The students in the eco club weighed it for a month and made a poster, but nothing changed. Then they tried something different. They asked the cooks to put smaller portions on the plates and to let everybody come back for more. Nobody had to eat less than before. After two weeks the forty kilos became eleven. The cooks were worried at first that they would have more work, but now they say it’s the other way round: there are fewer dirty plates to clean. Two other schools have already asked us how we did it.",
], [
  {"q": "What was the biggest change after the lessons started to begin later?", "options": ["Students got much better marks.", "Parents were angry with the school.", "Students came to school on time.", "There were fewer buses in the morning."], "answer": 2, "cz": "Jaká byla největší změna, když začalo vyučování později?"},
  {"q": "What does the price of the trip include?", "options": ["transport and a place to sleep", "three meals a day", "150 zlotys for each student", "a new identity card"], "answer": 0, "cz": "Co je zahrnuté v ceně výletu?"},
  {"q": "How did the father know that the mark wasn’t real?", "options": ["The teacher had called him.", "The boy or girl told him in the evening.", "He saw it on the child’s face.", "There was a mistake in the notebook."], "answer": 3, "cz": "Jak otec poznal, že známka není pravá?"},
  {"q": "What does Aiko need?", "options": ["a teacher of Czech grammar", "somebody to talk to in Czech", "a person who plays the piano", "a friend for the weekends"], "answer": 1, "cz": "Co Aiko potřebuje?"},
  {"q": "How did the school save so much food?", "options": ["The students ate less than before.", "The eco club made a poster.", "Students started with less food and could get more.", "The cooks stopped cooking some meals."], "answer": 2, "cz": "Jak škola ušetřila tolik jídla?"},
]);
add("mat-5-travel", "Maturita: exam practice", "Maturita Part 5: five texts from the road", "Read the five texts. Choose the right answer for each question.", [
  "Good morning, this is your driver. || We are going to arrive in Vienna about fifty minutes late, and I’m sorry about that. There was no traffic jam, as you could see. I had to wait at the border because one passenger couldn’t find his passport. It was in his shoe in the end. Passengers who are going on to Budapest don’t have to hurry: the coach will wait for you at platform 4. If you have a ticket for a different company, please talk to me when we stop, and I’ll write you a note about the delay. Hot drinks are free from now on.",
  "The Man Who Walks to Work || Every working day Oldřich Kalina leaves home at five and walks fourteen kilometres to the factory where he works. He isn’t training for a race, and he has a driving licence and a car. Ten years ago his car broke down in the middle of winter, and the repair took three weeks. During that time he found out that he slept better and that his back had stopped hurting. When the car was ready, he gave it to his daughter. In the evening he takes the bus. “I’m not crazy,” he says. “I do it only once a day.”",
  "Review: Hotel Panorama, 2 stars out of 5 || Let me start with the good things. The room was clean, the breakfast was excellent and the people at reception were very kind. The photos on the website are real too. What the website doesn’t tell you is that there is a music club on the ground floor. It’s open till four in the morning, every night except Monday. I asked for a different room, and I got one on the top floor, but I could still feel the music in my bed. If you’re young and you want to dance, you’ll love this place. I had come to sleep.",
  "How to pack for a week in one small bag || Most people start with the question “What could I need?”, and that is the mistake. The answer is always: everything. Ask yourself instead what you wore on the last trip, and leave the rest at home. Put heavy things at the bottom. Roll your clothes, don’t fold them. Wear your biggest shoes on the journey. And don’t take a whole bottle of shampoo for five days. One more piece of advice: pack the bag two days before you leave and carry it around the flat for ten minutes. You’ll be surprised how many things you’ll want to take out.",
  "Two summers ago my sister and I got lost in the mountains in Slovakia. We had a map, but we had left it on the table in our cottage. We had a phone with no signal. It was getting dark when we met an old woman with a basket of mushrooms. She didn’t tell us the way. She said, “Come on,” and walked with us for two hours, although her own village was on the other side of the hill. At the cottage we wanted to give her some money. She got angry, took one apple from our table and left. We still don’t know her name.",
], [
  {"q": "Why is the coach late?", "options": ["A passenger had a problem with a document.", "There were too many cars on the road.", "The driver stopped to buy hot drinks.", "It waited for the coach to Budapest."], "answer": 0, "cz": "Proč má autobus zpoždění?"},
  {"q": "Why did Oldřich start walking to work?", "options": ["He wanted to get ready for a race.", "He lost his driving licence.", "He didn’t have his car for some time.", "A doctor told him to do it."], "answer": 2, "cz": "Proč začal Oldřich chodit do práce pěšky?"},
  {"q": "What was the writer’s problem with the hotel?", "options": ["The photos on the website weren’t true.", "The staff didn’t want to help.", "The breakfast wasn’t good.", "It was too noisy at night."], "answer": 3, "cz": "Co autorovi na hotelu vadilo?"},
  {"q": "What does the writer say you should do before a trip?", "options": ["think of everything that could happen", "try how heavy your bag is", "buy bigger shoes", "fold your clothes carefully"], "answer": 1, "cz": "Co máš podle autora udělat před cestou?"},
  {"q": "What did the old woman do?", "options": ["She showed them the way on a map.", "She took money for her help.", "She went all the way to the cottage with them.", "She let them sleep in her house."], "answer": 2, "cz": "Co ta stará paní udělala?"},
]);
add("mat-6-farm", "Maturita: exam practice", "Maturita Part 6: a week on a farm", "Read the text. Is each sentence true or false?", [
  "Hill Farm is a working farm where families can spend a week and help with the animals. It has belonged to the Price family since 1921. Ten years ago they wanted to sell it, because milk was so cheap that they were losing money. Their son Owen, who was still at school then, suggested that they should open it to visitors. Today the farm earns more from guests than from milk.",
  "Six families can stay here at the same time, each in its own wooden house. The houses have a kitchen and a bathroom, but there is no television and the internet works only in the main building. “Some guests are a bit nervous on the first day,” says Owen. “By Wednesday nobody asks about it.”",
  "The day starts early. At half past six you can help to feed the animals, but nobody will wake you up if you prefer to sleep. Children under eight must have an adult with them. Milking the cows is done by a machine, and guests can only watch. There is one goat, though, called Mrs Brown, that everybody may try to milk by hand.",
  "After lunch guests are free. Most of them go to the river, which is ten minutes away on foot. Horse riding is possible on Tuesdays and Fridays. It isn’t included in the price, and you have to book it on the day you arrive. On Thursday evening there is a fire in the garden, and everybody brings something to eat.",
  "A week costs £640 for a family of four. In May and September you pay a quarter less. The farm is closed from November to March, except for the week between Christmas and New Year. You can’t bring your dog, because the sheep would be afraid of it. If you want to come in July or August, book at least six months before.",
], [
  {"q": "It was Owen’s idea to invite guests to the farm.", "options": ["True", "False"], "answer": 0, "cz": "Zvát na farmu hosty byl Owenův nápad."},
  {"q": "The farm makes more money from guests than from milk.", "options": ["True", "False"], "answer": 0, "cz": "Farma vydělává víc na hostech než na mléce."},
  {"q": "You can’t use the internet in the wooden houses.", "options": ["True", "False"], "answer": 0, "cz": "V dřevěných domcích se nedá používat internet."},
  {"q": "All guests have to get up before seven.", "options": ["True", "False"], "answer": 1, "cz": "Všichni hosté musí vstávat před sedmou."},
  {"q": "A seven-year-old can’t feed the animals alone.", "options": ["True", "False"], "answer": 0, "cz": "Sedmileté dítě nemůže krmit zvířata samo."},
  {"q": "Guests can try to milk the cows.", "options": ["True", "False"], "answer": 1, "cz": "Hosté si můžou zkusit podojit krávy."},
  {"q": "Horse riding is included in the price.", "options": ["True", "False"], "answer": 1, "cz": "Jízda na koni je v ceně."},
  {"q": "Guests take their own food to the fire on Thursday.", "options": ["True", "False"], "answer": 0, "cz": "Na čtvrteční oheň si hosté nosí vlastní jídlo."},
  {"q": "A family of four pays £480 for a week in May.", "options": ["True", "False"], "answer": 0, "cz": "Čtyřčlenná rodina zaplatí v květnu za týden 480 liber."},
  {"q": "You can’t stay at the farm at any time in winter.", "options": ["True", "False"], "answer": 1, "cz": "V zimě se na farmě nedá bydlet vůbec nikdy."},
]);
add("mat-6-ferry", "Maturita: exam practice", "Maturita Part 6: the school on a ship", "Read the text. Is each sentence true or false?", [
  "Every September, the Aurora leaves the Norwegian town of Bergen with forty students, nine teachers and a crew of sixteen. For the next eight months it is their school and their home. The ship was built in 1931 to carry fruit. It was empty for almost twenty years before a group of teachers bought it in 1998.",
  "The students are between 16 and 18 years old and they come from eleven countries. They don’t need to know anything about ships. What they do need is good English, because all the lessons are in it, and a letter in which they explain why they want to come. The teachers say that the letter is more important to them than school marks.",
  "Lessons take place only when the sea is calm. When it isn’t, nobody can write, so they are moved to the weekend. Each student also works on the ship for four hours a day. They cook, clean, wash clothes and help the crew with the sails. Everybody has to do everything, and nobody can choose.",
  "“The hardest thing wasn’t the work or the storms,” says Milena, who came back last April. “It was living with the same people all the time. When you’re angry with somebody, you can’t go for a walk. So you have to talk about it.” She shared a cabin with five other girls, and they still write to each other every week.",
  "Phones are kept in a locked box. The students get them back for two hours every Sunday, if there is a signal. The families can follow the ship on a map on the internet. In the winter the Aurora sails to the Caribbean, where the students spend two weeks with local families. A year on the ship isn’t cheap, but one student in four pays nothing. The school collects the money for them from companies.",
], [
  {"q": "The Aurora was built as a school.", "options": ["True", "False"], "answer": 1, "cz": "Aurora byla postavená jako škola."},
  {"q": "The ship wasn’t used for many years.", "options": ["True", "False"], "answer": 0, "cz": "Loď se mnoho let nepoužívala."},
  {"q": "Students must have some experience with sailing.", "options": ["True", "False"], "answer": 1, "cz": "Studenti musí mít zkušenosti s plachtěním."},
  {"q": "A good letter can help you more than good marks.", "options": ["True", "False"], "answer": 0, "cz": "Dobrý dopis ti pomůže víc než dobré známky."},
  {"q": "Students sometimes have lessons on Saturday or Sunday.", "options": ["True", "False"], "answer": 0, "cz": "Studenti mají někdy vyučování i v sobotu nebo v neděli."},
  {"q": "Each student chooses one job and does it all year.", "options": ["True", "False"], "answer": 1, "cz": "Každý student si vybere jednu práci a dělá ji celý rok."},
  {"q": "For Milena, bad weather was the most difficult thing.", "options": ["True", "False"], "answer": 1, "cz": "Pro Milenu bylo nejtěžší špatné počasí."},
  {"q": "There were six girls in Milena’s cabin.", "options": ["True", "False"], "answer": 0, "cz": "V Milenině kajutě bylo šest dívek."},
  {"q": "Students can call home every evening.", "options": ["True", "False"], "answer": 1, "cz": "Studenti můžou každý večer volat domů."},
  {"q": "Ten of the forty students don’t pay for the year.", "options": ["True", "False"], "answer": 0, "cz": "Deset ze čtyřiceti studentů za rok neplatí."},
]);
add("mat-6-market", "Maturita: exam practice", "Maturita Part 6: the night market", "Read the text. Is each sentence true or false?", [
  "On the last Friday of every month from April to October, the old tram station in Brook Street turns into a night market. It opens at six in the evening and closes at midnight. About eighty people sell food, clothes, books and things they have made. The first market, in 2014, had only nine sellers, and it rained the whole night.",
  "The market was started by Tomás Silva, who had come to the city from Portugal to work as a tram driver. When the station closed, he was offered a job in an office. He said no. “I knew every corner of that building,” he says. “I didn’t want it to become a car park.” He wrote to the mayor four times before he got an answer.",
  "Anybody can sell here, but there are two rules. You can’t sell anything that was made in a factory, unless it is second-hand. And you have to be at your table yourself: you can’t pay somebody to stand there for you. A table costs £15 for the night. Students who sell their own work get it for free, but only for their first three markets.",
  "You don’t pay to get in. Bring cash, though, because many sellers don’t take cards, and the nearest cash machine is a kilometre away. Plates and glasses are not thrown away. You pay £2 for each and get the money back when you return it. Last year only thirty glasses disappeared out of nine thousand.",
  "From eight o’clock there is live music on an old tram. The musicians are not paid, but they can sell their records. At ten the music stops, because people who live nearby want to sleep. Parking in Brook Street isn’t possible on market nights. Visitors with a market stamp on their hand can go home by tram number 6 for free.",
], [
  {"q": "You can visit the market in July.", "options": ["True", "False"], "answer": 0, "cz": "Na trh se dá jít v červenci."},
  {"q": "The first market was bigger than the market today.", "options": ["True", "False"], "answer": 1, "cz": "První trh byl větší než ten dnešní."},
  {"q": "Tomás worked in an office after the station closed.", "options": ["True", "False"], "answer": 1, "cz": "Když se stanice zavřela, pracoval Tomás v kanceláři."},
  {"q": "The mayor didn’t answer Tomás’s first letter.", "options": ["True", "False"], "answer": 0, "cz": "Na Tomásův první dopis starosta neodpověděl."},
  {"q": "You can sell an old factory-made coat there.", "options": ["True", "False"], "answer": 0, "cz": "Dá se tam prodávat starý kabát vyrobený v továrně."},
  {"q": "A student never pays for a table.", "options": ["True", "False"], "answer": 1, "cz": "Studenti za stůl nikdy neplatí."},
  {"q": "It’s a good idea to take cash with you.", "options": ["True", "False"], "answer": 0, "cz": "Je dobré vzít si s sebou hotovost."},
  {"q": "You lose £2 if you don’t return your glass.", "options": ["True", "False"], "answer": 0, "cz": "Když nevrátíš skleničku, přijdeš o dvě libry."},
  {"q": "The music goes on until the market closes.", "options": ["True", "False"], "answer": 1, "cz": "Hudba hraje, dokud trh nezavře."},
  {"q": "All the trams in the city are free on market nights.", "options": ["True", "False"], "answer": 1, "cz": "Při trzích jsou všechny tramvaje ve městě zdarma."},
]);
add("mat-7-letters", "Maturita: exam practice", "Maturita Part 7: letters to a stranger", "Read the text. Choose the right answer for each question.", [
  "I started to work as a postwoman the summer after I left school. It was supposed to be for three months. My plan was to save some money and then study in Prague, where my best friend already had a room for us. I didn’t think much about the letters I was carrying. I thought about my feet, which hurt, and about the dogs.",
  "One of the houses on my way belonged to Mr Urban. He was over eighty and he lived alone. Every morning he stood at the gate, although there was hardly ever anything for him except bills. He never complained. He just said, “Maybe tomorrow,” and went back in. After a few weeks I found out that I was walking slower and slower as I came to his street, because I hated that moment.",
  "So one evening I wrote him a postcard. I didn’t sign it, of course. I wrote about a walk by the river and about a heron I had seen there. The next morning he read it in front of me, twice. “Somebody has made a mistake,” he said, “but it’s a nice mistake.” I wrote another one the week after. And then another one. I wrote about small things: a film, a broken umbrella, my grandmother’s soup.",
  "In September I should have gone to Prague. I told my friend that I needed one more month, and she was so angry that she didn’t speak to me until Christmas. My parents thought that I was afraid of the big city. Perhaps I was, a little. But mostly I had found out that I liked knowing people by their gates, their dogs and their handwriting. I stayed, and I’ve never been sorry.",
  "Mr Urban died five years later. His daughter came to the post office and asked for me. She gave me a box. All my postcards were in it, more than two hundred of them, and on top there was an envelope with my name. “Dear Alena,” it said, “I knew it from the second one. You write your sevens in the same way on the parcels. I didn’t tell you, because I was afraid that you would stop.” I’m fifty-one now. I still have the box, and every new postman in our town gets that story from me on the first day.",
], [
  {"q": "Why did Alena take the job?", "options": ["She wanted to stay in her town.", "She needed money for her studies.", "Her best friend worked at the post office.", "She loved writing and reading letters."], "answer": 1, "cz": "Proč Alena tu práci vzala?"},
  {"q": "Why did Alena walk slowly when she came to Mr Urban’s street?", "options": ["Her feet hurt at the end of the day.", "She was afraid of his dog.", "He always wanted to talk for a long time.", "She didn’t like to disappoint him."], "answer": 3, "cz": "Proč Alena zpomalovala, když přicházela do ulice pana Urbana?"},
  {"q": "What did Mr Urban say about the first postcard?", "options": ["It was for somebody else.", "It was from his daughter.", "It was from Alena.", "It made him sad."], "answer": 0, "cz": "Co řekl pan Urban o první pohlednici?"},
  {"q": "Why didn’t Alena go to Prague?", "options": ["Her friend had changed her mind.", "Her parents didn’t want her to go.", "She enjoyed her work and the people she met.", "She had to look after Mr Urban."], "answer": 2, "cz": "Proč Alena neodjela do Prahy?"},
  {"q": "What do we learn at the end of the story?", "options": ["Mr Urban never knew who wrote to him.", "Mr Urban recognised Alena’s handwriting.", "Alena stopped writing when he found out.", "The daughter had written some of the postcards."], "answer": 1, "cz": "Co se dozvíme na konci příběhu?"},
]);
add("mat-8-rooms", "Maturita: exam practice", "Maturita Part 8: a room to rent", "Choose the best room for each person. Two rooms are not needed.", [
  "A. Park Street. A small, quiet room in a house with an older lady. No visitors after 9 p.m. and no pets. Dinner is included. 6,500 CZK a month.",
  "B. Station Road. A big room for two in a flat with three other students. Two beds, two desks, a shared kitchen. Five minutes from the university. 9,000 CZK for the room. From October to June.",
  "C. Mill Lane. A room with its own bathroom and a door to the garden. Dogs and cats are welcome. Forty minutes from the centre by bus. 7,000 CZK.",
  "D. Old Square. A modern room in the centre with everything you need, from towels to a coffee machine. You can stay for one week or longer. 4,000 CZK a week.",
  "E. Hill View. A cheap room on the fifth floor without a lift. Shared bathroom, slow internet. Free from tomorrow. 4,200 CZK a month.",
  "F. River House. A room in a flat where three musicians live. They practise every day until 10 p.m., and you can use their piano. 5,500 CZK. At least one year.",
  "G. School Street. A sunny room on the ground floor, no stairs, with a wide door and a big bathroom. Parking in front of the house. 8,000 CZK.",
], [
  {"q": "Marek has come to the city for three weeks to work on a project. He wants to live in the centre and doesn’t want to buy anything for the room.", "options": ["A", "B", "C", "D", "E", "F", "G"], "answer": 3, "cz": "Marek přijel na tři týdny kvůli projektu. Chce bydlet v centru a nechce si nic kupovat."},
  {"q": "Hana and her sister start university in October. They would like to live together, pay less than 5,000 CZK each and walk to school.", "options": ["A", "B", "C", "D", "E", "F", "G"], "answer": 1, "cz": "Hana se sestrou jdou v říjnu na univerzitu. Chtějí bydlet spolu, platit každá pod 5 000 Kč a chodit do školy pěšky."},
  {"q": "Viktor broke his leg and can’t climb stairs for a few months. He still drives to work every day.", "options": ["A", "B", "C", "D", "E", "F", "G"], "answer": 6, "cz": "Viktor si zlomil nohu a pár měsíců nemůže chodit do schodů. Do práce pořád jezdí autem."},
  {"q": "Lenka would never leave her old dog. She works from home, so she doesn’t mind living far from the centre.", "options": ["A", "B", "C", "D", "E", "F", "G"], "answer": 2, "cz": "Lenka by nikdy neopustila svého starého psa. Pracuje z domova, a tak jí nevadí bydlet daleko od centra."},
  {"q": "Tomáš wants to study for his exams in peace. He can’t cook at all, and he goes to bed early.", "options": ["A", "B", "C", "D", "E", "F", "G"], "answer": 0, "cz": "Tomáš se chce v klidu učit na zkoušky. Vůbec neumí vařit a chodí brzy spát."},
]);
add("mat-8-presents", "Maturita: exam practice", "Maturita Part 8: a present for somebody", "Choose the best present for each person. Two presents are not needed.", [
  "A. Cooking Class for Two. Learn to make five Italian dishes. Saturday mornings, three hours. All the food is included, also without meat.",
  "B. Star Night. A guide with a telescope shows you the sky from a hill outside the town. Starts at 10 p.m. Only for people over 12. Warm clothes needed.",
  "C. Balloon Flight. One hour in the air, early in the morning. You have to stand the whole time. Not for people who are afraid of heights.",
  "D. Photo Walk. A photographer teaches you to take better pictures with your phone. Sunday afternoon, two hours in the old town. You don’t need a camera.",
  "E. Book Box. Every month for half a year, a new novel comes to your door. Just tell us what you like to read.",
  "F. Climbing Wall. Ten visits, any day you like. Shoes can be borrowed. Children under 10 only with an adult.",
  "G. Afternoon Tea Concert. Classical music, cakes and a comfortable chair. Wednesdays at 3 p.m. There is a lift.",
], [
  {"q": "Grandma is 82 and she loves music. She can’t stand for long, and she doesn’t like to go out in the evening.", "options": ["A", "B", "C", "D", "E", "F", "G"], "answer": 6, "cz": "Babičce je 82 a miluje hudbu. Nevydrží dlouho stát a večer nerada chodí ven."},
  {"q": "Adam is ill and has to stay at home until summer. He is bored, and he has already read all the books in the house.", "options": ["A", "B", "C", "D", "E", "F", "G"], "answer": 4, "cz": "Adam je nemocný a do léta musí zůstat doma. Nudí se a všechny knížky v domě už přečetl."},
  {"q": "Klára takes hundreds of photos of her friends, but she isn’t happy with them. She is free only at weekends, and she gets up late.", "options": ["A", "B", "C", "D", "E", "F", "G"], "answer": 3, "cz": "Klára fotí stovky fotek kamarádů, ale není s nimi spokojená. Má volno jen o víkendu a vstává pozdě."},
  {"q": "Mum and Dad want to do something new together. They don’t eat meat, and Dad is afraid of heights.", "options": ["A", "B", "C", "D", "E", "F", "G"], "answer": 0, "cz": "Máma s tátou chtějí společně zkusit něco nového. Nejedí maso a táta se bojí výšek."},
  {"q": "Šimon is nine, and he can’t sit still. His father would like to do some sport with him, but he works on different days every week.", "options": ["A", "B", "C", "D", "E", "F", "G"], "answer": 5, "cz": "Šimonovi je devět a neposedí. Táta by s ním rád sportoval, ale každý týden pracuje v jiné dny."},
]);
add("mat-8-volunteers", "Maturita: exam practice", "Maturita Part 8: who can help where?", "Choose the best place to help for each person. Two places are not needed.", [
  "A. Animal Home. Walk our dogs, rain or shine. Any morning from 7 to 9. You must be over 15.",
  "B. Reading Friends. Read aloud to children in the library. Tuesdays at 4 p.m. You should enjoy being with small children.",
  "C. Food Bank. Carry heavy boxes from the lorry to the shop. Fridays from 2 p.m. You have to be strong, and over 18.",
  "D. Tea and Talk. Visit older people who live alone and chat with them. Once a week, you choose the day. A driving licence is an advantage.",
  "E. Green Saturday. Plant trees and clean the river. One Saturday a month. Families with children are welcome.",
  "F. Help Line. Answer phone calls from people who need advice. Evenings and nights. You get a three-month course first.",
  "G. Website Team. Help us with our website and photos. You can do it from home, at any time. Experience with computers is needed.",
], [
  {"q": "Roman is nineteen. He loves being outside and gets up at six. He works every afternoon, and at weekends he plays football.", "options": ["A", "B", "C", "D", "E", "F", "G"], "answer": 0, "cz": "Romanovi je devatenáct. Je rád venku a vstává v šest. Každé odpoledne pracuje a o víkendu hraje fotbal."},
  {"q": "The Dvořáks want to do something useful together with their two little daughters. They work and go to school from Monday to Friday.", "options": ["A", "B", "C", "D", "E", "F", "G"], "answer": 4, "cz": "Dvořákovi chtějí dělat něco užitečného společně se dvěma malými dcerami. Od pondělí do pátku jsou v práci a ve škole."},
  {"q": "Irena has a small baby, so she can’t leave the house much. She used to make websites for a living.", "options": ["A", "B", "C", "D", "E", "F", "G"], "answer": 6, "cz": "Irena má malé miminko, a tak nemůže moc z domu. Dřív se živila tvorbou webů."},
  {"q": "Mr Beneš has just retired. He misses talking to people of his own age, and he likes driving. Every week he is free on a different day.", "options": ["A", "B", "C", "D", "E", "F", "G"], "answer": 3, "cz": "Pan Beneš šel právě do důchodu. Chybí mu povídání s lidmi jeho věku a rád řídí. Každý týden má volno jiný den."},
  {"q": "Petra wants to be a teacher at a primary school. She is sixteen, and she has time only on Tuesday and Thursday afternoons.", "options": ["A", "B", "C", "D", "E", "F", "G"], "answer": 1, "cz": "Petra chce učit na prvním stupni. Je jí šestnáct a čas má jen v úterý a ve čtvrtek odpoledne."},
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
add("b1s-r2-clubs", "B1 Preliminary for Schools", "For Schools, Part 2: choosing an after-school club", "Choose the best club for each student. Three clubs are not needed.", [
  "A. Robot Makers. Mondays after school. Build and program small robots in teams. Some experience of coding is useful.",
  "B. Green Team. Friday lunchtimes. Look after the school garden and learn to grow vegetables. All welcome.",
  "C. Comic Studio. Thursdays after school. Draw your own stories with a real illustrator. No need to be good at art.",
  "D. Morning Runners. Tuesdays and Thursdays before lessons. Get fit for the city race in May.",
  "E. Debate Society. Wednesdays after school. Practise speaking and arguing your point. Ages 14 and up.",
  "F. Code Start. Wednesdays after school. Make your first game. For people who have never programmed.",
  "G. Choir. Monday lunchtimes. Sing in the winter concert. You need to attend every week.",
  "H. Film Fans. Thursdays after school. Watch and discuss films from around the world.",
], [
  {"q": "Ella is 15 and wants to feel less nervous when she speaks in front of people.", "options": ["A", "B", "C", "D", "E", "F", "G", "H"], "answer": 4, "cz": "Elle je 15 a chce se míň bát mluvit před lidmi."},
  {"q": "Sam would love to make a computer game but has no idea how to begin.", "options": ["A", "B", "C", "D", "E", "F", "G", "H"], "answer": 5, "cz": "Sam by chtěl vyrobit hru, ale neví, jak začít."},
  {"q": "Nina likes being outdoors and is only free at lunchtime on Fridays.", "options": ["A", "B", "C", "D", "E", "F", "G", "H"], "answer": 1, "cz": "Nina je ráda venku a volno má jen v pátek o obědě."},
  {"q": "Oliver wants to tell stories in pictures, although he thinks he draws badly.", "options": ["A", "B", "C", "D", "E", "F", "G", "H"], "answer": 2, "cz": "Oliver chce vyprávět v obrázcích, i když si myslí, že kreslí špatně."},
  {"q": "Jack wants to be fitter before a race in spring and can get up early.", "options": ["A", "B", "C", "D", "E", "F", "G", "H"], "answer": 3, "cz": "Jack chce před jarním závodem zesílit a může vstávat brzy."},
]);
add("b1s-r3-dog", "B1 Preliminary for Schools", "For Schools, Part 3: the dog at our school", "Read the text. Choose the right answer for each question.", [
  "Our school has had a dog since September. His name is Biscuit, he is three years old and he belongs to Ms Novak, who teaches English. When she first told us, I thought it was a joke. I had been bitten by a dog when I was seven, and I was not looking forward to meeting him.",
  "Biscuit does not do much. He sleeps under the desk, he drinks water very noisily and sometimes he sighs in the middle of a test. The rules are strict: you never wake him, you never feed him and only two people can stroke him at once.",
  "For a month I sat as far from him as I could. Then one afternoon I had to read my essay aloud, which I hate. My voice was shaking. Halfway through, something warm lay down on my foot. I was so busy not moving that I forgot to be afraid of the class.",
  "I am still not a dog person. I do not want one at home, and big dogs in the street make me cross the road. But on Tuesdays and Thursdays, when Biscuit is in, I choose the seat next to the desk.",
], [
  {"q": "How did the writer feel when they heard about the dog?", "options": ["excited", "worried", "proud", "bored"], "answer": 1, "cz": "Jak se autor cítil, když se o psovi dozvěděl?"},
  {"q": "Which is one of the rules about Biscuit?", "options": ["Nobody may touch him.", "Students take turns to feed him.", "He must not be woken up.", "He stays away during tests."], "answer": 2, "cz": "Které pravidlo o psovi platí?"},
  {"q": "What happened when the writer read the essay?", "options": ["The dog barked at the class.", "The dog helped the writer to stop thinking about fear.", "The writer had to stop reading.", "The teacher moved the dog."], "answer": 1, "cz": "Co se stalo při čtení slohu?"},
  {"q": "What is the writer’s opinion of dogs now?", "options": ["They want a dog at home.", "They like all dogs.", "They are still careful with dogs but like Biscuit.", "Nothing has changed at all."], "answer": 2, "cz": "Co si autor myslí o psech teď?"},
  {"q": "What would be a good title for the text?", "options": ["How to train a school dog", "A warm surprise", "Why dogs should stay at home", "My first pet"], "answer": 1, "cz": "Jaký by byl dobrý název?"},
]);
add("b1s-r4-bake", "B1 Preliminary for Schools", "For Schools, Part 4: the cake sale", "Five sentences are missing from the text. Choose the right sentence for each gap. Three are not needed.", [
  "Our class needed money for a trip to the mountains. We decided to hold a cake sale. (1) ___",
  "I offered to make chocolate brownies. (2) ___ The first ones came out as hard as stones.",
  "My grandmother saw them and tried not to laugh. (3) ___ This time they were soft in the middle.",
  "On the day of the sale we put our table next to the school gate. (4) ___ By ten o’clock everything had gone.",
  "We counted the money twice. (5) ___ Now we are planning a second sale for the bus.",
  "The missing sentences:",
  "A. She showed me how to take them out of the oven earlier.",
  "B. The only problem was that none of us could really cook.",
  "C. I had watched a video, so I thought it would be easy.",
  "D. Parents and teachers stopped there on their way in.",
  "E. It was enough for the hotel, but not for the travel.",
  "F. The mountains are about two hundred kilometres away.",
  "G. My brother does not like chocolate.",
  "H. The school gate is painted green.",
], [
  {"q": "Which sentence fits gap (1)?", "options": ["A", "B", "C", "D", "E", "F", "G", "H"], "answer": 1, "cz": "Která věta patří do mezery (1)?"},
  {"q": "Which sentence fits gap (2)?", "options": ["A", "B", "C", "D", "E", "F", "G", "H"], "answer": 2, "cz": "Která věta patří do mezery (2)?"},
  {"q": "Which sentence fits gap (3)?", "options": ["A", "B", "C", "D", "E", "F", "G", "H"], "answer": 0, "cz": "Která věta patří do mezery (3)?"},
  {"q": "Which sentence fits gap (4)?", "options": ["A", "B", "C", "D", "E", "F", "G", "H"], "answer": 3, "cz": "Která věta patří do mezery (4)?"},
  {"q": "Which sentence fits gap (5)?", "options": ["A", "B", "C", "D", "E", "F", "G", "H"], "answer": 4, "cz": "Která věta patří do mezery (5)?"},
]);
add("b2s-r5-phonefree", "B2 First for Schools", "For Schools, Part 5: a year without phones in class", "Read the text. Choose the right answer for each question.", [
  "When our head teacher announced that phones would be locked away from eight until three, the reaction was what you would expect. There was a petition. I signed it twice, once under my own name and once under my cousin’s, who goes to a different school. It seemed obvious to me that adults who checked their messages at traffic lights had no business lecturing us about attention.",
  "The first week was strange rather than terrible. People kept touching their pockets. At lunch there were long silences, the kind that a phone usually fills before anyone notices them, and somebody had to say something. Usually it was something stupid. Then somebody else would answer.",
  "I would like to report that my marks shot up. They did not. I am still bad at chemistry, and it turns out that I can stare out of a window just as effectively as I could stare at a screen. What did change was break time. A card game started on the stairs in October and has not really stopped since. I now know the names of people from three other classes.",
  "Not everyone is pleased. A girl I sit next to used to message her mother during the day when she was anxious, and she says the rule was made by people who have never needed to do that. The school lets her use the office phone, but she says that asking is the hard part. I do not have an answer to her, and I notice that the adults do not really have one either.",
  "Would I sign the petition again? Probably once.",
], [
  {"q": "Why did the writer think the new rule was unfair at first?", "options": ["It was announced too late.", "Adults did not behave any better with phones.", "Only one school had such a rule.", "Students had not been able to vote."], "answer": 1, "cz": "Proč autorovi pravidlo zprvu připadalo nefér?"},
  {"q": "What does the writer say about the silences at lunch?", "options": ["They were unbearable.", "They led people to start talking.", "They showed that nobody had friends.", "They lasted all year."], "answer": 1, "cz": "Co autor říká o tichu u oběda?"},
  {"q": "What effect did the rule have on the writer?", "options": ["Their marks improved quickly.", "They concentrated much better.", "They got to know more people.", "They gave up chemistry."], "answer": 2, "cz": "Jaký vliv mělo pravidlo na autora?"},
  {"q": "Why is the girl mentioned?", "options": ["to show that the rule can be hard for some students", "to show that the office phone solves everything", "to prove that parents support the rule", "to explain why the petition failed"], "answer": 0, "cz": "Proč se zmiňuje ta dívka?"},
  {"q": "What is the writer’s attitude to her complaint?", "options": ["It is silly.", "It has no easy answer.", "The adults have solved it.", "It is the same as their own."], "answer": 1, "cz": "Jaký má autor postoj k její stížnosti?"},
  {"q": "What does the last line suggest?", "options": ["The writer is as angry as before.", "The writer has forgotten the petition.", "The writer is now less sure that the rule is wrong.", "The writer wants a stricter rule."], "answer": 2, "cz": "Co naznačuje poslední věta?"},
]);
add("b2s-r6-kayak", "B2 First for Schools", "For Schools, Part 6: my first night on the river", "Six sentences are missing from the text. Choose the right sentence for each gap. One is not needed.", [
  "I did not want to go on the school canoe trip. I had recently discovered that I liked my bed, and the list of things to bring did not include one. (1) ___",
  "The first morning was mostly shouting. (2) ___ We turned in circles while the others disappeared round the bend.",
  "By the afternoon something had changed. Kuba, who sat behind me, had stopped giving orders and started counting. (3) ___",
  "We camped in a field next to a mill. It began to rain while we were putting up the tent. (4) ___",
  "That night I lay listening to the water going over the weir. (5) ___",
  "On the last day our teacher asked who would come again next year. (6) ___ I saw Kuba’s go up first.",
  "The missing sentences:",
  "A. Neither of us knew how to steer, and each was sure it was the other’s job.",
  "B. It had been a long time since I had heard anything for more than a minute without doing something else.",
  "C. Nobody made a joke about it, which was how I knew we were all tired.",
  "D. I pretended to think about it for a while before I put my hand up.",
  "E. My mother signed the form before I could think of an excuse.",
  "F. Once we were both pulling at the same moment, the canoe went more or less where we wanted.",
  "G. Canoes have been used for thousands of years.",
], [
  {"q": "Which sentence fits gap (1)?", "options": ["A", "B", "C", "D", "E", "F", "G"], "answer": 4, "cz": "Která věta patří do mezery (1)?"},
  {"q": "Which sentence fits gap (2)?", "options": ["A", "B", "C", "D", "E", "F", "G"], "answer": 0, "cz": "Která věta patří do mezery (2)?"},
  {"q": "Which sentence fits gap (3)?", "options": ["A", "B", "C", "D", "E", "F", "G"], "answer": 5, "cz": "Která věta patří do mezery (3)?"},
  {"q": "Which sentence fits gap (4)?", "options": ["A", "B", "C", "D", "E", "F", "G"], "answer": 2, "cz": "Která věta patří do mezery (4)?"},
  {"q": "Which sentence fits gap (5)?", "options": ["A", "B", "C", "D", "E", "F", "G"], "answer": 1, "cz": "Která věta patří do mezery (5)?"},
  {"q": "Which sentence fits gap (6)?", "options": ["A", "B", "C", "D", "E", "F", "G"], "answer": 3, "cz": "Která věta patří do mezery (6)?"},
]);
add("b2s-r7-jobs", "B2 First for Schools", "For Schools, Part 7: four first jobs", "Which person says each thing? Choose A, B, C or D. You can use a letter more than once.", [
  "A. Tereza, 16. I deliver leaflets on Saturdays. It is the most boring thing I have ever done and I would not change it, because I listen to audiobooks the whole way round. I have got through nineteen. The money goes into a savings account for a moped, which my parents hope I will forget about.",
  "B. Filip, 17. I help in my uncle’s bakery in the summer. Getting up at three is as bad as it sounds. What I did not expect was the adding up. I was never any good at maths at school, but when a queue of people is waiting for change you find that you can do it after all.",
  "C. Adela, 16. I look after two children on Friday evenings. People think it is easy money because the kids are asleep. They are not asleep. The first month I rang my mother three times. Now the parents ask for me by name, and that matters to me more than what they pay.",
  "D. Marek, 18. I fix bikes for people in our street. It started when I mended my own and a neighbour asked. I have no boss, which sounds wonderful until somebody’s brakes are not right and there is nobody else to ask. I check everything twice. I may study engineering, although I had not thought of it before.",
], [
  {"q": "Who uses the working time for something else they enjoy?", "options": ["A", "B", "C", "D"], "answer": 0, "cz": "Kdo při práci dělá ještě něco, co ho baví?"},
  {"q": "Who discovered a skill they thought they did not have?", "options": ["A", "B", "C", "D"], "answer": 1, "cz": "Kdo objevil schopnost, o které si myslel, že ji nemá?"},
  {"q": "Who is saving for something their family is not keen on?", "options": ["A", "B", "C", "D"], "answer": 0, "cz": "Kdo šetří na něco, z čeho rodina není nadšená?"},
  {"q": "Who found the work harder than others imagine?", "options": ["A", "B", "C", "D"], "answer": 2, "cz": "Komu přišla práce těžší, než si ostatní myslí?"},
  {"q": "Who is now thinking about a new direction for the future?", "options": ["A", "B", "C", "D"], "answer": 3, "cz": "Kdo teď přemýšlí o novém směru?"},
  {"q": "Who values being trusted more than the money?", "options": ["A", "B", "C", "D"], "answer": 2, "cz": "Komu jde o důvěru víc než o peníze?"},
  {"q": "Who finds the responsibility of working alone difficult?", "options": ["A", "B", "C", "D"], "answer": 3, "cz": "Komu je těžké mít za všechno odpovědnost sám?"},
  {"q": "Who mentions a very early start?", "options": ["A", "B", "C", "D"], "answer": 1, "cz": "Kdo zmiňuje hodně brzké vstávání?"},
  {"q": "Who needed help from home at the beginning?", "options": ["A", "B", "C", "D"], "answer": 2, "cz": "Kdo ze začátku potřeboval pomoc z domova?"},
  {"q": "Who got the job almost by accident after doing something for themselves?", "options": ["A", "B", "C", "D"], "answer": 3, "cz": "Kdo se k práci dostal náhodou, když dělal něco pro sebe?"},
]);
add("b2x-r5-stage", "B2 First: exam practice", "Reading Part 5: the man in the box", "Read the text. Choose the right answer for each question.", [
  "There is a small wooden box under the front of our stage, and for eleven years it has been mine. I am a prompter. When an actor forgets a line, I whisper it. Most theatres got rid of people like me long ago and put a screen there instead, so when I tell strangers what I do, they usually assume I mean something in the past. I have stopped correcting them.",
  "People imagine that the job is about reading. In fact I hardly look at the book. By the third week of rehearsals I know the play as well as the cast does, and what I watch is their faces. An actor who has chosen to be silent breathes out. An actor who is lost stops breathing. The difference lasts less than a second, and if I get it wrong in either direction, the evening suffers. Speak too late and the audience notices. Speak too early and I have walked through the middle of somebody’s best moment.",
  "I learned this the hard way. In my first season, a famous actress paused before the last line of the second act. It was a long pause, the longest I had ever heard, and I helped her. She took the word from me without a flicker and finished the scene. Afterwards she came down to my box, still in her costume. I was expecting to be shouted at. “They were leaning forward,” she said quietly. “All of them. And then they heard you.” I would have preferred the shouting.",
  "The actors have their own ways of dealing with me. Some send me flowers on the first night. One never speaks to me at all before a show, because he believes that if he says hello, he will need me. The young ones claim that they won’t, and they are often the first who do. I don’t mind. Nobody has ever thanked me in public, and it would be strange if they did: if I have done my work properly, there is nothing to see.",
  "Last spring the theatre tried out a screen for a month. It was perfectly clear and it never had a cold. On the ninth evening it showed the right line at the right moment to an actor who was too frightened to look down. He stood there for what felt like a year. I was sitting in the audience, on a proper chair for once, and I said the line before I knew I was going to. Three rows turned round. The next morning the screen was gone, and nobody has mentioned it since.",
], [
  {"q": "What does the writer say about strangers in the first paragraph?", "options": ["They want to know more about the theatre.", "They think the job no longer exists.", "They confuse the writer with an actor.", "They feel sorry for the writer."], "answer": 1, "cz": "Co autor říká o cizích lidech v prvním odstavci?"},
  {"q": "What is the most important part of the writer’s work?", "options": ["reading the text without a mistake", "learning the play before the actors do", "noticing whether an actor needs help", "speaking clearly and quietly"], "answer": 2, "cz": "Co je na autorově práci nejdůležitější?"},
  {"q": "Why was the actress unhappy?", "options": ["The writer gave her the wrong word.", "The writer destroyed a silence that she had planned.", "The writer helped her too late.", "The writer spoke so quietly that she couldn’t hear."], "answer": 1, "cz": "Proč byla herečka nespokojená?"},
  {"q": "What does “I would have preferred the shouting” tell us?", "options": ["The actress was usually louder.", "The writer couldn’t understand her.", "The writer thought she was unfair.", "Her quiet words hurt more than anger."], "answer": 3, "cz": "Co nám říká věta „I would have preferred the shouting“?"},
  {"q": "What does the writer think about not being thanked?", "options": ["It is natural in this job.", "It is a sign of bad manners.", "It happens because actors are too proud.", "It has become worse with time."], "answer": 0, "cz": "Co si autor myslí o tom, že mu nikdo neděkuje?"},
  {"q": "What was the problem with the screen on the ninth evening?", "options": ["It showed the wrong line.", "It broke down in the middle of a scene.", "It couldn’t help somebody who wasn’t looking at it.", "It disturbed people in the audience."], "answer": 2, "cz": "Jaký problém byl s obrazovkou devátý večer?"}
]);
add("b2x-r5-swim", "B2 First: exam practice", "Reading Part 5: swimming with my mother", "Read the text. Choose the right answer for each question.", [
  "My mother learned to swim at sixty-three. She had grown up in a village without a pool, two hundred kilometres from the nearest lake, and for most of her life she had treated water as something that happened to other people. On family holidays she sat under an umbrella with everybody’s watches in her lap. We thought she liked it there.",
  "She told us about the lessons only after the fourth one, and she did it the way she might have mentioned a change in the bus timetable. My brother laughed. I asked her whether it was safe at her age, and I saw at once that I had said something worse than he had. “It’s a children’s pool,” she said. “If I get into trouble, I’ll stand up.”",
  "In June I went to watch. I had prepared a face for it, kind and encouraging, the face I use at my daughter’s school concerts. I didn’t need it. There were five women in the water, all over fifty, and a teacher of about twenty who spoke to them exactly as he would speak to anybody else. My mother pushed off from the wall and swam eleven metres. It wasn’t elegant. Her chin was too high, and she was counting aloud. But nobody in that pool was being brave or wonderful. They were just learning something, and they were too busy to notice me.",
  "Afterwards, in the café, I asked the question I should have asked years before: why hadn’t she told us? She took her time. “You all swam so well,” she said. “You’d have wanted to teach me.” I started to say that of course we would, and then I understood that this was the answer.",
  "This summer she came into the sea with us. I would like to write that she swam out to the rocks, but she went as far as she could stand, turned round and swam back along the beach, again and again, for almost an hour. I stayed near her at first. Then she told me, very politely, that I was in her way. So I got out, dried my hands, and sat down under the umbrella with everybody’s watches.",
], [
  {"q": "What did the family believe about the mother on holidays?", "options": ["that she was afraid of water", "that she was happy not to swim", "that she was bored", "that she wanted to learn to swim"], "answer": 1, "cz": "Co si rodina myslela o mamince na dovolené?"},
  {"q": "How did the mother tell them about the lessons?", "options": ["as if it was nothing special", "with great pride", "because somebody had found out", "to ask for their advice"], "answer": 0, "cz": "Jak jim maminka o lekcích řekla?"},
  {"q": "How did the writer feel after asking about safety?", "options": ["sure that the question was important", "angry with the brother", "sorry for having asked it", "surprised by how dangerous it was"], "answer": 2, "cz": "Jak se autor cítil po otázce na bezpečnost?"},
  {"q": "Why didn’t the writer need the “kind and encouraging” face?", "options": ["The mother swam too badly.", "The women didn’t want any visitors.", "The teacher was already encouraging them.", "The women were treated as ordinary learners."], "answer": 3, "cz": "Proč autor nepotřeboval „laskavý a povzbudivý“ výraz?"},
  {"q": "Why had the mother kept her plan secret?", "options": ["She thought her children would be against it.", "She wanted to do it without her children’s help.", "She wasn’t sure that she would finish the course.", "She wanted to surprise them at the seaside."], "answer": 1, "cz": "Proč maminka svůj plán tajila?"},
  {"q": "What is the point of the last sentence?", "options": ["The writer and the mother have changed places.", "The writer is tired of swimming.", "The family has lost something on the beach.", "The mother still needs somebody to look after her."], "answer": 0, "cz": "Co vyjadřuje poslední věta?"}
]);
add("b2x-r6-library", "B2 First: exam practice", "Reading Part 6: the library of things", "Six sentences are missing from the text. Choose the right sentence for each gap. One is not needed.", [
  "In our town you can borrow a drill, a tent or a chocolate fountain. The Library of Things opened four years ago in an empty shoe shop. (1) ___ A drill, for example, is used for about thirteen minutes in its whole life, and then it lies in a cupboard.",
  "The idea came from two neighbours, Lenka and Radim, who discovered that they had both bought the same ladder in the same week. (2) ___ They wrote down everything that people in their street owned and almost never used. The list was nine pages long.",
  "At first, people were happy to give things but shy about borrowing them. (3) ___ To change that, Lenka started to put a small card on every object with a story from the last person who had used it. Suddenly everybody wanted the tent that had survived a storm in Norway.",
  "Of course, things get broken. (4) ___ Radim says that this has happened only six times, and that in four of those cases the person had already repaired the thing before bringing it back.",
  "The most popular object is not a tool at all. It is a sewing machine from 1974, and there is a waiting list for it. (5) ___ They come to the shop on Wednesday evenings, and the older ones show the younger ones how it works.",
  "Last year a large company offered to buy the name and open fifty shops like this one. The two founders talked about it for a whole weekend. (6) ___ They did, however, write a free guide, and eleven towns have already used it.",
  "The missing sentences:",
  "A. Borrowers pay a small amount each month, and if they damage something, they are asked to help with the cost.",
  "B. Some of the people who use it don’t even take it home.",
  "C. It works on a simple idea: most of us own things that we hardly ever need.",
  "D. In the end they said no, because they didn’t want to run a business.",
  "E. They felt that they were asking for a favour.",
  "F. Instead of laughing and forgetting about it, they made a list.",
  "G. The ladder is now too old to be used safely.",
], [
  {"q": "Which sentence fits gap (1)?", "options": ["A", "B", "C", "D", "E", "F", "G"], "answer": 2, "cz": "Která věta patří do mezery (1)?"},
  {"q": "Which sentence fits gap (2)?", "options": ["A", "B", "C", "D", "E", "F", "G"], "answer": 5, "cz": "Která věta patří do mezery (2)?"},
  {"q": "Which sentence fits gap (3)?", "options": ["A", "B", "C", "D", "E", "F", "G"], "answer": 4, "cz": "Která věta patří do mezery (3)?"},
  {"q": "Which sentence fits gap (4)?", "options": ["A", "B", "C", "D", "E", "F", "G"], "answer": 0, "cz": "Která věta patří do mezery (4)?"},
  {"q": "Which sentence fits gap (5)?", "options": ["A", "B", "C", "D", "E", "F", "G"], "answer": 1, "cz": "Která věta patří do mezery (5)?"},
  {"q": "Which sentence fits gap (6)?", "options": ["A", "B", "C", "D", "E", "F", "G"], "answer": 3, "cz": "Která věta patří do mezery (6)?"}
]);
add("b2x-r6-bottle", "B2 First: exam practice", "Reading Part 6: a letter in a bottle", "Six sentences are missing from the text. Choose the right sentence for each gap. One is not needed.", [
  "When I was ten, I put a letter into a bottle and threw it off a bridge. I wrote down my name, my address and the fact that I had a hamster. (1) ___ Within a week I had forgotten all about it.",
  "Nineteen years later my mother rang me at work. An envelope had arrived at her flat, addressed to me in handwriting that she didn’t recognise. (2) ___ I told her to open it, and I could hear the paper tearing.",
  "The letter was from a man called Joost, who lived near the coast in the Netherlands. He had been walking his dog after a storm. (3) ___ He had almost left it there, because the beach was full of rubbish that morning, but the dog refused to move.",
  "The river under that bridge does, in the end, reach the North Sea. (4) ___ Joost, who used to work on ships, thought that the bottle had probably spent most of the nineteen years lying in mud somewhere.",
  "I wrote back to him the same evening. I explained that I was no longer ten and that the hamster had died in 2009. (5) ___ His second letter began with the words “I am very sorry to hear about your hamster”.",
  "We have been writing to each other for three years now, always on paper. My friends ask me why we don’t just use e-mail. (6) ___ After nineteen years, a week in the post doesn’t feel like a long time.",
  "The missing sentences:",
  "A. I wasn’t sure if he would see the funny side of this, but I needn’t have worried.",
  "B. It is a journey of more than eight hundred kilometres.",
  "C. She was worried that it might be something official.",
  "D. Under some seaweed, he noticed a green bottle with something white inside.",
  "E. We could, of course, but neither of us is in a hurry.",
  "F. I asked the person who found it to write back.",
  "G. He had never learned to read English.",
], [
  {"q": "Which sentence fits gap (1)?", "options": ["A", "B", "C", "D", "E", "F", "G"], "answer": 5, "cz": "Která věta patří do mezery (1)?"},
  {"q": "Which sentence fits gap (2)?", "options": ["A", "B", "C", "D", "E", "F", "G"], "answer": 2, "cz": "Která věta patří do mezery (2)?"},
  {"q": "Which sentence fits gap (3)?", "options": ["A", "B", "C", "D", "E", "F", "G"], "answer": 3, "cz": "Která věta patří do mezery (3)?"},
  {"q": "Which sentence fits gap (4)?", "options": ["A", "B", "C", "D", "E", "F", "G"], "answer": 1, "cz": "Která věta patří do mezery (4)?"},
  {"q": "Which sentence fits gap (5)?", "options": ["A", "B", "C", "D", "E", "F", "G"], "answer": 0, "cz": "Která věta patří do mezery (5)?"},
  {"q": "Which sentence fits gap (6)?", "options": ["A", "B", "C", "D", "E", "F", "G"], "answer": 4, "cz": "Která věta patří do mezery (6)?"}
]);
add("b2x-r7-moves", "B2 First: exam practice", "Reading Part 7: four people who changed jobs", "Which person says each thing? Choose A, B, C or D. You can use a letter more than once.", [
  "A. Simona. I was a lawyer for nine years, and I was good at it. What I wasn’t good at was Sunday evenings. One day I was waiting for a client in a bakery, and I realised I had been watching the baker for forty minutes and hadn’t looked at my phone once. I now get up at three in the morning. My old colleagues think I must regret it every winter. What I actually miss is the lunches: in an office somebody always wants to go out, but at noon a baker is asleep.",
  "B. Tomáš. I didn’t choose to leave. The factory closed, and two hundred of us were out of work in the same month. My wife filled in the form for the nursing course, because I said I was too old. I was forty-four. In the first week I was the only man, and everybody thought I was the teacher. The pay is lower than it was, and we had to sell the car. But when people ask me what I do, I no longer say it quickly and change the subject.",
  "C. Iveta. I planned it for five years. I saved a third of every salary, went to evening classes in garden design and told nobody at the bank, not even my best friend, who sat next to me. When I finally handed in my notice, she didn’t speak to me for a month. The work itself was exactly what I had expected. What I hadn’t expected was the paperwork: I spend every Friday writing invoices, so in a way I still work in a bank.",
  "D. Marek. I have changed jobs four times, and my parents have stopped telling their friends about it. I was a cook, a guide, a postman and now I repair pianos. I don’t see it as running away. Each job gave me something for the next one: a cook learns to work with his hands, a guide learns to listen. An old man taught me to tune pianos for nothing, on the condition that I would teach somebody else one day. I’ve just found her. She’s sixteen.",
], [
  {"q": "Who had to find a new job because of a situation they couldn’t control?", "options": ["A", "B", "C", "D"], "answer": 1, "cz": "Kdo musel hledat novou práci kvůli něčemu, co nemohl ovlivnit?"},
  {"q": "Who prepared for the change for a long time?", "options": ["A", "B", "C", "D"], "answer": 2, "cz": "Kdo se na změnu dlouho připravoval?"},
  {"q": "Who misses eating with other people?", "options": ["A", "B", "C", "D"], "answer": 0, "cz": "Komu chybí obědy s ostatními?"},
  {"q": "Who upset a friend by keeping a secret?", "options": ["A", "B", "C", "D"], "answer": 2, "cz": "Kdo naštval kamarádku tím, že něco tajil?"},
  {"q": "Who was pushed into the new career by somebody in the family?", "options": ["A", "B", "C", "D"], "answer": 1, "cz": "Koho k nové profesi dostrčil někdo z rodiny?"},
  {"q": "Who sees a connection between all the jobs they have had?", "options": ["A", "B", "C", "D"], "answer": 3, "cz": "Kdo vidí souvislost mezi všemi svými zaměstnáními?"},
  {"q": "Who earns less than before?", "options": ["A", "B", "C", "D"], "answer": 1, "cz": "Kdo vydělává míň než dřív?"},
  {"q": "Who discovered by chance what they really wanted to do?", "options": ["A", "B", "C", "D"], "answer": 0, "cz": "Kdo náhodou zjistil, co chce opravdu dělat?"},
  {"q": "Who found that the new job has something in common with the old one?", "options": ["A", "B", "C", "D"], "answer": 2, "cz": "Kdo zjistil, že nová práce má něco společného s tou starou?"},
  {"q": "Who made a promise in return for being taught?", "options": ["A", "B", "C", "D"], "answer": 3, "cz": "Kdo za to, že ho někdo učil, něco slíbil?"}
]);
add("b2x-r7-screens", "B2 First: exam practice", "Reading Part 7: a month without television", "Which person says each thing? Choose A, B, C or D. You can use a letter more than once.", [
  "A. Hynek. We switched it off because our daughter’s teacher had suggested it, and I expected a month of complaints from the children. In fact the children were fine after two days. I was the problem. I had never noticed that I turned the television on when I came home and off when I went to bed, without really watching it. The flat was so quiet that I could hear the neighbours’ television. In the third week I started to go for a walk at eight instead, and I still do.",
  "B. Renata. I live alone, and for me the television was a kind of flatmate. I told everybody about my plan so that I couldn’t give up, and I still gave up, on day eleven, during the ice hockey. I don’t feel bad about it. What I learned in those ten days is that I like choosing. Now I open the newspaper, mark two programmes a week, and sit down for them as if I were going to the cinema.",
  "C. Lubomír. My wife and I had a bet, and the loser was going to paint the garage. We read, we played cards and, to be honest, we argued more than usual, because there was suddenly time for it. But we also finished the arguments. Before, somebody would say “shh, it’s starting”, and the thing would wait for another week. The garage looks great, by the way. She painted it.",
  "D. Zuzana. I thought it would be easy, because I hardly ever watch television. Then I counted the hours I spent looking at films on my phone in bed, and I had to change the rules: no phone after nine. I slept better from the first night. My marks at university didn’t get any better, which I had secretly hoped for. But I did read a six-hundred-page novel, and I had told people for years that I had no time for long books.",
], [
  {"q": "Who did not manage the whole month?", "options": ["A", "B", "C", "D"], "answer": 1, "cz": "Kdo celý měsíc nevydržel?"},
  {"q": "Who found the month harder than the rest of the family did?", "options": ["A", "B", "C", "D"], "answer": 0, "cz": "Kdo to snášel hůř než zbytek rodiny?"},
  {"q": "Who started by believing that the month would hardly change anything?", "options": ["A", "B", "C", "D"], "answer": 3, "cz": "Kdo si na začátku myslel, že se skoro nic nezmění?"},
  {"q": "Who was competing with somebody?", "options": ["A", "B", "C", "D"], "answer": 2, "cz": "Kdo s někým soutěžil?"},
  {"q": "Who has begun to do something active in the evenings?", "options": ["A", "B", "C", "D"], "answer": 0, "cz": "Kdo začal večer dělat něco aktivního?"},
  {"q": "Who now plans in advance what to watch?", "options": ["A", "B", "C", "D"], "answer": 1, "cz": "Kdo si teď předem plánuje, na co se podívá?"},
  {"q": "Who is disappointed that something did not improve?", "options": ["A", "B", "C", "D"], "answer": 3, "cz": "Koho zklamalo, že se něco nezlepšilo?"},
  {"q": "Who says that problems were solved instead of being put off?", "options": ["A", "B", "C", "D"], "answer": 2, "cz": "Kdo říká, že se problémy vyřešily a neodkládaly?"},
  {"q": "Who used to have the television on for company?", "options": ["A", "B", "C", "D"], "answer": 1, "cz": "Komu televize dělala společnost?"},
  {"q": "Who can no longer use an old excuse?", "options": ["A", "B", "C", "D"], "answer": 3, "cz": "Kdo už se nemůže vymlouvat jako dřív?"}
]);
add("b2x-r5-sounds", "B2 First: exam practice", "Reading Part 5: the man who collects sounds", "Read the text. Choose the right answer for each question.", [
  "I collect sounds that are about to disappear. It started with a coffee grinder. My grandmother turned the handle every morning at six, and for the first eighteen years of my life that noise meant that I could sleep for another hour. After she died, we kept the grinder, of course. It stands on a shelf and it looks very nice. One day I took it down and turned the handle, and my father, who was reading in the next room, got up and came to the kitchen door. Neither of us said anything. But I knew then that we had been looking after the wrong thing.",
  "There is nothing complicated about my equipment. I have two microphones and a furry cover that keeps the wind off them, and the cover causes most of the questions. What takes time is persuading people. When I ask whether I may record their lift, their till or their garden gate, they apologise for it. They tell me that it should have been repaired long ago, and they offer to show me something better. I have learned to say that I am doing research. It isn’t quite true, but it lets them stop being ashamed of their gate.",
  "Some sounds go quietly. Nobody decided to get rid of the noise that a telephone used to make while you were dialling. It simply wasn’t there any more, and it took most people years to realise it. Others are removed on purpose, and I can’t always be sorry. The old trams in my city screamed at every corner. Visitors loved it. I lived on one of those corners for four years, and when the new trams came, I recorded the last scream at midnight, went home and slept better than I had since I moved in.",
  "People sometimes ask me who will ever listen to all this. For a long time I had no good answer. Then a woman wrote to me from a home for people who are losing their memory. She had found my recordings on the internet, and during afternoon tea she had played one of them, a school bell from the 1950s. A man who hadn’t spoken since the spring stood up and said that he would be late. It would be a better story if he had gone on talking. He sat down again and finished his cake. But I have stopped looking for a better answer.",
  "Last month my daughter asked if she could borrow a microphone. I was delighted, and I spent a whole evening explaining to her how to hold it, where to stand and what to listen for. She was very patient. The next day I found the recording on my computer. It was four minutes long. There was a chair being moved, a cough, and then a man talking on and on about how to hold a microphone.",
], [
  {"q": "What did the writer understand when he used the grinder?", "options": ["His father wanted to have it back.", "The grinder should never have left the kitchen.", "The sound had mattered more than the object.", "His grandmother had taken good care of it."], "answer": 2, "cz": "Co autor pochopil, když mlýnek použil?"},
  {"q": "Why does the writer say that he is doing research?", "options": ["It makes people feel less embarrassed.", "It explains why his equipment looks strange.", "He wants to sound more important than he is.", "People only help real scientists."], "answer": 0, "cz": "Proč autor říká, že dělá výzkum?"},
  {"q": "What does the writer say about the sound of dialling?", "options": ["It was removed because people complained.", "He was the first person who missed it.", "It was replaced by something better.", "Most people didn’t notice when it was gone."], "answer": 3, "cz": "Co autor říká o zvuku vytáčení?"},
  {"q": "How did the writer feel when the old trams disappeared?", "options": ["angry, because tourists loved them", "mainly glad that the noise had stopped", "worried that he had recorded them too late", "sorry that he had moved to that corner"], "answer": 1, "cz": "Jak se autor cítil, když staré tramvaje zmizely?"},
  {"q": "Why does the writer say “It would be a better story if he had gone on talking”?", "options": ["He thinks the woman didn’t tell him everything.", "He is disappointed with the recording.", "He admits that only a small thing happened.", "He has changed the end of the story."], "answer": 2, "cz": "Proč autor píše „It would be a better story if he had gone on talking“?"},
  {"q": "What had the daughter decided to record?", "options": ["her father", "the sounds of her school", "a film about microphones", "herself reading aloud"], "answer": 0, "cz": "Co se dcera rozhodla nahrát?"}
]);
add("b2x-r5-last", "B2 First: exam practice", "Reading Part 5: number 2,311", "Read the text. Choose the right answer for each question.", [
  "Somebody has to be last. I know this because in April, out of the 2,311 people who finished our city marathon, I was number 2,311. I had a number on my chest and salt on my face, and behind me, moving at the speed of a tired cow, was a small lorry that was collecting the traffic cones.",
  "I hadn’t planned to be last, and I hadn’t planned not to be. My friend Olga put both our names down in November, in a moment of enthusiasm that lasted, in her case, until January. By then I had already bought the shoes. I am not somebody who gives things up, but I would be lying if I called that strength of character. The shoes had cost a hundred and forty euros.",
  "For the first twenty kilometres I was part of something. There was music, there were children holding out their hands, and for a while I ran next to a man dressed as a carrot, who told me about his divorce. Then the crowd got thinner. Around kilometre thirty, the volunteers were folding their tables. A woman ran after me with two cups, and I understood that she had been waiting for me, and that she had probably been told to go home an hour before. I have won prizes that meant less to me than that warm water.",
  "The driver of the lorry was called Ivan. From kilometre thirty-four he drove next to me with his window down. He didn’t tell me that I could do it, which was wise of him. Instead he asked me things: what I did for a living, where I had gone to school, and whether my mother put potatoes in her plum dumplings. It is impossible to think about your knees and about potatoes at the same time. I have since recommended this method to several serious runners, and none of them has thanked me.",
  "When I came round the last corner, the finish was being taken apart. Two men were carrying the big clock, which was still running, towards a van. They saw me, looked at each other, carried it back and held it up above the line until I was through. Six hours and fifty-one minutes. I used to think that the people at the back of a race were there because they weren’t good enough for the front. Now I think that it is simply a different event, and that hardly anybody knows how well it is organised.",
], [
  {"q": "How does the writer talk about the result in the first paragraph?", "options": ["as something that was unfair", "with humour", "as a secret", "with regret"], "answer": 1, "cz": "Jak autor mluví o výsledku v prvním odstavci?"},
  {"q": "Why didn’t the writer stop training in January?", "options": ["Olga would have been disappointed.", "It was part of the writer’s character.", "The writer wanted to beat somebody.", "The writer had already spent money on it."], "answer": 3, "cz": "Proč autor v lednu nepřestal trénovat?"},
  {"q": "Why was the water so important to the writer?", "options": ["Somebody had stayed longer just to give it.", "It was the only water on the whole way.", "The writer had asked for it many times.", "It came at the most dangerous moment."], "answer": 0, "cz": "Proč byla voda pro autora tak důležitá?"},
  {"q": "How did Ivan help the writer?", "options": ["by saying that the finish was near", "by offering a place in the lorry", "by keeping the writer’s mind off the pain", "by sharing his experience of running"], "answer": 2, "cz": "Jak Ivan autorovi pomohl?"},
  {"q": "What did the two men with the clock do?", "options": ["They stopped the clock for the writer.", "They gave the writer a proper finish.", "They asked the writer to hurry up.", "They had been told to wait for the writer."], "answer": 1, "cz": "Co udělali dva muži s hodinami?"},
  {"q": "What has the writer changed their mind about?", "options": ["what the back of a race is like", "whether a marathon is healthy", "how important good shoes are", "who should organise the race"], "answer": 0, "cz": "Na co autor změnil názor?"}
]);
add("b2x-r6-clock", "B2 First: exam practice", "Reading Part 6: ninety-one steps", "Six sentences are missing from the text. Choose the right sentence for each gap. One is not needed.", [
  "Every Monday at seven in the morning, Ruda climbs the ninety-one steps of our town hall tower. He has been doing it for thirty-four years. (1) ___ It takes him about twelve minutes, and after that the town has enough time for another week.",
  "He never applied for the job. The man who used to do it, Mr Hora, lived next door, and one winter he broke his leg. (2) ___ The leg got better, but in the meantime Mr Hora had discovered that he liked spending Monday mornings in bed.",
  "In 1998 the council bought an electric motor for the clock. A motor is cheap, and it is never ill. (3) ___ The mayor had to put the motor in a cupboard, and it is still there, in its box.",
  "The clock is never exactly right. It loses about a minute a week, and a little more in hot weather. (4) ___ The baker thinks that it is slow, the headmaster thinks that it is fast, and both are sure that their own watch is right.",
  "In all those years he has missed only two Mondays. The first one was when his son was born. (5) ___ That week the clock stopped at twenty to four, and a surprising number of people missed their bus.",
  "Ruda is seventy now, and last autumn he started looking for somebody to take over from him. He didn’t expect anybody to be interested. (6) ___ She counts the steps aloud and she has already been late twice. So was he, says Ruda, at the beginning.",
  "The missing sentences:",
  "A. However, more than a thousand people signed a letter against it.",
  "B. The second time he simply forgot, and he still doesn’t like to talk about it.",
  "C. At the top, he winds up the big clock by hand.",
  "D. The tower is open to visitors from May to September.",
  "E. This is why people keep ringing Ruda up to complain.",
  "F. He asked Ruda to climb the tower for him until he could walk again.",
  "G. Then a girl from the secondary school knocked on his door.",
], [
  {"q": "Which sentence fits gap (1)?", "options": ["A", "B", "C", "D", "E", "F", "G"], "answer": 2, "cz": "Která věta patří do mezery (1)?"},
  {"q": "Which sentence fits gap (2)?", "options": ["A", "B", "C", "D", "E", "F", "G"], "answer": 5, "cz": "Která věta patří do mezery (2)?"},
  {"q": "Which sentence fits gap (3)?", "options": ["A", "B", "C", "D", "E", "F", "G"], "answer": 0, "cz": "Která věta patří do mezery (3)?"},
  {"q": "Which sentence fits gap (4)?", "options": ["A", "B", "C", "D", "E", "F", "G"], "answer": 4, "cz": "Která věta patří do mezery (4)?"},
  {"q": "Which sentence fits gap (5)?", "options": ["A", "B", "C", "D", "E", "F", "G"], "answer": 1, "cz": "Která věta patří do mezery (5)?"},
  {"q": "Which sentence fits gap (6)?", "options": ["A", "B", "C", "D", "E", "F", "G"], "answer": 6, "cz": "Která věta patří do mezery (6)?"}
]);
add("b2x-r6-table", "B2 First: exam practice", "Reading Part 6: one table, no menu", "Six sentences are missing from the text. Choose the right sentence for each gap. One is not needed.", [
  "In Věra’s restaurant there is one long table, sixteen chairs and no menu. You sit down at seven, next to people you have never met. (1) ___ Nobody knows in the morning what it will be, and on some days that includes Věra.",
  "She used to run an ordinary restaurant with forty dishes on the menu. Every evening she threw away enough food for another thirty people. (2) ___ The next day she sold her big fridge, because without it she would have to buy only what she could cook that day.",
  "Her friends told her that it would never work. People want to choose, they said. (3) ___ Guests often tell her that after a day full of decisions they are happy when somebody else makes one.",
  "There are some rules, of course. If a certain food makes you ill, you have to say so when you book. (4) ___ “I don’t eat mushrooms” is not an illness, Věra says, it is a lack of experience.",
  "At first, the long table was only a way of saving space. (5) ___ Two people who met there have got married, a choir has been started, and a retired judge plays chess every Thursday with the boy who delivers the vegetables.",
  "Věra has often been asked to open a second restaurant. Her answer is always the same. (6) ___ Besides, she says, she likes to be in bed by eleven.",
  "The missing sentences:",
  "A. Now it is the main reason why people come back.",
  "B. One night, on the way to the bins, she decided that this had to stop.",
  "C. The vegetables come from the garden behind the kitchen.",
  "D. Simply not liking something, on the other hand, doesn’t count.",
  "E. Half an hour later, everybody gets the same meal.",
  "F. A bigger business would need a manager, a menu and, sooner or later, a big fridge.",
  "G. It has turned out that many of them don’t.",
], [
  {"q": "Which sentence fits gap (1)?", "options": ["A", "B", "C", "D", "E", "F", "G"], "answer": 4, "cz": "Která věta patří do mezery (1)?"},
  {"q": "Which sentence fits gap (2)?", "options": ["A", "B", "C", "D", "E", "F", "G"], "answer": 1, "cz": "Která věta patří do mezery (2)?"},
  {"q": "Which sentence fits gap (3)?", "options": ["A", "B", "C", "D", "E", "F", "G"], "answer": 6, "cz": "Která věta patří do mezery (3)?"},
  {"q": "Which sentence fits gap (4)?", "options": ["A", "B", "C", "D", "E", "F", "G"], "answer": 3, "cz": "Která věta patří do mezery (4)?"},
  {"q": "Which sentence fits gap (5)?", "options": ["A", "B", "C", "D", "E", "F", "G"], "answer": 0, "cz": "Která věta patří do mezery (5)?"},
  {"q": "Which sentence fits gap (6)?", "options": ["A", "B", "C", "D", "E", "F", "G"], "answer": 5, "cz": "Která věta patří do mezery (6)?"}
]);
add("b2x-r7-teachers", "B2 First: exam practice", "Reading Part 7: a teacher I remember", "Which person says each thing? Choose A, B, C or D. You can use a letter more than once.", [
  "A. Barbora. Mr Dvořák taught us physics, and I can’t remember a single thing that he explained. What I do remember is the day when he made a mistake on the board. A boy called Petr corrected him, and we all stopped breathing. Mr Dvořák looked at the board for a long time, handed Petr the chalk and sat down in Petr’s chair for the rest of the lesson. I’m a surgeon now. When a young nurse tells me that I’ve missed something, I think of that chair and say thank you.",
  "B. Kamil. To be honest, I couldn’t stand her. Mrs Šimková used more red ink on my essays than I had used blue, and once she asked me in front of everybody if I had written one on the bus. I had. I started to work only because I wanted to prove that she was wrong about me. On the last day of school she gave me a folder. In it were copies of everything I had written in four years. I work for a newspaper now, and the folder is still on my desk.",
  "C. Sylva. Our music teacher was, I think, bored. He put a record on, sat down by the window and marked tests from his other subject. Nobody would ever give him a prize. But it was in that room that I heard a cello for the first time, and I went home and said that I wanted one. My parents found a second-hand one, and for two summers we didn’t go on holiday. So when people thank their teachers, I thank a record, and then my mum and dad.",
  "D. Igor. She taught me for a week. Our maths teacher was ill, and Miss Lane, who was still a student, came instead. I was fifteen, and I had decided that I was stupid. She gave me a problem and told me that she couldn’t solve it herself. It took me two evenings. Years later I found the same problem in a book for beginners, with the answer on the next page. I teach maths myself now, and I’m sorry to say that I’ve told the same lie many times.",
], [
  {"q": "Who was taught by the person for only a short time?", "options": ["A", "B", "C", "D"], "answer": 3, "cz": "Koho ten člověk učil jen krátce?"},
  {"q": "Who learned to accept it when others find a mistake?", "options": ["A", "B", "C", "D"], "answer": 0, "cz": "Kdo se naučil přijmout, když mu někdo najde chybu?"},
  {"q": "Who was driven by a negative feeling?", "options": ["A", "B", "C", "D"], "answer": 1, "cz": "Koho hnal dopředu nepříjemný pocit?"},
  {"q": "Who doesn’t think that the teacher deserves much thanks?", "options": ["A", "B", "C", "D"], "answer": 2, "cz": "Kdo si nemyslí, že by si učitel zasloužil velký dík?"},
  {"q": "Who found out much later that the teacher hadn’t told the truth?", "options": ["A", "B", "C", "D"], "answer": 3, "cz": "Kdo až mnohem později zjistil, že učitel nemluvil pravdu?"},
  {"q": "Who discovered at the end that the teacher had valued their work?", "options": ["A", "B", "C", "D"], "answer": 1, "cz": "Kdo na konci zjistil, že si učitel jeho práce vážil?"},
  {"q": "Whose family gave something up for them?", "options": ["A", "B", "C", "D"], "answer": 2, "cz": "Čí rodina se kvůli nim něčeho vzdala?"},
  {"q": "Who saw the teacher and a student change places?", "options": ["A", "B", "C", "D"], "answer": 0, "cz": "Kdo viděl, jak si učitel a žák vyměnili místo?"},
  {"q": "Who does the same thing at work as the teacher did?", "options": ["A", "B", "C", "D"], "answer": 3, "cz": "Kdo dělá v práci totéž co jeho učitel?"},
  {"q": "Who has forgotten what the lessons were about?", "options": ["A", "B", "C", "D"], "answer": 0, "cz": "Kdo zapomněl, co se v hodinách učilo?"}
]);
add("b2x-r7-nocar", "B2 First: exam practice", "Reading Part 7: life without a car", "Which person says each thing? Choose A, B, C or D. You can use a letter more than once.", [
  "A. Lukáš. We sold the car a week after I had added up how much it cost us. I’m an accountant, so I should have done it years ago. With the money that we save, we take a taxi whenever we like, and at the end of the year there’s still enough left for a holiday. The only problem was my wife’s mother, who lives in a village with two buses a day. We visit her less often now, but we stay for longer, and she says that she prefers it.",
  "B. Monika. I’ve never had a driving licence. I failed the test three times, and after the third time the examiner told me, very kindly, to buy a good pair of shoes. I did. I walk to work for fifty minutes, and my best ideas come to me somewhere around the bridge. It isn’t much fun in winter, I admit. But what really annoys me is that people offer me lifts as if I were ill. I’ve started telling them that my doctor won’t allow it.",
  "C. Patrik. It was supposed to be an experiment for my blog: thirty days without a car and one photo a day. By day ten I had nothing left to photograph, and today nobody reads the blog, including me. But my son and I had got used to going to his nursery school by tram. In the car he only saw the back of my head. On the tram he sits on my knee and asks me why some people have a moustache. I gave the car to my sister.",
  "D. Hedvika. I gave up the car when we moved to the centre, and a year and a half later I bought another one. With one child it was easy. With twins, a pushchair and a station lift that was always out of order, I was in tears twice a week. I still believe that cities should be built for people and not for cars, and I go to public meetings to say so. I just don’t mention how I got there.",
], [
  {"q": "Who has a car again?", "options": ["A", "B", "C", "D"], "answer": 3, "cz": "Kdo má zase auto?"},
  {"q": "Who made the decision after doing some calculations?", "options": ["A", "B", "C", "D"], "answer": 0, "cz": "Kdo se rozhodl podle toho, co si spočítal?"},
  {"q": "Who doesn’t like the way other people react?", "options": ["A", "B", "C", "D"], "answer": 1, "cz": "Komu vadí, jak reagují ostatní?"},
  {"q": "Who started for a reason that is no longer important?", "options": ["A", "B", "C", "D"], "answer": 2, "cz": "Kdo začal z důvodu, na kterém už nezáleží?"},
  {"q": "Who doesn’t live exactly the way they tell others to live?", "options": ["A", "B", "C", "D"], "answer": 3, "cz": "Kdo nežije úplně podle toho, co říká ostatním?"},
  {"q": "Who spends more time with a relative on each visit?", "options": ["A", "B", "C", "D"], "answer": 0, "cz": "Kdo při každé návštěvě zůstane u příbuzné déle?"},
  {"q": "Who now talks more with their child?", "options": ["A", "B", "C", "D"], "answer": 2, "cz": "Kdo si teď víc povídá se svým dítětem?"},
  {"q": "Who finds that the journey helps them think?", "options": ["A", "B", "C", "D"], "answer": 1, "cz": "Komu cesta pomáhá přemýšlet?"},
  {"q": "Who followed a piece of advice?", "options": ["A", "B", "C", "D"], "answer": 1, "cz": "Kdo se řídil něčí radou?"},
  {"q": "Who was very unhappy because something often didn’t work?", "options": ["A", "B", "C", "D"], "answer": 3, "cz": "Kdo byl nešťastný, protože něco často nefungovalo?"}
]);
add("b2x-r7-cooks", "B2 First: exam practice", "Reading Part 7: a meal that went wrong", "Which person says each thing? Choose A, B, C or D. You can use a letter more than once.", [
  "A. Dagmar. I had invited my boss to dinner and I wanted to impress him, so I made something from a French book that took two days. Then I tasted it and threw it in the bin. There were forty minutes left. I boiled some potatoes, put butter and salt on the table, and told him the truth. He ate three plates. He said that his wife was a wonderful cook and that he hadn’t had a potato with butter for eleven years. I still have the French book. It’s under one leg of the kitchen table.",
  "B. Ivo. There were four of us in two tents, and I was responsible for the food, because I’d talked about my cooking all the way there. I had brought everything except matches. You can eat cold beans, but you can’t eat dry rice. So I walked to the nearest tent and asked. They were a family from Portugal on their last evening, and they had far too much fish. We sat with them until two in the morning. My friends say that it was the best meal I’ve ever made.",
  "C. Renata. I was nineteen and I worked in a hotel kitchen, and I put salt in the chocolate cream instead of sugar, for a hundred and twenty people. The chef tasted it, closed his eyes and didn’t shout. He asked me what I thought we should do. Nobody had ever asked me that before. We served fruit, and he told the guests that it had been his decision. I run my own kitchen now. When somebody makes a mistake, I close my eyes for a moment, and then I ask them.",
  "D. Marek. My daughter wanted to cook for my birthday. She was six, and nobody was allowed to help. It was a soup with pasta, strawberries and, I think, toothpaste. She watched me while I was eating it. I finished the plate and asked for a little more, which was a mistake, because she has made it every year since then. She’s seventeen now, and she knows. And I know that she knows. But neither of us is going to be the one who stops."
], [
  {"q": "Who forgot to bring something important?", "options": ["A", "B", "C", "D"], "answer": 1, "cz": "Kdo zapomněl vzít něco důležitého?"},
  {"q": "Who was protected by a boss?", "options": ["A", "B", "C", "D"], "answer": 2, "cz": "Koho podržel šéf?"},
  {"q": "Who had to pretend to like the food?", "options": ["A", "B", "C", "D"], "answer": 3, "cz": "Kdo musel předstírat, že mu jídlo chutná?"},
  {"q": "Who served something very simple in the end?", "options": ["A", "B", "C", "D"], "answer": 0, "cz": "Kdo nakonec podával něco úplně jednoduchého?"},
  {"q": "Who got help from strangers?", "options": ["A", "B", "C", "D"], "answer": 1, "cz": "Komu pomohli cizí lidé?"},
  {"q": "Whose meal has become a tradition?", "options": ["A", "B", "C", "D"], "answer": 3, "cz": "Čí jídlo se stalo tradicí?"},
  {"q": "Who treats people in the way that somebody once treated them?", "options": ["A", "B", "C", "D"], "answer": 2, "cz": "Kdo se k lidem chová tak, jak se kdysi někdo zachoval k němu?"},
  {"q": "Whose guest enjoyed something that he never gets at home?", "options": ["A", "B", "C", "D"], "answer": 0, "cz": "Čí host si pochutnal na něčem, co doma nedostává?"},
  {"q": "Who had talked too much about their own skills?", "options": ["A", "B", "C", "D"], "answer": 1, "cz": "Kdo se moc chlubil tím, co umí?"},
  {"q": "Who uses a book for something that it wasn’t made for?", "options": ["A", "B", "C", "D"], "answer": 0, "cz": "Kdo používá knihu k něčemu, k čemu není určená?"}
]);
add("b2x-r5-dinosaur", "B2 First: exam practice", "Reading Part 5: dear dinosaur", "Read the text. Choose the right answer for each question.", [
  "When Lucie Marek started work at a natural history museum, she was given a desk, a key to the bird room and a box of letters that nobody had opened. They were addressed to the dinosaur. “He gets about forty a month,” her manager explained. “We used to have somebody who answered them, but there’s no money for that now. You can throw them away if you like.” He said this while he was looking out of the window.",
  "She meant to throw them away. She was a scientist, she had written a book about the teeth of small reptiles, and she wasn’t going to become a dinosaur’s secretary. But it was raining, the kettle was slow, and she opened one. “Dear Dinosaur,” it said, “are you lonely at night? I could come. I’m allowed to stay up until eight.” Lucie read it twice. Then she took a sheet of the museum’s best paper.",
  "Her first answers were terrible. She corrected the children’s spelling and added a few facts about the Jurassic. A boy called Filip wrote back: “Thank you for your letter, but please can I have one from the dinosaur?” Professors from four universities have written about her work, and she says that none of them has ever helped her as much as Filip.",
  "So she tried to imagine how you see the world if you have been standing in the same room since 1936. The dinosaur, she decided, was polite, proud of his teeth, and tired of people who only photographed his head. He didn’t know much about dinosaurs, because nobody had ever told him that he was one. The children’s letters became longer. They told him about new babies, lost cats and fathers who had moved out. She answered all of them in her lunch break, and told nobody.",
  "It came out by accident. A teacher phoned to thank the museum, and the call went to the manager. He asked Lucie to come to his office. On his desk there was a letter, brown with age. “I was seven,” he said. “I’d asked him if he was afraid of the cleaning lady. Do you know what he wrote? He wrote that he was, but that I mustn’t tell anybody.” He folded the letter and put it back in his wallet, between the banknotes.",
  "There is still no money for the job. But there is a new line in Lucie’s contract: “letters, two hours a week”. It takes her about ten. When people ask if she doesn’t find it a little childish, she tells them that in all her years of research, three people have written to her about the teeth of reptiles. “And one of them,” she says, “wanted to sell me a toothbrush.”"
], [
  {"q": "Why was the manager looking out of the window?", "options": ["He was waiting for somebody.", "He didn’t like what he had to say.", "He wasn’t interested in Lucie.", "He was watching the children."], "answer": 1, "cz": "Proč se ředitel díval z okna?"},
  {"q": "Why did Lucie open the first letter?", "options": ["She had nothing to do for a few minutes.", "She wanted to help the children.", "Her manager had asked her to.", "She hoped to find something about reptiles."], "answer": 0, "cz": "Proč Lucie otevřela první dopis?"},
  {"q": "What was wrong with her first answers?", "options": ["They were too short.", "There were mistakes in them.", "They came too late.", "They sounded like a scientist."], "answer": 3, "cz": "Co bylo špatně na jejích prvních odpovědích?"},
  {"q": "How did the children’s letters change?", "options": ["There were fewer questions about the museum.", "They were written more carefully.", "The children wrote about their own lives.", "The children wanted to know more facts."], "answer": 2, "cz": "Jak se dopisy dětí změnily?"},
  {"q": "What did the letter on the manager’s desk show?", "options": ["He had once written to the dinosaur himself.", "He had answered the letters before Lucie.", "He was going to close the museum.", "He was angry with Lucie."], "answer": 0, "cz": "Co ukázal dopis na ředitelově stole?"},
  {"q": "What does Lucie want to say with the story about the toothbrush?", "options": ["She is tired of her research.", "Her book has made her famous.", "The letters to the dinosaur reach more people than her research does.", "People shouldn’t write to scientists."], "answer": 2, "cz": "Co chce Lucie říct tou historkou o kartáčku?"}
]);
add("b2x-r6-dog", "B2 First: exam practice", "Reading Part 6: reading to Berta", "Six sentences are missing from the text. Choose the right sentence for each gap. One is not needed.", [
  "On Wednesday afternoons, the quietest corner of our library belongs to Berta. She lies on a blue blanket and listens. (1) ___ They come one by one, with a book under their arm, and each of them has fifteen minutes.",
  "Berta is a dog, and the children read to her aloud. (2) ___ She doesn’t laugh at mistakes, she doesn’t correct anybody, and she never looks at her watch.",
  "Her owner, Milada, used to be a teacher. In every class there was somebody who would rather say “I’ve forgotten my book” than read in front of the others. (3) ___ With a dog next to them, however, the same children can read whole pages.",
  "At the beginning, not everybody was happy about an animal among the books. (4) ___ In the end it was agreed that Berta would have a bath every Tuesday evening.",
  "Does it really work? Milada is careful with her answer. (5) ___ What she does know is that the children ask when they can come again, and some of them have never asked that about reading before.",
  "One boy, Vojta, came every week for a year. He is eleven now, and he reads without any trouble. (6) ___ “She hasn’t heard how it ends,” he explained.",
  "The missing sentences:",
  "A. She is very good at it, mainly because of the things that she doesn’t do.",
  "B. The librarians were worried about the hair and about people with allergies.",
  "C. She isn’t a scientist, she says, and she hasn’t measured anything.",
  "D. Most of her visitors are between six and nine years old.",
  "E. Last month he came back with a thick book about pirates.",
  "F. Their hands were wet, and their voices disappeared.",
  "G. The library is going to be closed in the summer."
], [
  {"q": "Which sentence fits gap (1)?", "options": ["A", "B", "C", "D", "E", "F", "G"], "answer": 3, "cz": "Která věta patří do mezery (1)?"},
  {"q": "Which sentence fits gap (2)?", "options": ["A", "B", "C", "D", "E", "F", "G"], "answer": 0, "cz": "Která věta patří do mezery (2)?"},
  {"q": "Which sentence fits gap (3)?", "options": ["A", "B", "C", "D", "E", "F", "G"], "answer": 5, "cz": "Která věta patří do mezery (3)?"},
  {"q": "Which sentence fits gap (4)?", "options": ["A", "B", "C", "D", "E", "F", "G"], "answer": 1, "cz": "Která věta patří do mezery (4)?"},
  {"q": "Which sentence fits gap (5)?", "options": ["A", "B", "C", "D", "E", "F", "G"], "answer": 2, "cz": "Která věta patří do mezery (5)?"},
  {"q": "Which sentence fits gap (6)?", "options": ["A", "B", "C", "D", "E", "F", "G"], "answer": 4, "cz": "Která věta patří do mezery (6)?"}
]);
add("b1x-r2-podcasts", "B1 Preliminary: exam practice", "Reading Part 2: which podcast?", "Choose the best podcast for each person. Three podcasts are not needed.", [
  "A. Two Cups. Two friends laugh about their week over a cup of tea. A new part every morning, fifteen minutes long.",
  "B. Long Table. Six comedians tell jokes and stories at dinner. Two hours of fun every Friday.",
  "C. Cheap Feet. Where to sleep for ten euros and eat for three. Every part visits a different country.",
  "D. Grand Hotels. A journey through the most beautiful hotels in the world, with stories from the people who work there.",
  "E. Word by Word. The news in slow English. You can read every sentence on the website while you listen.",
  "F. Night Rain. One hour of rain, wind or sea. Nobody speaks.",
  "G. The Missing Painting. One stolen picture and ten parts. You will have to wait until the last one to find out who did it.",
  "H. Clever Thieves. True stories of crimes in which nobody was hurt. Each one is finished in forty minutes."
], [
  {"q": "Tomáš drives to work for twenty minutes every day. He would like to laugh before he gets there.", "options": ["A", "B", "C", "D", "E", "F", "G", "H"], "answer": 0, "cz": "Tomáš jezdí každý den dvacet minut do práce. Chtěl by se cestou zasmát."},
  {"q": "Ela is planning a trip abroad this summer, but she hasn’t got much money.", "options": ["A", "B", "C", "D", "E", "F", "G", "H"], "answer": 2, "cz": "Ela plánuje na léto cestu do zahraničí, ale nemá moc peněz."},
  {"q": "Adam is learning English. He understands more when he can see the words too.", "options": ["A", "B", "C", "D", "E", "F", "G", "H"], "answer": 4, "cz": "Adam se učí anglicky. Rozumí líp, když slova i vidí."},
  {"q": "Hana likes real crime, but not blood. She hates waiting for the end of a story.", "options": ["A", "B", "C", "D", "E", "F", "G", "H"], "answer": 7, "cz": "Hana má ráda skutečné případy, ale bez krve. Nesnáší čekání na konec příběhu."},
  {"q": "Radek can’t fall asleep. When he hears people talking, he always starts to listen.", "options": ["A", "B", "C", "D", "E", "F", "G", "H"], "answer": 5, "cz": "Radek nemůže usnout. Když slyší někoho mluvit, vždycky začne poslouchat."}
]);
add("b1x-r2-jobs", "B1 Preliminary: exam practice", "Reading Part 2: which summer job?", "Choose the best summer job for each person. Three jobs are not needed.", [
  "A. Lake Camp. Look after groups of six-year-olds in July and August. You must be over 18 and a good swimmer.",
  "B. Play Centre. Two weeks of games and painting with small children, all indoors. You can start at 16.",
  "C. Strawberry Farm. Pick fruit in the fields from five to eleven in the morning. We pay at the end of every day.",
  "D. Garden Café. Serve drinks to our guests outside, from two in the afternoon to ten in the evening.",
  "E. City Walks. Show tourists the old town after dark. You need English and one more foreign language.",
  "F. Mountain Hotel. Help in our kitchen from June to September. We will teach you everything, and a room is free.",
  "G. Happy Paws. Walk dogs for busy owners. You choose your own hours.",
  "H. Cat Hotel. Feed and brush thirty cats. You will usually work on your own."
], [
  {"q": "Klára is 17 and would love to work with children. She can’t swim.", "options": ["A", "B", "C", "D", "E", "F", "G", "H"], "answer": 1, "cz": "Kláře je 17 a moc by chtěla pracovat s dětmi. Neumí plavat."},
  {"q": "Filip wants to work outside, but he needs his afternoons and evenings for basketball.", "options": ["A", "B", "C", "D", "E", "F", "G", "H"], "answer": 2, "cz": "Filip chce pracovat venku, ale odpoledne a večer má basketbal."},
  {"q": "Zuzana speaks English and German well. She has a course every day until five.", "options": ["A", "B", "C", "D", "E", "F", "G", "H"], "answer": 4, "cz": "Zuzana mluví dobře anglicky a německy. Každý den má do pěti kurz."},
  {"q": "Matěj wants to live away from home for the whole summer. He has never had a job before.", "options": ["A", "B", "C", "D", "E", "F", "G", "H"], "answer": 5, "cz": "Matěj chce celé léto bydlet mimo domov. Ještě nikdy nepracoval."},
  {"q": "Denisa likes animals, but she is afraid of dogs. She doesn’t like talking to people all day.", "options": ["A", "B", "C", "D", "E", "F", "G", "H"], "answer": 7, "cz": "Denisa má ráda zvířata, ale bojí se psů. Nerada celý den mluví s lidmi."}
]);
add("b1x-r3-late", "B1 Preliminary: exam practice", "Reading Part 3: how I stopped being late", "Read the text. Choose the right answer for each question.", [
  "I used to be late for everything: school, trains, even my own birthday party. My family told me that dinner was at six when it was really at half past, and so we all sat down together. I thought it was quite charming. It was a part of me, like my curly hair.",
  "What changed my mind wasn’t missing a plane, although I’ve done that twice. It was my friend Klára. One January evening she waited for me in front of a theatre for forty minutes, without gloves. She wasn’t even angry. “I brought a book this time,” she said. I looked at the book, and I felt worse than if she had shouted at me.",
  "After that I read everything I could find about time. Most of the advice was useless. One website told me to put all my clocks ten minutes forward, but I can count, so it only worked for a day. What did help was writing down how long things really take. I had always believed that I needed five minutes to leave the house. With the shoes, the keys and going back for my phone, it was twenty-two.",
  "I have been on time for almost a year now. When I arrive, there is often nobody there, and at first I hated those empty minutes. Now I watch the people around me, or I simply do nothing. I had forgotten how good that is, and I have started to look forward to it.",
  "Last Saturday I met Klára in front of the same theatre. I was there at ten to seven. At seven there was no Klára, and at quarter past she came running round the corner, red in the face and full of excuses. I only smiled and closed my book."
], [
  {"q": "What did the writer use to think about being late?", "options": ["It was the family’s fault.", "It was a serious problem.", "It was a nice part of the writer’s character.", "Nobody noticed it."], "answer": 2, "cz": "Co si autor dřív myslel o svém chození pozdě?"},
  {"q": "Why did the writer decide to change?", "options": ["Klára’s words made the writer feel bad.", "Klára got very angry.", "The writer had missed two planes.", "The writer had to wait in the cold."], "answer": 0, "cz": "Proč se autor rozhodl změnit?"},
  {"q": "What helped the writer most?", "options": ["putting the clocks forward", "reading about time every day", "leaving home five minutes earlier", "finding out how much time things take"], "answer": 3, "cz": "Co autorovi nejvíc pomohlo?"},
  {"q": "How does the writer feel about arriving early now?", "options": ["It is boring.", "It is a pleasure.", "It is a good time to work.", "It is annoying when friends are late."], "answer": 1, "cz": "Jak se autor dnes cítí, když přijde dřív?"},
  {"q": "What would the writer most likely say now?", "options": ["“Everybody is late sometimes, so why worry?”", "“I’m still looking for a way to be on time.”", "“I know now what it is like to wait for somebody.”", "“I don’t want to go out with Klára any more.”"], "answer": 2, "cz": "Co by autor teď nejspíš řekl?"}
]);
add("b1x-r4-shop", "B1 Preliminary: exam practice", "Reading Part 4: the shop without a shopkeeper", "Five sentences are missing from the text. Choose the right sentence for each gap. Three are not needed.", [
  "There is a small shop at the end of our valley, and nobody works in it. (1) ___ You take what you need, write it down in a thick notebook and put the money in a box.",
  "It hasn’t always been like that. For forty years the shop belonged to Mrs Bílá, who knew everybody’s favourite bread. (2) ___ When she stopped working, nobody wanted to take her place.",
  "The nearest supermarket is twenty kilometres away, and many people here are too old to drive. (3) ___ They met in the pub one evening and had an idea: what if the shop looked after itself?",
  "Our friends from the city said that everything would be stolen in a week. (4) ___ In three years only one thing has disappeared, a jar of honey. A month later somebody brought it back, empty, with the money inside.",
  "Each family looks after the shop for one week. (5) ___ My brother and I count the money then, and there is always a little more than there should be.",
  "The missing sentences:",
  "A. Some of their neighbours decided to help them.",
  "B. Ours is usually the first one in March.",
  "C. The supermarket closes at eight in the evening.",
  "D. It is open day and night, and there is no lock on the door.",
  "E. He sold it to a company from the city.",
  "F. They were wrong.",
  "G. She used to put it aside for them before they came.",
  "H. That is why the prices went up again."
], [
  {"q": "Which sentence fits gap (1)?", "options": ["A", "B", "C", "D", "E", "F", "G", "H"], "answer": 3, "cz": "Která věta patří do mezery (1)?"},
  {"q": "Which sentence fits gap (2)?", "options": ["A", "B", "C", "D", "E", "F", "G", "H"], "answer": 6, "cz": "Která věta patří do mezery (2)?"},
  {"q": "Which sentence fits gap (3)?", "options": ["A", "B", "C", "D", "E", "F", "G", "H"], "answer": 0, "cz": "Která věta patří do mezery (3)?"},
  {"q": "Which sentence fits gap (4)?", "options": ["A", "B", "C", "D", "E", "F", "G", "H"], "answer": 5, "cz": "Která věta patří do mezery (4)?"},
  {"q": "Which sentence fits gap (5)?", "options": ["A", "B", "C", "D", "E", "F", "G", "H"], "answer": 1, "cz": "Která věta patří do mezery (5)?"}
]);
add("b1x-r4-piano", "B1 Preliminary: exam practice", "Reading Part 4: a piano at the station", "Five sentences are missing from the text. Choose the right sentence for each gap. Three are not needed.", [
  "Two years ago somebody left an old piano at our railway station, next to the ticket machine. (1) ___ There was only a piece of paper on it that said “Play me”.",
  "For the first few days people walked around it as if it were asleep. (2) ___ She sat down with her school bag still on her back and played a song from a cartoon. Everybody stopped to listen.",
  "After that there was music almost every day. Some people played beautifully. (3) ___ Nobody minded, because the trains make much more noise.",
  "I started going to work a little earlier. I can’t play myself, but I like listening. (4) ___ He is a doctor, and he says that ten minutes at the piano are better than a cup of coffee.",
  "Last month the station manager wanted to take the piano away, because it needed repairing. (5) ___ In one week there was enough money in it, and now the piano sounds better than ever.",
  "The missing sentences:",
  "A. One man comes at seven every morning, in a suit and trainers.",
  "B. Then a girl of about ten came to catch her train.",
  "C. The tickets for the concert were too expensive.",
  "D. Her parents didn’t want to buy her one.",
  "E. Nobody knew who it belonged to.",
  "F. The passengers put a box next to it.",
  "G. So the girl stopped taking lessons.",
  "H. Others only knew one song and played it with one finger."
], [
  {"q": "Which sentence fits gap (1)?", "options": ["A", "B", "C", "D", "E", "F", "G", "H"], "answer": 4, "cz": "Která věta patří do mezery (1)?"},
  {"q": "Which sentence fits gap (2)?", "options": ["A", "B", "C", "D", "E", "F", "G", "H"], "answer": 1, "cz": "Která věta patří do mezery (2)?"},
  {"q": "Which sentence fits gap (3)?", "options": ["A", "B", "C", "D", "E", "F", "G", "H"], "answer": 7, "cz": "Která věta patří do mezery (3)?"},
  {"q": "Which sentence fits gap (4)?", "options": ["A", "B", "C", "D", "E", "F", "G", "H"], "answer": 0, "cz": "Která věta patří do mezery (4)?"},
  {"q": "Which sentence fits gap (5)?", "options": ["A", "B", "C", "D", "E", "F", "G", "H"], "answer": 5, "cz": "Která věta patří do mezery (5)?"}
]);
add("a2x-r2-cooks", "A2 Key: exam practice", "Reading Part 2: three young cooks", "Read about three people. Choose the right person for each question.", [
  "Nina. My grandmother had a small restaurant, and I was in her kitchen every day after school. She taught me to make soup when I was six. Now I cook for my family on Sundays. I never use a book or my phone. I just try the food, and then I know what it needs. My brother says that my soup is the best in town, but he can’t cook at all!",
  "Oscar. I started cooking last year because my mum began to work in the evenings. At first I could only make eggs! Then I found some good videos on the internet. I watch one every week and try something new. Last month I won a cooking competition at school. The prize was a big red pan, and I use it every day.",
  "Pavel. I love cakes, and I make one for every birthday in my class. I always follow the recipe in my old book, because when you make a mistake with a cake, you can’t change it later. I want to open a café one day, and my sister is going to work there too. I don’t like making dinner. It’s boring, and there are too many dirty plates."
], [
  {"q": "Who learned to cook from somebody in the family?", "options": ["Nina", "Oscar", "Pavel"], "answer": 0, "cz": "Kdo se naučil vařit od někoho z rodiny?"},
  {"q": "Who watches videos to learn something new?", "options": ["Nina", "Oscar", "Pavel"], "answer": 1, "cz": "Kdo se dívá na videa, aby se naučil něco nového?"},
  {"q": "Who doesn’t like cooking dinner?", "options": ["Nina", "Oscar", "Pavel"], "answer": 2, "cz": "Kdo nerad vaří večeři?"},
  {"q": "Who got something for winning?", "options": ["Nina", "Oscar", "Pavel"], "answer": 1, "cz": "Kdo něco dostal za výhru?"},
  {"q": "Who cooks without a recipe?", "options": ["Nina", "Oscar", "Pavel"], "answer": 0, "cz": "Kdo vaří bez receptu?"},
  {"q": "Who talks about a plan for the future?", "options": ["Nina", "Oscar", "Pavel"], "answer": 2, "cz": "Kdo mluví o plánu do budoucna?"},
  {"q": "Who makes things for other students?", "options": ["Nina", "Oscar", "Pavel"], "answer": 2, "cz": "Kdo dělá něco pro spolužáky?"}
]);
add("a2x-r2-camps", "A2 Key: exam practice", "Reading Part 2: three campsites", "Read about three campsites. Choose the right campsite for each question.", [
  "Green Farm. You can put your tent in our field, next to the cows and the horses. In the morning we bring you fresh milk and eggs, and children can help us with the animals. There is no shop here, but the village is only five minutes away on foot. We are open from May to September. Sorry, no dogs: our cat doesn’t like them!",
  "River Park. Our campsite is in the forest, by a clean river where you can swim and fish. It is very quiet, because all cars have to stay at the gate. You don’t need a tent: you can sleep in one of our ten small wooden houses. We have a shop, but it is only open in the morning. Your dog can stay for free.",
  "Sea View. The beach is on the other side of the road! We have a big pool, a restaurant and live music every evening in summer. You can rent a bike or take a surfing lesson. We are open all year, and some families even come at Christmas. Book early for July and August, because we are always full then."
], [
  {"q": "Where can you stay in the winter?", "options": ["Green Farm", "River Park", "Sea View"], "answer": 2, "cz": "Kde se dá bydlet v zimě?"},
  {"q": "Where can you take your dog?", "options": ["Green Farm", "River Park", "Sea View"], "answer": 1, "cz": "Kam si můžeš vzít psa?"},
  {"q": "Where do people have to walk to a shop?", "options": ["Green Farm", "River Park", "Sea View"], "answer": 0, "cz": "Odkud musí lidé do obchodu pěšky?"},
  {"q": "Where can you listen to a band at night?", "options": ["Green Farm", "River Park", "Sea View"], "answer": 2, "cz": "Kde si můžeš večer poslechnout kapelu?"},
  {"q": "Where can you stay if you haven’t got a tent?", "options": ["Green Farm", "River Park", "Sea View"], "answer": 1, "cz": "Kde můžeš bydlet, když nemáš stan?"},
  {"q": "Where can children look after animals?", "options": ["Green Farm", "River Park", "Sea View"], "answer": 0, "cz": "Kde se děti můžou starat o zvířata?"},
  {"q": "Where can you learn a new sport?", "options": ["Green Farm", "River Park", "Sea View"], "answer": 2, "cz": "Kde se můžeš naučit nový sport?"}
]);
add("a2x-r2-early", "A2 Key: exam practice", "Reading Part 2: people who get up early", "Read about three people. Choose the right person for each question.", [
  "Marta. I start work at two in the morning, when the town is asleep. I make bread and cakes with my brother, and at six we open the shop. I love the smell, but it is very hot in there, even in winter. I go to bed at five in the afternoon, so I never see my friends during the week.",
  "Ivan. I drive the first bus of the day, at twenty to five. I know all the people on it: nurses, cleaners and one man with a big dog. They talk to me and bring me coffee. I live next to the bus station, so I only need five minutes to get to work. The worst thing is driving when there is snow on the road.",
  "Rosa. People hear my voice at breakfast, but they don’t know that I’m in my pyjamas! I read the news on the radio from six to nine, and I do it at home. I have three alarm clocks, because once I didn’t wake up, and there was no news that day. At ten I go back to bed for two hours."
], [
  {"q": "Who gets hot drinks from other people?", "options": ["Marta", "Ivan", "Rosa"], "answer": 1, "cz": "Komu ostatní nosí něco teplého k pití?"},
  {"q": "Who works with somebody in the family?", "options": ["Marta", "Ivan", "Rosa"], "answer": 0, "cz": "Kdo pracuje s někým z rodiny?"},
  {"q": "Who doesn’t have to leave the house to go to work?", "options": ["Marta", "Ivan", "Rosa"], "answer": 2, "cz": "Kdo nemusí do práce vyjít z domu?"},
  {"q": "Who sometimes has a problem because of the weather?", "options": ["Marta", "Ivan", "Rosa"], "answer": 1, "cz": "Kdo má někdy problém kvůli počasí?"},
  {"q": "Who once slept too long?", "options": ["Marta", "Ivan", "Rosa"], "answer": 2, "cz": "Kdo jednou zaspal?"},
  {"q": "Who can’t meet friends from Monday to Friday?", "options": ["Marta", "Ivan", "Rosa"], "answer": 0, "cz": "Kdo se od pondělí do pátku nemůže vídat s přáteli?"},
  {"q": "Who goes back to bed in the morning?", "options": ["Marta", "Ivan", "Rosa"], "answer": 2, "cz": "Kdo si jde dopoledne zase lehnout?"}
]);
add("a2x-r2-boxes", "A2 Key: exam practice", "Reading Part 2: things people collect", "Read about three people. Choose the right person for each question.", [
  "Filip. I take a stone from every place I visit, and I write the name and the date on it. I have more than three hundred, and they are all in boxes under my bed. They cost nothing, but they are heavy! My mum isn’t happy when I bring more home. My favourite one is black. It’s from Iceland, and I was there with my grandpa.",
  "Greta. I collect old postcards. I’m not interested in the pictures, I like reading the messages. People wrote about the weather, about food, and sometimes about love. I buy them at the market on Saturdays for a few coins. My favourite ones are on the kitchen wall, and my friends always stop and read them.",
  "Hugo. I started when I was five. My dad drove a train, and he gave me old tickets to play with. Now I have tickets from thirty countries. I have only visited four of them, so most of the tickets come from friends. Last year there was a story about me in the newspaper. I would like to open a small museum one day."
], [
  {"q": "Who pays for the things?", "options": ["Filip", "Greta", "Hugo"], "answer": 1, "cz": "Kdo za ty věci platí?"},
  {"q": "Who has things from places that he or she doesn’t know?", "options": ["Filip", "Greta", "Hugo"], "answer": 2, "cz": "Kdo má věci z míst, která nezná?"},
  {"q": "Who writes something on the things?", "options": ["Filip", "Greta", "Hugo"], "answer": 0, "cz": "Kdo na ty věci něco píše?"},
  {"q": "Whose things can visitors see on the wall?", "options": ["Filip", "Greta", "Hugo"], "answer": 1, "cz": "Čí věci můžou návštěvy vidět na zdi?"},
  {"q": "Who started because of a parent’s job?", "options": ["Filip", "Greta", "Hugo"], "answer": 2, "cz": "Kdo začal kvůli práci jednoho z rodičů?"},
  {"q": "Who has a parent who isn’t happy about the things?", "options": ["Filip", "Greta", "Hugo"], "answer": 0, "cz": "Komu to jeden z rodičů nechválí?"},
  {"q": "Who did people read about?", "options": ["Filip", "Greta", "Hugo"], "answer": 2, "cz": "O kom si lidé mohli přečíst?"}
]);
add("a2x-r3-phone", "A2 Key: exam practice", "Reading Part 3: my week without a phone", "Read the text. Choose the right answer for each question.", [
  "Two weeks ago my phone broke, and the man in the shop said, “You can have it back next Friday.” A whole week without a phone! I was angry with him, with my dad, and most of all with our cat. She had pushed it off the table.",
  "The first day was the worst. On the bus I didn’t know what to do with my hands. Everybody was looking at a screen, and I was looking at them. Then an old man sat down next to me and asked me about my guitar. He played in a band when he was young, and he told me funny stories all the way to school.",
  "On Wednesday I had to meet my friend Nela in town. Without a phone I couldn’t write “Sorry, I’m late!”, so I left home early. I was there ten minutes before her. That never happens! Nela was so surprised that she took a photo of me.",
  "In the evenings I had a lot of time. I read half a book, helped Dad with dinner and went to bed before eleven. I thought that I would miss my games, but I didn’t. I missed music.",
  "On Friday I got my phone back. There were 214 messages. I read ten and then I put the phone in my bag. The old man was on the bus again, and I wanted to hear the end of his story."
], [
  {"q": "Why did the writer’s phone break?", "options": ["The writer’s dad sat on it.", "The cat pushed it onto the floor.", "The writer left it on the bus."], "answer": 1, "cz": "Proč se autorčin telefon rozbil?"},
  {"q": "What happened on the bus on the first day?", "options": ["The writer talked to somebody new.", "The writer played the guitar.", "The writer helped an old man."], "answer": 0, "cz": "Co se stalo první den v autobuse?"},
  {"q": "Why was Nela surprised?", "options": ["Her friend had no phone.", "Her friend took a photo.", "Her friend wasn’t late."], "answer": 2, "cz": "Proč byla Nela překvapená?"},
  {"q": "What did the writer miss most?", "options": ["songs", "games", "messages"], "answer": 0, "cz": "Co autorce chybělo nejvíc?"},
  {"q": "What did the writer do when the phone was back?", "options": ["She answered all the messages.", "She read only some of the messages.", "She showed the old man her phone."], "answer": 1, "cz": "Co autorka udělala, když měla telefon zpátky?"}
]);
add("a2x-r3-island", "A2 Key: exam practice", "Reading Part 3: a school with four students", "Read the text. Choose the right answer for each question.", [
  "When I finished university, I wanted to teach in a big city. But my first job was on an island with sixty people, two hundred sheep and one small school. The school had four students. The youngest was five and the oldest was eleven, and they were all in one room.",
  "I was worried. How can you teach one child to read and another one to do difficult maths at the same time? The children showed me. The big ones helped the small ones, and they enjoyed it. After a month I understood that they were a very good team.",
  "The winter was difficult. When the sea is bad, the boat can’t come, and once we had no fresh bread or fruit for nine days. I wanted to go home. But every evening somebody came to my door with soup, fish or a cake. I never told anybody that I was sad. They just knew.",
  "In the summer I got a letter from a big school in the city. They had a job for me. I read the letter three times, and then I went to the beach, where my four students were swimming. “Are you going to leave us?” the youngest one asked.",
  "That was six years ago. Now I have seven students, and you can still find me on the beach after school."
], [
  {"q": "Where did the writer want to work at first?", "options": ["on a farm", "on an island", "in a city"], "answer": 2, "cz": "Kde chtěl autor původně pracovat?"},
  {"q": "What made the lessons easier?", "options": ["The older children worked with the younger ones.", "The children were all the same age.", "The writer had two rooms."], "answer": 0, "cz": "Co hodiny usnadnilo?"},
  {"q": "Why was there no fresh fruit for nine days?", "options": ["because the shop was closed", "because of the weather", "because nobody liked it"], "answer": 1, "cz": "Proč devět dní nebylo čerstvé ovoce?"},
  {"q": "Why did people bring food to the writer?", "options": ["The writer asked them for help.", "They saw that the writer wasn’t happy.", "The writer couldn’t cook."], "answer": 1, "cz": "Proč lidé autorovi nosili jídlo?"},
  {"q": "What did the writer do in the end?", "options": ["stayed at the small school", "took the job in the city", "stopped teaching"], "answer": 0, "cz": "Jak se autor nakonec rozhodl?"}
]);
add("a2x-r3-last", "A2 Key: exam practice", "Reading Part 3: the last man in the race", "Read the text. Choose the right answer for each question.", [
  "My name is Karel, I’m 58, and last Sunday I finished a race last. There were 640 people in front of me. I’m very happy about it.",
  "Three years ago I couldn’t walk up to my flat on the third floor without stopping. My doctor didn’t give me any tablets. She said, “Get a dog.” So I did. Bruno is big and brown, and he is never tired. He wants to go out at six in the morning in any weather.",
  "First we only walked. Then one day Bruno saw a rabbit, and I had to run. I was surprised that I could! After that we ran a little every day, from one tree to the next. My neighbours laughed at us, but after some months two of them asked if they could come too.",
  "The race was ten kilometres long, and dogs couldn’t take part. I felt strange without Bruno. After seven kilometres my legs hurt, and I wanted to sit down. Then I heard a dog. My wife was standing there with Bruno, and he was louder than all the other people together.",
  "When I arrived, the man with the clock was already putting his things in the car. He stopped, took the clock out again and shouted my time. I have never felt so fast."
], [
  {"q": "What did the doctor tell Karel to do?", "options": ["get an animal", "take some tablets", "move to another flat"], "answer": 0, "cz": "Co doktorka Karlovi poradila?"},
  {"q": "Why did Karel run for the first time?", "options": ["It started to rain.", "His neighbours asked him to.", "His dog wanted to catch a rabbit."], "answer": 2, "cz": "Proč Karel poprvé běžel?"},
  {"q": "What did two of the neighbours do in the end?", "options": ["They bought a dog.", "They ran with Karel.", "They laughed at Karel."], "answer": 1, "cz": "Co dva sousedi nakonec udělali?"},
  {"q": "What helped Karel when he was tired?", "options": ["He sat down for a few minutes.", "His wife ran with him.", "He heard his dog."], "answer": 2, "cz": "Co Karlovi pomohlo, když byl unavený?"},
  {"q": "How does Karel feel about the race?", "options": ["pleased, although he was last", "sad, because he was last", "angry with the man with the clock"], "answer": 0, "cz": "Jak se Karel na závod dívá?"}
]);
add("a2x-r3-suitcase", "A2 Key: exam practice", "Reading Part 3: the wrong suitcase", "Read the text. Choose the right answer for each question.", [
  "Last summer I flew to Portugal for a week. At the airport I took my blue suitcase, got on a bus and went to the hotel. When I opened the suitcase, there were no clothes in it. There were eleven pairs of children’s shoes, a music book and a big bag of sweets.",
  "I called the airport, but nobody there could help me before Monday. Then I found a phone number in the music book. A woman answered in Portuguese. I don’t speak Portuguese and she didn’t speak English, so we both said “suitcase” many times and laughed. In the end her son took the phone. He was nine, and his English was excellent.",
  "His mother was a music teacher. She bought the shoes for the children in her school, because some of their families didn’t have much money. She needed the suitcase that evening. There was a concert, and the children wanted to wear their new shoes!",
  "I took a taxi to the school. My own suitcase was waiting for me next to the piano. I only wanted to take it and leave, but they gave me a chair in the first row. The children played for an hour. It was a little too loud, and it was wonderful.",
  "I have been back twice since then. I always bring a blue suitcase, and there are never any clothes for me in it."
], [
  {"q": "What was the problem with the suitcase?", "options": ["It was empty.", "It was somebody else’s.", "It was broken."], "answer": 1, "cz": "Co bylo s kufrem špatně?"},
  {"q": "How did the writer find the owner?", "options": ["The airport helped.", "The hotel knew her.", "There was a phone number in a book."], "answer": 2, "cz": "Jak autor našel majitelku?"},
  {"q": "Why did the woman need the suitcase that evening?", "options": ["The children needed the shoes.", "She was flying home.", "She wanted to play from the book."], "answer": 0, "cz": "Proč ta paní potřebovala kufr ještě večer?"},
  {"q": "What did the writer do at the school?", "options": ["took the suitcase and left", "listened to the children", "played the piano"], "answer": 1, "cz": "Co autor ve škole dělal?"},
  {"q": "What is probably in the writer’s suitcase now?", "options": ["the writer’s summer clothes", "nothing", "things for the children"], "answer": 2, "cz": "Co má teď autor v kufru nejspíš?"}
]);
add("cae-r5-manual", "C1 Advanced: exam practice", "Reading Part 5: the man who wrote instructions", "Read the text. Choose the answer which fits best according to the text.", [
  "My grandfather wrote instruction manuals, which is a job that people assume nobody has. When I told a school friend, she said that surely machines came with them, in the way that apples come with skins. He was rather pleased by this. A good manual, he used to say, ought to seem as if nobody had written it.",
  "He had begun as an engineer, and not a distinguished one. By his own account he was moved into the office because he asked too many questions on the factory floor. There he was handed a booklet for a washing machine and told to “tidy up the commas”. Instead he took the booklet home, gave it to my grandmother together with the machine itself, and sat in the corner with a notebook while she tried to follow it. She was not allowed to ask him anything. She has never entirely forgiven him, but the notebook filled up quickly, and the method, which these days has an impressive name and its own conferences, served him for the next thirty-one years.",
  "What he learned from that kitchen was that readers of manuals are not calm. They are kneeling on a wet floor, or it is Christmas Eve and a child is watching. They will not begin at page one, whatever page one tells them. So he put the thing that could hurt you first, the thing you probably wanted second, and the history of the company nowhere at all. This last decision led to the only serious row of his career, and he won it by reading the managing director’s introduction aloud, slowly, in front of a flooded machine.",
  "I have some of his manuals at home, and I am struck by how much he left out. Beginners explain everything, because they are afraid of being blamed. It takes a certain nerve to decide that the reader can be trusted to find the plug. Yet he was never brief for the sake of it. If a step was easy to get wrong, he would slow down, and sometimes there is a sentence that no engineer would have thought necessary: “You will hear a loud click. This is normal.” He told me he was prouder of that line than of anything else he wrote.",
  "I write novels, and I am often asked who influenced me. I give the answers that are expected. It would take too long to explain that I learned my trade from a booklet about a dishwasher, and that whenever a chapter will not come right, I imagine somebody on their knees in the kitchen, in a hurry, wondering whether that noise was supposed to happen.",
], [
  {"q": "How did the writer’s grandfather react to the school friend’s comment?", "options": ["He was hurt that she did not value his work.", "He took it as a kind of compliment.", "He thought that she had misunderstood machines.", "He used it to explain what his job was."], "answer": 1, "cz": "Jak dědeček reagoval na poznámku spolužačky?"},
  {"q": "What do we learn about his move to the office?", "options": ["It was a reward for his talent as an engineer.", "He had asked for it several times.", "His questions had become a nuisance in the factory.", "He was needed there because of his good grammar."], "answer": 2, "cz": "Co se dozvídáme o jeho přesunu do kanceláře?"},
  {"q": "Why did he watch his wife use the washing machine?", "options": ["He wanted to see where the instructions failed.", "He hoped that she would help him to write them.", "He needed to check that the machine was safe.", "He was asked to do so by his employer."], "answer": 0, "cz": "Proč se díval, jak jeho žena používá pračku?"},
  {"q": "What was the “serious row” about?", "options": ["A machine which had flooded someone’s kitchen.", "The order in which safety information was given.", "His refusal to start at page one.", "A text about the company that he wanted to remove."], "answer": 3, "cz": "O co šlo v té velké hádce?"},
  {"q": "The line “You will hear a loud click” is mentioned as an example of", "options": ["something that only beginners would include.", "his understanding of what might worry a reader.", "his habit of keeping sentences short.", "a mistake that other engineers had made."], "answer": 1, "cz": "Příkladem čeho je věta „You will hear a loud click“?"},
  {"q": "In the last paragraph, the writer suggests that", "options": ["novels should be as clear as instructions.", "interviewers are not interested in the truth.", "she would rather have been an engineer.", "thinking about the reader helps her when she is stuck."], "answer": 3, "cz": "Co autorka naznačuje v posledním odstavci?"}
]);
add("cae-r6-cities", "C1 Advanced: exam practice", "Reading Part 6: should cars leave the city centre?", "Read what four writers think. For each question choose A, B, C or D.", [
  "A. Every city that has closed its centre to cars was told that the shops would die. I have looked at the figures from eleven of them, and in nine the takings went up within two years. People on foot spend less at a time but come more often. What the figures do not show is who is doing the spending. Rents rise, the ironmonger goes, and a shop selling scented candles arrives. I support the closures, but let us not pretend that everybody wins.",
  "B. It is easy to be in favour of a car-free centre if you live in it. My parents live in a village with two buses a day, and for them the centre has simply become further away. Those who design these schemes talk about the quiet and the clean air, and they are right about both. But they should be made to do their weekly shopping from my parents’ house, without a car, before they are allowed to draw a single line on the map.",
  "C. Nobody in our town misses the traffic, and hardly anybody will admit to having defended it. I did defend it, in this very newspaper. I argued that my customers would vanish, and I was wrong: my bookshop has had its three best years. I still think that it was done too fast. We learned about the closing date from a poster, and some of my neighbours went under in the first winter who might have been saved by six months’ warning.",
  "D. We keep discussing cars when we should be discussing buses. Where public transport is frequent and cheap, a centre without traffic is hardly noticed. Where it is not, the change punishes whoever lives furthest out. The order matters: first the buses, then the barriers. Most councils do it the other way round, since a barrier costs almost nothing and can be photographed. As for the shops, I have yet to see convincing evidence in either direction.",
], [
  {"q": "Which writer shares B’s concern about people who live a long way from the centre?", "options": ["A", "B", "C", "D"], "answer": 3, "cz": "Kdo má stejnou obavu jako B o lidi, kteří bydlí daleko?"},
  {"q": "Which writer disagrees with A about what is known of the effect on business?", "options": ["A", "B", "C", "D"], "answer": 3, "cz": "Kdo se s A neshodne v tom, co se ví o vlivu na obchody?"},
  {"q": "Which writer’s opinion has been changed by their own experience?", "options": ["A", "B", "C", "D"], "answer": 2, "cz": "Kdo změnil názor podle vlastní zkušenosti?"},
  {"q": "Which writer, like C, thinks that some local businesses lose because of the change?", "options": ["A", "B", "C", "D"], "answer": 0, "cz": "Kdo si stejně jako C myslí, že některé místní obchody na změně prodělají?"}
]);
add("cae-r7-bell", "C1 Advanced: exam practice", "Reading Part 7: the village that bought its own bell", "Six paragraphs have been removed from the text. Choose the right paragraph for each gap. There is one extra paragraph.", [
  "The bell of Horni Lhota weighs as much as a small car, and for most of the last century nobody in the village had heard it. It had been taken down in the war, along with thousands of others, to be melted.",
  "(1) ___",
  "The photograph was taken in a harbour in northern Germany. It showed a field of bells standing in rows like cups on a shelf, and on the nearest of them you could read two words and a date.",
  "(2) ___",
  "The reply took five months. Yes, the bell existed. It had never been melted, and since 1951 it had been hanging in a school, where it rang for the end of lessons.",
  "(3) ___",
  "This might have been the end of the story. But the headmaster, who had grown fond of his visitors, made them an offer as they were leaving.",
  "(4) ___",
  "Raising the money took three years, and it was not raised in any sensible way. There was a calendar of local dogs. There was a dinner at which the soup was sold by the spoon.",
  "(5) ___",
  "In the end, two thirds of the sum came from people who had moved away and who, it turned out, had been waiting for somebody to ask.",
  "(6) ___",
  "It now rings at noon and at six. One family has complained about the noise, and the mayor tells me, with great satisfaction, that they are new.",
  "The missing paragraphs:",
  "A. Somebody had to go and see. Four villagers drove through the night in a borrowed van, and when the bell rang at ten to eleven, one of them had to sit down on the stairs.",
  "B. So everyone believed until 2009, when the retired postman, who spends his evenings looking at old pictures on the internet, called his wife over to the screen.",
  "C. If the village could pay for a new bell for the school, he said, they could have the old one back. Nobody in the van spoke until they reached the border.",
  "D. Those words were the name of the village. The mayor wrote to the harbour that same night, in German corrected by the postman’s granddaughter.",
  "E. The war had other consequences for the region. Several factories were never rebuilt, and many young people left to look for work in the cities.",
  "F. They came back for the day it was hung. The crane driver, who was being paid by the hour, switched off his engine and refused to say what he was owed.",
  "G. None of this brought in very much. What it did was get the village talked about, and a newspaper article about the soup was passed from one former resident to another.",
], [
  {"q": "Which paragraph fits gap (1)?", "options": ["A", "B", "C", "D", "E", "F", "G"], "answer": 1, "cz": "Který odstavec patří do mezery (1)?"},
  {"q": "Which paragraph fits gap (2)?", "options": ["A", "B", "C", "D", "E", "F", "G"], "answer": 3, "cz": "Který odstavec patří do mezery (2)?"},
  {"q": "Which paragraph fits gap (3)?", "options": ["A", "B", "C", "D", "E", "F", "G"], "answer": 0, "cz": "Který odstavec patří do mezery (3)?"},
  {"q": "Which paragraph fits gap (4)?", "options": ["A", "B", "C", "D", "E", "F", "G"], "answer": 2, "cz": "Který odstavec patří do mezery (4)?"},
  {"q": "Which paragraph fits gap (5)?", "options": ["A", "B", "C", "D", "E", "F", "G"], "answer": 6, "cz": "Který odstavec patří do mezery (5)?"},
  {"q": "Which paragraph fits gap (6)?", "options": ["A", "B", "C", "D", "E", "F", "G"], "answer": 5, "cz": "Který odstavec patří do mezery (6)?"}
]);
add("cae-r8-languages", "C1 Advanced: exam practice", "Reading Part 8: learning a language late", "Which person says each thing? Choose A, B, C or D. You can use a letter more than once.", [
  "A. Judit. At sixty-three I enrolled on a beginners’ course in Finnish, and my children asked if I was feeling all right. There was no reason, and that was the attraction. Everything I had studied before was for an exam or a salary. I am slow, and I forget on Thursday what I knew on Tuesday, but I have stopped apologising for it. Our teacher is twenty-six and has the gift of never looking surprised. If she were a fraction less patient, half the class would have disappeared by Christmas.",
  "B. Rafael. I moved to Prague for love, and the love lasted less long than the grammar. By then I had a flat, a dog and a favourite baker, so I stayed. I never took a class. I learned from the people in my building, which means that my Czech is fluent, friendly and, I am told, about eighty years old. Young people giggle when I speak. I could correct it, I suppose, but I would be giving up the voice of the woman downstairs, and she is no longer with us.",
  "C. Ingrid. I had worked with Spanish suppliers for a decade, always in English, and considered that perfectly normal. Then one of them made a joke, everybody laughed, and somebody kindly translated it for me. I booked a course that evening. What surprised me was how little I had understood of the people themselves. In English they were correct and a bit dull. In their own language they turned out to be the funniest people I have ever done business with.",
  "D. Yusuf. People say that children learn without effort. I have two, and I can tell you that they cry over it, they just forget that they did. An adult has advantages. I knew what a verb was, I knew how to study, and I could decide which words I needed, which for a plumber are not the ones in the textbook. What I lacked was time, so I put the recordings on in the van. I passed my exam between two blocked sinks.",
], [
  {"q": "Who enjoys learning something that has no practical purpose?", "options": ["A", "B", "C", "D"], "answer": 0, "cz": "Koho baví učit se něco bez praktického důvodu?"},
  {"q": "Who has decided not to change the way they speak?", "options": ["A", "B", "C", "D"], "answer": 1, "cz": "Kdo se rozhodl svou řeč neměnit?"},
  {"q": "Who questions a common belief about young learners?", "options": ["A", "B", "C", "D"], "answer": 3, "cz": "Kdo zpochybňuje běžnou představu o dětech?"},
  {"q": "Who changed their opinion of some people after learning their language?", "options": ["A", "B", "C", "D"], "answer": 2, "cz": "Kdo změnil názor na lidi, když se naučil jejich jazyk?"},
  {"q": "Who praises somebody for making students feel comfortable?", "options": ["A", "B", "C", "D"], "answer": 0, "cz": "Kdo chválí někoho za to, že se u něj studenti cítí dobře?"},
  {"q": "Who fitted learning into the working day?", "options": ["A", "B", "C", "D"], "answer": 3, "cz": "Kdo se učil během pracovního dne?"},
  {"q": "Who was pushed into action by feeling left out?", "options": ["A", "B", "C", "D"], "answer": 2, "cz": "Koho přimělo začít to, že se cítil mimo?"},
  {"q": "Who learned without any formal teaching?", "options": ["A", "B", "C", "D"], "answer": 1, "cz": "Kdo se učil úplně bez výuky?"},
  {"q": "Who says that they no longer feel bad about making slow progress?", "options": ["A", "B", "C", "D"], "answer": 0, "cz": "Kdo už se netrápí tím, že mu to jde pomalu?"},
  {"q": "Who stayed in a country although the original reason was gone?", "options": ["A", "B", "C", "D"], "answer": 1, "cz": "Kdo zůstal v zemi, i když původní důvod zmizel?"}
]);
Object.assign(window.EXERCISES = window.EXERCISES || {}, ADD);
})();
