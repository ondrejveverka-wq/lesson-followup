/* Long texts for the second, third and fourth test of the B2 First road (2 Jan 2027). All texts are our own. Same form as hidden-exercises.js, the one-line reasons are at the end. */
const ADD = {};
const add = (slug, title, instructions, paras, items) => { ADD[slug] = { type: 'story', exam: true, level: 'B2', pack: 'B2 First: exam practice', area: 'grammar', tags: ['exam', 'reading'], title, description: instructions, instructions, pages: [paras], words: {}, items }; };
const pick = (n) => 'ABCDEFG'.slice(0, n).split('');
const gaps = (answers) => [...answers].map((a, i) => ({ q: `Which sentence fits gap (${i + 1})?`, options: pick(7), answer: 'ABCDEFG'.indexOf(a), cz: `Která věta patří do mezery (${i + 1})?` }));
const who = (list) => list.map(([a, q, cz]) => ({ q, options: pick(4), answer: 'ABCD'.indexOf(a), cz }));
const P5 = 'Read the text. Choose the right answer for each question.', P6 = 'Six sentences are missing from the text. Choose the right sentence for each gap. One is not needed.', P7 = 'Which person says each thing? Choose A, B, C or D. You can use a letter more than once.';

add('hid-b2-t2-5', 'Our second test, Reading Part 5: one bird, two weeks', P5, [
  'The advertisement said “quiet house, one bird, two weeks”, and since I had a translation to finish and neighbours who were learning the trumpet, I replied within a minute. Mrs Lorenz, the owner, met me at the door with her suitcase already packed. She gave me four pages of instructions about the garden and one sentence about the parrot. “His name is Admiral,” she said, “and he talks in the evening.” She said it in the way that you might mention a broken step.',
  'For the whole of the first day Admiral examined me in silence, first with one eye and then with the other, like somebody reading a contract. I talked to him while I was cooking. I tried biscuits, then music. Nothing. I decided that Mrs Lorenz had been exaggerating, and I have to admit that I was slightly hurt. I had already told all my friends that I was going to live with a talking parrot.',
  'On the second evening, at exactly seven, a man’s voice behind me asked if anybody had seen his glasses. I dropped a plate. There was nobody in the room except the bird, who went on in the same warm, rather tired voice: the soup needed salt, it was going to rain, and where had those glasses gone? Then he laughed, and it was such a nice laugh that I found myself laughing too. At half past seven he stopped, like a radio, and put his head under his wing.',
  'It was the same every night. I learned that the voice belonged to somebody who hated onions, loved bad jokes and lost things. By the end of the first week I was answering. “On your head,” I said when he asked about the glasses, and I could have sworn that the bird looked pleased. On Friday some friends invited me to dinner. I told them that I couldn’t come because of the parrot. They thought it was a joke, and I didn’t correct them.',
  'In the hall there was a photograph that I had walked past twenty times: Mrs Lorenz, much younger, on a beach, next to a man whose glasses were pushed up into his hair. I stood in front of it for quite a while. Then I went back to the four pages about the garden and read them again, and this time I noticed the last line, which wasn’t about the garden at all. “Please don’t move the chair by the cage.”',
  'When she came home, she asked about the roses, the post and the weather, in that order. I said that everything had been fine. Only when I already had my coat on did she ask, with her back to me, whether he had talked. “Every evening,” I said. “He still can’t find his glasses.” She was looking for something in her bag. “No,” she said at last. “He never could.” I finished the translation at home, to the sound of the trumpet. It took me longer than it should have done, because every day at seven I put down my pen.',
], [
  { q: 'What do we learn from the way Mrs Lorenz spoke about the parrot?', options: ['She was giving a small warning.', 'She was proud of him.', 'She wanted to get rid of him.', 'She was afraid of him.'], answer: 0, cz: 'Co poznáme z toho, jak paní Lorenzová o papouškovi mluvila?' },
  { q: 'Why was the writer hurt on the first day?', options: ['Mrs Lorenz had been unfriendly.', 'The parrot didn’t like the food.', 'The writer had been looking forward to the parrot’s talking.', 'Friends had laughed at the writer.'], answer: 2, cz: 'Proč byl autor první den dotčený?' },
  { q: 'What did the parrot’s talking sound like?', options: ['the news on the radio', 'a quarrel between two people', 'somebody asking for help', 'an ordinary evening at home'], answer: 3, cz: 'Jak znělo to, co papoušek říkal?' },
  { q: 'Why did the writer refuse the invitation to dinner?', options: ['There was too much work to do.', 'The writer didn’t want to miss the evening with the parrot.', 'Mrs Lorenz had forbidden it.', 'The friends were always making jokes.'], answer: 1, cz: 'Proč autor odmítl pozvání na večeři?' },
  { q: 'What did the writer understand in front of the photograph?', options: ['whose voice the parrot was using', 'where the glasses were', 'how old Mrs Lorenz was', 'why the chair was broken'], answer: 0, cz: 'Co autor pochopil před fotografií?' },
  { q: 'What does the last sentence tell us?', options: ['The neighbours were too loud in the evening.', 'The writer didn’t enjoy the translation.', 'The writer still thought of the evenings with the parrot.', 'The writer was going to buy a parrot.'], answer: 2, cz: 'Co se dozvídáme z poslední věty?' },
]);
add('hid-b2-t2-6', 'Our second test, Reading Part 6: the Wrong Club', P6, [
  'On the first Tuesday of every month, about thirty people meet above a bakery in Leeds to talk about their mistakes. They call it the Wrong Club. (1) ___ You simply stand up, say what you used to believe and explain what changed your mind.',
  'The idea came from Nadia Farrell, a doctor. For years she and her brother had been arguing about a film that they had seen as children. (2) ___ When she finally watched it again, she found out that he had been right about almost everything. “I felt awful for an hour,” she says, “and then I felt wonderful. It was like putting down a heavy bag.”',
  'She told the story at work and expected people to laugh at her. (3) ___ One had been giving patients the wrong advice about coffee. Another had hated a neighbour for ten years because of something that the neighbour had never said.',
  'Not everything is allowed in the club. You can’t talk about other people’s mistakes, and you can’t use the word “but”. (4) ___ Somebody rings a small bell whenever it is broken, and on some evenings you can hear the bell in the street.',
  'Psychologists who have visited the club aren’t surprised that it works. (5) ___ When we see somebody do it and then enjoy a cup of tea with the others, we become a little less afraid ourselves.',
  'There are now similar clubs in eleven cities, and people often tell Nadia that she should write a book. (6) ___ “In five years,” she explains, “I’d only have to come here and say what was wrong with it.”',
  'The missing sentences:',
  'A. Instead, her colleagues started to tell her stories of their own.',
  'B. Most of us find it hard to admit a mistake, because we think that others will respect us less.',
  'C. Nobody has to prepare a speech or bring anything.',
  'D. So far she has always refused.',
  'E. The second rule turns out to be much harder than the first.',
  'F. Each of them remembered a completely different ending.',
  'G. It was closed last winter because the bakery needed the room.',
], gaps('CFAEBD'));
add('hid-b2-t2-7', 'Our second test, Reading Part 7: four presents', P7, [
  'A. Radka. My grandmother gave me a sewing machine for my eighteenth birthday. I had asked for a guitar, and I’m afraid that everybody could see it in my face. The machine stood under my bed for six years. Then I got my first job in an office, couldn’t afford a suit, and made one in a weekend out of a curtain. Three colleagues asked me where I had bought it. Today I have a shop and two employees. I never told Grandma that I’d been disappointed, but she must have noticed, because last year, when I was forty, she gave me a guitar.',
  'B. Tibor. My friends put their money together and bought me a parachute jump. I’m the kind of person who holds on tight on an escalator. I smiled, I thanked them, and I didn’t sleep for a week. On the day, it was too windy and they sent us home, and I’ve never been so grateful to the weather. The ticket was good for a year. My mother had been asking about it a little too often, so I let her have it, and she has jumped eleven times since. I hold her handbag.',
  'C. Sylva. In the winter when I was ill, a man from work whom I hardly knew sent me a jigsaw puzzle: two thousand pieces, nearly all of them sky. I thought it was a strange thing to send to somebody with a headache. But you can’t worry about yourself while you’re looking for a piece of blue that is slightly greyer than another piece of blue. It took me until spring, and then one piece was missing. When I went back to work, I told him so, and he took it out of his wallet. He had wanted to be sure that I’d come and complain. We’ve been married for nine years.',
  'D. Hynek. For my tenth birthday my dad gave me an envelope with a key in it, and he wouldn’t say what it opened. I tried every door in the house, then the cellar, then the whole street. I had a notebook full of lists. All summer long I thought about nothing else, and everybody knew me: the boy with the key. At the end of August Dad admitted that he had found it on the pavement. I was furious for about a minute. I’m a detective now, and I’ve had some big cases, but never a better one.',
], who([
  ['B', 'Who passed the present on to somebody else?', 'Kdo dárek přenechal někomu jinému?'],
  ['A', 'Who started a business thanks to the present?', 'Kdo díky dárku začal podnikat?'],
  ['D', 'Who spent a long time trying to solve a mystery?', 'Kdo se dlouho snažil rozluštit záhadu?'],
  ['C', 'Who got the present from somebody they didn’t know well?', 'Kdo dostal dárek od někoho, koho moc neznal?'],
  ['B', 'Who was glad that something didn’t happen?', 'Kdo byl rád, že se něco nestalo?'],
  ['A', 'Who didn’t use the present for years?', 'Kdo dárek celé roky nepoužíval?'],
  ['C', 'Who didn’t get the whole present at first?', 'Kdo nejdřív nedostal celý dárek?'],
  ['D', 'Who felt angry, but only for a short time?', 'Kdo se zlobil, ale jen chvilku?'],
  ['C', 'Who was helped by the present in a difficult time?', 'Komu dárek pomohl v těžkém období?'],
  ['A', 'Who finally got something that they had wanted years before?', 'Kdo nakonec dostal to, co si přál před lety?'],
]));
add('hid-b2-t3-5', 'Our third test, Reading Part 5: pencil in the margin', P5, [
  'In my second week at the bookshop, a woman in a yellow raincoat brought back a novel and said that she would like her money back. Anybody could see that it had been read. There was a tram ticket at page 212. I looked at my boss, Mr Dunn, and waited for him to say no. He opened the till, counted out the money, wished her a nice day and put the book under the counter, not back on the shelf.',
  '“That’s Mrs Pryce,” he said when she had gone, as if this explained everything. Three days later she bought another one, and the following Monday that came back too. I did the sums on the back of an envelope and showed them to him. In a year, I said, she would borrow a hundred books from a shop that could hardly pay for its heating. He told me that I had very nice handwriting.',
  'I was young and I believed in rules, mainly because I had never had to make any. So the next time she came, when Mr Dunn was at lunch, I told her, politely, I think, that we weren’t a library. She went red. “No,” she said, “you’re quite right,” and she left the book on the counter and didn’t wait for her money. I had won. I spent the next hour moving the books in the window from left to right and back again.',
  'Mr Dunn didn’t shout when I told him. He reached under the counter and put eleven novels in front of me, one by one. “Open them,” he said. All the way through, in pencil, very small, there were notes. This part is slow. Nobody talks like this. Don’t give up, it’s worth it. On the last page of each book there was a mark out of ten. “She worked for a publisher for forty years,” he said. “Why do you think people say that we always know what to recommend?”',
  'I found her address in the order book and went there after work with a new novel, by a writer to whom she had once given nine. I had prepared a speech. She opened the door, looked at the book and then at me, and asked whether I had read it myself. I hadn’t. “Then how can you sell it to me?” she said, but she was holding the door open, and I could smell coffee.',
  'That was nine years ago. Mr Dunn has retired, and the shop is mine, heating and all. If a book comes back with pencil in it, we still give back the full price and put it under the counter. Last week I found a note in one of them that wasn’t about the novel. It was next to a young man who is sure of everything. “Remember?” it said. Seven out of ten.',
], [
  { q: 'What surprised the writer on the first visit of Mrs Pryce?', options: ['She had forgotten a ticket in the book.', 'She hadn’t finished the novel.', 'Mr Dunn gave her the money without a word about the book.', 'Mr Dunn put the book back on the shelf.'], answer: 2, cz: 'Co autora při první návštěvě paní Pryceové překvapilo?' },
  { q: 'Why did Mr Dunn talk about the writer’s handwriting?', options: ['He didn’t want to discuss the sums.', 'He couldn’t read the numbers.', 'He agreed with the sums.', 'He wanted the writer to write the price labels.'], answer: 0, cz: 'Proč pan Dunn mluvil o autorově rukopisu?' },
  { q: 'How did the writer feel after talking to Mrs Pryce?', options: ['proud of a good day’s work', 'afraid that she would come back', 'angry with Mr Dunn', 'less pleased than expected'], answer: 3, cz: 'Jak se autor cítil po rozhovoru s paní Pryceovou?' },
  { q: 'What did the eleven novels show?', options: ['Mrs Pryce had written them.', 'Mrs Pryce was helping the shop.', 'Mr Dunn had bad taste in books.', 'The customers didn’t like them.'], answer: 1, cz: 'Co ukázalo těch jedenáct románů?' },
  { q: 'What do we understand from Mrs Pryce’s behaviour at her door?', options: ['She was ready to forgive the writer.', 'She didn’t like the author of the book.', 'She was in a hurry.', 'She wanted to hear the speech.'], answer: 0, cz: 'Co vyplývá z toho, jak se paní Pryceová chovala u dveří?' },
  { q: 'What did the note “Remember?” mean?', options: ['The novel was worth reading again.', 'The writer should give the money back.', 'The young man in the novel was like the writer years ago.', 'Mrs Pryce had forgotten what happened.'], answer: 2, cz: 'Co znamenala poznámka „Remember?“?' },
]);
add('hid-b2-t3-6', 'Our third test, Reading Part 6: please get lost', P6, [
  'Every June, forty teenagers from a school in Norway are taken to a forest, given a paper map and told to get lost. (1) ___ Their phones stay in a box at the school, and nobody tells them where the bus has stopped.',
  'The trip was the idea of Ingrid Dahl, who teaches geography. Her students could find any street on a screen, but they had no idea which way was north. (2) ___ “They looked at me as if I’d asked them to fly,” she says.',
  'In the forest, groups of four have to find their own way to a lake. A teacher walks a few hundred metres behind each group. (3) ___ In eleven years, this has happened only twice.',
  'The first hour is usually noisy, and everybody has an opinion. (4) ___ Then they turn the map round, argue about a stream, and finally somebody suggests looking at the sun.',
  'Some parents were against the idea at first. (5) ___ But he only wanted to tell her that his daughter, who hardly ever said a word at dinner, had talked about the forest for two hours.',
  'Does the trip make the students better at geography? (6) ___ “But they’ve learned that being lost isn’t the end of the world,” she says. “It’s the moment when you start to look around.”',
  'The missing sentences:',
  'A. He or she is allowed to help only if somebody is in danger.',
  'B. The teachers really mean it.',
  'C. Ingrid admits that their marks haven’t changed at all.',
  'D. After that comes a place that isn’t where it should be, and everybody goes quiet.',
  'E. One day she asked them to walk home from school without using their phones.',
  'F. When an angry-looking father came to see Ingrid after the first trip, she expected a complaint.',
  'G. The students choose the music for the journey themselves.',
], gaps('BEADFC'));
add('hid-b2-t3-7', 'Our third test, Reading Part 7: four people who work at night', P7, [
  'A. Josef, baker. I start at one in the morning. When people hear that, they feel sorry for me, and I’ve stopped explaining, because nobody believes that I like it. At four, when the first bread is ready, I open the door, and the street is blue and there’s nobody in it but me and a cat. The rest of the day is more difficult. When my daughter was small, she had to learn to play very quietly. She’s a grown woman now, and she still closes doors as if somebody were sleeping.',
  'B. Nela, nurse. During the day a hospital belongs to the doctors. At night it belongs to the patients. They tell you things at three o’clock that they would never say in the afternoon, and in the morning they behave as if they hadn’t. I never mention it either. I asked for the night shift because it was better paid, and I meant to do it for half a year. That was in 2011. My friends have given up inviting me to parties, and I can’t say that I blame them.',
  'C. Radim, security guard. I work in a museum, and in the first week I was so frightened of one of the portraits that I walked past it backwards. I’d never been interested in art. But there’s nothing to do there except look, so I looked, and after a year I started to read the little signs, and then books. At weekends I sometimes show visitors round. They think that I studied it. The woman in the portrait was a baker’s wife, by the way, and she had toothache.',
  'D. Eliška, radio presenter. My programme starts at midnight, and for a long time I was sure that nobody was listening. One night I said so. I asked anybody who was there to ring me, just once, and hang up. The phone didn’t stop for forty minutes. There were drivers, a mother with a baby, a man in an empty factory. I still feel alone in the studio from time to time, but now I know that there are a lot of us.',
], who([
  ['C', 'Who has learned a lot about something they weren’t interested in at first?', 'Kdo se hodně naučil o něčem, co ho nejdřív nezajímalo?'],
  ['A', 'Whose job changed the way a child behaved?', 'Čí práce změnila to, jak se chovalo dítě?'],
  ['B', 'Who planned to do the job for only a short time?', 'Kdo chtěl tu práci dělat jen krátce?'],
  ['D', 'Who asked people for a sign?', 'Kdo poprosil lidi, ať se ozvou?'],
  ['B', 'Who doesn’t talk about what other people have told them?', 'Kdo nemluví o tom, co mu druzí řekli?'],
  ['C', 'Who was once scared at work?', 'Kdo se v práci kdysi bál?'],
  ['A', 'Who doesn’t try to change people’s opinion any more?', 'Kdo už se nesnaží lidem nic vysvětlovat?'],
  ['D', 'Who found out that they had been wrong about the number of people?', 'Kdo zjistil, že se mýlil v tom, kolik je tam lidí?'],
  ['B', 'Who understands why their friends behave differently now?', 'Kdo chápe, proč se k němu přátelé chovají jinak?'],
  ['A', 'Who loves a moment when the town is empty?', 'Kdo má rád chvíli, kdy je město prázdné?'],
]));
add('hid-b2-t4-5', 'Our fourth test, Reading Part 5: the wrong man', P5, [
  'It began at a petrol station. A woman stared at me, dropped her keys and asked if she could have my autograph. I’m a maths teacher. I told her so, and she laughed in the way that people laugh when somebody famous is being modest. “Of course you are,” she said, and held out a parking ticket and a pen. There was a queue behind us, and somebody had started to use his horn, so I signed it. I wrote my own name, which nobody has ever been able to read.',
  'At home I looked the man up. Adam Kovář had been in one very successful film, eleven years ago, and in several others that weren’t successful at all. We had the same chin, I suppose, and the same tired eyes. My wife held our wedding photo next to the screen, looked from one to the other for a long time, and said that he had aged better.',
  'After that it happened everywhere, or perhaps I had only started to notice. A waiter brought me a dessert that I hadn’t ordered. A man in a bank asked me, with tears in his eyes, why they had let the dog die. I learned to say something kind and leave quickly. I would be lying if I said that I didn’t enjoy it. I bought a better coat. My students, who had never been impressed by anything that I could do with a triangle, took no notice of the coat either.',
  'Then, in November, I saw him. He was sitting by the window of a café near the theatre with a cold cup of coffee in front of him, and he was smaller than me. I had been preparing a joke for this moment for weeks. But when I walked up to his table, he looked at me calmly and moved his bag off the other chair. “Is it the chin?” he asked. “You’re the fourth.”',
  'We talked for an hour. He hadn’t had a part for two years. What he missed, he said, wasn’t the money, or not only the money. He missed being asked. People still looked at him in the street sometimes, but they had stopped coming up to him, because they weren’t sure any more. I thought of the petrol station, the dessert and the man in the bank, and I felt as if I had somebody else’s wallet in my pocket.',
  'So now we have an agreement. When somebody stops me, I say that they are wrong, but that the real one sits in that café most afternoons and would love to talk about the dog. I never know if they go. But last week, when I came in, there were two women at his table, and he was waving his hands about and didn’t see me. Next to his cup lay a parking ticket with a name on it that anybody could read.',
], [
  { q: 'Why did the writer sign the parking ticket?', options: ['It was the quickest way to end the situation.', 'He wanted to please the woman.', 'He thought it was for his car.', 'He liked being famous.'], answer: 0, cz: 'Proč autor podepsal parkovací lístek?' },
  { q: 'What was the writer’s wife doing when she looked at the photos?', options: ['She was showing that she was worried.', 'She was helping him to find the actor.', 'She was making fun of him.', 'She was trying to remember the film.'], answer: 2, cz: 'Co dělala autorova žena, když si prohlížela fotky?' },
  { q: 'What does the new coat tell us about the writer?', options: ['He needed it for work.', 'He had begun to enjoy the attention.', 'He didn’t want to be recognised.', 'He wanted to impress his wife.'], answer: 1, cz: 'Co nám o autorovi říká nový kabát?' },
  { q: 'Why did the actor stay so calm?', options: ['He hadn’t noticed the writer.', 'He was too sad to talk.', 'He had been told that the writer was coming.', 'He had met people who looked like him before.'], answer: 3, cz: 'Proč zůstal herec tak klidný?' },
  { q: 'What does the writer mean by “somebody else’s wallet”?', options: ['He had been getting something that belonged to the actor.', 'He had forgotten to pay for the dessert.', 'He wanted to give the actor some money.', 'He had found something in the café.'], answer: 0, cz: 'Co autor myslí tou cizí peněženkou?' },
  { q: 'What do we learn at the end?', options: ['The women had made a mistake.', 'The actor had got a new part.', 'The writer’s plan was working.', 'The writer had lost his agreement with the actor.'], answer: 2, cz: 'Co se dozvíme na konci?' },
]);
add('hid-b2-t4-6', 'Our fourth test, Reading Part 6: the slowest queue', P6, [
  'In most supermarkets, people look for the shortest queue. In one shop in a small Dutch town, some of them choose the slowest. (1) ___ The cashier asks how you are, and then she really waits for the answer.',
  'The idea came from a cashier called Marijke. One of her customers used to come in five times a day, and he never bought more than one thing. (2) ___ “Bread in the morning, butter at lunchtime, and cheese in the afternoon,” she says. “It took me a year to see what he was really coming for.”',
  'The manager was afraid that other customers would be angry if they had to wait. (3) ___ Nobody complained, and in the second week he sat down on the yellow chair himself.',
  'It isn’t only older people who use it. (4) ___ One student comes every Thursday, because, as he says, it is the only conversation of his day that isn’t on a screen.',
  'Marijke has learned that you have to choose your questions well. If you ask “Is everything all right?”, people say yes and leave. (5) ___ They put down their bag and begin to talk.',
  'Other shops have copied the idea, but not always well. One of them put up a sign and told its cashiers that no conversation should be longer than two minutes. (6) ___ “You can have a clock or a chat,” she says, “but not both.”',
  'The missing sentences:',
  'A. Still, he agreed to try it for a month.',
  'B. But if you ask what they’re going to cook tonight, something changes.',
  'C. It has a yellow chair next to it, and nobody there is in a hurry.',
  'D. Marijke laughs when she tells that story.',
  'E. Young parents like it, and so do people who have just moved to the town.',
  'F. At first she thought that he was just forgetful.',
  'G. Bread is cheaper there than in the other shops.',
], gaps('CFAEBD'));
add('hid-b2-t4-7', 'Our fourth test, Reading Part 7: something I lost', P7, [
  'A. Blanka. I teach at a primary school, and in March I lost my voice for three weeks. The doctor wouldn’t even let me whisper. I was going to stay at home, but there was nobody who could teach my class, so I went in with a small whiteboard. By Wednesday the children were whispering too. Nobody had told them to. We did more maths in those three weeks than in the whole winter. I’ve got my voice back now, but every now and then I go in with the whiteboard and point at my throat.',
  'B. Oto. I left my wallet on a bench in Lisbon, with everything in it. Two days after I got home, there was a parcel. The wallet was inside, and so was the money, and there was also a photograph: an old man, waving at me from the same bench. No name, no address. I’d love to write to him. My wife says that he looks like somebody who doesn’t need a letter. I’ve found two phones since then, and I took them to the police. In the past, to be honest, I might have walked past.',
  'C. Simona. I lost my job on a Friday, and by Sunday I had cleaned every cupboard in the flat. In the last one I found the drawings that I used to do at school. I had no plan, I only wanted to do something with my hands. So I drew the neighbours’ dog, and then the neighbours’ friends wanted one of theirs. People tell me that losing my job was the best thing that ever happened to me. It wasn’t. It was horrible, and we ate a lot of potatoes that year. But yes, I draw dogs for a living now.',
  'D. Richard. A week after our wedding we lost our way in the mountains, with half a bottle of water and a map of a different valley. Each of us was sure that it was the other one’s fault. At midnight we stopped talking to each other, and at two o’clock we started to laugh. I don’t know who was first. In the morning we saw that our hotel was two hundred metres away. We’ve been married for thirty years now, and whenever we argue, one of us asks if the other has got the right map.',
], who([
  ['B', 'Who behaves differently now thanks to a stranger?', 'Kdo se díky cizímu člověku chová jinak?'],
  ['D', 'Who was much closer to the right place than they thought?', 'Kdo byl mnohem blíž správnému místu, než si myslel?'],
  ['C', 'Who doesn’t agree with what other people say about the experience?', 'Kdo nesouhlasí s tím, co o jeho zkušenosti říkají ostatní?'],
  ['A', 'Who sometimes acts as if the problem were still there?', 'Kdo se občas tváří, že problém pořád trvá?'],
  ['B', 'Who would like to thank somebody, but can’t?', 'Kdo by chtěl někomu poděkovat, ale nemůže?'],
  ['A', 'Who went to work in spite of the problem?', 'Kdo šel do práce i přes své potíže?'],
  ['C', 'Who earns money with something they used to do as a child?', 'Kdo si vydělává něčím, co dělal jako dítě?'],
  ['D', 'Who still jokes about it with somebody?', 'Kdo o tom s někým dodnes vtipkuje?'],
  ['A', 'Who was surprised by the way other people copied them?', 'Kdo zažil, že ho ostatní sami od sebe napodobili?'],
  ['D', 'Who thought at first that somebody else had made the mistake?', 'Kdo si nejdřív myslel, že chybu udělal někdo jiný?'],
]));

