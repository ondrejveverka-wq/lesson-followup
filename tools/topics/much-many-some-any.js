module.exports = {
  name: 'Much, many, some, any', cz: 'Množství: much, many, some, any', grammar: true, section: 'Grammar',
  ids: ['much-many-quiz', 'much-many-gap', 'pic-food-gap', 'mistake-04-choose', 'mistake-04-fix', 'few-little-quiz', 'both-either-quiz', 'quantifiers-b2-quiz', 'countable-uncountable', 'mistake-05-choose', 'mistake-05-fix'],
  intro: 'How many or how much? It depends on the noun. Things you can count (eggs, friends) go with many and a few. Things you cannot count (milk, time, money) go with much and a little. Some and any work with both.',
  czIntro: 'How many, nebo how much? Záleží na podstatném jméně. Věci, které spočítáš (eggs, friends), mají many a a few. Věci, které nespočítáš (milk, time, money), mají much a a little. Some a any fungují s obojím.',
  chart: ({ czs, tbl }) => `<h2>Chart: can you count it?</h2>${czs('Tabulka: dá se to spočítat?')}
${tbl(['', 'You can count it', 'You cannot count it'], [
    ['Examples', 'egg<b>s</b>, friend<b>s</b>, idea<b>s</b>', 'milk, money, advice'],
    ['Question', 'How <b>many</b> eggs?', 'How <b>much</b> milk?'],
    ['Big number', '<b>a lot of</b> eggs, <b>many</b> eggs', '<b>a lot of</b> milk'],
    ['Small number', '<b>a few</b> eggs', '<b>a little</b> milk'],
    ['Nearly nothing', '<b>few</b> eggs', '<b>little</b> milk'],
    ['More than you want', '<b>too many</b> eggs', '<b>too much</b> milk'],
    ['Zero', '<b>no</b> eggs', '<b>no</b> milk'],
  ])}
<h2>Words that surprise Czech speakers</h2>${czs('Slova, která Čechy překvapí')}
<p>These have no plural and no a / an in English: <b>information, advice, news, luggage, furniture, homework, money, bread, work</b>. The verb is singular: The news <b>is</b> good. To count them, add a word: <b>a piece of</b> advice, <b>two pieces of</b> luggage, <b>a loaf of</b> bread.</p>${czs('Tato slova nemají v angličtině množné číslo ani a / an, i když česky řekneme „informace, rady, zprávy, peníze“. Sloveso je v jednotném čísle: The news is good, The money is on the table. Když je chceš počítat, přidej a piece of.')}
<h2>Much, many or a lot of?</h2>${czs('Much, many, nebo a lot of?')}
<p><b>A lot of</b> is good in every sentence, positive, negative or question. <b>Much</b> is for questions and negatives: Do you have <b>much</b> work? I don’t have <b>much</b> time. In a normal positive sentence say <b>a lot of</b>: I have <b>a lot of</b> work. But <b>too much</b> and <b>so much</b> are fine everywhere: I ate <b>too much</b> cake.</p>${czs('A lot of můžeš použít v každé větě. Much patří do otázek a záporů. V běžné kladné větě řekni a lot of: I have a lot of work. Too much a so much jsou ale v pořádku všude.')}
<p>A lot of + noun, <b>a lot</b> without a noun: She reads <b>a lot of</b> books. She reads <b>a lot</b>.</p>${czs('S podstatným jménem a lot of, bez něj a lot.')}
<h2>Some or any?</h2>${czs('Some, nebo any?')}
${tbl(['', '', 'Example'], [
    ['+', '<b>some</b>', 'We have <b>some</b> tomatoes.'],
    ['−', '<b>any</b>', 'We don’t have <b>any</b> onions.'],
    ['?', '<b>any</b>', 'Do we have <b>any</b> rice?'],
    ['? offer or request', '<b>some</b>', 'Would you like <b>some</b> tea? Can I have <b>some</b> water?'],
  ])}
<p>In a positive sentence <b>any</b> means “it doesn’t matter which”: Call me at <b>any</b> time. After <b>without</b>, <b>never</b> and <b>hardly</b> also use any: She left without <b>any</b> money.</p>${czs('V kladné větě any znamená „kterýkoli, jakýkoli“: Call me at any time. Any je také po without, never a hardly.')}
<p><b>Something, anybody, nowhere</b> follow the same rule: I need <b>something</b> to drink. Is <b>anybody</b> at home? With no-words the verb stays positive: <b>Nobody</b> knows.</p>${czs('Something, anybody a nowhere se řídí stejným pravidlem. Pozor na dvojí zápor: „Nikdo nic neví“ = Nobody knows anything. Zápor je ve větě jen jednou.')}
<h2>A few or few? A little or little?</h2>${czs('A few, nebo few? A little, nebo little?')}
<p>The small <b>a</b> changes the feeling. <b>A few</b> friends = some, and I am happy with that. <b>Few</b> friends = not many, and I would like more. In everyday English people usually say <b>not many</b> or <b>very few</b>, <b>not much</b> or <b>very little</b>.</p>${czs('Malé a mění význam. A few friends = pár kamarádů, stačí mi to. Few friends = málo kamarádů, chtěl bych víc. Stejně a little (trochu) a little (málo).')}
<h2>Two things: both, either, neither</h2>${czs('Dvě věci: both, either, neither')}
${tbl(['', 'Meaning', 'Example'], [
    ['both', '2 of 2<br><span lang="cs">oba</span>', '<b>Both</b> shops are open.'],
    ['either', '1 of 2, no matter which<br><span lang="cs">jeden nebo druhý</span>', 'Monday or Friday? <b>Either</b> suits me.'],
    ['neither', '0 of 2<br><span lang="cs">ani jeden ze dvou</span>', '<b>Neither</b> shop is open.'],
    ['all / none', 'for three or more<br><span lang="cs">všichni / žádný</span>', '<b>None of</b> the five shops is open.'],
  ])}
<p>Either, neither, each and every take a singular noun: <b>every</b> day, <b>neither</b> answer.</p>${czs('Po either, neither, each a every je jednotné číslo: every day, neither answer.')}`,
  steps: [
    ['1. Zkus to spočítat', ['Jedno vejce, dvě vejce: eggs se dají spočítat, proto how many eggs.', 'Dvě mléka anglicky většinou neřekneš, počítáš sklenice nebo krabice: how much milk, how many glasses of milk.', 'Money se nepočítá: how much money. Počítají se koruny: how many crowns.']],
    ['2. Věta, zápor, otázka', ['Věta: some, a lot of. Zápor: any, much, many. Otázka: any, much, many.', 'Nabídka a prosba mají some, i když jsou to otázky: Would you like some cake?']],
    ['3. Jeden zápor stačí', ['Nemám žádné peníze = I don’t have any money. Nebo: I have no money. Ne obojí najednou.']],
  ],
  faq: [
    ['Can I say “I have much work”?', 'People will understand you, but it does not sound natural. Say I have a lot of work. Much is normal in the question and the negative: Do you have much work? I don’t have much work.', 'Můžu říct „I have much work“?', 'Lidé ti budou rozumět, ale nezní to přirozeně. Řekni I have a lot of work. Much je běžné v otázce a záporu: Do you have much work? I don’t have much work.'],
    ['How do I ask about the price?', 'How much is it? For more things: How much are these shoes? The word money is hidden there, so it is always much.', 'Jak se zeptám na cenu?', 'How much is it? U více věcí: How much are these shoes? Skrývá se tam slovo money, proto je to vždy much.'],
    ['When is “some” right in a question?', 'When you offer something or ask for it: Would you like some soup? Can I have some paper? You also hear it when the speaker expects the answer yes.', 'Kdy je v otázce „some“?', 'Když něco nabízíš nebo o něco prosíš: Would you like some soup? Can I have some paper? Uslyšíš ho i tehdy, když mluvčí čeká odpověď ano.'],
    ['What is the difference between no and none?', 'No has a noun after it: There is no milk. None stands alone or with of: How much milk is there? None. None of my friends smoke.', 'Jaký je rozdíl mezi no a none?', 'Po no je podstatné jméno: There is no milk. None stojí samo nebo s of: How much milk is there? None. None of my friends smoke.'],
  ],
  mistakes: ['How much people? → How many people?', 'I have much friends → I have a lot of friends', 'an information → some information', 'The news are bad → The news is bad', 'I don’t have no time → I don’t have any time', 'a lot people → a lot of people', 'every days → every day'],
  links: ['Articles', 'So, such, too, enough', 'There is, there are', 'Shopping'],
  glyph: (Y) => `<circle cx="12" cy="13" r="3"/><circle cx="12" cy="23" r="3"/><circle cx="20" cy="18" r="3"/><path d="M27 9c2.500 4 2.500 14 0 18" stroke="${Y}"/>`,
  worksheet: { gapHead: 'Write one word: much, many, some, any, few or little.', rule: 'many, a few + things you can count. much, a little + things you cannot count. some in positive sentences and offers, any in negatives and most questions.',
    gaps: [['How ___ students are in your group?', 'A1'], ['How ___ sugar do you put in your tea?', 'A1'], ['There isn’t ___ butter, so I can’t make the cake.', 'A1'], ['Would you like ___ more soup?', 'A1'], ['I bought ___ apples at the market.', 'A1'], ['I speak a ___ German, but not very well.', 'A2'], ['We are leaving in a ___ minutes.', 'A2']],
    choices: [['My uncle has ___ money.', ['a lot of', 'many', 'a lot'], 'A1'], ['She gave me some good ___.', ['advice', 'advices', 'advise'], 'A2'], ['The news ___ on at seven.', ['is', 'are', 'were'], 'A2'], ['I tried two keys, but ___ of them worked.', ['neither', 'both', 'either'], 'B1'], ['There are too ___ cars in this street.', ['many', 'much', 'lot'], 'A2'], ['Is there ___ milk in the fridge?', ['any', 'many', 'a'], 'A1']] },
};
