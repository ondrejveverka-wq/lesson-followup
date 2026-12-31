/* Vocabulary articles. Format: ../_visuals.js */
module.exports = ({ pair, rows, flow, down, talk, time, scale, blocks, sqn }) => ({
  'Make or do': [
    ['Chart: make', () => pair(['work', '*do* my homework', 'I’m busy with it.'], ['cake', '*make* a cake', 'Now there is a cake.']), 'do = činnost, make = vznikne něco nového.'],
    ['Czech “d', () => rows([['cup', '*have* a break', 'udělat si přestávku'], ['tick', '*pass* an exam', 'udělat zkoušku'], ['bill', '*work* in a bank', 'dělat v bance']]), 'české dělat a udělat tu není ani make, ani do.'],
    ['Make somebody', () => blocks([['', ['It', '!makes', '!me', '!laugh.']], ['', ['It', '!makes', '!me', '!happy.']]]), 'make + koho + sloveso bez to nebo přídavné jméno: rozesměje mě, dělá mi radost.'],
  ],
  'False friends': [
    ['Chart: ten', () => flow([['aktuální', '*current*', 'actual = skutečný'], ['eventuálně', '*possibly*', 'eventually = nakonec'], ['sympatický', '*nice*', 'sympathetic = soucitný']]), 'vlevo české slovo, vpravo správný překlad, pod ním falešný přítel.'],
    ['At work', () => pair(['no', 'provision', 'zajištění'], ['coins', '*commission*', 'provize']), 'provize je commission, provision znamená něco jiného.'],
    ['See the', () => time([['We waited two hours.', 'bar 40 160', ''], ['*Eventually* it came.', 'dot 170', 'in the end']], { mark: 'the bus' }), 'eventually = nakonec, po dlouhém čekání.'],
  ],
  'Word formation': [
    ['Chart: endings', () => blocks([['One word, a whole family', ['help', 'help!er'.replace('!', ''), '!helpful', '!helpless', '!unhelpful']]]), 'z jednoho slova help vznikne celá rodina: pomocník, užitečný, bezmocný, neochotný.'],
    ['Endings that make an', () => pair(['happy', 'use*ful*', 'with: it helps'], ['bin', 'use*less*', 'without: no help']), 'koncovka ful = s něčím, less = bez něčeho.'],
    ['Prefixes', () => flow([['happy', '*un*happy'], ['possible', '*im*possible', 'before p and m: im'], ['legal', '*il*legal', 'before l: il'], ['regular', '*ir*regular', 'before r: ir']]), 'předpona změní slovo na opak. Často je podle prvního písmene.'],
  ],
  Collocations: [
    ['Strong', () => rows([['cup', '*strong* coffee', 'silná káva'], ['rain', '*heavy* rain', 'silný déšť'], ['mountain', '*high* mountains', 'vysoké hory']]), 'česky dvakrát silný, anglicky jednou strong a jednou heavy.'],
    ['Make, do', () => rows([['ask', '*make* a decision', 'rozhodnout se'], ['shop', '*do* the shopping', 'nakoupit'], ['chair', '*take* a seat', 'posadit se'], ['cup', '*have* a break', 'dát si pauzu']]), 'každé podstatné jméno má svoje sloveso.'],
    ['How to learn', () => pair(['cross', 'decision', 'one word: not enough'], ['tick', '*make* a decision', 'two words together']), 'uč se dvojice, ne jedno slovo.'],
  ],
  Idioms: [
    ['Same idea', () => pair(['slice', 'It’s *a piece of cake*.', 'very easy'], ['coins', 'It cost *an arm|and a leg*.'.replace('|', '*|*'), 'very expensive']), 'a piece of cake = hračka, an arm and a leg = majlant.'],
    ['Idioms Czech', () => pair(['talk', '*break the ice*', 'make people relaxed'], ['mountain', '*the tip of the iceberg*', 'only a small part']), 'prolomit ledy a špička ledovce fungují stejně jako v češtině.'],
    ['At work', () => time([['We work.', 'bar 40 230', ''], ['Let’s *call it a day*.', 'dot 240', 'stop for today']], { mark: 'home', at: 240 }), 'let’s call it a day = pro dnešek končíme.'],
  ],
  'The UK and British English': [
    ['Four countries', () => blocks([['Great Britain', ['!England', '!Scotland', '!Wales']], ['The United Kingdom', ['!England', '!Scotland', '!Wales', '!Northern Ireland']]]), 'Velká Británie jsou tři země, Spojené království čtyři.'],
    ['British word', () => flow([['*lift*', '*elevator*', 'výtah'], ['*flat*', '*apartment*', 'byt'], ['*biscuit*', '*cookie*', 'sušenka']]), 'vlevo britsky, vpravo americky.'],
    ['What they say', () => talk([['L', 'How was the food?'], ['R', '*Not bad!*'], ['L', 'So it was good?'], ['R', 'Yes, very good.']]), 'Not bad často znamená, že to bylo dobré.'],
  ],
  'Telling the time': [
    ['English looks', () => rows([['clock5:30', 'half *past five*', '5:30, půl *šesté*'.replace(/\*/g, '')], ['clock5:15', 'quarter *past five*', '5:15, čtvrt na šest'], ['clock5:45', 'quarter *to six*', '5:45, tři čtvrtě na šest']]), 'angličtina počítá od páté (past five), čeština se dívá na šestou.'],
    ['The right side', () => time([['5:10', 'dot 110', 'ten *past* five'.replace(/\*/g, '')], ['5:50', 'dot 270', 'ten to six']], { mark: 'half past five', at: 190 }), 'do půl říkáme past, po půl říkáme to a další hodinu.'],
    ['At, on, in', () => scale([['in', 100, 'the morning, May'], ['on', 72, 'Friday, 5 May'], ['at', 12, 'eight o’clock']]), 'in = část dne nebo měsíc, on = den, at = přesný čas.'],
  ],
  'Spelling and numbers': [
    ['Numbers', () => blocks([['13: the end is strong and long', ['thir', '!TEEN']], ['30: the start is strong', ['!THIR', 'ty']]]), 'u thirteen je silný a dlouhý konec, u thirty je silný začátek.'],
    ['The alphabet', () => blocks([['like play', ['A', 'H', 'J', 'K']], ['like see', ['B', 'C', 'D', 'E', 'G', 'P', 'T', 'V']], ['like ten', ['F', 'L', 'M', 'N', 'S', 'X', 'Z']]]), 'písmena, která se rýmují, se učí nejlíp spolu.'],
    ['>The alphabet', () => talk([['L', 'How do you spell it?'], ['R', 'K, O, *double T*, E, R.'], ['L', 'Kotter. Thank you.']]), 'dvě stejná písmena za sebou řekneš double.'],
  ],
  'Family Trees': [
    ['The family', () => blocks([['Grandparents', ['grandmother', 'grandfather']], ['Parents, aunt and uncle', ['!mother', '!father', 'aunt', 'uncle']], ['You', ['sister', '!you', 'brother', 'cousin']]]), 'tři generace: prarodiče, rodiče s tetou a strýcem, a ty se sourozenci a bratrancem nebo sestřenicí.'],
    ['His, her', () => pair(['person', 'Tom and *his* sister', 'Tom is a man: his'], ['person', 'Anna and *her* brother', 'Anna is a woman: her']), 'rozhoduje majitel: Tom má his, Anna her.'],
    ['Add', () => flow([['the wife of Tom', 'Tom*’s* wife'], ['the car of Eva', 'Eva*’s* car', 'one person + ’s']]), 'u lidí říkáme Tom’s wife, ne the wife of Tom.'],
  ],
  'Rooms, things and furniture': [
    ['Room by', () => rows([['pan', 'the *kitchen*', 'I cook here.'], ['tv', 'the *living room*', 'I watch TV here.'], ['bed', 'the *bedroom*', 'I sleep here.']]), 'kuchyň, obývací pokoj a ložnice.'],
    ['Where is', () => rows([['catin', 'The cat is *in* the box.', 'inside'], ['catunder', 'The cat is *under* the bed.', 'below it'], ['catnext', 'The cat is *next to* the bin.', 'at its side']]), 'in = v, under = pod, next to = vedle.'],
    ['One Czech', () => pair(['house', 'a big *house*', 'the building'], ['heart', 'my *home*', 'where I live']), 'house = budova, home = domov.'],
  ],
  Clothes: [
    ['Wear or', () => pair(['person', 'He’s *wearing* a shirt.', 'It is on him.'], ['shirt', '*Put on* a shirt!', 'Do it now.']), 'wear = mít na sobě, put on = obléknout si.'],
    ['Fit, suit', () => rows([['ruler', 'It *fits* me.', 'the right size'], ['happy', 'It *suits* me.', 'I look good in it.'], ['shoe', 'It *matches* my shoes.', 'the two look good together']]), 'fit = velikost, suit = sluší mi, match = ladí s něčím.'],
    ['Trousers', () => blocks([['Always more', ['My jeans', '!are', 'new.']], ['One thing', ['My dress', '!is', 'new.']], ['Always more', ['My clothes', '!are', 'wet.']]]), 'jeans a clothes jsou v angličtině vždycky množné číslo.'],
  ],
  Shopping: [
    ['Five steps', () => talk([['L', 'Can I *try this on*?'], ['R', 'Of course. Over there.'], ['L', 'I’ll *take it*. Can I pay', 'by card?'], ['R', 'Yes. Here’s your *receipt*.']]), 'vyzkoušet si, vzít si, zaplatit kartou a účtenka.'],
    ['Fit, suit', () => rows([['ruler', 'Does it *fit*?', 'the size'], ['happy', 'Does it *suit* me?', 'how I look'], ['shirt', 'Does it *match* this?', 'two things together']]), 'fit = velikost, suit = sluší, match = ladí.'],
    ['Receipt', () => rows([['tick', 'a *receipt*', 'I have paid.'], ['pan', 'a *recipe*', 'I want to cook.'], ['bill', 'a *bill*', 'I have to pay.']]), 'receipt = účtenka, recipe = recept, bill = účet k zaplacení.'],
  ],
  'Cooking: verbs and recipes': [
    ['Cook, boil', () => pair(['pan', '*cook* dinner', 'food with heat'], ['cup', '*make* tea', 'not cook']), 'jídlo vaříme cook nebo make, čaj a kávu jen make.'],
    ['The heat', () => rows([['pot', '*boil* potatoes', 'in water'], ['pan', '*fry* eggs', 'in a pan, in hot oil'], ['bread', '*bake* bread', 'in the oven']]), 'boil = vařit ve vodě, fry = smažit na pánvi, bake = péct v troubě.'],
    ['The hands', () => down([['*Peel* the apple.', 'First take off the skin.'], ['*Slice* it.', 'Now it is in thin pieces.'], ['*Mix* it with sugar.', '']]), 'oloupat, nakrájet na plátky, smíchat.'],
  ],
  'Body Parts & Injuries': [
    ['Two words', () => blocks([['Czech: ruka', ['!arm', '!hand']], ['Czech: noha', ['!leg', '!foot']], ['Czech: prst', ['!finger', '!toe']]]), 'kde má čeština jedno slovo, angličtina má dvě: paže a ruka, noha a chodidlo, prst na ruce a na noze.'],
    ['>Two words', () => pair(['ball', 'one *foot*, two *feet*', 'not “foots”'], ['shoe', 'My *feet* hurt.', 'more than one: hurt']), 'množné číslo od foot je feet.'],
    ['My arm', () => blocks([['Right', ['I', 'broke', '!my', 'arm.']], ['Wrong', ['I', 'broke', '!me', '!the', 'arm.']]]), 'žádné si: anglicky zlomíš my arm.'],
  ],
  'At the doctor and in hospital': [
    ['Say what', () => blocks([['', ['!I have', 'a headache.']], ['', ['My knee', '!hurts.']], ['', ['!I have a pain', 'in my back.']]]), 'tři vzorce: mám bolest hlavy, bolí mě koleno, mám bolest v zádech.'],
    ['Say how', () => time([['I’ve had it *since* Monday.', 'to 80 168; dot 80', 'the start'], ['I’ve had it *for* two days.', 'to 80 168', 'how long']]), 'since = od kdy, for = jak dlouho.'],
    ['Understand', () => time([['*once* a day', 'dot 170', '1'], ['*twice* a day', 'many 90 250', '2'], ['*three times* a day', 'many 60 170 280', '3']], { mark: 'midday' }), 'once = jednou, twice = dvakrát, three times = třikrát denně.'],
  ],
  'Countries & Nationalities': [
    ['Four endings', () => flow([['Brazil', 'Brazil*ian*'], ['Spain', 'Span*ish*'], ['Japan', 'Japan*ese*'], ['France', '*French*', 'no rule: learn it']]), 'čtyři typy koncovek národností.'],
    ['Country', () => rows([['house', 'I’m from *Czechia*.', 'the country'], ['person', 'I’m *Czech*.', 'the nationality'], ['talk', 'I speak *Czech*.', 'the language']]), 'země Czechia, národnost i jazyk Czech.'],
    ['When does', () => pair(['person', 'France, Italy', 'one simple name'], ['people', '*the* United States', 'States, Republic: the']), 'jednoduchý název bez the, názvy se slovy States, Republic, Kingdom s the.'],
  ],
  'Hotel stay': [
    ['At reception', () => time([['*check in*', 'dot 60', 'I arrive.'], ['my *stay*', 'bar 66 274', 'three nights'], ['*check out*', 'dot 280', 'I leave.']], { mark: 'the hotel' }), 'check in = přihlásit se při příjezdu, stay = pobyt, check out = odhlásit se.'],
    ['Complain', () => down([['*I’m afraid* there’s a problem.', 'Start politely.'], ['The shower *doesn’t work*.', 'Say the fact.'], ['*Could you* send someone?', '']]), 'zdvořilý začátek, fakt a prosba o pomoc.'],
    ['There is', () => pair(['bed', '*There’s* a big bed.', 'now, in the room'], ['bed', '*There was* a big bed.', 'later, at home']), 'there’s = teď v pokoji, there was = když to pak doma vyprávíš.'],
  ],
  'Business English': [
    ['An e-mail', () => blocks([['', ['!Dear Ms Clark,']], ['', ['I’m writing', '!about', 'your order.']], ['', ['!Could you', 'send me the date?']], ['', ['!I look forward to', 'hearing from you.']], ['', ['!Kind regards,', 'Jana']]]), 'pět částí e-mailu: oslovení, proč píšeš, prosba, závěr, podpis.'],
    ['On the phone', () => talk([['L', '*Could I speak to* Eva?'], ['R', '*Who’s calling*, please?'], ['L', '*This is* Jan Malý.'], ['R', '*I’ll put you through.*']]), 'můžu mluvit s, kdo volá, tady je, přepojím vás.'],
    ['Make it softer', () => scale([['Send it.', 20, 'too direct'], ['Please send it.', 60, 'OK'], ['Could you …?', 95, 'polite']]), 'od příkazu ke zdvořilé prosbě.'],
  ],
  Accounting: [
    ['Four big', () => pair(['house', 'an *asset*', 'We own it.'], ['bill', 'a *liability*', 'We owe it.']), 'asset = majetek, liability = závazek, dluh.'],
    ['>Four big', () => pair(['coins', '*income*', 'It comes in.'], ['shop', '*expenses*', 'It goes out.']), 'income = příjmy, výnosy. Expenses = náklady, výdaje.'],
    ['The story', () => down([['a *receipt* or an *invoice*', 'You write it down with the date.'], ['the *journal*', 'You move it to its account.'], ['the *ledger*', '']]), 'cesta jedné platby: doklad, deník, hlavní kniha.'],
  ],
  'Diplomatic English': [
    ['Four ways', () => down([['We *can’t* do it.', 'Add a warning.'], ['*I’m afraid* we can’t do it.', 'Offer something.'], ['I’m afraid we can’t do it *today*.', '']]), 'tvrdé „nemůžeme“ se dvěma malými změnami zjemní.'],
    ['The past', () => scale([['Can you …?', 25, 'direct'], ['Could you …?', 60, 'polite'], ['I wondered if', 95, 'very polite']]), 'čím víc „minulosti“ ve větě, tím zdvořilejší prosba. Mluvíme pořád o teď.'],
    ['Disagree', () => talk([['L', 'Let’s move in July.'], ['R', '*I see your point, but*', 'July may be difficult.'], ['L', 'OK. What about August?']]), 'nejdřív ukaž, že posloucháš, potom řekni svůj názor.'],
  ],
  'Small talk: start, keep going, finish': [
    ['Answer', () => blocks([['Answer', ['!Good, thanks.']], ['Add', ['I went', 'to the lake.']], ['Ask back', ['!How about you?']]]), 'odpověz, přidej jednu věc a zeptej se zpátky.'],
    ['Keep going', () => rows([['happy', 'I got the job! *That’s great!*', 'good news'], ['sad', 'I was ill. *Oh no.*', 'bad news'], ['ask', 'I met a king. *Really?*', 'a surprise']]), 'reakce na dobrou zprávu, špatnou zprávu a překvapení.'],
    ['Finish', () => talk([['L', '*Anyway*, I should go.'], ['R', 'Of course.'], ['L', '*It was nice talking to you.*']]), 'anyway naznačí, že hovor končí. Potom přidej něco milého.'],
  ],
  'C1 Speaking: Linking & Interaction': [
    ['Three moves', () => talk([['L', 'Everyone should work', 'from home.'], ['R', '*Building on that*, it saves', 'time. *Then again*, some', 'people feel lonely.'], ['R', '*What do you make of it?*']]), 'navázat na druhého, obrátit pohled, předat slovo.'],
    ['Say how', () => scale([['I’m convinced', 100, 'very sure'], ['It’s likely', 75, 'fairly sure'], ['Up to a point', 45, 'partly'], ['I doubt that', 12, 'not sure at all']]), 'od jistoty k pochybnosti.'],
    ['Compare', () => pair(['cat', 'Cats are independent,', 'whereas …'], ['dog', '*whereas* dogs|need company.', '']), 'whereas = zatímco, postaví dvě věci proti sobě.'],
  ],
});
