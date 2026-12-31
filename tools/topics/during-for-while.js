module.exports = {
  name: 'During, for, while, by, until', cz: 'Během, po dobu, zatímco, do', grammar: true, section: 'Grammar',
  ids: ['dw-choose-circle', 'dw-by-until-quiz', 'dw-word-gap', 'dw-fix-write'],
  also: ['pp-for-since', 'for-since-sort'],
  intro: 'During + noun says when. For + a length of time says how long. While + person + verb. By = not later than. Until = up to that moment.',
  czIntro: 'During + podstatné jméno (kdy). For + délka času (jak dlouho). While + osoba + sloveso. By = nejpozději do. Until = až do té chvíle.',
  chart: ({ czs, tbl, plainTbl }) => `<h2>Chart: during, for, while</h2>${czs('Tabulka: during, for, while')}
${tbl(['Word', 'What comes next', 'Example'], [
    ['during <span lang="cs">během</span>', 'a noun: the film, the night', 'I fell asleep <b>during the lesson</b>.'],
    ['for <span lang="cs">(po dobu)</span>', 'a length: an hour, two weeks', 'I slept <b>for an hour</b>.'],
    ['while <span lang="cs">zatímco, když</span>', 'person + verb', 'I fell asleep <b>while I was reading</b>.'],
  ])}
<p>Ask a question. <b>When?</b> During the night. <b>How long?</b> For three hours. So “during three hours” is a mistake.</p>${czs('Zeptej se. Kdy? During the night. Jak dlouho? For three hours. „During three hours“ je proto chyba, i když česky řekneš „během tří hodin“.')}
<h2>By or until? Two kinds of “do”</h2>${czs('By, nebo until? Dvojí „do“')}
${tbl(['', 'Until', 'By'], [
    ['Meaning', 'it goes on and then stops', 'it happens once, not later than this'],
    ['Česky', '<span lang="cs">(až) do, dokud</span>', '<span lang="cs">(nejpozději) do</span>'],
    ['Example', 'I’m at work <b>until</b> five.', 'I’ll be home <b>by</b> five.'],
    ['Typical verbs', 'wait, stay, work, sleep, be open', 'finish, send, pay, arrive, be back'],
  ])}
<p>A test: if you can add <b>at the latest</b>, use <b>by</b>. Send it by Friday, at the latest. In normal talk you can also say <b>till</b> for until.</p>${czs('Pomůcka: když můžeš přidat „nejpozději“, použij by: Send it by Friday. Místo until uslyšíš i kratší till.')}
<h2>Not until = až</h2>${czs('Not until = až')}
<p>The shop <b>doesn’t open until</b> ten. <span lang="cs">Obchod otevírá až v deset.</span> I <b>didn’t get home until</b> midnight. <span lang="cs">Domů jsem se dostal až o půlnoci.</span></p>
<h2>By the time</h2>${czs('By the time')}
<p><b>By the time</b> means “než”. By the time you read this, I’ll be on the plane. By the time we arrived, everybody had left.</p>${czs('By the time = „než“, „v době, kdy už“. Než si to přečteš, budu v letadle. Než jsme přišli, všichni už odešli.')}
<h2>No will after while and until</h2>${czs('Po while a until žádné will')}
<p>We’ll wait until you <b>come</b>. I’ll cook while you <b>are</b> at the gym. The meaning is future, the verb is present.</p>${czs('We’ll wait until you come (než přijdeš). Mluvíme o budoucnosti, ale po until a while je přítomný čas.')}`,
  steps: [
    ['1. Co je za tím slovem?', ['Věc (the film, dinner, the war): during. Číslo a čas (two hours, a week): for. Osoba a sloveso (I was, you are): while.']],
    ['2. „Do pátku“', ['Pracuju do pátku (pořád, pak konec) = until Friday. Dodělám to do pátku (jednou, nejpozději) = by Friday.']],
    ['3. „Až v deset“', ['Not … until: It doesn’t start until ten.']],
    ['4. Budoucnost', ['Until I come, while I’m there. Nikdy „until I will come“.']],
  ],
  faq: [
    ['Can I say in the night instead of during the night?', 'Yes, with parts of the day and seasons both work: in the summer, during the summer.', 'Můžu místo during the night říct in the night?', 'Ano, u částí dne a ročních období jde obojí: in the summer i during the summer.'],
    ['What is the difference between for and since?', 'For gives the length (for two years), since gives the start (since 2024).', 'Jaký je rozdíl mezi for a since?', 'For udává délku (for two years), since začátek (since 2024).'],
    ['Is Friday included in by Friday?', 'Yes. On Friday it is still in time.', 'Patří pátek do by Friday?', 'Ano. V pátek je to ještě včas.'],
    ['Can while mean something else?', 'Yes, in writing it can also compare two things: Tom is quiet, while his brother never stops talking.', 'Může while znamenat i něco jiného?', 'Ano, může stavět proti sobě dvě věci: Tom is quiet, while his brother never stops talking (kdežto).'],
  ],
  mistakes: ['during two hours → for two hours', 'during I was sleeping → while I was sleeping', 'while the lesson → during the lesson', 'Finish it until Friday → Finish it by Friday', 'I’ll wait by six → I’ll wait until six', 'until you will come → until you come', 'I came home until midnight → I didn’t come home until midnight'],
  links: ['Prepositions', 'Past continuous', 'Present perfect', 'Telling the time'],
  glyph: (Y) => `<path d="M7 18h22M7 13v10M29 13v10"/><path d="M12 18h12" stroke="${Y}" stroke-width="5"/>`,
  worksheet: { gapHead: 'Write during, for, while, by or until.', rule: 'during + noun (when?), for + a length of time (how long?), while + person + verb. by = not later than, until = it goes on up to that time.',
    gaps: [['We were in Spain ___ ten days.', 'B1'], ['He fell asleep ___ the film.', 'B1'], ['Somebody called ___ you were out.', 'B1'], ['Please pay ___ Friday at the latest.', 'B1'], ['I waited ___ midnight, but she didn’t come.', 'B1'], ['___ the time I got up, it was noon.', 'B1'], ['Don’t talk ___ the test.', 'B1']],
    choices: [['The bank is open ___ five.', ['until', 'by', 'during'], 'B1'], ['Wait here until I ___ back.', ['come', 'will come', 'came'], 'B1'], ['It snowed ___ two days.', ['for', 'during', 'while'], 'B1'], ['___ I was in the shower, the postman came.', ['While', 'During', 'For'], 'B1'], ['I’ll be back ___ nine, not later.', ['by', 'until', 'for'], 'B1']] },
};
