module.exports = {
  name: 'Wishes', cz: 'Přací věty: I wish, if only', grammar: true, section: 'Grammar',
  ids: ['wish-gap', 'wish-quiz', 'b2-wish-if-only', 'unreal-past-c1-quiz'],
  intro: 'I wish I had more time does not talk about the past. It talks about now: you don’t have time and you are sorry about it. With wish and if only the verb goes one step back, and that step shows that it is not real.',
  czIntro: 'I wish I had more time nemluví o minulosti, ale o přítomnosti: čas nemáš a mrzí tě to. Po wish a if only se sloveso posune o jeden čas zpátky a právě ten posun ukazuje, že to není skutečnost.',
  chart: ({ czs, tbl, plainTbl }) => `<h2>Chart: one step back</h2>${czs('Tabulka: o jeden čas zpátky')}
${tbl(['I am sorry about', 'After wish / if only', 'Example'], [
    ['now', 'past simple', 'I wish I <b>knew</b> the answer.<br><span lang="cs">Kéž bych znal odpověď.</span>'],
    ['the past', 'had + past participle', 'I wish I <b>had asked</b> her.<br><span lang="cs">Kéž bych se jí byl zeptal.</span>'],
    ['ability', 'could', 'I wish I <b>could sing</b>.<br><span lang="cs">Kéž bych uměl zpívat.</span>'],
    ['somebody’s behaviour, something that should change', 'would', 'I wish he <b>would listen</b>.<br><span lang="cs">Kéž by konečně poslouchal.</span>'],
  ])}
<h2>Reality and wish</h2>${czs('Skutečnost a přání')}
${plainTbl(['It is true', 'You wish'], [
    ['I <b>don’t have</b> a garden.', 'I wish I <b>had</b> a garden.'],
    ['I <b>have to</b> work on Saturday.', 'I wish I <b>didn’t have to</b> work on Saturday.'],
    ['I <b>ate</b> too much cake.', 'I wish I <b>hadn’t eaten</b> so much cake.'],
    ['We <b>didn’t book</b> seats.', 'I wish we <b>had booked</b> seats.'],
    ['You <b>leave</b> the door open.', 'I wish you <b>wouldn’t leave</b> the door open.'],
  ])}
<p>Plus becomes minus, minus becomes plus, and the tense goes one step back.</p>${czs('Z kladné věty je záporná, ze záporné kladná a čas jde o krok zpátky.')}
<h2>Were or was?</h2>${czs('Were, nebo was?')}
<p>After I, he, she, it both are possible: I wish it <b>were</b> Friday. I wish it <b>was</b> Friday. Were is more formal, was is common in speaking.</p>${czs('Po I, he, she, it jde obojí: I wish it were Friday je formálnější, I wish it was Friday je běžné v řeči.')}
<h2>I wish … would</h2>${czs('I wish … would')}
<p>Use would when you want somebody or something else to change, often because it annoys you: I wish the neighbours <b>would turn</b> the music down. Do not use it about yourself: I wish I <b>could</b> sleep, not “I wish I would sleep”. And not for a state: I wish I <b>lived</b> closer.</p>${czs('Would použij, když chceš, aby se změnil někdo nebo něco jiného, často protože ti to vadí. O sobě ho nepoužívej: I wish I could sleep. Ani pro stav: I wish I lived closer.')}
<h2>If only</h2>${czs('If only')}
<p><b>If only</b> is the same as I wish, only stronger: <b>If only</b> I knew! <b>If only</b> we had left earlier!</p>${czs('If only znamená totéž co I wish, jen silněji: Kéž bych to věděl! Kdybychom tak byli odjeli dřív!')}
<h2>Wish or hope?</h2>${czs('Wish, nebo hope?')}
<p>If it can still come true, use <b>hope</b>: I <b>hope</b> you pass the exam. For good luck you can say wish + person + thing: I <b>wish you luck</b>. We <b>wish you a merry Christmas</b>.</p>${czs('Když se to ještě může splnit, použij hope: I hope you pass (Doufám, že to uděláš). Wish + osoba + věc je pro přání: I wish you luck.')}
<h2>More phrases with an unreal past</h2>${czs('Další spojení s „neskutečnou“ minulostí')}
${tbl(['', 'Example'], [
    ['it’s time', 'It’s (high) time you <b>tidied</b> your room.<br><span lang="cs">Je (nejvyšší) čas, aby sis uklidil pokoj.</span>'],
    ['suppose', 'Suppose you <b>won</b> a million. What would you do?<br><span lang="cs">Dejme tomu, že bys vyhrál milion.</span>'],
    ['as if', 'He talks as if he <b>were</b> my boss.<br><span lang="cs">Mluví, jako by byl můj šéf.</span>'],
  ])}
<h2>You’d better</h2>${czs('You’d better')}
<p><b>Had better</b> looks like the past too, but it is strong advice for now: You’<b>d better take</b> a warm coat. The verb has no to. Negative: You’<b>d better not</b> be late.</p>${czs('Had better vypadá jako minulost, ale je to důrazná rada pro teď: You’d better take a warm coat (Radši si vezmi teplý kabát). Sloveso je bez to. Zápor: You’d better not be late.')}`,
  steps: [
    ['1. Řekni si, jaká je skutečnost', ['I don’t speak Spanish. (teď) / I didn’t learn Spanish. (dřív)']],
    ['2. Teď, nebo dřív?', ['Teď: I wish I spoke Spanish.', 'Dřív: I wish I had learnt Spanish.']],
    ['3. Vadí ti, co dělá někdo jiný? Would', ['I wish you would stop. O sobě: I wish I could stop.']],
    ['4. Může se to splnit? Hope', ['I hope it stops raining tomorrow.']],
  ],
  faq: [
    ['Is it “I wish I was” or “I wish I were”?', 'Both are correct. Were is safer in formal writing and in exams.', 'Je správně „I wish I was“, nebo „I wish I were“?', 'Obojí. Ve formálním textu a u zkoušky je jistější were.'],
    ['Can I say “I wish I would have known”?', 'You will hear it, mostly in American English, but the standard form is I wish I had known.', 'Můžu říct „I wish I would have known“?', 'Uslyšíš to, hlavně v americké angličtině, ale spisovný tvar je I wish I had known.'],
    ['Why is it “It’s time we went” and not “we go”?', 'After it’s time + person we use the past, although we mean now. You can also say It’s time to go.', 'Proč „It’s time we went“, a ne „we go“?', 'Po it’s time + osoba je minulý čas, i když mluvíme o přítomnosti. Můžeš říct i It’s time to go.'],
    ['What does “I wish to speak to the manager” mean?', 'Here wish + to means want, but it is very formal.', 'Co znamená „I wish to speak to the manager“?', 'Wish + to tady znamená chtít, ale je to velmi formální.'],
  ],
  mistakes: ['I wish I have more time → I wish I had more time', 'I wish I would be taller → I wish I were taller', 'I wish I didn’t say that yesterday → I wish I hadn’t said that yesterday', 'I wish you have a nice day → I hope you have a nice day', 'You’d better to go → You’d better go', 'It’s time we go → It’s time we went'],
  links: ['Conditionals', 'Past perfect', 'Modal verbs'],
  glyph: (Y) => `<path d="M18 7.500l2.700 6.300 6.800.6-5.200 4.500 1.600 6.700L18 22l-5.900 3.600 1.600-6.700-5.200-4.500 6.800-.6z" stroke="${Y}"/>`,
  worksheet: { gapHead: 'Write the verb in brackets in the correct form.', rule: 'Now: I wish + past (I wish I knew). Past: I wish + had done (I wish I had known). Somebody annoys you: I wish + would.',
    gaps: [['I wish I ___ a bigger flat. This one is tiny. (have)', 'B2'], ['I wish I ___ that email yesterday. It was a mistake. (not / send)', 'B2'], ['My brother wishes he ___ cook. (can)', 'B2'], ['I wish you ___ your phone in the cinema! (not / use)', 'B2'], ['If only we ___ the map with us! Now we are lost. (take)', 'B2'], ['It’s time you ___ to bed. (go)', 'C1'], ['She wishes she ___ nearer to her work. (live)', 'B2']],
    choices: [['I wish it ___ so cold today.', ['weren’t', 'isn’t', 'hadn’t been'], 'B2'], ['I wish I ___ harder when I was at school.', ['had studied', 'would study', 'study'], 'B2'], ['I ___ you have a good trip.', ['hope', 'wish', 'want'], 'B1'], ['You’d better ___ the doctor.', ['call', 'to call', 'calling'], 'B2'], ['She spends money as if she ___ a millionaire.', ['were', 'will be', 'has been'], 'C1'], ['I wish I ___ French. I can’t talk to her parents.', ['spoke', 'speak', 'will speak'], 'B2']] },
};
