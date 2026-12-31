/* Units 4, 8, 12, 20, 22, 25. Round 1: English Grammar in Use, round 2: Cambridge Grammar (pages in _sources.js). */
module.exports = ({ tbl, plainTbl, cc, exl, h, see, p, pair, rows, time, blocks, flow, talk }) => ({
  'Present continuous': () => h('Verbs that stay simple: know, want, belong', 'Slovesa bez -ing: know, want, belong')
    + p('The -ing form is for something that has started and is not finished: I’m cooking. <b>Know</b>, <b>want</b> or <b>belong</b> are not actions. Nothing is moving, it is just true. So they stay in the present simple, even when you mean right now.', 'Tvar s -ing je pro děj, který začal a ještě neskončil. Know, want nebo belong nejsou děje. Nic se nehýbe, prostě to tak je. Proto zůstávají v přítomném čase prostém, i když myslíš právě teď.')
    + see(pair(['run', 'She*’s running*.', 'an action'], ['ask', 'She *knows* him.', 'just true']), 'vlevo děj (běží), vpravo stav (zná ho). Stav nemá ing.')
    + tbl(['Group', 'Verbs', 'Example'], [
      ['in your head' + cc('v hlavě'), 'know, understand, believe, remember, mean', 'I <b>don’t understand</b> this word.' + cc('Tomuhle slovu nerozumím.')],
      ['what you like or want' + cc('co máš rád, co chceš'), 'like, love, hate, want, need, prefer', '<b>Do you want</b> some tea?' + cc('Chceš čaj?')],
      ['what is whose, what is inside' + cc('co komu patří, co je uvnitř'), 'belong, contain, consist', 'This bag <b>belongs</b> to Eva.' + cc('Tahle taška patří Evě.')],
      ['how it seems' + cc('jak to působí'), 'seem', 'He <b>seems</b> tired.' + cc('Vypadá unaveně.')]])
    + p(`Questions and negatives need <b>do</b> or <b>does</b>, not am or is: What <b>does</b> it <b>mean</b>? It <b>doesn’t belong</b> to me. ${exl('pcs-state-circle', 'Try it: simple or -ing?')}`, 'Otázka a zápor potřebují do nebo does, ne am nebo is.')
    + h('Think, see, look, feel: two possibilities', 'Think, see, look, feel: dvě možnosti')
    + tbl(['Verb', 'Simple', 'With -ing'], [
      ['think', 'I <b>think</b> it’s too expensive. (my opinion)' + cc('Myslím, že je to moc drahé.'), 'I<b>’m thinking</b> about the exam. (it’s in my head now)' + cc('Přemýšlím o zkoušce.')],
      ['see, hear, smell, taste', 'I can’t come in, I <b>smell</b> gas. This tea <b>tastes</b> strange.' + cc('Cítím plyn. Ten čaj chutná divně.'), 'normally not with this meaning' + cc('v tomhle významu obvykle ne')],
      ['look, feel (how somebody is now)', 'You <b>look</b> great. How <b>do</b> you <b>feel</b>?' + cc('Vypadáš skvěle. Jak se cítíš?'), 'You<b>’re looking</b> great. How <b>are</b> you <b>feeling</b>? (the same)' + cc('Totéž, jde obojí.')]])
    + see(pair(['ask', 'I *think* so.', 'my opinion'], ['cloud', 'I*’m thinking*.', 'busy in my head']), 'I think = myslím si (názor). I’m thinking = zrovna přemýšlím.')
    + h('He is rude, or he is being rude?', 'He is rude, nebo he is being rude?')
    + p('Be can take -ing too, but only when you talk about behaviour, something the person can control. <b>He’s rude</b> = he is that kind of person. <b>He’s being rude</b> = he is behaving badly now, usually he is different.', 'I be může mít -ing, ale jen když mluvíš o chování, o něčem, co ten člověk může ovládat. He’s rude = je to hrubián. He’s being rude = teď se chová hrubě, jindy je jiný.')
    + see(time([['He*’s* very quiet.', 'to 20 320', 'always'], ['He*’s being* very quiet.', 'bar 140 200', 'today']]), 'nahoře povaha (vždycky je tichý), dole chování jen teď.')
    + p(`+ She<b>’s being</b> very kind today. − He <b>isn’t being</b> fair. ? Why <b>are</b> you <b>being</b> so difficult?<br>Nobody chooses to be ill, tired or hungry, so there is no being there: She<b>’s ill</b>. I<b>’m tired</b>. ${exl('pcs-being-quiz', 'Is or is being? Choose')}`, 'Nikdo si nevybírá, že je nemocný, unavený nebo hladový, proto tam being není: She’s ill. I’m tired.'),

  'Present perfect': () => h('A time that is not over: today, this week, so far', 'Čas, který ještě neskončil: today, this week, so far')
    + p('Your life, this week, today, the time since you arrived: all of these go on until now. When you count or say what happened in such a time, use the present perfect.', 'Tvůj život, tenhle týden, dnešek, doba od tvého příjezdu: to všechno trvá až do teď. Když počítáš nebo říkáš, co se v takové době stalo, použij předpřítomný čas.')
    + see(time([['I*’ve had* three coffees.', 'to 60 168', 'today'], ['I *had* five.', 'dot 40', 'yesterday']]), 'dnešek ještě trvá, proto have had. Včerejšek skončil, proto had.')
    + plainTbl(['Example', 'The time'], [
      ['I <b>haven’t seen</b> Petr <b>today</b>. <b>Have</b> you?' + cc('Dneska jsem Petra neviděl. A ty?'), 'today is not over' + cc('dnešek ještě neskončil')],
      ['We<b>’ve sold</b> forty tickets <b>so far</b>.' + cc('Zatím jsme prodali čtyřicet lístků.'), 'so far = until now' + cc('zatím, až do teď')],
      ['<b>Have</b> you <b>spoken</b> to her <b>recently</b>?' + cc('Mluvil jsi s ní v poslední době?'), 'recently = in the last days or weeks' + cc('v poslední době')],
      ['It<b>’s rained</b> every day <b>since we came</b>.' + cc('Od našeho příjezdu prší každý den.'), 'from that day until now' + cc('od toho dne až do teď')]])
    + h('It’s the first time I’ve done it', 'It’s the first time I’ve done it: dělám to poprvé')
    + p('Eva is on a plane. She is nervous, because it is new for her. In Czech you use the present here, in English the present perfect.', 'Eva sedí v letadle. Je nervózní, protože je to pro ni nové. Česky řekneš „letím poprvé“, tedy přítomný čas. V angličtině je tady předpřítomný.')
    + see(blocks([['Right', ['It’s the first time', '!I’ve flown.']], ['Wrong', ['It’s the first time', '!I fly.']]]), 'po the first time je have flown, i když česky řekneš „letím poprvé“.')
    + p(`It works with every number: This is <b>the second time</b> you<b>’ve lost</b> your keys. It’s <b>the third time</b> he<b>’s called</b> today. And with the best, the worst: It’s <b>the best</b> pizza I<b>’ve ever eaten</b>. You can also say: I<b>’ve never flown</b> before. ${exl('ppx-time-quiz', 'Try it: first time, today, so far')}`, 'Funguje to s každým číslem (už podruhé, už potřetí) i s „nejlepší“ a „nejhorší“: nejlepší pizza, jakou jsem kdy jedl.')
    + h('For, since, and when there is no for', 'For, since a kdy for není')
    + see(pair(['ruler', '*for* six months', 'how long'], ['clock', '*since* March', 'the starting point']), 'for = jak dlouho (délka), since = odkdy (začátek).')
    + p('Before <b>all</b> there is no for: I’ve lived here <b>all my life</b>. In a sentence that isn’t negative you can also leave for out: We’ve been married ten years. In a negative sentence keep it: I haven’t eaten meat <b>for ten years</b>. There you can say in too: <b>in ten years</b>.', 'Před all for nedáváme: all my life. V kladné větě můžeš for i vynechat. V záporné větě ho nech, nebo místo něj použij in: in ten years.')
    + h('When did it start? How long has it lasted?', 'Kdy to začalo? Jak dlouho to trvá?')
    + tbl(['You ask about', 'Question', 'Answer'], [
      ['the start (a point)' + cc('začátek (bod)'), '<b>When did</b> you <b>meet</b>?' + cc('Kdy jste se poznali?'), 'Five years <b>ago</b>. In 2021.' + cc('Před pěti lety. V roce 2021.')],
      ['the length until now' + cc('délka až do teď'), '<b>How long have</b> you <b>known</b> each other?' + cc('Jak dlouho se znáte?'), '<b>For</b> five years. <b>Since</b> 2021.' + cc('Pět let. Od roku 2021.')]])
    + p(`There is one more way, with <b>it’s … since</b> + past simple: <b>It’s two years since</b> I <b>saw</b> her = I haven’t seen her for two years. You can also say <b>It’s been two years since</b> … ${exl('ppx-since-write', 'Say it another way: for, since, ago')}`, 'Ještě jedna možnost: It’s two years since I saw her = Už jsou to dva roky, co jsem ji viděl. Po since je tady minulý čas prostý.'),

  'Future forms': () => h('I was going to: the plan that changed', 'I was going to: plán, který nevyšel')
    + p('Put going to in the past and you say what the plan was. Very often it means that it didn’t happen: I <b>was going to call</b> you, but my phone died.', 'Dej going to do minulosti a řekneš, jaký byl plán. Velmi často to znamená, že se to nestalo: Chtěl jsem ti zavolat, ale vybil se mi telefon.')
    + see(time([['I *was going to* cook.', 'open 80', 'my plan'], ['We *ordered* pizza.', 'dot 120', 'what happened']]), 'prázdný kroužek = plán, který se nestal. Plný bod = co se opravdu stalo.')
    + tbl(['Form', 'Example'], [
      ['+', 'We <b>were going to walk</b>, but it started to rain.' + cc('Chtěli jsme jít pěšky, ale začalo pršet.')],
      ['−', 'I <b>wasn’t going to tell</b> you, but you should know.' + cc('Nechtěl jsem ti to říct, ale měl bys to vědět.')],
      ['?', '<b>Were</b> you <b>going to say</b> something?' + cc('Chtěl jsi něco říct?')]])
    + p(`It works for things too: I thought it <b>was going to snow</b>, but it didn’t. ${exl('fut-was-going-gap', 'Practise: plans that changed')}`, 'Jde to i o věcech: Myslel jsem, že bude sněžit, ale nesněžilo.')
    + h('Will with probably, I think, I’m sure', 'Will s probably, I think, I’m sure')
    + p('When you say what you believe about the future, these words often stand next to will. Look where they go.', 'Když říkáš, co si o budoucnosti myslíš, stojí vedle will často tahle slova. Všimni si, kam patří.')
    + plainTbl(['Example', 'Notice'], [
      ['She<b>’ll probably</b> be late.' + cc('Asi přijde pozdě.'), 'probably comes after will' + cc('probably je za will')],
      ['She <b>probably won’t</b> come.' + cc('Asi nepřijde.'), 'but before won’t' + cc('ale před won’t')],
      ['I <b>don’t think</b> it <b>will</b> work.' + cc('Myslím, že to nebude fungovat.'), 'the “no” goes to think' + cc('zápor je u think, ne u will')],
      ['I <b>hope</b> you <b>pass</b>.' + cc('Doufám, že tu zkoušku uděláš.'), 'after I hope usually the present' + cc('po I hope obvykle přítomný čas')]])
    + p('Will can also be a guess about now: Don’t ring him, he<b>’ll be</b> asleep. (= I’m sure he is asleep now)', 'Will může být i odhad o přítomnosti: Nevolej mu, určitě už spí.')
    + h('Shall I? Shall we?', 'Shall I? Shall we? Mám? Půjdeme?')
    + see(talk([['A', '*Shall I* open the window?'], ['B', 'Yes, please.'], ['A', 'Where *shall we* eat?']]), 'Shall I…? = Mám…? (nabídka). Shall we…? = návrh nebo prosba o radu.')
    + p('This is where you really need <b>shall</b>: when you offer something (<b>Shall I</b> help you?), suggest something (<b>Shall we</b> go?) or ask what to do (What <b>shall</b> I wear?). In a normal sentence I shall and we shall are formal, most people say I’ll and we’ll. The negative is <b>shan’t</b>, but you can always say won’t. For the future, don’t use shall with he, she, it, you or they.', 'Tady shall opravdu potřebuješ: když něco nabízíš (Mám ti pomoct?), navrhuješ (Půjdeme?) nebo se ptáš, co udělat (Co si mám vzít na sebe?). V běžné větě je I shall formální, většina lidí řekne I’ll. Zápor je shan’t, ale vždycky můžeš říct won’t. O budoucnosti ho nepoužívej s he, she, it, you, they.')
    + `<p>${exl('fut-shall-quiz', 'Will, shall or the present? Choose')}</p>`
    + h('When I do it, or when I’ve done it?', 'When I do, nebo when I’ve done?')
    + p('After <b>when, after, until, as soon as</b> there is no will. You can use the present simple, or the present perfect when you want to show that one thing is finished first.', 'Po when, after, until, as soon as není will. Můžeš použít přítomný čas prostý, nebo předpřítomný, když chceš ukázat, že jedna věc bude nejdřív hotová.')
    + see(time([['When I*’ve eaten*,', 'dot 200', 'first'], ['I*’ll call* you.', 'open 280', 'then']], { mark: 'now', at: 80 }), 'When I’ve eaten, I’ll call you: nejdřív dojím, potom zavolám.')
    + tbl(['The two things', 'Example'], [
      ['one is finished first' + cc('jedna skončí dřív'), 'You can go out <b>when you’ve done</b> your homework.' + cc('Můžeš jít ven, až budeš mít hotové úkoly.')],
      ['at the same time' + cc('zároveň'), '<b>When I see</b> her, I’ll tell her. (not “when I’ve seen”)' + cc('Až ji uvidím, řeknu jí to.')],
      ['often both are fine' + cc('často jde obojí'), 'I’ll write <b>as soon as I arrive</b>. / … <b>as soon as I’ve arrived</b>.' + cc('Napíšu, hned jak přijedu.')]])
    + p(`<b>If or when?</b> When = it will happen, only the time is open: <b>When</b> I get home, I’ll eat. If = maybe: <b>If</b> it rains, we’ll stay in. ${exl('fut-when-circle', 'Try it: when, if, until')}`, 'When = určitě se to stane (až). If = možná (jestli, když). Česky řekneš obojí „když“, proto si dej pozor.'),
});
