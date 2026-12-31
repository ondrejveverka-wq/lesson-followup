module.exports = {
  name: 'Make or do', cz: 'Make, nebo do?', grammar: true, section: 'Words and phrases',
  ids: ['make-do-sort', 'make-do-gap', 'make-or-do', 'mistake-08-choose', 'mistake-08-fix'], also: ['housework-circle', 'b2-collocations-make-take'],
  intro: 'Czech has one verb for both, English has two. Do is about the activity: do the shopping, do your homework. Make is about the result: when you finish, there is something new, a cake, a plan or a mistake. The rule helps with most phrases, and the rest you learn as fixed pairs.',
  czIntro: 'Čeština má jedno sloveso „dělat“, angličtina dvě. Do je o činnosti: do the shopping, do your homework. Make je o výsledku: na konci je něco nového, dort, plán nebo chyba. Pravidlo pomůže u většiny spojení, zbytek se nauč jako pevné dvojice.',
  chart: ({ czs, tbl }) => `<h2>Chart: make or do?</h2>${czs('Tabulka: make, nebo do?')}
${tbl(['', 'do: the activity', 'make: the result'], [
    ['Home', '<b>do</b> the shopping, the cooking, the cleaning, the ironing, the dishes', '<b>make</b> the bed, a mess'],
    ['Food', '', '<b>make</b> breakfast, a cake, coffee, soup'],
    ['School, work', '<b>do</b> homework, an exercise, a test, a course, a job, business', '<b>make</b> money, a profit, a list, notes'],
    ['Thinking', '', '<b>make</b> a decision, a plan, a choice'],
    ['Speaking', '', '<b>make</b> a phone call, a promise, an offer, a complaint, a speech'],
    ['People', '<b>do</b> somebody a favour', '<b>make</b> friends'],
    ['Good or bad', '<b>do</b> your best, <b>do</b> damage, <b>do</b> harm', '<b>make</b> a mistake, progress, an effort'],
  ])}
<h2>How to decide</h2>${czs('Jak se rozhodnout')}
<p><b>Do</b> is right when you say only that somebody is busy with something: What are you <b>doing</b>? I have a lot to <b>do</b>. It goes with sport and exercise too: He <b>does</b> yoga.</p>${czs('Do použij, když říkáš jen to, že je někdo něčím zaměstnaný: What are you doing? I have a lot to do. Patří i ke sportu a cvičení: He does yoga.')}
<p><b>Make</b> is right when something new appears: She <b>made</b> a dress. They <b>made</b> a lot of noise.</p>${czs('Make použij, když vznikne něco nového: She made a dress. They made a lot of noise.')}
<p>Compare: I <b>did</b> the cooking (I was the cook) and I <b>made</b> a curry (now there is a curry). I <b>did</b> the exercise and I <b>made</b> two mistakes in it.</p>${czs('Porovnej: I did the cooking (vařil jsem, činnost) a I made a curry (vzniklo kari). I did the exercise and made two mistakes in it.')}
<h2>Czech “dělat” is sometimes neither</h2>${czs('České „dělat“ někdy není ani jedno')}
${tbl(['Czech', 'English'], [
    ['udělat si přestávku', '<b>take</b> a break, <b>have</b> a break'],
    ['udělat fotku', '<b>take</b> a photo'],
    ['udělat zkoušku', '<b>pass</b> an exam'],
    ['dělat večírek', '<b>have</b> a party'],
    ['dělat v bance', '<b>work</b> in a bank'],
    ['Co děláš? (povolání)', 'What do you <b>do</b>?'],
  ])}
<h2>Make somebody do something</h2>${czs('Make somebody do something')}
<p><b>Make</b> + person + verb without to means that the person has no choice, or that something is the cause: My boss <b>made</b> me <b>stay</b> late. That song <b>makes</b> me <b>cry</b>. With an adjective: You <b>make</b> me happy.</p>${czs('Make + osoba + sloveso bez to znamená „donutit“ nebo „způsobit“: My boss made me stay late. That song makes me cry. S přídavným jménem: You make me happy.')}
<h2>Phrasal verbs</h2>${czs('Frázová slovesa')}
<p><b>make up</b> a story (invent it), <b>make up</b> after an argument (be friends again), <b>do up</b> a flat (repair and decorate it), <b>do without</b> sugar (live without it).</p>${czs('make up a story = vymyslet si příběh, make up = usmířit se, do up a flat = zrekonstruovat byt, do without = obejít se bez.')}`,
  steps: [
    ['1. Zeptej se: co je na konci?', ['Dort, plán, rozhodnutí, hluk, chyba: něco vzniklo, proto make.', 'Nákup, úkol, úklid, sport: byla to činnost, proto do.']],
    ['2. Domácí práce', ['Skoro všechny mají do: do the washing, do the ironing, do the dishes. Výjimka: make the bed.']],
    ['3. Mluvení a rozhodování', ['Skoro vše má make: make a phone call, make a promise, make a decision. Výjimka: ask a question, ne make a question.']],
    ['4. Uč se celé spojení', ['Zapiš si do my homework, ne jen homework. Příště už nemusíš přemýšlet.']],
  ],
  faq: [
    ['Is it “do sport” or “make sport”?', 'Do sport. For one sport we usually say play tennis, go swimming or do yoga: play for games and ball sports, go for sports in -ing, do for the rest.', 'Říká se „do sport“, nebo „make sport“?', 'Do sport. U konkrétního sportu většinou play tennis, go swimming nebo do yoga: play pro hry a míčové sporty, go pro sporty na -ing, do pro ostatní.'],
    ['Why do we “make a mistake” but “do an exercise”?', 'The exercise is there before you start, you only work on it. The mistake is new, you produced it.', 'Proč se říká „make a mistake“, ale „do an exercise“?', 'Cvičení existuje, než začneš, jen na něm pracuješ. Chyba je nová, vznikla až teď.'],
    ['Is “take a decision” wrong?', 'No, some British speakers say it, mostly in formal English. Make a decision is safe everywhere.', 'Je „take a decision“ špatně?', 'Není, část Britů to říká, hlavně formálně. Make a decision je správně všude.'],
  ],
  mistakes: ['make homework → do homework', 'do a mistake → make a mistake', 'do a decision → make a decision', 'make the shopping → do the shopping', 'make a photo → take a photo', 'He made me to wait → He made me wait'],
  links: ['Say, tell, speak, talk', 'False friends', 'Collocations', 'Phrasal verbs'],
  glyph: (Y) => `<path d="M10 25l9-9M17 10l9 9-4 4-9-9z"/><path d="M24 26h5M26.500 23.500v5" stroke="${Y}"/>`,
  worksheet: { gapHead: 'Write the correct form of make or do.', rule: 'do = the activity: do the shopping, do homework. make = the result, something new: make a cake, make a plan, make a mistake.',
    gaps: [['It’s your turn to ___ the ironing.', 'A2'], ['I ___ a big pot of soup yesterday.', 'A2'], ['We have ___ a list of things to pack.', 'A2'], ['She ___ a lot of new friends last summer.', 'A2'], ['Could you ___ me a favour and feed the cat?', 'A2'], ['Sorry, I ___ a mistake in your name.', 'A2'], ['He is ___ a course in Spanish.', 'B1']],
    choices: [['I have to ___ a phone call.', ['make', 'do', 'take'], 'A2'], ['Can you ___ a photo of us?', ['take', 'make', 'do'], 'A2'], ['The storm ___ a lot of damage.', ['did', 'made', 'took'], 'B1'], ['Sad films always ___ me cry.', ['make', 'do', 'take'], 'B1'], ['You don’t have to win. Just ___ your best.', ['do', 'make', 'give'], 'A2']] },
};
