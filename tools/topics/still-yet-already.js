module.exports = {
  name: 'Still, yet, already, even', cz: 'Ještě, už, ani, dokonce', grammar: true, section: 'Grammar',
  ids: ['sy-which-circle', 'sy-word-gap', 'sy-order-order', 'sy-uz-jeste-quiz'],
  also: ['just-yet-gap'],
  intro: 'Still = it goes on. Already = it happened, sooner than expected. Yet = not until now, but we expect it. Even = this is a surprise.',
  czIntro: 'Still = ještě, pořád (trvá to dál). Already = už (stalo se, dřív než se čekalo). Yet = ještě ne, nebo „už?“ v otázce. Even = dokonce, not even = ani.',
  chart: ({ czs, tbl, plainTbl }) => `<h2>Chart: ještě, už and ani</h2>${czs('Tabulka: ještě, už a ani')}
${tbl(['Czech', 'English', 'Example'], [
    ['<span lang="cs">ještě, pořád</span>', 'still', 'It’s <b>still</b> raining.'],
    ['<span lang="cs">ještě ne</span>', 'not … yet', 'I’m <b>not</b> ready <b>yet</b>.'],
    ['<span lang="cs">už</span>', 'already', 'I’ve <b>already</b> paid.'],
    ['<span lang="cs">už? (v otázce)</span>', '… yet?', 'Have you paid <b>yet</b>?'],
    ['<span lang="cs">už ne</span>', 'not … anymore', 'We <b>don’t</b> live there <b>anymore</b>.'],
    ['<span lang="cs">dokonce</span>', 'even', 'She <b>even</b> made a cake.'],
    ['<span lang="cs">ani</span>', 'not even', 'He <b>didn’t even</b> call.'],
  ])}
<p>In Czech, <b>už</b> and <b>ještě</b> do most of the work. In English first ask: did it stop, did it start, or are we waiting for it?</p>${czs('V češtině si vystačíš s „už“ a „ještě“. V angličtině se nejdřív zeptej: skončilo to, začalo to, nebo na to čekáme?')}
<h2>Where do they go?</h2>${czs('Kam patří ve větě?')}
${tbl(['Word', 'Place', 'Example'], [
    ['still, already, even', 'before the main verb', 'She <b>still</b> works here.'],
    ['', 'after be and the first helping verb', 'He is <b>still</b> asleep. They have <b>already</b> left.'],
    ['yet, anymore', 'at the end', 'It isn’t dark <b>yet</b>. I don’t care <b>anymore</b>.'],
    ['already', 'also at the end', 'Have you finished <b>already</b>?'],
  ])}
<h2>Not yet or still not?</h2>${czs('Not yet, nebo still not?')}
<p>He <b>hasn’t</b> paid <b>yet</b>. I think he will soon. He <b>still hasn’t</b> paid! It is late and I’m not happy about it. In this second sentence still stands before hasn’t.</p>${czs('He hasn’t paid yet (ještě nezaplatil, ale čekám, že zaplatí). He still hasn’t paid! (pořád ještě nezaplatil a mně to vadí). Still tu stojí před hasn’t.')}
<h2>Have you finished yet? Have you finished already?</h2>${czs('Yet, nebo already v otázce?')}
<p>With <b>yet</b> you simply ask. With <b>already</b> you are surprised that it was so quick.</p>${czs('S yet se prostě ptáš. S already jsi překvapený, že to bylo tak rychle.')}
<h2>Even</h2>${czs('Even')}
<p>Put <b>even</b> next to the surprising part: <b>Even my dad</b> danced. He can’t <b>even boil</b> an egg. With a comparison it means “ještě víc”: This one is <b>even better</b>.</p>${czs('Even patří k tomu, co je překvapivé: Even my dad danced (tančil dokonce i táta). Se stupňováním znamená „ještě“: even better (ještě lepší).')}
<p>Before a whole sentence say <b>even if</b> or <b>even though</b>: I’ll go <b>even if</b> it rains. <span lang="cs">Půjdu, i kdyby pršelo.</span> I went <b>even though</b> it was raining. <span lang="cs">Šel jsem, i když pršelo.</span></p>`,
  steps: [
    ['1. Trvá to pořád?', ['Still. Do you still work there? (Ještě tam pracuješ?)']],
    ['2. Už se to stalo?', ['Already v kladné větě: I’ve already eaten. Yet v otázce: Have you eaten yet?']],
    ['3. Čekáme na to?', ['Not … yet: The bus hasn’t come yet.']],
    ['4. Skončilo to?', ['Not … anymore: I don’t smoke anymore. „I already don’t smoke“ je česká věta anglickými slovy.']],
  ],
  faq: [
    ['Is it any more or anymore?', 'With this meaning you can write both. When you count (I don’t want any more cake), always write two words.', 'Píše se any more, nebo anymore?', 'V tomto významu jde obojí. Když mluvíš o množství (I don’t want any more cake), piš vždy dvě slova.'],
    ['Can I use yet in a normal positive sentence?', 'Usually not. Yet belongs in negatives and questions, in a positive sentence use already.', 'Můžu dát yet do kladné věty?', 'Většinou ne. Yet patří do záporu a otázky, do kladné věty dej already.'],
    ['Do I need the present perfect with them?', 'Often, but not always: Are you ready yet? I already know. It’s still cold.', 'Musí s nimi být předpřítomný čas?', 'Často, ale ne vždy: Are you ready yet? I already know. It’s still cold.'],
    ['What about just?', 'Just means a moment ago: I’ve just arrived. You find it on the Present perfect page.', 'A co just?', 'Just znamená „právě teď“: I’ve just arrived. Najdeš ho u předpřítomného času.'],
  ],
  mistakes: ['I already don’t work there → I don’t work there anymore', 'I’m yet at home → I’m still at home', 'I haven’t seen it already → I haven’t seen it yet', 'He yet hasn’t called → He hasn’t called yet', 'Even he didn’t say hello → He didn’t even say hello', 'Even it rains, I’ll go → Even if it rains, I’ll go'],
  links: ['Present perfect', 'Word order', 'How often?', 'Present continuous'],
  glyph: (Y) => `<path d="M11 7h14M11 29h14M12 7c0 7 12 8 12 22M24 7c0 7-12 8-12 22"/><path d="M15 26h6" stroke="${Y}"/>`,
  worksheet: { gapHead: 'Write still, yet, already, even or anymore.', rule: 'still = ještě, pořád. not … yet = ještě ne. already = už. not … anymore = už ne. even = dokonce, not even = ani. Yet and anymore go at the end.',
    gaps: [['It’s eleven o’clock and he’s ___ in bed.', 'A2'], ['Is dinner ready ___?', 'A2'], ['No film for me, thanks. I’ve ___ seen it.', 'A2'], ['We don’t live in Prague ___.', 'B1'], ['He didn’t ___ say thank you.', 'B1'], ['The bus hasn’t come ___.', 'A2'], ['Your cake is good, but Eva’s is ___ better.', 'B1']],
    choices: [['She ___ hasn’t answered. I’m worried.', ['still', 'yet', 'already'], 'B1'], ['I’m not ready ___.', ['yet', 'already', 'still'], 'A2'], ['Do you ___ play tennis?', ['still', 'yet', 'even if'], 'A2'], ['I’ll come ___ it’s late.', ['even if', 'even', 'still'], 'B1'], ['They have ___ left.', ['already', 'yet', 'anymore'], 'A2']] },
};
