/* Reported speech, verb patterns, nouns, articles, pronouns, quantity, adjectives. Format: ../_visuals.js */
module.exports = ({ pair, rows, flow, down, talk, time, scale, blocks, sqn }) => ({
  'Reported speech': [
    ['Chart: direct', () => talk([['L', 'I *am* tired. I*’ll* go home.'], ['R', 'He said he *was* tired.'], ['R', 'He said he*’d* go home.']]), 'vlevo mluví on, vpravo říkám dál, co řekl: am se mění na was, will na would.'],
    ['>Chart: direct', () => flow([['*work*', '*worked*'], ['*have* seen', '*had* seen'], ['*will* come', '*would* come'], ['*can* swim', '*could* swim', 'one step back in time']]), 'sloveso jde o krok zpátky v čase.'],
    ['>Chart: direct', () => blocks([['He asked: Where is Eva?', ['He asked', 'where', '!Eva', '!was.']], ['He asked: Do you smoke?', ['He asked', '!if', '!I', '!smoked.']]]), 'nepřímá otázka má normální pořadí slov. Bez tázacího slova přidáš if.'],
  ],
  'Say, tell, speak, talk': [
    ['Chart: say', () => rows([['talk', 'She *said* hello.', 'the words'], ['person', 'She *told* me the news.', 'a person + information'], ['people', 'They *talked* all night.', 'a conversation'], ['book', 'He *speaks* Spanish.', 'a language']]), 'say = slova, tell = komu a co, talk = rozhovor, speak = jazyk.'],
    ['Say or tell', () => blocks([['A person right after the verb', ['She', '!told', '!me', 'she was ill.']], ['No person', ['She', '!said', 'she was ill.']]]), 'hned po tell je osoba, po say není.'],
    ['Fixed', () => pair(['clock', '*tell* the time', 'read the clock'], ['person', '*say* sorry', 'say the word']), 'tell the time = poznat, kolik je hodin. Say sorry = omluvit se.'],
  ],
  'Subjunctive and reporting verbs': [
    ['The subjunctive', () => blocks([['A fact', ['He', '!sees', 'a doctor.']], ['What should happen', ['I suggest that he', '!see', 'a doctor.']]]), 've faktu je sees. Po I suggest that zůstává základní tvar see.'],
    ['Four ways', () => rows([['work', 'I suggest that he *rest*.', 'formal, American English'], ['person', 'I suggest that he *should rest*.', 'British English'], ['talk', 'I think he *should rest*.', 'everyday']]), 'od formálního po běžné: navrhuju, aby si odpočinul.'],
    ['Chart: patterns', () => blocks([['', ['She', '!agreed', '!to help.']], ['', ['She', '!invited', 'me', '!to stay.']], ['', ['She', '!admitted', '!losing', 'it.']]]), 'po každém slovese je jiný vzorec: to, osoba + to, nebo ing.'],
  ],
  'Verbs with -ing or to': [
    ['Chart: which', () => blocks([['enjoy, finish, mind, avoid', ['I', '!enjoy', '!swimming.']], ['want, hope, decide, need', ['I', '!want', '!to swim.']]]), 'po enjoy je ing, po want je to. Záleží na prvním slovese.'],
    ['Both forms, two', () => time([['I *remember locking* it.', 'dot 90', 'I did it before'], ['*Remember to lock* it!', 'open 240', 'do it later']]), 'remember locking = pamatuju si, že jsem zamkl. Remember to lock = nezapomeň zamknout.'],
    ['>Both forms, two', () => pair(['no', 'He *stopped* *eating*.', 'no more eating'], ['cup', 'He *stopped* *to eat*.', 'a break for food']), 'stopped eating = přestal jíst. Stopped to eat = zastavil se, aby se najedl.'],
  ],
  'Would rather and prefer': [
    ['Chart: three', () => blocks([['', ['I’d', '!rather', '!walk.']], ['', ['I’d', '!prefer', '!to walk.']], ['', ['I', '!prefer', '!walking.']]]), 'po would rather je sloveso bez to, po would prefer je to.'],
    ['Than or to', () => pair(['cat', 'I’d *rather* have a cat|*than* a dog.', 'rather … than'], ['dog', 'I *prefer* dogs|*to* cats.', 'prefer … to']), 'rather patří k than, prefer patří k to.'],
    ['I’d rather you', () => talk([['L', 'Can I tell your sister?'], ['R', 'I’d rather you *didn’t*.'], ['L', 'OK. I won’t.']]), 'I’d rather you didn’t = radši to nedělej. Tvar je minulý, ale mluvíme o teď.'],
  ],
  'Worth doing, afraid to do': [
    ['Chart: phrases', () => scale([['It’s worth', 90, 'going there'], ['It’s no use', 10, 'going there']]), 'worth going = stojí za to tam jít. No use going = nemá cenu tam chodit.'],
    ['Afraid to', () => pair(['dog', 'I’m *afraid to* go in.', 'I don’t want to do it.'], ['glass', 'I’m *afraid of*|break*ing* it.', 'It could happen.']), 'afraid to = bojím se to udělat, nechce se mi. Afraid of = bojím se, že se to stane.'],
    ['I saw him', () => time([['I saw her *cross* the road.', 'bar 90 250', 'all of it'], ['I saw her *crossing* it.', 'bar 140 200', 'a part of it']], { mark: 'I looked' }), 'cross = viděl jsem celé, jak přešla. Crossing = viděl jsem ji uprostřed přecházení.'],
  ],
  'To, for, so that': [
    ['Chart: what', () => blocks([['I went out …', ['!to', 'buy bread.', '(verb)']], ['I went out …', ['!for', 'bread.', '(noun)']], ['I went out …', ['!so that', 'he could sleep.']]]), 'to + sloveso, for + podstatné jméno, so that + celá věta s osobou.'],
    ['Not to', () => pair(['shoe', 'Shoes off, *so as not*|*to* wake him.', 'I don’t want to.'], ['bed', 'He is asleep.', 'Quiet, please.']), 'so as not to = abych ne… (zuju se, abych ho nevzbudil).'],
    ['For + ', () => pair(['key', 'It’s *for* open*ing* it.', 'what the thing does'], ['person', 'I came *to* open it.', 'why I did it']), 'for + ing = k čemu věc je. To = proč člověk něco dělá.'],
  ],
  'Participle clauses': [
    ['Chart: the four', () => down([['*Because I felt ill*, I went home.', 'Same person: take I away.'], ['*Feeling ill*, I went home.', '']]), 'v obou částech jsem to já, takže „because I felt“ zkrátíme na feeling.'],
    ['What it can', () => time([['*Having eaten*,', 'dot 80', 'first'], ['we went for a walk.', 'dot 170', 'after it']], { mark: 'three o’clock' }), 'having + třetí tvar = tohle bylo dřív: když jsme se najedli, šli jsme na procházku.'],
    ['Shorter', () => pair(['person', 'the man *waiting*', 'He waits: active.'], ['letter', 'the letter *sent*|yesterday', 'It was sent: passive.']), 'waiting = který čeká. Sent = který byl poslaný.'],
  ],
  'Singular and plural': [
    ['Chart: how', () => flow([['apple', 'apple*s*'], ['bo*x*', 'box*es*', 'after s, sh, ch, x: es'], ['ba*by*', 'bab*ies*', 'b + y: ies']]), 'většina slov s, po x a podobných es, souhláska + y se mění na ies.'],
    ['Words that', () => flow([['one *man*', 'two *men*'], ['one *child*', 'two *children*'], ['one *foot*', 'two *feet*'], ['one *sheep*', 'two *sheep*', 'no change at all']]), 'tahle slova se mění celá a sheep vůbec.'],
    ['It ends in', () => pair(['tv', 'The news *is* good.', 'ends in s, but one'], ['people', 'People *are* happy.', 'no s, but more']), 'news má s, ale je to jednotné číslo. People s nemá, ale je to množné číslo.'],
  ],
  Articles: [
    ['Chart: a / an', () => down([['I have *a* dog and *a* cat.', 'First time: new for you.'], ['*The* dog is old.', 'Now you know which one.'], ['*Dogs* are clever.', 'All dogs: no article.']]), 'poprvé a, podruhé the, obecně o všech bez členu.'],
    ['>Chart: a / an', () => pair(['apples', 'Take *an* apple.', 'any one of them'], ['apple', 'Take *the* apple.', 'There is only one.']), 'an apple = kterékoli jablko. The apple = to jedno, které tu je.'],
    ['>Chart: a / an', () => pair(['umbrella', '*an* umbrella', 'it starts with a vowel|sound'], ['house', '*a* university', 'it starts with the|sound of you']), 'rozhoduje zvuk, ne písmeno: an umbrella, ale a university.'],
  ],
  'The with names': [
    ['Chart: on', () => pair(['mountain', '*the* Alps', 'a group of mountains'], ['mountain', 'Mont Blanc', 'one mountain: no the']), 'celé pohoří má the, jedna hora ne.'],
    ['>Chart: on', () => rows([['city', 'Prague, Poland, Europe', 'cities, most countries: no the'], ['sea', '*the* Elbe, *the* Baltic Sea', 'rivers and seas: the']]), 'města, většina zemí a světadíly jsou bez the, řeky a moře s the.'],
    ['People', () => pair(['person', 'Mr Novák', 'one person: no the'], ['people', '*the* Nováks', 'the whole family']), 'pan Novák bez the, celá rodina Novákových s the.'],
  ],
  'Two nouns together': [
    ['Chart: three', () => rows([['person', 'Eva*’s* phone', 'a person: whose is it?'], ['house', 'the roof *of* the house', 'a part of a thing'], ['chair', 'a *garden chair*', 'what kind of chair?']]), 'osoba má ’s, část věci má of, druh věci jsou dvě slova za sebou.'],
    ['Where does', () => pair(['person', 'my friend*’s* car', 'one friend'], ['people', 'my friends*’* car', 'two or more friends']), 'apostrof před s = jeden kamarád. Apostrof za s = víc kamarádů.'],
    ['A wine', () => pair(['glass', 'a *water glass*', 'maybe empty'], ['glass', 'a *glass of water*', 'water in it']), 'water glass = sklenice na vodu. Glass of water = sklenice vody.'],
  ],
  Nominalisation: [
    ['Chart: from', () => flow([['deci*de*', 'deci*sion*'], ['improve', 'improve*ment*'], ['arrive', 'arriv*al*'], ['wea*k*', 'weak*ness*']]), 'sloveso nebo přídavné jméno dostane koncovku a je z něj podstatné jméno.'],
    ['What changes', () => blocks([['Everyday', ['Prices', '!rose', '!quickly.']], ['Formal', ['the', '!quick', '!rise', 'in prices']]]), 'sloveso rose se mění na podstatné jméno rise a příslovce quickly na přídavné jméno quick.'],
    ['Don’t overdo', () => scale([['one or two', 15, 'good formal style'], ['in every line', 100, 'nobody can read it']]), 'jedno nebo dvě taková slova ve větě stačí.'],
  ],
  'Pronouns and possessives': [
    ['I or me', () => blocks([['Before the verb', ['!She', 'called.']], ['After the verb', ['I', 'called', '!her.']], ['After a preposition', ['Come', 'with', '!her.']]]), 'před slovesem she, po slovese a po předložce her.'],
    ['My or mine', () => pair(['umbrella', 'It’s *my* umbrella.', 'a noun after it'], ['umbrella', 'It’s *mine*.', 'nothing after it']), 'po my je podstatné jméno, mine stojí samo.'],
    ['This, that', () => pair(['cup', '*this* cup', 'here, near me'], ['mountain', '*that* mountain', 'there, far away']), 'this = tady blízko, that = tam daleko.'],
  ],
  'There is, there are': [
    ['Chart: there', () => pair(['apple', '*There is* an apple.', 'one'], ['apples', '*There are* apples.', 'more than one']), 'jedno jablko: there is. Víc jablek: there are.'],
    ['>Chart: there', () => sqn(['!There’s', 'a bank', 'here.'], ['!Is there', 'a bank', 'here?'], ['!There isn’t', 'a bank', 'here.']), 'v otázce se is a there prohodí, v záporu přidáš n’t.'],
    ['There is or', () => talk([['L', '*There’s* a new café here.'], ['R', 'Really? Is *it* good?'], ['L', 'Yes, *it’s* great.']]), 'poprvé there’s (existuje), potom už it (ta kavárna).'],
  ],
  'Much, many, some, any': [
    ['Chart: can', () => pair(['apples', '*How many* apples?', 'one, two, three …'], ['bottle', '*How much* water?', 'You can’t count it.']), 'many u věcí, které spočítáš, much u toho, co nespočítáš.'],
    ['Some or any', () => rows([['tick', 'I have *some* milk.', 'plus'], ['cross', 'I don’t have *any* milk.', 'minus'], ['ask', 'Do you have *any* milk?', 'question'], ['cup', 'Would you like *some* milk?', 'an offer']]), 'some v kladné větě a v nabídce, any v záporu a v otázce.'],
    ['A few or', () => pair(['happy', 'I have *a few* friends.', 'some: that’s good'], ['sad', 'I have *few* friends.', 'not many: that’s bad']), 'a few = několik, stačí mi to. Few = málo, chtěl bych víc.'],
  ],
  'All, every, whole, each, none': [
    ['Chart: which', () => blocks([['One noun, one verb', ['!Every', '!room', 'has', 'a shower.']], ['More nouns', ['!All', '!rooms', 'have', 'a shower.']]]), 'po every je jednotné číslo, po all množné.'],
    ['All or whole', () => pair(['cake', 'the *whole* cake', 'one thing, complete'], ['bottle', '*all* the water', 'you can’t count it']), 'whole = jedna celá věc. All = všechno z toho, co nespočítáš.'],
    ['Every day', () => time([['It rained *all day*.', 'bar 60 280', 'one long day'], ['It rains *every day*.', 'many 40 90 140 200 250 300', 'again and again']], { mark: 'day' }), 'all day = celý den. Every day = každý den.'],
  ],
  'Both, either, neither': [
    ['One negative', () => blocks([['Right', ['!Neither', 'of them', 'came.']], ['Right', ['I', '!don’t', 'like', '!either', 'of them.']]]), 'v anglické větě je jen jeden zápor: neither, nebo not … either.'],
  ],
  'Bored or boring': [
    ['Chart: who', () => pair(['tv', 'The film is bor*ing*.', 'the cause'], ['bored', 'I’m bor*ed*.', 'the feeling']), 'boring = nudný (příčina). Bored = znuděný (pocit).'],
    ['Can a person', () => talk([['L', 'Is he *boring*?'], ['R', 'Yes! He talks', 'only about his car.'], ['L', 'So now you’re *bored*.']]), 'boring člověk nudí ostatní, bored člověk se nudí.'],
    ['>Chart: who', () => rows([['fire', 'The fire is frighten*ing*.', 'It does something to me.'], ['cat', 'The cat is frighten*ed*.', 'It feels something.'], ['gift', 'We’re excit*ed* about the trip.', 'We feel it.']]), 'ing = co to způsobuje, ed = kdo to cítí.'],
  ],
  'Adjective order': [
    ['Chart: opinion', () => blocks([['Opinion, size, age, colour, thing', ['a', '!lovely', '!big', '!old', '!green', 'car']]]), 'nejdřív názor, potom velikost, stáří, barva a nakonec věc.'],
    ['With and', () => pair(['car', 'a *big red* car', 'before a noun: no and'], ['car', 'It’s big *and* red.', 'after is: and']), 'před podstatným jménem bez and, po is s and.'],
    ['You look', () => blocks([['Right', ['You', '!look', '!happy.']], ['Wrong', ['You', 'look', '!happily.']]]), 'po look, feel, sound je přídavné jméno, ne příslovce.'],
  ],
  'Adjectives and adverbs': [
    ['Chart: quick', () => pair(['car', 'a *slow* car', 'What is it like?'], ['car', 'He drives *slowly*.', 'How does he drive?']), 'slow = jaké, slowly = jak.'],
    ['How to make', () => flow([['slow', 'slow*ly*'], ['eas*y*', 'eas*ily*'], ['*good*', '*well*'], ['*fast*', '*fast*', 'no change']]), 'většinou ly, y se mění na ily, good má well a fast se nemění.'],
    ['Hard or', () => pair(['run', 'He works *hard*.', 'very much'], ['bed', 'He *hardly* works.', 'almost never']), 'hard = tvrdě, hodně. Hardly = skoro vůbec.'],
  ],
  'Comparatives and superlatives': [
    ['Chart: how', () => scale([['big', 35, 'my dog'], ['bigger', 65, 'your dog'], ['the biggest', 100, 'her dog']]), 'big, bigger, the biggest: velký, větší, největší.'],
    ['>Chart: how', () => flow([['cheap', 'cheap*er*'], ['b*ig*', 'bi*gger*', 'one vowel + one consonant'], ['eas*y*', 'eas*ier*'], ['careful', '*more* careful', 'two or more syllables: more']]), 'krátká slova er, u big se zdvojí g, y se mění na i, ostatní slova se dvěma a více slabikami mají more.'],
    ['>Chart: how', () => pair(['mountain', 'It’s *higher than*|this one.', 'two things: than'], ['star', 'It’s *the highest in*|the world.', 'all of them: the']), 'dvě věci: than. Jedna ze všech: the a koncovka est.'],
  ],
  'So, such, too, enough': [
    ['So or such', () => blocks([['No noun', ['The day', 'was', '!so', 'cold.']], ['With a noun', ['It', 'was', '!such', 'a cold', '!day.']]]), 'so jen s přídavným jménem, such, když je za ním i podstatné jméno.'],
    ['Very, so', () => pair(['cup', 'It’s *very* hot.', 'I can drink it.'], ['fire', 'It’s *too* hot.', 'I can’t drink it.']), 'very = velmi, ale jde to. Too = moc, je to problém.'],
    ['Too and', () => blocks([['Before the adjective', ['It’s', '!too', 'cold', 'to swim.']], ['After the adjective', ['It’s', 'warm', '!enough', 'to swim.']]]), 'too je před přídavným jménem, enough za ním.'],
  ],
  'Quite, pretty, rather, fairly': [
    ['Chart: how', () => scale([['fairly good', 25, 'could be better'], ['quite good', 65, 'more than that'], ['very good', 90, 'a lot']]), 'fairly = docela, quite = dost, very = velmi.'],
    ['Where does', () => blocks([['', ['It’s', '!quite', '!a', 'big', 'dog.']], ['', ['It’s', '!a', '!pretty', 'big', 'dog.']]]), 'quite stojí před a, pretty za ním.'],
    ['Careful', () => pair(['ask', 'It’s *quite* cold.', 'cold, but not very'], ['tick', 'You’re *quite* right.', '100 % right']), 'quite cold = dost zima. Quite right = úplná pravda.'],
  ],
});
