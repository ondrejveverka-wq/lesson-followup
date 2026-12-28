module.exports = {
  name: 'Concession and contrast', cz: 'Přípustka a kontrast: much as, albeit, not so much', grammar: true, section: 'Grammar',
  ids: ['concession-c1-gap', 'conc-word-quiz', 'conc-notso-gap', 'conc-rewrite-write', 'conc-formal-circle', 'conc-build-order'],
  intro: 'Much as I love my job, I wouldn’t do it for free. To agree with one half and then turn is a sign of a strong speaker. After although and but, here are the more advanced tools.',
  czIntro: 'Much as I love my job, I wouldn’t do it for free. Uznat jednu půlku a pak to obrátit umí jen silný mluvčí. Po although a but jsou tu nástroje pro pokročilé: jakkoli, byť, ať sebevíc, ani tak ne A jako spíš B.',
  chart: ({ czs, tbl, plainTbl }) => `<h2>Chart: what follows the word?</h2>${czs('Tabulka: co následuje za slovem?')}
${tbl(['Followed by', 'Words', 'Example'], [
    ['a clause', 'although, even though, much as, whereas', '<b>Much as</b> I respect him, I disagree.'],
    ['a noun or -ing', 'despite, in spite of, for all', '<b>For all</b> its problems, the town is alive.'],
    ['an adjective or adverb', 'albeit', 'We won, <b>albeit</b> narrowly.'],
    ['a new sentence', 'however, nevertheless, nonetheless', 'It was late. <b>Nevertheless</b>, we went on.'],
  ])}
<p>Most mistakes come from mixing the lines. Look at what follows and choose from that line only.</p>${czs('Většina chyb vzniká tak, že se řádky pomíchají. Podívej se, co následuje, a vybírej jen z toho řádku.')}
<h2>Much as</h2>${czs('Much as (jakkoli)')}
<p>It means “although I do it very much”, so it goes with verbs of feeling: like, love, admire, want, hate. <b>Much as I’d like to help</b>, I’m not free on Friday. It is a polite way to say no.</p>${czs('Znamená „i když to dělám hodně“, pojí se proto se slovesy pocitu: like, love, admire, want, hate. Much as I’d like to help, I’m not free on Friday je zdvořilé odmítnutí.')}
<h2>Tired as he was</h2>${czs('Tired as he was (ač byl unavený)')}
${plainTbl(['With although', 'Stronger'], [
    ['Although he was tired, he smiled.', '<b>Tired as he was</b>, he smiled.'],
    ['Although it may seem odd, I like rain.', '<b>Odd as it may seem</b>, I like rain.'],
    ['Although she is clever, she failed.', '<b>Clever though she is</b>, she failed.'],
  ])}
<p>The adjective jumps to the front, then comes <b>as</b> or <b>though</b>, then the normal order.</p>${czs('Přídavné jméno skočí na začátek, pak přijde as nebo though a za ním normální pořádek slov.')}
<h2>However hard, whatever, whoever</h2>${czs('However hard, whatever, whoever (ať sebevíc, ať cokoli, ať kdokoli)')}
${plainTbl(['Example', 'Meaning'], [
    ['<b>However hard</b> I push, it won’t open.', 'it doesn’t matter how hard'],
    ['<b>Whatever</b> he says, don’t sign it.', 'it doesn’t matter what'],
    ['<b>Whoever</b> calls, I’m not here.', 'it doesn’t matter who'],
  ])}
<p>The order is normal, not as in a question: however hard <b>I push</b>. No will here, even about the future: whatever <b>happens</b>.</p>${czs('Pořádek slov je normální, ne jako v otázce: however hard I push. A bez will, i když jde o budoucnost: whatever happens.')}
<h2>Not so much A as B</h2>${czs('Not so much A as B (ani ne tak A jako spíš B)')}
<p>You correct the first idea and give a better one: He is <b>not so much shy as careful</b>. It was<b>n’t so much what he said as how</b> he said it.</p>${czs('Opravíš první myšlenku a nabídneš lepší: He is not so much shy as careful = není ani tak stydlivý jako spíš opatrný.')}
<h2>Agree first, then turn</h2>${czs('Nejdřív uznej, pak obrať')}
<p>In a discussion: <b>It may be</b> cheap, <b>but</b> it won’t last. <b>Admittedly</b>, it’s far from the centre. <b>That said</b>, the rent is low.</p>${czs('V diskusi: It may be cheap, but it won’t last (možná je to levné, ale nevydrží to). Admittedly = pravda, uznávám. That said = na druhou stranu, i tak.')}`,
  steps: [
    ['1. Podívej se za mezeru', ['Celá věta: although, much as. Podstatné jméno nebo -ing: despite, for all. Jen přídavné jméno: albeit. Čárka: however, nevertheless.']],
    ['2. Jednou stačí', ['Although a but do jedné věty nepatří. V češtině „ačkoli…, ale“ taky nezní dobře.']],
    ['3. However má dva významy', ['However, … s čárkou = však, nicméně. However hard… bez čárky = ať jakkoli tvrdě.']],
    ['4. Pozor na styl', ['Albeit a nonetheless patří do psaní. V řeči použij but, though na konci věty nebo even so.']],
  ],
  faq: [
    ['Is albeit old-fashioned?', 'It is formal, but it is alive in newspapers and reports. Use it before an adjective, an adverb or a short phrase: a small, albeit important, change.', 'Není albeit zastaralé?', 'Je formální, ale v novinách a zprávách žije. Dávej ho před přídavné jméno, příslovce nebo krátkou frázi: a small, albeit important, change.'],
    ['Nevertheless or nonetheless?', 'They mean the same: in spite of what was just said. You can use either.', 'Nevertheless, nebo nonetheless?', 'Znamenají totéž: navzdory tomu, co zaznělo. Můžeš použít kterékoli.'],
    ['Can though stand at the end?', 'Yes, and in speaking it is very common: It’s expensive. I like it, though. Although can’t stand there.', 'Může though stát na konci?', 'Ano a v řeči je to velmi běžné: It’s expensive. I like it, though. Although tam stát nemůže.'],
  ],
  mistakes: ['Although it was late, but we stayed → Although it was late, we stayed', 'Despite he was ill, he came → Despite being ill, he came', 'However hard do I try → However hard I try', 'Much as I like him a lot → Much as I like him', 'He is not so much lazy but tired → He is not so much lazy as tired', 'I like it, although. → I like it, though.'],
  links: ['Linking words', 'Inversion and cleft sentences', 'Comparatives and superlatives', 'Advanced conditionals'],
  glyph: (Y) => `<path d="M8 13h14l-4-4M28 23H14"/><path d="M14 23l4 4M14 23l4-4" stroke="${Y}"/>`,
  worksheet: { gapHead: 'Write one word.', rule: 'Clause: although, much as. Noun or -ing: despite, for all. Adjective: albeit. New sentence: however, nevertheless. Tired as he was. However hard I try. Not so much A as B.',
    gaps: [['___ as I’d like to come, I have to work.', 'C1'], ['Rich ___ she is, she never buys anything new.', 'C1'], ['It’s not so much difficult ___ boring.', 'C1'], ['For ___ his talent, he never became famous.', 'C1'], ['I called him. He didn’t answer, ___. (but)', 'B2'], ['___ loudly I shouted, nobody heard me.', 'C1'], ['In ___ of the price, we took it.', 'B2']],
    choices: [['It was a success, ___ a small one.', ['albeit', 'despite', 'nevertheless'], 'C1'], ['___ losing twice, they won the cup.', ['Despite', 'However', 'Nevertheless'], 'B2'], ['___ happens, stay calm.', ['Whatever', 'However', 'Whoever'], 'B2'], ['The rooms are tiny. ___, the hotel is always full.', ['Nevertheless', 'Although', 'Much as'], 'C1'], ['My brother is loud, ___ I’m quiet.', ['whereas', 'despite', 'however'], 'B2']] },
};
