module.exports = {
  name: 'Have and have got', cz: 'Jak říct „mám“', grammar: true, section: 'Grammar',
  ids: ['have-got-quiz', 'hg-forms-circle', 'hg-have-or-got-gap', 'hg-breakfast-circle', 'hg-lost-bag-dialogue'],
  also: ['clothes-have-got-quiz'],
  intro: 'Use have or have got for things, family, looks and illnesses: I have a dog = I’ve got a dog. For things you do, use only have: I have breakfast at seven.',
  czIntro: 'Pro věci, rodinu, vzhled a nemoci použij have nebo have got, význam je stejný: I have a dog = I’ve got a dog. Pro to, co děláš, jen have: I have breakfast at seven (snídám v sedm).',
  chart: ({ czs, tbl, plainTbl }) => `<h2>Chart: two ways to say it</h2>${czs('Tabulka: dva způsoby, jak říct „mám“')}
${tbl(['', 'have got', 'have'], [
    ['+', 'I<b>’ve got</b> a car. She<b>’s got</b> a car.', 'I <b>have</b> a car. She <b>has</b> a car.'],
    ['−', 'I <b>haven’t got</b> a car. She <b>hasn’t got</b> a car.', 'I <b>don’t have</b> a car. She <b>doesn’t have</b> a car.'],
    ['?', '<b>Have</b> you <b>got</b> a car? <b>Has</b> she <b>got</b> a car?', '<b>Do</b> you <b>have</b> a car? <b>Does</b> she <b>have</b> a car?'],
    ['Short answer', 'Yes, I <b>have</b>. No, she <b>hasn’t</b>.', 'Yes, I <b>do</b>. No, she <b>doesn’t</b>.'],
  ])}
<p>Look for the word <b>got</b>. With got, the question starts with <b>have</b> or <b>has</b>. Without got, it needs <b>do</b> or <b>does</b>.</p>${czs('Hledej slovo got. Když tam je, otázka začíná have nebo has. Když chybí, potřebuješ do nebo does.')}
<h2>What can you “have got”?</h2>${czs('Co všechno můžeš „have got“?')}
${tbl(['', 'Example'], [
    ['things', 'We’ve got a small garden.'],
    ['family and friends', 'He’s got two brothers.'],
    ['how somebody looks', 'She’s got green eyes.'],
    ['illness', 'I’ve got a headache.'],
    ['plans at a fixed time', 'I’ve got a meeting at ten.'],
  ])}
<p>These are not actions, so there is no -ing: I <b>have</b> a headache, not “I’m having a headache”.</p>${czs('Nejsou to činnosti, a proto bez -ing: I have a headache, ne „I’m having“.')}
<h2>Have breakfast: only have</h2>${czs('Have breakfast: jedině have')}
<p>In some phrases have means <b>do</b>, <b>eat</b> or <b>enjoy</b>. Here got is not possible, and -ing is fine.</p>${czs('V některých spojeních have znamená „dělat“, „jíst“ nebo „užívat si“. Tady got nejde a -ing můžeš použít.')}
${plainTbl(['Phrase', 'Česky', 'Example'], [
    ['have breakfast, lunch, dinner', 'snídat, obědvat, večeřet', 'We’re <b>having</b> dinner. Can I call you later?'],
    ['have a shower, a bath', 'sprchovat se, koupat se', 'He <b>has</b> a shower every morning.'],
    ['have a break, a rest', 'dát si pauzu, odpočinout si', 'Let’s <b>have</b> a break.'],
    ['have a party', 'pořádat večírek', 'Are you <b>having</b> a party on Saturday?'],
    ['have a good time', 'užít si to', 'Did you <b>have</b> a good time?'],
  ])}
<p>Compare: I<b>’ve got</b> a sandwich in my bag. <span lang="cs">Mám v tašce sendvič.</span> I <b>have</b> a sandwich for lunch every day. <span lang="cs">Každý den si k obědu dám sendvič.</span></p>
<h2>In the past: had</h2>${czs('V minulosti: had')}
<p>For the past use <b>had</b>, usually without got. Negatives and questions take did: I <b>had</b> a bike. I <b>didn’t have</b> a car. <b>Did</b> you <b>have</b> a phone?</p>${czs('V minulosti použij had, většinou bez got. Zápor a otázka se tvoří pomocí did: I didn’t have a car. Did you have a phone?')}`,
  steps: [
    ['1. „Mám“ má v angličtině dvě podoby', ['I have a dog a I’ve got a dog znamenají totéž. Have got uslyšíš hlavně v mluvené řeči.', 'He, she, it: has, nebo has got (zkráceně ’s got).']],
    ['2. Nemíchej je dohromady', ['Buď Have you got a dog?, nebo Do you have a dog? Věta „Do you have got a dog?“ neexistuje.', 'Zápor je I haven’t got, nebo I don’t have.']],
    ['3. Vlastním to, nebo to dělám?', ['Vlastním: I’ve got a car. Dělám: I have breakfast, I have a shower. U činností got nikdy nepoužívej.']],
    ['4. Včera? Had.', ['I had a cold last week. Did you have a cold? I didn’t have a cold.']],
  ],
  faq: [
    ['Is it better to say I have or I’ve got?', 'Both are correct and mean the same. Choose one and use it well. I have works in every tense, I’ve got only in the present.', 'Je lepší říct I have, nebo I’ve got?', 'Obojí je správně a znamená totéž. Vyber si jedno a používej ho správně. I have funguje ve všech časech, I’ve got jen v přítomném.'],
    ['What does ’s mean in she’s got?', 'It is has: she has got. In she’s tired it is is. The word got tells you which one it is.', 'Co znamená ’s ve větě she’s got?', 'Je to has: she has got. Ve větě she’s tired je to is. Poznáš to podle slova got.'],
    ['Can I say I haven’t a car?', 'You may meet it in old books, but today people say I haven’t got a car or I don’t have a car.', 'Můžu říct I haven’t a car?', 'Potkáš to třeba ve starších knihách. Dnes se říká I haven’t got a car nebo I don’t have a car.'],
    ['Is I’ve got to go the same thing?', 'No. Have got to + verb means must: I’ve got to go. Here you say what you have to do, not what you own.', 'Je I’ve got to go totéž?', 'Ne. Have got to + sloveso znamená „muset“: I’ve got to go (musím jít). Neříkáš tím, co vlastníš.'],
  ],
  mistakes: ['Do you have got a pen? → Have you got a pen?', 'She have got a cat → She has got a cat', 'I don’t have got time → I haven’t got time', 'I have got breakfast at seven → I have breakfast at seven', 'I’m having a new car → I have a new car', 'Have you got a dog? Yes, I have got. → Yes, I have.', 'I had got long hair as a child → I had long hair as a child'],
  links: ['The verb be', 'Present simple', 'Questions', 'Present continuous'],
  glyph: (Y) => `<path d="M8 14h20v13H8zM14 14v-3a4 4 0 0 1 8 0v3"/><path d="M8 20h20" stroke="${Y}"/>`,
  worksheet: { gapHead: 'Write have, has, haven’t, hasn’t, do, does, doesn’t or had.', rule: 'I’ve got = I have. With got: Have you got a car? I haven’t got a car. Without got: Do you have a car? I don’t have a car. For actions use only have: have lunch, have a shower.',
    gaps: [['My sister ___ got a new job.', 'A1'], ['___ you got any brothers or sisters?', 'A1'], ['Sorry, I ___ got a pen. Ask Jana.', 'A1'], ['___ your flat have a balcony?', 'A2'], ['He ___ have a car, so he walks to work.', 'A2'], ['When I was five, I ___ a red bike.', 'A2'], ['What time ___ you have lunch?', 'A2']],
    choices: [['I usually ___ a shower in the evening.', ['have', 'have got', 'am having got'], 'A2'], ['Have you got a map? — Yes, I ___.', ['have', 'have got', 'got'], 'A1'], ['She can’t talk now. She ___ lunch.', ['’s having', '’s got', 'has got'], 'A2'], ['We ___ got a garden.', ['haven’t', 'don’t', 'aren’t'], 'A1'], ['Petr ___ blue eyes.', ['has', 'have', 'is having'], 'A1']] },
};
