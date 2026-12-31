/* Units 54, 55, 57, 58, 62 and 132 to 136. Round 1: English Grammar in Use, round 2: Cambridge Grammar and Oxford Learner's Dictionaries (pages in _sources.js). */
module.exports = ({ tbl, plainTbl, cc, exl, h, see, p, pair, blocks, rows, time }) => ({
  'Verbs with -ing or to': () => h('Seem to, pretend to, know how to', 'Seem to, pretend to, know how to')
    + p('After <b>seem</b>, <b>appear</b>, <b>pretend</b> and <b>claim</b> use to. You can also show the time: <b>to be doing</b> = now, <b>to have done</b> = earlier.', 'Po seem, appear, pretend a claim použij to. Můžeš ukázat i čas: to be doing = teď, to have done = dřív.')
    + plainTbl(['Example', 'When'], [
      ['She seems <b>to know</b> everybody.' + cc('Zdá se, že zná všechny.'), 'in general' + cc('obecně')],
      ['He’s pretending <b>to be sleeping</b>.' + cc('Dělá, že spí.'), 'at the same moment' + cc('ve stejnou chvíli')],
      ['I seem <b>to have lost</b> my ticket.' + cc('Asi jsem ztratil lístek.'), 'before now' + cc('dřív')]])
    + p('A question word + <b>to</b> is a short way to talk about what is right or possible: I don’t know <b>what to say</b>. Can you show me <b>how to do</b> it? We can’t decide <b>where to go</b>. You don’t need “I should” or “I can”.', 'Tázací slovo + to je krátká cesta: Nevím, co říct. Ukážeš mi, jak se to dělá? Nemůžeme se rozhodnout, kam jet.')
    + h('Ask, remind, allow somebody to do it', 'Ask, remind, allow: někdo má něco udělat')
    + see(blocks([['Verb + person + to', ['She', '!asked', 'me', '!to wait.']], ['Let, make: no to', ['She', '!let', 'me', '!wait.']]]), 'nahoře: požádala mě, ať počkám (s to). Dole: nechala mě čekat (bez to).')
    + tbl(['Group', 'Verbs', 'Example'], [
      ['+ person + to', 'ask, tell, advise, remind, warn, invite, persuade, teach, allow, want, expect', '<b>Remind me to call</b> Mum. They <b>don’t allow us to park</b> here.' + cc('Připomeň mi, ať zavolám mámě. Nedovolí nám tady parkovat.')],
      ['+ person, no to', 'make, let', 'The film <b>made me cry</b>. <b>Let him finish</b>!' + cc('Ten film mě rozplakal. Nech ho domluvit!')],
      ['both', 'help', 'Can you <b>help me (to) carry</b> it?' + cc('Pomůžeš mi to nést?')]])
    + p(`The negative is <b>not to</b>: He told me <b>not to worry</b>. In the passive, make gets its to back: We <b>were made to</b> wait. And <b>suggest</b> doesn’t work this way: He suggested <b>going</b> by train, or He suggested <b>that we go</b> by train, not “he suggested us to go”. ${exl('ito-person-quiz', 'Practise: with to or without?')}`, 'Zápor je not to: Řekl mi, ať si nedělám starosti. V trpném rodě se u make to vrátí: We were made to wait. A suggest takhle nefunguje: ne „he suggested us to go“.')
    + h('It needs cleaning. I can’t help laughing.', 'It needs cleaning. I can’t help laughing.')
    + see(pair(['person', 'I *need to wash* it.', 'I do it'], ['shirt', 'It *needs washing*.', 'the thing is dirty']), 'člověk need to wash (musím ho vyprat), věc needs washing (potřebuje vyprat).')
    + p('A thing <b>needs doing</b> = somebody should do it: The car <b>needs washing</b> (= needs to be washed). And <b>I can’t help</b> has nothing to do with help. It means that you can’t stop yourself: I <b>can’t help laughing</b>. I <b>can’t help it</b>.', 'Věc needs doing = někdo by to měl udělat: auto potřebuje umýt. A I can’t help nemá s pomocí nic společného: znamená, že si nemůžeš pomoct: Musím se smát.')
    + h('I like doing, I’d like to do', 'I like doing, I’d like to do')
    + see(pair(['heart', 'I *like swimming*.', 'in general'], ['ask', 'I*’d like to swim*.', 'I want it now']), 'I like swimming = plavu rád. I’d like to swim = chtěl bych si zaplavat.')
    + plainTbl(['You say', 'It means'], [
      ['I like <b>cooking</b>. / I like <b>to cook</b>.' + cc('Rád vařím.'), 'in general, both are fine' + cc('obecně, jde obojí')],
      ['I like <b>living</b> here.' + cc('Líbí se mi tady bydlet.'), 'it is already true, so -ing' + cc('už to tak je, proto -ing')],
      ['I’d like <b>to live</b> here.' + cc('Chtěl bych tady bydlet.'), 'would like, would love, would hate + to' + cc('po would like je vždycky to')],
      ['I’d like <b>to have met</b> him.' + cc('Byl bych ho rád poznal.'), 'I didn’t meet him and I’m sorry' + cc('nepoznal jsem ho a je mi to líto')]])
    + p(`Watch out for mind: <b>Would you mind opening</b> the window? Mind always takes -ing. ${exl('ito-like-need-circle', 'Try it: like, would like, need')}`, 'Pozor na mind, po něm je vždycky -ing: Would you mind opening the window?')
    + h('Think of doing, thank somebody for doing', 'Think of doing, thank somebody for doing')
    + p('Many verbs have their own preposition. If another verb comes after it, it has -ing. Learn the three words together.', 'Hodně sloves má svou předložku. Když po ní přijde další sloveso, má -ing. Uč se to dohromady.')
    + tbl(['Pattern', 'Example'], [
      ['verb + preposition + -ing', 'I’m <b>thinking of moving</b>. She <b>insisted on paying</b>. I don’t <b>feel like cooking</b>. I’m <b>looking forward to seeing</b> you.' + cc('Přemýšlím, že se odstěhuju. Trvala na tom, že zaplatí. Nechce se mi vařit. Těším se, až tě uvidím.')],
      ['verb + person + preposition + -ing', 'They <b>accused him of cheating</b>. <b>Thank you for coming</b>. The noise <b>stopped me from sleeping</b>.' + cc('Obvinili ho z podvádění. Děkuju, že jsi přišel. Ten hluk mi nedal spát.')]])
    + p(`The negative has <b>not</b> before -ing: He apologised for <b>not calling</b>. And you apologise <b>to</b> somebody: I apologised <b>to her for</b> being late. ${exl('ito-preposition-gap', 'Write the verb after the preposition')}`, 'Zápor: not před -ing: Omluvil se, že nezavolal. A omlouváš se to somebody: I apologised to her for being late.'),

  'Dependent prepositions': () => h('Shout at, shout to: the small word changes the meaning', 'Shout at, shout to: malé slovo mění význam')
    + see(pair(['fire', 'He shouted *at* me.', 'He was angry.'], ['mountain', 'He shouted *to* me.', 'I was far away.']), 'shout at = křičet na někoho vztekle. Shout to = volat na někoho, aby slyšel.')
    + see(pair(['apple', 'throw it *at* him', 'to hit him'], ['ball', 'throw it *to* him', 'to catch']), 'throw at = hodit po někom. Throw to = hodit někomu, aby chytil.')
    + tbl(['Pair', 'The first', 'The second'], [
      ['hear about, hear of', 'Did you <b>hear about</b> the accident? (the news)' + cc('Slyšel jsi o té nehodě?'), 'I’ve never <b>heard of</b> him. (I don’t know who he is)' + cc('Nikdy jsem o něm neslyšel, vůbec ho neznám.')],
      ['think about, think of', 'I’ll <b>think about</b> it. (consider it)' + cc('Rozmyslím si to.'), 'I can’t <b>think of</b> a name. (an idea) What did you <b>think of</b> the film? (your opinion)' + cc('Nenapadá mě žádné jméno. Co říkáš na ten film?')],
      ['remind about, remind of', '<b>Remind</b> me <b>about</b> the meeting. (so that I don’t forget)' + cc('Připomeň mi tu schůzku.'), 'You <b>remind</b> me <b>of</b> my brother. (you are like him)' + cc('Připomínáš mi bratra.')],
      ['care about, care for', 'He doesn’t <b>care about</b> money. (it isn’t important)' + cc('Na penězích mu nezáleží.'), 'She <b>cares for</b> her grandad. (she looks after him)' + cc('Stará se o dědu.')]])
    + p(`And <b>hear from</b> = he wrote or called: Have you <b>heard from</b> Tom? ${exl('dpv-pairs-quiz', 'Practise the pairs')}`, 'A hear from = ozval se: Ozval se ti Tom?')
    + h('To me, or only me?', 'To me, nebo jen me?')
    + p('Here Czech speakers make the most mistakes, because Czech has “mi” in all of these.', 'Tady se nejvíc chybuje, protože čeština má všude „mi“.')
    + see(blocks([['explain, describe: to', ['She', '!explained', 'it', '!to me.']], ['ask, tell, call: no to', ['She', '!told', '!me', 'about it.']]]), 'po explain je to me, po tell jen me.')
    + plainTbl(['With a preposition', 'Without'], [
      ['explain it <b>to me</b>' + cc('vysvětlit mi to'), '<b>tell me</b>, <b>ask me</b>' + cc('říct mi, zeptat se mě')],
      ['reply <b>to</b> an email' + cc('odpovědět na e-mail'), '<b>answer</b> an email' + cc('odpovědět na e-mail')],
      ['apologise <b>to</b> her' + cc('omluvit se jí'), '<b>thank</b> her' + cc('poděkovat jí')],
      ['talk <b>about</b> the plan' + cc('mluvit o plánu'), '<b>discuss</b> the plan' + cc('probrat plán')],
      ['pay <b>for</b> the meal' + cc('zaplatit za jídlo'), '<b>pay</b> the bill, the rent' + cc('zaplatit účet, nájem')],
      ['write <b>to</b> him' + cc('napsat mu dopis'), '<b>call</b>, <b>text</b>, <b>email</b> him' + cc('zavolat mu, napsat mu zprávu, e-mail')]])
    + h('More verbs, sorted by the preposition', 'Další slovesa podle předložky')
    + tbl(['Word', 'Verbs', 'Example'], [
      ['of', 'accuse, suspect, approve, consist, die', 'The test <b>consists of</b> two parts.' + cc('Test se skládá ze dvou částí.')],
      ['for', 'thank, forgive, blame, search, leave', 'Don’t <b>blame me for</b> the rain!' + cc('Neviň mě za ten déšť!')],
      ['from', 'suffer, protect, translate', 'She <b>suffers from</b> headaches.' + cc('Trpí na bolesti hlavy.')],
      ['on', 'concentrate, insist, spend, congratulate, live', 'We <b>spend</b> a lot <b>on</b> food.' + cc('Hodně utrácíme za jídlo.')],
      ['into', 'crash, bump, break, divide, translate', '<b>Divide</b> the cake <b>into</b> six pieces.' + cc('Rozděl dort na šest kusů.')],
      ['with', 'fill, provide, collide', '<b>Fill</b> the glass <b>with</b> water.' + cc('Naplň sklenici vodou.')],
      ['to', 'happen, invite, prefer', 'I <b>prefer</b> tea <b>to</b> coffee.' + cc('Mám radši čaj než kávu.')]])
    + p(`In a question the preposition usually stays at the end: Who are you waiting <b>for</b>? What does it depend <b>on</b>? ${exl('dpv-verbs-gap', 'Write the missing word')} ${exl('dpv-to-or-not-circle', 'With to or without?')}`, 'V otázce zůstává předložka obvykle na konci: Na koho čekáš? Na čem to záleží?'),
});
