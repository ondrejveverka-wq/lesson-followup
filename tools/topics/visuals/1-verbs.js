/* Tenses, modal verbs, conditionals, passive, questions. Format: ../_visuals.js */
module.exports = ({ pair, rows, flow, down, talk, time, scale, blocks, sqn }) => ({
  'The verb be': [
    ['Chart: am', () => sqn(['She', '!is', 'at home.'], ['!Is', 'she', 'at home?'], ['She', '!isn’t', 'at home.']), 'v otázce jde is na začátek, v záporu přidáš n’t.'],
    ['The past', () => flow([['I *am*', 'I *was*'], ['she *is*', 'she *was*'], ['they *are*', 'they *were*', 'Left: now. Right: yesterday.']]), 'vlevo teď, vpravo včera: am a is se mění na was, are na were.'],
    ['What we say', () => rows([['cake', 'I *am* thirty.', 'age: be, not have'], ['sun', 'I *am* hot.', 'how I feel'], ['rain', 'It *is* cold today.', 'the weather']]), 'je mi třicet, je mi horko, dnes je zima. Všude je v angličtině be.'],
  ],
  'Have and have got': [
    ['Chart: two ways', () => blocks([['With got', ['!Have', 'you', '!got', 'a dog?']], ['Without got', ['!Do', 'you', '!have', 'a dog?']]]), 'dvě správné otázky „Máš psa?“. Bez got potřebuješ do.'],
    ['Have breakfast', () => pair(['cup', 'I*’ve got* a coffee.', 'It’s in my hand.'], ['cup', 'I *have* a coffee|at nine.', 'I drink it.']), 'vlevo mám kávu v ruce, vpravo si dávám kávu v devět. Když have znamená „dát si“, got tam nepatří.'],
    ['In the past', () => flow([['I*’ve got* a cat.', 'I *had* a cat.'], ['*Have* you *got*…?', '*Did* you *have*…?', 'Left: now. Right: then.']]), 'vlevo teď, vpravo tehdy: v minulosti had a otázka s did.'],
  ],
  'Past simple': [
    ['Chart: how', () => time([['I *saw* Eva.', 'dot 90', 'yesterday'], ['I *lived* in Brno.', 'bar 50 130', '2010 to 2015'], ['I *walked* to school.', 'many 40 65 90 115', 'every day, then']]), 'minulý čas je vždycky celý před „teď“: jednou včera, několik let, nebo každý den tehdy.'],
    ['>Chart: how', () => blocks([['You say it:', ['We', '!went', 'home.']], ['You ask:', ['!Did', 'you', '!go', 'home?']], ['You say no:', ['We', '!didn’t', '!go', 'home.']]]), 'minulost ukazuje jen jedno slovo: buď went, nebo did. Po did je sloveso v základním tvaru: go.'],
  ],
  'Irregular verbs': [
    ['When do I', () => rows([['walk', 'I *go* to work.', 'every day'], ['clock', 'I *went* to work.', 'yesterday, no helper'], ['work', 'I have *gone* to work.', 'after have']]), 'první tvar pro každý den, druhý tvar sám pro minulost, třetí tvar po have.'],
    ['The list', () => blocks([['All three the same', ['cut', 'cut', 'cut']], ['Two the same', ['buy', '!bought', '!bought']], ['All three different', ['sing', '!sang', '!sung']]]), 'tři druhy sloves: všechny tvary stejné, dva stejné, každý jiný.'],
    ['Three pairs', () => pair(['apple', 'The apple *fell*.', 'fall, fell, fallen'], ['heart', 'I *felt* happy.', 'feel, felt, felt']), 'fell = spadlo, felt = cítil jsem se.'],
  ],
  'Past continuous': [
    ['Chart: how', () => sqn(['I', '!was', '!cooking.'], ['!Were', 'you', '!cooking?'], ['I', '!wasn’t', '!cooking.']), 'was nebo were a k tomu sloveso s ing.'],
    ['>Chart: how', () => time([['I *was cooking*.', 'bar 90 250', 'the long action'], ['You *called*.', 'dot 170', 'the short one']], { mark: 'at seven' }), 'dlouhý děj (vařil jsem) je pruh, krátký děj (zavolal jsi) je bod uvnitř.'],
    ['>Chart: how', () => pair(['door', 'I *was leaving* when|she came.', 'We met.'], ['bus', 'I *left* when|she came.', 'First she, then I.']), 'vlevo jsem zrovna odcházel, když přišla (potkali jsme se). Vpravo přišla a potom jsem odešel.'],
  ],
  'Used to': [
    ['Chart: how', () => time([['I *used to* smoke.', 'many 35 60 85 110', 'then, not now'], ['I *smoke*.', 'many 60 110 160 210 260', 'now too']]), 'used to: dělo se to dřív, teď už ne. Přítomný čas: děje se to i teď.'],
  ],
  'Present perfect': [
    ['Chart: how', () => pair(['key', 'I *lost* my key.', 'yesterday'], ['door', 'I*’ve lost* my key.', 'I can’t get in now.']), 'vlevo říkám, kdy se to stalo. Vpravo je důležité teď: nemůžu dovnitř.'],
    ['>Chart: how', () => time([['since May', 'to 80 168; dot 80', 'when it started'], ['for six months', 'to 80 168', 'how long']]), 'since = od kdy (bod), for = jak dlouho (délka).'],
  ],
  'Present perfect continuous': [
    ['Chart: how', () => blocks([['You say it:', ['It', '!has been', '!raining.']], ['You ask:', ['!Has', 'it', '!been raining?']], ['You say no:', ['It', '!hasn’t been', '!raining.']]]), 'has nebo have, potom been a sloveso s ing.'],
    ['>Chart: how', () => time([['It *is raining*.', 'bar 140 200', 'now'], ['It *has been raining*.', 'to 60 168', 'since lunch']]), 'is raining = teď prší. Has been raining = prší od oběda až do teď.'],
    ['>Chart: how', () => pair(['run', 'I*’ve been running*.', 'I’m tired and hot.'], ['ruler', 'I*’ve run* 5 km.', 'how much']), 'vlevo činnost a co je po ní vidět, vpravo hotový výsledek: kolik.'],
  ],
  'Past perfect': [
    ['Chart: how', () => blocks([['You say it:', ['The bus', '!had', '!left.']], ['You ask:', ['!Had', 'the bus', '!left?']], ['You say no:', ['The bus', '!hadn’t', '!left.']]]), 'had je stejné pro všechny osoby, po něm třetí tvar.'],
    ['>Chart: how', () => time([['The bus *had left*.', 'dot 80', 'first'], ['We *got* there.', 'dot 170', 'then']], { mark: 'at six' }), 'nejdřív autobus odjel (had left), potom jsme přišli (got).'],
    ['>Chart: how', () => pair(['bus', 'When we got there,|the bus *left*.', 'We saw it go.'], ['none', 'When we got there,|the bus *had left*.', 'We saw no bus.']), 'vlevo jsme ho viděli odjíždět, vpravo už tam žádný autobus nebyl.'],
  ],
  'Past perfect continuous': [
    ['Chart: three', () => time([['I *was waiting*.', 'bar 130 210', 'at that moment'], ['I *had been waiting*.', 'to 60 168', 'for an hour']], { mark: 'the bus came' }), 'was waiting = v tu chvíli jsem čekal. Had been waiting = čekal jsem už hodinu, než autobus přijel.'],
    ['How to make', () => blocks([['You say it:', ['He', '!had been', '!sleeping.']], ['You ask:', ['!Had', 'he', '!been sleeping?']], ['You say no:', ['He', '!hadn’t been', '!sleeping.']]]), 'had been je stejné pro všechny, potom sloveso s ing.'],
    ['Had done or', () => pair(['book', 'I *had been reading*.', 'what I was doing'], ['tick', 'I *had read* 40 pages.', 'how much']), 'vlevo činnost, vpravo hotový výsledek.'],
  ],
  'Future forms': [
    ['Level 1: what', () => pair(['phone', 'I*’ll* get it!', 'decided now'], ['plane', 'I*’m going to* fly.', 'decided before']), 'I’ll = rozhodl jsem se právě teď. I’m going to = rozhodnuto už dřív.'],
    ['After if and', () => blocks([['Right', ['When I', '!get', 'home,', 'I’ll call.']], ['Wrong', ['When I', '!will get', 'home']]]), 'po when a if není will, i když mluvíš o budoucnosti.'],
  ],
  'Future continuous and future perfect': [
    ['Chart: in the', () => time([['We*’ll be eating*.', 'bar 160 280', 'in the middle'], ['We*’ll have eaten*.', 'dot 130', 'done']], { mark: 'at eight', at: 220 }), 'v osm budeme zrovna jíst (pruh). V osm už budeme po jídle (bod před osmou).'],
    ['Questions and', () => blocks([['You ask:', ['!Will', 'you', '!be working', 'at six?']], ['You ask:', ['!Will', 'you', '!have finished', 'by six?']], ['You say no:', ['I', '!won’t have finished.']]]), 'v otázce jde will na začátek, v záporu je won’t.'],
    ['Words that', () => pair(['clock', '*at* six', 'at that moment'], ['tick', '*by* six', 'at six or before']), 'at six = v šest. By six = do šesti (v šest nebo dřív).'],
  ],
  'Modal verbs': [
    ['Chart: what', () => rows([['tick', 'You *can* sit here.', 'it is OK'], ['ask', 'You *should* sit down.', 'good advice'], ['work', 'You *have to* stand.', 'it is necessary'], ['no', 'You *mustn’t* sit here.', 'it is not allowed']]), 'can = můžeš, should = měl bys, have to = musíš, mustn’t = nesmíš.'],
    ['>Chart: what', () => pair(['no', 'You *mustn’t* pay.', 'Don’t do it!'], ['coins', 'You *don’t have to*|pay.', 'It is free.']), 'mustn’t = nesmíš platit. Don’t have to = nemusíš platit, je to zdarma.'],
    ['>Chart: what', () => sqn(['He', '!can', '!swim.'], ['!Can', 'he', '!swim?'], ['He', '!can’t', '!swim.']), 'žádné do, žádné s: he can swim, can he swim, he can’t swim.'],
    ['Could do', () => time([['We *could have gone*.', 'open 90', 'we didn’t go'], ['We *could go*.', 'open 240', 'an idea']]), 'could have gone = mohli jsme jít, ale nešli. Could go = mohli bychom jít (nápad).'],
  ],
  Would: [
    ['I’ll or I’d', () => pair(['tick', 'I*’ll* help you.', 'It will happen.'], ['cloud', 'I*’d* help you,|but I’m away.', 'It won’t happen.']), 'I’ll = pomůžu. I’d = pomohl bych, ale nejde to.'],
    ['>Chart: what', () => sqn(['I', '!would', '!go.'], ['!Would', 'you', '!go?'], ['I', '!wouldn’t', '!go.']), 'would je stejné pro všechny a po něm je základní tvar.'],
  ],
  'Requests, offers and invitations': [
    ['Chart: what', () => talk([['L', '*Could you* help me?'], ['R', 'Sure. *Shall I* carry it?'], ['L', 'Thanks. *Would you like*', 'a coffee later?'], ['R', 'I’d love one.']]), 'prosba (Could you), nabídka (Shall I) a pozvání (Would you like) v jednom rozhovoru.'],
    ['Who does it', () => pair(['person', 'Could *you* open it?', 'You do it.'], ['door', 'Could *I* open it?', 'I do it.']), 'Could you = uděláš to ty. Could I = udělám to já.'],
    ['Would you like', () => pair(['heart', '*Do you like* tea?', 'in general'], ['cup', '*Would you like* tea?', 'now, an offer']), 'Do you like = máš rád. Would you like = dáš si teď.'],
  ],
  Conditionals: [
    ['Chart: the four', () => scale([['zero', 100, 'always true'], ['first', 70, 'possible'], ['second', 25, 'not true now'], ['third', 0, 'too late']]), 'jak moc je to skutečné: nultý vždycky, první možné, druhý teď neplatí, třetí už je pozdě.'],
    ['>Chart: the four', () => down([['If I *win*, I*’ll buy* a boat.', 'It is possible.'], ['If I *won*, I*’d buy* a boat.', 'I only imagine it.'], ['If I *had won*, I*’d have bought* it.', '']]), 'možné, jen představa a minulost, která se nestala. Pokaždé jdeš o krok zpátky v čase.'],
  ],
  Wishes: [
    ['Chart: one', () => flow([['I *don’t* know.', 'I wish I *knew*.', 'about now: past form'], ['I *didn’t* go.', 'I wish I *had*.', 'about the past: one more step back']]), 'o teď mluvíš minulým tvarem, o minulosti předminulým.'],
    ['Reality and', () => pair(['city', 'I live in a flat.', 'the reality'], ['house', 'I wish I *had*|a house.', 'the wish']), 'vlevo skutečnost, vpravo přání.'],
    ['Wish or hope', () => pair(['tick', 'I *hope* you win.', 'It can happen.'], ['cross', 'I *wish* you *had won*.', 'It is too late.']), 'hope = ještě se to může stát. Wish + had = už se to nestalo.'],
  ],
  'Advanced conditionals': [
    ['Mixed', () => time([['If I *had slept*,', 'open 80', 'last night'], ['I *wouldn’t be* tired.', 'bar 140 200', 'now']]), 'podmínka je v minulosti (kdybych se vyspal), výsledek teď (nebyl bych unavený).'],
    ['Without if', () => blocks([['With if', ['!If', 'she', '!had', 'asked, …']], ['Without if', ['!Had', 'she', 'asked, …']]]), 'if zmizí a had jde na začátek.'],
    ['Other ways', () => pair(['tick', '*provided* it’s dry', 'only if it is dry'], ['rain', '*unless* it rains', 'if it doesn’t rain']), 'provided = pod podmínkou, že je sucho. Unless = pokud nebude pršet.'],
  ],
  'Passive voice': [
    ['Chart: be', () => blocks([['Active: who does it', ['A dog', '!bit', 'the postman.']], ['Passive: what happened', ['The postman', '!was bitten.']]]), 'nahoře začínáme tím, kdo to udělal. Dole tím, komu se to stalo.'],
    ['>Chart: be', () => pair(['person', 'Eva *cleaned* it.', 'Eva is important.'], ['house', 'It *was cleaned*.', 'The house is|important.']), 'vlevo je důležitá Eva, vpravo dům. Kdo uklízel, neříkáme.'],
    ['>Chart: be', () => sqn(['It', '!was', '!stolen.'], ['!Was', 'it', '!stolen?'], ['It', '!wasn’t', '!stolen.']), 'otázku a zápor tvoří be, třetí tvar se nemění.'],
  ],
  'Have something done': [
    ['Chart: have', () => blocks([['The order never changes', ['I', '!had', 'my car', '!washed.']], ['', ['have', '+ the thing', '+ third form']]]), 'pořadí je pevné: have, věc, třetí tvar. Nechal jsem si umýt auto.'],
    ['Who does the', () => pair(['person', 'I *painted* it.', 'I did the work.'], ['people', 'I *had* it *painted*.', 'They did the work.']), 'vlevo jsem maloval já, vpravo jsem si nechal vymalovat.'],
    ['Questions and', () => sqn(['I', '!had', 'it', '!fixed.'], ['!Did', 'you', '!have', 'it', '!fixed?'], ['I', '!didn’t have', 'it', '!fixed.']), 'have je tady obyčejné sloveso, proto otázka a zápor s did.'],
  ],
  'Hedging and impersonal passives': [
    ['Chart: from', () => scale([['It is', 100, 'a fact'], ['It is likely to', 75, 'strong'], ['It may', 50, 'careful'], ['It might', 30, 'very careful']]), 'od jistého tvrzení k velmi opatrnému.'],
    ['It is said', () => down([['People *say* that he *is* rich.', 'Who says it is not important.'], ['*It is said* that he is rich.', 'Now start with him.'], ['*He is said to be* rich.', '']]), 'tři způsoby, jak říct „říká se, že je bohatý“.'],
    ['Which infin', () => time([['is said *to have lived*', 'bar 50 120', 'before'], ['is said *to live* here', 'bar 140 210', 'now']], {}), 'to have lived = prý tu žil dřív. To live = prý tu žije teď.'],
  ],
  Questions: [
    ['Chart: one', () => blocks([['', ['Where', '!does', 'Eva', '!work?']], ['', ['What', '!did', 'you', '!say?']], ['', ['When', '!can', 'we', '!start?']]]), 'pořadí je pořád stejné: tázací slovo, pomocné sloveso, osoba, sloveso.'],
    ['When there', () => pair(['phone', '*Who called* you?', 'Eva called me.'], ['phone', '*Who did* you *call*?', 'I called Eva.']), 'vlevo se ptám, kdo volal (bez did). Vpravo se ptám, komu jsem volal (s did).'],
    ['Small words', () => blocks([['Czech: S kým …?', ['Who', 'did', 'you', 'go', '!with?']], ['Czech: O čem …?', ['What', 'are', 'you', 'talking', '!about?']]]), 'předložka jde v angličtině na konec otázky.'],
  ],
  'Short answers, so do I': [
    ['Chart: take', () => talk([['L', '*Do* you like fish?'], ['R', 'Yes, I *do*.'], ['L', '*Is* it fresh?'], ['R', 'No, it *isn’t*.']]), 'v odpovědi zopakuješ pomocné sloveso z otázky.'],
    ['Me too', () => talk([['L', 'I *love* snow.'], ['R', 'So *do* I.'], ['L', 'I *can’t* ski.'], ['R', 'Neither *can* I.']]), 'So do I = já taky. Neither can I = já taky ne.'],
    ['I think so', () => pair(['happy', 'Is it open?|I *hope so*.', 'yes, I hope'], ['sad', 'Is it closed?|I *hope not*.', 'no, I hope']), 'I hope so = doufám, že ano. I hope not = doufám, že ne.'],
  ],
  'Question tags': [
    ['Chart: how', () => pair(['sun', 'It*’s* hot, *isn’t* it?', 'plus, then minus'], ['rain', 'It *isn’t* hot, *is* it?', 'minus, then plus']), 'kladná věta má záporný dovětek a naopak.'],
    ['>Chart: how', () => blocks([['A helper in the sentence: use it', ['You', '!can', 'swim,', '!can’t', 'you?']], ['No helper: use do, does, did', ['She', '!works', 'here,', '!doesn’t', 'she?']]]), 'je ve větě pomocné sloveso? Použij ho. Není? Použij do, does nebo did.'],
    ['>Chart: how', () => talk([['L', 'It’s cold today, *isn’t it*?'], ['R', 'Yes, it is.'], ['L', 'You’re not from here,', '*are you*?'], ['R', 'No, I’m from Spain.']]), 'dovětek udržuje rozhovor: „je dnes zima, že?“'],
  ],
  'Polite questions': [
    ['Chart: from', () => down([['Where *is the bank*?', 'Add a polite beginning.'], ['Could you tell me', ''], ['where *the bank is*?', '']]), 'po zdvořilém začátku se pořadí vrátí: the bank is.'],
    ['Three rules', () => flow([['*Does* it *open*…?', '…it *opens*', 'does goes away, the s comes back'], ['*Did* he *say*…?', '…he *said*', 'did goes away, the past comes back']]), 'does a did zmizí a jejich koncovka se vrátí ke slovesu.'],
    ['Polite begin', () => scale([['Where is it?', 20, 'to a friend'], ['Do you know…', 60, 'polite'], ['Could you tell…', 95, 'very polite']]), 'čím delší začátek, tím zdvořilejší otázka.'],
  ],
});
