/* 30 Dec 2026. Ondrej asked for this page and does not teach the topic himself, so there is no `own` part: do not add one in his name.
   Checked against Cambridge Grammar (Conditionals: if), British Council LearnEnglish (Conditionals: third and mixed), BBC Learning English (Learn It: mixed conditionals; Intermediate, unit 24) and EF (Mixed conditional). */
module.exports = {
  name: 'Mixed conditionals', cz: 'Smíšené podmínkové věty', grammar: true, section: 'Grammar',
  match: /^Mixed conditionals$/i, /* the road exercises of tools/roads carry the article's name */
  ids: ['mixedcond-true-quiz', 'mixedcond-fact-gap', 'mixedcond-lost-dialogue', 'mixed-cond-quiz', 'mixed-cond-gap', 'advcond-time-circle'], also: ['b2-mixed-conditionals'],
  intro: 'One half of the sentence is about the past and the other half is about now. If I had slept well (then), I wouldn’t be tired (now). If I weren’t so shy (always), I would have talked to her (then). Ask “when?” for each half and give each half its own form.',
  czIntro: 'Jedna půlka věty mluví o minulosti a druhá o přítomnosti. If I had slept well (tehdy), I wouldn’t be tired (teď). If I weren’t so shy (pořád), I would have talked to her (tehdy). U každé půlky se zeptej „kdy?“ a dej jí její vlastní tvar.',
  chart: ({ czs, tbl, pic, photoGrid, cc, exl }) => `<h2>What is mixed?</h2>${czs('Co se tu míchá?')}
<p>Only the time. Compare these two sentences. They start in the same way.</p>${czs('Jenom čas. Porovnej tyhle dvě věty. Začínají stejně.')}
${tbl(['', 'If-part', 'Result' + cc('výsledek')], [
    ['Third' + cc('třetí typ'), 'If I <b>had slept</b> well,' + cc('Kdybych se dobře vyspal,'), 'I <b>would have passed</b> the test yesterday.' + cc('udělal bych včera ten test.')],
    ['Mixed' + cc('smíšený typ'), 'If I <b>had slept</b> well,' + cc('Kdybych se dobře vyspal,'), 'I <b>wouldn’t be</b> tired <b>now</b>.' + cc('nebyl bych teď unavený.')],
  ])}
<p>In the first sentence everything is over. In the second one the night is over, but I’m still tired. That is why the result has the form of the second conditional.</p>${czs('V první větě je všechno pryč. Ve druhé je pryč jen ta noc, ale unavený jsem pořád. Proto má výsledek tvar druhého typu.')}
<p>Czech doesn’t show you the difference: after <i>kdyby</i> we use the same form in both. In English you have to ask <b>when</b>.</p>${czs('Čeština ti ten rozdíl neukáže: po „kdyby“ máme v obou větách stejný tvar. V angličtině se musíš zeptat kdy.')}
<h2>Type 1: then → now</h2>${czs('První možnost: tehdy → teď')}
<p>Something happened (or didn’t happen) in the past, and you can see the result <b>now</b>. Start with this one: it is the more common of the two.</p>${czs('Něco se v minulosti stalo (nebo nestalo) a výsledek vidíš teď. Začni tímhle: z těch dvou je častější.')}
${pic('mixed-then-now')}
${photoGrid([
    ['station', 'A railway station with a train', 'If we <b>hadn’t missed</b> the train, we <b>would be</b> at home now.', 'Kdyby nám neujel vlak, byli bychom teď doma.'],
    ['wedding', 'A wedding', 'If I <b>hadn’t gone</b> to that party, we <b>wouldn’t be</b> married.', 'Kdybych nešel na tu párty, nebyli bychom manželé.'],
    ['money', 'Money', 'If I <b>had saved</b> more, I <b>would have</b> enough for a car.', 'Kdybych víc šetřil, měl bych na auto.'],
    ['doctor', 'A doctor', 'If she <b>had studied</b> medicine, she <b>would be</b> a doctor.', 'Kdyby vystudovala medicínu, byla by doktorka.'],
  ])}
<p>Practise: ${exl('mixedcond-true-quiz', 'what is the truth?')} and ${exl('mixedcond-fact-gap', 'from the truth to if')}</p>
<h2>Type 2: always → then</h2>${czs('Druhá možnost: pořád → tehdy')}
<p>Something is true in general: what you are like, what you know, what you have. It was true then too, and it changed something <b>in the past</b>.</p>${czs('Něco platí obecně: jaký jsi, co umíš, co máš. Platilo to i tehdy a něco to v minulosti změnilo.')}
${pic('mixed-always-then')}
${tbl(['The truth' + cc('skutečnost'), 'The sentence with if' + cc('věta s if')], [
    ['I’m shy, so I didn’t talk to her.' + cc('Jsem stydlivý, takže jsem s ní nemluvil.'), 'If I <b>weren’t</b> so shy, I <b>would have talked</b> to her.' + cc('Kdybych nebyl tak stydlivý, promluvil bych si s ní.')],
    ['I don’t speak Spanish, so I didn’t get the job.' + cc('Neumím španělsky, takže jsem tu práci nedostal.'), 'If I <b>spoke</b> Spanish, I <b>would have got</b> the job.' + cc('Kdybych uměl španělsky, tu práci bych dostal.')],
    ['We have a small car, so we didn’t take you.' + cc('Máme malé auto, takže jsme vás nevzali.'), 'If we <b>had</b> a bigger car, we <b>would have taken</b> you.' + cc('Kdybychom měli větší auto, vzali bychom vás.')],
  ])}
<p>Practise: ${exl('mixedcond-lost-dialogue', 'lost in the mountains')} and ${exl('b2-mixed-conditionals', 'both types together')}</p>
<h2>Chart: the form</h2>${czs('Tabulka: jak se to tvoří')}
${tbl(['When?' + cc('kdy?'), 'If-part', 'Result' + cc('výsledek')], [
    ['then' + cc('tehdy'), 'if + <b>had done</b>' + cc('předminulý čas'), '<b>would have done</b>' + cc('would have + příčestí minulé')],
    ['now, always' + cc('teď, pořád'), 'if + <b>did</b>' + cc('minulý čas prostý'), '<b>would do</b>' + cc('would + základní tvar')],
  ])}
<p>Choose one box for the if-part and one box for the result. If they are not in the same row, your sentence is mixed.</p>${czs('Vyber jedno políčko pro část s if a jedno pro výsledek. Když nejsou ve stejném řádku, je věta smíšená.')}
<p>Instead of would you can use <b>could</b> or <b>might</b>: If I had saved more, I <b>could</b> buy a car now. If you had asked, you <b>might</b> have a ticket now.</p>${czs('Místo would můžeš použít could (mohl bych) nebo might (možná bych): Kdybych víc šetřil, mohl bych si teď koupit auto. Kdyby ses zeptal, možná bys teď měl lístek.')}
<p>The if-part can also come second, and then there is no comma: I would be at home now if we hadn’t missed the train.</p>${czs('Část s if může být i druhá, a pak se čárka nepíše: I would be at home now if we hadn’t missed the train.')}`,
  steps: [
    ['1. Řekni si, co je pravda', ['I didn’t sleep well. I’m tired now. (Špatně jsem spal. Teď jsem unavený.)']],
    ['2. U každé půlky se zeptej: kdy?', ['Spánek: tehdy. Únava: teď.']],
    ['3. Otoč obě půlky a dej jim tvar', ['Tehdy: If I had slept well. Teď: I wouldn’t be tired.']],
  ],
  faq: [
    ['Do I need mixed conditionals?', 'Learn zero, first and second first, then third. Mixed sentences come after that, at B2 and C1. Until then you can say it in two simple parts: I didn’t sleep well, so I’m tired now.', 'Potřebuju smíšené podmínkové věty?', 'Nejdřív se nauč nultý, první a druhý typ, potom třetí. Smíšené věty přijdou až po nich, na úrovni B2 a C1. Do té doby to můžeš říct jednoduše: I didn’t sleep well, so I’m tired now.'],
    ['How do I know that a sentence is mixed?', 'Look for two different times. Words like now, today or still in one half and yesterday, last year or then in the other half help you, but they don’t have to be there.', 'Jak poznám, že je věta smíšená?', 'Hledej dva různé časy. Pomůžou slova jako now, today nebo still v jedné půlce a yesterday, last year nebo then ve druhé, ale být tam nemusí.'],
    ['If I was or if I were?', 'Both are used. If I were is the careful form, so choose it in an exam: If I were taller, I would have played basketball.', 'If I was, nebo if I were?', 'Používá se obojí. If I were je pečlivější tvar, u zkoušky vyber ten: If I were taller, I would have played basketball.'],
  ],
  mistakes: ['If I would have slept, I wouldn’t be tired → If I had slept, I wouldn’t be tired', 'If I had studied medicine, I would have been a doctor now → If I had studied medicine, I would be a doctor now', 'If I wouldn’t be so shy, I would have talked to her → If I weren’t so shy, I would have talked to her'],
  links: ['Conditionals', 'Advanced conditionals', 'Wishes', 'Past perfect'],
  glyph: (Y) => `<path d="M7 18h22"/><circle cx="12" cy="18" r="3.500"/><circle cx="25" cy="18" r="3.500" stroke="${Y}"/><path d="M12 11q6.500-6 13 0m-3.500-.5l3.500.5.500-3.500" stroke="${Y}"/>`,
  worksheet: { gapHead: 'Write the verb in brackets in the right form.', rule: 'Ask “when?” for each half. Then: if + had done, would have done. Now or always: if + did, would do. If I had slept well (then), I wouldn’t be tired (now).',
    gaps: [['If I had gone to bed earlier, I ___ (not / be) so tired now.', 'B2'], ['If he ___ (not / lose) his keys, he would be at home now.', 'B2'], ['If she had moved to Italy, she ___ (speak) Italian today.', 'B2'], ['If I ___ (have) a car, I would have picked you up last night.', 'B2'], ['If Tom weren’t so lazy, he ___ (finish) the work yesterday.', 'B2'], ['We ___ (be) at the beach now if you hadn’t forgotten the tickets.', 'B2'], ['If I ___ (know) how to cook, I would have invited them last week.', 'C1']],
    choices: [['If you had eaten breakfast, you ___ hungry now.', ['wouldn’t be', 'wouldn’t have been', 'won’t be'], 'B2'], ['If I ___ taller, I would have played basketball at school.', ['were', 'would be', 'am'], 'B2'], ['If they ___ the house, they would still live here.', ['hadn’t sold', 'didn’t sell', 'wouldn’t sell'], 'B2'], ['If he liked music, he ___ to the concert last night.', ['would have come', 'would come', 'will come'], 'B2'], ['If I hadn’t met her, my life ___ very different today.', ['would be', 'would have been', 'had been'], 'C1']] },
};
