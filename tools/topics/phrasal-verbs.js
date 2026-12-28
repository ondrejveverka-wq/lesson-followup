module.exports = {
  name: 'Phrasal verbs', cz: 'Frázová slovesa', section: 'Words and phrases',
  intro: 'A phrasal verb is a verb with a small word: get up, turn off, look after. The small word often changes the meaning completely, so learn the two together, as one word. Czech does something similar with prefixes: dát, vydat, vzdát.',
  czIntro: 'Frázové sloveso je sloveso s malým slovem navíc: get up, turn off, look after. To malé slovo často úplně změní význam, proto se je uč dohromady, jako jedno slovo. Čeština dělá něco podobného předponami: dát, vydat, vzdát.',
  chart: ({ czs, tbl }) => `<h2>Chart: where does the object go?</h2>${czs('Tabulka: kam patří předmět?')}
${tbl(['Type', 'Example', 'With it / them'], [
    ['no object', 'The car <b>broke down</b>.', ''],
    ['you can separate it', '<b>Turn off</b> the light. / <b>Turn</b> the light <b>off</b>.', '<b>Turn</b> it <b>off</b>.'],
    ['you cannot separate it', 'She <b>looks after</b> the children.', 'She <b>looks after</b> them.'],
    ['three words', 'I can’t <b>put up with</b> the noise.', 'I can’t <b>put up with</b> it.'],
  ])}
<p><b>The most important rule:</b> with verbs you can separate, the short words it, them, me, him… go in the middle. Turn <b>it</b> off, not “turn off it”.</p>${czs('Nejdůležitější pravidlo: u slovesa, které jde rozdělit, patří krátká slova it, them, me, him doprostřed. Turn it off, ne „turn off it“.')}
<p>If the object is long, keep the verb together: <b>Turn off</b> all the lights on the first floor.</p>${czs('Když je předmět dlouhý, sloveso raději nerozděluj: Turn off all the lights on the first floor.')}
<h2>What the small words often say</h2>${czs('Co malá slova často naznačují')}
${tbl(['', 'Often means', 'Examples'], [
    ['up', 'completely, or more', '<b>eat up</b> (sníst všechno), <b>speak up</b> (mluvit hlasitěji)'],
    ['down', 'less, or on paper', '<b>slow down</b> (zpomalit), <b>write down</b> (zapsat)'],
    ['on', 'start, or continue', '<b>put on</b> (obléknout si), <b>carry on</b> (pokračovat)'],
    ['off', 'away, not working, not happening', '<b>take off</b> (svléknout si), <b>switch off</b> (vypnout)'],
    ['out', 'to the outside, to an answer', '<b>go out</b> (jít ven), <b>find out</b> (zjistit)'],
    ['back', 'return', '<b>give back</b> (vrátit), <b>call back</b> (zavolat zpátky)'],
  ])}
<p>This helps you guess. It is not a rule: give up means to stop trying.</p>${czs('Pomůže ti to odhadnout význam, ale pravidlo to není: give up znamená vzdát to.')}
<h2>Verbs worth learning first</h2>${czs('Slovesa, která se vyplatí umět jako první')}
${tbl(['Verb', 'Czech', 'Example'], [
    ['get up', '<span lang="cs">vstát</span>', 'I <b>get up</b> at seven.'],
    ['look for', '<span lang="cs">hledat</span>', 'I’m <b>looking for</b> my glasses.'],
    ['look after', '<span lang="cs">starat se o</span>', 'Can you <b>look after</b> my cat?'],
    ['look forward to', '<span lang="cs">těšit se na</span>', 'I <b>look forward to</b> seeing you.'],
    ['find out', '<span lang="cs">zjistit</span>', 'We must <b>find out</b> the price.'],
    ['give up', '<span lang="cs">vzdát, přestat</span>', 'He <b>gave up</b> smoking.'],
    ['put off', '<span lang="cs">odložit</span>', 'They <b>put</b> the trip <b>off</b>.'],
    ['turn down', '<span lang="cs">odmítnout, ztlumit</span>', 'She <b>turned</b> the job <b>down</b>.'],
    ['pick up', '<span lang="cs">zvednout, vyzvednout</span>', 'I’ll <b>pick</b> you <b>up</b> at six.'],
    ['run out of', '<span lang="cs">dojít (nemít už)</span>', 'We’ve <b>run out of</b> milk.'],
    ['get on with', '<span lang="cs">vycházet s</span>', 'I <b>get on with</b> my boss.'],
    ['break up', '<span lang="cs">rozejít se</span>', 'They <b>broke up</b> in May.'],
  ])}
<h2>One verb, more meanings</h2>${czs('Jedno sloveso, více významů')}
<ul><li><b>take off:</b> Take off your shoes. The plane took off.${czs('zout si, svléknout si / vzlétnout')}</li>
<li><b>work out:</b> I work out twice a week. We can’t work out the answer.${czs('cvičit / vyřešit, přijít na to')}</li>
<li><b>make up:</b> He made up an excuse. They argued, but they made up.${czs('vymyslet si / usmířit se')}</li></ul>
<h2>Friendly or formal?</h2>${czs('Neformálně, nebo formálně?')}
<p>Phrasal verbs are normal in speaking and in e-mails to friends. In formal writing one longer word is often better: find out → <b>discover</b>, put off → <b>postpone</b>, look into → <b>investigate</b>, set up → <b>establish</b>.</p>${czs('V řeči a v e-mailech kamarádům jsou frázová slovesa běžná. Ve formálním textu bývá lepší jedno delší slovo: put off → postpone, look into → investigate.')}`,
  steps: [
    ['1. Uč se celek s příkladem', ['Ne „look = dívat se“, ale look after a child, look for a job.', 'Tři až pět nových za týden stačí. Důležité je použít je ve vlastní větě.']],
    ['2. Zjisti, jestli jde rozdělit', ['Slovník ti to ukáže: turn sth off (jde rozdělit), look after sb (nejde).']],
    ['3. It a them patří doprostřed', ['Pick it up. Put them on. Ale u nedělitelných: look after it.']],
    ['4. Sloveso časuj jako obvykle', ['I get up, she gets up, I got up, I have got up. Malé slovo se nemění.']],
  ],
  faq: [
    ['How many phrasal verbs do I need?', 'There are thousands, but you don’t need them all. Start with the ones on this page and add those you meet in films, songs and lessons.', 'Kolik frázových sloves potřebuji?', 'Existují jich tisíce, ale všechny nepotřebuješ. Začni těmi na této stránce a přidávej ty, které potkáš ve filmech, písničkách a v lekcích.'],
    ['How do I know if I can separate it?', 'Look it up. A dictionary writes turn sth off or look after sb: the place of sth or sb shows where the object goes. Verbs with three words, such as look forward to, usually stay together.', 'Jak poznám, jestli jde sloveso rozdělit?', 'Podívej se do slovníku. Píše turn sth off, nebo look after sb: místo sth či sb ukazuje, kam patří předmět. Slovesa ze tří slov, třeba look forward to, většinou zůstávají pohromadě.'],
    ['Is “look for” a phrasal verb?', 'Some books call it a prepositional verb, because for is a preposition. For you only one thing matters: it cannot be separated. Look for it, not “look it for”.', 'Je „look for“ frázové sloveso?', 'Některé učebnice mu říkají předložkové sloveso, protože for je předložka. Pro tebe je důležité jen to, že nejde rozdělit: look for it, ne „look it for“.'],
    ['What form comes after a phrasal verb?', 'If another verb follows, it usually ends in -ing: He gave up smoking. She carried on working.', 'Jaký tvar je po frázovém slovese?', 'Když následuje další sloveso, má většinou tvar -ing: He gave up smoking. She carried on working.'],
  ],
  mistakes: ['Turn off it → Turn it off', 'I look forward to see you → I look forward to seeing you', 'I’m searching my keys → I’m looking for my keys', 'She looks after of the baby → She looks after the baby', 'I stand up at six every day → I get up at six every day', 'We run out milk → We have run out of milk'],
  links: ['Make or do', 'Collocations', 'Idioms', 'Verbs with -ing or to'],
  worksheet: { gapHead: 'Write one small word: up, off, for, after, out, on.', rule: 'Learn the verb and the small word together. it, them, me… go in the middle: Turn it off. Some verbs never separate: look after them.',
    gaps: [['I can’t find my phone. Can you help me look ___ it?', 'A2'], ['It’s cold. Put ___ your jacket.', 'A2'], ['Please turn ___ the TV. I’m trying to sleep.', 'A2'], ['My aunt looks ___ our dog when we are away.', 'B1'], ['Don’t give ___! You are almost there.', 'B1'], ['We have run ___ of coffee.', 'B1'], ['Our train leaves at five, so we must get ___ early.', 'A2']],
    choices: [['The radio is too loud. ___, please.', ['Turn it down', 'Turn down it', 'Down turn it'], 'B1'], ['The meeting was put ___ until Friday.', ['off', 'after', 'for'], 'B1'], ['My car broke ___ on the motorway.', ['down', 'off', 'away'], 'B1'], ['I look forward to ___ you.', ['seeing', 'see', 'saw'], 'B1'], ['Do you get ___ with your sister?', ['on', 'off', 'up'], 'B1']] },
};
