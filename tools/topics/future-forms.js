/* Future forms, rewritten 29 Dec 2026 from Ondrej's plan: level 1 (will, going to: form, then meaning), level 2 (all four forms, the diary).
   Checked in two rounds: British Council (Talking about the future; Future forms), then Cambridge Grammar (will and shall; be going to; present continuous and present simple for the future).
   The diary comparison is Marek Vit's (Help for English), quoted and linked at Ondrej's wish. The worksheet stays in tools/seo/worksheet.js. */
const HFE = 'https://www.helpforenglish.cz/article/2017082408-vyjadreni-budoucnosti-pritomnymi-casy';
const ex = (k, t) => `<a href="e/${k}.html"><b>${t}</b></a>`;
/* one page of a paper diary: no entry, a pencil entry, a pen entry */
const DIARY = `<svg viewBox="0 0 340 236" role="img" aria-label="A paper diary: will is not written, going to is written in pencil, the present continuous is written in pen" style="display:block;width:100%;max-width:460px;height:auto;margin:14px 0 18px"><rect x="1.500" y="1.500" width="337" height="233" rx="14" fill="#FFFDF6" stroke="#D9B968" stroke-width="2"/><path d="M1.500 38V15.500a14 14 0 0 1 14-14h309a14 14 0 0 1 14 14V38z" fill="#F7E3A4"/><g font-family="'DM Sans',system-ui,sans-serif" fill="#0E1A33"><text x="18" y="26" font-size="15" font-weight="700">My diary</text><g font-size="13" font-weight="700"><text x="18" y="62">will</text><text x="18" y="126">going to</text><text x="18" y="190">present continuous</text></g><g font-size="13" text-anchor="end"><text x="322" y="62">not in the diary</text><text x="322" y="126">in pencil</text><text x="322" y="190">in pen</text></g></g><path d="M18 90h304M18 154h304M18 218h304" stroke="#E3CF9B" stroke-width="1.500"/><g font-family="Gelasio,Georgia,serif" font-style="italic"><text x="18" y="148" font-size="19" fill="#7C7C7C">paint the kitchen</text><text x="18" y="212" font-size="19" font-weight="700" fill="#1B3FA0">18:00 dinner with Jana</text></g></svg>`;
module.exports = {
  name: 'Future forms', cz: 'Budoucí časy', grammar: true, section: 'Tenses',
  intro: 'Use will when you decide while you are speaking, when you offer or promise something, and when you say what you think will happen. Use going to for what you decided before and for what you can see coming. The present continuous is for things already arranged, the present simple for timetables. Start with level 1 below (will and going to), then go on to level 2 (all four).',
  czIntro: 'Will použij, když se rozhoduješ při mluvení, když něco nabízíš nebo slibuješ a když říkáš, co si myslíš, že se stane. Going to pro to, co ses rozhodl už dřív, a pro to, co vidíš, že se blíží. Present continuous je pro domluvené věci, present simple pro jízdní řády a programy. Začni níže úrovní 1 (will a going to), pak pokračuj úrovní 2 (všechny čtyři).',
  chart: ({ czs, tbl }) => `<h2>Level 1: how to make a sentence with will</h2>${czs('Úroveň 1: jak vytvořit větu s will')}
${tbl(['', 'Form', 'Example'], [
    ['+', 'will + verb', 'I <b>will help</b> you. Short: I<b>’ll help</b> you.<br><span class="lfcz">Pomůžu ti.</span>'],
    ['−', 'won’t + verb', 'She <b>won’t be</b> late.<br><span class="lfcz">Nepřijde pozdě.</span>'],
    ['?', 'will + person + verb', '<b>Will</b> you <b>help</b> me?<br><span class="lfcz">Pomůžeš mi?</span>'],
  ])}
<p>Will is the same for everybody: I will, she will, they will. There is no <b>to</b> after it: I will <b>go</b>, not “I will to go”. Won’t is short for will not.</p>${czs('Will je stejné pro všechny osoby. Nedává se za něj to: I will go, ne „I will to go“. Won’t je zkráceně will not.')}
<h2>Level 1: how to make a sentence with going to</h2>${czs('Úroveň 1: jak vytvořit větu s going to')}
${tbl(['', 'Form', 'Example'], [
    ['+', 'am / is / are + going to + verb', 'I<b>’m going to cook</b> tonight.<br><span class="lfcz">Dnes večer budu vařit.</span>'],
    ['−', 'am / is / are + not going to + verb', 'He <b>isn’t going to come</b>.<br><span class="lfcz">Nepřijde.</span>'],
    ['?', 'am / is / are + person + going to + verb', '<b>Are</b> you <b>going to buy</b> it?<br><span class="lfcz">Koupíš to?</span>'],
  ])}
<p>Only the first word changes: I <b>am</b>, he <b>is</b>, they <b>are</b>. Don’t leave it out: I<b>’m</b> going to cook, not “I going to cook”. Practise the form: ${ex('steps-goingto-1', 'choose the right form')}, then ${ex('steps-goingto-2', 'write the whole sentence')}.</p>${czs('Mění se jen první slovo: I am, he is, they are. Nevynechávej ho: I’m going to cook, ne „I going to cook“. Procvič si nejdřív tvar: vyber správný a pak napiš celou větu.')}
<h2>Level 1: what does the person want to say?</h2>${czs('Úroveň 1: co chce ten člověk říct?')}
${tbl(['The person means<br><span class="lfcz">Co tím myslí</span>', 'Use', 'Example'], [
    ['I’m deciding right now.<br><span class="lfcz">Rozhoduju se právě teď.</span>', 'will', 'The phone is ringing. I<b>’ll get</b> it.<br><span class="lfcz">Zvoní telefon. Vezmu to.</span>'],
    ['I offer it, or I promise it.<br><span class="lfcz">Nabízím to, nebo to slibuju.</span>', 'will', 'That box looks heavy. I<b>’ll carry</b> it.<br><span class="lfcz">Ta krabice vypadá těžká. Ponesu ji.</span>'],
    ['I think it will happen.<br><span class="lfcz">Myslím, že se to stane.</span>', 'will', 'I think you<b>’ll like</b> this film.<br><span class="lfcz">Myslím, že se ti ten film bude líbit.</span>'],
    ['I decided this before.<br><span class="lfcz">Už jsem se rozhodl dřív.</span>', 'going to', 'I<b>’m going to paint</b> the kitchen. I have the paint.<br><span class="lfcz">Budu malovat kuchyň. Barvu už mám.</span>'],
    ['I can see it coming.<br><span class="lfcz">Vidím, že se to blíží.</span>', 'going to', 'It’s 7:55 and we’re still at home. We<b>’re going to miss</b> the bus.<br><span class="lfcz">Je 7:55 a my jsme pořád doma. Ujede nám autobus.</span>'],
  ])}
<p>The same shopping, two meanings. “We have no milk.” “Oh, <b>I’ll buy</b> some.” I didn’t know, I’m deciding now. “I know. <b>I’m going to buy</b> some after work.” I knew, the plan was already in my head.</p>${czs('Stejný nákup, dva významy. „Oh, I’ll buy some.“ Nevěděl jsem to, rozhoduju se teď. „I know. I’m going to buy some after work.“ Věděl jsem to, plán už v hlavě byl.')}
<p>When you only say what you think will happen, you can often use both: I think it<b>’ll rain</b>. I think it<b>’s going to rain</b>. Now try it: ${ex('future-quiz', 'will or going to?')}</p>${czs('Když jen odhaduješ, co se stane, jde často obojí. Teď si to zkus.')}
<h2>Level 2: four ways to talk about the future</h2>${czs('Úroveň 2: čtyři způsoby, jak mluvit o budoucnosti')}
<p>Two more forms look like the present, but the time word or the situation shows that we mean the future.</p>${czs('Další dvě formy vypadají jako přítomný čas. Že jde o budoucnost, poznáš podle času ve větě nebo ze situace.')}
${tbl(['Form', 'It says<br><span class="lfcz">Co to říká</span>', 'Example'], [
    ['will', 'I’m deciding now, or I think so<br><span class="lfcz">rozhoduju se teď, nebo si to myslím</span>', 'Maybe I<b>’ll call</b> Jana.<br><span class="lfcz">Možná Janě zavolám.</span>'],
    ['going to', 'it’s my plan<br><span class="lfcz">mám to v plánu</span>', 'I<b>’m going to call</b> Jana tonight.<br><span class="lfcz">Mám v plánu jí večer zavolat.</span>'],
    ['present continuous', 'it’s arranged, often with another person<br><span class="lfcz">je to domluvené, často s někým dalším</span>', 'I<b>’m meeting</b> Jana at six.<br><span class="lfcz">V šest se s Janou sejdu, jsme domluvení.</span>'],
    ['present simple', 'it’s in a timetable or a programme, or it’s a fact<br><span class="lfcz">je to v jízdním řádu nebo v programu, nebo je to fakt</span>', 'The film <b>starts</b> at eight. Where <b>is</b> the concert next week? It<b>’s</b> in Prague.<br><span class="lfcz">Film začíná v osm. Kde je příští týden ten koncert? V Praze.</span>'],
  ])}
<h2>Level 2: think of a paper diary</h2>${czs('Úroveň 2: představ si papírový diář')}
<p>Marek Vít from <a href="${HFE}" rel="noopener" target="_blank">Help for English</a> compares future plans to notes in a diary. It is an easy way to remember the difference.</p>${czs('Marek Vít z Help for English přirovnává budoucí plány k zápiskům v diáři. Rozdíl se tak dobře pamatuje.')}
${DIARY}
<p><b>Will</b> is not in the diary, you have only just decided. <b>Going to</b> is in pencil. In his words: “do diáře to napíšu tužkou (abych mohl vygumovat)”, I write it in pencil so that I can rub it out. The <b>present continuous</b> is in pen: the plan is firm.</p>${czs('Will v diáři není, právě ses rozhodl. Going to je tužkou, dá se vygumovat. Present continuous je propiskou, plán je pevný.')}
<p>The present simple is not in your diary at all. It is on the timetable at the station or on the cinema website.</p>${czs('Present simple ve tvém diáři vůbec není. Je v jízdním řádu na nádraží nebo na webu kina.')}
<h2>Level 2: my plan or the timetable?</h2>${czs('Úroveň 2: můj plán, nebo jízdní řád?')}
<p>I<b>’m flying</b> to London on Monday. The plane <b>takes off</b> at 9:40. The first sentence is my arrangement, the second one is the timetable. Try it: ${ex('present-for-future-quiz', 'timetable or arrangement?')}</p>${czs('První věta je můj domluvený plán, druhá je letový řád. Zkus si to.')}
<p>Don’t use the present continuous for a guess about the future. Nobody can arrange the weather: It<b>’s going to snow</b> tomorrow, not “It’s snowing tomorrow”.</p>${czs('Present continuous nepoužívej, když jen odhaduješ, co bude. Počasí si nikdo nedomluví: It’s going to snow tomorrow.')}
<h2>After if and when: no will</h2>${czs('Po if a when není will')}
<p>After <b>if, when, as soon as, before, after, until</b> use the present simple, also when you mean the future: I<b>’ll call</b> you when I <b>get</b> home. If it <b>rains</b>, we<b>’ll stay</b> here.</p>${czs('Po těchhle slovech dej present simple, i když mluvíš o budoucnosti: I’ll call you when I get home = Zavolám ti, až přijdu domů.')}
<p><b>Time words:</b> tomorrow, tonight, soon, next week, in two days, at the weekend.</p>${czs('Slova, která ukazují na budoucnost: zítra, dnes večer, brzy, příští týden, za dva dny, o víkendu.')}`,
  steps: [
    ['Úroveň 1: will, nebo going to?', ['Zeptej se: kdy ses rozhodl? Právě teď, při mluvení = will (I’ll help you). Už dřív = going to (I’m going to paint the kitchen).', 'Vidíš, že se něco blíží? Going to: We’re going to miss the bus. Jen si to myslíš? Will: I think you’ll like it.']],
    ['Úroveň 2: přidej přítomné časy', ['Je to domluvené, třeba s někým jiným? Present continuous: I’m meeting Jana at six.', 'Je to v jízdním řádu nebo v programu? Present simple: The film starts at eight.']],
    ['Když si nejsi jistý', ['Často jdou dvě formy a rozdíl je jen v tom, jak svůj plán vidíš. Přidej čas (tomorrow, next week) a lidé ti skoro vždycky porozumí.']],
  ],
  faq: [
    ['Will or going to?', 'Will when you decide while you are speaking, and for offers and promises: I’ll get it. Going to when you decided before, or when you can see it coming: I’m going to paint the kitchen.', 'Will, nebo going to?', 'Will, když se rozhoduješ při mluvení, a pro nabídky a sliby: I’ll get it. Going to, když ses rozhodl už dřív nebo vidíš, že se to blíží: I’m going to paint the kitchen.'],
    ['Going to or the present continuous?', 'For plans, both are often fine. Going to says it is my plan. The present continuous says it is already arranged: I’m seeing the dentist on Friday.', 'Going to, nebo present continuous?', 'U plánů jde často obojí. Going to říká, že to mám v plánu. Present continuous říká, že je to už domluvené: I’m seeing the dentist on Friday.'],
    ['Can I say “I’m going to go”?', 'Yes, it is correct: I’m going to go to bed early. You can also say I’m going to bed early.', 'Můžu říct „I’m going to go“?', 'Ano, je to správně: I’m going to go to bed early. Můžeš říct i I’m going to bed early.'],
    ['What is “gonna”?', 'It is how going to often sounds in informal speech. You will see it in songs and messages, but in schoolwork write going to.', 'Co je „gonna“?', 'Tak často zní going to v neformální řeči. Uvidíš ho v písničkách a zprávách, ale do školy piš going to.'],
  ],
  mistakes: ['I will to go. → I will go.', 'I going to cook. → I’m going to cook.', 'Wait, I help you. → Wait, I’ll help you.', 'I go to the cinema tomorrow. → I’m going to the cinema tomorrow.', 'When I will get home, I’ll call you. → When I get home, I’ll call you.'],
  links: ['Present continuous', 'Present simple', 'Conditionals'],
};
