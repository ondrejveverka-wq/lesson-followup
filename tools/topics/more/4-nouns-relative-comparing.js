/* Units 73, 76, 88, 94, 95, 96, 106, 107. Round 1: English Grammar in Use, round 2: Cambridge Grammar and Oxford Learner's Dictionaries (pages in _sources.js). */
module.exports = ({ tbl, plainTbl, cc, exl, h, see, p, pair, blocks, rows, scale }) => ({
  Articles: () => h('The: there is only one', 'The: je jen jeden')
    + p('Use <b>the</b> when there is only one: <b>the sun</b>, <b>the capital</b> of France, <b>the top floor</b>, <b>the end</b> of the film. If it is one of many, use a: The sun is <b>a star</b>.', 'The použij, když je něco jen jedno: slunce, hlavní město, nejvyšší patro, konec filmu. Když je to jeden z mnoha, použij a: Slunce je hvězda.')
    + see(pair(['sun', '*the* sun', 'only one'], ['star', '*a* star', 'one of many']), 'slunce máme jen jedno, hvězd je spousta.')
    + plainTbl(['With the', 'Without the'], [
      ['<b>the</b> sky, <b>the</b> sea, <b>the</b> ground, <b>the</b> country (not a town)' + cc('obloha, moře, zem, venkov'), 'in <b>space</b> (the universe)' + cc('ve vesmíru')],
      ['<b>the</b> cinema, <b>the</b> theatre, <b>the</b> radio, <b>the</b> internet' + cc('kino, divadlo, rádio, internet'), 'watch <b>TV</b>' + cc('dívat se na televizi')],
      ['<b>the</b> same: We have <b>the same</b> bag.' + cc('Máme stejnou tašku.'), 'breakfast, lunch, dinner: What’s for <b>lunch</b>?' + cc('Co je k obědu?')],
      ['<b>the</b> second floor, <b>the</b> best day' + cc('druhé patro, nejlepší den'), 'room 12, platform 3, size 40, page 8' + cc('pokoj 12, nástupiště 3, velikost 40, strana 8')]])
    + p(`With an adjective, a meal gets a: We had <b>a big breakfast</b>. ${exl('art-only-one-circle', 'Try it: the or nothing?')}`, 'S přídavným jménem má jídlo a: We had a big breakfast.')
    + h('The piano, the tiger: the whole kind', 'The piano, the tiger: celý druh')
    + p('With one animal, machine or musical instrument, <b>the</b> can mean the whole kind, not one of them: <b>The tiger</b> is in danger. Who invented <b>the telephone</b>? She plays <b>the piano</b>. When you mean just one, use a: I’d love to have <b>a piano</b>.', 'U zvířete, stroje nebo hudebního nástroje může the znamenat celý druh, ne jeden kus: Tygr je ohrožený. Kdo vynalezl telefon? Hraje na klavír. Když myslíš jeden kus, použij a.')
    + h('The rich, the French: groups of people', 'The rich, the French: skupiny lidí')
    + see(pair(['people', '*the rich*', 'all rich people'], ['person', 'a rich *man*', 'one person']), 'the rich = bohatí (všichni). Pro jednoho člověka přidej man, woman nebo person.')
    + tbl(['Group', 'Everybody', 'One person'], [
      ['the + adjective', '<b>The unemployed</b> need help.' + cc('Nezaměstnaní potřebují pomoc.'), '<b>an unemployed man</b>' + cc('nezaměstnaný')],
      ['-ch, -sh', '<b>the French</b>, <b>the English</b>, <b>the Dutch</b>' + cc('Francouzi, Angličané, Nizozemci'), '<b>a French woman</b>, <b>an English girl</b>' + cc('Francouzka, Angličanka')],
      ['-ese, -ss', '<b>the Chinese</b>, <b>the Swiss</b>' + cc('Číňané, Švýcaři'), '<b>a Chinese man</b>' + cc('Číňan')],
      ['others', '<b>Italians</b>, <b>Czechs</b>, <b>Germans</b>' + cc('Italové, Češi, Němci'), '<b>an Italian</b>, <b>a Czech</b>' + cc('Ital, Čech')]])
    + p(`These groups are plural, but they never get -s: The poor <b>are</b> …, not “the poors”. You can always say it with people: French <b>people</b>, homeless <b>people</b>. ${exl('art-groups-quiz', 'Practise: groups and kinds')}`, 'Tyhle skupiny jsou množné číslo, ale nikdy nemají -s: The poor are…, ne „the poors“. Vždycky můžeš přidat people: French people.'),

  'All, every, whole, each, none': () => h('Most people, most of the people', 'Most people, most of the people: většina')
    + p('This works for <b>all, most, some, any, many, much, half</b>, and for <b>no / none of</b>. Do you mean things in general? Then no of. Do you mean one group that we know? Then <b>of the</b>, <b>of my</b>, <b>of these</b>.', 'Tohle platí pro all, most, some, any, many, much, half, a taky pro no / none of. Myslíš věci obecně? Pak bez of. Myslíš jednu skupinu, kterou známe? Pak of the, of my, of these.')
    + see(pair(['city', '*Most people*|have a phone.', 'people in general'], ['house', '*Most of the people*|here are old.', 'a group we know']), 'vlevo lidé obecně (bez of), vpravo lidé v tomhle domě (of the).')
    + plainTbl(['In general', 'One group'], [
      ['<b>Some children</b> hate milk.' + cc('Některé děti nesnáší mléko.'), '<b>Some of the children</b> in my class hate milk.' + cc('Některé děti z mé třídy nesnáší mléko.')],
      ['<b>Most cars</b> are too big.' + cc('Většina aut je moc velká.'), '<b>Most of my friends</b> don’t have a car.' + cc('Většina mých kamarádů auto nemá.')],
      ['<b>No shops</b> are open.' + cc('Žádné obchody nejsou otevřené.'), '<b>None of these shops</b> are open.' + cc('Žádný z těchhle obchodů není otevřený.')]])
    + p('Before <b>it, us, you, them</b> you always need of: <b>all of us</b>, <b>most of them</b>, <b>half of it</b>. After all and half you can leave of out when a noun follows: <b>all (of) my</b> friends, <b>half (of) the</b> money. It can also stand alone: Some stayed, but <b>most</b> went home.', 'Před it, us, you, them potřebuješ of vždycky: all of us, most of them. Po all a half můžeš of před podstatným jménem vynechat: all my friends. A může stát i samo: Někteří zůstali, ale většina šla domů.')
    + `<p>${exl('ae-of-circle', 'Try it: most, most of, most of the')}</p>`,

  'Relative clauses': () => h('Whose, or who’s?', 'Whose, nebo who’s?')
    + see(pair(['car', 'a man *whose* car|was stolen', 'his car'], ['person', 'a man *who’s*|a driver', 'who is']), 'whose = jehož, jejíž (jeho auto). Who’s = who is nebo who has. Znějí stejně.')
    + p('<b>Whose</b> replaces his, her or their, and a noun comes right after it: I have a friend. <b>Her brother</b> is a pilot. → I have a friend <b>whose brother</b> is a pilot. A trick: say who is. If it works, write who’s.', 'Whose nahrazuje his, her, their a hned za ním je podstatné jméno. Trik: zkus říct who is. Když to dává smysl, napiš who’s.')
    + h('Whom, and prepositions', 'Whom a předložky')
    + tbl(['Style', 'Example'], [
      ['everyday' + cc('běžně'), 'the woman <b>I work with</b>, the house <b>I grew up in</b>' + cc('žena, se kterou pracuju; dům, ve kterém jsem vyrostl')],
      ['formal, mostly written' + cc('formálně, hlavně psaně'), 'the woman <b>with whom</b> I work, the house <b>in which</b> I grew up' + cc('totéž, ale formálně')]])
    + p('When you speak, put the preposition at the end. In formal writing put it before <b>whom</b> (people) or <b>which</b> (things). Never “with that” or “with who I work”.', 'Když mluvíš, dej předložku na konec. Ve formálním textu ji dej před whom (lidé) nebo which (věci). Nikdy „with that“.')
    + p('With time and reason you need no special word: <b>the day</b> we met, <b>the last time</b> I saw him, <b>the reason</b> I’m calling. You can also say the reason <b>why</b>. For places use where: the town <b>where</b> I was born.', 'S časem a důvodem nepotřebuješ žádné zvláštní slovo: den, kdy jsme se poznali; naposledy, co jsem ho viděl; důvod, proč volám. U místa použij where.')
    + `<p>${exl('rel-whose-circle', 'Try it: who, whose, who’s, where')}</p>`
    + h('With commas: extra information', 'S čárkami: informace navíc')
    + p('Ask yourself: do I need this part to know <b>who</b> or <b>which</b>? In Czech there is always a comma before který. In English it changes the meaning.', 'Zeptej se: potřebuju tuhle část, abych věděl, o koho nebo o co jde? V češtině je před „který“ čárka vždycky. V angličtině mění význam.')
    + see(pair(['people', 'My brother *who*|*lives in Rome* …', 'one of my brothers'], ['person', 'My brother, *who*|*lives in Rome*, …', 'my only brother']), 'bez čárek říkám, který z bratrů. S čárkami mám jednoho a jen o něm něco přidávám.')
    + tbl(['', 'No commas', 'With commas'], [
      ['What it does' + cc('k čemu je'), 'tells us which one' + cc('říká, který'), 'adds something extra' + cc('něco přidává')],
      ['that', 'yes: the dog <b>that</b> bit me' + cc('ano'), 'no: Rex, <b>who</b> bit me, …' + cc('ne')],
      ['leave it out' + cc('vynechat'), 'yes, before a new subject: the film <b>(that) we saw</b>' + cc('ano, před novým podmětem'), 'never' + cc('nikdy')],
      ['Example' + cc('příklad'), 'The hotel <b>we stayed at</b> was full.' + cc('Hotel, kde jsme bydleli, byl plný.'), 'The Grand Hotel, <b>which is by the river</b>, was full.' + cc('Grand Hotel, který je u řeky, byl plný.')]])
    + h('Which was a pity: which for the whole sentence', 'Which was a pity: which pro celou větu')
    + see(blocks([['The whole sentence before the comma', ['!She passed,', 'which', 'was great.']], ['Wrong', ['She passed,', '!what', 'was great.']]]), 'which = to, že zkoušku udělala. V češtině „což“, v angličtině nikdy what.')
    + p('Czech <b>což</b> is <b>which</b> after a comma, never what: He forgot my birthday, <b>which</b> made me sad.', 'České „což“ je which po čárce, nikdy what: Zapomněl na moje narozeniny, což mě mrzelo.')
    + h('All of whom, some of which', 'All of whom, some of which')
    + p(`Two sentences: I have three sons. <b>All of them</b> play chess. One sentence: I have three sons, <b>all of whom</b> play chess. People: <b>of whom</b>, things: <b>of which</b>. It works with all, most, many, some, both, none, one. This is mostly for writing. ${exl('rel-extra-quiz', 'Practise: extra information')}`, 'Dvě věty: Mám tři syny. Všichni hrají šachy. Jedna věta: Mám tři syny, kteří všichni hrají šachy. Lidé: of whom, věci: of which. Je to hlavně pro psaní.'),

  'Comparatives and superlatives': () => h('How much bigger? Much, a bit, no, any', 'O kolik větší? Much, a bit, no, any')
    + see(scale([['much bigger', 95, 'a lot, far'], ['a bit bigger', 35, 'a little'], ['no bigger', 0, 'not more']]), 'much, a lot, far = o hodně. A bit, a little, slightly = o trochu. No bigger = o nic větší.')
    + plainTbl(['Example', 'Česky'], [
      ['This one is <b>far better</b>.', 'Tenhle je mnohem lepší.'],
      ['Can you speak <b>a little more slowly</b>?', 'Můžeš mluvit trochu pomaleji?'],
      ['The new flat is <b>no bigger</b>. / It <b>isn’t any bigger</b>.', 'Nový byt není o nic větší.'],
      ['Do you feel <b>any better</b>?', 'Je ti aspoň trochu líp?'],
      ['I can’t wait <b>any longer</b>.', 'Už nemůžu čekat ani chvíli.']])
    + p('Very goes with the basic form only: <b>very big</b>, but <b>much bigger</b>.', 'Very patří jen k základnímu tvaru: very big, ale much bigger.')
    + h('Better and better, the sooner the better', 'Better and better, the sooner the better: čím dál, tím…')
    + see(pair(['coins', '*more and more*|*expensive*', 'it doesn’t stop'], ['clock', '*The sooner*,|*the better*.', 'come early']), 'more and more = čím dál dražší. The sooner, the better = čím dřív, tím líp.')
    + tbl(['Pattern', 'Example'], [
      ['short word: -er and -er', 'It’s getting <b>colder and colder</b>.' + cc('Je čím dál větší zima.')],
      ['long word: more and more', 'Flats are <b>more and more expensive</b>.' + cc('Byty jsou čím dál dražší.')],
      ['the … the …', '<b>The more</b> you read, <b>the more</b> you know. <b>The older</b> he gets, <b>the quieter</b> he is.' + cc('Čím víc čteš, tím víc víš. Čím je starší, tím je tišší.')]])
    + p('Look at the order in the last one: first <b>the</b> + comparative, then the person and the verb.', 'Všimni si pořádku slov: nejdřív the + druhý stupeň, potom osoba a sloveso.')
    + p('One more pair: <b>older</b> for everything. <b>Elder</b> only for people in a family and only before the noun: my <b>elder sister</b>. But: She’s <b>older</b> than me.', 'Ještě jedna dvojice: older použiješ všude. Elder jen o lidech v rodině a jen před podstatným jménem: my elder sister. Ale: She’s older than me.')
    + `<p>${exl('cmp-the-the-quiz', 'Practise: much better, the sooner the better')}</p>`
    + h('As … as, not as … as, twice as … as', 'As … as: stejně jako')
    + tbl(['Meaning', 'Example'], [
      ['the same' + cc('stejně'), 'He’s <b>as tall as</b> his dad.' + cc('Je vysoký jako jeho táta.')],
      ['less' + cc('méně'), 'It’s <b>not as hard as</b> it looks. (= it’s easier)' + cc('Není to tak těžké, jak to vypadá.')],
      ['how much, how many' + cc('kolik'), 'I don’t have <b>as much time as</b> you.' + cc('Nemám tolik času jako ty.')],
      ['two, three times' + cc('dvakrát, třikrát'), 'It costs <b>twice as much as</b> last year.' + cc('Stojí to dvakrát tolik co loni.')],
      ['the best I can' + cc('jak nejvíc to jde'), 'Come <b>as soon as you can</b>.' + cc('Přijď co nejdřív.')]])
    + p(`In a negative you can also say not <b>so</b> … as. The word <b>same</b> takes as too: <b>the same as</b> mine, not “the same like”. ${exl('cmp-as-as-write', 'Say it another way with as … as')}`, 'V záporu můžeš říct i not so … as. I same má as: the same as mine, ne „the same like“.')
    + h('Than me, or than I am?', 'Than me, nebo than I am?')
    + p('Both are right: She’s taller <b>than me</b>. She’s taller <b>than I am</b>. The same after as: as fast <b>as him</b>, as fast <b>as he can</b>. If you stop after the pronoun, say me, him, her, us, them.', 'Obojí je správně. Když za zájmenem věta končí, řekni me, him, her, us, them. Když pokračuje sloveso, I, he, she, we, they.'),
});
