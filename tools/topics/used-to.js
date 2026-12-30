module.exports = {
  name: 'Used to', cz: 'Dřívější zvyky (used to, would)', grammar: true, section: 'Grammar',
  ids: ['used-to-gap', 'used-to-quiz-b2', 'b2-used-to-get-used-to', 'used-to-wheel'], also: ['culture-quiz'],
  intro: 'Used to + verb is for old habits and for things that were true before, but not now: I used to run. We used to have a dog. In questions and after didn’t, write use without d: Did you use to run? When you say how long or how many times, use the past simple: I lived there for two years.',
  czIntro: 'Used to + sloveso říká, co jsi dřív dělal nebo co dřív platilo a teď už ne: I used to run (dřív jsem běhal). We used to have a dog (dřív jsme měli psa). V otázce a po didn’t píšeme use bez d: Did you use to run? Když říkáš, jak dlouho nebo kolikrát, použij past simple: I lived there for two years.',
  own: ({ czs, pic }) => `<h2>How I explain it in class</h2>${czs('Jak to vysvětluju v hodině')}
<p>You did something again and again, or something was true for a long time, and now it is over. That is <b>used to</b>. “I went to school every day” is correct too, but it doesn’t tell me that you stopped. “I <b>used to go</b> to school every day” does.</p>
${czs('Něco jsi dělal pořád dokola nebo něco dlouho platilo, a teď už je konec. To je used to. „I went to school every day“ je taky správně, ale neříká mi, že už tam nechodíš. „I used to go to school every day“ ano.')}
${pic('used-to')}
<p><b>When you speak, just say used to.</b> You will also hear <b>would</b>: “Every summer we <b>would go</b> to the lake.” You should understand it, but you don’t have to use it. Used to works every time you talk about an old habit.</p>
${czs('Když mluvíš, říkej prostě used to. Uslyšíš i would: „Every summer we would go to the lake“ (každé léto jsme jezdili k jezeru). Měl bys mu rozumět, ale používat ho nemusíš. Když mluvíš o starém zvyku, used to funguje vždycky.')}
<p><b>Are you getting ready for a B2 or C1 exam?</b> Then learn the difference between used to and would. It is in the table below. If you are not, you can skip it.</p>
${czs('Chystáš se na zkoušku B2 nebo C1? Pak se nauč rozdíl mezi used to a would. Je v tabulce níž. Jestli ne, klidně ho přeskoč.')}
<h2>Say it at a job interview</h2>${czs('Řekni to na pohovoru')}
<p>I teach used to to everybody who is preparing for an interview. It shows that you know English, and it is easier for you. After used to the verb never changes, so you don’t have to remember if it is regular or irregular: “I <b>used to work</b> in a hotel, but the boss wasn’t great. Then I worked in a shop. I <b>used to like</b> that job.”</p>
${czs('Used to učím každého, kdo se chystá na pohovor. Ukážeš, že anglicky umíš, a máš to jednodušší. Sloveso se po used to nemění, takže nemusíš přemýšlet, jestli je pravidelné, nebo nepravidelné: Dřív jsem pracoval v hotelu, ale šéf nebyl nic moc. Pak jsem pracoval v obchodě. Tu práci jsem měl rád.')}
<p><b>My own story:</b> I think used to helped me win a job interview. She asked me if I lived in Pardubice, and I said:</p>
${czs('Moje vlastní zkušenost: myslím, že mi used to pomohlo uspět na pohovoru. Zeptala se mě, jestli bydlím v Pardubicích, a já řekl:')}
${pic('interview')}
<p>I could see it in her eyes: okay, he knows.</p>
${czs('Viděl jsem jí to na očích: dobrý, ten to umí.')}
<p><b>Be careful:</b> when you say <b>how long</b> or <b>how many times</b>, use the past simple. I <b>worked</b> there <b>for three years</b>. Not “I used to work there for three years”.</p>
${czs('Pozor: když říkáš, jak dlouho nebo kolikrát, použij past simple. I worked there for three years = pracoval jsem tam tři roky. Ne „I used to work there for three years“.')}`,
  chart: ({ czs, tbl, cc, exl }) => `<h2>Chart: how to form used to</h2>${czs('Tabulka: jak se tvoří used to')}
${tbl(['', 'Form', 'Example'], [
    ['+', 'used to + verb', 'She <b>used to have</b> long hair.' + cc('Dřív měla dlouhé vlasy.')],
    ['−', 'didn’t use to + verb', 'We <b>didn’t use to have</b> a car.' + cc('Dřív jsme neměli auto.')],
    ['?', 'did … use to + verb?', '<b>Did</b> you <b>use to play</b> football?' + cc('Hrával jsi fotbal?')],
  ])}
<p>After did and didn’t write <b>use</b> without d, because did already shows the past. You can also say <b>never used to</b>: He never used to cook. Practise: ${exl('used-form-circle', 'used to or use to?')}</p>${czs('Po did a didn’t píšeme use bez d, minulost už je v did. Můžeš říct i never used to: He never used to cook (dřív nikdy nevařil).')}
<p>Used to speaks only about the past. For a habit you have now, use the present simple with usually: I <b>usually get up</b> at six. Not “I use to get up”. More in <a href="topic-how-often.html"><b>How often?</b></a></p>${czs('Used to je jen pro minulost. „Obvykle vstávám v šest“ = I usually get up at six. Ne „I use to get up“. Víc v článku How often?')}
<h2>For the exam: used to, would or the past simple?</h2>${czs('Ke zkoušce: used to, would, nebo past simple?')}
${tbl(['', 'Use', 'Example'], [
    ['used to', 'old habits and old states' + cc('dřívější zvyky a stavy'), 'We <b>used to go</b> skiing. We <b>used to have</b> a dog.' + cc('Jezdívali jsme lyžovat. Měli jsme psa.')],
    ['would', 'only repeated actions, when the time is clear' + cc('jen opakované děje, když je jasné, kdy'), 'Every winter we <b>would go</b> to the mountains.' + cc('Každou zimu jsme jezdili na hory.')],
    ['past simple', 'one event, or how many times, how long' + cc('jedna událost, nebo kolikrát a jak dlouho'), 'I <b>went</b> there twice. I <b>lived</b> there for six years.' + cc('Byl jsem tam dvakrát. Bydlel jsem tam šest let.')],
  ])}
<p>With states (be, have, live, like, know) would does not work: I <b>used to have</b> a dog, not “I would have a dog”. In stories people often start with used to and go on with would: We <b>used to spend</b> the summer at my grandma’s. We <b>would swim</b> all day. Practise: ${exl('used-or-past-circle', 'used to or the past simple?')} and ${exl('used-to-quiz-b2', 'used to and would')}</p>${czs('U stavů (be, have, live, like, know) would nejde: I used to have a dog. Ve vyprávění se často začíná s used to a pokračuje s would: Léto jsme trávili u babičky. Celý den jsme plavali.')}
<h2>Be careful: I’m used to it</h2>${czs('Pozor: I’m used to it')}
<p>It looks almost the same, but the meaning is different. Look at the word before <b>used</b>.</p>${czs('Vypadá to skoro stejně, ale význam je jiný. Podívej se na slovo před used.')}
${tbl(['', 'Meaning', 'Example'], [
    ['used to + verb', 'true in the past, not now' + cc('dřív ano, teď ne'), 'I <b>used to live</b> in Ostrava.' + cc('Dřív jsem bydlel v Ostravě.')],
    ['be used to + noun / -ing', 'it is normal for me' + cc('je to pro mě normální'), 'I<b>’m used to living</b> alone.' + cc('Jsem zvyklý bydlet sám.')],
    ['get used to + noun / -ing', 'it is becoming normal' + cc('zvykám si'), 'I<b>’m getting used to living</b> alone.' + cc('Zvykám si bydlet sám.')],
  ])}
<p>The last two have their own article: <a href="topic-be-used-to-get-used-to.html"><b>Be used to, get used to</b></a>.</p>${czs('Poslední dva mají vlastní článek: Be used to, get used to.')}`,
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
  links: ['Be used to, get used to', 'Past simple', 'How often?', 'Verbs with -ing or to', 'Passive voice', 'Past continuous'],
  glyph: (Y) => `<circle cx="18" cy="18" r="9.500"/><path d="M18 12.500V18l-4 3" stroke="${Y}"/><path d="M8.500 13.500l-2.500-3M8.500 13.500l3.500-.5"/>`,
  worksheet: { gapHead: 'Write used to, use to, or the right form of the verb in brackets.', rule: 'used to + verb = in the past, not now. be used to + -ing = it is normal for me. get used to + -ing = it is becoming normal. After did: use to.',
    gaps: [['My grandpa ___ be a baker. Now he is retired.', 'B1'], ['Did you ___ walk to school?', 'B1'], ['I didn’t ___ like olives, but now I love them.', 'B1'], ['She used to ___ in a band, but the band broke up. (sing)', 'B1'], ['He is a night guard. He is used to ___ in the day. (sleep)', 'B2'], ['I moved here a week ago. I’m still getting used to ___ on the left. (drive)', 'B2']],
    choices: [['There ___ a playground here.', ['used to be', 'is used to be', 'used to being'], 'B1'], ['Don’t worry, you’ll soon ___ the cold water.', ['get used to', 'used to', 'be use to'], 'B2'], ['We ___ in that house for ten years.', ['lived', 'used to live', 'would live'], 'B2'], ['I ___ coffee every morning now.', ['drink', 'use to drink', 'used to drink'], 'B1'], ['She isn’t used to ___ in front of people.', ['speaking', 'speak', 'spoke'], 'B2']] },
};