Object.assign(window.EXERCISES, ADD);
window.EXPLAIN = Object.assign(window.EXPLAIN || {}, {
'hid-b2-t2-5': [
  [0, 'You mention “a broken step” so that the other person is careful.', 'O rozbitém schodu řekneš, aby si druhý dal pozor.'],
  [1, 'All the friends already knew about “a talking parrot”, and the bird said nothing.', 'Všichni kamarádi už věděli o mluvícím papouškovi a on mlčel.'],
  [2, 'Lost glasses, soup without salt and the weather: small talk at home.', 'Ztracené brýle, málo slaná polévka a počasí: běžné řeči doma.'],
  [3, '“I couldn’t come because of the parrot” was true, and the friends didn’t believe it.', '„Because of the parrot“ byla pravda, jen tomu kamarádi nevěřili.'],
  [4, 'The man in the photo has his glasses in his hair, and the parrot asks where they are.', 'Muž na fotce má brýle ve vlasech a papoušek se ptá, kde jsou.'],
  [5, 'Seven o’clock was the time when the parrot started to talk.', 'V sedm hodin začínal papoušek mluvit.']
],
'hid-b2-t2-6': [
  [0, 'It goes with “You simply stand up”: it is easy to take part.', 'Patří k „You simply stand up“: zúčastnit se je snadné.'],
  [1, '“Each of them” = she and her brother, and the film had two different endings.', '„Each of them“ = ona a její bratr. Každý si pamatoval jiný konec.'],
  [2, '“Instead” goes against “expected people to laugh”, and then come their stories: “One … Another …”.', '„Instead“ je proti „expected people to laugh“ a pak jdou příběhy: „One … Another …“.'],
  [3, 'There are two rules before the gap, and “it is broken” after it is about the second one.', 'Před mezerou jsou dvě pravidla a „it is broken“ za ní mluví o tom druhém.'],
  [4, '“Do it” in the next sentence means “admit a mistake”.', '„Do it“ v další větě znamená „admit a mistake“ = přiznat chybu.'],
  [5, 'She doesn’t want to write the book, and then she explains why.', 'Knihu napsat nechce a pak vysvětluje proč.']
],
'hid-b2-t2-7': [
  [0, 'Tibor let his mother have the ticket.', 'Tibor nechal lístek mámě.'],
  [1, 'Radka has “a shop and two employees”.', 'Radka má obchod a dva zaměstnance.'],
  [2, 'Hynek tried the key in every door “all summer long”.', 'Hynek zkoušel klíč celé léto.'],
  [3, 'Sylva got it from “a man from work whom I hardly knew”.', 'Sylva ho dostala od kolegy, kterého skoro neznala.'],
  [4, 'Tibor was “grateful to the weather” because he didn’t have to jump.', 'Tibor byl vděčný počasí, že nemusel skákat.'],
  [5, 'Radka’s machine stood under her bed “for six years”.', 'Radčin stroj stál šest let pod postelí.'],
  [6, 'Sylva: one piece was missing, and he had it in his wallet.', 'Sylva: jeden dílek chyběl a on ho měl v peněžence.'],
  [7, 'Hynek was furious “for about a minute”.', 'Hynek zuřil asi minutu.'],
  [8, 'Sylva was ill, and “you can’t worry about yourself” while you are looking for a piece.', 'Sylva byla nemocná a u skládání na starosti zapomněla.'],
  [9, 'Radka got the guitar when she was forty.', 'Radka dostala kytaru ve čtyřiceti.']
],
'hid-b2-t3-5': [
  [0, 'The writer “waited for him to say no”, but he “opened the till”.', 'Autor čekal, že řekne ne, ale on otevřel pokladnu.'],
  [1, 'The sums were about the heating, and he changed the subject.', 'Šlo o peníze na topení a on změnil téma.'],
  [2, 'Moving the same books “from left to right and back again” isn’t what a happy winner does.', 'Kdo má z výhry radost, nepřerovnává hodinu výlohu sem a tam.'],
  [3, 'Thanks to her notes the shop knows “what to recommend”.', 'Díky jejím poznámkám obchod ví, co doporučit.'],
  [4, 'Her words were sharp, “but she was holding the door open”.', 'Mluvila přísně, ale dveře držela otevřené.'],
  [5, '“A young man who is sure of everything” is like the writer who “believed in rules”.', 'Mladík, který si je vším jistý, je jako autor tehdy v obchodě.']
],
'hid-b2-t3-6': [
  [0, '“Mean it” goes back to “told to get lost”, and the next sentence shows how serious they are.', '„Mean it“ se vrací k „told to get lost“ a další věta ukazuje, jak vážně to myslí.'],
  [1, '“I’d asked them to fly” needs a sentence in which she asks for something.', '„I’d asked them to fly“ potřebuje větu, ve které o něco žádá.'],
  [2, '“He or she” is the teacher, and “this has happened only twice” is the danger.', '„He or she“ je učitel a „this has happened only twice“ je to nebezpečí.'],
  [3, 'First it is noisy, “after that” everybody goes quiet.', 'Nejdřív je hluk, „after that“ všichni ztichnou.'],
  [4, '“But he only wanted to tell her” needs a man before it: the father.', '„But he only wanted to tell her“ potřebuje před sebou muže: otce.'],
  [5, 'It answers the question, and “But they’ve learned” is the contrast.', 'Odpovídá na otázku a „But they’ve learned“ je protiklad.']
],
'hid-b2-t3-7': [
  [0, 'Radim had “never been interested in art” and now shows visitors round.', 'Radima umění nezajímalo a teď provází návštěvníky.'],
  [1, 'Josef’s daughter still “closes doors as if somebody were sleeping”.', 'Josefova dcera dodnes zavírá dveře potichu.'],
  [2, 'Nela “meant to do it for half a year”.', 'Nela to chtěla dělat půl roku.'],
  [3, 'Eliška asked the listeners to ring “just once”.', 'Eliška poprosila posluchače, ať jednou prozvoní.'],
  [4, 'Nela: “I never mention it either.”', 'Nela se o tom nikdy nezmíní.'],
  [5, 'Radim was “frightened of one of the portraits”.', 'Radim se bál jednoho portrétu.'],
  [6, 'Josef has “stopped explaining”.', 'Josef už to nevysvětluje.'],
  [7, 'Eliška thought nobody was listening, and the phone rang “for forty minutes”.', 'Eliška myslela, že neposlouchá nikdo, a telefon zvonil čtyřicet minut.'],
  [8, 'Nela’s friends don’t invite her any more, and she doesn’t blame them.', 'Nelu už kamarádi nezvou a ona jim to nevyčítá.'],
  [9, 'Josef at four in the morning: “nobody in it but me and a cat”.', 'Josef ve čtyři ráno: na ulici jen on a kočka.']
],
'hid-b2-t4-5': [
  [0, 'People were waiting, and somebody “had started to use his horn”.', 'Za nimi stála fronta a někdo už troubil.'],
  [1, 'She said that the actor “had aged better” than her husband.', 'Řekla, že herec zestárl líp než její muž.'],
  [2, '“I would be lying if I said that I didn’t enjoy it.”', 'Sám přiznává, že ho to bavilo.'],
  [3, '“You’re the fourth.”', 'Autor byl už čtvrtý, kdo mu byl podobný.'],
  [4, 'The actor missed being asked, and the writer was asked instead of him.', 'Herci chyběl zájem lidí, a ten dostával místo něj autor.'],
  [5, 'Two women had found the actor, and he had signed a parking ticket too.', 'Dvě ženy herce našly a i on podepsal parkovací lístek.']
],
'hid-b2-t4-6': [
  [0, '“The slowest” queue needs a description, and the yellow chair comes back later in the text.', 'Nejpomalejší frontu je potřeba popsat a žlutá židle se v textu objeví znovu.'],
  [1, '“Forgetful” explains why somebody comes five times a day, and then she saw the real reason.', 'Zapomnětlivost by vysvětlila, proč někdo chodí pětkrát denně. Pak pochopila pravý důvod.'],
  [2, '“Still” goes against “was afraid”, and the next sentence tells us how the month went.', '„Still“ = přesto, i když se bál. Další věta říká, jak ten měsíc dopadl.'],
  [3, 'More examples of people who aren’t old: young parents, and then a student.', 'Další příklady lidí, kteří nejsou staří: mladí rodiče a pak student.'],
  [4, '“But if you ask” is the opposite of “If you ask” in the sentence before.', '„But if you ask“ stojí proti „If you ask“ z předchozí věty.'],
  [5, '“That story” is the two-minute rule, and “she says” needs a woman.', '„That story“ je pravidlo dvou minut a „she says“ potřebuje ženu.']
],
'hid-b2-t4-7': [
  [0, 'Oto now takes phones to the police, and before he “might have walked past”.', 'Oto teď nalezené telefony odevzdává, dřív by možná prošel kolem.'],
  [1, 'Richard: the hotel was “two hundred metres away”.', 'Richard: hotel byl dvě stě metrů daleko.'],
  [2, 'Simona: “It wasn’t. It was horrible.”', 'Simona: nebylo to to nejlepší, bylo to hrozné.'],
  [3, 'Blanka still takes the whiteboard sometimes and points at her throat.', 'Blanka si občas vezme tabulku a ukáže na krk.'],
  [4, 'Oto would “love to write to him”, but there was no address.', 'Oto by rád napsal, ale nemá adresu.'],
  [5, 'Blanka went to school without her voice.', 'Blanka šla do školy bez hlasu.'],
  [6, 'Simona drew at school, and now she draws dogs “for a living”.', 'Simona kreslila ve škole a teď se kreslením psů živí.'],
  [7, 'Richard and his wife ask each other about “the right map”.', 'Richard se ženou se ptají, jestli má ten druhý správnou mapu.'],
  [8, 'Blanka’s class was whispering, and “nobody had told them to”.', 'Blančiny děti začaly samy od sebe šeptat.'],
  [9, 'Richard: “Each of us was sure that it was the other one’s fault.”', 'Richard: každý si byl jistý, že za to může ten druhý.']
]
});
