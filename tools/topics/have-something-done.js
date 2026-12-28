module.exports = {
  name: 'Have something done', cz: 'Nechat si něco udělat', grammar: true, section: 'Grammar',
  ids: ['causative-quiz', 'causative-gap', 'causative-b2-gap', 'causative-b2-order'],
  intro: 'I cut my hair and I had my hair cut are two very different mornings. In the first one you hold the scissors, in the second one the hairdresser does. Czech uses the verb “nechat si”, or just says “byl jsem u kadeřníka”.',
  czIntro: 'I cut my hair a I had my hair cut jsou dvě úplně jiná rána. V prvním držíš nůžky ty, ve druhém kadeřník. Čeština použije „nechat si“, nebo jen řekne „byl jsem u kadeřníka“.',
  chart: ({ czs, tbl, plainTbl }) => `<h2>Chart: have + thing + done</h2>${czs('Tabulka: have + věc + třetí tvar slovesa')}
<p><b>have</b> (in the right tense) + <b>the thing</b> + <b>past participle</b> (repaired, cut, painted)</p>${czs('have (ve správném čase) + věc + příčestí minulé, tedy tvar na -ed nebo třetí tvar nepravidelného slovesa')}
${tbl(['', 'Example'], [
    ['present simple', 'I <b>have</b> my car <b>checked</b> every year.'],
    ['present continuous', 'We <b>are having</b> the roof <b>repaired</b>.'],
    ['past simple', 'She <b>had</b> her ears <b>pierced</b>.'],
    ['present perfect', 'They <b>have had</b> a pool <b>built</b>.'],
    ['future', 'I’<b>m going to have</b> my hair <b>cut</b>.'],
    ['after a modal verb', 'You <b>should have</b> that tooth <b>looked at</b>.'],
  ])}
<p>Only have changes. The last verb is always the past participle.</p>${czs('Mění se jen have. Poslední sloveso zůstává pořád stejné.')}
<h2>Who does the work?</h2>${czs('Kdo tu práci udělá?')}
${plainTbl(['I do it', 'Somebody does it for me'], [
    ['I <b>painted</b> the kitchen.<br><span lang="cs">Vymaloval jsem kuchyň.</span>', 'I <b>had</b> the kitchen <b>painted</b>.<br><span lang="cs">Nechal jsem si vymalovat kuchyň.</span>'],
    ['I’m <b>making</b> a dress.<br><span lang="cs">Šiju si šaty.</span>', 'I’m <b>having</b> a dress <b>made</b>.<br><span lang="cs">Nechávám si ušít šaty.</span>'],
    ['I have <b>cut</b> my hair.<br><span lang="cs">Ostříhal jsem se.</span>', 'I have <b>had</b> my hair <b>cut</b>.<br><span lang="cs">Byl jsem u kadeřníka.</span>'],
  ])}
<p>Look at the last line: the word order decides. have + <b>cut + my hair</b> is the present perfect. have + <b>my hair + cut</b> means somebody did it for you.</p>${czs('O významu rozhoduje slovosled. I have cut my hair je present perfect (sám). I have my hair cut znamená, že mě stříhá někdo jiný.')}
<h2>Questions and negatives with do</h2>${czs('Otázky a zápor s do')}
<p>Have is a normal verb here: Where <b>do</b> you <b>have</b> your car serviced? <b>Did</b> you <b>have</b> it repaired? I <b>didn’t have</b> it repaired.</p>${czs('Have je tady běžné významové sloveso, otázku a zápor tvoří s do, does, did: Did you have it repaired? I didn’t have it repaired.')}
<h2>Get something done</h2>${czs('Get something done')}
<p><b>Get</b> means almost the same and is common in speaking: I must <b>get</b> my hair <b>cut</b>. Sometimes get also means that you finally finish something yourself: I <b>got</b> all my homework <b>done</b>.</p>${czs('Get znamená skoro totéž a v řeči je běžné: I must get my hair cut. Někdy ale vyjadřuje, že jsi sám něco konečně dodělal: I got all my homework done.')}
<h2>Something bad happened to me</h2>${czs('Něco špatného se mi stalo')}
<p>The same form is used for bad luck. Nobody asked for it: She <b>had</b> her phone <b>stolen</b>. He <b>had</b> his flight <b>cancelled</b>.</p>${czs('Stejný tvar se používá i pro smůlu, o kterou nikdo nestál: She had her phone stolen (Ukradli jí telefon). He had his flight cancelled (Zrušili mu let).')}`,
  steps: [
    ['1. Zeptej se: dělám to sám?', ['Ano: běžná věta. I repaired my bike.', 'Ne, dělá to někdo pro mě: I had my bike repaired.']],
    ['2. Věc patří doprostřed', ['have + my bike + repaired. Ne „have repaired my bike“.']],
    ['3. Čas ukazuje jen have', ['I have my bike repaired every spring. I had it repaired. I will have it repaired.']],
    ['4. Kdo to udělal, přidej s by, ale jen když je to důležité', ['I had my portrait painted by a famous artist.']],
  ],
  faq: [
    ['Can I just say “I cut my hair”?', 'In everyday speech some people do, even when they were at the hairdresser’s. In a test, and when you want to be clear, say I had my hair cut.', 'Můžu prostě říct „I cut my hair“?', 'V běžné řeči to tak někteří lidé říkají, i když byli u kadeřníka. V testu, a když chceš být přesný, řekni I had my hair cut.'],
    ['What is the difference between “have” and “get”?', 'Have is a little more formal, get is more common in speaking. The order of the words is the same.', 'Jaký je rozdíl mezi „have“ a „get“?', 'Have je trochu formálnější, get je běžnější v řeči. Pořadí slov je stejné.'],
    ['How do I say who I asked?', 'Use have + person + verb without to: I’ll have my assistant call you. With get you need to: I’ll get my assistant to call you.', 'Jak řeknu, koho jsem o to požádal?', 'Have + osoba + sloveso bez to: I’ll have my assistant call you. U get je to potřeba: I’ll get my assistant to call you.'],
  ],
  mistakes: ['I had cut my hair at the hairdresser’s → I had my hair cut at the hairdresser’s', 'We must have repaired the roof next week → We must have the roof repaired next week', 'She had her car repair → She had her car repaired', 'Where have you your hair cut? → Where do you have your hair cut?', 'I let paint my flat → I had my flat painted'],
  links: ['Passive voice', 'Present perfect', 'Make or do'],
  glyph: (Y) => `<circle cx="12.500" cy="24" r="3"/><circle cx="23.500" cy="24" r="3"/><path d="M14.500 21.500 23 9"/><path d="M21.500 21.500 13 9" stroke="${Y}"/>`,
  worksheet: { gapHead: 'Write the verb in brackets in the correct form.', rule: 'have (in the right tense) + thing + past participle: I had my bike repaired. = Somebody repaired it for me.',
    gaps: [['We had our windows ___ last week. (clean)', 'B1'], ['I must have my passport photo ___. (take)', 'B1'], ['Lenka is having a wedding dress ___. (make)', 'B1'], ['You should have your eyes ___. (test)', 'B1'], ['They had their house ___ into while they were away. (break)', 'B2'], ['How often do you ___ your boiler checked? (have)', 'B1']],
    choices: [['Tom can’t repair cars, so he ___ yesterday.', ['had his car repaired', 'had repaired his car', 'repaired his car'], 'B1'], ['Where ___ your nails done?', ['do you have', 'have you', 'are you have'], 'B1'], ['We are ___ a new kitchen put in.', ['having', 'have', 'had'], 'B1'], ['My uncle had his bike ___ from the garage.', ['stolen', 'stole', 'steal'], 'B2'], ['I need to get this shirt ___.', ['ironed', 'iron', 'to iron'], 'B1']] },
};
