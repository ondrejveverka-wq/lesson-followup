module.exports = {
  name: 'Pronouns and possessives', cz: 'Zájmena a přivlastňování', grammar: true, section: 'Grammar',
  ids: ['pron-gap', 'pron-quiz', 'poss-s-quiz', 'object-pronouns-quiz', 'hesheit-gap', 'reflexive-gap', 'reflexive-quiz', 'reflexive-match', 'this-that-quiz', 'this-that-sort', 'pn-own-circle', 'pn-own-write'],
  also: ['family-possessive-s', 'keys-this-that'],
  intro: 'Pronouns are small words we use instead of a name: I, me, my, mine, myself. Which one you need depends on its job in the sentence: who does it (I), who receives it (me), whose it is (my, mine).',
  czIntro: 'Zájmena jsou malá slova, která používáme místo jména: I, me, my, mine, myself. Které potřebuješ, záleží na jeho úloze ve větě: kdo něco dělá (I), koho se to týká (me), čí to je (my, mine).',
  chart: ({ czs, tbl }) => `<h2>Chart: I, me, my, mine, myself</h2>${czs('Tabulka: I, me, my, mine, myself')}
<style>.pschart.p5 table{font-size:14px}.pschart.p5 th,.pschart.p5 td{padding:7px 5px}</style>
${tbl(['Who', 'Whom', 'Whose + noun', 'Whose', '-self'], [
    ['I', 'me', 'my', 'mine', 'myself'],
    ['you', 'you', 'your', 'yours', 'yourself, yourselves'],
    ['he', 'him', 'his', 'his', 'himself'],
    ['she', 'her', 'her', 'hers', 'herself'],
    ['it', 'it', 'its', '', 'itself'],
    ['we', 'us', 'our', 'ours', 'ourselves'],
    ['they', 'them', 'their', 'theirs', 'themselves'],
  ]).replace('class="pschart"', 'class="pschart p5"')}
<h2>I or me?</h2>${czs('I, nebo me?')}
<p>Before the verb use <b>I, he, she, we, they</b>: <b>She</b> called. After the verb and after a preposition use <b>me, him, her, us, them</b>: She called <b>me</b>. Come with <b>us</b>.</p>${czs('Před slovesem: I, he, she, we, they. Po slovese a po předložce: me, him, her, us, them.')}
<p>An English sentence needs its subject, even when it is clear who you mean: <b>He</b> works in Brno. <b>It</b> is cold today. Things and ideas are <b>it</b>, more things are <b>they</b>.</p>${czs('Anglická věta potřebuje podmět, i když je jasné, o kom mluvíš. V češtině stačí „Pracuje v Brně“, v angličtině musí být He. Věci jsou it: the table = it, ne he.')}
<h2>My or mine?</h2>${czs('My, nebo mine?')}
<p><b>My</b> has a noun after it: This is <b>my</b> umbrella. <b>Mine</b> stands alone: This umbrella is <b>mine</b>. No a or the with my: <b>my</b> umbrella, not “the my umbrella”.</p>${czs('Po my je podstatné jméno: my umbrella. Mine stojí samo: This umbrella is mine. K my nepřidávej člen.')}
<p>Two friends, one is Eva: Eva is a friend <b>of mine</b>. (Not “a friend of me”.)</p>${czs('„Jedna moje kamarádka“ je a friend of mine.')}
<p>English uses my, his, her with the body, clothes and family, where Czech often says nothing or “svůj”: She broke <b>her</b> arm. He loves <b>his</b> job. Czech “svůj” has no single word in English: take the one that fits the person.</p>${czs('U těla, oblečení a rodiny angličtina říká, čí to je: She broke her arm (Zlomila si ruku). „Svůj“ nemá v angličtině jedno slovo, vyber podle osoby: He loves his job. I love my job.')}
<h2>Whose? The ’s</h2>${czs('Čí? Koncovka ’s')}
${tbl(['', 'Rule', 'Example'], [
    ['one person', '+ ’s', 'my <b>sister’s</b> car'],
    ['more people, word ends in -s', '+ ’ only', 'my <b>parents’</b> house'],
    ['more people, no -s', '+ ’s', 'the <b>children’s</b> room, <b>people’s</b> names'],
    ['a thing', 'of', 'the end <b>of</b> the street'],
  ])}
<p>We use ’s mostly for people, animals, places and time: Prague<b>’s</b> bridges, yesterday<b>’s</b> bread. With the owner there is no article: <b>Petr’s</b> car, not “the Petr’s car”.</p>${czs('’s používáme hlavně pro lidi, zvířata, místa a čas. Před jménem člověka není člen: Petr’s car.')}
<p><b>Whose</b> asks about the owner: <b>Whose</b> bag is this? <b>Who’s</b> is short for who is: <b>Who’s</b> that man?</p>${czs('Whose = čí. Who’s = who is (kdo je). Vyslovují se stejně.')}
<p><b>Its</b> = belonging to it: The dog is eating <b>its</b> dinner. <b>It’s</b> = it is or it has: <b>It’s</b> hungry.</p>${czs('Its = jeho (o věci nebo zvířeti). It’s = it is nebo it has.')}
<h2>Myself, yourself, themselves</h2>${czs('Myself, yourself, themselves')}
<p>Use them when the same person does it and receives it: He cut <b>himself</b> with a knife. They also mean “without help”: I painted the room <b>myself</b>. <b>By myself</b> = alone or without help.</p>${czs('Použij je, když člověk dělá něco sám sobě: He cut himself (řízl se). Znamenají také „sám, bez pomoci“: I painted the room myself. By myself = sám.')}
<p>Many Czech verbs with “se” have no -self in English: we <b>meet</b>, I <b>feel</b> good, <b>relax</b>, <b>remember</b>, <b>concentrate</b>. When two people do it to one another, say <b>each other</b>: They love <b>each other</b>.</p>${czs('Mnoho českých sloves se „se“ nemá v angličtině nic: potkáme se = we meet, cítím se = I feel, soustřeď se = concentrate. Když jde o „navzájem“, řekni each other: They love each other.')}
<h2>My own, on my own, by myself</h2>${czs('Vlastní, sám')}
${tbl(['', 'Czech', 'Example'], [
    ['my own', '<span lang="cs">můj vlastní</span>', 'I have <b>my own</b> room.'],
    ['on my own', '<span lang="cs">sám</span>', 'I live <b>on my own</b>.'],
    ['by myself', '<span lang="cs">sám</span>', 'I live <b>by myself</b>.'],
  ])}
<p>Own never comes after a or an: She has <b>her own</b> car, or a car <b>of her own</b>. <b>On my own</b> and <b>by myself</b> mean the same: alone, or without help.</p>${czs('Před own nikdy není a ani an: She has her own car, nebo a car of her own. On my own a by myself znamenají totéž: sám, bez pomoci.')}
<h2>This, that, these, those</h2>${czs('This, that, these, those')}
${tbl(['', 'near', 'far'], [['one', '<b>this</b> cup', '<b>that</b> house'], ['more', '<b>these</b> cups', '<b>those</b> houses']])}
<p>On the phone say <b>This</b> is Jana, not “I am Jana”. Introducing people: <b>This</b> is my wife, Petra.</p>${czs('Do telefonu řekni This is Jana (Tady Jana). Když někoho představuješ: This is my wife, Petra.')}`,
  steps: [
    ['1. Kdo, koho, čí', ['Kdo? I, he, she, we, they. She knows him.', 'Koho, komu, s kým? me, him, her, us, them. He knows her.', 'Čí? my, his, her + podstatné jméno. Her brother knows my sister.']],
    ['2. Podmět nikdy nevynechej', ['„Prší“ = It is raining. „Je pozdě“ = It is late. „Líbí se jí to“ = She likes it.']],
    ['3. His, her: podle majitele', ['Rozhoduje, komu věc patří, ne rod věci. Tomášova sestra = his sister. Evin bratr = her brother.']],
    ['4. Apostrof s čísly', ['Jeden kamarád: my friend’s flat. Víc kamarádů: my friends’ flat. Děti: the children’s flat.']],
  ],
  faq: [
    ['Is it “my friends and I” or “my friends and me”?', 'Take the friends away and listen: I went home, so My friends and I went home. She called me, so She called my friends and me.', 'Říká se „my friends and I“, nebo „my friends and me“?', 'Vynech kamarády a poslechni si to: I went home, proto My friends and I went home. She called me, proto She called my friends and me.'],
    ['Who is “they” when I talk about one person?', 'They, them and their are normal when you do not know or say if it is a man or a woman: Somebody left their phone here. The verb after they is plural: they are, they have.', 'Proč se o jednom člověku říká „they“?', 'They, them a their jsou běžné, když nevíš nebo neříkáš, jestli jde o muže, nebo ženu: Somebody left their phone here. Sloveso po they je v množném čísle: they are, they have.'],
    ['Do I say “the car of my dad”?', 'No, for people use ’s: my dad’s car. Of is for things: the colour of the car.', 'Říká se „the car of my dad“?', 'Ne, u lidí použij ’s: my dad’s car. Of je pro věci: the colour of the car.'],
    ['How do I say “se” in English?', 'Often not at all: učím se = I am learning, bojím se = I am afraid. Use -self only when you could say “sám sebe”: He looked at himself in the mirror.', 'Jak se anglicky řekne „se“?', 'Často vůbec nijak: učím se = I am learning, bojím se = I am afraid. -self použij, jen když by šlo říct „sám sebe“: He looked at himself in the mirror.'],
  ],
  mistakes: ['Is very nice → It is very nice', 'This book is my → This book is mine', 'a friend of me → a friend of mine', 'the car of my brother → my brother’s car', 'We met us in Brno → We met in Brno', 'The cat lost it’s toy → The cat lost its toy', 'this shoes → these shoes', 'She has an own car → She has her own car'],
  links: ['Articles', 'Relative clauses', 'Present simple'],
  glyph: (Y) => `<circle cx="13" cy="14" r="3.600"/><path d="M7 26c0-4 3-6 6-6s6 2 6 6"/><path d="M22 18h7M26 15l3 3-3 3" stroke="${Y}"/>`,
  worksheet: { gapHead: 'Write one word.', rule: 'I (who) – me (whom) – my + noun – mine alone. One owner: my friend’s flat. More owners: my friends’ flat. Its = belonging to it, it’s = it is.',
    gaps: [['I like Martin. Do you know ___?', 'A1'], ['We have a new flat. ___ flat is near the park.', 'A1'], ['Is this your phone? — No, ___ is black.', 'A1'], ['Where are my glasses? I can’t find ___.', 'A1'], ['Jana hurt ___ on the stairs, but she is fine now.', 'A2'], ['___ jacket is this? — It’s Tom’s.', 'A2'], ['Look at ___ birds up there on the roof!', 'A1']],
    choices: [['Kate and Sue love ___ jobs.', ['their', 'they', 'theirs'], 'A1'], ['The ___ school is closed today.', ['children’s', 'childrens’', 'childrens'], 'A2'], ['Pavel is a good friend of ___.', ['mine', 'me', 'my'], 'A2'], ['The cat is sleeping in ___ basket.', ['its', 'it’s', 'it'], 'A2'], ['How long have you two known ___?', ['each other', 'yourselves', 'you'], 'B1'], ['This is my bag and that one is ___.', ['yours', 'your', 'you'], 'A1']] },
};
