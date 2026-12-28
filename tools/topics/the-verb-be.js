module.exports = {
  name: 'The verb be', cz: 'Sloveso být: am, is, are', grammar: true, section: 'Grammar',
  ids: ['be-quiz', 'be-gap', 'be-order', 'steps-be-1', 'steps-be-2', 'steps-be-3', 'mistake-20-choose', 'mistake-20-fix'], also: ['logistics-quiz'],
  intro: 'Be is the first verb you learn and the most irregular one. It has three forms in the present (am, is, are) and two in the past (was, were). It makes its own questions and negatives, so it never needs do.',
  czIntro: 'Be (být) je první sloveso, které se učíš, a zároveň nejvíc nepravidelné. V přítomnosti má tři tvary (am, is, are), v minulosti dva (was, were). Otázku i zápor tvoří samo, takže nikdy nepotřebuje do.',
  chart: ({ czs, tbl }) => `<h2>Chart: am, is, are</h2>${czs('Tabulka: am, is, are')}
${tbl(['', '+', '−', '?'], [
    ['I', 'I <b>am</b> (I’<b>m</b>)', 'I’<b>m not</b>', '<b>Am</b> I …?'],
    ['he, she, it', 'she <b>is</b> (she’<b>s</b>)', 'she <b>isn’t</b>', '<b>Is</b> she …?'],
    ['you, we, they', 'we <b>are</b> (we’<b>re</b>)', 'we <b>aren’t</b>', '<b>Are</b> we …?'],
  ])}
<p>In the negative you can also say she’<b>s not</b> and we’<b>re not</b>. For I there is only one short form: I’<b>m not</b>.</p>${czs('V záporu můžeš říct i she’s not a we’re not. U I je jen jeden krátký tvar: I’m not.')}
<p><b>Short answers:</b> Yes, I <b>am</b>. No, she <b>isn’t</b>. After yes use the long form: “Yes, she is”, not “Yes, she’s”.</p>${czs('Krátké odpovědi: Yes, I am. No, she isn’t. Po yes je vždy dlouhý tvar: Yes, she is, ne „Yes, she’s“.')}
<h2>The past: was, were</h2>${czs('Minulost: was, were')}
${tbl(['', '+', '−', '?'], [
    ['I, he, she, it', 'I <b>was</b>', 'I <b>wasn’t</b>', '<b>Was</b> I …?'],
    ['you, we, they', 'they <b>were</b>', 'they <b>weren’t</b>', '<b>Were</b> they …?'],
  ])}
<h2>What we say with be</h2>${czs('Co všechno říkáme s be')}
${tbl(['', 'Example'], [
    ['who, what job', 'She <b>is</b> my sister. He <b>is a</b> nurse.'],
    ['where, from where', 'They <b>are</b> in the garden. I <b>am</b> from Olomouc.'],
    ['how old', 'My son <b>is</b> six (years old).'],
    ['how you feel', 'I <b>am</b> hungry, thirsty, cold, tired, afraid.'],
    ['price, time, weather', 'It <b>is</b> 200 crowns. It <b>is</b> late. It <b>is</b> windy.'],
  ])}
<p>Many of these have “mít” or another verb in Czech: <span lang="cs">mám hlad</span> = I <b>am</b> hungry, <span lang="cs">je mi zima</span> = I <b>am</b> cold, <span lang="cs">bojím se</span> = I <b>am</b> afraid, <span lang="cs">mám pravdu</span> = I <b>am</b> right, <span lang="cs">je mi 30</span> = I <b>am</b> 30.</p>${czs('Pozor na věty, které čeština tvoří jinak: mám hlad = I am hungry, je mi zima = I am cold, bojím se = I am afraid, mám pravdu = I am right, je mi 30 = I am 30.')}
<p>With a job say <b>a / an</b>: He is <b>a</b> cook.</p>${czs('U povolání nezapomeň člen: He is a cook.')}
<h2>It is …: the sentence needs a subject</h2>${czs('It is …: věta potřebuje podmět')}
<p>Czech can start with the verb: <span lang="cs">Je pozdě. Prší. Je to daleko?</span> English needs <b>it</b>: <b>It</b> is late. <b>It</b> is raining. Is <b>it</b> far? To say that something exists, use <b>there</b>: <b>There</b> is a bus at ten.</p>${czs('Čeština může začít slovesem, angličtina potřebuje it: It is late. It is raining. Když říkáš, že něco existuje nebo někde je, použij there: There is a bus at ten.')}`,
  steps: [
    ['1. Kladná věta', ['I am, you are, he is, she is, it is, we are, they are. V řeči zkracujeme: I’m, you’re, he’s, it’s, we’re, they’re.', 'Jméno nebo věc nahraď v duchu zájmenem: Tom and Eva = they, proto are. My phone = it, proto is.']],
    ['2. Zápor: přidej not', ['He is at home. He is not (isn’t) at home. Žádné do: ne „He doesn’t be“.']],
    ['3. Otázka: prohoď', ['You are ready. Are you ready? S tázacím slovem: Where are you? How old is she?']],
    ['4. Pozor na dvě slovesa', ['Když je ve větě jiné významové sloveso v přítomném prostém, be tam nepatří: I agree, ne „I am agree“. I work, ne „I am work“.']],
  ],
  faq: [
    ['Is it’s the same as its?', 'No. It’s = it is (or it has): It’s cold. Its = belonging to it: The dog is in its bed.', 'Je it’s totéž co its?', 'Ne. It’s = it is (nebo it has): It’s cold. Its = jeho: The dog is in its bed.'],
    ['Can I say “I am agree”?', 'No. Agree is a normal verb: I agree. I don’t agree. The same with “I am live” and “I am work”.', 'Můžu říct „I am agree“?', 'Ne. Agree je běžné sloveso: I agree. I don’t agree. Stejně tak ne „I am live“ ani „I am work“.'],
    ['When do I say “I am being”?', 'Only when you talk about how somebody behaves right now: You are being very kind today. For all other cases I am is enough.', 'Kdy se říká „I am being“?', 'Jen když mluvíš o tom, jak se někdo právě teď chová: You are being very kind today. Jinak stačí I am.'],
  ],
  mistakes: ['I have 25 years → I am 25', 'Is raining → It is raining', 'She is teacher → She is a teacher', 'I am agree → I agree', 'He doesn’t is here → He isn’t here', 'My parents is at home → My parents are at home'],
  links: ['There is, there are', 'Present simple', 'Present continuous', 'Past simple'],
  glyph: (Y) => `<path d="M10 15h16"/><path d="M10 21h16" stroke="${Y}"/>`,
  worksheet: { gapHead: 'Write the correct form of be (or it).', rule: 'I am, he / she / it is, you / we / they are. Negative: + not (isn’t, aren’t, I’m not). Question: Is she? Are you? No do.',
    gaps: [['My name ___ Lucie and I ___ from Zlín.', 'A1'], ['Tom and I ___ good friends.', 'A1'], ['___ your parents at home? — No, they aren’t.', 'A1'], ['Where ___ my phone?', 'A1'], ['I ___ hungry, thanks. I had a big lunch. (not)', 'A1'], ['___ is very late. Let’s go home.', 'A1'], ['Yesterday we ___ at the zoo.', 'A2']],
    choices: [['How old ___ you?', ['are', 'have', 'do'], 'A1'], ['She ___ married.', ['isn’t', 'doesn’t', 'aren’t'], 'A1'], ['I ___ with you.', ['agree', 'am agree', 'am agreeing to'], 'A2'], ['Are you tired? — Yes, I ___.', ['am', '’m', 'do'], 'A1'], ['My brother is ___.', ['a doctor', 'doctor', 'the doctors'], 'A1']] },
};
