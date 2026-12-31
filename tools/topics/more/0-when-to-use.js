/* Meaning gets the same room as form (rule of 31 Dec 2026): six older articles that had only one chart. Units 5, 6, 9, 10, 15, 47, 48, 50, 52.
   Round 1: English Grammar in Use, round 2: Cambridge Grammar (past simple, past continuous or past simple, past perfect simple, present perfect continuous, tags, reported speech). */
module.exports = ({ tbl, plainTbl, cc, exl, h, see, p, talk, time }) => ({
  'Past simple': () => h('When do I use it?', 'Kdy ho použiju?')
    + p('The past simple is for something that is finished, at a time that is over. You can say the time, or you both know it.', 'Minulý čas prostý je pro to, co skončilo v době, která už je pryč. Čas můžeš říct, nebo ho oba víte.')
    + tbl(['What was it?', 'Example'], [
      ['It happened once' + cc('stalo se to jednou'), 'Petr <b>lost</b> his wallet on Friday.' + cc('Petr v pátek ztratil peněženku.')],
      ['It happened again and again' + cc('dělo se to opakovaně'), 'We <b>visited</b> my aunt every Sunday.' + cc('Každou neděli jsme jezdili k tetě.')],
      ['It was true for some time' + cc('nějakou dobu to platilo'), 'My parents <b>had</b> a small shop.' + cc('Rodiče měli malý obchod.')]])
    + p('Czech has two verbs, for example <i>navštívil</i> and <i>navštěvoval</i>. In English both can be the same word: <b>visited</b>.', 'Čeština má dvě slovesa, navštívil a navštěvoval. V angličtině to může být totéž slovo: visited.')
    + h('First this, then that', 'Nejdřív to, potom ono')
    + p('In a story, the past simple goes step by step. The order of the verbs is the order of what happened: I <b>took</b> off my shoes and <b>went</b> in. I <b>went</b> in and <b>took</b> off my shoes.', 'Ve vyprávění jde minulý čas krok za krokem. Pořadí sloves je pořadí toho, co se stalo: Zul jsem se a vešel. Vešel jsem a zul se.')
    + h('Questions: did comes first', 'Otázky: did je první')
    + p('The word that asks stands at the front, then <b>did</b>, then the person, then the verb with no ending.', 'Na začátku je tázací slovo, pak did, pak osoba a sloveso bez koncovky.')
    + plainTbl(['Question', 'Answer'], [
      ['Where <b>did</b> you <b>go</b>?' + cc('Kam jsi šel?'), 'I <b>went</b> to the dentist.' + cc('K zubaři.')],
      ['What <b>did</b> she <b>do</b>?' + cc('Co udělala?'), 'She <b>called</b> the police.' + cc('Zavolala policii.')],
      ['Why <b>were</b> you late?' + cc('Proč jsi přišel pozdě?'), 'I <b>was</b> at the wrong stop.' + cc('Byl jsem na špatné zastávce.')]])
    + p(`Do can be the main verb too: What did you <b>do</b>? I didn’t <b>do</b> anything. ${exl('past-quiz', 'Try it: did you or didn’t?')}`, 'Do může být i hlavní sloveso: Co jsi dělal? Nic jsem nedělal.'),

  'Past continuous': () => h('When do I use it?', 'Kdy ho použiju?')
    + p('Take one moment in the past and look around. What was already happening and not finished yet? That is the past continuous.', 'Vezmi jeden okamžik v minulosti a rozhlédni se. Co se už dělo a ještě neskončilo? To je minulý čas průběhový.')
    + tbl(['What do you want to say?', 'Example'], [
      ['It was in the middle at that moment' + cc('v tu chvíli to zrovna probíhalo'), 'At six I <b>was driving</b> home.' + cc('V šest jsem zrovna jel domů.')],
      ['It was the background, then something happened' + cc('bylo to pozadí a pak se něco stalo'), 'I <b>was waiting</b> for the bus when I <b>saw</b> Jana.' + cc('Čekal jsem na autobus, když jsem uviděl Janu.')],
      ['It was true only for a short time' + cc('platilo to jen dočasně'), 'That summer we <b>were living</b> with my parents.' + cc('To léto jsme bydleli u rodičů.')]])
    + h('While or when?', 'While, nebo when?')
    + p('<b>While</b> goes with the long action: My phone rang <b>while</b> I was cooking. <b>When</b> often goes with the short one: I was cooking <b>when</b> my phone rang. Both sentences say the same thing.', 'While stojí u té dlouhé činnosti, when často u té krátké. Obě věty říkají totéž.')
    + h('Was doing or did?', 'Was doing, nebo did?')
    + plainTbl(['In the middle', 'Finished'], [
      ['When Tom came, we <b>were eating</b>.' + cc('Když Tom přišel, už jsme jedli.'), 'When Tom came, we <b>ate</b>.' + cc('Tom přišel a potom jsme se najedli.')],
      ['I <b>was reading</b> your book last night.' + cc('Včera večer jsem četl tvou knihu (možná ji nemám dočtenou).'), 'I <b>read</b> your book last night.' + cc('Včera večer jsem tvou knihu přečetl.')]])
    + p(`Questions: move was or were to the front. What <b>were</b> you <b>doing</b> at nine? <b>Was</b> it <b>raining</b>? No, it <b>wasn’t</b>. ${exl('pastcont-interrupted-quiz', 'Try it: in the middle of something')}`, 'V otázce jde was nebo were dopředu: Co jsi dělal v devět? Pršelo? Ne.'),

  'Past perfect': () => h('When do I use it?', 'Kdy ho použiju?')
    + p('You are telling a story in the past and you need one step back. Without that step back you do not need the past perfect.', 'Vyprávíš o minulosti a potřebuješ se vrátit o krok zpátky. Bez toho kroku předminulý čas nepotřebuješ.')
    + tbl(['Why do you go back?', 'Example'], [
      ['It was already finished' + cc('už to bylo hotové'), 'We ran, but the shop <b>had closed</b>.' + cc('Běželi jsme, ale obchod už zavřel.')],
      ['It explains why' + cc('vysvětluje to proč'), 'She was tired because she <b>had slept</b> badly.' + cc('Byla unavená, protože špatně spala.')],
      ['It was the first time, or never before' + cc('poprvé, nebo nikdy předtím'), 'I was nervous. I <b>had never flown</b> before.' + cc('Byl jsem nervózní. Nikdy předtím jsem neletěl.')],
      ['You tell what somebody said' + cc('říkáš, co někdo řekl'), 'He said he <b>had lost</b> the ticket.' + cc('Řekl, že ztratil lístek.')]])
    + h('Have done or had done?', 'Have done, nebo had done?')
    + p('It is the same idea, only the moment is different. <b>Have</b> looks back from now, <b>had</b> looks back from a moment in the past.', 'Je to stejná myšlenka, jen jiný okamžik. Have se ohlíží z přítomnosti, had z okamžiku v minulosti.')
    + see(time([['I *’ve eaten*.', 'bar 90 170', 'not hungry now'], ['I *’d eaten*.', 'bar 30 95', 'not hungry then']]), 'I’ve eaten = teď nemám hlad. I’d eaten = tehdy jsem neměl hlad.')
    + plainTbl(['Now', 'Then'], [
      ['I’m not hungry. I<b>’ve just eaten</b>.' + cc('Nemám hlad. Právě jsem jedl.'), 'I wasn’t hungry. I<b>’d just eaten</b>.' + cc('Neměl jsem hlad. Zrovna jsem jedl.')],
      ['The flat is cold. Nobody <b>has been</b> here for weeks.' + cc('V bytě je zima. Týdny tu nikdo nebyl.'), 'The flat was cold. Nobody <b>had been</b> there for weeks.' + cc('V bytě byla zima. Týdny tam nikdo nebyl.')]])
    + p(`The short form is <b>’d</b>: I’d seen it. Questions: <b>Had</b> you <b>met</b> before? No, we <b>hadn’t</b>. ${exl('pperf-first-quiz', 'Try it: which came first?')}`, 'Krátký tvar je ’d. Otázka: Had you met before? Zápor: hadn’t.'),

  'Present perfect continuous': () => h('When do I use it?', 'Kdy ho použiju?')
    + tbl(['What do you want to say?', 'Example'], [
      ['It has just stopped and you can see it' + cc('zrovna to skončilo a je to vidět'), 'Your eyes are red. <b>Have</b> you <b>been crying</b>?' + cc('Máš červené oči. Ty jsi plakala?')],
      ['It started in the past and still goes on' + cc('začalo to dřív a pořád to trvá'), 'We<b>’ve been waiting</b> since two.' + cc('Čekáme od dvou.')],
      ['It happens again and again, up to now' + cc('opakuje se to až do teď'), 'I<b>’ve been going</b> to this doctor for years.' + cc('K tomuhle doktorovi chodím roky.')]])
    + p('Look at the Czech in the second and third line: <i>čekáme</i>, <i>chodím</i>. Czech uses the present here, English does not. “I wait since two” is wrong.', 'Podívej se na češtinu ve druhém a třetím řádku: čekáme, chodím. Čeština tu má přítomný čas, angličtina ne. „I wait since two“ je špatně.')
    + h('I’m doing or I’ve been doing?', 'I’m doing, nebo I’ve been doing?')
    + plainTbl(['Now', 'Up to now'], [
      ['Don’t come in, I<b>’m painting</b> the door.' + cc('Nechoď sem, natírám dveře.'), 'My hands are blue. I<b>’ve been painting</b> the door.' + cc('Mám modré ruce. Natíral jsem dveře.')],
      ['She<b>’s learning</b> to drive.' + cc('Učí se řídit.'), 'She<b>’s been learning</b> to drive for a year.' + cc('Učí se řídit už rok.')]])
    + h('How long or how many?', 'Jak dlouho, nebo kolik?')
    + plainTbl(['How long? been doing', 'How many? done'], [
      ['How long <b>have</b> you <b>been cooking</b>?' + cc('Jak dlouho už vaříš?'), 'How many cakes <b>have</b> you <b>made</b>?' + cc('Kolik dortů jsi upekla?')],
      ['He<b>’s been writing</b> all morning.' + cc('Celé dopoledne píše.'), 'He<b>’s written</b> ten pages.' + cc('Napsal deset stran.')]])
    + p(`${exl('ppc-or-simple-quiz', 'Try it: been doing or done?')}`, 'Zkus si to: been doing, nebo done?'),

  'Question tags': () => h('Why do people say it?', 'Proč to lidé říkají?')
    + p('A tag is the Czech <i>že?</i>, <i>že jo?</i> or <i>viď?</i>. You say something and invite the other person to answer. Czech has one small word for everything, English takes the verb from the sentence.', 'Dovětek je české že?, že jo?, viď? Něco řekneš a druhého pozveš, aby odpověděl. Čeština má jedno slůvko na všechno, angličtina bere sloveso z věty.')
    + tbl(['Your voice', 'What you mean', 'Example'], [
      ['goes down' + cc('klesá'), 'I am quite sure. Say yes.' + cc('Jsem si dost jistý. Souhlas se mnou.'), 'Nice flat, this one. It’s quiet here, <b>isn’t it</b>?' + cc('Pěkný byt. Je tu klid, že?')],
      ['goes up' + cc('stoupá'), 'I am not so sure. Tell me.' + cc('Nejsem si jistý. Řekni mi to.'), 'You’ve got the keys, <b>haven’t you</b>?' + cc('Ty máš ty klíče, že jo?')],
      ['goes up' + cc('stoupá'), 'I want to ask for something, nicely.' + cc('Chci o něco hezky poprosit.'), 'You couldn’t lend me a pen, <b>could you</b>?' + cc('Nemohl bys mi půjčit pero?')]])
    + h('Yes or no?', 'Yes, nebo no?')
    + p('Do not answer the tag, answer the fact. If it is true that you smoke, the answer is always <b>yes</b>.', 'Neodpovídej na dovětek, odpověz podle skutečnosti. Jestli kouříš, odpověď je vždycky yes.')
    + see(talk([['L', 'You don’t smoke,', 'do you?'], ['R', '*No*, I don’t.'], ['L', 'And Eva?'], ['R', '*Yes*, she does.']]), 'Ty nekouříš, že ne? Ne, nekouřím. A Eva? Ano, ta kouří.')
    + h('Three tags to learn by heart', 'Tři dovětky, které se nauč zpaměti')
    + plainTbl(['The sentence', 'The tag'], [
      ['Let’s sit outside,' + cc('Sedneme si venku,'), '<b>shall we</b>?' + cc('jo?')],
      ['Don’t tell Mum,' + cc('Neříkej to mámě,'), '<b>will you</b>?' + cc('ano?')],
      ['I’m on the list,' + cc('Jsem na seznamu,'), '<b>aren’t I</b>?' + cc('že jo?')]])
    + p(`${exl('tags-special-quiz', 'Try it: shall we? will you?')}`, 'Zkus si to: shall we, nebo will you?'),

  'Reported speech': () => h('When do I use it?', 'Kdy ji použiju?')
    + p('You tell somebody what another person said, asked or wanted, in your own sentence. The exact words are not important, the message is.', 'Někomu předáváš, co jiný člověk řekl, na co se ptal nebo co chtěl, a říkáš to vlastní větou. Nejde o přesná slova, ale o sdělení.')
    + tbl(['What did you hear?', 'How do you start?', 'Example'], [
      ['a statement' + cc('oznámení'), 'He said (that)… He told me (that)…', '“I’m at the station.” He said he <b>was</b> at the station.' + cc('Řekl, že je na nádraží.')],
      ['a yes / no question' + cc('otázka na ano / ne'), 'She asked (me) if…', '“Are you ready?” She asked <b>if I was</b> ready.' + cc('Zeptala se, jestli jsem připravený.')],
      ['a question with a question word' + cc('otázka s tázacím slovem'), 'She asked (me) where, when, why…', '“Where is the key?” She asked where the key <b>was</b>.' + cc('Zeptala se, kde je klíč.')],
      ['an order or a request' + cc('příkaz nebo prosba'), 'He told me to… He asked me to…', '“Please wait.” He asked me <b>to wait</b>.' + cc('Požádal mě, ať počkám.')]])
    + p('Look at the Czech: <i>řekl, že <b>je</b> na nádraží</i>. Czech keeps the time of the original words. English moves with <i>said</i> to the past: he <b>was</b>.', 'Všimni si češtiny: řekl, že je na nádraží. Čeština nechá čas původních slov. Angličtina jde se said do minulosti: he was.')
    + h('Do I have to change the verb?', 'Musím sloveso měnit?')
    + plainTbl(['Situation', 'Example'], [
      ['It is still true: you can keep it' + cc('pořád to platí: můžeš ho nechat'), 'Eva said she <b>lives</b> (or lived) in Zlín.' + cc('Eva řekla, že bydlí ve Zlíně.')],
      ['It is over: change it' + cc('už to neplatí: změň ho'), 'He said he <b>was</b> hungry, so we stopped for lunch.' + cc('Řekl, že má hlad, tak jsme zastavili na oběd.')],
      ['It was not true: change it' + cc('nebyla to pravda: změň ho'), 'You said you <b>were</b> ill! Why are you here?' + cc('Říkal jsi, že jsi nemocný! Co tu děláš?')]])
    + p(`If it is still true, both are fine: she lives, she lived. ${exl('rs-orders-gap', 'Try it: she told me to wait')}`, 'Když to pořád platí, jde obojí: she lives i she lived.'),
});
