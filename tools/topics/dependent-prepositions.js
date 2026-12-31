module.exports = {
  name: 'Dependent prepositions', cz: 'Předložky, které patří ke slovu', grammar: true, section: 'Grammar',
  ids: ['dp-adj-circle', 'dp-verb-gap', 'dp-noun-quiz', 'dp-fix-write'],
  also: ['dep-prep-gap', 'prep-dependent-gap', 'b1-adj-prep-quiz', 'mistake-07-choose', 'mistake-07-fix', 'b2-prepositions-adjectives'],
  intro: 'Many words have their own preposition: good at, wait for, reason for. There is no rule for it, so learn the two words together, as one.',
  czIntro: 'Hodně slov má svou vlastní předložku: good at, wait for, reason for. Pravidlo na to není, proto se uč obě slova najednou jako jedno. Česká předložka ti většinou nepomůže.',
  chart: ({ czs, tbl, plainTbl }) => `<h2>Adjectives: good at, afraid of</h2>${czs('Přídavná jména: good at, afraid of')}
${tbl(['', 'Words', 'Example'], [
    ['at', 'good, bad, brilliant, terrible', 'I’m terrible <b>at</b> singing.'],
    ['of', 'afraid, proud, tired, full, jealous', 'She’s proud <b>of</b> her son.'],
    ['about', 'worried, excited, nervous, happy, sorry', 'Don’t be nervous <b>about</b> it.'],
    ['to', 'married, similar, nice, polite, rude', 'He was very nice <b>to</b> us.'],
    ['for', 'famous, responsible, good, bad, ready', 'Sugar is bad <b>for</b> your teeth.'],
    ['in', 'interested, involved', 'I’m interested <b>in</b> plants.'],
    ['with', 'pleased, disappointed, bored', 'We’re pleased <b>with</b> the result.'],
    ['from', 'different', 'It’s different <b>from</b> the photo.'],
  ])}
<h2>Verbs: wait for, listen to</h2>${czs('Slovesa: wait for, listen to')}
${tbl(['', 'Words', 'Example'], [
    ['for', 'wait, look, ask, pay, apply, apologise', 'He paid <b>for</b> the coffee.'],
    ['to', 'listen, talk, belong, happen', 'What happened <b>to</b> your hand?'],
    ['on', 'depend, rely, spend, concentrate', 'You can rely <b>on</b> me.'],
    ['at', 'look, laugh, shout', 'Look <b>at</b> this!'],
    ['about', 'think, talk, worry, complain', 'They complained <b>about</b> the noise.'],
    ['in', 'believe, succeed', 'I believe <b>in</b> you.'],
    ['with', 'agree, deal', 'I agree <b>with</b> Eva.'],
    ['from', 'suffer, recover, protect', 'This hat protects you <b>from</b> the sun.'],
  ])}
<p>Change the small word and you change the meaning: look <b>at</b> <span lang="cs">(dívat se na)</span>, look <b>for</b> <span lang="cs">(hledat)</span>, look <b>after</b> <span lang="cs">(starat se o)</span>.</p>
<h2>Nouns: a reason for, a photo of</h2>${czs('Podstatná jména: a reason for, a photo of')}
${tbl(['', 'Words', 'Example'], [
    ['for', 'reason, need, demand', 'There’s no need <b>for</b> that.'],
    ['of', 'photo, map, cause, advantage', 'Have you got a map <b>of</b> the city?'],
    ['to', 'answer, solution, invitation, damage, key', 'Where’s the key <b>to</b> the garage?'],
    ['in', 'increase, rise, fall', 'There was a fall <b>in</b> prices.'],
    ['between', 'difference', 'What’s the difference <b>between</b> them?'],
  ])}
<h2>After a preposition: -ing</h2>${czs('Po předložce: -ing')}
<p>When a verb comes next, it has -ing: I’m good at <b>cooking</b>. Thank you for <b>helping</b> me. He’s afraid of <b>flying</b>.</p>${czs('Když následuje sloveso, má -ing: I’m good at cooking. Thank you for helping me. He’s afraid of flying.')}
<h2>No preposition here</h2>${czs('Tady žádná předložka není')}
<p><b>Answer</b> the question, <b>discuss</b> the plan, <b>call</b> me, <b>ask</b> him, <b>enter</b> the room. Czech often has one, English does not.</p>${czs('Answer the question (odpovědět na), discuss the plan (diskutovat o), call me, ask him (zeptat se ho), enter the room (vstoupit do). Čeština předložku často má, angličtina ne.')}`,
  steps: [
    ['1. Uč se dvojice, ne slova', ['Do slovníčku si nepiš depend, ale depend on. A rovnou celou větu: It depends on the weather.']],
    ['2. Pozor na české „na“', ['Čekat na = wait for. Záviset na = depend on. Dívat se na = look at. Pyšný na = proud of. Odpověď na = answer to. Pětkrát „na“ a pokaždé jinak.']],
    ['3. Předložka zůstává i v otázce', ['What are you waiting for? Who are you talking to? Předložka stojí na konci.']],
    ['4. Po předložce sloveso s -ing', ['I’m tired of waiting. Sorry for being late.']],
  ],
  faq: [
    ['Is it different from or different to?', 'Both are used in British English. Different from is always safe.', 'Different from, nebo different to?', 'V britské angličtině se používá obojí. Different from je vždycky v pořádku.'],
    ['What is the difference between think of and think about?', 'Think about something means to spend time on it. Think of something means to get an idea: I can’t think of a good name.', 'Jaký je rozdíl mezi think of a think about?', 'Think about = přemýšlet o něčem. Think of = něco tě napadne: I can’t think of a good name (nenapadá mě dobré jméno).'],
    ['Married with children, is that wrong?', 'No, but it means something else: she is married and has children. Your husband or wife is always married to you.', 'Je married with children špatně?', 'Ne, ale znamená to něco jiného: je vdaná a má děti. Manžel nebo manželka je vždy married to.'],
  ],
  mistakes: ['It depends of you → It depends on you', 'I’m waiting on the bus → I’m waiting for the bus', 'She’s married with Tom → She’s married to Tom', 'Listen me! → Listen to me!', 'I’m good in maths → I’m good at maths', 'the reason of the delay → the reason for the delay', 'Explain me this → Explain this to me'],
  links: ['Prepositions', 'Verbs with -ing or to', 'Phrasal verbs', 'Bored or boring'],
  glyph: (Y) => `<path d="M7 13h9v10H7z"/><path d="M20 13h9v10h-9z" stroke="${Y}"/><path d="M16 18h4"/>`,
  worksheet: { gapHead: 'Write the missing preposition.', rule: 'Learn the two words together: good at, afraid of, married to, interested in, wait for, listen to, depend on, reason for, answer to. After a preposition the verb has -ing.',
    gaps: [['I’m not very good ___ drawing.', 'A2'], ['She’s waiting ___ a taxi.', 'A2'], ['He’s married ___ an Italian.', 'A2'], ['It depends ___ you.', 'B1'], ['Thank you ___ helping me.', 'A2'], ['Do you know the reason ___ this?', 'B1'], ['Listen ___ your teacher.', 'A2']],
    choices: [['I’m looking ___ my glasses. Have you seen them?', ['for', 'at', 'after'], 'B1'], ['He’s afraid ___ the dark.', ['of', 'from', 'for'], 'A2'], ['Let’s ___ the plan.', ['discuss', 'discuss about', 'discuss on'], 'B1'], ['What’s the answer ___ this question?', ['to', 'on', 'of'], 'B1'], ['I’m tired of ___.', ['waiting', 'wait', 'to wait'], 'B1']] },
};
