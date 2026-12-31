module.exports = {
  name: 'Phrasal verbs: on, off', cz: 'Frázová slovesa s on a off', grammar: true, section: 'Grammar',
  match: /^Phrasal verbs: on, off$/i, /* the road exercises of tools/roads carry the article's name */
  ids: ['pvof-switch-circle', 'pvof-event-quiz', 'pvof-off-gap', 'pvof-two-circle', 'pvof-fix-write'],
  seo: { title: 'Phrasal verbs with on and off: meaning, Czech, exercises', h1: 'Phrasal verbs: on, off', desc: 'Turn on, put off, call off, carry on, get on with. Phrasal verbs with on and off in charts with Czech, example sentences, exercises and a free worksheet.' },
  intro: 'On often means that something works or continues: turn on, carry on. Off often means the opposite, or away: turn off, call off, set off. The same pair is used for clothes: put on, take off.',
  czIntro: 'On často znamená, že něco běží nebo pokračuje: turn on, carry on. Off často znamená opak nebo pryč: turn off, call off, set off. Stejná dvojice slouží i pro oblečení: put on, take off.',
  chart: ({ czs, tbl, pic, photoGrid }) => `<h2>On and off: machines and clothes</h2>${czs('Přístroje a oblečení')}
${pic('on-off')}
${tbl(['on', 'off'], [
    ['<b>turn on, switch on</b> <span lang="cs">(zapnout, rozsvítit)</span>', '<b>turn off, switch off</b> <span lang="cs">(vypnout, zhasnout)</span>'],
    ['<b>put on</b> a coat <span lang="cs">(obléknout si)</span>', '<b>take off</b> a coat <span lang="cs">(svléknout si)</span>'],
    ['<b>try on</b> <span lang="cs">(vyzkoušet si)</span>', ''],
    ['The TV <b>is on</b>. <span lang="cs">(běží)</span>', 'The TV <b>is off</b>. <span lang="cs">(neběží)</span>'],
  ])}
<p>You don’t open or close a light in English. You turn it on and off.</p>${czs('Světlo se v angličtině neotevírá ani nezavírá. Říká se turn on, turn off.')}
${photoGrid([
  ['winterclothes', 'A person in a coat and a red scarf', 'She has <b>put on</b> a coat and a scarf.', 'Vzala si kabát a šálu.'],
  ['airport', 'A plane at an airport in the evening', 'The plane <b>takes off</b> at nine.', 'Letadlo vzlétá v devět.'],
])}
<h2>Events: go on, put off, call off</h2>${czs('Události: děje se, odloženo, zrušeno')}
${pic('put-off-call-off')}
${tbl(['Verb', 'Czech', 'Example'], [
    ['<b>go on</b>', '<span lang="cs">dít se</span>', 'What’s <b>going on</b> outside?'],
    ['<b>put off</b>', '<span lang="cs">odložit</span>', 'They <b>put</b> the wedding <b>off</b> until May.'],
    ['<b>call off</b>', '<span lang="cs">zrušit</span>', 'They <b>called</b> the wedding <b>off</b>.'],
  ])}
<p>Put off = it will be later. Call off = it will not be at all. After put off use -ing: Don’t <b>put off calling</b> the dentist.</p>${czs('Put off = bude to později. Call off = nebude to vůbec. Po put off je -ing: Don’t put off calling the dentist.')}
<h2>On = continue</h2>${czs('On = pokračovat')}
${tbl(['Verb', 'Czech', 'Example'], [
    ['<b>go on, carry on</b>', '<span lang="cs">pokračovat</span>', '<b>Carry on</b>, I’m listening.'],
    ['<b>keep on</b>', '<span lang="cs">pořád něco dělat</span>', 'He <b>keeps on asking</b>.'],
    ['<b>get on</b>', '<span lang="cs">jak se daří</span>', 'How are you <b>getting on</b> at school?'],
    ['<b>get on with</b>', '<span lang="cs">vycházet s někým</span>', 'I <b>get on with</b> my neighbours.'],
  ])}
<p>Another verb after them ends in -ing: carry on <b>working</b>, keep on <b>asking</b>. You can leave out on after keep: He keeps asking.</p>${czs('Další sloveso má -ing: carry on working, keep on asking. U keep můžeš on vynechat: He keeps asking.')}
<h2>Off = away, or it starts to ring</h2>${czs('Off = pryč, nebo začne zvonit')}
${tbl(['Verb', 'Czech', 'Example'], [
    ['<b>set off</b>', '<span lang="cs">vyrazit na cestu</span>', 'We <b>set off</b> at six.'],
    ['<b>take off</b>', '<span lang="cs">vzlétnout</span>', 'The plane <b>took off</b> late.'],
    ['<b>go off</b>', '<span lang="cs">zazvonit (budík, alarm)</span>', 'My alarm <b>goes off</b> at 6:30.'],
    ['<b>see somebody off</b>', '<span lang="cs">vyprovodit</span>', 'We <b>saw</b> Jana <b>off</b> at the airport.'],
  ])}
<h2>People and off</h2>${czs('Lidé a off')}
${tbl(['Verb', 'Czech', 'Example'], [
    ['<b>tell somebody off</b>', '<span lang="cs">vynadat</span>', 'Mum <b>told</b> me <b>off</b>.'],
    ['<b>show off</b>', '<span lang="cs">předvádět se</span>', 'He’s only <b>showing off</b>.'],
    ['<b>put somebody off</b>', '<span lang="cs">odradit</span>', 'The price <b>put</b> us <b>off</b>.'],
    ['<b>rip somebody off</b>', '<span lang="cs">natáhnout, okrást na ceně</span>', 'That shop <b>ripped</b> us <b>off</b>.'],
    ['<b>doze off, nod off</b>', '<span lang="cs">usnout, zdřímnout si</span>', 'I <b>dozed off</b> on the sofa.'],
    ['<b>put on weight</b>', '<span lang="cs">přibrat</span>', 'He has <b>put on weight</b>.'],
  ])}
<p><b>It, them, me</b> go in the middle: Turn <b>it</b> off. Take <b>them</b> off. They told <b>me</b> off.</p>${czs('It, them, me patří doprostřed: Turn it off. Take them off. They told me off.')}`,
  steps: [
    ['1. Běží to, nebo neběží?', ['On = běží, svítí, mám na sobě. Off = neběží, nesvítí, nemám na sobě.']],
    ['2. On může znamenat pokračovat', ['Carry on, go on, keep on. Další sloveso má -ing.']],
    ['3. Put off, nebo call off?', ['Put off = později. Call off = vůbec.']],
    ['4. It a them doprostřed', ['Turn it off. Put them on.']],
  ],
  faq: [
    ['What is the difference between turn off and switch off?', 'For lights and machines they mean the same.', 'Jaký je rozdíl mezi turn off a switch off?', 'U světel a přístrojů znamenají totéž.'],
    ['What does get on mean?', 'Three things: get on a bus (go onto it), get on with somebody (be friendly) and How are you getting on? (How is it going?).', 'Co znamená get on?', 'Tři věci: get on a bus (nastoupit), get on with somebody (vycházet s někým) a How are you getting on? (Jak se ti daří?).'],
    ['Why does an alarm go off when it starts?', 'It sounds strange in Czech, but in English an alarm goes off = it starts to ring. To stop it, you turn it off.', 'Proč budík „goes off“, když začne zvonit?', 'Zní to divně, ale an alarm goes off = začne zvonit. Když ho chceš zastavit, you turn it off.'],
  ],
  mistakes: ['Turn off it → Turn it off', 'Close the light → Turn off the light', 'Carry on to read → Carry on reading', 'I get on well my sister → I get on well with my sister', 'put off to go → put off going', 'My alarm rang off → My alarm went off'],
  links: ['Phrasal verbs', 'Phrasal verbs: in, out', 'Phrasal verbs: up, down', 'Phrasal verbs: away, back'],
  glyph: (Y) => `<rect x="7" y="12" width="22" height="12" rx="6"/><circle cx="23" cy="18" r="3.500" fill="${Y}" stroke="none"/>`,
  worksheet: { gapHead: 'Write on or off.', rule: 'turn on, turn off. put on clothes, take off clothes. put off = do it later, call off = it won’t happen. carry on + -ing. it goes in the middle: Turn it off.',
    gaps: [['It’s dark. Turn the light ___.', 'A2'], ['Take your coat ___. It’s warm here.', 'A2'], ['Our plane took ___ on time.', 'A2'], ['My alarm goes ___ at six.', 'B1'], ['How do you get ___ with your brother?', 'B1'], ['They called ___ the match.', 'B1']],
    choices: [['The TV is loud. Can you ___?', ['turn it off', 'turn off it', 'close it off'], 'A2'], ['Let’s ___ the meeting until Friday.', ['put off', 'call off', 'take off'], 'B1'], ['Carry on ___.', ['reading', 'to read', 'read'], 'B1'], ['Can I ___ on these shoes?', ['try', 'go', 'get'], 'A2'], ['What’s ___ on here?', ['going', 'putting', 'trying'], 'B1']] },
};
