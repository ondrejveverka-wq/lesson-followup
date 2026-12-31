/* The list: base form, past simple, past participle, Czech. Every line was compared by script with Appendix 1 of English Grammar in Use and the Cambridge and British Council tables (31 Dec 2026). */
const G = [
  ['All three forms are the same', 'Všechny tři tvary jsou stejné', 'cut, cut, cut', `bet bet bet|vsadit se;cost cost cost|stát (o ceně);cut cut cut|řezat, stříhat;hit hit hit|udeřit;hurt hurt hurt|bolet, zranit;let let let|nechat, dovolit;put put put|dát, položit;set set set|nastavit;shut shut shut|zavřít;spread spread spread|rozšířit, namazat`],
  ['The second and third form end in -ought or -aught', 'Druhý a třetí tvar končí na -ought nebo -aught', 'buy, bought, bought', `bring brought brought|přinést;buy bought bought|koupit;catch caught caught|chytit;fight fought fought|bojovat, prát se;teach taught taught|učit (někoho);think thought thought|myslet`],
  ['The second and third form are the same and end in -t', 'Druhý a třetí tvar jsou stejné a končí na -t', 'send, sent, sent', `bend bent bent|ohnout;build built built|stavět;deal dealt dealt|zabývat se, řešit;feel felt felt|cítit (se);get got got|dostat, stát se;keep kept kept|nechat si, udržovat;leave left left|odejít, opustit;lend lent lent|půjčit (někomu);light lit lit|zapálit, osvětlit;lose lost lost|ztratit, prohrát;mean meant meant|znamenat;meet met met|potkat, seznámit se;send sent sent|poslat;shoot shot shot|střílet;sit sat sat|sedět;sleep slept slept|spát;spend spent spent|utratit, strávit;sweep swept swept|zametat`],
  ['The second and third form are the same: the other verbs', 'Druhý a třetí tvar jsou stejné: ostatní slovesa', 'make, made, made', `dig dug dug|kopat;feed fed fed|krmit;find found found|najít;hang hung hung|viset, pověsit;have had had|mít;hear heard heard|slyšet;hold held held|držet;lay laid laid|položit;lead led led|vést;make made made|dělat, vyrobit;pay paid paid|platit;read read read|číst;say said said|říct;sell sold sold|prodat;shine shone shone|svítit;stand stood stood|stát;stick stuck stuck|lepit, uvíznout;swing swung swung|houpat (se);tell told told|říct (někomu);understand understood understood|rozumět;win won won|vyhrát`],
  ['The third form is the same as the first', 'Třetí tvar je stejný jako první', 'come, came, come', `become became become|stát se;come came come|přijít, přijet;run ran run|běžet`],
  ['i, a, u', 'i, a, u', 'sing, sang, sung', `begin began begun|začít;drink drank drunk|pít;ring rang rung|zvonit;shrink shrank shrunk|srazit se, zmenšit se;sing sang sung|zpívat;sink sank sunk|potopit se;swim swam swum|plavat`],
  ['The third form ends in -en', 'Třetí tvar končí na -en', 'write, wrote, written', `beat beat beaten|porazit, bít;bite bit bitten|kousnout;break broke broken|zlomit, rozbít;choose chose chosen|vybrat (si);drive drove driven|řídit;eat ate eaten|jíst;fall fell fallen|padat, spadnout;forget forgot forgotten|zapomenout;forgive forgave forgiven|odpustit;freeze froze frozen|mrznout, zmrazit;give gave given|dát;hide hid hidden|schovat (se);ride rode ridden|jet (na kole, na koni);rise rose risen|stoupat;shake shook shaken|třást;speak spoke spoken|mluvit;steal stole stolen|ukrást;take took taken|vzít, brát;wake woke woken|vzbudit (se);write wrote written|psát`],
  ['The third form ends in -n or -ne', 'Třetí tvar končí na -n nebo -ne', 'know, knew, known', `be was/were been|být;blow blew blown|foukat;do did done|dělat;draw drew drawn|kreslit;fly flew flown|letět, létat;go went gone|jít, jet;grow grew grown|růst, pěstovat;know knew known|vědět, znát;lie lay lain|ležet;see saw seen|vidět;show showed shown|ukázat;swear swore sworn|nadávat, přísahat;tear tore torn|roztrhnout;throw threw thrown|házet;wear wore worn|nosit (na sobě)`],
].map(([en, cz, ex, l]) => ({ en, cz, ex, v: l.split(';').map((x) => { const [f, c] = x.split('|'); return [...f.split(' '), c]; }) }));
const COUNT = G.reduce((n, g) => n + g.v.length, 0);
const nb = (t) => t.replace(/-(ought|aught)/g, '<span style="white-space:nowrap">-$1</span>');
const list = () => `<style>.ivf{display:block;margin:12px 0}.ivf input{display:block;box-sizing:border-box;width:100%;max-width:420px;min-height:46px;margin-top:6px;padding:8px 14px;font:inherit;font-size:17px;color:inherit;background:transparent;border:2px solid #C9A45C;border-radius:12px}.ivg{border:1.5px solid #D9B968;border-radius:14px;padding:4px 14px 8px;margin:14px 0}.ivg h3{margin:12px 0 2px;font-size:18px;text-transform:none;letter-spacing:0;color:inherit}.ivg ul{list-style:none;margin:8px 0 0;padding:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,290px),1fr));column-gap:28px}.ivg li{display:grid;grid-template-columns:repeat(3,1fr);column-gap:6px;margin:0;padding:5px 0;border-top:1px solid rgba(201,164,92,.45);font-size:16.500px;line-height:1.3;color:inherit}.ivg li span{color:inherit;opacity:1}.ivg li small{grid-column:1/-1;font-size:14px;opacity:.85}.ivg [hidden],.ivg[hidden],.ivno[hidden]{display:none}</style>
<label class="ivf" hidden>Find a verb, in English or Czech <span lang="cs">(najdi sloveso)</span><input type="search" id="ivq" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="went, jít…"></label>
<p class="ivno" role="status" hidden>This verb is not in the list. Maybe it is regular: add -ed. <span lang="cs">Tohle sloveso v seznamu není. Možná je pravidelné: přidej -ed.</span></p>
${G.map((g) => `<section class="ivg"><h3>${nb(g.en)}</h3><p style="margin:0" lang="cs">${g.cz === g.en ? 'Jako ' + g.ex : nb(g.cz)}</p><ul>${g.v.map((v) => `<li><b>${v[0]}</b><span>${v[1]}</span><span>${v[2]}</span><small lang="cs">${v[3]}</small></li>`).join('')}</ul></section>`).join('\n')}
<script>(function(){var q=document.getElementById('ivq'),no=document.querySelector('.ivno'),gs=[].slice.call(document.querySelectorAll('.ivg'));if(!q)return;q.parentNode.hidden=false;function n(s){return s.toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g,'').trim()}gs.forEach(function(g){g.r=[].slice.call(g.querySelectorAll('li')).map(function(l){return[l,' '+n([].map.call(l.children,function(c){return c.textContent}).join(' ')).replace(/[(),\\/]/g,' ')]})});q.addEventListener('input',function(){var v=n(q.value),any=!v;gs.forEach(function(g){var s=false;g.r.forEach(function(r){var ok=!v||r[1].indexOf(' '+v)>-1;r[0].hidden=!ok;if(ok)s=any=true});g.hidden=!s});no.hidden=any})})()</script>`;
module.exports = {
  VERBS: G,
  name: 'Irregular verbs', cz: 'Nepravidelná slovesa', grammar: true, section: 'Grammar',
  /* what people type into Google is Czech, so Czech goes first there (Ondrej, 31 Dec 2026) */
  seo: { title: `Nepravidelná slovesa v angličtině: tabulka a cvičení · Irregular verbs`, h1: 'Irregular verbs (Nepravidelná slovesa)', desc: `Nepravidelná slovesa v angličtině: ${COUNT} sloves, všechny tři tvary (go, went, gone) s českým překladem, vyhledávání, cvičení a pracovní list v PDF. Zdarma, bez přihlášení.` },
  ids: ['iv-past-circle', 'iv-third-gap', 'iv-same-circle', 'iv-have-quiz', 'iv-pairs-circle', 'iv-fix-write'],
  also: ['irregular-past', 'regular-irregular', 'irregular-story-wheel'],
  intro: 'A regular verb adds -ed: work, worked, worked. An irregular verb has its own past forms, so you learn three words together: go, went, gone.',
  czIntro: 'Pravidelné sloveso přidá -ed: work, worked, worked. Nepravidelné sloveso má vlastní tvary, proto se učí tři slova najednou: go, went, gone.',
  chart: ({ czs, tbl }) => `<h2>When do I use which form?</h2>${czs('Kdy použiju který tvar?')}
${tbl(['Form', 'Use it', 'Example'], [
    ['1. go', 'after to, will, can, do, did', 'Did you <b>go</b> out?'],
    ['2. went', 'the past, without a helping verb', 'I <b>went</b> home at ten.'],
    ['3. gone', 'after have, has, had', 'She has <b>gone</b> home.'],
    ['3. stolen', 'after be, in the passive', 'My bike was <b>stolen</b>.'],
  ])}
<p>The second form stands alone. The third form always needs a helper: <b>have</b> or <b>be</b>.</p>${czs('Druhý tvar stojí sám: I went. Třetí tvar potřebuje pomocníka, have nebo be: I have gone, it was stolen.')}
<p>After <b>did</b> and <b>didn’t</b> go back to the first form: I didn’t <b>go</b>. You can read more about it on the <a href="topic-past-simple.html">Past simple</a> page.</p>${czs('Po did a didn’t se vracíš k prvnímu tvaru: I didn’t go. Víc najdeš na stránce Past simple.')}
<h2>The list: ${COUNT} irregular verbs</h2>${czs(`Seznam: ${COUNT} nepravidelných sloves`)}
<p>The verbs are in groups that change in a similar way. It is easier to remember six verbs like buy, bought, bought than six different ones.</p>${czs('Slovesa jsou ve skupinách, které se mění podobně. Šest sloves jako buy, bought, bought si zapamatuješ snáz než šest různých.')}
${list()}
<h2>Practise the forms</h2>${czs('Procvič si tvary')}
<p>Start with <a href="e/past-irregular-match.html">Irregular verbs memory</a> or <a href="e/regular-irregular.html">Regular or irregular past?</a> Then write the past yourself in <a href="e/irregular-past.html">Irregular past simple</a>, and tell a story with <a href="e/irregular-story-wheel.html">the story wheel</a>.</p>${czs('Začni pexesem nebo tříděním. Pak piš minulý čas sám a nakonec vyprávěj příběh s kolem.')}
<h2>Burnt or burned?</h2>${czs('Burnt, nebo burned?')}
<p>Some verbs have two correct forms: <b>burn, dream, lean, learn, smell, spell, spill</b> and <b>spoil</b>. You can write learned or <b>learnt</b>, dreamed or <b>dreamt</b>. In British English the form with -t is more usual.</p>${czs('Některá slovesa mají dva správné tvary: learned i learnt, dreamed i dreamt. V britské angličtině je obvyklejší tvar s -t.')}
<h2>Three pairs people mix up</h2>${czs('Tři dvojice, které se pletou')}
${tbl(['Verb', 'Forms', 'Czech'], [
    ['fall', 'fell, fallen', '<span lang="cs">spadnout</span>'],
    ['feel', 'felt, felt', '<span lang="cs">cítit (se)</span>'],
    ['lie', 'lay, lain', '<span lang="cs">ležet</span>'],
    ['lay', 'laid, laid', '<span lang="cs">položit</span>'],
    ['find', 'found, found', '<span lang="cs">najít</span>'],
    ['found', 'founded, founded', '<span lang="cs">založit</span>'],
  ])}
<p>And <b>lie</b> with the meaning “not tell the truth” is regular: lie, lied, lied.</p>${czs('A lie ve významu „lhát“ je pravidelné: lie, lied, lied.')}`,
  steps: [
    ['1. Uč se tři tvary najednou', ['Říkej je nahlas jako jedno slovo: go, went, gone. Když umíš jen první a druhý tvar, bude ti chybět předpřítomný čas i trpný rod.']],
    ['2. Začni slovesy, která říkáš každý den', ['be, have, do, go, get, make, say, take, come, see. Pak přidávej jednu skupinu po druhé.']],
    ['3. Druhý, nebo třetí tvar?', ['Je ve větě have, has, had nebo be? Dej třetí tvar: I have seen it. Není? Dej druhý: I saw it.']],
    ['4. Pozor na did', ['Did you see it? I didn’t see it. Minulost už je v did, sloveso zůstane v prvním tvaru.']],
  ],
  faq: [
    ['How do I say read in the past?', 'You write read, read, read, but the second and third form sound like the colour red.', 'Jak se čte read v minulosti?', 'Píše se read, read, read, ale druhý a třetí tvar se čte jako barva red.'],
    ['Is it got or gotten?', 'In British English the third form is got. In American English you will often see gotten.', 'Je správně got, nebo gotten?', 'V britské angličtině je třetí tvar got. V americké angličtině často uvidíš gotten.'],
    ['What is the difference between gone and been?', 'She has gone to Spain: she is there now. She has been to Spain: she visited it and came back.', 'Jaký je rozdíl mezi gone a been?', 'She has gone to Spain: je tam teď. She has been to Spain: byla tam a vrátila se.'],
    ['Do irregular verbs change with he and she?', 'Not in the past: I went, she went. Only be has two forms: I was, you were.', 'Mění se nepravidelná slovesa po he a she?', 'V minulosti ne: I went, she went. Dva tvary má jen be: I was, you were.'],
  ],
  mistakes: ['I have went → I have gone', 'Did you went? → Did you go?', 'I seen him yesterday → I saw him yesterday', 'She teached me → She taught me', 'It costed a lot → It cost a lot', 'I have forgot his name → I have forgotten his name'],
  links: ['Past simple', 'Present perfect', 'Past perfect', 'Passive voice', 'Used to'],
  glyph: (Y) => `<path d="M8 10h20M8 18h20M8 26h20"/><path d="M15 7v22M22 7v22" stroke="${Y}"/>`,
  worksheet: { gapHead: 'Write the verb in the right form.', rule: 'go, went, gone. The second form stands alone: I went. The third form needs have or be: I have gone, it was stolen. After did use the first form: Did you go?',
    gaps: [['We ___ to Brno last weekend. (go)', 'A2'], ['She ___ a new coat yesterday. (buy)', 'A2'], ['I ___ my finger an hour ago. (cut)', 'A2'], ['Have you ever ___ a horse? (ride)', 'B1'], ['He has ___ my name again. (forget)', 'B1'], ['The first letter was ___ in pencil. (write)', 'B1'], ['Did you ___ well? (sleep)', 'A2']],
    choices: [['I ___ a strange noise last night.', ['heard', 'heared', 'hear'], 'A2'], ['She has ___ to the shop.', ['gone', 'went', 'go'], 'B1'], ['He ___ off his chair.', ['fell', 'felt', 'fallen'], 'B1'], ['The film ___ at eight yesterday.', ['began', 'begun', 'beginned'], 'A2'], ['You haven’t ___ your milk.', ['drunk', 'drank', 'drink'], 'B1']] },
};
