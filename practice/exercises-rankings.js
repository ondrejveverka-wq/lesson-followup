/* Pack "Rankings: first, second, third" (A2–B1): ordinal numbers through your favourite sport, film or series.
   The race and film tables are made up for the exercises. Idea from Ondřej's lesson with a cyclist: "Who is fourth?"
   Added 9 Dec 2026. */
(function () {
const P = { level: 'A2', pack: 'Rankings: first, second, third', area: 'vocab', tags: ['numbers', 'ordinal numbers', 'rankings', 'sport', 'speaking'] };
const RACE = 'Race results: 1 Marco (Team Blue) · 2 Jonas (Team Red) · 3 Pavel (Team Blue) · 4 Sam (Team Green) · 5 Leo (Team Red) · 6 Dan (Team Green) · 7 Tim (Team Blue) · 8 Ivan (Team Red). Team ranking: 1 Team Blue · 2 Team Red · 3 Team Green.';
const FILMS = 'Top films of the year (a made-up list): 1 The Last Train · 2 Blue Harbour · 3 Midnight Kitchen · 4 The Quiet Giant · 5 Summer in Brno · 6 Paper Moon.';
const ADD = {
  'rank-ordinals-match': Object.assign({}, P, {
    type: 'match', title: 'Numbers in order: 1st, 2nd, 3rd…',
    description: 'Match the short form with the word.',
    instructions: 'Tap a number, then tap the same number in words.',
    pairs: [['1st', 'first'], ['2nd', 'second'], ['3rd', 'third'], ['4th', 'fourth'], ['5th', 'fifth'], ['8th', 'eighth'], ['9th', 'ninth'], ['12th', 'twelfth']],
    rule: { en: ['Ordinal numbers show the order: first, second, third. From 4 you add -th: fourth, fifth, sixth.', 'Watch out: fifth, eighth, ninth, twelfth.'], cz: ['Řadové číslovky (první, druhý, třetí): first, second, third. Od čtyř přidáš -th.', 'Pozor na pravopis: fifth, eighth, ninth, twelfth.'] },
  }),
  'rank-ordinals-gap': Object.assign({}, P, {
    type: 'gap', title: 'First, second, third: complete the sentence',
    description: 'Write the number in words.',
    instructions: 'Type the number as a word and press Enter.',
    items: [
      { text: 'Anna won the race. She is ___.', answer: ['first'], hint: '1st' },
      { text: 'Tom came right after Anna. He is ___.', answer: ['second'], hint: '2nd' },
      { text: 'Only two people were faster than me. I am ___.', answer: ['third'], hint: '3rd' },
      { text: 'There are three medals, so the ___ runner gets no medal.', answer: ['fourth'], hint: '4th' },
      { text: 'January is the ___ month of the year.', answer: ['first'], hint: '1st' },
      { text: 'December is the ___ month of the year.', answer: ['twelfth'], hint: '12th' },
      { text: 'Friday is the ___ working day of the week.', answer: ['fifth'], hint: '5th' },
      { text: 'Brno is the ___ biggest city in the Czech Republic. Prague is bigger.', answer: ['second'], hint: '2nd' },
      { text: 'My birthday is on the ___ of September. (9/9)', answer: ['ninth'], hint: '9th' },
    ],
  }),
  'rank-race-quiz': Object.assign({}, P, {
    type: 'quiz', level: 'B1', title: 'Who is fourth? Race and team ranking',
    description: 'Read the results. One rider can be fourth while his team is third.',
    instructions: 'Look at the results in each question. Choose the right answer.',
    items: [
      { q: RACE + ' Who is fourth?', options: ['Sam', 'Pavel', 'Leo'], answer: 0, explain: 'Sam is fourth.' },
      { q: RACE + ' Who is second?', options: ['Pavel', 'Jonas', 'Marco'], answer: 1, explain: 'Jonas is second.' },
      { q: RACE + ' Sam is fourth, but his team is ___ in the team ranking.', options: ['first', 'second', 'third'], answer: 2, explain: 'Team Green is third.' },
      { q: RACE + ' Marco won. Which team is he in?', options: ['Team Red', 'Team Blue', 'Team Green'], answer: 1, explain: 'Marco is in Team Blue, the first team.' },
      { q: RACE + ' Leo finished after Sam and before Dan. Which place is Leo?', options: ['sixth', 'fifth', 'fourth'], answer: 1, explain: 'Leo is fifth.' },
      { q: RACE + ' Which team has a rider in second place?', options: ['Team Blue', 'Team Green', 'Team Red'], answer: 2, explain: 'Jonas, in second place, is in Team Red.' },
      { q: RACE + ' Who is seventh?', options: ['Dan', 'Tim', 'Ivan'], answer: 1, explain: 'Tim is seventh.' },
      { q: RACE + ' Ivan is the last rider. Which place is he?', options: ['eighth', 'seventh', 'ninth'], answer: 0, explain: 'Ivan is eighth.' },
    ],
  }),
  'rank-films-quiz': Object.assign({}, P, {
    type: 'quiz', title: 'Favourite films: read the list',
    description: 'A made-up list of the top films. Find the right number.',
    instructions: 'Look at the list in each question. Choose the right answer.',
    items: [
      { q: FILMS + ' Which film is second?', options: ['Midnight Kitchen', 'Blue Harbour', 'The Last Train'], answer: 1, explain: 'Blue Harbour is second.' },
      { q: FILMS + ' Which film is first?', options: ['Paper Moon', 'The Quiet Giant', 'The Last Train'], answer: 2, explain: 'The Last Train is first.' },
      { q: FILMS + ' Which film is fifth?', options: ['Summer in Brno', 'The Quiet Giant', 'Paper Moon'], answer: 0, explain: 'Summer in Brno is fifth.' },
      { q: FILMS + ' “Midnight Kitchen” is ___.', options: ['second', 'fourth', 'third'], answer: 2, explain: 'Midnight Kitchen is third.' },
      { q: FILMS + ' “The Quiet Giant” is ___.', options: ['fourth', 'fifth', 'third'], answer: 0, explain: 'The Quiet Giant is fourth.' },
      { q: FILMS + ' “Paper Moon” is ___.', options: ['fifth', 'sixth', 'fourth'], answer: 1, explain: 'Paper Moon is sixth, the last film on the list.' },
    ],
  }),
  'rank-write': Object.assign({}, P, {
    type: 'write', title: 'Write: who is in which place?',
    description: 'Turn the cue into a sentence with first, second, third…',
    instructions: 'Write a whole sentence. Example: Luca / 1st / the race → Luca is first in the race.',
    items: [
      { sign: '+', prompt: 'Luca / 1st / the race', answer: ['Luca is first in the race.', 'Luca is first.'] },
      { sign: '+', prompt: 'Eva / 2nd / the quiz', answer: ['Eva is second in the quiz.', 'Eva is second.'] },
      { sign: '+', prompt: 'my team / 3rd / the league', answer: ['My team is third in the league.', 'My team is third.'] },
      { sign: '+', prompt: 'Sam / 4th / the race', answer: ['Sam is fourth in the race.', 'Sam is fourth.'] },
      { sign: '-', prompt: 'Jonas / 1st / the race', answer: ["Jonas isn't first in the race.", 'Jonas is not first in the race.', "Jonas isn't first.", 'Jonas is not first.'] },
      { sign: '?', prompt: 'who / 3rd', answer: ['Who is third?'] },
      { sign: '?', prompt: 'who / 5th / the list', answer: ['Who is fifth in the list?', 'Who is fifth on the list?', 'Who is fifth?'] },
      { sign: '+', prompt: 'my favourite film / 2nd / the list', answer: ['My favourite film is second in the list.', 'My favourite film is second on the list.', 'My favourite film is second.'] },
    ],
  }),
  'rank-speak': Object.assign({}, P, {
    level: 'B1', type: 'speak', title: 'Your favourite thing: who is number one?',
    description: 'Talk about your favourite sport, film or series and the ranking in it.',
    instructions: 'Read the question and answer out loud in full sentences. Then look at a possible answer. Try it again with another favourite thing.',
    prompts: [
      ['What is your favourite sport? Who is first in it at the moment?', 'My favourite sport is cycling. At the moment I think the best rider is first in the ranking, but I am not sure about the other places.', 'my favourite sport is… · at the moment · I am not sure'],
      ['Who is second, third and fourth? Which of them do you like?', 'I think the second is a young rider, and the third and fourth are from the same team. I like the fourth, because he always attacks.', 'I think… is second · from the same team · because'],
      ['What is your favourite film? Where is it in your own top five?', 'My favourite film is number one in my top five. Number two is a comedy and number three is an old black and white film.', 'in my top five · number one · it is my…'],
      ['What is your favourite series? What would your top three be?', 'My first is a crime series from Sweden. Second is a comedy, third is a series about cooking.', 'my first… · second is… · third is…'],
      ['Is the first one always the best? Think about a team, a film or a song.', 'No, not always. In sport the first rider can be the fastest, but the team in second place can be better together.', 'not always · the best · in second place'],
      ['Your friend says the first film on a list is always the best. Do you agree?', 'I disagree. Lists show what many people like, but my favourite film is only fifth on the list.', 'I disagree · it depends · on the list'],
    ],
    ask: 'Choose your favourite sport. Look up the ranking on the internet and ask your teacher: “Who is fourth? Which team is he in?”',
  }),
  'rank-wheel': Object.assign({}, P, {
    level: 'B1', type: 'wheel', title: 'Spin: your top three',
    description: 'Spin the wheel and talk for one minute about your own ranking.',
    instructions: 'Spin the wheel. Say your first, second and third, and why.',
    items: ['Your top three sports to watch', 'Your top three films', 'Your top three series', 'Your top three songs', 'Your top three places to travel to', 'Your top three foods', 'Your top three apps', 'Your top three teachers or coaches'],
  }),
};
Object.assign(window.EXERCISES = window.EXERCISES || {}, ADD);
})();
