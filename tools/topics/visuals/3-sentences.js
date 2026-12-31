/* Word order, linking, prepositions, phrasal verbs. Format: ../_visuals.js */
module.exports = ({ pair, rows, flow, down, talk, time, scale, blocks, sqn }) => ({
  'Word order': [
    ['Chart: who', () => blocks([['Who + verb + what + where + when', ['We', '!bought', '!bread', 'in town', 'today.']]]), 'pevné pořadí: kdo, sloveso, co, kde, kdy.'],
    ['>Chart: who', () => pair(['dog', 'The dog sees the cat.', 'The dog is looking.'], ['cat', 'The cat sees the dog.', 'The cat is looking.']), 'stejná slova, jiné pořadí, jiný význam. V angličtině poznáš podle místa, kdo se dívá.'],
    ['1. Verb', () => blocks([['Right', ['I', '!like', '!tea', 'very much.']], ['Wrong', ['I', '!like', 'very much', '!tea.']]]), 'sloveso a předmět (like tea) nic nerozdělí.'],
  ],
  'How often?': [
    ['First: it', () => time([['Christmas', 'many 60 180 300', 'once a year'], ['breakfast', 'many 30 60 90 120 150 180 210 240 270 300', 'every day']], { mark: 'now' }), 'Vánoce jednou za rok, snídaně každý den. Obojí se opakuje, jen různě často.'],
  ],
  'Still, yet, already, even': [
    ['Chart: ješ', () => time([['It’s *still* raining.', 'to 60 230', 'it goes on'], ['It has *already* stopped.', 'dot 100', 'before now'], ['It hasn’t stopped *yet*.', 'open 250', 'maybe later']]), 'still = pořád, already = už, not yet = ještě ne.'],
    ['Where do', () => blocks([['In the middle', ['She', '!still', 'works', 'here.']], ['At the end', ['It', 'isn’t', 'ready', '!yet.']]]), 'still stojí před slovesem, yet na konci.'],
    ['Even', () => pair(['person', '*Even my dad* danced.', 'He never dances!'], ['pan', 'He can’t *even* cook|an egg.', 'It is so easy!']), 'even = dokonce i, can’t even = neumí ani.'],
  ],
  'Relative clauses': [
    ['Chart: who', () => rows([['person', 'the man *who* called', 'a person'], ['bus', 'the bus *which* goes there', 'a thing'], ['dog', 'the boy *whose* dog ran away', 'his dog'], ['house', 'the town *where* I live', 'a place']]), 'who = osoba, which = věc, whose = jehož, where = místo.'],
    ['>Chart: who', () => down([['I know a man. *He* speaks Greek.', 'He changes to who.'], ['I know a man *who* speaks Greek.', '']]), 'dvě krátké věty spojíš do jedné: he se změní na who.'],
    ['>Chart: who', () => pair(['cake', 'the cake *that* is here', '+ verb: it stays'], ['cake', 'the cake *(that)* I made', '+ person: it can go']), 'když je hned za that sloveso, musí tam být. Když je za ním osoba, můžeš that vynechat.'],
  ],
  'Linking words': [
    ['Chart: three', () => rows([['umbrella', 'I went out *although* it rained.', 'contrast'], ['rain', 'I stayed *because* it rained.', 'reason'], ['house', 'It rained, *so* I stayed in.', 'result']]), 'although = přestože, because = protože, so = takže.'],
    ['Contrast', () => blocks([['Person + verb after it', ['!although', '!it was', 'late']], ['A noun after it', ['!despite', '!the late', '!hour']]]), 'po although je celá věta, po despite podstatné jméno.'],
    ['Condition', () => pair(['umbrella', 'Take it *in case*|it rains.', 'Take it now.'], ['rain', 'Use it *if* it rains.', 'Only when it rains.']), 'in case = pro případ (vezmi ho hned). If = jen když bude pršet.'],
  ],
  'Like, as, as if': [
    ['Chart: which', () => pair(['person', 'He works *as* a cook.', 'It is his job.'], ['pan', 'He cooks *like* a chef.', 'He is not a chef.']), 'as = opravdu je kuchař. Like = jako šéfkuchař, ale není.'],
    ['As + person', () => blocks([['A noun after it', ['Do it', '!like', '!me.']], ['Person + verb after it', ['Do it', '!as', '!I', '!do.']]]), 'po like je jen osoba nebo věc, po as je i sloveso.'],
    ['As if', () => pair(['sad', 'You look *as if*|you’re tired.', 'as if + a sentence'], ['cloud', 'It looks *like* rain.', 'like + a noun']), 'as if = jako bys, za ním je celá věta. Like + podstatné jméno.'],
  ],
  'During, for, while, by, until': [
    ['Chart: during', () => blocks([['', ['I slept', '!during', '!the film.', '(a noun)']], ['', ['I slept', '!for', '!an hour.', '(how long)']], ['', ['I slept', '!while', '!you drove.', '(a verb)']]]), 'during + podstatné jméno, for + délka, while + osoba a sloveso.'],
    ['By or until', () => time([['I’ll work *until* five.', 'bar 40 220', 'all the time'], ['I’ll finish *by* five.', 'dot 170', 'once, five or before']], { mark: 'five', at: 220 }), 'until five = celou dobu až do pěti. By five = jednou, nejpozději v pět.'],
    ['Not until', () => time([['The shop is closed.', 'bar 30 166', 'before ten'], ['It opens *at ten*.', 'to 170 320', 'not until ten']], { mark: 'ten' }), 'not until ten = až v deset, dřív ne.'],
  ],
  'Concession and contrast': [
    ['Chart: what', () => blocks([['A sentence', ['!although', 'it was cold']], ['A noun', ['!despite', 'the cold']], ['A new sentence', ['!However,', 'it was cold.']]]), 'po although je věta, po despite podstatné jméno, however začíná novou větu.'],
    ['Tired as', () => down([['*Although* he was tired, he smiled.', 'The adjective jumps first.'], ['*Tired as* he was, he smiled.', '']]), 'přídavné jméno tired skočí na začátek a věta je silnější.'],
    ['However hard', () => pair(['door', '*However hard* I push,|it stays shut.', 'no matter how hard'], ['phone', '*Whoever* calls,|I’m not here.', 'no matter who']), 'however hard = ať tlačím sebevíc, whoever = ať volá kdokoli.'],
  ],
  'Ellipsis and substitution': [
    ['Leave it', () => down([['I can’t ski, but Eva *can ski*.', 'You know the verb. Leave it out.'], ['I can’t ski, but Eva *can*.', '']]), 'sloveso ski už známe, takže ho neopakujeme.'],
    ['In friendly', () => talk([['L', '*Want* a coffee?'], ['R', '*Love* one. *Got* any milk?'], ['L', '*Think* so.']]), 'v přátelském hovoru začátek věty mizí: (Do you) want…, (I’d) love…, (Have you) got…, (I) think…'],
    ['Use a small', () => pair(['shirt', 'the blue *shirt*', 'the first time'], ['redshirt', 'the red *one*', 'one = shirt']), 'one stojí místo slova shirt, které už znáš.'],
  ],
  'Inversion and cleft sentences': [
    ['Chart: inver', () => blocks([['Normal', ['I', 'have', '!never', 'seen', 'it.']], ['With inversion', ['!Never', '!have', '!I', 'seen', 'it.']]]), 'never jde na začátek a pořadí je pak jako v otázce: have I.'],
    ['No sooner', () => time([['No sooner *had I sat* down', 'dot 140', 'first'], ['than the phone *rang*.', 'dot 170', 'right after']], { mark: 'the phone rang' }), 'sotva jsem si sedl, zazvonil telefon: jedno hned po druhém.'],
    ['Cleft sentences: it', () => down([['Tom broke the window.', 'Who was it? Make Tom stronger.'], ['*It was Tom who* broke it.', '']]), 'it was … who zdůrazní, kdo to byl: byl to Tom, kdo ho rozbil.'],
  ],
  Prepositions: [
    ['Chart: at', () => scale([['in', 100, 'May, 2019, winter'], ['on', 72, 'Monday, 5 May'], ['at', 12, 'six o’clock']]), 'in pro dlouhou dobu, on pro den, at pro přesný čas.'],
    ['On time', () => time([['He came *in time*.', 'dot 100', 'early enough'], ['He came *on time*.', 'dot 170', 'exactly then'], ['He came *late*.', 'dot 250', '']], { mark: 'the start' }), 'in time = včas (s rezervou), on time = přesně, late = pozdě.'],
    ['To, at', () => rows([['walk', 'I went *to* the park.', 'moving'], ['tree', 'I was *at* the park.', 'being there'], ['house', 'I went *home*.', 'no small word']]), 'pohyb = to, být někde = at, domů bez předložky.'],
  ],
  'Dependent prepositions': [
    ['Verbs: wait', () => rows([['bus', 'I’m waiting *for* the bus.', 'Czech: na'], ['talk', 'Listen *to* me.', 'Czech: no small word'], ['cloud', 'It depends *on* the weather.', 'Czech: na']]), 'wait for = čekat na, listen to = poslouchat, depend on = záviset na.'],
    ['Adjectives', () => pair(['ball', 'She’s *good at* tennis.', 'good + at'], ['dog', 'He’s *afraid of* dogs.', 'afraid + of']), 'good at = dobrý v, afraid of = bát se koho, čeho.'],
    ['After a prep', () => blocks([['Verb after a small word', ['I’m', 'good', '!at', '!cooking.']], ['Never', ['I’m', 'good', 'at', '!to cook.']]]), 'po předložce má sloveso vždycky ing.'],
  ],
  'Phrasal verbs': [
    ['Chart: where', () => blocks([['A noun: both are right', ['Turn', '!off', '!the TV.']], ['', ['Turn', '!the TV', '!off.']], ['It, them: only the middle', ['Turn', '!it', '!off.']]]), 'the TV může stát na obou místech, it jen uprostřed.'],
    ['Verbs worth', () => pair(['key', 'I’m *looking for* it.', 'Where is it?'], ['cat', 'I’m *looking after* it.', 'I feed it.']), 'look for = hledat, look after = starat se.'],
    ['One verb', () => pair(['plane', 'The plane *took off*.', 'it left the ground'], ['shoe', 'I *took off* my shoes.', 'not on my feet now']), 'take off = vzlétnout, ale také sundat si.'],
  ],
});
