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
]
});
