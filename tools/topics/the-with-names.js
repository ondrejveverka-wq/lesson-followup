module.exports = {
  name: 'The with names', cz: 'Člen the u názvů a jmen', grammar: true, section: 'Grammar',
  ids: ['tn-the-circle', 'tn-city-quiz', 'tn-trip-dialogue', 'tn-fix-write'],
  also: ['a-an-sort'],
  intro: 'Most names have no the: Italy, Prague, Mount Everest. Use the with rivers, seas, plural names, and names with Republic, Kingdom or States: the Danube, the Alps, the USA.',
  czIntro: 'Většina jmen je bez the: Italy, Prague, Mount Everest. The mají řeky, moře, názvy v množném čísle a názvy se slovy Republic, Kingdom nebo States: the Danube, the Alps, the USA.',
  chart: ({ czs, tbl, plainTbl }) => `<h2>Chart: on the map</h2>${czs('Tabulka: na mapě')}
${tbl(['', 'No the', 'The'], [
    ['Countries', 'Poland, Austria, Japan', '<b>the</b> Czech Republic, <b>the</b> UK, <b>the</b> USA, <b>the</b> Netherlands'],
    ['Cities, continents', 'Brno, London, Europe', ''],
    ['Water', 'Lake Geneva', '<b>the</b> Elbe, <b>the</b> Baltic Sea, <b>the</b> Pacific'],
    ['Mountains', 'Sněžka, Mont Blanc', '<b>the</b> Alps, <b>the</b> Tatras'],
    ['Islands', 'Malta, Cyprus', '<b>the</b> Canary Islands'],
    ['Deserts', '', '<b>the</b> Sahara'],
    ['North, south', 'northern Italy', '<b>the</b> north of Italy'],
  ])}
<p>A quick test: is the name <b>plural</b>, or is there a normal word in it, such as <b>republic</b> or <b>kingdom</b>? Then it has the. That is why we say <b>Czechia</b>, but <b>the Czech Republic</b>.</p>${czs('Rychlá pomůcka: je název v množném čísle, nebo je v něm obyčejné slovo jako republic či kingdom? Pak má the. Proto Czechia, ale the Czech Republic.')}
<h2>In the city</h2>${czs('Ve městě')}
${tbl(['', 'No the', 'The'], [
    ['Streets, squares, parks', 'Oxford Street, Wenceslas Square, Hyde Park', ''],
    ['Airports, stations', 'Prague Airport, Victoria Station', ''],
    ['Hotels, cinemas, museums', '', '<b>the</b> Hilton, <b>the</b> National Museum'],
    ['Names with of', '', '<b>the</b> Tower of London, <b>the</b> University of Leeds'],
    ['Universities, castles', 'Leeds University, Prague Castle', ''],
    ['Shops and cafés with ’s', 'McDonald’s, Joe’s Café', ''],
  ])}
<p>When the first word is the name of a town or a person, there is usually no the: <b>Prague</b> Castle, <b>Charles</b> Bridge.</p>${czs('Když je první slovo jméno města nebo člověka, the tam většinou není: Prague Castle, Charles Bridge.')}
<h2>People</h2>${czs('Lidé')}
${plainTbl(['Say', 'Not'], [
    ['Mr Novák, Doctor Malá, Aunt Jana', 'the Mr Novák'],
    ['<b>the</b> Nováks (= the whole family)', 'Nováks'],
    ['<b>the</b> doctor (no name)', 'doctor is here'],
  ])}
<h2>Organisations and newspapers</h2>${czs('Organizace a noviny')}
<p>Many have the: <b>the</b> EU, <b>the</b> BBC, <b>the</b> Red Cross, <b>the</b> Financial Times. Companies usually do not: Škoda, Google, Sony.</p>${czs('Mnohé mají the: the EU, the BBC, the Red Cross, the Financial Times. Firmy většinou ne: Škoda, Google, Sony.')}`,
  steps: [
    ['1. Začni bez the', ['Jméno samo ukazuje, o co jde, the proto většinou nepotřebuje: Prague, Eva, Austria.']],
    ['2. Přidej the, když teče nebo je toho víc', ['Voda, která teče nebo je velká: the Vltava, the Atlantic. Víc kusů: the Alps, the Canary Islands, the Netherlands.', 'Jezero a jedna hora jsou bez the: Lake Lipno, Mount Everest.']],
    ['3. Republic, Kingdom, States, of', ['The Czech Republic, the United Kingdom, the United States, the Bank of England.']],
    ['4. Ve městě', ['Ulice a náměstí bez the, hotely a muzea s the.']],
  ],
  faq: [
    ['Do I say Czechia or the Czech Republic?', 'Both are official. Czechia is the short name and has no the, the Czech Republic is the long one.', 'Czechia, nebo the Czech Republic?', 'Oba názvy jsou oficiální. Czechia je krátký a je bez the, the Czech Republic je dlouhý.'],
    ['Why do maps leave out the?', 'Maps and signs save space. In a sentence put it back: We swam in the Danube.', 'Proč na mapě the není?', 'Mapy a cedule šetří místem. Ve větě ho vrať: We swam in the Danube.'],
    ['Is it the Moravia?', 'No. Regions are mostly like countries: Moravia, Bohemia, Tuscany.', 'Říká se the Moravia?', 'Ne. Oblasti se většinou chovají jako země: Moravia, Bohemia, Tuscany.'],
  ],
  mistakes: ['the Germany → Germany', 'in Netherlands → in the Netherlands', 'I’m from Czech Republic → I’m from the Czech Republic', 'the Lake Garda → Lake Garda', 'We crossed Danube → We crossed the Danube', 'the Mr Smith → Mr Smith', 'the Prague Castle → Prague Castle'],
  links: ['Articles', 'Countries & Nationalities', 'The UK and British English', 'Prepositions'],
  glyph: (Y) => `<path d="M6 27l8-14 5 8 3-5 8 11z"/><circle cx="25" cy="10" r="3" stroke="${Y}"/>`,
  worksheet: { gapHead: 'Write the, or x when nothing is missing.', rule: 'No the: most countries, cities, lakes, one mountain, streets. The: rivers, seas, deserts, plural names (the Alps), names with Republic, Kingdom, States or of.',
    gaps: [['We’re flying to ___ Portugal.', 'A2'], ['My aunt lives in ___ USA.', 'A2'], ['Is ___ Nile longer than ___ Danube?', 'B1'], ['They have a cottage near ___ Lake Lipno.', 'B1'], ['Have you ever skied in ___ Alps?', 'A2'], ['Meet me in ___ Wenceslas Square.', 'B1'], ['He works for ___ BBC.', 'B1']],
    choices: [['I come from ___.', ['the Czech Republic', 'Czech Republic', 'a Czech Republic'], 'A2'], ['We visited ___.', ['Prague Castle', 'the Prague Castle', 'a Prague Castle'], 'B1'], ['___ is very deep.', ['The Pacific', 'Pacific', 'A Pacific'], 'B1'], ['Good morning, ___.', ['Doctor Malá', 'the Doctor Malá', 'a Doctor Malá'], 'A2'], ['She studied at ___.', ['the University of Leeds', 'University of Leeds', 'the Leeds of University'], 'B1']] },
};
