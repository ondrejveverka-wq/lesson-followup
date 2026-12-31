/* Units 32, 43, 44. Round 1: English Grammar in Use, round 2: Cambridge Grammar (need, passive forms, get passive). */
module.exports = ({ tbl, plainTbl, cc, exl, h, see, p, pair, blocks, sqn, time }) => ({
  'Modal verbs': () => h('Needn’t and don’t need to', 'Needn’t a don’t need to: nemusíš')
    + p('Both say that something is not necessary, like don’t have to. Only the form is different: after <b>needn’t</b> there is no to, after <b>don’t need</b> there is.', 'Obojí říká, že něco není nutné, stejně jako don’t have to. Liší se jen tvar: po needn’t není to, po don’t need ano.')
    + see(blocks([['', ['You', '!needn’t', '!wait.']], ['', ['You', '!don’t need', '!to wait.']], ['', ['You', '!don’t have', '!to wait.']]]), 'třikrát totéž: nemusíš čekat. Jen po needn’t není to.')
    + tbl(['Form', 'Example'], [
      ['+', 'We <b>need to</b> buy milk.' + cc('Potřebujeme koupit mléko.')],
      ['−', 'She <b>doesn’t need to</b> come. She <b>needn’t</b> come.' + cc('Nemusí chodit.')],
      ['?', '<b>Do</b> I <b>need to</b> book?' + cc('Musím si udělat rezervaci?')]])
    + p('Needn’t is the same for everybody: he needn’t, not “he needsn’t”. And be careful: You <b>needn’t</b> tell him = it isn’t necessary. You <b>mustn’t</b> tell him = don’t do it!', 'Needn’t je stejné pro všechny osoby. A pozor: needn’t = nemusíš, mustn’t = nesmíš.')
    + h('Needn’t have done, didn’t need to do', 'Needn’t have done, didn’t need to do: nemusel jsem')
    + p('In Czech both are “I didn’t have to”. In English you can show if you really did it.', 'Česky je obojí „nemusel jsem“. V angličtině můžeš ukázat, jestli jsi to opravdu udělal.')
    + see(pair(['tick', 'I *needn’t have*|*cooked*.', 'I did, for nothing.'], ['ask', 'I *didn’t need to*|cook.', 'Did I? Nobody says.']), 'vlevo jsem vařil zbytečně. Vpravo to nebylo nutné, a jestli jsem vařil, z věty nepoznáš.')
    + tbl(['Form', 'What happened', 'Example'], [
      ['needn’t have + third form', 'I did it, for nothing' + cc('udělal jsem to, zbytečně'), 'I <b>needn’t have taken</b> an umbrella. It was sunny all day.' + cc('Nemusel jsem si brát deštník. Celý den bylo hezky.')],
      ['didn’t need to + verb', 'it wasn’t necessary; the sentence doesn’t say if I did it' + cc('nebylo to nutné; jestli jsem to udělal, věta neříká'), 'It was Sunday, so I <b>didn’t need to get up</b>.' + cc('Byla neděle, tak jsem nemusel vstávat.')]])
    + p(`${exl('mod-neednt-circle', 'Mustn’t or needn’t?')} ${exl('mod-neednt-have-quiz', 'Then: did they do it, or not?')}`, 'Nejdřív mustn’t, nebo needn’t. Potom: udělali to, nebo ne?'),

  'Passive voice': () => h('Be done, been done, being done', 'Be done, been done, being done')
    + p('The third form never changes. The word before it tells you the time. There are only three shapes to remember.', 'Třetí tvar se nikdy nemění. Kdy se to děje, řekne slovo před ním. Stačí si pamatovat tři podoby.')
    + see(time([['It *has been* cleaned.', 'dot 110', 'finished'], ['It *is being* cleaned.', 'bar 140 200', 'now'], ['It *will be* cleaned.', 'open 260', 'later']]), 'has been = už je uklizeno, is being = zrovna se uklízí, will be = bude uklizeno.')
    + tbl(['Shape', 'After', 'Example'], [
      ['be done', 'will, can, must, should, going to, want to', 'The lift must <b>be repaired</b>. I don’t want to <b>be disturbed</b>.' + cc('Výtah se musí opravit. Nechci být rušen.')],
      ['been done', 'have, has, had, should have, might have', 'My flight has <b>been cancelled</b>. It might have <b>been stolen</b>.' + cc('Můj let zrušili. Možná to někdo ukradl.')],
      ['being done', 'am, is, are, was, were', 'The road is <b>being repaired</b>. We were <b>being watched</b>.' + cc('Silnice se právě opravuje. Někdo nás sledoval.')]])
    + p(`Questions and negatives: only the first word moves or takes not. <b>Has</b> it <b>been sold</b>? It <b>isn’t being used</b>. It <b>can’t be fixed</b>. ${exl('pas-be-been-circle', 'Try it: be, been or being?')}`, 'V otázce a záporu se mění jen první slovo: Has it been sold? It isn’t being used.')
    + h('I was given a book: start with the person', 'I was given a book: začni člověkem')
    + p('Some verbs have two objects, a person and a thing: They gave <b>me</b> a <b>book</b>. So you can make two passive sentences. English likes to start with the person.', 'Některá slovesa mají dva předměty, osobu a věc: Dali mi knihu. Proto jdou udělat dvě trpné věty. Angličtina ráda začíná člověkem.')
    + see(blocks([['The person first', ['!I', 'was given', 'a book.']], ['The thing first', ['!A book', 'was given', 'to me.']]]), 'dostal jsem knihu. Česky „mně byla dána“, anglicky klidně I was given.')
    + plainTbl(['Verb', 'Example'], [
      ['give', '<b>I was given</b> a new laptop at work.' + cc('V práci jsem dostal nový notebook.')],
      ['offer', '<b>She’s been offered</b> a job in Dublin.' + cc('Nabídli jí práci v Dublinu.')],
      ['show', '<b>We were shown</b> three flats.' + cc('Ukázali nám tři byty.')],
      ['pay', '<b>Are you paid</b> every month?' + cc('Dostáváš výplatu každý měsíc?')],
      ['tell, ask', '<b>I wasn’t told</b> about it.' + cc('Nikdo mi o tom neřekl.')]])
    + h('I don’t like being told', 'I don’t like being told: nemám rád, když mi někdo…')
    + p('After like, hate, remember, without and other words that take -ing, the passive is <b>being</b> + third form. I hate <b>being woken up</b> = I hate it when somebody wakes me up. She left without <b>being seen</b>.', 'Po like, hate, remember, without a dalších slovech s -ing je trpný rod being + třetí tvar. I hate being woken up = nesnáším, když mě někdo budí.')
    + h('Get: he got hurt', 'Get místo be: he got hurt')
    + see(pair(['letter', 'I *got* invited.', 'something happened'], ['heart', 'He *is* loved.', 'no happening, no get']), 'get jen tam, kde se něco stalo. „Je milovaný“ není událost, tam get nejde.')
    + p('In informal English you can say <b>get</b> instead of be when something happens, often something bad: My bike <b>got stolen</b>. Nobody <b>got hurt</b>. With get, questions and negatives need do: <b>Did</b> anybody <b>get</b> hurt? I <b>didn’t get</b> invited. If you are not sure, be is always right.', 'V neformální angličtině můžeš říct get místo be, když se něco stane, často něco špatného. Otázka a zápor mají do: Did anybody get hurt? Když si nejsi jistý, be je vždycky správně.')
    + p(`Two more things. <b>I was born</b> in Brno (not “I am born”). And get married, get dressed, get lost look like a passive, but they mean oženit se / vdát se, obléct se, ztratit se. ${exl('pas-two-objects-quiz', 'Practise: was given, being told, got hurt')}`, 'Ještě dvě věci. Narodil jsem se = I was born, vždy v minulém čase. A get married, get dressed, get lost jen vypadají jako trpný rod.'),
});
