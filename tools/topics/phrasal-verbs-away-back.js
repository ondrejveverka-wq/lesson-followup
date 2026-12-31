module.exports = {
  name: 'Phrasal verbs: away, back', cz: 'Frázová slovesa s away a back', grammar: true, section: 'Grammar',
  match: /^Phrasal verbs: away, back$/i, /* the road exercises of tools/roads carry the article's name */
  ids: ['pvab-basic-circle', 'pvab-away-quiz', 'pvab-back-gap', 'pvab-it-order', 'pvab-fix-write'],
  seo: { title: 'Phrasal verbs with away and back: meaning, Czech, exercises', h1: 'Phrasal verbs: away, back', desc: 'Throw away, give away, get away with, give back, call back, get back to. Phrasal verbs with away and back with Czech, exercises and a free worksheet.' },
  intro: 'Away means to another place: go away, fly away, throw away. Back means to the place where it was before: come back, give back, put back. With these two words you can often guess the meaning.',
  czIntro: 'Away znamená pryč: go away, fly away, throw away. Back znamená zpátky: come back, give back, put back. U těchhle dvou slov se význam často dá uhodnout.',
  chart: ({ czs, tbl, pic, photoGrid }) => `<h2>Chart: away and back</h2>${czs('Tabulka: pryč a zpátky')}
${pic('away-back')}
${tbl(['away', 'back'], [
    ['<b>go away</b> <span lang="cs">(odjet, odejít)</span>', '<b>come back, go back</b> <span lang="cs">(vrátit se)</span>'],
    ['<b>run away</b> <span lang="cs">(utéct)</span>', '<b>run back</b> <span lang="cs">(běžet zpátky)</span>'],
    ['<b>give away</b> <span lang="cs">(darovat, rozdat)</span>', '<b>give back</b> <span lang="cs">(vrátit někomu)</span>'],
    ['<b>put away</b> <span lang="cs">(uklidit na místo)</span>', '<b>put back</b> <span lang="cs">(vrátit na místo)</span>'],
    ['We’re <b>away</b>. <span lang="cs">(nejsme doma)</span>', 'We’re <b>back</b>. <span lang="cs">(jsme zpátky)</span>'],
  ])}
${photoGrid([
  ['luggage', 'A suitcase on a belt at an airport', 'They’re <b>going away</b> for a week.', 'Odjíždějí na týden pryč.'],
  ['phone', 'A mobile phone next to a laptop', 'Can you <b>call</b> me <b>back</b>?', 'Můžeš mi zavolat zpátky?'],
  ['fox', 'A fox looks to the side', 'The fox saw us and <b>ran away</b>.', 'Liška nás uviděla a utekla.'],
])}
<h2>More verbs with away</h2>${czs('Další slovesa s away')}
${tbl(['Verb', 'Czech', 'Example'], [
    ['<b>throw away</b>', '<span lang="cs">vyhodit</span>', '<b>Throw</b> the old bread <b>away</b>.'],
    ['<b>take away</b>', '<span lang="cs">odnést</span>', 'He <b>took</b> my plate <b>away</b>.'],
    ['<b>get away</b>', '<span lang="cs">utéct, uniknout</span>', 'The cat <b>got away</b>.'],
    ['<b>get away with</b>', '<span lang="cs">projít (beztrestně)</span>', 'He never pays and he <b>gets away with</b> it.'],
    ['<b>keep away from</b>', '<span lang="cs">nepřibližovat se</span>', '<b>Keep away from</b> that dog.'],
  ])}
<p>Give away or give back? You <b>give away</b> your own things because you don’t want them. You <b>give back</b> things that are not yours.</p>${czs('Give away: dáváš pryč svoje věci, protože je nechceš. Give back: vracíš věci, které nejsou tvoje.')}
<h2>More verbs with back</h2>${czs('Další slovesa s back')}
${tbl(['Verb', 'Czech', 'Example'], [
    ['<b>call back, phone back</b>', '<span lang="cs">zavolat zpátky</span>', 'I’ll <b>call</b> you <b>back</b>.'],
    ['<b>get back</b>', '<span lang="cs">vrátit se</span>', 'We <b>got back</b> at midnight.'],
    ['<b>get back to somebody</b>', '<span lang="cs">ozvat se někomu</span>', 'I’ll <b>get back to</b> you tomorrow.'],
    ['<b>pay back</b>', '<span lang="cs">vrátit peníze</span>', 'I’ll <b>pay</b> you <b>back</b> on Friday.'],
    ['<b>take back</b>', '<span lang="cs">vrátit do obchodu</span>', 'I <b>took</b> the shoes <b>back</b>.'],
    ['<b>look back on</b>', '<span lang="cs">ohlížet se za</span>', 'I <b>look back on</b> those years with a smile.'],
    ['<b>wave back, smile back</b>', '<span lang="cs">taky zamávat, usmát se</span>', 'She waved and I <b>waved back</b>.'],
  ])}
<p>Back is enough. You don’t need again or return with it: come back, not “return back”.</p>${czs('Back stačí samo. Neříkej „return back“: buď return, nebo come back.')}
<p><b>It, them, me</b> go in the middle: Give <b>it</b> back. Throw <b>them</b> away. Call <b>me</b> back.</p>${czs('It, them, me patří doprostřed: Give it back. Throw them away. Call me back.')}`,
  steps: [
    ['1. Pryč, nebo zpátky?', ['Away = pryč. Back = tam, kde to bylo předtím.']],
    ['2. Moje, nebo cizí?', ['Svoje dávám pryč: give away. Cizí vracím: give back.']],
    ['3. It, them, me doprostřed', ['Give it back. Throw them away. Call me back.']],
    ['4. Pozor na from, to, with', ['Keep away from the dog. Get back to me. Get away with it.']],
  ],
  faq: [
    ['What is the difference between call back and get back to?', 'Call back = return a phone call. Get back to somebody = answer them later, by phone, e-mail or in person.', 'Jaký je rozdíl mezi call back a get back to?', 'Call back = zavolat zpátky. Get back to somebody = ozvat se později, telefonem, e-mailem i osobně.'],
    ['Put away or put back?', 'Put away = put it where you keep it (toys in a box). Put back = put it where it was before. Often both are possible.', 'Put away, nebo put back?', 'Put away = uklidit tam, kde to máš (hračky do krabice). Put back = dát tam, kde to bylo. Často jde obojí.'],
    ['Is Go away! rude?', 'Yes, it can be. To a friend say: Can you leave me alone for a minute, please?', 'Je Go away! neslušné?', 'Může být. Kamarádovi řekni radši: Can you leave me alone for a minute, please?'],
  ],
  mistakes: ['Give back it → Give it back', 'I’ll return back → I’ll come back, I’ll return', 'He didn’t get back me → He didn’t get back to me', 'Keep away the fire → Keep away from the fire', 'I throwed it away → I threw it away', 'I call you back later → I’ll call you back later'],
  links: ['Phrasal verbs', 'Phrasal verbs: in, out', 'Phrasal verbs: on, off', 'Phrasal verbs: up, down'],
  glyph: (Y) => `<path d="M8 13h18M22 9l4 4-4 4"/><path d="M28 23H10M14 19l-4 4 4 4" stroke="${Y}"/>`,
  worksheet: { gapHead: 'Write away or back.', rule: 'away = to another place, back = where it was before. give away = your own things, give back = things that are not yours. it goes in the middle: Give it back.',
    gaps: [['I’m going out. I’ll be ___ at six.', 'A2'], ['This milk is bad. Throw it ___.', 'A2'], ['That’s my book. Give it ___!', 'A2'], ['I can’t talk now. I’ll call you ___.', 'B1'], ['The dog saw the cat and the cat ran ___.', 'A2'], ['Keep ___ from the water. It’s deep.', 'B1']],
    choices: [['Here are your keys. Sorry I didn’t ___ yesterday.', ['give them back', 'give back them', 'give them away'], 'B1'], ['I’ll get back ___ you on Monday.', ['to', 'at', 'with'], 'B1'], ['He lent me ten euros. I must ___ him back.', ['pay', 'call', 'look'], 'B1'], ['He lies and he gets ___ with it.', ['away', 'back', 'off'], 'B1'], ['Don’t ___ it away. I need it!', ['throw', 'keep', 'go'], 'A2']] },
};
