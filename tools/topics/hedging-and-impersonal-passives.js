module.exports = {
  name: 'Hedging and impersonal passives', cz: 'Opatrné vyjadřování a neosobní trpný rod', grammar: true, section: 'Grammar',
  match: /^Hedging and impersonal passives$/i, /* the road exercises of tools/roads carry the article's name */
  ids: ['hedging-c1-quiz', 'c1-hedging', 'hedge-passive-write', 'hedge-infinitive-circle', 'hedge-word-gap', 'hedge-soften-quiz', 'hedge-build-order'],
  intro: 'It is believed that… She is said to be… This may suggest… In reports, news and polite discussion you don’t say everything at full volume. Hedging means leaving a little space for the chance that you are wrong.',
  czIntro: 'It is believed that… She is said to be… This may suggest… Ve zprávách, esejích a zdvořilé debatě se neříká všechno naplno. Hedging znamená nechat trochu místa pro možnost, že se pleteš. Česky: zdá se, údajně, prý, do jisté míry.',
  chart: ({ czs, tbl, plainTbl }) => `<h2>Chart: from very sure to careful</h2>${czs('Tabulka: od velmi jistého k opatrnému')}
${tbl(['How sure', 'Example'], [
    ['a fact', 'The diet <b>causes</b> headaches.'],
    ['strong', 'The diet <b>is likely to cause</b> headaches.'],
    ['careful', 'The diet <b>may cause</b> headaches.'],
    ['very careful', 'The diet <b>might, in some cases, cause</b> headaches.'],
  ])}
<h2>Tools for careful sentences</h2>${czs('Nástroje na opatrné věty')}
${tbl(['Tool', 'Examples'], [
    ['modal verbs', 'may, might, could'],
    ['verbs', 'seem, appear, tend to, suggest, indicate'],
    ['adverbs', 'probably, possibly, arguably, apparently, largely'],
    ['phrases', 'to some extent, in most cases, as far as I know, in all likelihood'],
    ['it + would', 'It would seem that…, It would appear that…'],
  ])}
<p><b>Arguably</b> means that you could give good reasons for it: She is arguably our best player. <b>Apparently</b> means that you heard or read it: Apparently, they are selling the house.</p>${czs('Arguably = dá se dobře obhájit, že (podle mnohých). Apparently = prý, podle toho, co jsem slyšel nebo četl. Ani jedno není „argumentačně“ nebo „zjevně“.')}
<h2>It is said that… He is said to…</h2>${czs('Říká se, že… On prý…')}
<p>When the source is not important or not known, use the passive of say, think, believe, know, expect, report or estimate. There are two ways:</p>${czs('Když zdroj není důležitý nebo ho neznáme, použij trpný rod sloves say, think, believe, know, expect, report nebo estimate. Jsou dvě možnosti:')}
${tbl(['Start', 'Pattern', 'Example'], [
    ['it', 'it is + said + that + sentence', '<b>It is said that</b> the lake has no bottom.'],
    ['the person or thing', 'subject + is + said + to + verb', 'The lake <b>is said to have</b> no bottom.'],
  ])}
<h2>Which infinitive?</h2>${czs('Který infinitiv?')}
${tbl(['Time', 'Form', 'Example'], [
    ['now or always', 'to do', 'He is said <b>to own</b> an island.'],
    ['right now', 'to be doing', 'He is thought <b>to be hiding</b> in Spain.'],
    ['earlier', 'to have done', 'He is known <b>to have worked</b> as a spy.'],
    ['earlier, passive', 'to have been done', 'The ring is believed <b>to have been lost</b> at sea.'],
  ])}
<p>The first verb shows when people say it: he <b>is</b> said to… (now), he <b>was</b> said to… (then). The infinitive shows when it happened.</p>${czs('První sloveso ukazuje, kdy se to říká: is said (teď), was said (tehdy). Infinitiv ukazuje, kdy se to stalo.')}
<p>It works with <b>there</b> too: There <b>are believed to be</b> two copies.</p>${czs('Funguje to i s there: There are believed to be two copies = podle všeho existují dvě kopie.')}
<h2>One hedge is enough</h2>${czs('Jedna pojistka stačí')}
<p>“It might possibly seem that perhaps…” says nothing. Choose one or two careful words, and keep strong sentences for things you can prove.</p>${czs('„It might possibly seem that perhaps…“ neříká nic. Vyber jedno až dvě opatrná slova a silné věty si nech na to, co umíš dokázat.')}`,
  steps: [
    ['1. Zeptej se: vím to jistě?', ['Ano: napiš to přímo. Ne: přidej may, seem to nebo it is thought that.']],
    ['2. Prý, údajně = is said to, is reported to', ['Prý je bohatý: He is said to be rich. Údajně utekl: He is reported to have escaped.']],
    ['3. Hlídej čas infinitivu', ['Děj je dřív než to, kdy se o něm mluví: to have + příčestí minulé.']],
    ['4. I v e-mailu', ['Místo You made a mistake napiš There seems to be a mistake. Říká to totéž a nikoho to neurazí.']],
  ],
  faq: [
    ['Is hedging a sign of weak English?', 'No. In academic and business English it shows that you know the limits of your information. Too much of it, though, sounds as if you had no opinion.', 'Je opatrné vyjadřování známkou slabé angličtiny?', 'Ne. V odborné a firemní angličtině ukazuje, že znáš hranice svých informací. Když je ho ale moc, zní to, jako bys neměl názor.'],
    ['He is supposed to be rich. Is that the same?', 'Nearly. Supposed to can mean “people say”, but also “should”: You are supposed to be here at eight. Said to has only the first meaning.', 'He is supposed to be rich. Je to totéž?', 'Skoro. Supposed to může znamenat „prý“, ale i „má“: You are supposed to be here at eight. Said to má jen ten první význam.'],
    ['Can I say “I am said that…”?', 'No. Either It is said that I…, or I am said to… . And “řekli mi, že” is I was told that.', 'Můžu říct „I am said that…“?', 'Ne. Buď It is said that I…, nebo I am said to… . A „řekli mi, že“ je I was told that.'],
  ],
  mistakes: ['He is said that he is rich → He is said to be rich', 'She is believed to leave yesterday → She is believed to have left yesterday', 'It says that the castle is haunted (říká se) → It is said that the castle is haunted', 'It is seem that → It seems that', 'Children tend forgetting things → Children tend to forget things'],
  links: ['Passive voice', 'Modal verbs', 'Reported speech', 'Nominalisation'],
  glyph: (Y) => `<path d="M8 22c3-6 6-6 10 0s7 6 10 0"/><path d="M8 14c3-6 6-6 10 0s7 6 10 0" stroke="${Y}"/>`,
  worksheet: { gapHead: 'Write the missing words. Use the verb in brackets if there is one.', rule: 'It is said that he lives here = He is said to live here. Now: to do. Right now: to be doing. Earlier: to have done. Careful words: may, seem to, tend to, arguably, to some extent.',
    gaps: [['The house is said ___ (be) very old.', 'C1'], ['She is thought to ___ (leave) the country last week.', 'C1'], ['People here tend ___ drive too fast.', 'C1'], ['I agree with you to some ___.', 'C1'], ['The gang is believed to be ___ (hide) in the forest right now.', 'C1'], ['As ___ as I know, the office is closed today.', 'C1']],
    choices: [['He is known ___ three novels before he died.', ['to have written', 'to write', 'that he wrote'], 'C1'], ['It ___ that nobody was hurt.', ['would appear', 'is appear', 'would be appear'], 'C1'], ['There ___ a mistake in the bill.', ['seems to be', 'seems being', 'is seem to be'], 'C1'], ['___ expected that the talks will continue.', ['It is', 'There is', 'That is'], 'C1'], ['The data ___ that the plan is working.', ['suggest', 'suggest us', 'are suggest'], 'C1']] },
};
