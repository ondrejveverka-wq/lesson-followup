module.exports = {
  name: 'Word formation', cz: 'Tvoření slov', grammar: true, section: 'Words and phrases', match: /word formation/i,
  ids: ['word-formation-b2-gap', 'word-formation-c1-gap', 'prefix-gap-c1', 'compound-adj-b2-gap', 'adverb-quiz', 'ed-ing-quiz', 'mistake-13-choose', 'mistake-13-fix'],
  intro: 'One English word can give you a whole family: help, helpful, helpless, unhelpful, helpfully. An ending (suffix) usually changes the kind of word, for example a verb into a noun. A beginning (prefix) usually changes the meaning, for example into the opposite.',
  czIntro: 'Z jednoho anglického slova můžeš získat celou rodinu: help, helpful, helpless, unhelpful, helpfully. Přípona (konec slova) většinou mění slovní druh, například sloveso na podstatné jméno. Předpona (začátek slova) většinou mění význam, například na opak.',
  chart: ({ czs, tbl }) => `<h2>Chart: endings that make a noun</h2>${czs('Tabulka: přípony podstatných jmen')}
${tbl(['Ending', 'From', 'Examples'], [
    ['<span style="white-space:nowrap">-tion</span>, <span style="white-space:nowrap">-sion</span>', 'verb', 'inform → informa<b>tion</b>, decide → deci<b>sion</b>'],
    ['-ment', 'verb', 'pay → pay<b>ment</b>, develop → develop<b>ment</b>'],
    ['<span style="white-space:nowrap">-ance</span>, <span style="white-space:nowrap">-ence</span>', 'verb, adjective', 'appear → appear<b>ance</b>, different → differ<b>ence</b>'],
    ['<span style="white-space:nowrap">-er</span>, <span style="white-space:nowrap">-or</span>', 'verb', 'teach → teach<b>er</b>, invent → invent<b>or</b>'],
    ['-ness', 'adjective', 'happy → happi<b>ness</b>, dark → dark<b>ness</b>'],
    ['-ity', 'adjective', 'able → abil<b>ity</b>, active → activ<b>ity</b>'],
    ['<span style="white-space:nowrap">-ship</span>, <span style="white-space:nowrap">-hood</span>', 'noun', 'friend → friend<b>ship</b>, child → child<b>hood</b>'],
  ])}
<p>Some nouns have their own form, so learn them in pairs: choose → <b>choice</b>, succeed → <b>success</b>, die → <b>death</b>, long → <b>length</b>, strong → <b>strength</b>, high → <b>height</b>.</p>${czs('Některá podstatná jména mají vlastní tvar, proto se je uč ve dvojicích: choose → choice, succeed → success, die → death, long → length, strong → strength, high → height.')}
<h2>Endings that make an adjective</h2>${czs('Přípony přídavných jmen')}
${tbl(['Ending', 'Meaning', 'Examples'], [
    ['-ful', 'with<br><span lang="cs">s něčím</span>', 'use<b>ful</b>, care<b>ful</b>, pain<b>ful</b>'],
    ['-less', 'without<br><span lang="cs">bez něčeho</span>', 'use<b>less</b>, care<b>less</b>, home<b>less</b>'],
    ['<span style="white-space:nowrap">-able</span>, <span style="white-space:nowrap">-ible</span>', 'you can do it<br><span lang="cs">dá se</span>', 'drink<b>able</b>, reli<b>able</b>, flex<b>ible</b>'],
    ['<span style="white-space:nowrap">-ous</span>, <span style="white-space:nowrap">-al</span>, <span style="white-space:nowrap">-ive</span>, <span style="white-space:nowrap">-y</span>', '', 'danger<b>ous</b>, music<b>al</b>, act<b>ive</b>, sunn<b>y</b>'],
    ['-ed', 'how a person feels', 'I am bor<b>ed</b>.'],
    ['-ing', 'what makes you feel so', 'The film is bor<b>ing</b>.'],
  ])}
<p><b>-ful</b> has only one l. The opposite of an adjective with -ful is often the one with -less (careful, careless), but not always: the opposite of beautiful is ugly.</p>${czs('-ful má jen jedno l. Opak přídavného jména s -ful má často -less (careful, careless), ale ne vždy: opak beautiful je ugly.')}
<h2>Adverbs: -ly</h2>${czs('Příslovce: -ly')}
<p>Most adverbs are an adjective + <b>-ly</b>: slow → slow<b>ly</b>, easy → easi<b>ly</b>, terrible → terrib<b>ly</b>. A few are different: good → <b>well</b>; fast, hard, late and early do not change: She works <b>hard</b>.</p>${czs('Většina příslovcí je přídavné jméno + -ly. Výjimky: good → well; fast, hard, late a early se nemění: She works hard.')}
<p><b>Hardly</b> and <b>lately</b> exist, but they mean something else: I can <b>hardly</b> see it (almost not). Have you seen him <b>lately</b> (recently)?</p>${czs('Hardly a lately existují, ale znamenají něco jiného: hardly = sotva, lately = v poslední době.')}
<p>After be, look, feel, sound, smell and taste use an adjective, not an adverb: The soup smells <b>good</b>. You look <b>tired</b>.</p>${czs('Po be, look, feel, sound, smell a taste použij přídavné jméno, ne příslovce. Čeština to má jinak: „voní dobře“ = smells good.')}
<h2>Endings and prefixes that make a verb</h2>${czs('Jak vytvořit sloveso')}
<p>wide → wid<b>en</b>, simple → simpl<b>ify</b>, modern → modern<b>ise</b> (also modernize), large → <b>en</b>large.</p>${czs('Slovesa tvoří koncovky -en, -ify, -ise (v Americe -ize, v Británii obojí) a předpona en-.')}
<h2>Prefixes: how to say the opposite</h2>${czs('Předpony: jak říct opak')}
${tbl(['Prefix', 'When', 'Examples'], [
    ['un-', 'the most common', '<b>un</b>happy, <b>un</b>usual, <b>un</b>lock'],
    ['in-', '', '<b>in</b>visible, <b>in</b>correct'],
    ['im-', 'before p, m', '<b>im</b>possible, <b>im</b>mature'],
    ['il-', 'before l', '<b>il</b>legal, <b>il</b>logical'],
    ['ir-', 'before r', '<b>ir</b>regular, <b>ir</b>responsible'],
    ['dis-', 'adjectives and verbs', '<b>dis</b>honest, <b>dis</b>agree'],
  ])}
<p>Im-, il- and ir- are a help, not a law: we say <b>un</b>popular, <b>un</b>lucky and <b>un</b>reliable. When you are not sure, check a dictionary.</p>${czs('Im-, il- a ir- jsou pomůcka, ne zákon: říkáme unpopular, unlucky, unreliable. Když si nejsi jistý, podívej se do slovníku.')}
<p><b>Other useful prefixes:</b> <b>re</b>write (again), <b>mis</b>understand (wrongly), <b>over</b>cook (too much), <b>under</b>pay (too little), <b>pre</b>pay (before).</p>${czs('Další užitečné předpony: re- (znovu), mis- (špatně), over- (příliš), under- (příliš málo), pre- (předem).')}`,
  steps: [
    ['1. Jaké slovo ve větě chybí?', ['Po a, the, my nebo přídavném jméně čekej podstatné jméno: a quick decision.', 'Před podstatným jménem a po be čekej přídavné jméno: a dangerous road, the road is dangerous.', 'Když slovo říká, jak se něco děje, je to příslovce: She drives carefully.']],
    ['2. Má slovo kladný, nebo záporný význam?', ['Přečti si celou větu. „He had no experience, so he was ___ for the job“ (suitable) potřebuje opak: unsuitable.']],
    ['3. Zkontroluj pravopis', ['Souhláska + y se mění na i: happy → happiness, easy → easily.', 'Němé e před samohláskou obvykle mizí: use → usable, create → creative. Před souhláskou zůstává: use → useful, care → careless.']],
    ['4. Uč se celou rodinu', ['K novému slovu si připiš i příbuzná: decide, decision, decisive, undecided. Přidáváš čtyři slova místo jednoho.']],
  ],
  faq: [
    ['Is there a rule for -tion, -ment or -ness?', 'Not a full one. -ness goes with adjectives (kindness), -tion and -ment with verbs (action, agreement), but which verb takes which ending you have to learn. It helps to learn the noun together with the verb.', 'Existuje pravidlo pro -tion, -ment a -ness?', 'Úplné ne. -ness patří k přídavným jménům (kindness), -tion a -ment ke slovesům (action, agreement), ale které sloveso má kterou koncovku, je potřeba se naučit. Pomáhá učit se podstatné jméno spolu se slovesem.'],
    ['What is the difference between bored and boring?', 'Bored is how you feel: I am bored. Boring is the thing that makes you feel so: The meeting is boring. “I am boring” means that other people fall asleep when you talk.', 'Jaký je rozdíl mezi bored a boring?', 'Bored je, jak se cítíš: I am bored (nudím se). Boring je to, co tě nudí: The meeting is boring. „I am boring“ znamená „jsem nudný“.'],
    ['Do all words with -ly mean “how”?', 'No. Friendly, lovely, lonely and silly are adjectives: a friendly dog. For the adverb say “in a friendly way”.', 'Jsou všechna slova na -ly příslovce?', 'Ne. Friendly, lovely, lonely a silly jsou přídavná jména: a friendly dog. Místo příslovce řekni „in a friendly way“.'],
    ['What is the difference between hard and hardly?', 'She works hard = she works a lot. She hardly works = she does almost nothing. One ending, the opposite meaning.', 'Jaký je rozdíl mezi hard a hardly?', 'She works hard = pracuje tvrdě. She hardly works = skoro nepracuje. Jedna koncovka a opačný význam.'],
  ],
  mistakes: ['She sings very good → She sings very well', 'He works hardly → He works hard', 'usefull → useful', 'unpossible → impossible', 'I am interesting in history → I am interested in history', 'The flowers smell nicely → The flowers smell nice'],
  links: ['Comparatives and superlatives', 'Phrasal verbs', 'Collocations'],
  glyph: (Y) => `<rect x="8" y="13" width="9" height="10" rx="2.5"/><rect x="19" y="13" width="9" height="10" rx="2.5" stroke="${Y}" fill="none"/><path d="M12 27h12" stroke="${Y}"/>`,
  worksheet: { gapHead: 'Change the word in brackets so that it fits.', rule: 'Endings change the kind of word: decide → decision, help → helpful, quick → quickly. Beginnings change the meaning: possible → impossible, agree → disagree.',
    gaps: [['Thank you for the map. It was very ___. (use)', 'B1'], ['We had a long ___ about money. (discuss)', 'B1'], ['Please close the door ___. (quiet)', 'A2'], ['It’s ___ to park here. You will pay a fine. (legal)', 'B1'], ['Her ___ was the best part of my childhood. (kind)', 'B1'], ['He is so ___. He breaks something every day. (care)', 'B1'], ['I’m sorry, I ___ your message. (understand, wrongly)', 'B2'], ['She opened the box very ___. It was full of glass. (careful)', 'B1']],
    choices: [['My grandpa can ___ hear, so speak up.', ['hardly', 'hard', 'harder'], 'B1'], ['The trip was long and really ___.', ['tiring', 'tired', 'tiredly'], 'A2'], ['You don’t like it? I ___.', ['disagree', 'unagree', 'misagree'], 'B1'], ['Tom plays chess very ___.', ['well', 'good', 'goodly'], 'A2'], ['They want to ___ the road.', ['widen', 'wide', 'width'], 'B2'], ['I was ___ when they cancelled the match.', ['disappointed', 'disappointing', 'disappointment'], 'B1'], ['He did the job ___, without one mistake.', ['perfectly', 'perfect', 'perfection'], 'B1']] },
};
