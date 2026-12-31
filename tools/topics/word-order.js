module.exports = {
  name: 'Word order', cz: 'Slovosled v anglické větě', grammar: true, section: 'Grammar',
  ids: ['wo-build-order', 'wo-place-time-order', 'wo-which-circle', 'wo-fix-write'],
  also: ['word-order', 'question-order'],
  intro: 'An English sentence keeps its order: who, verb, what, where, when. She drinks tea at work every morning. Keep the verb and its object together.',
  czIntro: 'Anglická věta má pevné pořadí: kdo, sloveso, co, kde, kdy. She drinks tea at work every morning. Mezi sloveso a předmět nic nevkládej.',
  chart: ({ czs, tbl, plainTbl }) => `<h2>Chart: who, verb, what, where, when</h2>${czs('Tabulka: kdo, sloveso, co, kde, kdy')}
${plainTbl(['Who', 'Verb', 'What', 'Where', 'When'], [
    ['I', '<b>met</b>', 'a friend', 'at the station', 'yesterday.'],
    ['She', '<b>drinks</b>', 'tea', 'at work', 'every day.'],
    ['We', '<b>are going</b>', '', 'to Brno', 'on Friday.'],
  ])}
<p>Czech can move the words, because the endings show who does what. In English the place in the sentence shows it: <b>The dog</b> bit <b>Petr</b> and <b>Petr</b> bit <b>the dog</b> are two very different stories.</p>${czs('Čeština může slova přesouvat, protože podle koncovek poznáš, kdo co dělá. V angličtině to ukazuje pořadí: The dog bit Petr (pes kousl Petra), Petr bit the dog (Petr kousl psa).')}
<h2>1. Verb and object stay together</h2>${czs('1. Sloveso a předmět zůstanou spolu')}
<p>I like <b>this song</b> very much. He speaks <b>English</b> well. The words very much, well or every day wait until after the object.</p>${czs('I like this song very much. He speaks English well. Slova very much, well nebo every day počkají až za předmět.')}
<h2>2. Place before time</h2>${czs('2. Místo před časem')}
<p>We’re going <b>to Prague</b> <b>on Saturday</b>. I’ve worked <b>here</b> <b>for two years</b>. In Czech the time often comes first, in English it is normally last.</p>${czs('We’re going to Prague on Saturday. V češtině bývá čas na začátku („v sobotu jedeme do Prahy“), v angličtině normálně až na konci.')}
<h2>3. Time can also start the sentence</h2>${czs('3. Čas může větu i začít')}
<p><b>On Saturday</b> we’re going to Prague. That is fine, but nothing else moves: the person still comes before the verb. <b>Yesterday Petr called me</b>, not “Yesterday called me Petr”.</p>${czs('On Saturday we’re going to Prague je v pořádku. Nic dalšího se ale neposouvá: osoba stojí pořád před slovesem. Yesterday Petr called me, ne „Yesterday called me Petr“.')}
<h2>4. Always, never and also go in the middle</h2>${czs('4. Always, never a also patří doprostřed')}
<p>Short words like always, usually, never, also and just stand before the main verb, but after am, is, are, was and were.</p>${czs('Krátká slova jako always, usually, never, also a just stojí před hlavním slovesem, ale za am, is, are, was a were.')}
${tbl(['', 'Example'], [
    ['before the verb', 'She <b>always</b> drinks tea.'],
    ['after be', 'He is <b>never</b> late.'],
    ['between two verbs', 'I have <b>never</b> been to Rome.'],
  ])}`,
  steps: [
    ['1. Začni tím, kdo to dělá', ['Osoba nebo věc, potom hned sloveso: Petr called me. My phone doesn’t work.', 'V češtině osobu vynecháš („Prší“, „Je pozdě“), v angličtině tam něco být musí: It’s raining. It’s late.']],
    ['2. Za sloveso hned předmět', ['Zeptej se „co?“ nebo „koho?“ a odpověď dej přímo za sloveso: I bought a flat.']],
    ['3. Kde a potom kdy', ['I bought a flat in Brno last year. Když vyprávíš, můžeš čas dát na začátek: Last year I bought a flat in Brno.']],
    ['4. Zkontroluj, co stojí mezi slovesem a předmětem', ['Nemělo by tam být nic. „I like very much coffee“ je český slovosled.']],
  ],
  faq: [
    ['Can I start a sentence with the place?', 'Yes, when you want to stress it: In Prague we stayed with friends. The rest keeps its order, person before verb.', 'Můžu začít větu místem?', 'Ano, když ho chceš zdůraznit: In Prague we stayed with friends. Zbytek drží pořadí, osoba je před slovesem.'],
    ['What if there are two times?', 'The more exact one usually comes first: at eight o’clock on Monday.', 'Co když mám dva časové údaje?', 'Přesnější bývá první: at eight o’clock on Monday (v pondělí v osm).'],
    ['Does the order change in questions?', 'Only at the beginning: the first helping verb goes before the person. Where did you meet him yesterday?', 'Mění se pořadí v otázce?', 'Jen na začátku: pomocné sloveso jde před osobu. Where did you meet him yesterday?'],
    ['Where do I put well?', 'After the object: She plays the piano well. With no object, after the verb: She sings well.', 'Kam patří well?', 'Za předmět: She plays the piano well. Když předmět chybí, tak za sloveso: She sings well.'],
  ],
  mistakes: ['I like very much this film → I like this film very much', 'She speaks well English → She speaks English well', 'Yesterday came my brother → My brother came yesterday', 'We were on Sunday at home → We were at home on Sunday', 'I go every day to work → I go to work every day', 'Is raining → It is raining', 'He is late always → He is always late'],
  links: ['Questions', 'How often?', 'Present simple', 'The verb be'],
  glyph: (Y) => `<path d="M6 13h7v10H6zM23 13h7v10h-7z"/><path d="M14.500 13h7v10h-7z" stroke="${Y}"/><path d="M9 28h17M23 25.500l3 2.500-3 2.500"/>`,
  worksheet: { gapHead: 'Put the words in brackets in the right order.', rule: 'Who + verb + what + where + when. Nothing goes between the verb and its object. Time can also start the sentence.',
    gaps: [['She ___ (coffee / drinks) every morning.', 'A1'], ['I like ___ (very much / your car).', 'A2'], ['We’re going ___ (tomorrow / to the cinema).', 'A2'], ['He speaks ___ (well / German).', 'A2'], ['Yesterday ___ (called / Eva) me.', 'A2'], ['They live ___ (in Brno / now).', 'A1']],
    choices: [['I met Tom ___.', ['at the station last night', 'last night at station the', 'at last night the station'], 'A2'], ['She ___ late.', ['is never', 'never is being', 'is being never'], 'A1'], ['On Friday ___ football.', ['we play', 'play we', 'plays we'], 'A1'], ['He opened ___.', ['the door slowly', 'slowly the door', 'the slowly door'], 'A2'], ['___ late. Let’s go home.', ['It’s', 'Is', 'There’s'], 'A1']] },
};
