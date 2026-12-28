module.exports = {
  name: 'Used to', cz: 'Used to, be used to, get used to', grammar: true, section: 'Grammar',
  ids: ['used-to-gap', 'used-to-quiz-b2', 'b2-used-to-get-used-to', 'used-to-wheel'], also: ['culture-quiz'],
  intro: 'Two small words, three meanings. I used to run = I did it in the past, now I don’t. I’m used to running = it is normal for me. I’m getting used to running = it is slowly becoming normal. The word before used and the verb after to tell you which one it is.',
  czIntro: 'Dvě malá slova, tři významy. I used to run = dřív jsem běhal, teď už ne. I’m used to running = jsem na to zvyklý. I’m getting used to running = zvykám si na to. Který význam to je, poznáš podle slova před used a slovesa za to.',
  chart: ({ czs, tbl }) => `<h2>Chart: three meanings</h2>${czs('Tabulka: tři významy')}
${tbl(['', 'Meaning', 'Example'], [
    ['used to + verb', 'true in the past, not now', 'I <b>used to live</b> in Ostrava.<br><span lang="cs">Dřív jsem bydlel v Ostravě.</span>'],
    ['be used to + noun / -ing', 'it is normal for me', 'I<b>’m used to living</b> alone.<br><span lang="cs">Jsem zvyklý bydlet sám.</span>'],
    ['get used to + noun / -ing', 'it is becoming normal', 'I<b>’m getting used to living</b> alone.<br><span lang="cs">Zvykám si bydlet sám.</span>'],
  ])}
<h2>Used to: the past that is over</h2>${czs('Used to: minulost, která už neplatí')}
${tbl(['', 'Form', 'Example'], [
    ['+', 'used to + verb', 'She <b>used to have</b> long hair.'],
    ['−', 'didn’t use to + verb', 'We <b>didn’t use to have</b> a car.'],
    ['?', 'did … use to + verb?', '<b>Did</b> you <b>use to play</b> football?'],
  ])}
<p>After did and didn’t write <b>use</b> without d, because did already shows the past. You can also say <b>never used to</b>: He never used to cook.</p>${czs('Po did a didn’t píšeme use bez d, minulost už je v did. Můžeš říct i never used to: He never used to cook.')}
<p>Used to speaks only about the past. For a habit you have now, use the present simple with usually: I <b>usually get up</b> at six. Not “I use to get up”.</p>${czs('Used to je jen pro minulost. „Obvykle vstávám v šest“ = I usually get up at six. Ne „I use to get up“.')}
<h2>Used to, would or the past simple?</h2>${czs('Used to, would, nebo past simple?')}
${tbl(['', 'Use', 'Example'], [
    ['used to', 'old habits and old states', 'We <b>used to go</b> skiing. We <b>used to have</b> a dog.'],
    ['would', 'only repeated actions, when the time is clear', 'Every winter we <b>would go</b> to the mountains.'],
    ['past simple', 'one event, or how many times, how long', 'I <b>went</b> there twice. I <b>lived</b> there for six years.'],
  ])}
<p>With states (be, have, live, like, know) would does not work: I <b>used to have</b> a dog, not “I would have a dog”.</p>${czs('U stavů (be, have, live, like, know) would nejde: I used to have a dog. Když říkáš, kolikrát nebo jak dlouho, použij past simple: I lived there for six years.')}
<h2>Be used to and get used to</h2>${czs('Be used to a get used to')}
<p>Here <b>to</b> is a preposition, so a noun, a pronoun or <b>-ing</b> follows: I’m used to <b>the noise</b>. I’m used to <b>it</b>. I’m used to <b>sleeping</b> with the window open.</p>${czs('To je tady předložka, proto za ní stojí podstatné jméno, zájmeno nebo -ing: I’m used to the noise. I’m used to it. I’m used to sleeping…')}
<p>Be and get change with the time: I <b>wasn’t</b> used to it. You <b>will get</b> used to it. She <b>has got</b> used to it. The word used stays the same.</p>${czs('Čas ukazuje be nebo get: I wasn’t used to it. You will get used to it. She has got used to it. Slovo used se nemění.')}`,
  steps: [
    ['1. Je před used sloveso be nebo get?', ['Není: mluvíš o tom, co bylo dřív. I used to smoke.', 'Je: mluvíš o zvyku. I am used to it. I got used to it.']],
    ['2. Vyber tvar za to', ['used to + základní tvar: used to work', 'be / get used to + -ing: am used to working']],
    ['3. Zkus to česky', ['„Dřív jsem…“ = used to. „Jsem zvyklý…“ = be used to. „Zvykám si, zvykl jsem si…“ = get used to.']],
  ],
  faq: [
    ['Is it “didn’t use to” or “didn’t used to”?', 'Write didn’t use to. In speech you cannot hear the difference, so you may also see didn’t used to, but at school and in exams it is a mistake.', 'Je správně „didn’t use to“, nebo „didn’t used to“?', 'Piš didn’t use to. V řeči rozdíl neslyšíš, proto uvidíš i didn’t used to, ale ve škole a u zkoušky je to chyba.'],
    ['Can I use “used to” with “for five years”?', 'No. When you say how long, use the past simple: I worked there for five years.', 'Můžu použít „used to“ s „for five years“?', 'Ne. Když říkáš, jak dlouho, použij past simple: I worked there for five years.'],
    ['What does “This key is used to open the gate” mean?', 'That is the passive of use: people use the key to open the gate. It has nothing to do with habits.', 'Co znamená „This key is used to open the gate“?', 'To je trpný rod slovesa use: klíč se používá k otevření brány. Se zvykem to nemá nic společného.'],
  ],
  mistakes: ['I use to get up at six → I usually get up at six', 'Did you used to live here? → Did you use to live here?', 'I am used to get up early → I am used to getting up early', 'I used to living in Brno → I used to live in Brno', 'I would have long hair as a child → I used to have long hair as a child'],
  links: ['Past simple', 'Verbs with -ing or to', 'Passive voice', 'Past continuous'],
  glyph: (Y) => `<circle cx="18" cy="18" r="9.500"/><path d="M18 12.500V18l-4 3" stroke="${Y}"/><path d="M8.500 13.500l-2.500-3M8.500 13.500l3.500-.5"/>`,
  worksheet: { gapHead: 'Write used to, use to, or the right form of the verb in brackets.', rule: 'used to + verb = in the past, not now. be used to + -ing = it is normal for me. get used to + -ing = it is becoming normal. After did: use to.',
    gaps: [['My grandpa ___ be a baker. Now he is retired.', 'B1'], ['Did you ___ walk to school?', 'B1'], ['I didn’t ___ like olives, but now I love them.', 'B1'], ['She used to ___ in a band, but the band broke up. (sing)', 'B1'], ['He is a night guard. He is used to ___ in the day. (sleep)', 'B2'], ['I moved here a week ago. I’m still getting used to ___ on the left. (drive)', 'B2']],
    choices: [['There ___ a playground here.', ['used to be', 'is used to be', 'used to being'], 'B1'], ['Don’t worry, you’ll soon ___ the cold water.', ['get used to', 'used to', 'be use to'], 'B2'], ['We ___ in that house for ten years.', ['lived', 'used to live', 'would live'], 'B2'], ['I ___ coffee every morning now.', ['drink', 'use to drink', 'used to drink'], 'B1'], ['She isn’t used to ___ in front of people.', ['speaking', 'speak', 'spoke'], 'B2']] },
};
