module.exports = {
  name: 'Participle clauses', cz: 'Participiální vazby', grammar: true, section: 'Grammar',
  ids: ['participle-clauses-match', 'participle-clauses-quiz', 'c1-participle-clauses', 'pcl-form-circle', 'pcl-reduced-gap', 'pcl-dangling-quiz', 'pcl-join-write', 'pcl-build-order'],
  intro: 'Two sentences about the same person can become one: I missed the bus, so I walked → Having missed the bus, I walked. The first part has no subject and no tense. It is short, elegant and typical of good written English.',
  czIntro: 'Ze dvou vět o stejné osobě se dá udělat jedna: I missed the bus, so I walked → Having missed the bus, I walked. První část nemá podmět ani čas. Je krátká, elegantní a typická pro dobrou psanou angličtinu. Česky ji většinou přeložíš větou s „když“ nebo „protože“.',
  chart: ({ czs, tbl, plainTbl }) => `<h2>Chart: the four forms</h2>${czs('Tabulka: čtyři tvary')}
${tbl(['Form', 'When', 'Example'], [
    ['-ing', 'active, at about the same time', '<b>Feeling cold</b>, she closed the window.'],
    ['past participle', 'passive: it was done to the subject', '<b>Built on sand</b>, the house began to lean.'],
    ['having + past participle', 'active, and clearly earlier', '<b>Having sold the car</b>, he bought a bike.'],
    ['having been + past participle', 'passive, and clearly earlier', '<b>Having been bitten once</b>, he is afraid of dogs.'],
  ])}
<p>The clause itself doesn’t say when it happened. The main verb does that: Feeling cold, she <b>closed</b> the window. Feeling cold, she always <b>closes</b> the window.</p>${czs('Sama vazba neříká, kdy se to stalo. Čas ukazuje až hlavní sloveso.')}
<h2>What it can mean</h2>${czs('Co může vyjadřovat')}
${plainTbl(['Full sentence', 'Participle clause'], [
    ['Because I didn’t have an umbrella, I got wet.', '<b>Not having an umbrella</b>, I got wet.'],
    ['After he had locked the shop, he went home.', '<b>Having locked the shop</b>, he went home.'],
    ['If it is kept in a fridge, the cheese lasts a month.', '<b>Kept in a fridge</b>, the cheese lasts a month.'],
    ['The river flooded the cellar and ruined our wine.', 'The river flooded the cellar, <b>ruining our wine</b>.'],
  ])}
<p>The last one shows a result, so it stands at the end, after a comma. For a negative put <b>not</b> at the very beginning.</p>${czs('Poslední věta ukazuje následek, proto stojí na konci za čárkou. V záporu dej not úplně na začátek.')}
<h2>Whose clause is it?</h2>${czs('Komu ta vazba patří?')}
<p>The clause belongs to the subject of the main sentence. That is the one rule you must not break. <b>Opening the fridge, a smell hit me</b> says that the smell opened the fridge. Better: <b>Opening the fridge, I noticed a smell.</b></p>${czs('Vazba patří k podmětu hlavní věty. To je jediné pravidlo, které nesmíš porušit. „Opening the fridge, a smell hit me“ říká, že ledničku otevřel ten zápach.')}
<p>Two different people? Use <b>with</b> or a normal sentence: She sang <b>with everyone watching her</b>.</p>${czs('Dvě různé osoby? Použij with nebo obyčejnou větu: She sang with everyone watching her.')}
<h2>After before, after, without, on</h2>${czs('Po before, after, without, on')}
<p>These words are followed by the -ing form: <b>before leaving</b>, <b>after reading</b> the letter, <b>without asking</b>, <b>on hearing</b> the news (= as soon as I heard it, formal).</p>${czs('Po těchto slovech je tvar -ing. On hearing the news je formální a znamená „jakmile jsem tu zprávu slyšel“.')}
<h2>Shorter relative clauses</h2>${czs('Zkrácené vztažné věty')}
${plainTbl(['With who, which', 'Shorter'], [
    ['the boy who is waiting outside', 'the boy <b>waiting</b> outside'],
    ['anyone who wants a refund', 'anyone <b>wanting</b> a refund'],
    ['the cakes which were left on the table', 'the cakes <b>left</b> on the table'],
  ])}
<p>Active: -ing. Passive: past participle. This works also when the full verb is not continuous: people <b>who live</b> here → people <b>living</b> here.</p>${czs('Činný rod: -ing, trpný rod: příčestí minulé. Funguje to, i když celé sloveso není průběhové: people who live here → people living here.')}`,
  steps: [
    ['1. Zkontroluj podmět', ['Obě věty musí být o stejné osobě nebo věci. I missed the bus. I walked. To jde spojit.']],
    ['2. Vyškrtni podmět a spojku', ['Because I didn’t know him → Not knowing him. Zmizí because, I i didn’t, zůstane not.']],
    ['3. Vyber tvar', ['Dělá to sám podmět: -ing. Někdo to dělá jemu: příčestí minulé (built, asked, invited). Stalo se to dřív: having + příčestí minulé.']],
    ['4. Proč to není přechodník', ['Význam je podobný jako „neznaje ho“ nebo „ztrativ klíče“, ale česky to zní starobyle. Anglicky je to běžné v knihách, zprávách a e-mailech, v řeči méně.']],
  ],
  faq: [
    ['Knowing or having known?', 'Usually the -ing form is enough. Use having + past participle when the first action was finished before the second one and you want to make that clear: Having eaten, we left.', 'Knowing, nebo having known?', 'Většinou stačí tvar -ing. Having + příčestí minulé použij, když první děj skončil dřív a chceš to zdůraznit: Having eaten, we left.'],
    ['Do people use participle clauses in speaking?', 'Not much at the beginning of a sentence. In conversation we say: I didn’t know anyone, so I left. The short relative clause (the man sitting there) is common everywhere.', 'Používají se tyto vazby v řeči?', 'Na začátku věty málo. V rozhovoru řekneme: I didn’t know anyone, so I left. Zkrácená vztažná věta (the man sitting there) je běžná všude.'],
    ['Where does not go?', 'Before the participle: not knowing, not having seen.', 'Kam patří not?', 'Před participium: not knowing, not having seen.'],
  ],
  mistakes: ['Walking home, my phone rang → While I was walking home, my phone rang', 'Don’t knowing the way, we asked a policeman → Not knowing the way, we asked a policeman', 'Writing in Latin, the book is hard to read → Written in Latin, the book is hard to read', 'After have lunch, we went out → After having lunch, we went out', 'The people invite to the party → The people invited to the party'],
  links: ['Relative clauses', 'Passive voice', 'Linking words', 'Verbs with -ing or to'],
  glyph: (Y) => `<path d="M8 13h8M8 23h8"/><path d="M16 13c5 0 4 5 8 5M16 23c5 0 4-5 8-5" stroke="${Y}"/><path d="M24 18h5"/>`,
  worksheet: { gapHead: 'Write the right form: doing, done, having done.', rule: 'Active: -ing (Feeling cold, she…). Passive: past participle (Built in 1900, it…). Earlier: having + past participle. Not goes first. The clause belongs to the subject of the main sentence.',
    gaps: [['Not ___ (know) the code, I couldn’t open the door.', 'C1'], ['Having ___ (spend) all his money, he walked home.', 'C1'], ['___ (paint) white, the room looks bigger.', 'C1'], ['The girl ___ (wear) the red coat is my niece.', 'C1'], ['The letters ___ (find) in the attic were from my grandfather.', 'C1'], ['She walked past without ___ (look) at me.', 'B2'], ['The wall fell down, ___ (block) the street.', 'C1']],
    choices: [['___ the film before, I knew the ending.', ['Having seen', 'Seen', 'Have seen'], 'C1'], ['Opening the letter, ___.', ['she smiled', 'a photo fell out', 'there was a photo'], 'C1'], ['___ by a famous chef, the soup was still awful.', ['Made', 'Making', 'Having made'], 'C1'], ['Passengers ___ to Oslo should go to gate 4.', ['travelling', 'travelled', 'are travelling'], 'C1'], ['On ___ the news, he sat down.', ['hearing', 'hear', 'heard'], 'C1']] },
};
