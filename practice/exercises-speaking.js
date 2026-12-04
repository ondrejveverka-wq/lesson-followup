/* Speaking prompts: a question, ideas if you need them, then one possible answer.
   Written for the site (not from a lesson pack). Added 4 Dec 2026.
   Format: prompts: [question, possible answer, ideas (optional)] */
(function () {
const ADD = {
  'speak-about-me-a1': {
    type: 'speak', level: 'A1', pack: 'Speaking prompts',
    title: 'Talk about you',
    description: 'Easy questions about you. Answer in a full sentence.',
    instructions: 'Read the question. Answer out loud in a full sentence. Then show a possible answer.',
    prompts: [
      ['Where are you from?', "I'm from the Czech Republic. I live in Brno.", 'I\'m from… · I live in…'],
      ['What do you do?', "I'm a nurse. I work in a hospital.", "I'm a… · I work in/at…"],
      ['What do you do in the evening?', 'I usually cook dinner and watch TV.', 'usually · often · cook · read · watch'],
      ['Do you have any brothers or sisters?', 'Yes, I have one brother. He is 30.', 'I have… · I don\'t have…'],
      ['What is your favourite food?', 'My favourite food is pizza.', 'My favourite food is…'],
      ['What do you like doing at the weekend?', 'I like walking in the park with my dog.', 'I like + -ing'],
      ['What time do you get up?', 'I get up at seven o\'clock.', 'at … o\'clock · at half past…'],
      ['How do you go to work or school?', 'I go by tram. It takes twenty minutes.', 'by bus/tram/car · on foot'],
    ],
  },
  'speak-everyday-a2': {
    type: 'speak', level: 'A2', pack: 'Speaking prompts',
    title: 'Everyday questions',
    description: 'Talk about your day, the past and your plans.',
    instructions: 'Answer out loud. Try to say two sentences. Then show a possible answer.',
    prompts: [
      ['What did you do last weekend?', 'I visited my parents. We had lunch and went for a walk.', 'past simple: went · had · visited'],
      ['What are you going to do this evening?', "I'm going to cook pasta and call my friend.", "I'm going to…"],
      ['Describe your home.', 'I live in a small flat. It has two rooms and a big kitchen.', 'It has… · There is/are…'],
      ['What was your last holiday like?', 'It was great. We went to Croatia and swam in the sea every day.', 'It was… · We went to…'],
      ['What do you usually have for breakfast?', 'I usually have coffee and a roll with cheese.', 'usually · always · sometimes'],
      ['Tell me about a friend.', 'My friend Eva is funny and kind. We met at school.', 'He/she is… · We met…'],
      ['What did you do yesterday after work?', 'I went shopping and then I watched a film.', 'first · then · after that'],
      ['What would you like to learn?', "I'd like to learn to play the guitar.", "I'd like to…"],
    ],
  },
  'speak-opinions-b1': {
    type: 'speak', level: 'B1', pack: 'Speaking prompts',
    title: 'Give your opinion',
    description: 'Say what you think and give a reason.',
    instructions: 'Give your opinion and one reason. Use "I think…", "because…", "for example…".',
    prompts: [
      ['Is it better to live in a city or in the country?', 'I think the city is better for young people, because there are more jobs and things to do. But for families the country is calmer.', 'I think… because… · On the other hand…'],
      ['Should children have a phone at school?', "I don't think so. They can't concentrate, and they talk less to each other.", 'I don\'t think… · In my opinion…'],
      ['Is it important to learn English today?', 'Yes, I think it is. You need it for work, travel and the internet.', 'You need it for… · It helps you…'],
      ['What makes a good teacher?', 'A good teacher is patient and explains things clearly. They also make lessons fun.', 'patient · clear · fair · fun'],
      ['Would you prefer to work from home or in an office?', "I'd prefer to work from home two days a week. I can focus better, but I miss my colleagues.", "I'd prefer… · but…"],
      ['Is social media good or bad for us?', "It's both. It helps us stay in touch, but people spend too much time on it.", "It's both… · too much time"],
      ['What would you change in your town?', "I'd make more cycle paths and fewer car parks in the centre.", "I'd make/build… · more/fewer…"],
      ['Is it better to travel alone or with friends?', 'With friends it is more fun, but alone you meet more new people.', 'more fun · more freedom · meet people'],
    ],
  },
  'speak-stories-b1': {
    type: 'speak', level: 'B1', pack: 'Speaking prompts',
    title: 'Tell a short story',
    description: 'Talk about something that happened to you.',
    instructions: 'Tell a short story: when, where, what happened, how you felt. Use past simple and past continuous.',
    prompts: [
      ['Tell me about a time you got lost.', 'Last summer I was walking in Rome when my phone died. I got lost for an hour, but a kind woman helped me find my hotel.', 'I was walking when… · in the end'],
      ['Describe the best day of your last year.', 'The best day was my sister\'s wedding. The weather was perfect and we danced all night.', 'The best day was… · because…'],
      ['Tell me about a mistake you learned from.', 'Once I forgot to save a big report and lost a whole day of work. Now I save everything twice.', 'Once I… · Now I always…'],
      ['Tell me about a surprise you got.', 'For my birthday my friends organised a party at my flat. When I came home, everyone shouted "Surprise!"', 'When I came home… · I was so…'],
      ['Describe a funny thing that happened at work or school.', 'My colleague was presenting to the boss when his cat walked across the keyboard on the video call.', 'was + -ing when…'],
      ['Tell me about a trip that went wrong.', 'Our flight was cancelled, so we had to sleep at the airport. In the end it was quite an adventure.', 'had to… · In the end…'],
    ],
  },
  'speak-discuss-b2': {
    type: 'speak', level: 'B2', pack: 'Speaking prompts',
    title: 'Discussion questions',
    description: 'Bigger questions. Give your view, a reason and an example.',
    instructions: 'Answer in 3 steps: your view, a reason, an example. Try one linking word: however, although, as a result.',
    prompts: [
      ['Should a four-day working week be normal?', 'I think it should, at least in office jobs. People would be less tired and more productive. For example, some companies in Iceland tried it and output stayed the same.', 'productive · burnout · however'],
      ['Will AI take more jobs than it creates?', "In the short term it may replace some routine jobs. However, it will also create new ones, as the internet did. What matters is retraining.", 'in the short term · retraining · as a result'],
      ['Is it fair that famous people earn so much?', "Not always. A top footballer earns more in a week than a nurse in years, although the nurse's job is arguably more important.", 'arguably · although · fair'],
      ['Should public transport be free?', "It would reduce traffic and pollution, but someone has to pay for it, so taxes would go up.", 'reduce · on the other hand · taxes'],
      ['How has the way people shop changed?', 'Most people buy online now. It is convenient, but small local shops are closing as a result.', 'convenient · as a result · local'],
      ['What is the best age to start learning a language?', 'Children pick up pronunciation more easily, but adults are better at understanding grammar and can learn fast if they are motivated.', 'pick up · motivated · whereas'],
    ],
  },
  'speak-c1-hypotheticals': {
    type: 'speak', level: 'C1', pack: 'Speaking prompts',
    title: 'What would you do if…?',
    description: 'Imagine and explain. Use advanced conditionals.',
    instructions: 'Answer with a hypothetical structure: If I were…, Had I known…, Supposing…, I\'d rather… Explain why.',
    prompts: [
      ['If you could live in any decade, which would you choose?', "I'd probably choose the 1990s. Had I been an adult then, I'd have seen the internet arrive without the pressure of social media.", "I'd probably… · Had I been…"],
      ['Supposing you were given a year off with full pay, what would you do?', "Supposing that happened, I'd spend half of it travelling slowly through South America and the other half learning to build furniture.", 'Supposing… · the other half'],
      ['What would the world be like if nobody could lie?', "It'd be brutally honest. Relationships might be healthier, although diplomacy and politics would probably fall apart overnight.", 'brutally · might · fall apart'],
      ['If you had to give up one technology forever, what would it be?', "I'd rather give up my car than my phone. I could manage with trams, whereas without a phone I'd be cut off from work.", "I'd rather… than… · whereas"],
      ['What would you have done differently at school?', "Looking back, I'd have taken languages more seriously. If I'd started earlier, I'd be fluent by now.", 'Looking back · mixed conditional'],
    ],
  },
};
Object.keys(ADD).forEach((k) => { ADD[k].area = 'other'; });
Object.assign(window.EXERCISES, ADD);
})();
