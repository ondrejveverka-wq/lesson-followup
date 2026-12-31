module.exports = {
  name: 'Phrasal verbs: in, out', cz: 'Frázová slovesa s in a out', grammar: true, section: 'Grammar',
  match: /^Phrasal verbs: in, out$/i, /* the road exercises of tools/roads carry the article's name */
  ids: ['pvio-move-circle', 'pvio-meaning-quiz', 'pvio-out-gap', 'pvio-it-order', 'pvio-fix-write'],
  seo: { title: 'Phrasal verbs with in and out: meaning, Czech, exercises', h1: 'Phrasal verbs: in, out', desc: 'Check in, fill in, find out, run out of, work out. Phrasal verbs with in and out in charts with Czech, example sentences, exercises and a free worksheet.' },
  intro: 'In often means into a place: come in, check in. Out often means out of a place: get out, check out. But out also has other jobs: find out (get information), run out (have no more), put out (stop a fire).',
  czIntro: 'In často znamená dovnitř: come in, check in. Out často znamená ven: get out, check out. Out ale umí víc: find out (zjistit), run out (dojít, nemít už), put out (uhasit).',
  chart: ({ czs, tbl, pic, photoGrid }) => `<h2>In and out: going, moving, checking</h2>${czs('Dovnitř a ven')}
${pic('in-out')}
${tbl(['in', 'out'], [
    ['<b>come in</b> <span lang="cs">(jít dál)</span>', '<b>go out</b> <span lang="cs">(jít ven)</span>'],
    ['<b>get in</b> a car <span lang="cs">(nastoupit do auta)</span>', '<b>get out of</b> a car <span lang="cs">(vystoupit z auta)</span>'],
    ['<b>check in</b> <span lang="cs">(ubytovat se)</span>', '<b>check out</b> <span lang="cs">(odhlásit se z hotelu)</span>'],
    ['<b>move in</b> <span lang="cs">(nastěhovat se)</span>', '<b>move out</b> <span lang="cs">(vystěhovat se)</span>'],
  ])}
<p>When you say where, use <b>into</b> and <b>out of</b>: She moved <b>into</b> a new flat. He got <b>out of</b> the taxi.</p>${czs('Když řekneš i kam nebo odkud, je tam into a out of: She moved into a new flat. He got out of the taxi.')}
${photoGrid([
  ['hotel', 'A hotel lobby', 'We <b>checked in</b> at two.', 'Ubytovali jsme se ve dvě.'],
  ['friends', 'Three women drink coffee in a café', 'We often <b>eat out</b>.', 'Často jíme venku.'],
])}
<h2>More verbs with in</h2>${czs('Další slovesa s in')}
${tbl(['Verb', 'Czech', 'Example'], [
    ['<b>fill in (fill out)</b>', '<span lang="cs">vyplnit</span>', '<b>Fill in</b> this form, please.'],
    ['<b>join in</b>', '<span lang="cs">přidat se</span>', 'They were dancing, so I <b>joined in</b>.'],
    ['<b>plug in</b>', '<span lang="cs">zapojit do zásuvky</span>', '<b>Plug</b> your phone <b>in</b>.'],
    ['<b>drop in</b>', '<span lang="cs">zastavit se u někoho</span>', '<b>Drop in</b> when you’re in town.'],
    ['<b>take somebody in</b>', '<span lang="cs">napálit, oklamat</span>', 'His story <b>took</b> us all <b>in</b>.'],
  ])}
<h2>Out: information, answers, problems</h2>${czs('Out: informace, řešení, problémy')}
${tbl(['Verb', 'Czech', 'Example'], [
    ['<b>find out</b>', '<span lang="cs">zjistit</span>', 'I <b>found out</b> her name.'],
    ['<b>work out (figure out)</b>', '<span lang="cs">přijít na něco, spočítat</span>', 'I can’t <b>work out</b> how it opens.'],
    ['<b>sort out</b>', '<span lang="cs">vyřešit, dát do pořádku</span>', 'We must <b>sort out</b> this problem.'],
    ['<b>point out</b>', '<span lang="cs">upozornit na</span>', 'He <b>pointed out</b> my mistake.'],
    ['<b>turn out</b>', '<span lang="cs">ukázat se nakonec</span>', 'The test <b>turned out</b> to be easy.'],
  ])}
<h2>Out: no more light, fire, food</h2>${czs('Out: už nesvítí, nehoří, není')}
${tbl(['Verb', 'Czech', 'Example'], [
    ['<b>go out</b>', '<span lang="cs">zhasnout (samo)</span>', 'The candle <b>went out</b>.'],
    ['<b>put out</b>', '<span lang="cs">uhasit</span>', 'They <b>put out</b> the fire.'],
    ['<b>blow out</b>', '<span lang="cs">sfouknout</span>', '<b>Blow out</b> the candles!'],
    ['<b>run out of</b>', '<span lang="cs">dojít</span>', 'We’ve <b>run out of</b> bread.'],
  ])}
<p>We’ve run out <b>of</b> bread: of comes before the thing. Bread has run out: without of.</p>${czs('We’ve run out of bread: před věcí je of. Bread has run out: tady bez of.')}
<h2>More useful verbs with out</h2>${czs('Další užitečná slovesa s out')}
${tbl(['Verb', 'Czech', 'Example'], [
    ['<b>eat out</b>', '<span lang="cs">jíst v restauraci</span>', 'We <b>eat out</b> on Fridays.'],
    ['<b>work out</b>', '<span lang="cs">cvičit</span>', 'She <b>works out</b> every morning.'],
    ['<b>give out (hand out)</b>', '<span lang="cs">rozdat</span>', 'He <b>gave out</b> the books.'],
    ['<b>leave out</b>', '<span lang="cs">vynechat</span>', 'You’ve <b>left out</b> one word.'],
    ['<b>cross out</b>', '<span lang="cs">škrtnout</span>', '<b>Cross out</b> the wrong answer.'],
    ['<b>try out</b>', '<span lang="cs">vyzkoušet</span>', 'Let’s <b>try out</b> the new oven.'],
    ['<b>carry out</b>', '<span lang="cs">provést (test, plán)</span>', 'They <b>carried out</b> a test.'],
    ['<b>drop out of</b>', '<span lang="cs">nedokončit školu, závod</span>', 'He <b>dropped out of</b> school.'],
  ])}
<p><b>It, them, me</b> go in the middle: Fill <b>it</b> in. Sort <b>it</b> out. Don’t leave <b>me</b> out.</p>${czs('It, them, me patří doprostřed: Fill it in. Sort it out. Don’t leave me out.')}`,
  steps: [
    ['1. Zkus nejdřív doslova', ['In = dovnitř, out = ven: come in, get out, move in, move out.']],
    ['2. Nejde to? Hledej skupinu', ['Zjistit a vyřešit: find out, work out, sort out. Už není: run out, go out, put out.']],
    ['3. It a them doprostřed', ['Fill it in. Put it out. Try them out.']],
    ['4. Pozor na of', ['get out of the car, run out of milk, drop out of school.']],
  ],
  faq: [
    ['Is it fill in or fill out a form?', 'Both are correct and mean the same.', 'Fill in, nebo fill out a form?', 'Obojí je správně a znamená totéž.'],
    ['What is the difference between find and find out?', 'You find a thing you were looking for: I found my keys. You find out information: I found out where he lives.', 'Jaký je rozdíl mezi find a find out?', 'Find = najít věc: I found my keys. Find out = zjistit informaci: I found out where he lives.'],
    ['What does work out mean?', 'It has more meanings: do exercise (I work out twice a week), find an answer (I can’t work it out) and end well (I hope it works out).', 'Co znamená work out?', 'Má víc významů: cvičit (I work out twice a week), přijít na něco (I can’t work it out) a dobře dopadnout (I hope it works out).'],
  ],
  mistakes: ['Fill in it → Fill it in', 'We run out milk → We’ve run out of milk', 'Get out the car → Get out of the car', 'I finded out → I found out', 'I want to know out → I want to find out', 'Put out it → Put it out'],
  links: ['Phrasal verbs', 'Phrasal verbs: on, off', 'Phrasal verbs: up, down', 'Phrasal verbs: away, back'],
  glyph: (Y) => `<path d="M20 9h7v18h-7"/><path d="M8 18h12M16 14l4 4-4 4" stroke="${Y}"/>`,
  worksheet: { gapHead: 'Write in or out.', rule: 'in = into a place, out = out of a place. find out, work out, sort out = get an answer. run out of = have no more. it goes in the middle: Fill it in.',
    gaps: [['Come ___ and sit down.', 'B1'], ['I want to find ___ who did it.', 'B1'], ['Please fill ___ your name here.', 'B1'], ['We’ve run ___ of milk.', 'B1'], ['Your phone is dead. Plug it ___.', 'B1'], ['The firemen put the fire ___.', 'B1']],
    choices: [['Here’s the form. Can you ___?', ['fill it in', 'fill in it', 'fill it'], 'B1'], ['He got ___ the car.', ['out of', 'out', 'out from'], 'B1'], ['She ___ out that he was right.', ['found', 'finded', 'find'], 'B1'], ['We have to ___ out this problem.', ['sort', 'eat', 'go'], 'B1'], ['The weather ___ out to be nice.', ['turned', 'pointed', 'gave'], 'B1']] },
};
