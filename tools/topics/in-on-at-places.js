module.exports = {
  name: 'In, on, at: places', cz: 'In, on, at u míst', grammar: true, section: 'Grammar',
  match: /^In, on, at: places$/i, /* the road exercises of tools/roads carry the article's name */
  ids: ['inat-basic-circle', 'inat-na-quiz', 'inat-travel-circle', 'inat-point-circle', 'inat-top-gap', 'inat-fix-write'],
  seo: { title: 'In, on, at for places: rules, pictures and exercises', h1: 'In, on, at: places', desc: 'In the room, on the wall, at the bus stop. When to use in, on and at for places, why Czech “na” does not help, exercises and a free worksheet.' },
  intro: 'In means inside something: in the box, in Prague. On means on a surface: on the table, on the wall. At is a point where something happens or where people meet: at the bus stop, at a party.',
  czIntro: 'In znamená uvnitř: in the box, in Prague. On znamená na povrchu: on the table, on the wall. At je bod, kde se něco děje nebo kde se lidé potkávají: at the bus stop, at a party.',
  chart: ({ czs, tbl, pic, photoGrid }) => `<h2>Chart: in, on, at</h2>${czs('Tabulka: in, on, at')}
${pic('in-on-at')}
${tbl(['', 'Think of', 'Examples'], [
    ['<b>in</b>', 'inside a space', '<b>in</b> the kitchen, <b>in</b> my bag, <b>in</b> the garden, <b>in</b> the sea, <b>in</b> a village, <b>in</b> Brno'],
    ['<b>on</b>', 'a surface', '<b>on</b> the table, <b>on</b> the floor, <b>on</b> the wall, <b>on</b> the ceiling, <b>on</b> the beach'],
    ['<b>at</b>', 'a point', '<b>at</b> the door, <b>at</b> the bus stop, <b>at</b> the traffic lights, <b>at</b> my desk'],
  ])}
<p>The picture you have in your head decides. Somebody is <b>at</b> the door (they stand next to it). There’s a note <b>on</b> the door (it’s stuck to it).</p>${czs('Rozhoduje obrázek v hlavě. Somebody is at the door: někdo stojí u dveří. There’s a note on the door: na dveřích je nalepený vzkaz.')}
${photoGrid([
  ['keys', 'Keys lie on a wooden table', 'The keys are <b>on</b> the table.', 'Klíče jsou na stole.'],
  ['classroom', 'An empty classroom', 'There’s nobody <b>in</b> the classroom.', 'Ve třídě nikdo není.'],
  ['station', 'Trains at a big station', 'The trains are <b>at</b> the station.', 'Vlaky stojí na nádraží.'],
])}
<h2>Czech “na” is not always on</h2>${czs('České „na“ není vždycky on')}
${tbl(['Czech', 'English'], [
    ['<span lang="cs">na stole, na zdi</span>', '<b>on</b> the table, <b>on</b> the wall'],
    ['<span lang="cs">na koncertě, na večírku, na svatbě</span>', '<b>at</b> a concert, <b>at</b> a party, <b>at</b> a wedding'],
    ['<span lang="cs">na nádraží, na letišti, na zastávce</span>', '<b>at</b> the station, <b>at</b> the airport, <b>at</b> the bus stop'],
    ['<span lang="cs">na univerzitě</span>', '<b>at</b> university'],
    ['<span lang="cs">na obrázku, na fotce</span>', '<b>in</b> the picture, <b>in</b> the photo'],
    ['<span lang="cs">na nebi, na světě</span>', '<b>in</b> the sky, <b>in</b> the world'],
    ['<span lang="cs">na venkově</span>', '<b>in</b> the country'],
    ['<span lang="cs">ve druhém patře</span>', '<b>on</b> the second floor'],
  ])}
<h2>Home, work, school, hospital</h2>${czs('Doma, v práci, ve škole, v nemocnici')}
<p><b>at</b> home, <b>at</b> work, <b>at</b> school, <b>at</b> university, but <b>in</b> bed, <b>in</b> hospital, <b>in</b> prison. There is no the: I’m <b>at work</b>.</p>${czs('At home, at work, at school, at university, ale in bed (v posteli), in hospital (v nemocnici), in prison (ve vězení). Bez the: I’m at work.')}
<h2>In a taxi, on the bus</h2>${czs('V taxíku, v autobuse')}
${tbl(['', 'Example'], [
    ['<b>in</b>', 'a car, a taxi'],
    ['<b>on</b>', 'a bus, a train, a plane, a ship'],
    ['<b>on</b>', 'a bike, a motorbike, a horse'],
  ])}
<p>By bus and by car are explained in In, on, by: fixed phrases.</p>${czs('Spojení by bus a by car najdeš v článku In, on, by: fixed phrases.')}
<h2>One place, two pictures: in or at?</h2>${czs('Jedno místo, dva pohledy: in, nebo at?')}
<p>With buildings such as a restaurant or a supermarket, both are often possible. Use <b>at</b> when the place is a point or something happens there. Use <b>in</b> when you think about the building itself.</p>${czs('U budov (restaurace, supermarket) jde často obojí. At, když je místo jen bod nebo se tam něco koná. In, když myslíš na budovu samotnou.')}
${tbl(['at', 'in'], [
    ['I was <b>at</b> Eva’s. We played cards.', 'It’s cold <b>in</b> Eva’s house.'],
    ['The train stops <b>at</b> Kolín.', 'He lives <b>in</b> Kolín.'],
    ['Turn left <b>at</b> the bank.', 'There were ten people <b>in</b> the bank.'],
  ])}
<p>People’s places take at and ’s: <b>at the doctor’s</b>, <b>at the hairdresser’s</b>, <b>at my friend’s</b>.</p>${czs('U lidí je at a ’s: at the doctor’s (u doktora), at the hairdresser’s (u kadeřníka), at my friend’s (u kamaráda).')}
<h2>Top, corner, left, front</h2>${czs('Nahoře, v rohu, vlevo, vepředu')}
${tbl(['', 'Examples'], [
    ['<b>at</b>', '<b>at</b> the top, <b>at</b> the bottom, <b>at</b> the end of the street'],
    ['<b>on</b>', '<b>on</b> the left, <b>on</b> the right, <b>on</b> the way home'],
    ['<b>on</b>', '<b>on</b> a list, <b>on</b> the menu, <b>on</b> a map, <b>on</b> page ten, <b>on</b> a website'],
    ['<b>in</b> or <b>on</b>', '<b>in</b> the corner of a room, but <b>on</b> (or <b>at</b>) the corner of a street'],
    ['<b>in</b> or <b>at</b>', '<b>in</b> the front or back of a car, but <b>at</b> the front or back of a cinema, a building, a group'],
  ])}
<p>A place next to a river, a road or the sea is <b>on</b> it: Prague is <b>on</b> the Vltava.</p>${czs('Místo u řeky, silnice nebo moře: on. Prague is on the Vltava.')}`,
  steps: [
    ['1. Je to uvnitř?', ['Ano: in. V krabici, v pokoji, ve městě, v zemi.']],
    ['2. Je to na povrchu?', ['Ano: on. Na stole, na zdi, na podlaze, v patře (on the first floor).']],
    ['3. Je to jen bod nebo akce?', ['Ano: at. Na zastávce, u dveří, na semaforech, na koncertě, na večírku.']],
    ['4. Několik spojení se nauč celých', ['At home, at work, in bed, in hospital, on the bus, in a car, in the photo.']],
  ],
  faq: [
    ['Is it in school or at school?', 'In British English we usually say at school: My son is at school. Americans often say in school.', 'Je správně in school, nebo at school?', 'V britské angličtině se obvykle říká at school. Američané často říkají in school.'],
    ['Is it arrive in or arrive at?', 'Arrive in a town or a country: We arrived in Vienna. Arrive at other places: We arrived at the hotel. Never arrive to. And home has no preposition: We arrived home.', 'Arrive in, nebo arrive at?', 'Do města a země arrive in: We arrived in Vienna. Jinam arrive at: at the hotel. Nikdy arrive to. A home je bez předložky: We arrived home.'],
    ['What is the difference between in the sea and on the sea?', 'You swim in the sea. A town is on the coast, or by the sea.', 'Jak je to s mořem?', 'Plaveš in the sea. Město leží on the coast nebo by the sea.'],
  ],
  mistakes: ['on the picture → in the picture', 'in the second floor → on the second floor', 'on a concert → at a concert', 'in work → at work', 'on the bus stop → at the bus stop', 'in the bus → on the bus'],
  links: ['Prepositions', 'In, on, by: fixed phrases', 'Dependent prepositions', 'The with names'],
  glyph: (Y) => `<rect x="9" y="17" width="18" height="11" rx="2"/><circle cx="18" cy="11" r="3" fill="${Y}" stroke="none"/><circle cx="18" cy="22.500" r="2" fill="${Y}" stroke="none"/>`,
  worksheet: { gapHead: 'Write in, on or at.', rule: 'in = inside (in the room, in Prague). on = on a surface (on the wall, on the second floor). at = a point or an event (at the bus stop, at a party).',
    gaps: [['Your jacket is ___ the chair.', 'A2'], ['There’s some juice ___ the fridge.', 'A2'], ['Let’s meet ___ the bus stop.', 'A2'], ['I was ___ a wedding on Saturday.', 'B1'], ['We live ___ the fourth floor.', 'B1'], ['Is that you ___ this photo?', 'B1']],
    choices: [['She isn’t ___ work today.', ['at', 'in', 'on'], 'A2'], ['I read a book ___ the train.', ['on', 'at', 'to'], 'A2'], ['The café is ___ the end of the street.', ['at', 'in', 'on'], 'B1'], ['Turn right ___ the traffic lights.', ['at', 'in', 'to'], 'B1'], ['They came ___ a taxi.', ['in', 'on', 'at'], 'A2']] },
};
