/* Long texts for the hidden exercises of the big roads (our own tests and first checks), 1 Jan 2027. All texts are our own.
   Not in practice/, so that no list, search or count knows them; tools/seo/build.js gives each a page of its own. Same form as practice/exercises-exam.js, the one-line reasons are at the end. */
const ADD = {};
const add = (slug, pack, title, instructions, paras, items) => { ADD[slug] = { ...(/^hid-mat-.*-5$/.test(slug) ? { split: true } : {}), type: 'story', exam: true, level: /^B2/.test(pack) ? 'B2' : 'B1', pack, area: 'grammar', tags: ['exam', 'reading'], title, description: instructions, instructions, pages: [paras], items }; };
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
add("hid-b2-test-5", "B2 First: exam practice", "Our test, Reading Part 5: the lost property office", "Read the text. Choose the right answer for each question.", [
  "On my first day at the lost property office, my new boss, Mrs Havel, gave me a pair of gloves and a warning. “You’re going to feel sorry for the umbrellas,” she said. “Don’t. Nobody comes back for an umbrella.” She had worked for the city’s buses and trams for thirty years, twenty-two of them in this basement, and she could tell from the way a person came down the stairs what they had lost. People who had lost a phone ran. People who had lost a ring walked slowly, holding the handrail, as if they already knew the answer.",
  "I had taken the job for the summer because it was quiet and I had an exam in September. I did very little studying. About four hundred objects arrived every week, and each of them had to be described in a book in such a way that the right person would recognise it and the wrong person wouldn’t. “Black bag” was useless. “Black bag, smells of oranges, ticket to Brno in side pocket” was a good morning’s work. Mrs Havel used to read my descriptions aloud, and for the first two weeks she did it without any expression at all. Then one day she said, “That one I would know,” and I was happier than I had been after any exam.",
  "The rule was that everything stayed with us for three months. After that, the useful things were sold, and the money went to the city. There was, however, a shelf behind Mrs Havel’s desk that wasn’t in the book. It held a child’s drawing, a violin bow, one wedding shoe and a box of letters tied with string. Some of them had been there for longer than three months; some had been there for longer than me. I asked her once who had decided what went on the shelf. She told me that it needed dusting.",
  "In August an old man came down the stairs. He wasn’t in a hurry, and he wasn’t holding the handrail either, and I saw Mrs Havel look up. He had come, he said, to ask about a box. He knew that it was foolish. He had left it on the number 9 tram in the spring of the previous year and hadn’t come before, because he had been sure that somebody would tell him it was gone, and as long as nobody had told him, it wasn’t. Mrs Havel didn’t open the book. She put the box in front of him, gave him a form to sign, and was rather sharp with him about his handwriting.",
  "I passed my exam, just. I have a proper job now, with a window. But whenever I leave something on a tram, and I do it more often than I should, I go back and ask, even if it is only an umbrella. I know what it is like on the other side of the desk, waiting.",
], [
  {"q": "What does the description of people on the stairs tell us about Mrs Havel?", "options": ["She disliked people who were in a hurry.", "She had learned a lot by watching customers.", "She could remember everybody who had visited.", "She preferred objects to people."], "answer": 1, "cz": "Co nám popis lidí na schodech říká o paní Havlové?"},
  {"q": "What made a good description in the book?", "options": ["It was short and easy to read.", "It gave the value of the object.", "It had details that only the owner would know.", "It explained where the object had been found."], "answer": 2, "cz": "Jaký popis v knize byl dobrý?"},
  {"q": "Why was the writer so happy about the words “That one I would know”?", "options": ["Praise from Mrs Havel was rare.", "It meant that the day’s work was finished.", "The writer had found the owner of a bag.", "Mrs Havel had promised to help with the exam."], "answer": 0, "cz": "Proč měl autor takovou radost z věty „That one I would know“?"},
  {"q": "What do we understand from Mrs Havel’s answer about the shelf?", "options": ["She hadn’t heard the question.", "She was angry because the shelf was dirty.", "She didn’t know where the things came from.", "She didn’t want to admit that she was breaking the rule."], "answer": 3, "cz": "Co vyplývá z odpovědi paní Havlové na otázku o polici?"},
  {"q": "Why hadn’t the old man come earlier?", "options": ["He had forgotten which tram it was.", "He didn’t want to lose his last hope.", "He had been told that the box was gone.", "He thought the office was closed."], "answer": 1, "cz": "Proč starý pán nepřišel dřív?"},
  {"q": "Why does the writer go back even for an umbrella?", "options": ["because umbrellas have become expensive", "because it is a good excuse to see Mrs Havel", "because the writer knows that somebody hopes the owner will come", "because the writer is trying to be more careful"], "answer": 2, "cz": "Proč se autor vrací i kvůli deštníku?"}
]);
add("hid-b2-test-6", "B2 First: exam practice", "Our test, Reading Part 6: the slowest race", "Six sentences are missing from the text. Choose the right sentence for each gap. One is not needed.", [
  "Every January, about two hundred people stand at the start of a race that nobody wants to win. The rules of the Snail Mile are simple: you have to cover one mile on foot, and the last person to finish gets the prize. (1) ___ If you do, a judge on a bicycle shows you a red card, and you have to go home.",
  "The race was invented by a teacher, Ruth Ellis, after an injury to her knee. She had been a serious runner and was told that she would never compete again. (2) ___ “I was walking so slowly that an old lady with shopping overtook me,” she says. “She said good morning, and I thought: I could be the best in the world at this.”",
  "Only nine friends took part in the first year. (3) ___ The following January there were so many people that the police had to close the road.",
  "You might think that it must be easy. In fact, most beginners are out of the race in the first ten minutes. (4) ___ The winners practise for months, and they say that the secret is to breathe in time with your steps.",
  "There is always a large crowd, although it is hard to say what they are watching. (5) ___ Somebody sells hot soup. Towards evening, when only three or four people are left, everybody goes quiet, as people do at a tennis match.",
  "The record is eleven hours and four minutes. It belongs to a postman, who says that he simply enjoyed not being in a hurry for once. (6) ___ “The knee is fine now,” she says, “but I’ve become too fast.”",
  "The missing sentences:",
  "A. A local newspaper, however, wrote about it on its front page.",
  "B. Families bring chairs and blankets and talk to the competitors as they go by.",
  "C. There is only one other rule: you must never stop moving.",
  "D. Ruth herself has never won.",
  "E. Moving at that speed hurts your back, and it is surprisingly easy to lose your balance.",
  "F. For weeks she hardly left the house, and then she started to take short walks.",
  "G. The prize was stolen in the second year.",
], [
  {"q": "Which sentence fits gap (1)?", "options": ["A", "B", "C", "D", "E", "F", "G"], "answer": 2, "cz": "Která věta patří do mezery (1)?"},
  {"q": "Which sentence fits gap (2)?", "options": ["A", "B", "C", "D", "E", "F", "G"], "answer": 5, "cz": "Která věta patří do mezery (2)?"},
  {"q": "Which sentence fits gap (3)?", "options": ["A", "B", "C", "D", "E", "F", "G"], "answer": 0, "cz": "Která věta patří do mezery (3)?"},
  {"q": "Which sentence fits gap (4)?", "options": ["A", "B", "C", "D", "E", "F", "G"], "answer": 4, "cz": "Která věta patří do mezery (4)?"},
  {"q": "Which sentence fits gap (5)?", "options": ["A", "B", "C", "D", "E", "F", "G"], "answer": 1, "cz": "Která věta patří do mezery (5)?"},
  {"q": "Which sentence fits gap (6)?", "options": ["A", "B", "C", "D", "E", "F", "G"], "answer": 3, "cz": "Která věta patří do mezery (6)?"}
]);
add("hid-b2-test-7", "B2 First: exam practice", "Our test, Reading Part 7: four first concerts", "Which person says each thing? Choose A, B, C or D. You can use a letter more than once.", [
  "A. Kateřina, singer. My first concert was in a school canteen, and it smelled of fish. I had told my parents that it was on a different day, because I was sure it would be a disaster, and of course the headmaster phoned to congratulate them. I sang four songs. In the third one I forgot the words and sang the menu from the wall instead. People loved it. For a year afterwards I got requests for the potato soup. I learned then that an audience doesn’t want you to be perfect. It wants to see what you do next.",
  "B. Viktor, drummer. I wasn’t supposed to play at all. I was carrying equipment for my older sister’s band, and their drummer got stuck in a lift two hours before the show. I knew the songs, because I had been listening to them through a wall for a year. My hands hurt for three days. They asked him to come back, naturally, and he did. But my sister started to leave the door of her room open, and that meant more to me than the concert.",
  "C. Alena, violinist. I was six, I wore white shoes, and I played one minute of music in front of eleven people. I don’t remember being nervous. What I remember is my teacher, who was turning the pages for me, although there was only one page. I think she wanted to have something to do with her hands. I have students of my own now, and I finally understand her. It is much easier to play than to sit there and hope.",
  "D. Igor, guitarist. We had sold a hundred and fifty tickets, mostly to ourselves. When the lights went on, I could see nineteen people, and five of them worked there. We had two choices, and our singer took the third: he invited everybody to sit on the stage with us. I’ve played for twenty thousand people since, and I couldn’t tell you a single thing about most of those evenings. I could still tell you what those nineteen were wearing.",
], [
  {"q": "Who replaced somebody at the last moment?", "options": ["A", "B", "C", "D"], "answer": 1, "cz": "Kdo na poslední chvíli někoho nahradil?"},
  {"q": "Who tried to hide the concert from the family?", "options": ["A", "B", "C", "D"], "answer": 0, "cz": "Kdo se snažil koncert před rodinou utajit?"},
  {"q": "Who had far fewer listeners than expected?", "options": ["A", "B", "C", "D"], "answer": 3, "cz": "Kdo měl mnohem méně posluchačů, než čekal?"},
  {"q": "Who now understands how somebody else felt that day?", "options": ["A", "B", "C", "D"], "answer": 2, "cz": "Kdo teď chápe, jak se tehdy cítil někdo jiný?"},
  {"q": "Who turned a mistake into a success?", "options": ["A", "B", "C", "D"], "answer": 0, "cz": "Kdo udělal z chyby úspěch?"},
  {"q": "Who got closer to a relative because of the concert?", "options": ["A", "B", "C", "D"], "answer": 1, "cz": "Kdo se díky koncertu sblížil s příbuzným?"},
  {"q": "Who remembers a small concert better than the big ones?", "options": ["A", "B", "C", "D"], "answer": 3, "cz": "Kdo si malý koncert pamatuje líp než ty velké?"},
  {"q": "Who was a child at the time?", "options": ["A", "B", "C", "D"], "answer": 2, "cz": "Kdo byl tehdy ještě malé dítě?"},
  {"q": "Who had learned the music without trying to?", "options": ["A", "B", "C", "D"], "answer": 1, "cz": "Kdo se skladby naučil, aniž by se snažil?"},
  {"q": "Who learned something about what an audience wants?", "options": ["A", "B", "C", "D"], "answer": 0, "cz": "Kdo zjistil, co chce publikum?"}
]);
add("hid-b2-check-5", "B2 First: exam practice", "First check, Part 5: the phone box", "Read the text. Choose the right answer for each question.", [
  "The red phone box at the end of our street had been out of order for years when the council announced that it was going to be removed. Nobody had used it since about 2009, except as a place to wait for a taxi in the rain. And yet, within a week, three hundred people had signed a letter asking for it to stay. I signed it too, and I was slightly ashamed, because I couldn’t have told you why.",
  "It was my neighbour, Mr Price, who found the answer. He bought the box for one pound, which was the official price, and filled it with books. Now there is a queue at the weekends. People talk to each other while they wait, which is more than they ever did when it had a telephone in it.",
], [
  {"q": "Why was the writer “slightly ashamed”?", "options": ["The writer had damaged the phone box.", "The writer signed without having a real reason.", "The writer hadn’t signed the letter.", "The writer thought the letter was rude."], "answer": 1, "cz": "Proč se autor trochu styděl?"},
  {"q": "What does the writer find interesting in the last sentence?", "options": ["The box brings people together better than before.", "The box needs a new telephone.", "Books have become cheaper than phone calls.", "People no longer want to wait."], "answer": 0, "cz": "Co autorovi v poslední větě připadá zajímavé?"}
]);
add("hid-b2-check-6", "B2 First: exam practice", "First check, Part 6: two missing sentences", "Two sentences are missing from the text. Choose the right sentence for each gap. Two are not needed.", [
  "My grandfather kept bees for fifty years and was never stung, or so he told us. When I took over the hives last spring, I found out the truth on the very first morning. (1) ___ I ran to the kitchen with one hand in the air.",
  "My grandmother wasn’t surprised at all. (2) ___ “He only ever told you about the honey,” she said, and put some ice on my finger.",
  "The missing sentences:",
  "A. She opened a drawer that was full of creams and bandages.",
  "B. He sold the honey at the market every Saturday.",
  "C. I had hardly lifted the lid when it happened.",
  "D. Nobody in the village likes bees.",
], [
  {"q": "Which sentence fits gap (1)?", "options": ["A", "B", "C", "D"], "answer": 2, "cz": "Která věta patří do mezery (1)?"},
  {"q": "Which sentence fits gap (2)?", "options": ["A", "B", "C", "D"], "answer": 0, "cz": "Která věta patří do mezery (2)?"}
]);
add("hid-b2-check-7", "B2 First: exam practice", "First check, Part 7: two people, one flat", "Which person says each thing? Choose A or B.", [
  "A. Jitka. We have shared a flat for two years, and the secret is a list on the fridge. I wrote it. Ota calls it “the law”, but he follows it, and we have never had a serious argument about the dishes. What I can’t get used to is his music before breakfast.",
  "B. Ota. I would never have chosen to live with somebody so tidy, but the flat was cheap and I had a week to find one. Now I catch myself washing a cup that isn’t even mine. My friends say that I’ve changed. I tell them it’s because of the list, but I think I’ve started to like it.",
], [
  {"q": "Who didn’t have much time to decide?", "options": ["A", "B"], "answer": 1, "cz": "Kdo neměl moc času na rozhodnutí?"},
  {"q": "Who is still annoyed by one of the other person’s habits?", "options": ["A", "B"], "answer": 0, "cz": "Komu pořád vadí zvyk toho druhého?"}
]);
add("hid-les-b2-5-easy", "B2 First: exam practice", "Lesson, Part 5: an easy one", "Read the text. Choose the right answer.", [
  "The hotel described itself as “five minutes from the sea”. That may be true if you are a bird. We arrived on the beach after half an hour, with two tired children and no water.",
], [
  {"q": "What does the writer think of the hotel’s description?", "options": ["It was not honest.", "It was very helpful.", "It was written for families.", "It was too long."], "answer": 0, "cz": "Co si autor myslí o popisu hotelu?"}
]);
add("hid-les-b2-5-exam", "B2 First: exam practice", "Lesson, Part 5: an exam one", "Read the text. Choose the right answer.", [
  "When the prize was announced, everybody turned to look at my brother, and he did what he always does: he studied his shoes. On the way home he didn’t mention it once. He asked what we were having for dinner and whether anybody had fed the cat. But that night, when I got up for a glass of water, there was a light under his door, and I could hear him reading the certificate aloud, quite slowly, to nobody.",
], [
  {"q": "What do we learn about the brother?", "options": ["He didn’t care about the prize.", "He was angry that people looked at him.", "He was proud, but he didn’t want to show it.", "He thought that he didn’t deserve to win."], "answer": 2, "cz": "Co se dozvídáme o bratrovi?"}
]);
add("hid-les-b2-6-easy", "B2 First: exam practice", "Lesson, Part 6: an easy one", "One sentence is missing. Choose the one that fits the gap.", [
  "Our school has a new garden. (1) ___ They go there every Friday to water them.",
  "A. It is next to the car park.",
  "B. Some of the students grow vegetables in it.",
  "C. Nobody has seen it yet.",
], [
  {"q": "Which sentence fits the gap?", "options": ["A", "B", "C"], "answer": 1, "cz": "Která věta patří do mezery?"}
]);
add("hid-les-b2-6-exam", "B2 First: exam practice", "Lesson, Part 6: an exam one", "One sentence is missing. Choose the one that fits the gap.", [
  "The museum wanted to sell the old ship, because it cost too much to repair. (1) ___ Within a month they had collected enough money to paint the whole deck.",
  "A. Visitors, however, are not allowed to go inside.",
  "B. It was built in 1911 and crossed the ocean forty times.",
  "C. A group of retired sailors refused to accept this.",
  "D. The repairs are going to take at least six years.",
], [
  {"q": "Which sentence fits the gap?", "options": ["A", "B", "C", "D"], "answer": 2, "cz": "Která věta patří do mezery?"}
]);
add("hid-les-b2-7-easy", "B2 First: exam practice", "Lesson, Part 7: an easy one", "Which person says it? Choose A or B.", [
  "A. Lída. I run in the evening, because in the morning I can hardly find my shoes.",
  "B. Karel. I run at six, before my family gets up. It’s the only time nobody needs me.",
], [
  {"q": "Who enjoys being alone?", "options": ["A", "B"], "answer": 1, "cz": "Kdo je rád sám?"}
]);
add("hid-les-b2-7-exam", "B2 First: exam practice", "Lesson, Part 7: an exam one", "Which person says it? Choose A, B or C.", [
  "A. Dan. I learned to cook from videos. My first soup was terrible, and I ate all of it, because I had paid for the vegetables.",
  "B. Míša. My grandmother never let me near the stove, so I learned to cook at university, from a friend who is now a chef. I still ring him when something burns.",
  "C. Jonáš. I learned from my father. He never explained anything. He just said, “Taste it,” and waited.",
], [
  {"q": "Who still asks for advice?", "options": ["A", "B", "C"], "answer": 1, "cz": "Kdo se pořád radí?"}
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
],
"hid-b2-test-5": [
  [0, "She knew what they had lost from the way they walked.", "Podle chůze poznala, co kdo ztratil."],
  [1, "The right person had to recognise it, “and the wrong person wouldn’t”.", "Poznat ho měl jen ten pravý člověk."],
  [2, "For two weeks she had read everything “without any expression at all”.", "Dva týdny četla všechno bez jediného výrazu."],
  [3, "Things had to go after three months, and she changed the subject.", "Věci měly po třech měsících pryč a ona změnila téma."],
  [4, "“As long as nobody had told him, it wasn’t” gone.", "Dokud mu nikdo neřekl, že je pryč, mohl doufat."],
  [5, "The writer remembers “the other side of the desk, waiting”.", "Autor ví, jaké to je na druhé straně stolu čekat."]
],
"hid-b2-test-6": [
  [0, "“If you do” means “if you stop”, and the red card is for that.", "„If you do“ znamená „když se zastavíš“, a za to je červená karta."],
  [1, "The next sentence, “I was walking so slowly”, continues with these walks.", "Další věta „I was walking so slowly“ navazuje na ty procházky."],
  [2, "“however” contrasts nine friends with the crowd of the next year.", "„however“ staví devět kamarádů proti davu v dalším roce."],
  [3, "It explains why most beginners have to give up so soon.", "Vysvětluje, proč většina začátečníků tak brzy končí."],
  [4, "It describes the crowd; the soup is the next detail.", "Popisuje publikum a polévka je další podrobnost."],
  [5, "“she says” at the end needs a woman: Ruth and her knee.", "„she says“ na konci potřebuje ženu: Ruth a její koleno."]
],
"hid-b2-test-7": [
  [0, "Viktor played because the drummer “got stuck in a lift”.", "Viktor hrál, protože bubeník uvízl ve výtahu."],
  [1, "Kateřina told her parents that it was “on a different day”.", "Kateřina rodičům řekla jiné datum."],
  [2, "Igor: 150 tickets, but only nineteen people.", "Igor: 150 lístků, ale jen devatenáct lidí."],
  [3, "Alena has her own students and finally understands her teacher.", "Alena má vlastní žáky a konečně svou učitelku chápe."],
  [4, "Kateřina forgot the words and sang the menu.", "Kateřina zapomněla text a zazpívala jídelníček."],
  [5, "Viktor’s sister started to leave her door open.", "Viktorova sestra začala nechávat otevřené dveře."],
  [6, "Igor remembers what “those nineteen were wearing”.", "Igor si pamatuje, co měli těch devatenáct lidí na sobě."],
  [7, "Alena “was six”.", "Aleně bylo šest."],
  [8, "Viktor had heard the songs “through a wall for a year”.", "Viktor je rok poslouchal přes zeď."],
  [9, "“An audience doesn’t want you to be perfect.”", "Publikum nechce, abys byl dokonalý."]
],
"hid-b2-check-5": [
  [0, "“I couldn’t have told you why.”", "Sám nevěděl, proč podepsal."],
  [1, "People talk to each other now, “more than they ever did” before.", "Lidé si teď povídají víc než dřív, kdy tam byl telefon."]
],
"hid-b2-check-6": [
  [0, "“it happened” is the sting, and then the writer ran to the kitchen.", "„it happened“ je žihadlo, a autor pak běžel do kuchyně."],
  [1, "“She” is the grandmother, and the drawer shows that he had often been stung.", "„She“ je babička a zásuvka prozrazuje, že dědu včely píchaly často."]
],
"hid-b2-check-7": [
  [0, "Ota “had a week to find one”.", "Ota měl na hledání bytu týden."],
  [1, "Jitka “can’t get used to” the music before breakfast.", "Jitka si nemůže zvyknout na hudbu před snídaní."]
],
"hid-les-b2-5-easy": [
  [0, "“If you are a bird” is a joke: on foot it took half an hour.", "„If you are a bird“ je ironie: pěšky to trvalo půl hodiny."]
],
"hid-les-b2-5-exam": [
  [0, "He hid it from the family, but at night he read the certificate aloud.", "Před rodinou to zamluvil, ale v noci si diplom četl nahlas."]
],
"hid-les-b2-6-easy": [
  [0, "“They” are the students and “them” are the vegetables.", "„They“ jsou studenti a „them“ je zelenina."]
],
"hid-les-b2-6-exam": [
  [0, "“this” is the plan to sell, and “they” in the next sentence are the sailors.", "„this“ je plán loď prodat a „they“ v další větě jsou námořníci."]
],
"hid-les-b2-7-easy": [
  [0, "Karel: “the only time nobody needs me”.", "Karel: jediná chvíle, kdy ho nikdo nepotřebuje."]
],
"hid-les-b2-7-exam": [
  [0, "Míša still rings the friend “when something burns”.", "Míša pořád volá kamarádovi, když se něco připálí."]
]
});
