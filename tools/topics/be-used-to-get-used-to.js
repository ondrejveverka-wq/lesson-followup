module.exports = {
  name: 'Be used to, get used to', cz: 'Být zvyklý, zvyknout si (be used to, get used to)', grammar: true, section: 'Grammar',
  match: /^be used to, get used to$/i, ids: ['beused-meaning-quiz', 'beused-then-now-circle', 'beused-new-town-dialogue', 'beused-form-gap', 'beused-order'], also: ['used-be-get-gap', 'b2-used-to-get-used-to'],
  intro: 'I’m used to it = it is normal for me. I’m getting used to it = it is slowly becoming normal. After both you can put a noun or a verb with -ing: I’m used to the noise. I’m used to working at night. It is not the same as I used to work at night, which is about the past.',
  czIntro: 'I’m used to it = jsem na to zvyklý. I’m getting used to it = zvykám si na to. Za obojím stojí podstatné jméno nebo sloveso s -ing: I’m used to the noise (na hluk jsem zvyklý). I’m used to working at night (jsem zvyklý pracovat v noci). Není to totéž co I used to work at night: to je o minulosti.',
  own: ({ czs, pic }) => `<h2>How I explain it in class</h2>${czs('Jak to vysvětluju v hodině')}
<p>I’ll be honest: this one is difficult. It is mainly for advanced students. If you are not one yet, don’t worry about it.</p>
${czs('Řeknu to rovnou: tohle je těžké. Je to hlavně pro pokročilé. Jestli mezi ně ještě nepatříš, nic si z toho nedělej.')}
<p>It is one more phrase that you should know. The point is not to remember which one is which. The point is that one day you see it somewhere and you think: “I remember this from class. It means <b>something like it’s normal for me</b>.” That is enough.</p>
${czs('Je to další fráze, kterou bys měl znát. Nejde o to pamatovat si, která je která. Jde o to, že ji jednou někde uvidíš a řekneš si: „Tohle si pamatuju z hodiny. Znamená to něco jako, že je to pro mě normální.“ To stačí.')}
${pic('get-used')}
<p>If you want to <b>speak</b> about the past, you need the other article: <a href="topic-used-to.html"><b>Used to</b></a>. That one is much more important.</p>
${czs('Jestli chceš mluvit o minulosti, potřebuješ druhý článek: Used to. Ten je mnohem důležitější.')}`,
  chart: ({ czs, tbl, photoGrid, cc, exl }) => `<h2>How to recognise it</h2>${czs('Jak to poznat')}
<p>Look at the word <b>before used</b>.</p>${czs('Podívej se na slovo před used.')}
${tbl(['Before used', 'It means', 'Example'], [
    ['am, is, are, was…' + cc('tvar slovesa be'), 'it is normal' + cc('je to normální'), 'She<b>’s used to</b> the cold.' + cc('Je zvyklá na zimu.')],
    ['get, getting, got…' + cc('tvar slovesa get'), 'it is becoming normal' + cc('zvykat si, zvyknout si'), 'She<b>’s getting used to</b> the cold.' + cc('Zvyká si na zimu.')],
    ['nothing' + cc('nic'), 'it was like that before, not now' + cc('dřív to tak bylo, teď ne'), 'She <b>used to</b> live in the cold north.' + cc('Dřív bydlela na studeném severu.')],
  ])}
<p>Practise: ${exl('beused-meaning-quiz', 'what does it mean?')} and ${exl('beused-then-now-circle', 'then or now?')}</p>
${photoGrid([
    ['weather', 'A person with a red umbrella in the rain', 'I live in England. I<b>’m used to</b> the rain.', 'Žiju v Anglii. Na déšť jsem zvyklý.'],
    ['citystreet', 'A big crossing full of people', 'I<b>’m not used to</b> so many people.', 'Na tolik lidí nejsem zvyklý.'],
    ['laptop', 'Hands on the keyboard of a laptop', 'I<b>’m getting used to</b> my new laptop.', 'Zvykám si na nový notebook.'],
    ['clock', 'An alarm clock', 'I’ll never <b>get used to</b> getting up at five.', 'Nikdy si nezvyknu vstávat v pět.'],
  ])}
<h2>Chart: how to form it</h2>${czs('Tabulka: jak se to tvoří')}
${tbl(['After used to', 'Example'], [
    ['a noun' + cc('podstatné jméno'), 'I’m used to <b>the noise</b>.' + cc('Jsem zvyklý na hluk.')],
    ['a pronoun' + cc('zájmeno'), 'You’ll get used to <b>it</b>.' + cc('Zvykneš si na to.')],
    ['a verb with -ing' + cc('sloveso s -ing'), 'I’m used to <b>sleeping</b> with the window open.' + cc('Jsem zvyklý spát s otevřeným oknem.')],
  ])}
<p>Why -ing? <b>To</b> is a preposition here, like in or about, and a verb after a preposition takes -ing.</p>${czs('Proč -ing? To je tady předložka, stejně jako in nebo about, a sloveso má po předložce -ing.')}
<p>Only be and get change with the time. The word <b>used</b> stays the same: I <b>wasn’t</b> used to it. She <b>got</b> used to it. You <b>will get</b> used to it. Practise: ${exl('beused-form-gap', 'what comes after it?')} and ${exl('beused-new-town-dialogue', 'a new life in a village')}</p>${czs('Čas ukazuje jen be nebo get. Slovo used se nemění: Nebyl jsem na to zvyklý. Zvykla si na to. Zvykneš si na to.')}`,
  steps: [
    ['1. Podívej se před used', ['Je tam be? Něco je pro někoho normální: I am used to it. Je tam get? Někdo si zvyká: I am getting used to it. Není tam nic? Mluvíš o minulosti: I used to smoke.']],
    ['2. Podívej se za to', ['the noise, it, working = jsem zvyklý, zvykám si. work, live, have = dřívější zvyk nebo stav.']],
  ],
  faq: [
    ['Do I need be used to and get used to?', 'For everyday speaking at A2 or B1, no. You can say “it’s normal for me”. At B2 and C1 you will meet it in texts and in exams, so you should understand it.', 'Potřebuju be used to a get used to?', 'V běžném mluvení na úrovni A2 nebo B1 ne. Můžeš říct „it’s normal for me“. Na B2 a C1 na to narazíš v textech i u zkoušek, takže bys tomu měl rozumět.'],
    ['What is the difference between be used to and get used to?', 'Be used to: it is normal now. Get used to: you are on the way there. First you get used to something, then you are used to it.', 'Jaký je rozdíl mezi be used to a get used to?', 'Be used to: už je to normální. Get used to: teprve si zvykáš. Nejdřív si zvykneš (get used to), pak jsi zvyklý (be used to).'],
    ['Is “I’m used to work at night” correct?', 'No. After be used to we need -ing: I’m used to working at night.', 'Je správně „I’m used to work at night“?', 'Ne. Po be used to potřebujeme -ing: I’m used to working at night.'],
  ],
  mistakes: ['I am used to get up early → I am used to getting up early', 'I can’t get used to live here → I can’t get used to living here', 'I’m use to it → I’m used to it', 'You will used to it → You will get used to it'],
  links: ['Used to', 'Verbs with -ing or to', 'Prepositions'],
  glyph: (Y) => `<circle cx="18" cy="18" r="9.500"/><path d="M13.500 20.500q4.500 4.500 9 0" stroke="${Y}"/><path d="M14.500 15v.2M21.500 15v.2"/>`,
  worksheet: { gapHead: 'Write be, get or the verb in brackets in the right form.', rule: 'be used to = it is normal for me. get used to = it is becoming normal. After both: a noun or a verb with -ing.',
    gaps: [['She ___ used to the noise. She sleeps well. (be)', 'B1'], ['It’s hard now, but you will ___ used to it.', 'B1'], ['I’m used to ___ alone. (work)', 'B2'], ['He can’t get used to ___ so early. (get up)', 'B2'], ['We weren’t used to ___ in an office. (sit)', 'B2'], ['Are you used to ___ on the left? (drive)', 'B2']],
    choices: [['I’m used to ___ in the evening.', ['studying', 'study', 'studied'], 'B2'], ['Don’t worry, you’ll ___ the new system.', ['get used to', 'used to', 'be use to'], 'B2'], ['We ___ in Olomouc, but we moved.', ['used to live', 'are used to live', 'used to living'], 'B1'], ['After a year in Norway, she ___ the dark.', ['was used to', 'used to', 'is use to'], 'B2'], ['I’m slowly ___ used to my new job.', ['getting', 'being', 'used'], 'B1']] },
};
