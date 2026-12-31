module.exports = {
  name: 'American and British grammar', cz: 'Americká a britská gramatika', grammar: true, section: 'Grammar',
  ids: ['amb-which-quiz', 'amb-say-circle', 'amb-spell-gap', 'amb-back-gap', 'amb-fix-write'],
  seo: { title: 'American and British English: differences in grammar', h1: 'American and British grammar', desc: 'I’ve just eaten or I just ate? At the weekend or on the weekend? The main differences in grammar and spelling, with Czech help, exercises, worksheet.' },
  intro: 'American and British people understand each other without problems. The grammar is almost the same. A few things are different: I just ate and I’ve just eaten, on the weekend and at the weekend, gotten and got. Both are correct. Choose one and keep it.',
  czIntro: 'Američané a Britové si rozumí bez problémů a gramatika je skoro stejná. Pár věcí se liší: I just ate a I’ve just eaten, on the weekend a at the weekend, gotten a got. Správně je obojí. Vyber si jedno a drž se ho.',
  chart: ({ czs, tbl, pic, photoGrid }) => `<h2>Just, already, yet</h2>${czs('Just, already, yet')}
${pic('us-just')}
<p>British speakers usually use the present perfect here. In American English the past simple is very common.</p>${czs('Britové tady obvykle používají předpřítomný čas. V americké angličtině je velmi běžný minulý čas prostý.')}
${tbl(['', 'British', 'American'], [
    ['positive', 'I<b>’ve</b> already <b>paid</b>.', 'I already <b>paid</b>.'],
    ['question', '<b>Have</b> you <b>eaten</b> yet?', '<b>Did</b> you <b>eat</b> yet?'],
    ['negative', 'I <b>haven’t seen</b> it yet.', 'I <b>didn’t see</b> it yet.'],
  ])}
<h2>Got or gotten?</h2>${czs('Got, nebo gotten?')}
${pic('us-got')}
<p>American: get, got, <b>gotten</b>. But for “mám” Americans also say I’ve <b>got</b> a car, or more often just I <b>have</b> a car.</p>${czs('Americky: get, got, gotten. Ale „mám“ je i v Americe I’ve got a car, častěji jen I have a car.')}
<h2>Chart: small words</h2>${czs('Tabulka: malá slova')}
${tbl(['', 'British', 'American'], [
    ['<span lang="cs">o víkendu</span>', '<b>at</b> the weekend', '<b>on</b> the weekend'],
    ['<span lang="cs">v nemocnici (pacient)</span>', 'in hospital', 'in <b>the</b> hospital'],
    ['<span lang="cs">v ulici</span>', '<b>in</b> Green Street', '<b>on</b> Green Street'],
    ['<span lang="cs">od pondělí do pátku</span>', 'Monday <b>to</b> Friday', 'Monday <b>through</b> Friday'],
    ['<span lang="cs">vyplnit formulář</span>', 'fill <b>in</b>, fill out', 'fill <b>out</b>'],
    ['<span lang="cs">vycházet s</span>', 'get <b>on</b> with', 'get <b>along</b> with'],
    ['<span lang="cs">jiný než</span>', 'different <b>from</b>, <b>to</b>', 'different <b>from</b>, <b>than</b>'],
  ])}
${photoGrid([
  ['america', 'The flag of the USA', 'See you <b>on</b> the weekend!', 'Americky: Uvidíme se o víkendu!'],
  ['london', 'A red bus in a London street', 'See you <b>at</b> the weekend!', 'Britsky: Uvidíme se o víkendu!'],
])}
<h2>Chart: verbs</h2>${czs('Tabulka: slovesa')}
${tbl(['', 'British', 'American'], [
    ['<span lang="cs">Půjdeme?</span>', '<b>Shall</b> we go?', '<b>Should</b> we go?'],
    ['<span lang="cs">sprchovat se</span>', '<b>have</b> a shower', '<b>take</b> a shower'],
    ['<span lang="cs">nemusíš</span>', 'you <b>needn’t</b>, you don’t need to', 'you <b>don’t need to</b>'],
    ['<span lang="cs">to určitě není doma</span>', 'She <b>can’t</b> be at home.', 'She <b>must not</b> be at home.'],
    ['<span lang="cs">tým hraje</span>', 'the team <b>is</b> or <b>are</b> playing', 'the team <b>is</b> playing'],
    ['<span lang="cs">naučil jsem se</span>', 'I <b>learnt</b> or <b>learned</b>', 'I <b>learned</b>'],
  ])}
<h2>Spelling</h2>${czs('Pravopis')}
${pic('us-spell')}
<p>British people write <b>-ise</b> or -ize, Americans <b>-ize</b>. For different words (flat and apartment, holiday and vacation) see The UK and British English.</p>${czs('Britové píšou -ise i -ize, Američané -ize. Rozdíly ve slovíčkách (flat a apartment, holiday a vacation) najdeš v článku The UK and British English.')}`,
  steps: [
    ['1. Obojí je správně', ['Obojí je správná angličtina. Jen je v jednom textu nemíchej.']],
    ['2. Vyber si jednu', ['Podle toho, s kým mluvíš nebo jakou učebnici máš.']],
    ['3. Hlídej tři nejčastější věci', ['I’ve just eaten a I just ate. At a on the weekend. Got a gotten.']],
    ['4. V textu se drž jednoho pravopisu', ['Colour a travelling, nebo color a traveling. Ne půl na půl.']],
  ],
  faq: [
    ['Which one should I learn?', 'The one you hear most or need for work. The differences are small, so you will understand both.', 'Kterou se mám učit?', 'Tu, kterou nejvíc slyšíš nebo potřebuješ v práci. Rozdíly jsou malé, rozumět budeš oběma.'],
    ['Can I mix them?', 'In speaking nobody minds. In an exam or a letter keep one spelling.', 'Můžu je míchat?', 'V řeči to nikomu nevadí. U zkoušky nebo v dopise se drž jednoho pravopisu.'],
    ['Is “I didn’t eat yet” a mistake?', 'In American English people say it. In British English say I haven’t eaten yet.', 'Je „I didn’t eat yet“ chyba?', 'V americké angličtině se to říká. V britské řekni I haven’t eaten yet.'],
  ],
  mistakes: ['in the weekend → at the weekend, on the weekend', 'Monday through to Friday → Monday to Friday, Monday through Friday', 'I have gotten a car → I have got a car, I have a car', 'colour and center in one text → colour and centre, color and center', 'the team are (American) → the team is', 'Shall we? to an American → Should we?'],
  links: ['The UK and British English', 'Present perfect', 'Past simple', 'Prepositions', 'Spelling rules'],
  glyph: (Y) => `<path d="M6 10h13v10h-7l-4 4v-4H6z"/><path d="M17 16h13v9h-2v4l-4-4h-7z" stroke="${Y}"/>`,
  worksheet: { gapHead: 'The sentence is American. Write the British word.', rule: 'British: I’ve just eaten, at the weekend, in hospital, got, colour, centre, travelling. American: I just ate, on the weekend, in the hospital, gotten, color, center, traveling.',
    gaps: [['See you on the weekend! See you ___ the weekend!', 'B1'], ['It has gotten late. It has ___ late.', 'B1'], ['my favorite song, my ___ song', 'B1'], ['Did you eat yet? ___ you eaten yet?', 'B1'], ['take a shower, ___ a shower', 'B1'], ['the city center, the city ___', 'B1']],
    choices: [['American: I ___ ate.', ['just', 'have just', 'am just'], 'B1'], ['American: She’s in ___.', ['the hospital', 'hospital', 'at hospital'], 'B1'], ['British: ___ we go?', ['Shall', 'Will', 'Would'], 'B1'], ['American spelling: ___', ['traveled', 'travelled', 'travveled'], 'B1'], ['American: the team ___ winning.', ['is', 'are', 'be'], 'B1']] },
};
