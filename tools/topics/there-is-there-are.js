module.exports = {
  name: 'There is, there are', cz: 'Vazba there is / there are (je, jsou)', grammar: true, section: 'Grammar',
  ids: ['there-is-gap', 'steps-there-1', 'steps-there-2', 'steps-there-3'],
  intro: 'Use there is and there are to say that something exists or that it is somewhere: There is a café on the corner. Czech simply says “je tam”, so this small word there is easy to forget.',
  czIntro: 'There is a there are použij, když říkáš, že něco existuje nebo se někde nachází: There is a café on the corner (Na rohu je kavárna). Čeština slovo navíc nepotřebuje, proto se na there snadno zapomíná.',
  chart: ({ czs, tbl }) => `<h2>Chart: there is or there are?</h2>${czs('Tabulka: there is, nebo there are?')}
${tbl(['', 'One, or uncountable', 'More'], [
    ['+', '<b>There is</b> a lamp. <b>There’s</b> some milk.', '<b>There are</b> two lamps.'],
    ['−', '<b>There isn’t</b> a lamp. <b>There isn’t</b> any milk.', '<b>There aren’t</b> any lamps.'],
    ['?', '<b>Is there</b> a lamp?', '<b>Are there</b> any lamps?'],
    ['Short answer', 'Yes, <b>there is</b>. No, <b>there isn’t</b>.', 'Yes, <b>there are</b>. No, <b>there aren’t</b>.'],
  ])}
<p>You can also say <b>there is no</b> milk, <b>there are no</b> lamps. It means the same as “isn’t any”, only a little stronger.</p>${czs('Můžeš říct i there is no milk, there are no lamps. Znamená to totéž, jen o trochu silněji.')}
<p>In a list look at the first thing: <b>There is</b> a bed and two chairs. <b>There are</b> two chairs and a bed.</p>${czs('Když vyjmenováváš, řiď se první věcí: There is a bed and two chairs. There are two chairs and a bed.')}
<h2>There is or it is?</h2>${czs('There is, nebo it is?')}
<p>First time, new information: <b>there is</b>. Then, about the same thing: <b>it is</b>. <b>There is</b> a new cinema in our town. <b>It is</b> really big.</p>${czs('Poprvé, když věc představuješ: there is. Potom o téže věci: it is. There is a new cinema in our town. It is really big.')}
<p>When the listener already knows which thing you mean, start with the thing: <b>The milk is</b> in the fridge. <span lang="cs">Mléko je v lednici.</span> But: <b>There is</b> some milk in the fridge. <span lang="cs">V lednici je mléko.</span></p>${czs('Pomůcka z češtiny: „Mléko je v lednici“ (víme které) = The milk is in the fridge. „V lednici je mléko“ (nová informace) = There is some milk in the fridge.')}
<h2>Other tenses</h2>${czs('Další časy')}
${tbl(['', 'Example'], [
    ['past', '<b>There was</b> a storm. <b>There were</b> many people.'],
    ['present perfect', '<b>There has been</b> an accident.'],
    ['future', '<b>There will be</b> a concert. <b>There’s going to be</b> trouble.'],
    ['modal verbs', '<b>There must be</b> a mistake. <b>There might be</b> snow.'],
    ['used to', '<b>There used to be</b> a shop here.'],
  ])}`,
  steps: [
    ['1. Začni there, místo dej na konec', ['Na stole je kniha = There is a book on the table. Česky začínáš místem, anglicky slovem there.']],
    ['2. Jedna věc, nebo víc?', ['Jedna nebo nepočitatelná: there is a tree, there is some water. Víc: there are some trees.']],
    ['3. Otázka a zápor bez do', ['Is there a lift? Are there any stairs? There isn’t a lift. There aren’t any stairs.', 'S množným číslem a nepočitatelnými slovy používej any.']],
    ['4. Kolik jich je?', ['How many chairs are there? Slovo there na konci nevynechávej.']],
  ],
  faq: [
    ['Why do people say “there’s two cars”?', 'In fast informal speech you will hear there’s with a plural. In writing and in exams use there are two cars.', 'Proč lidé říkají „there’s two cars“?', 'V rychlé neformální řeči uslyšíš there’s i s množným číslem. Písemně a u zkoušky použij there are two cars.'],
    ['How do I say “Je nás pět”?', 'There are five of us. For a family: There are four people in my family.', 'Jak se řekne „Je nás pět“?', 'There are five of us. O rodině: There are four people in my family.'],
    ['Is it there, their or they’re?', 'There is a park (existing, or a place). Their house (it belongs to them). They’re late (they are). They all sound the same.', 'There, their, nebo they’re?', 'There is a park (existence nebo místo). Their house (jejich). They’re late (they are). Všechny tři znějí stejně.'],
  ],
  mistakes: ['In my town is a castle → There is a castle in my town', 'It is a problem with my order → There is a problem with my order', 'There is many people → There are many people', 'How many rooms are in your flat? → How many rooms are there in your flat?', 'Are there some free seats? → Are there any free seats?', 'There was many cars → There were many cars'],
  links: ['The verb be', 'Much, many, some, any', 'Articles', 'Prepositions'],
  glyph: (Y) => `<path d="M18 28s-8-7.500-8-13a8 8 0 0 1 16 0c0 5.500-8 13-8 13z"/><circle cx="18" cy="15" r="2.800" fill="${Y}" stroke="none"/>`,
  worksheet: { gapHead: 'Write is, are, was, were, isn’t or aren’t.', rule: 'There is + one thing or something you cannot count. There are + more things. Question: Is there …? Are there …? With no in the sentence the verb is positive.',
    gaps: [['There ___ a big tree in front of our house.', 'A1'], ['There ___ seven days in a week.', 'A1'], ['___ there a pharmacy near here?', 'A1'], ['There ___ any bread left, so I will buy some.', 'A1'], ['How many people ___ there in your team?', 'A1'], ['There ___ any lights on. Nobody is at home.', 'A2'], ['There ___ a storm last night.', 'A2']],
    choices: [['___ a letter for you on the table.', ['There is', 'It is', 'Is'], 'A1'], ['There’s a new café in our street. ___ very nice.', ['It’s', 'There’s', 'Is'], 'A2'], ['Are there ___ questions?', ['any', 'a', 'much'], 'A1'], ['Is there a lift here? — No, ___.', ['there isn’t', 'it isn’t', 'there doesn’t'], 'A1'], ['There ___ a meeting tomorrow at nine.', ['will be', 'was', 'has'], 'A2']] },
};
