module.exports = {
  name: 'Unless, as long as, in case', cz: 'Pokud ne, pokud, pro případ, že', grammar: true, section: 'Grammar',
  match: /^Unless, as long as, in case$/i, /* the road exercises of tools/roads carry the article's name */
  ids: ['un-if-not-circle', 'un-case-circle', 'un-tense-gap', 'un-long-quiz', 'un-fix-write'],
  seo: { title: 'Unless, as long as, in case: the difference', h1: 'Unless, as long as and in case', desc: 'Unless = if not. As long as = only if. In case = to be ready. No will after them. Czech help, exercises and a free worksheet.' },
  intro: 'Unless = if not: I’ll come unless I’m ill. As long as = only if: You can stay as long as you’re quiet. In case = to be ready: Take a coat in case it’s cold. No will after them.',
  czIntro: 'Unless = pokud ne: I’ll come unless I’m ill (přijdu, pokud nebudu nemocný). As long as = pokud, pod podmínkou: You can stay as long as you’re quiet. In case = pro případ, že: Take a coat in case it’s cold. Po žádném z nich není will.',
  chart: ({ czs, tbl, pic, photoGrid }) => `<h2>Chart: three words like if</h2>${czs('Tabulka: tři slova podobná if')}
${tbl(['', 'Meaning', 'Example'], [
    ['<b>unless</b>', 'if … not, except if', 'You can’t park here <b>unless</b> you live here.'],
    ['<b>as long as</b>, <b>so long as</b>', 'only if (my condition)', 'You can take the car <b>as long as</b> you drive slowly.'],
    ['<b>provided</b>, <b>providing</b> (that)', 'the same: only if', 'We’ll eat outside <b>provided</b> it’s warm.'],
    ['<b>in case</b>', 'because maybe it will happen', 'I’ll take a book <b>in case</b> I have to wait.'],
  ])}
${photoGrid([
  ['weather', 'A red umbrella in the rain', 'Take an umbrella <b>in case</b> it rains.', 'Vezmi si deštník, kdyby pršelo.'],
  ['airport', 'A plane at the airport', 'We’ll miss the plane <b>unless</b> we hurry.', 'Uletí nám letadlo, pokud si nepospíšíme.'],
  ['keys', 'Keys on a table', 'You can use my flat <b>as long as</b> you lock the door.', 'Můžeš používat můj byt, pokud budeš zamykat.'],
  ['money', 'A wallet and coins', 'I’ll take some cash <b>in case</b> we need it.', 'Vezmu si hotovost, kdybychom ji potřebovali.'],
])}
<h2>Unless is already negative</h2>${czs('Unless už zápor má')}
<p>We’ll be late <b>unless we go</b> now = We’ll be late <b>if we don’t go</b> now. So after unless there is usually no second not.</p>${czs('We’ll be late unless we go now = přijdeme pozdě, pokud hned nepůjdeme. Čeština tam má „ne“, angličtina už ne: zápor je schovaný ve slově unless.')}
<h2>In case or if?</h2>${czs('In case, nebo if?')}
${tbl(['', 'When do you do it?', 'Example'], [
    ['<b>in case</b>', 'now, before you know', 'I’ll cook more <b>in case</b> Tom comes. (I’m cooking more now. Maybe he’ll come, maybe not.)'],
    ['<b>if</b>', 'later, when you know', 'I’ll cook more <b>if</b> Tom comes. (First he comes, then I cook.)'],
  ])}
<p>At the end of a sentence you can say only <b>just in case</b>: It’s sunny, but I’ll take a jacket <b>just in case</b>.</p>${czs('Na konci věty stačí just in case = jen tak pro jistotu.')}
<h2>No will, the present simple</h2>${czs('Žádné will, ale přítomný čas')}
<p>These words talk about the future, but use the present simple after them, the same as after <a href="topic-conditionals.html">if</a>: unless it <b>rains</b>, as long as you <b>are</b> careful, in case I <b>forget</b>.</p>${czs('Mluvíš o budoucnosti, ale po těchhle slovech je přítomný čas, stejně jako po if: unless it rains, as long as you are careful, in case I forget.')}
<p>When you explain why somebody did something in the past, use a past form: I took a map <b>in case I got</b> lost.</p>${czs('Když vysvětluješ, proč někdo něco udělal, je tam minulý čas: I took a map in case I got lost (vzal jsem si mapu, kdybych se ztratil).')}
<h2>In case of fire</h2>${czs('V případě požáru')}
<p>On signs you see <b>in case of</b> + a noun: <b>In case of fire</b>, use the stairs. It means if there is a fire.</p>${czs('Na cedulích je in case of + podstatné jméno: In case of fire = v případě požáru.')}`,
  steps: [
    ['1. Pokud ne = unless', ['Pokud nepřijdeš, zavolám ti = Unless you come, I’ll call you. Druhé „ne“ už nepřidávej.']],
    ['2. Pokud, pod podmínkou = as long as', ['Můžeš jít, pokud budeš zpátky v deset = You can go as long as you’re back at ten.']],
    ['3. Pro případ, že; kdyby náhodou = in case', ['Vezmu si deštník, kdyby pršelo = I’ll take an umbrella in case it rains.']],
    ['4. Po všech přítomný čas', ['unless it rains, as long as you are, in case I forget. Žádné will.']],
  ],
  faq: [
    ['Can I always use if … not?', 'Usually yes: unless you hurry = if you don’t hurry. For something that did not happen in the past, use only if not: If he hadn’t helped me, I would have failed.', 'Můžu vždycky říct if … not?', 'Většinou ano: unless you hurry = if you don’t hurry. U něčeho, co se v minulosti nestalo, jde jen if not: If he hadn’t helped me, I would have failed.'],
    ['Does as long as mean “tak dlouho jak”?', 'It can: Stay as long as you want. Before a condition it means only if.', 'Neznamená as long as „tak dlouho jak“?', 'Může: Stay as long as you want (zůstaň, jak dlouho chceš). Před podmínkou ale znamená „pokud, jen když“.'],
    ['In case or so that?', 'In case = maybe it will happen and I want to be ready. So that = I want it to happen: I’ll write it down so that I remember it.', 'In case, nebo so that?', 'In case = možná se to stane a chci být připravený. So that = chci, aby se to stalo: I’ll write it down so that I remember it (abych si to pamatoval).'],
  ],
  mistakes: ['unless we don’t hurry → unless we hurry', 'in case it will rain → in case it rains', 'unless if you’re ill → unless you’re ill', 'In case fire → In case of fire', 'I’ll call you in case I’m late → I’ll call you if I’m late'],
  links: ['Conditionals', 'To, for, so that', 'Linking words', 'Future forms'],
  glyph: (Y) => `<path d="M18 8a11 11 0 0 1 11 10H7A11 11 0 0 1 18 8zM18 6v2"/><path d="M18 18v8a3 3 0 0 0 6 0" stroke="${Y}"/>`,
  worksheet: { gapHead: 'Write unless, as long as, in case or if.', rule: 'unless = if not. as long as = only if. in case = maybe it will happen, so I get ready now. After all of them: the present simple, no will.',
    gaps: [['You can use my phone ___ you give it back.', 'B1'], ['We’ll go for a walk ___ it’s too cold.', 'B1'], ['Take some water ___ you get thirsty.', 'B1'], ['I’ll help you ___ you ask me.', 'B1'], ['He won’t pass ___ he starts studying.', 'B1'], ['Write the address down ___ you forget it.', 'B1']],
    choices: [['I’ll wait unless it ___.', ['rains', 'will rain', 'doesn’t rain'], 'B1'], ['Take a map in case you ___ lost.', ['get', 'will get', 'won’t get'], 'B1'], ['___ fire, leave the building.', ['In case of', 'In case', 'Unless'], 'B1'], ['You can come as long as you ___ quiet.', ['are', 'will be', 'won’t be'], 'B1'], ['It’s sunny, but take a jacket just ___.', ['in case', 'unless', 'if'], 'B1']] },
};
