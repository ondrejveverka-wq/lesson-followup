/* More items for short exercises (8 Dec 2026). Every exercise should have more than 5 items, ideally about 8.
   This file only ADDS items to exercises defined in the other files. Load it after them (before exercises-icons.js).
   All sentences written for this site. */
(function () {
const E = window.EXERCISES || {};
function more(id, add) {
  const e = E[id];
  if (!e) return;
  const key = e.items ? 'items' : e.cards ? 'cards' : e.prompts ? 'prompts' : e.lines ? 'lines' : 'items';
  e[key] = (e[key] || []).concat(add);
}

/* ---------- order: put the words in order ---------- */
more('word-order', [
  { text: 'How long have you been learning English?', hint: 'Jak dlouho se učíš anglicky?' },
  { text: "I'm not sure what time the train leaves.", hint: 'Nejsem si jistý, kdy odjíždí vlak.' },
  { text: 'They usually go skiing in the mountains in February.', alt: ["In February they usually go skiing in the mountains.", "They usually go skiing in February in the mountains."], hint: 'V únoru obvykle jezdí lyžovat na hory.' },
]);
more('question-order', [
  { text: 'Who did you talk to at the party?', hint: 'S kým jsi mluvil na večírku?' },
  { text: "Why didn't you call me yesterday?", hint: 'Proč jsi mi včera nezavolal?' },
  { text: 'How often do you visit your parents?', hint: 'Jak často navštěvuješ rodiče?' },
]);
more('past-simple-order', [
  { text: 'We went to Vienna by train last weekend.', alt: ["Last weekend we went to Vienna by train.", "We went to Vienna last weekend by train.", "By train we went to Vienna last weekend."], hint: 'Minulý víkend jsme jeli do Vídně vlakem.' },
  { text: 'Where did you buy that jacket?', hint: 'Kde sis koupil tu bundu?' },
  { text: "I didn't sleep well last night.", alt: ["Last night I didn't sleep well."], hint: 'Včera v noci jsem se dobře nevyspal.' },
]);
more('fox-questions-order', [
  { text: 'Who does he live with?', hint: 'S kým bydlí?' },
  { text: 'What does he do at the weekend?', hint: 'Co dělá o víkendu?' },
  { text: 'Does he like his job?', hint: 'Baví ho jeho práce?' },
]);
more('doctor-order', [
  { text: 'How long have you had this cough?', hint: 'Jak dlouho máte ten kašel?' },
  { text: 'I have a terrible headache.', hint: 'Mám hroznou bolest hlavy.' },
  { text: 'Can you give me something for the pain?', hint: 'Můžete mi dát něco proti bolesti?' },
]);
more('ppf-order', [
  { text: 'Tomorrow we are going to clean the whole flat.', alt: ["We are going to clean the whole flat tomorrow."], hint: 'Zítra budeme uklízet celý byt.' },
  { text: 'My grandmother walks her dog every morning.', alt: ["Every morning my grandmother walks her dog."], hint: 'Babička venčí psa každé ráno.' },
  { text: "We didn't go out because it was too cold.", alt: ["Because it was too cold we didn't go out."], hint: 'Nešli jsme ven, protože byla moc zima.' },
]);
more('modal-past-order', [
  { text: 'They might have got lost in the forest.', hint: 'Možná se ztratili v lese.' },
  { text: 'I could have helped you if you had asked.', alt: ["If you had asked I could have helped you."], hint: 'Mohl jsem ti pomoct, kdyby ses zeptal.' },
  { text: "He can't have seen the message yet.", hint: 'Určitě ještě neviděl tu zprávu.' },
  { text: 'You must have been very tired after the trip.', hint: 'Po té cestě jsi musel být hodně unavený.' },
]);
more('pastperfect-order', [
  { text: 'When I got to the station, the train had already left.', alt: ["The train had already left when I got to the station."], hint: 'Když jsem přišel na nádraží, vlak už odjel.' },
  { text: 'They had never flown before their honeymoon.', hint: 'Před svatební cestou nikdy neletěli.' },
  { text: "She was angry because he hadn't called.", alt: ["Because he hadn't called she was angry."], hint: 'Byla naštvaná, protože nezavolal.' },
  { text: 'How long had you known each other before you got married?', hint: 'Jak dlouho jste se znali, než jste se vzali?' },
]);
more('games-famous-order', [
  { text: 'Was he born in America?', hint: 'Narodil se v Americe?' },
  { text: 'Does she play an instrument?', hint: 'Hraje na nějaký nástroj?' },
  { text: 'Is he older than fifty?', hint: 'Je mu víc než padesát?' },
]);
more('linking-order', [
  { text: 'We missed the bus, so we took a taxi.', hint: 'Ujel nám autobus, tak jsme jeli taxíkem.' },
  { text: 'I like my job, but the pay is low.', hint: 'Práce mě baví, ale plat je nízký.' },
  { text: 'She went to bed early because she had an exam.', alt: ["Because she had an exam she went to bed early."], hint: 'Šla brzy spát, protože měla zkoušku.' },
  { text: 'Even though he was tired, he finished the race.', alt: ["He finished the race even though he was tired."], hint: 'I když byl unavený, doběhl závod.' },
]);
more('cond-order', [
  { text: 'If you heat ice, it melts.', alt: ["It melts if you heat ice."], hint: 'Když zahřeješ led, roztaje.' },
  { text: 'If I had more time, I would learn the guitar.', alt: ["I would learn the guitar if I had more time."], hint: 'Kdybych měl víc času, učil bych se na kytaru.' },
  { text: 'What would you do if you won the lottery?', alt: ["If you won the lottery what would you do?"], hint: 'Co bys dělal, kdybys vyhrál v loterii?' },
  { text: "If we don't leave now, we will miss the plane.", alt: ["We will miss the plane if we don't leave now."], hint: 'Když hned neodejdeme, zmeškáme letadlo.' },
  { text: 'If he had studied harder, he would have passed.', alt: ["He would have passed if he had studied harder."], hint: 'Kdyby se víc učil, byl by prošel.' },
]);
more('passive-order', [
  { text: 'This bridge was built in the fourteenth century.', hint: 'Tento most byl postaven ve 14. století.' },
  { text: 'Coffee is grown in Brazil and Vietnam.', hint: 'Káva se pěstuje v Brazílii a Vietnamu.' },
  { text: 'The winners will be announced on Friday.', alt: ["On Friday the winners will be announced."], hint: 'Vítězové budou vyhlášeni v pátek.' },
  { text: 'My bike was stolen last night.', alt: ["Last night my bike was stolen."], hint: 'Včera v noci mi ukradli kolo.' },
  { text: 'Are the rooms cleaned every day?', hint: 'Uklízí se pokoje každý den?' },
]);
more('logistics-order', [
  { text: 'Where is the warehouse?', hint: 'Kde je sklad?' },
  { text: 'The pallets are in the truck.', hint: 'Palety jsou v kamionu.' },
  { text: 'Is the driver here?', hint: 'Je tu řidič?' },
  { text: 'What is your phone number?', hint: 'Jaké je vaše telefonní číslo?' },
]);
more('shopping-order', [
  { text: 'How much is this shirt?', hint: 'Kolik stojí tahle košile?' },
  { text: 'These shoes are too small for me.', hint: 'Tyhle boty jsou mi moc malé.' },
  { text: 'Where are the changing rooms?', hint: 'Kde jsou kabinky?' },
]);
more('routine-order', [
  { text: 'I have lunch at twelve.', alt: ["At twelve I have lunch."], hint: 'Obědvám ve dvanáct.' },
  { text: 'In the evening I watch TV.', alt: ["I watch TV in the evening."], hint: 'Večer se dívám na televizi.' },
  { text: 'I go to bed at eleven.', alt: ["At eleven I go to bed."], hint: 'Chodím spát v jedenáct.' },
]);
more('inversion-order-c1', [
  { text: 'Only then did I understand the problem.', hint: 'Teprve tehdy jsem pochopil ten problém.' },
  { text: 'Hardly had we sat down when the phone rang.', hint: 'Sotva jsme si sedli, zazvonil telefon.' },
  { text: 'Little did she know what was waiting for her.', hint: 'Netušila, co ji čeká.' },
]);
more('formal-conditionals-c1-order', [
  { text: 'Were it not for the rain, we would go hiking.', hint: 'Nebýt deště, šli bychom na túru.' },
  { text: 'Should the price rise, we will cancel the order.', hint: 'Kdyby cena stoupla, zrušíme objednávku.' },
  { text: 'Had they listened to us, none of this would have happened.', hint: 'Kdyby nás poslechli, nic z toho by se nestalo.' },
]);

/* ---------- gap ---------- */
more('family-possessive-s', [
  { text: 'Max is ___ dog. (Petr)', answer: ["Petr's"] },
  { text: 'Lucie is ___ daughter. (Karel)', answer: ["Karel's"] },
  { text: 'Ben is ___ grandson. (Marie)', answer: ["Marie's"] },
]);
more('opinion-phrases-gap', [
  { text: 'Personally, I ___ that cats are better than dogs.', answer: ['think', 'believe', 'feel'] },
  { text: 'I ___ with you completely.', answer: ['agree'] },
  { text: "It's true ___ some extent, but not always.", answer: ['to'] },
]);
more('reported-gap', [
  { text: '"I have lost my keys," she said. → She said she ___ lost her keys.', answer: ['had'] },
  { text: '"We are leaving tomorrow," they said. → They said they were leaving the ___ day.', answer: ['next', 'following'] },
  { text: '"I don\'t like coffee," he said. → He said he ___ like coffee.', answer: ["didn't", 'did not'] },
]);
more('culture-gap', [
  { text: 'In Japan, you take ___ your shoes before you go into a home.', answer: ['off'] },
  { text: 'In Spain, many families have dinner ___ about ten o\'clock.', answer: ['at'] },
  { text: 'On Easter Monday, Czech boys ___ (go) from house to house with a willow whip.', answer: ['go'] },
]);
more('dispatch-gap', [
  { text: 'The goods ___ (send) yesterday afternoon.', answer: ['were sent'] },
  { text: 'Sorry, the driver ___ (not / arrive) yet.', answer: ["hasn't arrived", 'has not arrived'] },
  { text: 'Please call us if there is any ___ with the order.', answer: ['problem', 'delay', 'issue'], hint: 'something wrong' },
]);
more('games-gap', [
  { text: "It's your ___. Throw the dice.", answer: ['turn', 'go'] },
  { text: 'You ___ (win)! Well done!', answer: ['won', 'have won', "'ve won"] },
  { text: 'Can I ___ a question? Is he an actor?', answer: ['ask'] },
]);
more('kinball-gap', [
  { text: 'Each team ___ four players on the court.', answer: ['has'] },
  { text: 'You ___ wear trainers, not normal shoes.', answer: ['must', 'have to', 'need to'] },
  { text: 'If the ball touches the floor, the other teams ___ (get) a point.', answer: ['get'] },
]);
more('lawsuit-gap', [
  { text: 'The ___ told the company to pay two million dollars.', answer: ['judge', 'court', 'jury'], hint: 'the person in charge of the trial' },
  { text: 'Her lawyer ___ (argue) that the app was designed to be addictive.', answer: ['argued'] },
  { text: 'Many parents ___ (worry) about how much time their kids spend online.', answer: ['worry', 'are worried'] },
]);
more('fear-gap', [
  { text: 'Many people are afraid ___ spiders.', answer: ['of'] },
  { text: 'The film was so scary that I ___ sleep that night.', answer: ["couldn't", 'could not'] },
  { text: "Don't be ___ (fright). It's only the wind.", answer: ['frightened'] },
]);
more('crime-gap', [
  { text: 'The ___ was sentenced to five years in prison.', answer: ['thief', 'burglar', 'robber', 'criminal'], hint: 'the person who stole it' },
  { text: 'The police ___ (arrest) two men last night.', answer: ['arrested'] },
  { text: 'The jury found her ___ of fraud.', answer: ['guilty'], hint: 'not innocent' },
]);
more('usa-gap', [
  { text: 'My grandparents ___ (not / use) to have a TV until 1975.', answer: ["didn't use", 'did not use'] },
  { text: 'When the phone rang, I ___ (have) a shower.', answer: ['was having'] },
  { text: 'Did you ___ to walk to school when you were a kid?', answer: ['use'] },
]);
more('spelling-gap', [
  { text: 'Sorry, could you say that ___, please?', answer: ['again'] },
  { text: 'My email is petr ___ seznam dot cz.', answer: ['at'], hint: '@' },
  { text: 'Can you ___ it down for me, please?', answer: ['write'] },
]);
more('hesheit-gap', [
  { text: 'This is my cat. ___ is black.', answer: ['it'] },
  { text: 'Anna and Petr are married. ___ have two kids.', answer: ['they'] },
  { text: 'My brother is a cook. ___ makes great pizza.', answer: ['he'] },
]);
more('vacation-gap', [
  { text: 'We ___ (swim) in the sea every day.', answer: ['swam'] },
  { text: 'Did you ___ (take) a lot of photos?', answer: ['take'] },
  { text: 'The flight was ___ (cancel), so we stayed one more night.', answer: ['cancelled', 'canceled'] },
]);
more('just-a-minute-gap', [
  { text: 'That ___ me of a funny story.', answer: ['reminds'] },
  { text: 'Anyway, where ___ I? Oh yes, the holiday.', answer: ['was'] },
  { text: "The ___ thing is, I can't remember her name.", answer: ['funny', 'strange', 'weird'] },
]);
more('ppf-gap', [
  { text: 'Next summer we ___ (go) to Croatia.', answer: ['are going to go', 'are going', 'will go'] },
  { text: 'My brother ___ (work) in a bank now.', answer: ['works'] },
  { text: 'Two years ago I ___ (buy) a bike.', answer: ['bought'] },
]);
more('modal-past-gap', [
  { text: "You ___ have told me! I didn't know.", answer: ['should'] },
  { text: "They can't have ___ (go) out. The lights are on.", answer: ['gone'] },
  { text: 'We might have ___ (be) wrong about him.', answer: ['been'] },
]);
more('city-gap', [
  { text: 'The city is ___ (noisy) than the village.', answer: ['noisier'] },
  { text: 'This is the ___ (beautiful) village in Moravia.', answer: ['most beautiful'] },
  { text: 'Public transport is ___ (bad) in the countryside than in the city.', answer: ['worse'] },
]);
more('debate-gap', [
  { text: '___ the other hand, it is very expensive.', answer: ['on'] },
  { text: '___ addition, it is bad for the environment.', answer: ['in'] },
  { text: "I'm ___ favour of the new law.", answer: ['in'] },
]);
more('pta-gap', [
  { text: "It's an animal ___ gives us milk.", answer: ['that', 'which'] },
  { text: "It's the opposite ___ hot.", answer: ['of'] },
  { text: 'You use it ___ write on paper.', answer: ['to'] },
]);
more('passive-gap', [
  { text: 'Penicillin ___ (discover) by Alexander Fleming in 1928.', answer: ['was discovered'] },
  { text: 'The new hospital ___ (open) next year.', answer: ['will be opened', 'is going to be opened'] },
  { text: 'Spanish ___ (speak) in most of South America.', answer: ['is spoken'] },
]);
more('pastcont-gap', [
  { text: 'She ___ (sleep) when the phone rang.', answer: ['was sleeping'] },
  { text: 'I ___ (meet) my wife at a party in 2015.', answer: ['met'] },
  { text: 'What ___ you doing when I called?', answer: ['were'] },
]);
more('future-gap', [
  { text: 'Look at that man on the ladder! He ___ (fall)!', answer: ['is going to fall', "'s going to fall"] },
  { text: 'Maybe I ___ (buy) a new phone next year.', answer: ['will buy', "'ll buy"] },
  { text: "It's cold in here. I ___ (close) the window.", answer: ['will close', "'ll close"] },
]);
more('articles-gap', [
  { text: 'There is ___ elephant at the zoo.', answer: ['an'] },
  { text: '___ Earth goes around the Sun.', answer: ['the'] },
  { text: "I've got ___ idea! Let's have a picnic.", answer: ['an'] },
]);
more('much-many-gap', [
  { text: 'How ___ sisters has your mum got?', answer: ['many'] },
  { text: "Sorry, there aren't ___ tickets left for tonight.", answer: ['any', 'many'] },
  { text: "I'm thirsty. Can you buy ___ juice, please?", answer: ['some'] },
]);
more('freq-gap', [
  { text: 'I ___ go to bed late. (almost never)', answer: ['hardly ever', 'rarely', 'seldom'] },
  { text: 'He ___ plays football on Sundays. (90%)', answer: ['usually', 'normally'] },
  { text: 'Do you ___ go swimming in winter?', answer: ['ever', 'often'] },
]);
more('gerund-gap', [
  { text: 'Do you mind ___ (open) the window?', answer: ['opening'] },
  { text: 'We decided ___ (stay) at home.', answer: ['to stay'] },
  { text: "She's very good at ___ (draw).", answer: ['drawing'] },
]);
more('opinion-gap', [
  { text: 'I totally ___ with you.', answer: ['agree'] },
  { text: "That's not ___ I meant.", answer: ['what'] },
  { text: "You may be ___, but I still think it's a bad idea.", answer: ['right'] },
]);
more('pron-gap', [
  { text: 'Is this ___ bag? (you)', answer: ['your'] },
  { text: "I can't find ___ keys. (I)", answer: ['my'] },
  { text: 'This is Anna. I like ___ a lot. (Anna)', answer: ['her'] },
]);
more('wish-gap', [
  { text: 'I wish it ___ (stop) raining.', answer: ['would stop'] },
  { text: 'If only I ___ (bring) my umbrella!', answer: ['had brought'] },
  { text: "You'd ___ not tell anyone about this.", answer: ['better'] },
]);
more('pv-gap', [
  { text: "Can you look ___ my cat when I'm away?", answer: ['after'] },
  { text: "We're looking forward ___ seeing you in May.", answer: ['to'] },
  { text: 'Please turn ___ the TV. I want to sleep.', answer: ['off'] },
]);
more('comp-gap', [
  { text: 'The Nile is the ___ (long) river in Africa.', answer: ['longest'] },
  { text: 'Winter is ___ (cold) than autumn.', answer: ['colder'] },
  { text: 'This is the ___ (bad) day of my life!', answer: ['worst'] },
]);
more('questions-gap', [
  { text: '___ is your name?', answer: ['what'] },
  { text: "___ old is your daughter? — She's seven.", answer: ['how'] },
  { text: '___ is your favourite singer? — Adele.', answer: ['who'] },
]);
more('rs-gap', [
  { text: '"I can\'t come," he said. → He said he ___ come.', answer: ["couldn't", 'could not'] },
  { text: '"Where is the station?" she asked. → She asked where the station ___.', answer: ['was'] },
  { text: '"Please sit down," he said. → He asked me ___ sit down.', answer: ['to'] },
]);
more('linking-contrast-gap', [
  { text: '___ feeling tired, she went for a run.', answer: ['despite', 'in spite of'] },
  { text: 'It was sunny, ___ it was very cold.', answer: ['but', 'yet'] },
  { text: 'The phone is cheap. It works really well, ___. (at the end)', answer: ['though'] },
]);
more('linking-reason-gap', [
  { text: '___ the bad weather, the match was cancelled.', answer: ['because of', 'due to', 'owing to'] },
  { text: "She was ill, ___ she didn't go to work.", answer: ['so'] },
  { text: 'Petrol prices rose. ___, fewer people drove to work.', answer: ['as a result', 'consequently', 'therefore'] },
]);
more('linking-addition-gap', [
  { text: '___ being cheap, the flat is very quiet.', answer: ['besides', 'as well as', 'in addition to'] },
  { text: 'She speaks German and French. She ___ speaks a little Polish.', answer: ['also'] },
  { text: 'The plan is risky. On top ___ that, it is expensive.', answer: ['of'] },
]);
more('pic-family-gap', [
  { text: "My mother's mother is my ___.", answer: ['grandmother', 'grandma', 'granny'] },
  { text: "My father's brother is my ___.", answer: ['uncle'] },
  { text: "My mother's sister is my ___.", answer: ['aunt', 'auntie'] },
  { text: "My parents' son is my ___.", answer: ['brother'] },
]);
more('mixed-cond-gap', [
  { text: 'If I ___ (win) the lottery last year, I would be living in Spain now.', answer: ['had won', "'d won"] },
  { text: 'If she were more organised, she ___ (not / miss) the deadline yesterday.', answer: ["wouldn't have missed", 'would not have missed'] },
  { text: 'We would be on the beach now if it ___ (not / rain) this morning.', answer: ["hadn't rained", 'had not rained'] },
]);

/* ---------- quiz ---------- */
more('fox-error-quiz', [
  { q: 'Choose the correct sentence.', options: ['Where he lives?', 'Where does he live?', 'Where do he live?'], answer: 1 },
  { q: 'Choose the correct sentence.', options: ["He don't speak to anyone.", 'He not speaks to anyone.', "He doesn't speak to anyone."], answer: 2 },
  { q: 'Choose the correct sentence.', options: ['She watches TV every evening.', 'She watchs TV every evening.', 'She watch TV every evening.'], answer: 0 },
  { q: 'Choose the correct sentence.', options: ['What time you get up?', 'What time do you get up?', 'What time does you get up?'], answer: 1 },
]);
more('pastperfect-first', [
  { q: 'After the guests had gone, we cleaned the kitchen.', options: ['We cleaned first', 'The guests left first', 'At the same time'], answer: 1 },
  { q: 'She had studied French, so the trip to Paris was easy.', options: ['She studied French first', 'The trip came first', 'At the same time'], answer: 0 },
  { q: 'When the police arrived, the thieves had escaped.', options: ['The police arrived first', 'The thieves escaped first', 'At the same time'], answer: 1 },
  { q: 'The film had already started when we sat down.', options: ['We sat down first', 'The film started first', 'At the same time'], answer: 1 },
]);
more('culture-quiz', [
  { q: 'Did you ___ to go to church when you were young?', options: ['use', 'used', 'using'], answer: 0, explain: 'Question: did + use to (no -d).' },
  { q: 'After a year in Ireland, he ___ used to the rain.', options: ['get', 'got', 'was get'], answer: 1, explain: 'get used to = slowly start to find it normal.' },
  { q: 'The fireworks at the festival were really ___.', options: ['excited', 'excite', 'exciting'], answer: 2 },
]);
more('dispatch-quiz', [
  { q: "I'm afraid the delivery is ___ two days.", options: ['delayed by', 'delayed of', 'delay by'], answer: 0 },
  { q: 'Please ___ that you have received the goods.', options: ['confirming', 'confirm', 'confirmed'], answer: 1 },
  { q: 'Could you send me the tracking ___?', options: ['digit', 'count', 'number'], answer: 2 },
]);
more('games-quiz', [
  { q: 'Charades: you can\'t ___. You can only use your hands and body.', options: ['speak', 'speaking', 'spoke'], answer: 0 },
  { q: '"It\'s my ___! Give me the dice."', options: ['time', 'turn', 'move on'], answer: 1 },
  { q: 'Twenty Questions: "___ it bigger than a car?"', options: ['Does', 'Has', 'Is'], answer: 2 },
]);
more('usa-quiz', [
  { q: 'When I was a kid, we ___ in a tiny flat.', options: ['were used to living', 'used to live', 'use to live'], answer: 1 },
  { q: 'I ___ dinner when you called, so I didn\'t answer.', options: ['was cooking', 'cooked', 'used to cook'], answer: 0 },
  { q: 'There ___ be a cinema here, but now it\'s a supermarket.', options: ['would', 'was used to', 'used to'], answer: 2, explain: 'would is not used for states (be, have, live).' },
]);
more('vacation-quiz', [
  { q: 'Our flight leaves ___ 7 a.m.', options: ['on', 'at', 'in'], answer: 1 },
  { q: "Don't forget your ___! You need it at the airport.", options: ['passport', 'ticket office', 'luggage room'], answer: 0 },
  { q: 'We had a great ___ in Greece.', options: ['travel', 'holiday', 'journeys'], answer: 1 },
]);
more('just-a-minute-quiz', [
  { q: 'You want to finish your talk. You say:', options: ['First of all,', 'So, to sum up,', 'For instance,'], answer: 1 },
  { q: 'You start your talk. You say:', options: ['Finally,', "That's all.", 'Well, let me start with…'], answer: 2 },
  { q: 'You want to add another point. You say:', options: ['Another thing is…', 'Anyway, goodbye.', 'Never mind.'], answer: 0 },
  { q: "You didn't hear the question. You say:", options: ['What?!', 'Sorry, could you repeat that?', 'Again.'], answer: 1 },
]);
more('worth-it-quiz', [
  { q: 'Is it worth ___ the museum?', options: ['visit', 'to visit', 'visiting'], answer: 2 },
  { q: "In my ___, it's too expensive.", options: ['opinion', 'think', 'meaning'], answer: 0 },
  { q: "I'm not ___ sure it's a good idea.", options: ['so', 'such', 'too'], answer: 0 },
]);
more('fuel-quiz', [
  { q: 'Trolleybuses ___ electricity.', options: ['run with', 'run on', 'run in'], answer: 1 },
  { q: 'Plants need sunlight ___ grow.', options: ['for', 'so', 'to'], answer: 2 },
  { q: 'This watch is ___ by solar power.', options: ['powered', 'fuelled on', 'running'], answer: 0 },
]);
more('city-quiz', [
  { q: 'Tokyo is the ___ city in the world.', options: ['bigger', 'biggest', 'most big'], answer: 1 },
  { q: 'Rent in the city is ___ expensive than in a village.', options: ['much', 'most', 'more'], answer: 2 },
  { q: 'There is ___ pollution in the countryside.', options: ['less', 'fewer', 'least'], answer: 0 },
]);
more('debate-quiz', [
  { q: '___ conclusion, I believe the law should change.', options: ['On', 'In', 'At'], answer: 1 },
  { q: "Let's look at it ___ a different angle.", options: ['from', 'in', 'on'], answer: 0 },
  { q: "That's a ___ point, but I'm still not convinced.", options: ['fairly', 'fairness', 'fair'], answer: 2 },
]);
more('pta-quiz', [
  { q: "It's a place where you see a doctor.", options: ['school', 'hospital', 'bank'], answer: 1 },
  { q: "It's something you wear on your head.", options: ['glove', 'sock', 'hat'], answer: 2 },
  { q: 'It\'s an animal that says "moo".', options: ['cow', 'sheep', 'horse'], answer: 0 },
]);
more('rs-quiz', [
  { q: '"I\'ll call you tomorrow," she said.', options: ['She said me she would call me the next day.', 'She said she would call me the next day.', 'She said she would call me yesterday.'], answer: 1 },
  { q: '"Are you ready?" he asked.', options: ['He asked was I ready.', 'He asked if was I ready.', 'He asked if I was ready.'], answer: 2 },
  { q: '"We have finished," they said.', options: ['They said they had finished.', 'They said they finished have.', 'They said we had finished.'], answer: 0 },
]);
more('pastcont-quiz', [
  { q: 'When I ___ home, my brother was cooking.', options: ['was getting', 'got', 'get'], answer: 1 },
  { q: 'It ___ all day yesterday.', options: ['was rain', 'raining', 'was raining'], answer: 2 },
  { q: 'I ___ my leg when I was skiing.', options: ['broke', 'was breaking', 'break'], answer: 0 },
]);
more('future-quiz', [
  { q: "I'm hungry. — I ___ make you a sandwich.", options: ['am going', "'ll", 'going to'], answer: 1, explain: 'A decision at the moment → will.' },
  { q: 'She has bought paint. She ___ paint her room.', options: ['will', 'paints', 'is going to'], answer: 2, explain: 'A plan → going to.' },
  { q: 'I promise I ___ be late again.', options: ["won't", 'am not going', "don't"], answer: 0 },
]);
more('freq-quiz', [
  { q: '0% of the time:', options: ['usually', 'never', 'often'], answer: 1 },
  { q: 'Which sentence is correct?', options: ['They walk usually to school.', 'Usually walk they to school.', 'They usually walk to school.'], answer: 2 },
  { q: 'How often do you eat pizza? — ___ a month.', options: ['Once', 'One', 'First'], answer: 0 },
]);
more('opinion-quiz', [
  { q: "You don't agree at all, but you are polite. You say:", options: ['Nonsense!', "I'm afraid I disagree.", 'Whatever.'], answer: 1 },
  { q: "You want to ask for someone's opinion. You say:", options: ['What are you thinking?', 'How do you think?', 'What do you think?'], answer: 2 },
  { q: 'You agree completely. You say:', options: ['Exactly!', 'Not really.', 'I doubt it.'], answer: 0 },
]);
more('wish-quiz', [
  { q: 'I wish my neighbours ___ turn their music down at night!', options: ['will', 'would', 'had'], answer: 1 },
  { q: 'If only I ___ taller!', options: ['am', 'would be', 'were'], answer: 2 },
  { q: "We'd better not ___ late.", options: ['be', 'to be', 'being'], answer: 0 },
]);
more('articles-quiz2', [
  { q: 'My brother is ___ honest man.', options: ['a', 'an', 'the'], answer: 1, explain: 'honest starts with a vowel sound (the h is silent).' },
  { q: 'I play ___ tennis on Saturdays.', options: ['the', 'a', 'no article'], answer: 2 },
  { q: 'She lives in ___ USA.', options: ['the', 'a', 'no article'], answer: 0 },
]);
more('comp-quiz', [
  { q: 'A mouse is ___ than a rat.', options: ['more small', 'smaller', 'smallest'], answer: 1 },
  { q: "It's the ___ day of the year.", options: ['hotter', 'most hot', 'hottest'], answer: 2 },
  { q: 'This exercise is ___ difficult than the last one.', options: ['less', 'least', 'littler'], answer: 0 },
]);
more('linking-addition-quiz', [
  { q: 'As well as ___ fast, the train is very comfortable.', options: ['be', 'being', 'is'], answer: 1 },
  { q: 'In addition ___ the price, we talked about delivery.', options: ['of', 'with', 'to'], answer: 2 },
  { q: "What's ___, it's free!", options: ['more', 'most', 'much'], answer: 0 },
]);
more('pic-city-quiz', [
  { img: 'tw/1f69c.svg', q: 'Which sentence fits the picture?', options: ['A bus is full of people.', 'A farmer is driving a tractor.', 'It is a fast train.'], answer: 1 },
  { img: 'tw/1f404.svg', q: 'Which sentence fits the picture?', options: ['There is a cat on the roof.', 'There is a dog in the car.', 'There is a cow in the field.'], answer: 2 },
  { img: 'tw/1f68b.svg', q: 'Which sentence fits the picture?', options: ['It is a tram in the city.', 'It is a boat on a river.', 'It is a plane in the sky.'], answer: 0 },
]);
more('pic-weather-quiz', [
  { img: 'tw/1f32b.svg', q: "What's the weather like?", options: ["It's sunny.", "It's foggy.", "It's hot."], answer: 1 },
  { img: 'tw/1f975.svg', q: "What's the weather like?", options: ["It's cold.", "It's snowing.", "It's very hot."], answer: 2 },
  { img: 'tw/26c8.svg', q: "What's the weather like?", options: ["There's a storm.", "It's sunny.", "It's foggy."], answer: 0 },
]);
more('prom-wear-quiz', [
  { q: 'She ___ her new shoes and left the house.', options: ['wore on', 'put on', 'got dressed'], answer: 1 },
  { q: 'He always ___ glasses for reading.', options: ['puts', 'gets dressed', 'wears'], answer: 2 },
  { q: "Wake up and ___! We're leaving in ten minutes.", options: ['get dressed', 'wear', 'put on'], answer: 0 },
]);
more('indirect-q-quiz', [
  { q: 'Where does she work?', options: ['Do you know where does she work?', 'Do you know where she works?'], answer: 1 },
  { q: 'When will they arrive?', options: ['Could you tell me when they will arrive?', 'Could you tell me when will they arrive?'], answer: 0 },
  { q: 'Did he pass the exam?', options: ['I wonder did he pass the exam.', 'I wonder if he passed the exam.'], answer: 1 },
]);
more('mixed-cond-quiz', [
  { q: "I don't speak Spanish, so I didn't get the job.", options: ['If I had spoken Spanish, I would get the job.', 'If I spoke Spanish, I would have got the job.', 'If I speak Spanish, I would have got the job.'], answer: 1 },
  { q: "We didn't book, so we have nowhere to sleep tonight.", options: ['If we booked, we would have had somewhere to sleep.', 'If we had booked, we will have somewhere to sleep.', 'If we had booked, we would have somewhere to sleep tonight.'], answer: 2 },
  { q: "He is very shy, so he didn't speak at the meeting.", options: ["If he weren't so shy, he would have spoken at the meeting.", "If he hadn't been shy, he would speak at the meeting yesterday.", "If he isn't shy, he would have spoken."], answer: 0 },
]);

/* ---------- flip, speak, dialogue ---------- */
more('pic-food-flip', [
  ['img:tw/1f955.svg', 'carrots', 'mrkev'],
  ['img:tw/1f34b.svg', 'a lemon', 'citron'],
  ['img:tw/1f952.svg', 'a cucumber', 'okurka'],
  ['img:tw/1f9c5.svg', 'an onion', 'cibule'],
]);
more('speak-c1-hypotheticals', [
  ['If you could have dinner with anyone from history, who would it be?', "I'd love to have dinner with Marie Curie. Had I been in her lab, I'd have asked how she kept going despite the danger.", "I'd love to… · Had I been… · despite"],
  ['Supposing you woke up fluent in any language, which would you choose?', "Supposing I could choose, I'd pick Japanese, as it would take me decades to learn it the normal way.", 'Supposing… · as it would take me…'],
  ['Would you rather live without music or without films?', "I'd rather live without films. Music is part of my day, whereas I could easily replace films with books.", "I'd rather… · whereas"],
]);
more('cooking-speak', [
  ['What did you eat yesterday?', 'Yesterday I had soup for lunch and pasta for dinner.', 'I had… for lunch / dinner'],
  ['Do you ever cook for friends? What do you make?', "Yes, sometimes. I usually make a big pot of chilli because it's easy.", 'sometimes · I usually make… · because'],
  ['What can you cook really well?', 'I can make very good pancakes. My kids love them.', 'I can make… · very well'],
]);
more('steps-there-3', [
  ['A', '{Is there} (be) a statue of Kafka too?'],
  ['B', 'Yes, {there is}. It’s a giant metal head, and it turns round and round!'],
  ['A', 'Wow. {There aren’t|There are not} (be, −) any statues like that in my town.'],
]);
more('steps-compare-3', [
  ['A', 'And is Everest {more dangerous} (dangerous) than Mauna Kea?'],
  ['B', 'Oh yes. Mauna Kea has a road to the top, so it’s much {easier} (easy) to get there.'],
  ['A', 'Then I’ll go there. It’s {the best} (good) mountain for a lazy climber like me!'],
]);
})();
