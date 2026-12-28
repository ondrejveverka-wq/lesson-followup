module.exports = {
  name: 'Inversion and cleft sentences', cz: 'Zdůraznění: inverze a vytýkací vazby', grammar: true, section: 'Grammar',
  ids: ['inversion-quiz-c1', 'inversion-gap-c1', 'inversion-order-c1', 'c1-inversion', 'c1-inversion-quiz', 'cleft-gap-c1', 'c1-cleft-sentences'],
  intro: 'Czech can put the important word almost anywhere in the sentence. English cannot, so it uses two tricks. Inversion: Never have I been so happy. Cleft sentences: What I need is a holiday. Both make one part of the sentence stand out.',
  czIntro: 'Čeština může důležité slovo posunout skoro kamkoli. Angličtina ne, a tak má dva triky. Inverzi: Never have I been so happy. A vytýkací vazby: What I need is a holiday. Obě zdůrazní jednu část věty.',
  chart: ({ czs, tbl, plainTbl }) => `<h2>Chart: inversion after negative words</h2>${czs('Tabulka: inverze po záporných výrazech')}
<p>When a negative or limiting expression starts the sentence, the word order is the same as in a question: <b>helping verb + person + verb</b>. It sounds formal or dramatic.</p>${czs('Když větu začíná záporný nebo omezující výraz, slovosled je stejný jako v otázce: pomocné sloveso + osoba + sloveso. Zní to formálně nebo dramaticky.')}
${plainTbl(['Normal', 'With inversion'], [
    ['I have never seen so much snow.', '<b>Never have I seen</b> so much snow.'],
    ['He rarely smiles.', '<b>Rarely does he smile.</b>'],
    ['We didn’t know the truth.', '<b>Little did we know</b> the truth.'],
    ['She not only sings, she also dances.', '<b>Not only does she sing</b>, but she also dances.'],
    ['You must not press this button.', '<b>Under no circumstances must you</b> press this button.'],
    ['I understood it only later.', '<b>Only later did I understand</b> it.'],
    ['I didn’t sleep until the storm was over.', '<b>Not until the storm was over did I sleep.</b>'],
  ])}
<p>No helping verb in the normal sentence? Add do, does or did, exactly as in a question: he smiles → <b>does he smile</b>.</p>${czs('Když v běžné větě není pomocné sloveso, přidej do, does nebo did jako v otázce.')}
<p>After <b>not until, only when, only after</b> the inversion comes in the second part, not right after the first words: Only when I read it again <b>did I understand</b>.</p>${czs('Po not until, only when, only after je inverze až ve druhé části věty: Only when I read it again did I understand.')}
<h2>No sooner … than, hardly … when</h2>${czs('No sooner … than, hardly … when (sotva)')}
<p>Two things happen one right after the other. The first one is usually in the past perfect: <b>No sooner had we sat down than</b> the lights went out. <b>Hardly had we sat down when</b> the lights went out.</p>${czs('Dvě věci těsně po sobě, první je obvykle v předminulém čase. No sooner má than, hardly má when: Sotva jsme si sedli, zhaslo světlo.')}
<h2>Fronting: place first</h2>${czs('Předsunutí: nejdřív místo')}
<p>In stories and descriptions a place can open the sentence. With verbs such as stand, lie, hang, come and go, the noun then moves behind the verb, without do or did. The same happens after <b>so</b> and <b>such</b>.</p>${czs('V příbězích a popisech může větu otevřít místo. U sloves jako stand, lie, hang, come a go se pak podstatné jméno přesune za sloveso, bez do a did. Totéž platí po so a such.')}
${plainTbl(['Normal', 'With fronting'], [
    ['An old oak stands behind the church.', 'Behind the church <b>stands an old oak</b>.'],
    ['The taxi is coming.', 'Here <b>comes the taxi</b>.'],
    ['The noise was so loud that we left.', '<b>So loud was the noise</b> that we left.'],
    ['The invoice is attached.', '<b>Attached is the invoice.</b>'],
  ])}
<p>With a pronoun the order stays normal: Here <b>it comes</b>.</p>${czs('Se zájmenem zůstává pořádek normální: Here it comes.')}
<h2>Conditionals without if</h2>${czs('Podmínkové věty bez if')}
${plainTbl(['With if', 'Without if'], [
    ['If you should need help, call me.', '<b>Should you need</b> help, call me.'],
    ['If I were you, I would wait.', '<b>Were I you</b>, I would wait.'],
    ['If I had known, I would have come.', '<b>Had I known</b>, I would have come.'],
  ])}
<p>These are formal. You will meet them in letters, contracts and speeches.</p>${czs('Tyto věty jsou formální. Potkáš je v dopisech, smlouvách a projevech.')}
<h2>Cleft sentences: it was … that</h2>${czs('Vytýkací vazby: it was … that')}
<p>One sentence is divided into two, and the important part comes after <b>it is / it was</b>. Czech does it with “To byl…, kdo”. Take the sentence <b>Tom lost the keys on Friday</b>:</p>${czs('Jedna věta se rozdělí na dvě a to důležité stojí hned za it is / it was. Česky: „Byl to Tom, kdo…“')}
${tbl(['Important', 'Cleft sentence'], [
    ['Tom', '<b>It was Tom who</b> lost the keys on Friday.'],
    ['the keys', '<b>It was the keys that</b> Tom lost on Friday.'],
    ['on Friday', '<b>It was on Friday that</b> Tom lost the keys.'],
  ])}
<p>For people use who or that, for everything else that. It stays singular: <b>It was</b> my parents who helped me.</p>${czs('U lidí who nebo that, jinak that. It was zůstává v jednotném čísle, i když následuje množné: It was my parents who helped me.')}
<h2>Cleft sentences: what … is</h2>${czs('Vytýkací vazby: what … is')}
${plainTbl(['Normal', 'With what or all'], [
    ['I need a holiday.', '<b>What I need is</b> a holiday.'],
    ['The noise annoys me.', '<b>What annoys me is</b> the noise.'],
    ['He complained.', '<b>What he did was</b> complain.'],
    ['I only want some sleep.', '<b>All I want is</b> some sleep.'],
    ['I called because I was worried.', '<b>The reason (why) I called was</b> that I was worried.'],
  ])}
<p>These are common in everyday speaking too: What I like about Brno is the people.</p>${czs('Tyto vazby jsou běžné i v každodenní řeči: What I like about Brno is the people (Na Brně se mi líbí hlavně lidé).')}`,
  steps: [
    ['1. Inverze: začni záporným výrazem', ['Never, rarely, seldom, not only, little, no sooner, hardly, under no circumstances, only later…']],
    ['2. Pokračuj jako v otázce', ['I have seen → have I seen. She knows → does she know. They went → did they go.', 'Pozor: žádný druhý zápor. Never have I seen, ne „Never haven’t I seen“.']],
    ['3. Vytýkací vazba: vyber, co je důležité', ['Osobu, věc, čas nebo místo dej za It was a pokračuj who nebo that.', 'Nebo začni What I need, What I like a za is dej to důležité.']],
    ['4. Používej s mírou', ['Jedna inverze v eseji zaujme. Pět působí nepřirozeně.']],
  ],
  faq: [
    ['Do people really say “Never have I…”?', 'In speaking rarely, unless they want to sound dramatic. You will meet it in speeches, books and news, and it helps in C1 exams.', 'Říkají lidé opravdu „Never have I…“?', 'V řeči málokdy, leda když chtějí znít dramaticky. Potkáš to v projevech, knihách a zprávách a hodí se to u zkoušek C1.'],
    ['Is there inversion after “never” in the middle of the sentence?', 'No. Only when never stands at the beginning: I have never seen it. Never have I seen it.', 'Je inverze i po „never“ uprostřed věty?', 'Ne. Jen když never stojí na začátku: I have never seen it. Never have I seen it.'],
    ['Do I invert after “only” every time?', 'No. If only belongs to the subject, the order is normal: Only Tom knows the answer.', 'Je inverze po „only“ vždy?', 'Ne. Když only patří k podmětu, slovosled je normální: Only Tom knows the answer.'],
    ['It was me or it was I?', 'In normal English: It was me who called. It was I who called is very formal.', 'It was me, nebo it was I?', 'V běžné angličtině: It was me who called. It was I who called je velmi formální.'],
  ],
  mistakes: ['Never I have seen it → Never have I seen it', 'Not only she sings → Not only does she sing', 'No sooner had I left when it rained → No sooner had I left than it rained', 'Only when did I arrive I saw it → Only when I arrived did I see it', 'What I need it is a break → What I need is a break', 'It were my friends who helped → It was my friends who helped'],
  links: ['Questions', 'Conditionals', 'Relative clauses', 'Past perfect'],
  glyph: (Y) => `<path d="M9 14h17l-4-4"/><path d="M27 22H10l4 4" stroke="${Y}"/>`,
  worksheet: { gapHead: 'Write one word.', rule: 'Negative word first + question order: Never have I seen it. No sooner … than, hardly … when. Cleft sentences: It was Tom who called. What I need is a break.',
    gaps: [['Never ___ I heard such a strange story.', 'C1'], ['Not only ___ he forget my name, but he also left early.', 'C1'], ['Hardly had the show begun ___ the microphone broke.', 'C1'], ['___ I known about the strike, I would have taken the car.', 'C1'], ['It was my sister ___ found the ring.', 'C1'], ['___ I love about autumn is the light.', 'C1'], ['All I want ___ a quiet evening.', 'C1']],
    choices: [['Rarely ___ late.', ['is she', 'she is', 'does she is'], 'C1'], ['No sooner had I closed my eyes ___ the alarm rang.', ['than', 'when', 'that'], 'C1'], ['Only after the exam ___ my mistake.', ['did I see', 'I saw', 'I did see'], 'C1'], ['Under no circumstances ___ this door.', ['should you open', 'you should open', 'you shouldn’t open'], 'C1'], ['It was in Vienna ___ they met.', ['that', 'which', 'what'], 'C1']] },
};
