module.exports = {
  name: 'Verbs with -ing or to', cz: 'Sloveso + -ing, nebo to', grammar: true, section: 'Grammar',
  ids: ['gerund-quiz', 'gerund-gap', 'mistake-14-choose', 'mistake-14-fix', 'ing-to-b2-quiz', 'ing-to-b2-gap', 'verb-patterns-c1-gap'],
  intro: 'When two verbs meet, the first one decides the form of the second: I enjoy cooking, but I want to cook. There is no perfect rule, but there are a few patterns that cover most of the verbs you use every day.',
  czIntro: 'Když se potkají dvě slovesa, první rozhoduje o tvaru druhého: I enjoy cooking, ale I want to cook. Dokonalé pravidlo neexistuje, ale několik vzorců pokryje většinu sloves, která používáš každý den.',
  chart: ({ czs, tbl, plainTbl }) => `<h2>Chart: which verbs take what</h2>${czs('Tabulka: které sloveso má co')}
${plainTbl(['+ -ing', '+ to + verb'], [
    ['enjoy, finish, stop, keep', 'want, would like, need, hope'],
    ['avoid, mind, miss, practise', 'decide, plan, agree, refuse'],
    ['suggest, recommend, consider, imagine', 'offer, promise, manage, afford'],
    ['admit, deny, risk, give up', 'learn, seem, arrange, tend'],
    ['I <b>enjoy cooking</b>. She <b>finished reading</b>.', 'I <b>want to cook</b>. She <b>decided to stay</b>.'],
  ])}
<p>A feeling for it: <b>to</b> often looks forward to something that comes later (want, plan, promise). <b>-ing</b> is often about something real or already happening (enjoy, finish, admit). It helps you guess, but it does not work every time.</p>${czs('Pomůcka: to často míří dopředu, k něčemu, co teprve bude (want, plan, promise). Tvar -ing je často o něčem, co už probíhá nebo se stalo (enjoy, finish, admit). Pomůže odhadnout, ale neplatí vždy.')}
<p><b>The negative:</b> put not before the second verb: She decided <b>not to</b> go. I enjoy <b>not having</b> a car.</p>${czs('Zápor: not patří před druhé sloveso: She decided not to go. I enjoy not having a car.')}
<h2>Always -ing: after a preposition</h2>${czs('Vždy -ing: po předložce')}
<p>After in, of, for, about, without, before, after and every other preposition the verb ends in -ing: I’m good <b>at drawing</b>. Thank you <b>for helping</b>. He left <b>without saying</b> goodbye.</p>${czs('Po každé předložce má sloveso tvar -ing: good at drawing, thank you for helping, without saying goodbye.')}
<p>Sometimes <b>to</b> is a preposition too. Then -ing follows: I look forward <b>to seeing</b> you. She is used <b>to working</b> at night.</p>${czs('Pozor, i to může být předložka. Pak následuje -ing: I look forward to seeing you. She is used to working at night.')}
<h2>No to: make, let, modal verbs</h2>${czs('Bez to: make, let a modální slovesa')}
<p>They <b>let</b> me <b>go</b>. It <b>made</b> me <b>laugh</b>. You <b>can go</b>. With help both are fine: He helped me (to) <b>carry</b> it.</p>${czs('Po make, let a modálních slovesech je holé sloveso: They let me go. It made me laugh. Po help jde obojí.')}
<p><b>Want somebody to do something:</b> My parents want me <b>to study</b>. Not “want that I study”. The same with ask, tell, expect and would like.</p>${czs('„Rodiče chtějí, abych studoval“ = My parents want me to study. Ne „want that I…“. Stejně ask, tell, expect a would like.')}
<h2>Both forms, two meanings</h2>${czs('Oba tvary, dva významy')}
${tbl(['', '-ing', 'to'], [
    ['remember', 'I <b>remember locking</b> it.<br><span lang="cs">Pamatuju si, že jsem zamkl.</span>', '<b>Remember to lock</b> it.<br><span lang="cs">Nezapomeň zamknout.</span>'],
    ['forget', 'I’ll never <b>forget winning</b> that match.<br><span lang="cs">Nikdy nezapomenu, jak jsme ten zápas vyhráli.</span>', 'I <b>forgot to call</b> her.<br><span lang="cs">Zapomněl jsem jí zavolat.</span>'],
    ['stop', 'He <b>stopped smoking</b>.<br><span lang="cs">Přestal kouřit.</span>', 'He <b>stopped to smoke</b>.<br><span lang="cs">Zastavil se, aby si zakouřil.</span>'],
    ['try', '<b>Try restarting</b> it.<br><span lang="cs">Zkus to restartovat, třeba to pomůže.</span>', 'I <b>tried to open</b> it.<br><span lang="cs">Snažil jsem se to otevřít.</span>'],
    ['regret', 'I <b>regret selling</b> it.<br><span lang="cs">Lituju, že jsem to prodal.</span>', 'We <b>regret to inform</b> you …<br><span lang="cs">S lítostí oznamujeme …</span>'],
  ])}
<h2>Both forms, the same meaning</h2>${czs('Oba tvary, stejný význam')}
<p>After <b>start, begin</b> and <b>continue</b> you can use both: It started <b>raining</b>. It started <b>to rain</b>. After <b>like, love</b> and <b>hate</b> both are usually fine too. But <b>would like</b> takes only to: I’d like <b>to go</b>.</p>${czs('Po start, begin a continue jde obojí. Po like, love a hate většinou také. Ale would like má jen to: I’d like to go.')}`,
  steps: [
    ['1. Podívej se na první sloveso', ['enjoy → -ing: I enjoy swimming. want → to: I want to swim.', 'Slovesa se uč rovnou ve dvojici: enjoy doing, decide to do.']],
    ['2. Je před slovesem předložka? Vždy -ing', ['interested in learning, tired of waiting, before going.']],
    ['3. Remember, stop, try: co chceš říct?', ['Remember doing = vzpomínka na minulost. Remember to do = úkol, který tě čeká.', 'Stop doing = přestat. Stop to do = zastavit se, abys něco udělal.']],
    ['4. „Navrhl, abychom šli“', ['Suggest nemá to: He suggested going, nebo He suggested that we go.']],
  ],
  faq: [
    ['Can I start a sentence with -ing?', 'Yes. The -ing form works like a noun: Swimming is good for your back. “To swim is good” is possible, but it sounds old or very formal.', 'Můžu začít větu tvarem -ing?', 'Ano. Tvar -ing funguje jako podstatné jméno: Swimming is good for your back. „To swim is good“ je možné, ale zní starobyle nebo velmi formálně.'],
    ['Is it “I like to read” or “I like reading”?', 'Both are correct. In British English I like reading is more common when you talk about what you enjoy.', 'Říká se „I like to read“, nebo „I like reading“?', 'Obojí je správně. Když mluvíš o tom, co tě baví, je v britské angličtině běžnější I like reading.'],
    ['Why is it “look forward to seeing” and not “to see”?', 'Because to is a preposition here, like in look forward to the weekend. After a preposition we use -ing.', 'Proč „look forward to seeing“, a ne „to see“?', 'Protože to je tady předložka, stejně jako v look forward to the weekend. Po předložce je -ing.'],
    ['How do I say why I came?', 'With to: I came to help. Not “for help you” or “for to help”.', 'Jak řeknu, proč jsem přišel?', 'S to: I came to help. Ne „for help you“ ani „for to help“.'],
  ],
  mistakes: ['I enjoy to cook → I enjoy cooking', 'I want that you come → I want you to come', 'He suggested to go → He suggested going', 'I look forward to see you → I look forward to seeing you', 'She made me to wait → She made me wait', 'I’m interested in learn Czech → I’m interested in learning Czech'],
  links: ['Used to', 'Modal verbs', 'Prepositions', 'Phrasal verbs'],
  glyph: (Y) => `<path d="M9 18h7M16 18l9-7M16 18l9 7"/><circle cx="27" cy="10" r="2.400" fill="${Y}" stroke="none"/><circle cx="27" cy="26" r="2.400" fill="${Y}" stroke="none"/>`,
  worksheet: { gapHead: 'Write the verb in brackets: -ing or to + verb.', rule: 'enjoy, finish, avoid, mind, suggest + -ing. want, decide, hope, promise, would like + to. After a preposition always -ing. After make and let no to.',
    gaps: [['We decided ___ at home because of the rain. (stay)', 'B1'], ['Have you finished ___ your room? (tidy)', 'B1'], ['He promised ___ me on Sunday. (call)', 'B1'], ['Thank you for ___ so quickly. (come)', 'B1'], ['I’d like ___ a table for two. (book)', 'A2'], ['She avoids ___ the lift. (use)', 'B1'], ['I’m looking forward to ___ you. (meet)', 'B1']],
    choices: [['Remember ___ your passport tomorrow!', ['to bring', 'bringing', 'bring'], 'B2'], ['My teacher wants ___ more.', ['me to read', 'that I read', 'me read'], 'B1'], ['Don’t let him ___ alone.', ['go', 'to go', 'going'], 'B1'], ['It was so funny that I couldn’t stop ___.', ['laughing', 'to laugh', 'laugh'], 'B1'], ['Tom suggested ___ a taxi.', ['taking', 'to take', 'take'], 'B1']] },
};
