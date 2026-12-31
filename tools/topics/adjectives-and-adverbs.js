module.exports = {
  name: 'Adjectives and adverbs', cz: 'Přídavná jména a příslovce', grammar: true, section: 'Grammar',
  ids: ['av-choose-circle', 'av-form-gap', 'av-hardly-quiz', 'av-fix-write'],
  also: ['adverb-quiz', 'adverb-twins-quiz'],
  intro: 'An adjective describes a person or a thing: a careful driver. An adverb describes how somebody does something: she drives carefully. After be, look and feel use the adjective.',
  czIntro: 'Přídavné jméno popisuje osobu nebo věc: a careful driver (opatrný řidič). Příslovce říká, jak někdo něco dělá: she drives carefully (řídí opatrně). Po be, look a feel patří přídavné jméno.',
  chart: ({ czs, tbl, plainTbl }) => `<h2>Chart: quick or quickly?</h2>${czs('Tabulka: quick, nebo quickly?')}
${tbl(['', 'Adjective', 'Adverb'], [
    ['Question', 'What is it like?<br><span lang="cs">Jaký?</span>', 'How? <span lang="cs">Jak?</span>'],
    ['Describes', 'a noun: a <b>quick</b> answer', 'a verb: he answered <b>quickly</b>'],
    ['Place', 'before the noun, or after be', 'after the verb and its object'],
    ['Example', 'She’s a <b>good</b> cook.', 'She cooks <b>well</b>.'],
  ])}
<h2>How to make an adverb</h2>${czs('Jak vytvořit příslovce')}
${plainTbl(['Adjective', 'What to do', 'Adverb'], [
    ['slow, nervous', '+ ly', 'slow<b>ly</b>, nervous<b>ly</b>'],
    ['happy, easy', 'y → ily', 'happ<b>ily</b>, eas<b>ily</b>'],
    ['terrible, simple', 'le → ly', 'terrib<b>ly</b>, simp<b>ly</b>'],
    ['good', 'a new word', '<b>well</b>'],
    ['fast, hard, late, early', 'no change', '<b>fast</b>, <b>hard</b>, <b>late</b>, <b>early</b>'],
  ])}
<p>Some adjectives already end in -ly: <b>friendly</b>, <b>lovely</b>, <b>lonely</b>. They are not adverbs. Say <b>in a friendly way</b>.</p>${czs('Některá přídavná jména na -ly už končí: friendly, lovely, lonely. Příslovce to nejsou. „Přátelsky“ je in a friendly way.')}
<h2>It smells good, you look nice</h2>${czs('It smells good, you look nice')}
<p>After <b>be, look, feel, sound, smell, taste, seem</b> and <b>get</b> use an adjective, because you say what the thing is like: The soup smells <b>good</b>. You look <b>nice</b>. I feel <b>terrible</b>.</p>${czs('Po be, look, feel, sound, smell, taste, seem a get použij přídavné jméno, protože říkáš, jaká ta věc je. Čeština má „voní dobře“, „vypadáš hezky“, angličtina smells good, you look nice.')}
<h2>Hard or hardly? Late or lately?</h2>${czs('Hard, nebo hardly? Late, nebo lately?')}
${plainTbl(['Word', 'Meaning', 'Example'], [
    ['hard', 'with a lot of effort<br><span lang="cs">tvrdě, pilně</span>', 'He studied <b>hard</b>.'],
    ['hardly', 'almost not<br><span lang="cs">sotva, skoro ne</span>', 'He <b>hardly</b> studied.'],
    ['hardly ever', 'almost never<br><span lang="cs">skoro nikdy</span>', 'We <b>hardly ever</b> argue.'],
    ['hardly any', 'almost no<br><span lang="cs">skoro žádný</span>', 'There’s <b>hardly any</b> bread.'],
    ['late', 'not on time<br><span lang="cs">pozdě</span>', 'She came <b>late</b>.'],
    ['lately', 'recently<br><span lang="cs">v poslední době</span>', 'Have you been to the cinema <b>lately</b>?'],
  ])}
<h2>Adverbs before adjectives</h2>${czs('Příslovce před přídavným jménem')}
<p>An adverb can also make an adjective stronger or more exact: <b>extremely</b> cold, <b>seriously</b> ill, <b>surprisingly</b> cheap.</p>${czs('Příslovce může stát i před přídavným jménem: extremely cold (extrémně zima), seriously ill (vážně nemocný), surprisingly cheap (překvapivě levný).')}`,
  steps: [
    ['1. Jaký, nebo jak?', ['Jaký řidič? A careful driver. Jak řídí? He drives carefully.', 'Česká otázka „jak?“ většinou znamená -ly.']],
    ['2. Výjimka: smysly a be', ['Voní dobře = smells good. Vypadá unaveně = looks tired. Cítím se hrozně = I feel terrible. Česky „jak“, anglicky přídavné jméno.']],
    ['3. Tahle slova -ly nemají', ['Good, well. Fast, fast. Hard, hard. Late, late. Early, early.']],
    ['4. Kam ho dát', ['Příslovce způsobu patří za předmět: She speaks English well, ne „speaks well English“.', 'Hardly naopak stojí před slovesem: I hardly know him.']],
  ],
  faq: [
    ['I’m good or I’m well?', 'Both are fine as an answer to How are you? Well here is an adjective and means healthy.', 'I’m good, nebo I’m well?', 'Jako odpověď na How are you? jde obojí. Well je tu přídavné jméno a znamená „zdravý“.'],
    ['Why look carefully, but look tired?', 'Look has two meanings. Look at something is an action: look carefully at the map. Look tired says what somebody seems like.', 'Proč look carefully, ale look tired?', 'Look má dva významy. „Dívat se“ je činnost: look carefully at the map. „Vypadat“ říká, jaký kdo je: look tired.'],
    ['Is hardly negative?', 'Yes, in meaning, so do not add not: I can hardly hear you, not “I can’t hardly”.', 'Je hardly zápor?', 'Významem ano, další zápor proto nepřidávej: I can hardly hear you, ne „I can’t hardly“.'],
    ['How do I say friendly as an adverb?', 'Use in a friendly way: She smiled in a friendly way.', 'Jak řeknu „přátelsky“?', 'In a friendly way: She smiled in a friendly way.'],
  ],
  mistakes: ['He drives careful → He drives carefully', 'She sings beautiful → She sings beautifully', 'You speak good English and write good too → You speak good English and write well too', 'It smells well → It smells good', 'I worked hardly → I worked hard', 'She runs fastly → She runs fast', 'I feel sadly → I feel sad'],
  links: ['Comparatives and superlatives', 'Word formation', 'Bored or boring', 'Word order'],
  glyph: (Y) => `<path d="M7 26a11 11 0 0 1 22 0"/><path d="M18 26l6-8" stroke="${Y}"/><circle cx="18" cy="26" r="2" fill="${Y}" stroke="none"/>`,
  worksheet: { gapHead: 'Write the word in brackets as an adjective or an adverb.', rule: 'What is it like? Adjective: a slow bus. How? Adverb: it goes slowly. After be, look, feel, smell and taste use the adjective. Good, well. Fast, hard and late do not change.',
    gaps: [['She closed the door ___. (quiet)', 'A2'], ['The exam was very ___. (easy)', 'A2'], ['He plays the guitar really ___. (good)', 'A2'], ['You look ___ in that dress. (beautiful)', 'A2'], ['They won ___. (easy)', 'A2'], ['Sorry, I got up ___. (late)', 'A2'], ['He was ___ ill last winter. (serious)', 'B1']],
    choices: [['This coffee tastes ___.', ['wonderful', 'wonderfully', 'well'], 'A2'], ['I’ve worked ___ all week.', ['hard', 'hardly', 'hardy'], 'B1'], ['There’s ___ any milk left.', ['hardly', 'hard', 'nearly'], 'B1'], ['Have you seen Eva ___?', ['lately', 'late', 'latest'], 'B1'], ['He’s a ___ driver.', ['careful', 'carefully', 'care'], 'A2']] },
};
