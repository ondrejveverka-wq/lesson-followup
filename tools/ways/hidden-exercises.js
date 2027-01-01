/* Long texts for the hidden exercises of the big roads (our own tests and first checks), 1 Jan 2027. All texts are our own.
   Not in practice/, so that no list, search or count knows them; tools/seo/build.js gives each a page of its own. Same form as practice/exercises-exam.js, the one-line reasons are at the end. */
const ADD = {};
const add = (slug, pack, title, instructions, paras, items) => { ADD[slug] = { ...(/-5$/.test(slug) ? { split: true } : {}), type: 'story', exam: true, level: 'B1', pack, area: 'grammar', tags: ['exam', 'reading'], title, description: instructions, instructions, pages: [paras], items }; };
add("hid-mat-test-5", "Maturita: exam practice", "Our test, Part 5: five short texts", "Read the five texts. Choose the right answer for each question.", [
  "The Letter in the Cookery Book || When Hana Dvorská took an old cookery book home from her local library last month, she was only looking for a soup recipe. Between two pages she found a letter from 1974. At first she thought it was somebody’s shopping list, but it was a birthday letter from a woman called Ruth to her sister. There was a stamp on the envelope, but it had clearly never been posted. Hana asked the librarians for help. They couldn’t tell her who had borrowed the book so long ago, so she sent a photo of the letter to the local newspaper. Two days after it was printed, Ruth’s daughter called her. Ruth is 91 now, and she still remembers writing the letter. She had always believed that her sister was too busy to answer it.",
  "Riverside Pool: changes from 1 March || From 1 March the big pool will be closed for repairs for six weeks. The children’s pool and the sauna will stay open as usual. During the repairs, adults can swim at Hill Street Pool for the same price. Just show your Riverside card at the entrance. Please note that Hill Street Pool is closed on Mondays and that you have to bring your own lock for the lockers there. Our courses for beginners will not move to Hill Street. They will go on here as soon as the big pool opens again. If you have already paid for a course, you don’t need to do anything: we will add the six weeks at the end. People who would prefer to have their money back should write to us before the end of February.",
  "Every weekday morning, passengers on bus number 14 in a small Scottish town meet Buster, a black dog that travels alone. He gets on outside his house, takes a seat by the window and gets off three stops later, at the park. After an hour of running around he waits at the bus stop and goes home again. His owner, Alan Reid, used to take him there every day, until he hurt his leg and had to stay at home for two months. One morning Buster simply got on the bus without him. Some passengers were worried and called the police, but the driver knew the dog and explained everything. Alan’s leg is fine now, and he could go with Buster again. “I tried,” he laughs, “but he went and sat next to somebody else.”",
  "A box for my sister (Tereza’s blog, 12 October) || My sister lives in Canada, and every year I send her a box for her birthday. It has to leave on Friday, so I’m a little nervous. The socks that our grandma made are already inside, and so is the book I bought in the summer. I wanted to add Czech chocolate as I did last year, but it arrived broken then, so not this time. I baked some gingerbread this morning. It’s still too soft to pack, so it’ll go in tomorrow. Mum has promised me a photo from our holiday, but she hasn’t printed it yet. If I don’t have it by Friday, I’ll send it by e-mail. What do you put in your boxes for people who live far away?",
  "The Restaurant Where Nobody Shouts || At first, guests at the Silent Table think that something is wrong. Nobody says hello, there is no music, and the waiters only smile. The restaurant was opened in 2021 by Claire Morel, who had worked in noisy kitchens for twenty years. People usually guess that she was tired of the noise, but her reason was different. Her youngest son, Louis, was born deaf, and when the family went out for dinner, waiters always spoke to his parents instead of him. In Claire’s restaurant everybody orders with their hands, and small pictures on the tables show guests how to do it. Four of the six waiters are deaf too. “It isn’t a sad place,” says Claire. “People laugh a lot here, and now it’s Louis who orders for all of us.”",
], [
  {"q": "25. What do we learn about the letter?", "options": ["Ruth wrote it to her daughter.", "Ruth’s sister never got it.", "A librarian found it in a book.", "There was a recipe in it."], "answer": 1, "cz": "Co se dozvíme o dopisu?"},
  {"q": "26. What should people do if they have paid for a course and still want to take it?", "options": ["go to Hill Street Pool", "pay for six more weeks", "write to the pool in February", "wait until the big pool is open again"], "answer": 3, "cz": "Co mají udělat lidé, kteří kurz zaplatili a pořád na něj chtějí chodit?"},
  {"q": "27. What is the best title for this text?", "options": ["Man Loses His Dog on a Bus", "Police Take a Dog off a Bus", "Dog Goes to the Park Without His Owner", "Bus Driver Looks After a Sick Man’s Dog"], "answer": 2, "cz": "Jaký je nejlepší název pro tenhle text?"},
  {"q": "28. What is Tereza going to put in the box tomorrow?", "options": ["a photo from a holiday", "some chocolate", "something she has baked", "warm socks"], "answer": 2, "cz": "Co dá Tereza do krabice zítra?"},
  {"q": "29. Why did Claire open her restaurant?", "options": ["She was tired of noisy kitchens.", "She wanted her son to be treated like other guests.", "Her son needed a job.", "She wanted to teach waiters a new language."], "answer": 1, "cz": "Proč Claire otevřela restauraci?"},
]);
add("hid-mat-test-6", "Maturita: exam practice", "Our test, Part 6: the toy museum", "Read the text. Is each sentence true or false?", [
  "The Marlow Toy Museum opened in 2009 in an old bakery. It belongs to two sisters, Grace and Olivia Hart. Most visitors think that the sisters played with the toys when they were little, but nearly all of them were collected by their uncle, who travelled a lot as an engineer. After he died, they found more than two thousand toys in his house. Olivia wanted to sell them. It was Grace who talked her into showing them to people instead.",
  "It took them two years to get everything ready. The building itself was not the problem: they painted the walls and changed the windows in a few weeks. What took so long was finding out where each toy came from and how old it was. They could not have done it without a group of students from the local university, who worked there in their holidays and did not want any money for it.",
  "The Train Room || The biggest room is on the ground floor. There is a model railway with eleven trains, and children may control three of them themselves. The others are too old to be touched. The trains run every half hour, and from Monday to Friday there is an extra show at four o’clock.",
  "The Doll’s House Room || Upstairs you will find forty doll’s houses. The oldest one was made in 1820 for a family in Bath. When you look inside, you can see small electric lights, which were added a hundred years later. Taking photos is allowed everywhere in the museum except in this room, because strong light could damage the old paper on the walls.",
  "The Repair Shop || On the top floor you can watch Olivia repair old toys. She only works there at weekends, because she is a nurse during the week. If you have a broken toy at home, you can bring it, and she will tell you if it can be saved. Her advice is free, but you pay for the repair.",
  "Your visit || The museum is open every day except Tuesday, from ten to five. Tickets cost £8 for adults and £4 for children under 15. You can buy them online or at the door for the same price, but if you have an online ticket, you don’t have to wait in the queue. Keep your ticket: you can come back once more within a month for free. The café closed last winter, but there are tables in the garden where you can eat your own food.",
], [
  {"q": "30. Most of the toys belonged to Grace and Olivia when they were children.", "options": ["True", "False"], "answer": 1, "cz": "Většina hraček patřila Grace a Olivii, když byly malé."},
  {"q": "31. At first the sisters had different ideas about what to do with the toys.", "options": ["True", "False"], "answer": 0, "cz": "Sestry nejdřív nebyly zajedno v tom, co s hračkami udělat."},
  {"q": "32. Working on the building took longer than finding information about the toys.", "options": ["True", "False"], "answer": 1, "cz": "Práce na budově trvala déle než hledání informací o hračkách."},
  {"q": "33. The students helped the sisters for free.", "options": ["True", "False"], "answer": 0, "cz": "Studenti sestrám pomáhali zadarmo."},
  {"q": "34. Children can control all the trains in the Train Room.", "options": ["True", "False"], "answer": 1, "cz": "Děti můžou ovládat všechny vlaky."},
  {"q": "35. The oldest doll’s house had electric lights when it was made.", "options": ["True", "False"], "answer": 1, "cz": "Nejstarší domeček měl elektrická světla, už když vznikl."},
  {"q": "36. Visitors can’t take photos of the doll’s houses.", "options": ["True", "False"], "answer": 0, "cz": "Návštěvníci si domečky pro panenky nesmějí fotit."},
  {"q": "37. You can see Olivia at work in the museum on Wednesdays.", "options": ["True", "False"], "answer": 1, "cz": "Ve středu můžeš v muzeu vidět Olivii při práci."},
  {"q": "38. Tickets are cheaper online.", "options": ["True", "False"], "answer": 1, "cz": "Lístky jsou na internetu levnější."},
  {"q": "39. Visitors can eat food from home at the museum.", "options": ["True", "False"], "answer": 0, "cz": "Návštěvníci můžou v muzeu sníst jídlo z domova."},
]);
add("hid-mat-test-7", "Maturita: exam practice", "Our test, Part 7: the slowest man in the race", "Read the text. Choose the right answer for each question.", [
  "I was never good at sport. At school I was the boy who always forgot his trainers, and not by accident. So when I told my friends that I was going to run a marathon at the age of 38, they thought it was a joke. My doctor had been telling me to move more for years, and my colleagues had invited me to their running club several times. I always said no. What finally made me start was my daughter Ella. She was seven then, and one day she asked me to race her to the end of our street. I lost, and I couldn’t speak for five minutes. She wasn’t laughing at me. She looked frightened, and I couldn’t forget that look.",
  "The first months were awful. I trained alone and early in the morning, because I didn’t want the neighbours to see me. My knees hurt, it rained all the time, and my new shoes, which had cost me a lot of money, were too small. I read in every magazine that runners feel happy after a few kilometres. I only felt hungry. Then, some time in April, I noticed that I was planning dinner while I was running. For the first time I wasn’t thinking about my legs. That was the moment when I knew I could do it.",
  "On the day of the race I woke up at four. I had expected to be nervous, but strangely I wasn’t. I was bored, because there was nothing to do until nine. At the start I stood next to a man in his seventies who was running his thirtieth marathon. He gave me one piece of advice: “Let everybody pass you.” I was good at that. By the tenth kilometre almost everyone had passed me, including him. By the thirtieth, people were already taking down the signs along the road.",
  "I finished in six hours and forty minutes. The music had stopped and the crowd had gone home. There were no medals left, because the organisers had ordered too few. My wife wanted to go and complain, but I didn’t let her. I was looking at Ella, who was running towards me with a piece of paper on a string. She had drawn a medal for me while she was waiting. It said LAST in big gold letters. I still have it above my desk, next to my university diploma.",
  "People often ask me if I’m going to run another marathon. I don’t think so. Training takes a lot of time, and I’d rather spend my weekends with my family. But I haven’t stopped running. Every Sunday Ella and I run to the bakery and back. She’s eleven now, and she always wins. When somebody at work says that they are too old or too slow to start with something, I don’t give them any advice. I just show them a photo of my medal.",
], [
  {"q": "40. What made the writer start running?", "options": ["His doctor told him to.", "His daughter was worried about him.", "His colleagues invited him.", "His friends laughed at him."], "answer": 1, "cz": "Co autora přivedlo k běhání?"},
  {"q": "41. What was different in April?", "options": ["Running started to make him happy.", "He bought bigger shoes.", "He could think about other things while he was running.", "He began to run with other people."], "answer": 2, "cz": "Co se změnilo v dubnu?"},
  {"q": "42. How did he feel on the morning of the race?", "options": ["nervous", "hungry", "proud", "bored"], "answer": 3, "cz": "Jak se cítil ráno před závodem?"},
  {"q": "43. What happened at the end of the race?", "options": ["He didn’t get an official medal.", "A lot of people were waiting for him.", "His wife complained to the organisers.", "He met the old man again."], "answer": 0, "cz": "Co se stalo na konci závodu?"},
  {"q": "44. What does the writer want to show with his story?", "options": ["Everybody should run a marathon.", "Races should be organised better.", "You don’t have to win to be proud of yourself.", "Running is best when you are young."], "answer": 2, "cz": "Co chce autor svým příběhem ukázat?"},
]);
add("hid-mat-test-8", "Maturita: exam practice", "Our test, Part 8: a place for a holiday", "Choose the best place for each person. Two places are not needed.", [
  "A. Rose Cottage || A house for four people in a quiet village. Five minutes from the door there is a place where you can swim in the river. Dogs are welcome, and there is a garden for them. There is no internet, and most guests say that is why they come. £65 a night, three nights or more.",
  "B. Hill Farm || Three bedrooms for up to six people. Breakfast with our own eggs is included. Because of the farm animals, please leave your dog at home. Good internet in all the rooms. The nearest place to swim is twenty kilometres away. £90 a night, two nights or more.",
  "C. Lake House || Six people can stay in this modern house with its own beach. Fast internet, a big kitchen and two boats. Sorry, no dogs. We only take guests for a whole week. £120 a night.",
  "D. Forest Cabin || A small wooden cabin for two, a long way from everything. Your dog will love it. There is no electricity and no internet, and the nearest shop is eight kilometres away, so come by car. £40 a night. You can stay for just one night.",
  "E. The Boathouse || Four people can sleep here, right on the lake: you can jump into the water from the kitchen. Dogs are welcome and they usually jump in first. Fast internet. £95 a night, three nights or more.",
  "F. The Old Mill || A house for six next to a river. The water is beautiful but too fast, so nobody is allowed to swim there. Dogs are welcome, and so are muddy boots. Good internet, large TV. £85 a night, two nights or more.",
  "G. Station House || A flat for up to four people in the centre of the town, two minutes on foot from the railway station. Good internet and a small kitchen. No animals, please. £60 a night. You can stay for just one night.",
], [
  {"q": "45. Kate is coming with her two teenagers and their dog for four nights. They want to swim every day, and the teenagers say they can’t live without the internet.", "options": ["A", "B", "C", "D", "E", "F", "G"], "answer": 4, "cz": "Kate přijede na čtyři noci s dvěma dospívajícími dětmi a psem. Chtějí každý den plavat a děti nevydrží bez internetu."},
  {"q": "46. Paul and his wife want to stay for five nights and take their dog. They want to go swimming, but they can’t pay more than £70 a night. They don’t need the internet.", "options": ["A", "B", "C", "D", "E", "F", "G"], "answer": 0, "cz": "Paul s manželkou chtějí zůstat pět nocí a vzít psa. Chtějí si chodit zaplavat, ale nemůžou dát víc než 70 liber za noc. Internet nepotřebují."},
  {"q": "47. Omar is travelling alone by train and needs a bed for one night. He has to send some work by e-mail in the evening.", "options": ["A", "B", "C", "D", "E", "F", "G"], "answer": 6, "cz": "Omar cestuje sám vlakem a potřebuje přespat jednu noc. Večer musí poslat práci e-mailem."},
  {"q": "48. Ben and his five friends are bringing two dogs. They want to stay for three nights and watch a football match online. They don’t want to swim.", "options": ["A", "B", "C", "D", "E", "F", "G"], "answer": 5, "cz": "Ben a jeho pět kamarádů vezmou dva psy. Chtějí zůstat tři noci a dívat se online na fotbal. Plavat nechtějí."},
  {"q": "49. Nina’s family has six members and no pets. They want to stay from Friday to Sunday and they would like somebody else to make breakfast.", "options": ["A", "B", "C", "D", "E", "F", "G"], "answer": 1, "cz": "Ninina rodina má šest členů a žádná zvířata. Chtějí zůstat od pátku do neděle a byli by rádi, kdyby snídani připravil někdo jiný."},
]);
add("hid-mat-check-5", "Maturita: exam practice", "First check, Part 5: two short texts", "Read the two texts. Choose the right answer for each question.", [
  "Dear guests, the lift will not work on Tuesday morning from eight to eleven. If you are leaving that day and need help with your luggage, call reception and somebody will carry it down for you. Breakfast will start at seven as usual, but on the ground floor, not on the roof. We are sorry for the trouble. As a thank you, coffee in the bar is free all day on Tuesday.",
  "My neighbour Karel is 74, and he has just bought a skateboard. Everybody thinks he wants to feel young again. In fact he uses it to move heavy things around his garden: bags, stones, even his old washing machine. “It was cheaper than a new back,” he says. His grandson showed him how to stop it on a hill. Karel has never stood on it, and he isn’t planning to.",
], [
  {"q": "1. What will be different on Tuesday?", "options": ["Guests will have to leave before eight.", "Breakfast will be in another place.", "Breakfast will start later.", "There will be nobody at reception."], "answer": 1, "cz": "Co bude v úterý jinak?"},
  {"q": "2. Why did Karel buy a skateboard?", "options": ["to feel young again", "to give it to his grandson", "to learn a new sport", "to carry things on it"], "answer": 3, "cz": "Proč si Karel koupil skateboard?"},
]);
add("hid-mat-check-6", "Maturita: exam practice", "First check, Part 6: true or false", "Read the text. Is each sentence true or false?", [
  "Greenhill Library || From September we are open from 9 to 7 on weekdays and from 9 to 12 on Saturdays. You can borrow up to ten books for four weeks. Films and games are for one week only. Please bring your card when you come: a photo of it on your phone is not enough. Children under 12 can have their own card, but a parent has to sign the form.",
], [
  {"q": "1. You can keep a film for a month.", "options": ["True", "False"], "answer": 1, "cz": "Film si můžeš nechat měsíc."},
  {"q": "2. You must have your real card with you.", "options": ["True", "False"], "answer": 0, "cz": "Musíš mít u sebe skutečnou kartičku."},
]);
add("hid-mat-check-7", "Maturita: exam practice", "First check, Part 7: the piano", "Read the text. Choose the right answer for each question.", [
  "I had always wanted to learn to play the piano, but my parents couldn’t afford lessons. When I was forty-five, the school where I worked was throwing an old piano out, and I asked if I could have it. Four colleagues helped me carry it up to the second floor. I think they are still angry with me.",
  "For a year I played only when nobody was at home. I thought I was terrible, and I was. Then one evening the old lady from the flat below knocked on my door. I was ready to say sorry. “You always stop in the middle of that song,” she said. “Could you please learn the end?”",
], [
  {"q": "1. How did the writer get the piano?", "options": ["His parents bought it for him.", "His colleagues gave it to him as a present.", "The school didn’t want it any more.", "An old lady sold it to him."], "answer": 2, "cz": "Jak se autor dostal ke klavíru?"},
  {"q": "2. Why did the old lady come to see the writer?", "options": ["She wanted to hear the whole song.", "She wanted to complain about the noise.", "She wanted him to stop playing.", "She wanted to give him lessons."], "answer": 0, "cz": "Proč za ním přišla stará paní?"},
]);
add("hid-mat-check-8", "Maturita: exam practice", "First check, Part 8: which class?", "Choose the best class for each person. Two classes are not needed.", [
  "A. Easy Yoga || Mondays at 7 p.m. For people who have never done it before. £5 a lesson.",
  "B. Yoga Plus || Mondays at 7 p.m. You need at least two years of practice. £5 a lesson.",
  "C. Early Swim || Tuesdays and Thursdays at 7 a.m. For everybody who can swim. £4 a lesson.",
  "D. Boxing Start || Mondays at 6 p.m. For beginners. £12 a lesson, gloves included.",
], [
  {"q": "1. Petra wants to start with some sport. She is only free on Monday evenings and doesn’t want to pay more than £6 a lesson.", "options": ["A", "B", "C", "D"], "answer": 0, "cz": "Petra chce začít s nějakým sportem. Má čas jen v pondělí večer a nechce dát za lekci víc než 6 liber."},
  {"q": "2. Igor works every day from ten in the morning until late in the evening.", "options": ["A", "B", "C", "D"], "answer": 2, "cz": "Igor pracuje každý den od deseti dopoledne do pozdního večera."},
]);
Object.assign(window.EXERCISES, ADD);
window.EXPLAIN = Object.assign(window.EXPLAIN || {}, {
"hid-mat-test-5": [
  [0, "It “had clearly never been posted”, so it couldn’t arrive.", "Nikdo ho neposlal, takže nemohl dojít."],
  [1, "“You don’t need to do anything”: the courses go on when the big pool opens. Only people who want their money back should write.", "Nemusí dělat nic, kurzy budou pokračovat po otevření. Psát mají jen ti, kdo chtějí vrátit peníze."],
  [2, "The whole text is about Buster’s trips alone. The driver only explained it to the passengers.", "Celý text je o tom, že Buster jezdí sám. Řidič to jen vysvětlil cestujícím."],
  [3, "The gingerbread is too soft today, “so it’ll go in tomorrow”. The socks are already inside.", "Perník je dnes ještě měkký, přijde tam zítra. Ponožky už v krabici jsou."],
  [4, "Waiters always spoke to his parents “instead of him”. The noise is only what people guess.", "Číšníci mluvili s rodiči místo s ním. Hluk je jen to, co si lidé myslí."]
],
"hid-mat-test-6": [
  [0, "Nearly all of them “were collected by their uncle”.", "Skoro všechny nasbíral jejich strýc."],
  [1, "Olivia wanted to sell them, Grace wanted to show them.", "Olivia je chtěla prodat, Grace ukazovat lidem."],
  [2, "The building took “a few weeks”. The information took so long.", "Budova zabrala pár týdnů, dlouho trvaly informace."],
  [3, "They “did not want any money for it”.", "Nechtěli za to peníze."],
  [4, "Only three of the eleven.", "Jen tři z jedenácti."],
  [5, "They “were added a hundred years later”.", "Přidali je o sto let později."],
  [6, "Photos are allowed everywhere “except in this room”.", "Fotit se smí všude kromě této místnosti."],
  [7, "She works there “at weekends”; during the week she is a nurse.", "V muzeu pracuje o víkendu, v týdnu je zdravotní sestra."],
  [8, "“For the same price”. You only save time.", "Stojí stejně, ušetříš jen čas."],
  [9, "There are garden tables “where you can eat your own food”.", "V zahradě jsou stoly, kde se dá jíst vlastní jídlo."]
],
"hid-mat-test-7": [
  [0, "Ella “looked frightened” after their race. To the doctor and the colleagues he always said no.", "Ella se po závodě vyděsila. Doktora ani kolegy neposlechl."],
  [1, "He was “planning dinner” and wasn’t thinking about his legs.", "Při běhu plánoval večeři a nemyslel na nohy."],
  [2, "He expected to be nervous, but “I was bored”.", "Čekal, že bude nervózní, ale nudil se."],
  [3, "“There were no medals left”. His wife only wanted to complain.", "Medaile už nezbyly. Manželka si chtěla jen stěžovat."],
  [4, "He shows people the medal that says LAST.", "Ukazuje lidem medaili s nápisem POSLEDNÍ."]
],
"hid-mat-test-8": [
  [0, "Swimming, dogs and internet: only E has all three. A has no internet.", "Plavání, pes i internet jsou jen v E. A nemá internet."],
  [1, "You can swim there, dogs are welcome and it costs £65. E is too expensive.", "Dá se tam plavat, pes může a stojí 65 liber. E je moc drahé."],
  [2, "One night, near the station, with internet. D has no internet and you need a car.", "Jedna noc, u nádraží a s internetem. V D internet není a je potřeba auto."],
  [3, "Six people with dogs and internet: F. B and C don’t take dogs.", "Šest lidí, psi a internet: F. V B a C psi být nesmějí."],
  [4, "Six people, two nights and breakfast is included. C only takes guests for a week.", "Šest lidí, dvě noci a snídaně v ceně. C bere hosty jen na celý týden."]
],
"hid-mat-check-5": [
  [0, "“On the ground floor, not on the roof”. The time is the same.", "V přízemí, ne na střeše. Čas se nemění."],
  [1, "He uses it “to move heavy things”. Feeling young is only what people think.", "Vozí na něm těžké věci. Že chce omládnout, si jen myslí ostatní."]
],
"hid-mat-check-6": [
  [0, "Books are for four weeks, films “for one week only”.", "Knihy jsou na čtyři týdny, filmy jen na týden."],
  [1, "A photo of it “is not enough”.", "Fotka v mobilu nestačí."]
],
"hid-mat-check-7": [
  [0, "The school was “throwing an old piano out”. The colleagues only carried it.", "Škola ho vyhazovala. Kolegové ho jen pomohli odnést."],
  [1, "“Could you please learn the end?”", "Chtěla, aby se naučil i konec."]
],
"hid-mat-check-8": [
  [0, "A beginner, Monday evening, £5. B is not for beginners and D costs £12.", "Začátečnice, pondělí večer, 5 liber. B není pro začátečníky a D stojí 12 liber."],
  [1, "He can only go in the early morning.", "Může jen brzy ráno."]
]
});
