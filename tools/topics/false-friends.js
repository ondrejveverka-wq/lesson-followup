module.exports = {
  name: 'False friends', cz: 'Zrádná slova v angličtině', grammar: true, section: 'Words and phrases',
  ids: ['false-friends-match', 'false-friends-quiz', 'mistake-16-choose', 'mistake-16-fix'], also: ['biz-false-friends-b2', 'acc-mistakes-b2-circle'],
  intro: 'A false friend looks like a Czech word but means something else. Actually is not aktuálně, a chef is not your šéf, and a sympathetic person is not sympatický. These words are dangerous because the sentence is correct, only the meaning is different.',
  czIntro: 'Zrádné slovo vypadá jako české, ale znamená něco jiného. Actually není aktuálně, chef není šéf a sympathetic neznamená sympatický. Jsou nebezpečná tím, že věta je gramaticky správně, jen říká něco jiného, než chceš.',
  chart: ({ czs, tbl }) => `<h2>Chart: ten to learn first</h2>${czs('Tabulka: deset, kterými se vyplatí začít')}
${tbl(['English word', 'It means', 'Your Czech word in English'], [
    ['actual, actually', '<span lang="cs">skutečný, vlastně</span>', '<span lang="cs">aktuální</span> = <b>current</b>'],
    ['eventually', '<span lang="cs">nakonec</span>', '<span lang="cs">eventuálně</span> = <b>possibly</b>'],
    ['sympathetic', '<span lang="cs">soucitný, chápavý</span>', '<span lang="cs">sympatický</span> = <b>nice, likeable</b>'],
    ['sensible', '<span lang="cs">rozumný</span>', '<span lang="cs">citlivý, senzibilní</span> = <b>sensitive</b>'],
    ['chef', '<span lang="cs">šéfkuchař</span>', '<span lang="cs">šéf</span> = <b>boss</b>'],
    ['gymnasium, gym', '<span lang="cs">tělocvična, posilovna</span>', '<span lang="cs">gymnázium</span> = <b>grammar school</b>'],
    ['recipe', '<span lang="cs">recept na jídlo</span>', '<span lang="cs">recept od lékaře</span> = <b>prescription</b>'],
    ['pension', '<span lang="cs">důchod</span>', '<span lang="cs">penzion</span> = <b>guesthouse</b>'],
    ['novel', '<span lang="cs">román</span>', '<span lang="cs">novela (kniha)</span> = <b>novella</b>'],
    ['pathetic', '<span lang="cs">ubohý, žalostný</span>', '<span lang="cs">patetický</span> = <b>over-emotional</b>'],
  ])}
<h2>At work</h2>${czs('V práci')}
${tbl(['English word', 'It means', 'Your Czech word in English'], [
    ['control', '<span lang="cs">řídit, ovládat</span>', '<span lang="cs">kontrolovat</span> = <b>check</b>'],
    ['provision', '<span lang="cs">zajištění, ustanovení</span>', '<span lang="cs">provize</span> = <b>commission</b>'],
    ['prospect', '<span lang="cs">vyhlídka</span>', '<span lang="cs">prospekt, leták</span> = <b>brochure, leaflet</b>'],
    ['evidence', '<span lang="cs">důkazy</span>', '<span lang="cs">evidence</span> = <b>records</b>'],
    ['concurrence', '<span lang="cs">shoda, souběh</span>', '<span lang="cs">konkurence</span> = <b>competition</b>'],
    ['billion', '<span lang="cs">miliarda</span>', '<span lang="cs">bilion</span> = <b>trillion</b>'],
  ])}
<h2>See the difference</h2>${czs('Všimni si rozdílu')}
<ul><li>I thought he was a teacher. <b>Actually</b>, he is a doctor.${czs('Myslel jsem, že je učitel. Ve skutečnosti je lékař.')}</li>
<li>What is the <b>current</b> price?${czs('Jaká je aktuální cena?')}</li>
<li>We waited for two hours and <b>eventually</b> the bus came.${czs('Čekali jsme dvě hodiny a autobus nakonec přijel.')}</li>
<li>When my dog died, my neighbours were very <b>sympathetic</b>.${czs('Když mi umřel pes, sousedé měli velké pochopení.')}</li>
<li>Please <b>check</b> the numbers before you send them.${czs('Než ta čísla pošleš, prosím zkontroluj je.')}</li></ul>
<h2>Same word, only part of the meaning</h2>${czs('Stejné slovo, jen část významu')}
<p>Some words are half friends. A <b>programme</b> can be on TV, but the plan for the day is a <b>schedule</b> or your <b>plans</b>. An <b>action</b> is something you do, but a Czech “akce” is an <b>event</b> (a party, a concert) or a <b>special offer</b> in a shop.</p>${czs('Některá slova sedí jen napůl. Programme je v televizi, ale „mám program“ = I have plans. Action je čin, ale česká „akce“ je event (večírek, koncert) nebo special offer (sleva v obchodě).')}`,
  steps: [
    ['1. Slovo, které vypadá česky, si ověř', ['Koncovky -ální a -ual, -tický a -tic lákají k doslovnému překladu. Podívej se do slovníku na první význam a na příklad.']],
    ['2. Uč se dvojici najednou', ['actually = vlastně, currently = aktuálně. Obě slova v jedné větě: He is currently in Brno. Actually, he lives there.']],
    ['3. Možná? Řekni maybe nebo possibly', ['„Eventuálně přijdu v úterý“ = I could possibly come on Tuesday. „I will eventually come“ znamená, že nakonec přijdeš, jen to potrvá.']],
  ],
  faq: [
    ['What does actually mean?', 'In fact, really. We use it to correct something or to add a surprise: It looks difficult, but actually it is easy. For the time now say currently, at the moment or now.', 'Co znamená actually?', 'Vlastně, ve skutečnosti. Něco tím opravujeme nebo přidáváme překvapení: It looks difficult, but actually it is easy. O současnosti řekni currently, at the moment nebo now.'],
    ['How do I say “gymnázium” in English?', 'There is no exact word. In Britain a grammar school is the closest, because it chooses students by an exam. In America say an academic high school. A gym is only for sport.', 'Jak se anglicky řekne „gymnázium“?', 'Přesné slovo není. V Británii je nejblíž grammar school, protože vybírá studenty podle zkoušky. V Americe řekni academic high school. Gym je jen na sport.'],
    ['Is my boss sympathetic?', 'If you mean that he is a nice person, say My boss is really nice. Sympathetic means that he listens and understands when you have a problem.', 'Je můj šéf „sympathetic“?', 'Pokud myslíš, že je milý, řekni My boss is really nice. Sympathetic znamená, že má pochopení, když máš problém.'],
  ],
  mistakes: ['The actual temperature is −2 now → The current temperature is −2', 'Eventually I can come on Monday (= maybe) → I could possibly come on Monday', 'My chef gave me a day off → My boss gave me a day off', 'I study at a gymnasium → I go to a grammar school', 'The doctor gave me a recipe → The doctor gave me a prescription', 'He controlled my homework → He checked my homework'],
  links: ['Make or do', 'Say, tell, speak, talk', 'Business English', 'Word formation'],
  glyph: (Y) => `<circle cx="13" cy="18" r="6"/><circle cx="23" cy="18" r="6" stroke="${Y}"/><path d="M15 27l6-18"/>`,
  worksheet: { gapHead: 'Say it in English. Write one word.', rule: 'actually = vlastně, currently = aktuálně. eventually = nakonec, possibly = eventuálně. chef = šéfkuchař, boss = šéf. sympathetic = soucitný, nice = sympatický.',
    gaps: [['The ___ situation is difficult. (aktuální)', 'B1'], ['My ___ is on holiday this week. (šéf)', 'B1'], ['The doctor wrote me a ___. (recept)', 'B1'], ['Could you ___ my email before I send it? (zkontrolovat)', 'B1'], ['We stayed in a small ___ by the lake. (penzion)', 'B1'], ['Her new boyfriend is really ___. (sympatický)', 'B1'], ['We have a lot of ___ in this business. (konkurence)', 'B2']],
    choices: [['I looked everywhere and ___ found my keys in the fridge.', ['eventually', 'possibly', 'currently'], 'B1'], ['It looks old, but ___ it is new.', ['actually', 'currently', 'eventually'], 'B1'], ['Take a coat. Be ___!', ['sensible', 'sensitive', 'sympathetic'], 'B1'], ['He is reading a ___ by Karel Čapek.', ['novel', 'recipe', 'pension'], 'B1'], ['The police found new ___.', ['evidence', 'evidences', 'provision'], 'B2']] },
};
