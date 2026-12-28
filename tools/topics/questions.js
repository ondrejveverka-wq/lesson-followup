module.exports = {
  name: 'Questions', cz: 'Tvoření otázek', grammar: true, section: 'Grammar',
  ids: ['questions-quiz', 'questions-gap', 'question-order', 'mistake-11-choose', 'mistake-11-fix', 'past-questions-gap', 'short-answers-match', 'casual-questions-quiz'],
  intro: 'In Czech you often change only your voice: Máš čas? In English the words move. A helping verb (do, is, can, have) comes before the person: Do you have time? Once you see this one pattern, you can build any question.',
  czIntro: 'V češtině často stačí změnit melodii: Máš čas? V angličtině se mění slovosled. Pomocné sloveso (do, is, can, have) stojí před osobou: Do you have time? Jakmile uvidíš tento jeden vzorec, poskládáš jakoukoli otázku.',
  chart: ({ czs, tbl, plainTbl }) => `<h2>Chart: one pattern for every question</h2>${czs('Tabulka: jeden vzorec pro každou otázku')}
<p>(question word) + <b>helping verb</b> + person + main verb</p>${czs('(tázací slovo) + pomocné sloveso + osoba + významové sloveso')}
${tbl(['', 'Question', 'Short answer'], [
    ['be', '<b>Are</b> you ready? Where <b>is</b> Tom?', 'Yes, I <b>am</b>. / No, I’<b>m not</b>.'],
    ['present simple', '<b>Do</b> you like fish? Where <b>does</b> she work?', 'Yes, I <b>do</b>. / No, I <b>don’t</b>.'],
    ['past simple', '<b>Did</b> you sleep well? What <b>did</b> he say?', 'Yes, I <b>did</b>. / No, I <b>didn’t</b>.'],
    ['present continuous', '<b>Are</b> they coming? What <b>are</b> you reading?', 'Yes, they <b>are</b>.'],
    ['present perfect', '<b>Have</b> you seen it? How long <b>have</b> you been here?', 'Yes, I <b>have</b>.'],
    ['can, will, should…', '<b>Can</b> you drive? When <b>will</b> it start?', 'Yes, I <b>can</b>.'],
  ])}
<p>After <b>do, does</b> and <b>did</b> the main verb has no ending: Does she <b>work</b>? Did he <b>go</b>? Not “Does she works” or “Did he went”.</p>${czs('Po do, does a did je sloveso v základním tvaru: Does she work? Did he go? Koncovku i minulý čas už nese pomocné sloveso.')}
<h2>Question words</h2>${czs('Tázací slova')}
${tbl(['', 'Asks about', 'Example'], [
    ['what', 'a thing', '<b>What</b> do you want?'],
    ['which', 'a choice from a few', '<b>Which</b> bus goes there, 4 or 9?'],
    ['who, whose', 'a person, an owner', '<b>Who</b> is that? <b>Whose</b> bag is it?'],
    ['where, when, why', 'place, time, reason', '<b>Why</b> are you laughing?'],
    ['how', 'the way', '<b>How</b> do you get to work?'],
    ['how much, how many', 'amount, number', '<b>How many</b> eggs do we need?'],
    ['how long, how often, how far, how old', 'time, frequency, distance, age', '<b>How often</b> do you cook?'],
  ])}
<p><b>What … like?</b> asks for a description: <b>What’s</b> your new boss <b>like</b>? She’s friendly. <b>How</b> is she? asks about her health: She’s fine.</p>${czs('What’s she like? = Jaká je? How is she? = Jak se má?')}
<h2>When there is no do: who and what as the subject</h2>${czs('Kdy do nepoužijeme: who a what jako podmět')}
<p>Sometimes the question word is the person or thing that does the action. Then the order stays normal and there is no do, does or did. (Only the negative needs it: Who <b>didn’t</b> come?)</p>${czs('Někdy se ptáme přímo na podmět (kdo, co to udělal). Pak se slovosled nemění a do, does, did chybí. Jen v záporu je potřeba: Who didn’t come?')}
${plainTbl(['We ask about the subject', 'We ask about the rest'], [
    ['Who <b>called</b> you?<br><span lang="cs">Kdo ti volal?</span>', 'Who <b>did you call</b>?<br><span lang="cs">Komu jsi volal?</span>'],
    ['What <b>happened</b>?<br><span lang="cs">Co se stalo?</span>', 'What <b>did you do</b>?<br><span lang="cs">Co jsi udělal?</span>'],
    ['How many people <b>came</b>?<br><span lang="cs">Kolik lidí přišlo?</span>', 'How many people <b>did you see</b>?<br><span lang="cs">Kolik lidí jsi viděl?</span>'],
  ])}
<h2>Small words go to the end</h2>${czs('Předložky patří na konec')}
<p>Czech starts with the preposition: <span lang="cs">S kým? O čem? Odkud?</span> English normally leaves it at the end: Who did you go <b>with</b>? What are you talking <b>about</b>? Where are you <b>from</b>?</p>${czs('Čeština začíná předložkou (S kým? O čem?), angličtina ji většinou nechá na konci: Who did you go with? What are you talking about?')}
<h2>Negative questions</h2>${czs('Záporné otázky')}
<p>They show surprise, a suggestion, or that you expect the answer yes: <b>Don’t you like</b> it? <b>Why don’t we go</b> by train? If you only want to ask politely, do not use a negative. “Nemáte vodu?” in a shop is <b>Do you have any water?</b></p>${czs('Záporná otázka vyjadřuje překvapení, návrh nebo to, že čekáš souhlas: Don’t you like it? Why don’t we go by train? Česká zdvořilá otázka „Nemáte vodu?“ je anglicky kladná: Do you have any water?')}`,
  steps: [
    ['1. Najdi pomocné sloveso ve větě', ['She is tired. Is she tired?', 'They can swim. Can they swim?', 'He has finished. Has he finished?', 'Prohodíš ho s osobou a je hotovo.']],
    ['2. Žádné tam není? Přidej do, does, did', ['You live here. Do you live here?', 'She lives here. Does she live here? (-s se přesune do does)', 'They lived here. Did they live here? (minulý čas se přesune do did)']],
    ['3. Tázací slovo dej úplně dopředu', ['Where do you live? Why is she tired? Za ním zůstává stejný vzorec.']],
    ['4. Odpověz krátce', ['Do you like it? Yes, I do. Ne „Yes, I like“. Samotné Yes může znít stroze.']],
  ],
  faq: [
    ['Can I ask a question without changing the order?', 'In speaking, yes, when you are surprised or want to check something: You’re leaving? In a normal question and in writing change the order: Are you leaving?', 'Můžu se zeptat bez změny slovosledu?', 'V řeči ano, když jsi překvapený nebo si něco ověřuješ: You’re leaving? V běžné otázce a písemně slovosled změň: Are you leaving?'],
    ['When do I say what and when which?', 'Which when there is a small group to choose from: Which colour do you want, red or blue? What when anything is possible: What colour is your car?', 'Kdy what a kdy which?', 'Which, když vybíráš z malé skupiny: Which colour do you want, red or blue? What, když je možné cokoli: What colour is your car?'],
    ['Is it “Who did tell you?” or “Who told you?”', 'Who told you? You ask about the person who did it, so there is no did.', 'Je správně „Who did tell you?“, nebo „Who told you?“', 'Who told you? Ptáš se na toho, kdo to udělal, takže žádné did.'],
    ['How do I answer “Don’t you like it?”', 'Yes, I do = I like it. No, I don’t = I don’t like it. Think about the fact, not about the question.', 'Jak odpovědět na „Don’t you like it?“', 'Yes, I do = líbí se mi to. No, I don’t = nelíbí. Řiď se skutečností, ne otázkou.'],
  ],
  mistakes: ['Where you live? → Where do you live?', 'What means this word? → What does this word mean?', 'Did you went there? → Did you go there?', 'Does he likes it? → Does he like it?', 'How long you are here? → How long have you been here?', 'About what are you thinking? → What are you thinking about?'],
  links: ['Polite questions', 'Question tags', 'Present simple', 'Past simple'],
  glyph: (Y) => `<path d="M10 14a5 5 0 1 1 7 4.500c-1.500.8-2 1.500-2 3"/><circle cx="15" cy="27" r="1.400" fill="${Y}" stroke="none"/><path d="M22 13h7M22 18h7M22 23h5" stroke="${Y}"/>`,
  worksheet: { gapHead: 'Write one word.', rule: '(question word) + do / does / did / is / can / have + person + verb: Where do you live? Who and what as the subject: no do. Who called?',
    gaps: [['___ your brother have a car?', 'A1'], ['What time ___ you get up yesterday?', 'A2'], ['How ___ do you go to the gym? — Twice a week.', 'A1'], ['Where ___ they going now?', 'A2'], ['___ is your new teacher like? — She’s great.', 'A2'], ['How long ___ you known Peter?', 'B1'], ['Who are you waiting ___? — My sister.', 'A2'], ['How ___ is your sister? — She’s nine.', 'A1']],
    choices: [['Where ___?', ['does he live', 'he lives', 'does he lives'], 'A1'], ['Who ___ my sandwich?', ['ate', 'did eat', 'did ate'], 'B1'], ['What ___ last night?', ['did you watch', 'you watched', 'did you watched'], 'A2'], ['___ you ever been to London?', ['Have', 'Did', 'Are'], 'A2'], ['Do you like it here? — Yes, I ___.', ['do', 'like', 'am'], 'A1'], ['Who ___ in that house?', ['lives', 'does live', 'live'], 'A2']] },
};
