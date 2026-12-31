module.exports = {
  name: 'Phrasal verbs: up, down', cz: 'Frázová slovesa s up a down', grammar: true, section: 'Grammar',
  match: /^Phrasal verbs: up, down$/i, /* the road exercises of tools/roads carry the article's name */
  ids: ['pvud-move-circle', 'pvud-up-quiz', 'pvud-down-quiz', 'pvud-put-gap', 'pvud-fix-write'],
  seo: { title: 'Phrasal verbs with up and down: meaning, Czech, exercises', h1: 'Phrasal verbs: up, down', desc: 'Give up, grow up, look up, slow down, break down, let down. Phrasal verbs with up and down in charts with Czech, exercises and a free worksheet.' },
  intro: 'Up often means higher or more: stand up, turn up the radio. Down often means lower or less: sit down, slow down. Many of these verbs have a second meaning that you have to learn: give up (stop), let down (disappoint).',
  czIntro: 'Up často znamená nahoru nebo víc: stand up, turn up the radio. Down často znamená dolů nebo míň: sit down, slow down. Mnoho z nich má ale druhý význam, který se musíš naučit: give up (vzdát, přestat), let down (zklamat).',
  chart: ({ czs, tbl, pic, photoGrid }) => `<h2>Up and down: the easy ones</h2>${czs('Nahoru a dolů: ta snadná')}
${pic('up-down')}
${tbl(['up', 'down'], [
    ['<b>stand up</b> <span lang="cs">(postavit se)</span>', '<b>sit down, lie down</b> <span lang="cs">(sednout, lehnout si)</span>'],
    ['<b>pick up</b> <span lang="cs">(zvednout)</span>', '<b>put down</b> <span lang="cs">(položit)</span>'],
    ['<b>turn up</b> <span lang="cs">(zesílit)</span>', '<b>turn down</b> <span lang="cs">(ztlumit)</span>'],
    ['<b>put up</b> a picture <span lang="cs">(pověsit)</span>', '<b>take down</b> a picture <span lang="cs">(sundat)</span>'],
  ])}
<h2>Down = less, or the end</h2>${czs('Down = méně, nebo konec')}
${tbl(['Verb', 'Czech', 'Example'], [
    ['<b>slow down</b>', '<span lang="cs">zpomalit</span>', '<b>Slow down</b>, please.'],
    ['<b>calm down</b>', '<span lang="cs">uklidnit se</span>', '<b>Calm down</b>. It’s only a game.'],
    ['<b>cut down on</b>', '<span lang="cs">omezit</span>', 'I must <b>cut down on</b> sugar.'],
    ['<b>break down</b>', '<span lang="cs">porouchat se</span>', 'Our bus <b>broke down</b>.'],
    ['<b>close down</b>', '<span lang="cs">skončit (obchod)</span>', 'The cinema <b>closed down</b>.'],
    ['<b>burn down</b>', '<span lang="cs">vyhořet</span>', 'The old barn <b>burned down</b>.'],
    ['<b>knock down</b>', '<span lang="cs">zbourat; srazit</span>', 'They <b>knocked down</b> the wall.'],
  ])}
<h2>Down: people and paper</h2>${czs('Down: lidé a papír')}
${tbl(['Verb', 'Czech', 'Example'], [
    ['<b>let somebody down</b>', '<span lang="cs">zklamat</span>', 'Don’t <b>let</b> me <b>down</b>!'],
    ['<b>turn down</b>', '<span lang="cs">odmítnout</span>', 'She <b>turned down</b> the job.'],
    ['<b>write down</b>', '<span lang="cs">zapsat si</span>', '<b>Write</b> the number <b>down</b>.'],
  ])}
${photoGrid([
  ['party', 'Friends sing with a guitar at a table outside', 'She <b>made up</b> a song.', 'Vymyslela písničku.'],
  ['station', 'Trains at a big station', 'I <b>ended up</b> at the wrong station.', 'Skončil jsem na špatném nádraží.'],
  ['museum', 'A woman looks at paintings on a wall', 'They <b>put up</b> new pictures.', 'Pověsili nové obrazy.'],
])}
<h2>Up: life, start, stop</h2>${czs('Up: život, začátek, konec')}
${tbl(['Verb', 'Czech', 'Example'], [
    ['<b>grow up</b>', '<span lang="cs">vyrůst</span>', 'I <b>grew up</b> in Zlín.'],
    ['<b>bring up</b>', '<span lang="cs">vychovat</span>', 'Her aunt <b>brought</b> her <b>up</b>.'],
    ['<b>take up</b>', '<span lang="cs">začít s koníčkem</span>', 'He <b>took up</b> chess.'],
    ['<b>set up</b>', '<span lang="cs">založit</span>', 'They <b>set up</b> a small firm.'],
    ['<b>give up</b>', '<span lang="cs">vzdát; přestat</span>', 'He <b>gave up</b> smoking.'],
    ['<b>end up</b>', '<span lang="cs">skončit (někde, nějak)</span>', 'We <b>ended up</b> at home.'],
    ['<b>turn up, show up</b>', '<span lang="cs">objevit se</span>', 'Only two people <b>turned up</b>.'],
  ])}
<p>After give up and end up use -ing: She gave up <b>smoking</b>. We ended up <b>walking</b>.</p>${czs('Po give up a end up je -ing: She gave up smoking. We ended up walking.')}
<h2>Up: words, ideas, things</h2>${czs('Up: slova, nápady, věci')}
${tbl(['Verb', 'Czech', 'Example'], [
    ['<b>look up</b>', '<span lang="cs">vyhledat (slovo)</span>', '<b>Look</b> it <b>up</b> online.'],
    ['<b>make up</b>', '<span lang="cs">vymyslet si</span>', 'He <b>made up</b> the story.'],
    ['<b>come up with</b>', '<span lang="cs">přijít s nápadem</span>', 'She <b>came up with</b> a plan.'],
    ['<b>tidy up, clean up</b>', '<span lang="cs">uklidit</span>', 'Let’s <b>tidy up</b>.'],
    ['<b>use up</b>', '<span lang="cs">spotřebovat všechno</span>', 'We’ve <b>used up</b> the eggs.'],
    ['<b>do up</b>', '<span lang="cs">zapnout si; opravit</span>', '<b>Do up</b> your coat.'],
    ['<b>hold up</b>', '<span lang="cs">zdržet</span>', 'Sorry, I was <b>held up</b>.'],
    ['<b>mix up</b>', '<span lang="cs">splést si</span>', 'I always <b>mix up</b> the twins.'],
  ])}
<h2>Three words: up with, up for</h2>${czs('Tři slova: up with, up for')}
${tbl(['Verb', 'Czech', 'Example'], [
    ['<b>put up with</b>', '<span lang="cs">snášet</span>', 'I can’t <b>put up with</b> it.'],
    ['<b>keep up with</b>', '<span lang="cs">stačit někomu</span>', 'I can’t <b>keep up with</b> you.'],
    ['<b>catch up with</b>', '<span lang="cs">dohnat</span>', 'I’ll <b>catch up with</b> you.'],
    ['<b>save up for</b>', '<span lang="cs">šetřit na</span>', 'She’s <b>saving up for</b> a car.'],
    ['<b>split up with</b>', '<span lang="cs">rozejít se s</span>', 'He <b>split up with</b> Jana.'],
  ])}
<p><b>It, them, me</b> go in the middle: Pick <b>it</b> up. Turn <b>it</b> down. But the three-word verbs stay together: put up with <b>it</b>.</p>${czs('It, them, me patří doprostřed: Pick it up. Turn it down. Slovesa ze tří slov ale zůstávají pohromadě: put up with it.')}`,
  steps: [
    ['1. Zkus nahoru a dolů, víc a míň', ['Turn up = zesílit. Slow down = zpomalit.']],
    ['2. Nejde to? Uč se ve větě', ['He gave up smoking. Don’t let me down.']],
    ['3. It a them doprostřed', ['Pick it up. Write them down.']],
    ['4. Tři slova nerozděluj', ['put up with it, keep up with them, save up for it.']],
  ],
  faq: [
    ['What does turn up mean?', 'Turn something up = make it louder or hotter. Somebody turns up = they come.', 'Co znamená turn up?', 'Turn something up = zesílit, přidat teplo. Somebody turns up = objeví se, přijde.'],
    ['What is the difference between grow up and bring up?', 'You grow up by yourself: I grew up in Zlín. Your parents bring you up: They brought me up.', 'Jaký je rozdíl mezi grow up a bring up?', 'Grow up = vyrůst: I grew up in Zlín. Bring up = vychovat: my parents brought me up.'],
    ['Is it break down or break up?', 'A car breaks down. A couple breaks up (or splits up).', 'Break down, nebo break up?', 'Auto se porouchá: breaks down. Pár se rozejde: breaks up nebo splits up.'],
  ],
  mistakes: ['Pick up it → Pick it up', 'I growed up → I grew up', 'He gave up to smoke → He gave up smoking', 'I can’t put up the noise → I can’t put up with the noise', 'My car broke → My car broke down', 'Slow you down! → Slow down!'],
  links: ['Phrasal verbs', 'Phrasal verbs: in, out', 'Phrasal verbs: on, off', 'Phrasal verbs: away, back'],
  glyph: (Y) => `<path d="M12 27V9M7 14l5-5 5 5"/><path d="M24 9v18M19 22l5 5 5-5" stroke="${Y}"/>`,
  worksheet: { gapHead: 'Write up or down.', rule: 'up = higher or more, down = lower or less. give up = stop, grow up = become an adult, let down = disappoint. it goes in the middle: Pick it up.',
    gaps: [['The music is too loud. Turn it ___.', 'A2'], ['I get ___ at six every day.', 'A2'], ['I don’t know this word. I’ll look it ___.', 'B1'], ['Our car broke ___ on the way.', 'B1'], ['He grew ___ in a big city.', 'B1'], ['Please write ___ my address.', 'A2']],
    choices: [['Your pen is on the floor. ___.', ['Pick it up', 'Pick up it', 'Pick it'], 'A2'], ['She gave up ___.', ['smoking', 'to smoke', 'smoke'], 'B1'], ['You promised! Don’t ___ me down.', ['let', 'write', 'close'], 'B1'], ['I can’t put up ___ this noise.', ['with', 'for', 'of'], 'B1'], ['It isn’t true. He ___ it up.', ['made', 'took', 'gave'], 'B1']] },
};
