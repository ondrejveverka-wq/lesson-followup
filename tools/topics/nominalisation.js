module.exports = {
  name: 'Nominalisation', cz: 'Nominalizace: ze slovesa podstatné jméno', grammar: true, section: 'Grammar',
  ids: ['nom-noun-gap', 'nom-prep-quiz', 'nom-rewrite-write', 'nom-verb-circle', 'nom-build-order'],
  intro: 'They closed the school and people were angry → The closure of the school caused anger. The verb became a noun, and the sentence suddenly sounds like a report. This is the quickest way to make your writing more formal.',
  czIntro: 'They closed the school and people were angry → The closure of the school caused anger. Ze slovesa se stalo podstatné jméno a věta najednou zní jako ze zprávy. Je to nejrychlejší způsob, jak psát formálněji. Čeština to umí taky: zavřeli školu → zavření školy.',
  chart: ({ czs, tbl, plainTbl }) => `<h2>Chart: from a verb or an adjective to a noun</h2>${czs('Tabulka: ze slovesa nebo přídavného jména podstatné')}
${tbl(['Ending', 'From', 'To'], [
    ['-ion', 'decide, expand, reduce, introduce', 'decision, expansion, reduction, introduction'],
    ['-ment', 'improve, develop, agree', 'improvement, development, agreement'],
    ['-al', 'refuse, arrive, approve, propose', 'refusal, arrival, approval, proposal'],
    ['-ure', 'fail, close, depart', 'failure, closure, departure'],
    ['-ence, -ance', 'absent, important, perform', 'absence, importance, performance'],
    ['-ity', 'able, possible, similar', 'ability, possibility, similarity'],
    ['the same word', 'rise, fall, increase, change, demand', 'a rise, a fall, an increase, a change, demand'],
    ['irregular', 'grow, choose, lose, analyse', 'growth, choice, loss, analysis'],
  ])}
<p>There is no rule that tells you the ending. Learn the noun together with the verb.</p>${czs('Žádné pravidlo ti koncovku neprozradí. Uč se podstatné jméno rovnou se slovesem.')}
<h2>What changes in the sentence</h2>${czs('Co se ve větě změní')}
${plainTbl(['Everyday', 'Formal'], [
    ['The river <b>rose quickly</b>.', 'the <b>quick rise</b> of the river'],
    ['She <b>refused to</b> sign.', '<b>her refusal to</b> sign'],
    ['They <b>introduced</b> new rules.', 'the <b>introduction of</b> new rules'],
    ['We <b>need</b> more doctors.', 'the <b>need for</b> more doctors'],
  ])}
<p>Three things move: the adverb becomes an adjective (quickly → quick), the person becomes a possessive (she → her), and the object gets <b>of</b>.</p>${czs('Změní se tři věci: z příslovce je přídavné jméno (quickly → quick), z osoby přivlastnění (she → her) a předmět dostane of.')}
<h2>Which preposition?</h2>${czs('Která předložka?')}
${tbl(['Preposition', 'Nouns', 'Example'], [
    ['in', 'increase, rise, fall, change, improvement', 'a fall <b>in</b> temperature'],
    ['for', 'reason, need, demand, request', 'a request <b>for</b> help'],
    ['on', 'effect, impact, influence, attack', 'an influence <b>on</b> children'],
    ['to', 'solution, answer, reaction, damage', 'a reaction <b>to</b> the news'],
    ['of', 'lack, risk, cause, knowledge', 'a lack <b>of</b> time'],
  ])}
<h2>Which verb goes with the noun?</h2>${czs('Které sloveso k podstatnému jménu patří?')}
<p>The action is now a noun, so the sentence needs a new verb: <b>reach</b> a decision, <b>conduct</b> research, <b>carry out</b> a survey, <b>give</b> an explanation, <b>take</b> into account.</p>${czs('Děj je teď podstatné jméno, a věta proto potřebuje nové sloveso: reach a decision, conduct research, carry out a survey, give an explanation, take into account.')}
<h2>Don’t overdo it</h2>${czs('Nepřeháněj to')}
<p>“The implementation of the improvement of the communication” is not good style in any language. One or two such nouns in a sentence are enough. They can also hide who did it: <b>The cancellation of the flight</b> doesn’t say who cancelled it.</p>${czs('„Implementace zlepšení komunikace“ není dobrý styl v žádném jazyce. Jedno až dvě taková slova ve větě stačí. Navíc umí schovat viníka: The cancellation of the flight neřekne, kdo let zrušil.')}`,
  steps: [
    ['1. Najdi sloveso, které nese význam', ['They decided to move. Nejdůležitější je decided.']],
    ['2. Udělej z něj podstatné jméno', ['decided → their decision. Osoba se změní na their.']],
    ['3. Připoj zbytek', ['Buď to + sloveso (their decision to move), nebo předložku (the closure of the shop, an increase in prices).']],
    ['4. Dej větě nové sloveso', ['Their decision to move surprised us. Často se hodí cause, lead to, surprise, mean.']],
  ],
  faq: [
    ['When should I use it?', 'In reports, essays, formal e-mails and headlines. In conversation verbs are better: say “they closed the shop”, not “the closure of the shop took place”.', 'Kdy to použít?', 'Ve zprávách, esejích, formálních mailech a titulcích. V hovoru jsou lepší slovesa: řekni „they closed the shop“, ne „the closure of the shop took place“.'],
    ['An increase in or an increase of?', 'In names the thing that grew: an increase in prices. Of gives the number: an increase of 5%.', 'An increase in, nebo an increase of?', 'In řekne, co vzrostlo: an increase in prices. Of řekne o kolik: an increase of 5 %.'],
    ['Closing or closure?', 'Both exist. The -ing form with the and of describes the activity: the closing of the gates. If there is a special noun, formal texts usually choose it: the closure of the factory.', 'Closing, nebo closure?', 'Existuje obojí. Tvar -ing s the a of popisuje činnost: the closing of the gates. Když existuje zvláštní podstatné jméno, formální texty si většinou vyberou to: the closure of the factory.'],
  ],
  mistakes: ['an increase of the prices → an increase in prices', 'the reason of the delay → the reason for the delay', 'We made a research → We did some research', 'his refuse to help → his refusal to help', 'the influence to children → the influence on children', 'The analyse shows → The analysis shows'],
  links: ['Word formation', 'Collocations', 'Hedging and impersonal passives', 'Prepositions'],
  glyph: (Y) => `<rect x="7" y="13" width="9" height="10" rx="2"/><path d="M18 18h5l-2-2M23 18l-2 2" /><rect x="25" y="11" width="5" height="14" rx="1.500" stroke="${Y}"/>`,
  worksheet: { gapHead: 'Write one word: a noun or a preposition.', rule: 'Verb → noun: decide → decision, refuse → refusal, fail → failure, grow → growth. Then change the rest: quickly → quick, she → her, object → of. Increase in, reason for, effect on, solution to, lack of.',
    gaps: [['The ___ (arrive) of the queen was shown on TV.', 'C1'], ['There was a sudden fall ___ temperature.', 'C1'], ['Her ___ (decide) to leave was a shock.', 'C1'], ['The ___ (close) of the hospital made people angry.', 'C1'], ['We don’t know the reason ___ his silence.', 'C1'], ['The ___ (lose) of his job changed him.', 'C1'], ['Nobody noticed my ___ (absent).', 'C1']],
    choices: [['They ___ an agreement at midnight.', ['reached', 'came', 'arrived'], 'C1'], ['Noise has a bad effect ___ sleep.', ['on', 'to', 'in'], 'C1'], ['his ___ to pay the fine', ['refusal', 'refuse', 'refusing of'], 'C1'], ['the ___ growth of the city', ['rapid', 'rapidly', 'rapidity'], 'C1'], ['Scientists ___ research into bees.', ['conduct', 'make', 'give'], 'C1']] },
};
