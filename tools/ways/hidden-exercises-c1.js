/* Long texts for the C1 Advanced road (2 Jan 2027): our own test, the first check and the lessons, Reading Parts 5-8. All texts are our own. Same form as hidden-exercises.js, the one-line reasons are at the end. */
const ADD = {};
const add = (slug, title, instructions, paras, items) => { ADD[slug] = { type: 'story', exam: true, level: 'C1', pack: 'C1 Advanced: exam practice', area: 'grammar', tags: ['exam', 'reading'], title, description: instructions, instructions, pages: [paras], words: {}, items }; };
add("hid-les-cae-5-easy", "Lesson, Reading Part 5: an easy one", "Read the text. Choose the answer which fits best according to the text.", [
  "I had been warned that the boat trip would be rough, and I had packed three kinds of tablets. In the event the sea was as flat as a plate. I spent four hours being almost disappointed."
], [
  {"q": "How did the writer feel on the boat?", "options": ["relieved that the tablets had worked", "slightly let down because nothing happened", "angry with the people who warned them", "too ill to enjoy it"], "answer": 1, "cz": "Jak se autor na lodi cítil?"}
]);
add("hid-les-cae-5-exam", "Lesson, Reading Part 5: an exam one", "Read the text. Choose the answer which fits best according to the text.", [
  "My editor returns my articles covered in red. For years I told friends that this showed how carefully she read them. It was my sister, who teaches chemistry and has no patience with artists, who asked whether it might not also show how carelessly I wrote them. I have since started to read my own work aloud. The red has not disappeared, but it has become, let us say, more interesting."
], [
  {"q": "What does the writer suggest about the sister’s question?", "options": ["It was unfair, because she is not a writer.", "It proved that the editor was too strict.", "It made the writer see an uncomfortable truth.", "It put an end to the editor’s corrections."], "answer": 2, "cz": "Co autor naznačuje o sestřině otázce?"}
]);
add("hid-les-cae-6-easy", "Lesson, Reading Part 6: an easy one", "Read what three people think. Choose the right answer.", [
  "A. Zoos have no place in a modern city. An animal that walks the same ten metres all day teaches my children nothing that I want them to learn.",
  "B. My daughter became a vet because of an afternoon at the zoo. You cannot love what you have never seen.",
  "C. I agree that people need to meet animals, but a farm does this better than any zoo."
], [
  {"q": "Who shares B’s opinion that it is important to see animals in real life?", "options": ["A", "B", "C"], "answer": 2, "cz": "Kdo se shodne s B, že je důležité vidět zvířata naživo?"}
]);
add("hid-les-cae-6-exam", "Lesson, Reading Part 6: an exam one", "Read what four people think. Choose the right answer.", [
  "A. Working from home has given me two hours a day that I used to spend on a train. My work has not suffered. My knowledge of what my colleagues are worried about has.",
  "B. I get far more done at my kitchen table than I ever did in an office, and I doubt that anybody in my team would say otherwise.",
  "C. New employees are the ones who pay for it. I learned my job by listening to the next desk, and there is no next desk any more.",
  "D. We measured it. In our company the people at home were neither faster nor slower. They were simply harder to find at four o’clock."
], [
  {"q": "Who disagrees with B about the effect on the amount of work that is done?", "options": ["A", "B", "C", "D"], "answer": 3, "cz": "Kdo se s B neshodne v tom, kolik se doma udělá práce?"}
]);
add("hid-les-cae-7-easy", "Lesson, Reading Part 7: an easy one", "Choose the right paragraph for the gap.", [
  "For thirty years the clock on our town hall was seven minutes fast, and everybody knew it.",
  "(1) ___",
  "It took one afternoon. The next morning, half the town missed the bus.",
  "The missing paragraphs:",
  "A. The town hall itself was built in 1890 and is open to visitors in summer.",
  "B. Then the new mayor decided that it was time to have it repaired."
], [
  {"q": "Which paragraph fits gap (1)?", "options": ["A", "B"], "answer": 1, "cz": "Který odstavec patří do mezery (1)?"}
]);
add("hid-les-cae-7-exam", "Lesson, Reading Part 7: an exam one", "Choose the right paragraph for the gap. There are two extra paragraphs.", [
  "When the island’s only teacher retired, the council placed an advertisement in four newspapers. It mentioned the sea view and the eleven pupils. It did not mention the wind.",
  "(1) ___",
  "She has now been there for nine years. The wind, she says, is the best behaved member of the class, because at least it never stops in the middle of a sentence.",
  "The missing paragraphs:",
  "A. The pupils are between six and fourteen years old, and all of them share one classroom.",
  "B. Forty people applied. Most of them went home on the same ferry, holding their hats, but one candidate asked where she could leave her suitcase.",
  "C. They repeated it in the spring, this time with a photograph of the school, and received no answers at all."
], [
  {"q": "Which paragraph fits gap (1)?", "options": ["A", "B", "C"], "answer": 1, "cz": "Který odstavec patří do mezery (1)?"}
]);
add("hid-les-cae-8-easy", "Lesson, Reading Part 8: an easy one", "Which person says this?", [
  "A. Mila. I keep my old diaries in a box, but I have never opened it. I know what is in there, and I am happier not checking.",
  "B. Otto. I read my diary from school every Christmas. It makes me laugh, and it makes me kinder to my son."
], [
  {"q": "Who finds their old diary useful as a parent?", "options": ["A", "B"], "answer": 1, "cz": "Komu starý deník pomáhá jako rodiči?"}
]);
add("hid-les-cae-8-exam", "Lesson, Reading Part 8: an exam one", "Which person says this?", [
  "A. Klara. I inherited my aunt’s shop and her debts on the same day. I sold the shop within a month, and there has not been a week since when I have not walked past it.",
  "B. Denis. Everybody told me to sell my father’s boat. I kept it, I repaired it, and I have been seasick on it eleven times. I would do the same again.",
  "C. Romy. My grandmother left me her piano. I don’t play, and my flat is small, so now it belongs to the school down the road. They let me come and listen."
], [
  {"q": "Who seems to have doubts about the decision they made?", "options": ["A", "B", "C"], "answer": 0, "cz": "Kdo o svém rozhodnutí podle všeho pochybuje?"}
]);
add("hid-cae-check-5", "First check, Reading Part 5: the good umbrella", "Read the text. Choose the answer which fits best according to the text.", [
  "I own one good umbrella and about nine bad ones. The good one was a present, cost more than my shoes, and lives in a cupboard, because I am afraid of leaving it on a bus. The bad ones live in the hall, turn inside out in the first wind and cannot be lost, however hard I try.",
  "Last week, in heavy rain, a neighbour stopped me and asked why I was so wet. I heard myself say that I had not wanted to get my umbrella wet. He thought that it was a joke, and I let him think so."
], [
  {"q": "Why does the writer not use the good umbrella?", "options": ["It is not as practical as the cheap ones.", "The writer is worried about losing it.", "It was broken by the wind.", "The writer doesn’t like the person who gave it."], "answer": 1, "cz": "Proč autor dobrý deštník nepoužívá?"},
  {"q": "What do we learn from the conversation with the neighbour?", "options": ["The neighbour was making fun of the writer.", "The writer enjoys telling jokes.", "The writer realised how silly the situation was.", "The neighbour had borrowed the umbrella."], "answer": 2, "cz": "Co vyplývá z rozhovoru se sousedem?"}
]);
add("hid-cae-check-6", "First check, Reading Part 6: phones at the table", "Read what four people think. For each question choose A, B, C or D.", [
  "A. We have one rule at dinner: no phones, and that includes mine. My teenagers complain, but they also stay at the table longer than they used to.",
  "B. Rules about phones are mostly made by people who cannot keep them. I would rather my children saw me put mine away because I wanted to.",
  "C. When my son shows me something funny on his phone during dinner, we end up talking for half an hour. Banning it would mean less conversation, not more.",
  "D. The phone is not the problem. In my childhood it was the newspaper, and my father could disappear behind it for an entire meal."
], [
  {"q": "Who disagrees with A about the effect of phones on talking at the table?", "options": ["A", "B", "C", "D"], "answer": 2, "cz": "Kdo nesouhlasí s A v tom, jak telefon ovlivňuje povídání u stolu?"},
  {"q": "Who, like A, thinks that parents should do the same as they ask of their children?", "options": ["A", "B", "C", "D"], "answer": 1, "cz": "Kdo si stejně jako A myslí, že rodiče mají jít příkladem?"}
]);
add("hid-cae-check-7", "First check, Reading Part 7: the lost glove", "Two paragraphs have been removed. Choose the right paragraph for each gap. There is one extra paragraph.", [
  "Every winter, somebody in our street puts lost gloves on the railings outside number nine. Nobody had ever been seen doing it.",
  "(1) ___",
  "She was eighty-four, she was carrying a small bag, and she was not in the least embarrassed.",
  "(2) ___",
  "Since then there have been fewer gloves on the railings, and more people who know each other’s names.",
  "The missing paragraphs:",
  "A. Gloves have been worn in this country for centuries, and some old ones can be seen in the museum.",
  "B. “You find one,” she said, “you ring three doorbells and you ask. Most people say no and offer you a coffee.”",
  "C. One morning in January I left for work earlier than usual and met the person responsible."
], [
  {"q": "Which paragraph fits gap (1)?", "options": ["A", "B", "C"], "answer": 2, "cz": "Který odstavec patří do mezery (1)?"},
  {"q": "Which paragraph fits gap (2)?", "options": ["A", "B", "C"], "answer": 1, "cz": "Který odstavec patří do mezery (2)?"}
]);
add("hid-cae-check-8", "First check, Reading Part 8: three first jobs", "Which person says each thing? Choose A, B or C.", [
  "A. Nela. I sold ice cream from a van, and by the end of August I couldn’t stand the smell of vanilla. The pay was poor, but I learned to add up in my head, and no customer has ever frightened me since.",
  "B. Igor. I was hired to answer the phone in an office where the phone never rang. I read forty novels. My boss knew, and every Friday he asked me which one I recommended.",
  "C. Sara. I delivered newspapers at five in the morning. I was the only person in town who knew who had quarrelled, because one of them would be asleep in the car."
], [
  {"q": "Who had very little to do?", "options": ["A", "B", "C"], "answer": 1, "cz": "Kdo neměl skoro co dělat?"},
  {"q": "Who gained confidence with people from the job?", "options": ["A", "B", "C"], "answer": 0, "cz": "Kdo díky práci získal jistotu v jednání s lidmi?"}
]);
add("hid-cae-test-5", "Our test, Reading Part 5: learning to be lost", "Read the text. Choose the answer which fits best according to the text.", [
  "There is a particular silence in a car when two people know that they are lost and neither wishes to be the first to say so. I grew up in that silence. My father navigated by instinct, my mother by map, and we children in the back learned early that the quickest way to spend a holiday in a field was to offer an opinion.",
  "I mention this because my own children have never been lost. I don’t mean that they always know where they are. Ask them, and they will look at a screen and read you the name of the street with complete confidence, as they might read out the ingredients of a biscuit. But they have no idea whether the river is behind them or in front, and it has never struck them as something that one might wish to know.",
  "Last summer I decided to do something about it. We went to a town that none of us had visited, I collected the phones in a hat, and I announced that we would meet at the station at four. I had expected protest. What I got was worse: they looked at me with pity. Then they walked up to the nearest stranger, who turned out to be a retired bus driver, and asked him. Within ten minutes they knew where the station was, which café to avoid, and that he had once driven a lion to the vet.",
  "I, meanwhile, had a method. I noted the position of the sun. I followed what I took to be the old town wall and was in fact the back of a supermarket. By half past three I had walked through the same square four times, on the last occasion to some applause from a group of men playing cards. It did not occur to me to ask any of them, and it is only now, as I write it down, that I can hear my father’s silence in this.",
  "They were waiting for me on a bench at ten past four with an ice cream that they had been good enough to keep for me, in what was by then mainly a liquid form. Nobody said anything. It was not, however, the silence I knew. My younger daughter was simply trying so hard not to laugh that she could not speak. I have given up the idea of teaching them to find their way. I am hoping that, with patience, they may be able to teach me to ask."
], [
  {"q": "What do we learn about the writer’s childhood holidays?", "options": ["The parents often argued loudly about the way.", "Admitting a mistake was avoided in the family.", "The children were asked to help with the map.", "The family enjoyed stopping in the countryside."], "answer": 1, "cz": "Co se dozvídáme o dovolených v autorově dětství?"},
  {"q": "The writer mentions “the ingredients of a biscuit” to show that the children", "options": ["rely on their phones for everything.", "read more carefully than adults do.", "can name the place without really understanding where it is.", "are not interested in travelling."], "answer": 2, "cz": "Proč autor zmiňuje složení sušenky?"},
  {"q": "How did the children react to the writer’s plan?", "options": ["They seemed to feel sorry for the writer.", "They were upset about losing their phones.", "They asked for more time.", "They were excited by the challenge."], "answer": 0, "cz": "Jak děti na plán reagovaly?"},
  {"q": "What does the bus driver’s part in the story show?", "options": ["Older people give better advice than maps.", "The children had been lucky to find the right way.", "The children broke the rules of the game.", "Asking can bring you more than you were looking for."], "answer": 3, "cz": "Co ukazuje role řidiče autobusu?"},
  {"q": "What does the writer realise while writing about the afternoon?", "options": ["The method would have worked in another town.", "The writer behaves in the same way as the father did.", "The men in the square were making fun of the writer.", "The wall had been moved since the town was built."], "answer": 1, "cz": "Co si autor při psaní uvědomí?"},
  {"q": "How does the writer feel at the end?", "options": ["hurt by the children’s laughter", "determined to repeat the experiment", "ready to learn something from the children", "sorry that the ice cream was wasted"], "answer": 2, "cz": "Jak se autor cítí na konci?"}
]);
add("hid-cae-test-6", "Our test, Reading Part 6: should museums be free?", "Read what four people think. For each question choose A, B, C or D.", [
  "A. When our museum stopped charging, the number of visitors doubled, and the newspapers called it a triumph. I work at the door, so I can add a detail. They were largely the same people, coming twice as often. Those who never came before still don’t, and I suspect that a ticket was never what kept them away. They walk past our steps as if the building were a bank.",
  "B. I run a small museum of toys without a penny of public money. If the national museum across the road is free, families naturally go there, and who could blame them? People talk about free entry as though it cost nothing. It costs me about a third of my visitors. I would not mind a low charge everywhere, the price of a coffee, say, so that the choice was a fair one.",
  "C. As a student I used to go to the gallery for twenty minutes at a time, to look at one picture and leave. I could do that only because it was free. Once you have paid, you feel obliged to see everything, and by the third room you hate it all. That freedom to look at very little seems to me the best argument there is, and I never hear anybody make it.",
  "D. It is the wrong question. I teach in a part of the city from which the museums are an hour away by two buses, and for a family of five the fare is more than any ticket. Make the entry free, by all means. But if you truly want my pupils to come, send the museum to them. One van with six objects in it did more at our school than ten years of open doors."
], [
  {"q": "Who shares A’s view that the price of a ticket is not the real reason why some people stay away?", "options": ["A", "B", "C", "D"], "answer": 3, "cz": "Kdo si stejně jako A myslí, že cena vstupenky není ten pravý důvod, proč někteří lidé nechodí?"},
  {"q": "Who has a different opinion from C about whether visitors should pay?", "options": ["A", "B", "C", "D"], "answer": 1, "cz": "Kdo má jiný názor než C na to, jestli se má platit?"},
  {"q": "Who describes a benefit of free entry that changes the way a person visits?", "options": ["A", "B", "C", "D"], "answer": 2, "cz": "Kdo popisuje výhodu, která mění způsob návštěvy?"},
  {"q": "Who is sceptical about how success is measured?", "options": ["A", "B", "C", "D"], "answer": 0, "cz": "Kdo pochybuje o tom, jak se měří úspěch?"}
]);
add("hid-cae-test-7", "Our test, Reading Part 7: the last telephone box", "Six paragraphs have been removed from the text. Choose the right paragraph for each gap. There is one extra paragraph.", [
  "The telephone box at Hawk’s End has been used for a real emergency exactly once in the last ten years, and that, as the villagers like to point out, is once more than the traffic lights.",
  "(1) ___",
  "The letter was short and polite. The box would be removed in ninety days unless somebody objected, and an address was given for objections.",
  "(2) ___",
  "The company was impressed but not persuaded. Affection, it replied, was not the same as use, and the box had earned less than four pounds in a year.",
  "(3) ___",
  "For six weeks the phone was never free. People rang their sisters, their banks, the speaking clock. A farmer conducted the entire sale of a tractor from it, in the rain, with a queue behind him.",
  "(4) ___",
  "It was at this point that the box did what it had been put there to do. On the last Sunday in November, a walker came down from the hill without his friend, without a signal, and with very little time.",
  "(5) ___",
  "Nobody has mentioned ninety days since. An engineer comes twice a year, tests the line and cleans the glass, although the glass is always clean already.",
  "(6) ___",
  "I tried it myself before I left. I had nobody in particular to ring, so I dialled my own number and listened to it, forty miles away, in an empty house.",
  "The missing paragraphs:",
  "A. The rescue team reached the man in fifty minutes. A doctor said later that two hours would have been too long, and two hours is how far it is to the next working phone and back on foot.",
  "B. So the village set out to spend money. A list was hung on the door of the pub, and everyone who signed it promised one call a day.",
  "C. That is not how the telephone company saw it. Two years ago, a man in an office three hundred miles away noticed the box on a list and wrote to the parish council.",
  "D. Mobile phones have changed the way we talk to one another. Most young people today prefer to send a message and find it strange to be rung without warning.",
  "E. Two hundred and six people made use of it, which is surprising in a village of a hundred and forty. Some of the objections were in verse.",
  "F. That is the work of Mrs Pell, who is ninety-one and lives opposite. She has never made a call from it, she told me, as she has nothing to say that can’t be shouted.",
  "G. The takings rose to sixty pounds a week. The company sent somebody to see if the machine was broken, and he had to wait a quarter of an hour to test it."
], [
  {"q": "Which paragraph fits gap (1)?", "options": ["A", "B", "C", "D", "E", "F", "G"], "answer": 2, "cz": "Který odstavec patří do mezery (1)?"},
  {"q": "Which paragraph fits gap (2)?", "options": ["A", "B", "C", "D", "E", "F", "G"], "answer": 4, "cz": "Který odstavec patří do mezery (2)?"},
  {"q": "Which paragraph fits gap (3)?", "options": ["A", "B", "C", "D", "E", "F", "G"], "answer": 1, "cz": "Který odstavec patří do mezery (3)?"},
  {"q": "Which paragraph fits gap (4)?", "options": ["A", "B", "C", "D", "E", "F", "G"], "answer": 6, "cz": "Který odstavec patří do mezery (4)?"},
  {"q": "Which paragraph fits gap (5)?", "options": ["A", "B", "C", "D", "E", "F", "G"], "answer": 0, "cz": "Který odstavec patří do mezery (5)?"},
  {"q": "Which paragraph fits gap (6)?", "options": ["A", "B", "C", "D", "E", "F", "G"], "answer": 5, "cz": "Který odstavec patří do mezery (6)?"}
]);
add("hid-cae-test-8", "Our test, Reading Part 8: working with a relative", "Which person says each thing? Choose A, B, C or D. You can use a letter more than once.", [
  "A. Viola. My brother and I opened the bakery with our grandmother’s recipes and a loan that still wakes me up at night. He bakes, I count. We made one rule on the first day: whoever is not doing a job does not get to have opinions about it. It sounds cold, and it has saved us. I have thought for three years that his rye bread is too sour. He will find out when he reads this.",
  "B. Hugo. I worked for my father for eleven years, and in all that time he called me by my surname in front of the customers. He thought that it was fair to the others. I thought that it was ridiculous. When I left to start my own workshop, he sent me his best tools, without a note. I have a son now who would like to join me. I am still considering what to call him.",
  "C. Agata. People envy me because my husband and I run the hotel together. What they picture is breakfast on the terrace. We see each other, certainly, mostly across a room, with a telephone in each hand. Last year we worked out that we had not had a conversation without the word “towels” in it since March. Now we close on Mondays. We lose money by it, and it is the best decision that we ever made.",
  "D. Emil. I never planned to take on my niece. Someone had fallen ill, she needed a summer job, and she was better than people I had trained for years. The difficulty was telling the others that, since they had decided on the first morning that she was there because of her name. I let her make her own mistakes in public. It was hard to watch, but by September they were the ones asking when she would be back."
], [
  {"q": "Who mentions a principle that keeps the two people from interfering with each other?", "options": ["A", "B", "C", "D"], "answer": 0, "cz": "Kdo mluví o zásadě, díky které si ti dva do práce nemluví?"},
  {"q": "Who says that the reality is different from what others imagine?", "options": ["A", "B", "C", "D"], "answer": 2, "cz": "Kdo říká, že skutečnost je jiná, než si ostatní představují?"},
  {"q": "Who had to deal with the suspicion of other workers?", "options": ["A", "B", "C", "D"], "answer": 3, "cz": "Kdo musel řešit podezření ostatních?"},
  {"q": "Who received a sign of approval that was not put into words?", "options": ["A", "B", "C", "D"], "answer": 1, "cz": "Kdo dostal uznání beze slov?"},
  {"q": "Who admits to having kept a criticism to themselves?", "options": ["A", "B", "C", "D"], "answer": 0, "cz": "Kdo přiznává, že si nějakou kritiku nechal pro sebe?"},
  {"q": "Who gave up some income in order to have more time together?", "options": ["A", "B", "C", "D"], "answer": 2, "cz": "Kdo se vzdal části příjmů, aby měli víc času spolu?"},
  {"q": "Who is unsure how to treat a relative in the future?", "options": ["A", "B", "C", "D"], "answer": 1, "cz": "Kdo neví, jak se bude jednou chovat k příbuznému?"},
  {"q": "Who started working with a relative by chance?", "options": ["A", "B", "C", "D"], "answer": 3, "cz": "Kdo začal s příbuzným pracovat náhodou?"},
  {"q": "Who is still worried about money that was borrowed?", "options": ["A", "B", "C", "D"], "answer": 0, "cz": "Koho pořád trápí půjčené peníze?"},
  {"q": "Who found it difficult not to step in and help?", "options": ["A", "B", "C", "D"], "answer": 3, "cz": "Komu dělalo potíže nezasáhnout?"}
]);
Object.assign(window.EXERCISES, ADD);
Object.assign(window.EXPLAIN = window.EXPLAIN || {}, {
"hid-les-cae-5-easy": [
  [0,"“Almost disappointed”: the sea was calm, and the tablets weren’t needed.","„Almost disappointed“: moře bylo klidné a prášky nepotřeboval."]
],
"hid-les-cae-5-exam": [
  [0,"After it, the writer started to read the work aloud. So the sister was right.","Potom začal své texty číst nahlas. Sestra tedy měla pravdu."]
],
"hid-les-cae-6-easy": [
  [0,"C: “I agree that people need to meet animals”.","C: „I agree that people need to meet animals“."]
],
"hid-les-cae-6-exam": [
  [0,"B gets “far more done”. D measured it: “neither faster nor slower”. C doesn’t talk about the amount of work.","B toho udělá mnohem víc. D to změřil a vyšlo to stejně. C o množství práce nemluví."]
],
"hid-les-cae-7-easy": [
  [0,"“It took one afternoon” = the repair from paragraph B.","„It took one afternoon“ = oprava z odstavce B."]
],
"hid-les-cae-7-exam": [
  [0,"“She has now been there” needs a woman in the gap: the candidate with the suitcase.","„She has now been there“ potřebuje v mezeře ženu: uchazečku s kufrem."]
],
"hid-les-cae-8-easy": [
  [0,"Otto: “it makes me kinder to my son”.","Otto: „it makes me kinder to my son“."]
],
"hid-les-cae-8-exam": [
  [0,"Klara sold the shop, but she walks past it every week. Nobody says the word “regret”: you have to read it between the lines.","Klara obchod prodala, ale každý týden chodí kolem. Slovo „regret“ tu není, musíš to vyčíst mezi řádky."]
],
"hid-cae-check-5": [
  [0,"“I am afraid of leaving it on a bus.”","Bojí se, že ho zapomene v autobuse."],
  [1,"“I heard myself say”: the answer was true, and the writer was ashamed of it.","„I heard myself say“: odpověď byla pravdivá a autor se za ni styděl."]
],
"hid-cae-check-6": [
  [0,"C: “Banning it would mean less conversation, not more.”","C: „Banning it would mean less conversation, not more.“"],
  [1,"B wants the children to see a parent who puts the phone away. A: “that includes mine”.","B chce, aby děti viděly, jak telefon odkládá. A: „that includes mine“."]
],
"hid-cae-check-7": [
  [0,"The next paragraph says “She was eighty-four”: this is the person that the writer met.","Další odstavec začíná „She was eighty-four“: to je ta, kterou autor potkal."],
  [1,"“She said”, and then people know each other’s names, because she rings their doorbells.","„She said“, a potom se lidé znají jménem, protože u nich zvoní."]
],
"hid-cae-check-8": [
  [0,"The phone never rang, and Igor read forty novels.","Telefon nikdy nezazvonil a Igor přečetl čtyřicet románů."],
  [1,"Nela: “no customer has ever frightened me since”.","Nela: „no customer has ever frightened me since“."]
],
"hid-cae-test-5": [
  [0,"Neither of the parents wanted “to be the first to say so”.","Ani jeden z rodičů to nechtěl přiznat jako první."],
  [1,"They read the name of the street, but don’t know if the river is behind them or in front.","Název ulice přečtou, ale nevědí, jestli je řeka za nimi, nebo před nimi."],
  [2,"“They looked at me with pity.”","„They looked at me with pity“ = s lítostí."],
  [3,"They learned where the station was, which café to avoid and a story about a lion.","Dozvěděli se, kde je nádraží, které kavárně se vyhnout, a ještě historku o lvovi."],
  [4,"“I can hear my father’s silence in this”: the writer didn’t want to ask either.","„I can hear my father’s silence in this“: ani autor se nechtěl zeptat."],
  [5,"“They may be able to teach me to ask.”","Doufá, že ho děti naučí zeptat se."]
],
"hid-cae-test-6": [
  [0,"D: “It is the wrong question.” The problem is the distance and the bus fare.","D: „It is the wrong question.“ Problém je vzdálenost a jízdné."],
  [1,"B would like “a low charge everywhere”.","B by chtěl všude malé vstupné."],
  [2,"C could look at one picture for twenty minutes and leave.","C se mohl dvacet minut dívat na jeden obraz a odejít."],
  [3,"The newspapers wrote about a triumph, but A saw “largely the same people, coming twice as often”.","Noviny psaly o triumfu, ale A viděl ty samé lidi, jen chodili dvakrát častěji."]
],
"hid-cae-test-7": [
  [0,"The next paragraph starts with “The letter”, and C tells us who wrote it.","Další odstavec začíná „The letter“ a v C se dozvíme, kdo ho napsal."],
  [1,"“Made use of it” = of the address for objections.","„Made use of it“ = využili adresu pro námitky."],
  [2,"The company wants to see money, “so the village set out to spend money”.","Firma chce vidět peníze, a tak je vesnice začne utrácet."],
  [3,"Everybody is ringing, so the takings rise. Then comes “at this point”.","Všichni volají, a tržby tedy rostou. Potom přijde „at this point“."],
  [4,"The walker had no signal. The rescue team came because he could ring from the box.","Turista neměl signál. Záchranáři přijeli, protože mohl zavolat z budky."],
  [5,"“That is the work of Mrs Pell” = the glass that is always clean.","„That is the work of Mrs Pell“ = sklo, které je vždycky čisté."]
],
"hid-cae-test-8": [
  [0,"Viola: whoever is not doing a job “does not get to have opinions about it”.","Viola: kdo tu práci nedělá, nemá k ní co říkat."],
  [1,"Agata: “What they picture is breakfast on the terrace.”","Agata: lidé si představují snídani na terase."],
  [2,"Emil’s workers thought that his niece was there “because of her name”.","Emilovi zaměstnanci si mysleli, že neteř dostala práci kvůli jménu."],
  [3,"Hugo’s father sent him his best tools “without a note”.","Otec poslal Hugovi své nejlepší nářadí, bez jediného slova."],
  [4,"Viola thinks that the rye bread is too sour. “He will find out when he reads this.”","Viole připadá žitný chleba moc kyselý a bratr to ještě neví."],
  [5,"The hotel is closed on Mondays, and they “lose money by it”.","Hotel má v pondělí zavřeno a přicházejí tím o peníze."],
  [6,"Hugo’s son wants to join him, and Hugo is “still considering what to call him”.","Hugův syn by k němu chtěl nastoupit a Hugo přemýšlí, jak mu bude říkat."],
  [7,"Emil “never planned” it. Somebody was ill and his niece needed a summer job.","Emil to neplánoval. Někdo onemocněl a neteř hledala brigádu."],
  [8,"Viola: “a loan that still wakes me up at night”.","Violu půjčka pořád budí ze spaní."],
  [9,"Emil let his niece make mistakes in public. “It was hard to watch.”","Emil nechal neteř dělat chyby před ostatními a těžko se mu na to dívalo."]
]
});
