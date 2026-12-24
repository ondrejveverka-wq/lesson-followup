/* Upper-level standalone exercises B2 and C1 (24 Dec 2026): collocations, phrasal verbs, idioms, word formation, register, advanced grammar.
   All sentences written for this site. The first option of a quiz is NOT always the right one: `answer` is the index. */
(function () {
const Q = (q, options, answer, explain) => (explain ? { q, options, answer, explain } : { q, options, answer });
const ADD = {};
const add = (id, o) => { ADD[id] = Object.assign({ tags: ['B2/C1'] }, o); };

/* ---------- B2 ---------- */
add('b2-collocations-strong-heavy', { type: 'quiz', level: 'B2', pack: 'Collocations', area: 'vocab', title: 'Strong, heavy or high?', description: 'Which adjective goes with the noun?', instructions: 'Choose the word that sounds natural.', items: [
  Q('We had a ___ rain all night.', ['strong', 'heavy', 'high'], 1, 'heavy rain, heavy traffic, heavy smoker'),
  Q('She has a ___ accent.', ['heavy', 'strong', 'high'], 1, 'strong accent, strong coffee, strong wind'),
  Q('The shop has ___ prices.', ['strong', 'heavy', 'high'], 2, 'high prices, high temperature, high risk'),
  Q('There was ___ traffic on the motorway.', ['heavy', 'strong', 'high'], 0),
  Q('I like my coffee ___.', ['heavy', 'strong', 'high'], 1),
  Q('He is a ___ smoker.', ['strong', 'high', 'heavy'], 2),
  Q('She has very ___ opinions about politics.', ['heavy', 'strong', 'high'], 1),
  Q('The company has ___ competition.', ['heavy', 'strong', 'tall'], 1)] });
add('b2-collocations-make-take', { type: 'gap', level: 'B2', pack: 'Collocations', area: 'vocab', title: 'make, take, have or give?', description: 'The verb that goes with the noun.', instructions: 'Type make, take, have or give.', items: [
  { text: 'Could you ___ me a hand with these boxes?', answer: ['give', 'lend'], hint: 'help me' },
  { text: 'I need to ___ a decision by Friday.', answer: ['make'] },
  { text: 'Let\'s ___ a break for ten minutes.', answer: ['take', 'have'] },
  { text: 'She ___ a big impression on the manager.', answer: ['made'] },
  { text: 'Can I ___ a look at your report?', answer: ['have', 'take'] },
  { text: 'You should ___ advantage of this offer.', answer: ['take'] },
  { text: 'He ___ a speech at the wedding.', answer: ['gave', 'made'] },
  { text: 'Please ___ care of yourself.', answer: ['take'] }] });
add('b2-phrasal-work', { type: 'match', level: 'B2', pack: 'Phrasal verbs', area: 'vocab', title: 'Phrasal verbs at work', description: 'Match the phrasal verb with its meaning.', instructions: 'Tap a phrasal verb, then tap its meaning.', pairs: [['carry out', 'do a task or plan'], ['put off', 'move to a later time'], ['take on', 'accept more work'], ['come up with', 'think of an idea'], ['set up', 'start a business or system'], ['look into', 'investigate'], ['hand in', 'give to a boss or teacher'], ['run out of', 'have no more']] });
add('b2-phrasal-life', { type: 'match', level: 'B2', pack: 'Phrasal verbs', area: 'vocab', title: 'Phrasal verbs in life', description: 'Match the phrasal verb with its meaning.', instructions: 'Tap a phrasal verb, then tap its meaning.', pairs: [['get over', 'recover from'], ['fall out with', 'have an argument and stop being friends'], ['bring up', 'raise a child'], ['turn down', 'refuse'], ['give up', 'stop trying'], ['get along with', 'have a good relationship'], ['take after', 'look or behave like a parent'], ['break down', 'stop working']] });
add('b2-phrasal-quiz', { type: 'quiz', level: 'B2', pack: 'Phrasal verbs', area: 'vocab', title: 'Which phrasal verb?', description: 'Choose the verb that fits.', instructions: 'Tap the right phrasal verb.', items: [
  Q('The meeting was ___ until next week.', ['put off', 'put on', 'put up'], 0),
  Q('I\'m trying to ___ smoking.', ['give up', 'give in', 'give out'], 0),
  Q('Our car ___ on the motorway.', ['broke down', 'broke up', 'broke in'], 0),
  Q('She ___ her mother. They look the same.', ['takes after', 'takes over', 'takes off'], 0),
  Q('I can\'t ___ the noise any longer.', ['put up with', 'put away', 'put out'], 0),
  Q('They ___ a great plan for the party.', ['came up with', 'came across', 'came over'], 0),
  Q('We have ___ milk. Can you buy some?', ['run out of', 'run into', 'run over'], 0),
  Q('He ___ the job offer because the salary was low.', ['turned down', 'turned up', 'turned on'], 0)] });
add('b2-mixed-conditionals', { type: 'quiz', level: 'B2', pack: 'Conditionals', area: 'grammar', title: 'Mixed conditionals', description: 'Past cause, present result, and the other way round.', instructions: 'Choose the correct form.', items: [
  Q('If I had studied medicine, I ___ a doctor now.', ['would be', 'would have been', 'will be'], 0, 'Past condition, present result: if + past perfect, would + base.'),
  Q('If she were more careful, she ___ the vase.', ['wouldn\'t have broken', 'wouldn\'t break', 'won\'t break'], 0, 'Present character, past result.'),
  Q('If we had left earlier, we ___ here now.', ['would be', 'would have been', 'were'], 0),
  Q('If I weren\'t so tired, I ___ to the party yesterday.', ['would have gone', 'would go', 'will go'], 0),
  Q('If he ___ English, he wouldn\'t have got the job.', ['didn\'t speak', 'hadn\'t spoken', 'doesn\'t speak'], 0),
  Q('If I had saved more money, I ___ buy a house today.', ['could', 'could have', 'can'], 0),
  Q('If they ___ the map, they wouldn\'t be lost now.', ['had taken', 'took', 'would take'], 0),
  Q('She would be rich now if she ___ the offer.', ['had accepted', 'accepted', 'would accept'], 0)] });
add('b2-wish-if-only', { type: 'gap', level: 'B2', pack: 'Wishes', area: 'grammar', title: 'I wish and if only', description: 'Wishes about now and the past.', instructions: 'Write the verb in the right form.', items: [
  { text: 'I wish I ___ (have) more free time.', answer: ['had'], hint: 'now: past simple' },
  { text: 'I wish I ___ (study) harder last year.', answer: ['had studied'], hint: 'the past: past perfect' },
  { text: 'If only it ___ (stop) raining!', answer: ['would stop'], hint: 'a wish for change' },
  { text: 'She wishes she ___ (be) taller.', answer: ['were', 'was'] },
  { text: 'I wish you ___ (not / shout) at me.', answer: ['wouldn\'t shout', 'would not shout'], hint: 'annoying habit' },
  { text: 'If only I ___ (know) his number yesterday!', answer: ['had known'] },
  { text: 'We wish we ___ (live) near the sea.', answer: ['lived'] },
  { text: 'He wishes he ___ (not / say) that.', answer: ['hadn\'t said', 'had not said'] }] });
add('b2-reporting-passive', { type: 'write', level: 'B2', pack: 'Passive voice', area: 'grammar', title: 'It is said that… (reporting passive)', description: 'Rewrite with is said / is believed / is known.', instructions: 'Rewrite the sentence, starting with the word given.', items: [
  { prompt: 'People say that he is very rich. → He…', answer: ['He is said to be very rich.'] },
  { prompt: 'People believe that the house is 300 years old. → The house…', answer: ['The house is believed to be 300 years old.'] },
  { prompt: 'People know that she speaks five languages. → She…', answer: ['She is known to speak five languages.'] },
  { prompt: 'They say that the weather will get worse. → The weather…', answer: ['The weather is said to get worse.', 'The weather is said to be getting worse.'] },
  { prompt: 'People think that he left the country. → He…', answer: ['He is thought to have left the country.'] },
  { prompt: 'Everybody expects that the prices will rise. → The prices…', answer: ['The prices are expected to rise.'] }] });
add('b2-word-formation', { type: 'gap', level: 'B2', pack: 'Word formation', area: 'vocab', title: 'Word formation: noun, adjective, adverb', description: 'Change the word in capitals.', instructions: 'Write the correct form of the word in brackets.', items: [
  { text: 'We need a quick ___ to this problem. (SOLVE)', answer: ['solution'] },
  { text: 'She spoke very ___ about her job. (ENTHUSIASM)', answer: ['enthusiastically'] },
  { text: 'It was a very ___ decision. (WISDOM)', answer: ['wise'] },
  { text: 'His ___ made everyone laugh. (CREATE)', answer: ['creativity'] },
  { text: 'The ___ of the project was a surprise. (SUCCEED)', answer: ['success'] },
  { text: 'The hotel was ___ clean. (ABSOLUTE)', answer: ['absolutely'] },
  { text: 'There is a lot of ___ in the city centre. (POLLUTE)', answer: ['pollution'] },
  { text: 'This job is very ___. (STRESS)', answer: ['stressful'] }] });
add('b2-prepositions-adjectives', { type: 'quiz', level: 'B2', pack: 'Prepositions', area: 'grammar', title: 'Adjective + preposition', description: 'Which preposition follows?', instructions: 'Choose the correct preposition.', items: [
  Q('She is good ___ languages.', ['at', 'in', 'on'], 0),
  Q('I\'m not interested ___ football.', ['in', 'on', 'for'], 0),
  Q('They are very proud ___ their son.', ['of', 'for', 'about'], 0),
  Q('He is afraid ___ heights.', ['of', 'from', 'for'], 0),
  Q('She is jealous ___ her sister.', ['of', 'from', 'with'], 0),
  Q('We are fed up ___ the noise.', ['with', 'of', 'from'], 0),
  Q('I\'m responsible ___ the budget.', ['for', 'of', 'on'], 0),
  Q('He is different ___ his brother.', ['from', 'of', 'with'], 0, 'different from (or different to in British English)')] });
add('b2-reported-questions', { type: 'write', level: 'B2', pack: 'Reported speech', area: 'grammar', title: 'Reported questions', description: 'Change the question into reported speech.', instructions: 'Write the sentence in reported speech. Start with the words given.', items: [
  { prompt: '"Where do you live?" She asked me…', answer: ['She asked me where I lived.'] },
  { prompt: '"Are you tired?" He asked her…', answer: ['He asked her if she was tired.', 'He asked her whether she was tired.'] },
  { prompt: '"What time does the film start?" I asked…', answer: ['I asked what time the film started.'] },
  { prompt: '"Have you seen my keys?" She asked me…', answer: ['She asked me if I had seen her keys.', 'She asked me whether I had seen her keys.'] },
  { prompt: '"Why did you leave?" He wanted to know…', answer: ['He wanted to know why I had left.', 'He wanted to know why I left.'] },
  { prompt: '"Can you help me?" She asked him…', answer: ['She asked him if he could help her.', 'She asked him whether he could help her.'] }] });
add('b2-relative-clauses', { type: 'quiz', level: 'B2', pack: 'Relative clauses', area: 'grammar', title: 'Relative clauses: who, which, whose, where', description: 'Choose the relative pronoun.', instructions: 'Tap the right word.', items: [
  Q('The man ___ lives next door is a pilot.', ['who', 'which', 'whose'], 0),
  Q('This is the book ___ I told you about.', ['which', 'who', 'where'], 0),
  Q('That is the woman ___ son plays for Sparta.', ['whose', 'who', 'which'], 0),
  Q('The town ___ I was born is small.', ['where', 'which', 'who'], 0),
  Q('My brother, ___ lives in Spain, is a chef.', ['who', 'that', 'whose'], 0, 'After a comma (extra information) we cannot use that.'),
  Q('Prague, ___ is the capital, has a million people.', ['which', 'that', 'what'], 0),
  Q('The car ___ engine broke is old.', ['whose', 'which', 'who'], 0),
  Q('Everything ___ he said was true.', ['that', 'what', 'who'], 0)] });
add('b2-register-sort', { type: 'sort', level: 'B2', pack: 'Register', area: 'vocab', title: 'Formal or informal?', description: 'Sort the phrases.', instructions: 'Tap a phrase, then tap the right box.', categories: [
  { name: 'Formal', items: ['I would be grateful if…', 'Please find attached…', 'I look forward to hearing from you.', 'Dear Sir or Madam,', 'I am writing to enquire about…'] },
  { name: 'Informal', items: ['Hi there!', 'Thanks a lot!', 'Got to go, bye!', 'Sorry I missed you.', 'Can you send it over?'] }] });
add('b2-email-phrases', { type: 'sort', level: 'B2', pack: 'Business English', area: 'other', title: 'Email phrases: start, ask, end', description: 'Where does each phrase belong in an email?', instructions: 'Tap a phrase, then tap the right box.', categories: [
  { name: 'Opening', items: ['Thank you for your email.', 'I am writing to follow up.', 'I hope you are well.'] },
  { name: 'Asking', items: ['Could you please send me the file?', 'Would it be possible to meet on Friday?', 'Could you let me know by Monday?'] },
  { name: 'Closing', items: ['Please do not hesitate to contact me.', 'Best regards,', 'I look forward to your reply.'] }] });
add('b2-health-vocab', { type: 'match', level: 'B2', pack: 'Health', area: 'vocab', title: 'Health and the body: words', description: 'Match the word with its meaning.', instructions: 'Tap a word, then tap its meaning.', pairs: [['symptom', 'a sign that you are ill'], ['prescription', 'a doctor\'s paper for medicine'], ['allergy', 'a bad reaction to food or pollen'], ['injury', 'damage to the body'], ['recovery', 'getting well again'], ['side effect', 'unwanted result of a drug'], ['check-up', 'a regular visit to a doctor'], ['cure', 'a treatment that makes you healthy']] });
add('b2-environment-vocab', { type: 'match', level: 'B2', pack: 'Environment', area: 'vocab', title: 'Environment: key words', description: 'Match the word with its meaning.', instructions: 'Tap a word, then tap its meaning.', pairs: [['emissions', 'gases sent into the air'], ['renewable', 'can be used again and again, like wind'], ['landfill', 'a place where rubbish is buried'], ['drought', 'a long time with no rain'], ['endangered', 'in danger of dying out'], ['recycle', 'make new things from old ones'], ['sustainable', 'not harming the future'], ['habitat', 'the natural home of an animal']] });
add('b2-used-to-get-used-to', { type: 'quiz', level: 'B2', pack: 'Used to', area: 'grammar', title: 'used to, be used to, get used to', description: 'Three different meanings.', instructions: 'Choose the correct form.', items: [
  Q('I ___ play the piano as a child. (past habit)', ['used to', 'am used to', 'get used to'], 0),
  Q('I\'m ___ getting up early. It\'s normal for me now.', ['used to', 'use to', 'getting used'], 0),
  Q('It took me a month to ___ the cold weather.', ['get used to', 'used to', 'be use to'], 0),
  Q('She didn\'t ___ like coffee.', ['use to', 'used to', 'be used to'], 0),
  Q('We are not used to ___ so much.', ['walking', 'walk', 'walked'], 0, 'be used to + -ing'),
  Q('He\'s getting used to ___ in a big city.', ['living', 'live', 'lived'], 0),
  Q('Did you ___ live in Brno?', ['use to', 'used to', 'get used to'], 0),
  Q('I can\'t get used to ___ on the left.', ['driving', 'drive', 'drove'], 0)] });
add('b2-idioms-match', { type: 'match', level: 'B2', pack: 'Idioms', area: 'vocab', title: 'Everyday idioms', description: 'Match the idiom with its meaning.', instructions: 'Tap an idiom, then tap its meaning.', pairs: [['a piece of cake', 'very easy'], ['under the weather', 'a little ill'], ['break the ice', 'start a conversation'], ['once in a blue moon', 'very rarely'], ['hit the nail on the head', 'say exactly the right thing'], ['cost an arm and a leg', 'be very expensive'], ['spill the beans', 'tell a secret'], ['the last straw', 'the final problem that is too much']] });
add('b2-linking-quiz', { type: 'quiz', level: 'B2', pack: 'Linking words', area: 'grammar', title: 'although, despite, however, in spite of', description: 'Contrast words and their grammar.', instructions: 'Choose the correct word.', items: [
  Q('___ it was raining, we went out.', ['Although', 'Despite', 'However'], 0),
  Q('___ the rain, we went out.', ['Despite', 'Although', 'However'], 0),
  Q('It was cold. ___, we went swimming.', ['However', 'Although', 'Despite'], 0),
  Q('She passed ___ not studying much.', ['despite', 'although', 'however'], 0),
  Q('___ being tired, he kept working.', ['In spite of', 'Although', 'Whereas'], 0),
  Q('He likes tea, ___ his wife prefers coffee.', ['whereas', 'despite', 'however'], 0),
  Q('___ the fact that it was expensive, I bought it.', ['Despite', 'Although', 'However'], 0),
  Q('I liked the film. ___, the ending was weak.', ['However', 'Despite', 'Although'], 0)] });
add('b2-spot-the-error', { type: 'write', level: 'B2', pack: 'Mixed grammar', area: 'grammar', title: 'Spot and fix the error', description: 'Each sentence has one mistake.', instructions: 'Type the correct sentence.', items: [
  { prompt: 'I have been to Paris last year.', answer: ['I went to Paris last year.', 'I was in Paris last year.', 'I have been to Paris.'] },
  { prompt: 'She suggested me to take a taxi.', answer: ['She suggested that I take a taxi.', 'She suggested taking a taxi.', 'She suggested that I took a taxi.', 'She advised me to take a taxi.'] },
  { prompt: 'If I will see him, I will tell him.', answer: ['If I see him, I will tell him.', "If I see him, I'll tell him."] },
  { prompt: 'He is working here since March.', answer: ['He has been working here since March.', "He's been working here since March."] },
  { prompt: 'The police is looking for him.', answer: ['The police are looking for him.'] },
  { prompt: 'I am agree with you.', answer: ['I agree with you.'] },
  { prompt: 'Despite he was ill, he came.', answer: ['Despite being ill, he came.', 'Although he was ill, he came.', 'Despite the fact that he was ill, he came.', 'In spite of being ill, he came.'] },
  { prompt: 'She asked me where was the bank.', answer: ['She asked me where the bank was.'] }] });

/* ---------- C1 ---------- */
add('c1-inversion', { type: 'write', level: 'C1', pack: 'Advanced grammar', area: 'grammar', title: 'Inversion for emphasis', description: 'Start with the negative word.', instructions: 'Rewrite the sentence starting with the words given.', items: [
  { prompt: 'I have never seen such a mess. → Never…', answer: ['Never have I seen such a mess.'] },
  { prompt: 'She not only sang but also danced. → Not only…', answer: ['Not only did she sing but she also danced.', 'Not only did she sing, but she also danced.', 'Not only did she sing but also dance.'] },
  { prompt: 'We had hardly arrived when it started to rain. → Hardly…', answer: ['Hardly had we arrived when it started to rain.'] },
  { prompt: 'He rarely speaks in meetings. → Rarely…', answer: ['Rarely does he speak in meetings.'] },
  { prompt: 'You must not open this door under any circumstances. → Under no circumstances…', answer: ['Under no circumstances must you open this door.'] },
  { prompt: 'I realised only later that I was wrong. → Only later…', answer: ['Only later did I realise that I was wrong.'] },
  { prompt: 'If you should need help, call me. → Should…', answer: ['Should you need help, call me.'] },
  { prompt: 'If I had known, I would have come. → Had…', answer: ['Had I known, I would have come.'] }] });
add('c1-inversion-quiz', { type: 'quiz', level: 'C1', pack: 'Advanced grammar', area: 'grammar', title: 'Inversion: choose the right order', description: 'After a negative opening, the verb goes first.', instructions: 'Choose the correct sentence.', items: [
  Q('Which is correct?', ['Seldom do we eat out.', 'Seldom we eat out.', 'Seldom we do eat out.'], 0),
  Q('Which is correct?', ['Not until midnight did he leave.', 'Not until midnight he left.', 'Not until midnight he did leave.'], 0),
  Q('Which is correct?', ['No sooner had she sat down than the phone rang.', 'No sooner she had sat down than the phone rang.', 'No sooner had she sat down when the phone rang.'], 0),
  Q('Which is correct?', ['Little did they know about the plan.', 'Little they knew about the plan.', 'Little knew they about the plan.'], 0),
  Q('Which is correct?', ['At no time was the money in danger.', 'At no time the money was in danger.', 'At no time was in danger the money.'], 0),
  Q('Which is correct?', ['Only then did I understand.', 'Only then I understood.', 'Only then understood I.'], 0)] });
add('c1-cleft-sentences', { type: 'write', level: 'C1', pack: 'Advanced grammar', area: 'grammar', title: 'Cleft sentences: What I need is…', description: 'Give the sentence more emphasis.', instructions: 'Rewrite the sentence starting with the words given.', items: [
  { prompt: 'I need a holiday. → What I need…', answer: ['What I need is a holiday.'] },
  { prompt: 'Tom broke the window. → It was…', answer: ['It was Tom who broke the window.', 'It was Tom that broke the window.'] },
  { prompt: 'The noise annoys me. → What annoys…', answer: ['What annoys me is the noise.'] },
  { prompt: 'She lost her keys. → What she…', answer: ['What she lost was her keys.'] },
  { prompt: 'I met him in Rome. → It was in Rome…', answer: ['It was in Rome that I met him.', 'It was in Rome where I met him.'] },
  { prompt: 'We want more time. → All we…', answer: ['All we want is more time.'] }] });
add('c1-participle-clauses', { type: 'quiz', level: 'C1', pack: 'Advanced grammar', area: 'grammar', title: 'Participle clauses', description: 'Shorter, more formal sentences.', instructions: 'Choose the best way to complete the sentence.', items: [
  Q('___ the news, she called her mother.', ['Hearing', 'Heard', 'To hear'], 0),
  Q('___ by the noise, he woke up.', ['Disturbed', 'Disturbing', 'Having disturbed'], 0),
  Q('___ finished the report, he went home.', ['Having', 'Had', 'Being'], 0),
  Q('The man ___ next to me was asleep.', ['sitting', 'sat', 'to sit'], 0),
  Q('___ tired, she went to bed early.', ['Feeling', 'Felt', 'Having felt'], 0),
  Q('___ in 1850, the bridge is still used.', ['Built', 'Building', 'Having built'], 0)] });
add('c1-synonyms-nuance', { type: 'quiz', level: 'C1', pack: 'Vocabulary', area: 'vocab', title: 'Words with similar meanings', description: 'Choose the word with the right shade of meaning.', instructions: 'Tap the best word.', items: [
  Q('He was ___ to speak in public because he was shy.', ['reluctant', 'enthusiastic', 'eager'], 0, 'reluctant = not wanting to, but maybe doing it'),
  Q('The company made a ___ profit this year, much more than expected.', ['substantial', 'tiny', 'slight'], 0),
  Q('She gave a ___ answer, avoiding the real question.', ['vague', 'precise', 'blunt'], 0),
  Q('The new rule is ___ on all staff.', ['binding', 'tying', 'sticky'], 0),
  Q('His ___ remarks upset everyone.', ['tactless', 'tactical', 'tasteful'], 0),
  Q('The results were ___ with our earlier findings.', ['consistent', 'persistent', 'insistent'], 0),
  Q('It was a ___ hard decision.', ['notoriously', 'remarkably', 'thoroughly'], 1, 'remarkably = in a way that surprises people'),
  Q('There is a ___ difference between the two plans.', ['marked', 'marking', 'marker'], 0)] });
add('c1-collocations-match', { type: 'match', level: 'C1', pack: 'Collocations', area: 'vocab', title: 'Strong collocations', description: 'Match the verb with the noun it goes with.', instructions: 'Tap a verb, then tap the noun.', pairs: [['draw', 'a conclusion'], ['reach', 'a compromise'], ['meet', 'a deadline'], ['bear', 'a grudge'], ['raise', 'awareness'], ['pose', 'a threat'], ['seize', 'an opportunity'], ['shed', 'light on']] });
add('c1-hedging', { type: 'sort', level: 'C1', pack: 'Academic English', area: 'other', title: 'Strong or careful? Hedging language', description: 'Sort the claims.', instructions: 'Tap a sentence, then tap the right box.', categories: [
  { name: 'Careful (hedged)', items: ['This may suggest that prices will fall.', 'It seems likely that the plan will work.', 'The results tend to show a small effect.', 'Some people argue that it is unfair.'] },
  { name: 'Strong (certain)', items: ['This proves that prices will fall.', 'The plan will definitely work.', 'The results clearly show a huge effect.', 'Everybody knows it is unfair.'] }] });
add('c1-discourse-markers', { type: 'quiz', level: 'C1', pack: 'Discourse markers', area: 'grammar', title: 'Discourse markers', description: 'The little words that organise speech and writing.', instructions: 'Choose the best marker.', items: [
  Q('___, I would like to thank everyone for coming. (opening)', ['First of all', 'By the way', 'Anyway'], 0),
  Q('I forgot my wallet. ___, I left my phone at home too.', ['What is more', 'On the other hand', 'In contrast'], 0),
  Q('Prices are rising. ___, wages are staying the same.', ['Meanwhile', 'Therefore', 'For instance'], 0),
  Q('I am tired. ___, I will finish this report. (despite that)', ['Nevertheless', 'Furthermore', 'Similarly'], 0),
  Q('The plan is cheap. ___, it has one big weakness.', ['That said', 'In addition', 'Similarly'], 0),
  Q('___, the government should invest more in trains. (summing up)', ['All in all', 'For example', 'Firstly'], 0)] });
add('c1-formal-replacements', { type: 'match', level: 'C1', pack: 'Register', area: 'vocab', title: 'Informal to formal', description: 'Match the everyday word with a formal one.', instructions: 'Tap the everyday word, then the formal one.', pairs: [['get', 'obtain'], ['ask for', 'request'], ['show', 'demonstrate'], ['enough', 'sufficient'], ['buy', 'purchase'], ['start', 'commence'], ['help', 'assist'], ['need', 'require']] });
add('c1-phrasal-advanced', { type: 'match', level: 'C1', pack: 'Phrasal verbs', area: 'vocab', title: 'Advanced phrasal verbs', description: 'Match the phrasal verb with its meaning.', instructions: 'Tap a phrasal verb, then tap its meaning.', pairs: [['rule out', 'decide something is not possible'], ['phase out', 'stop using gradually'], ['bring about', 'cause something to happen'], ['draw on', 'use knowledge or experience'], ['follow up', 'do more about something'], ['back out', 'decide not to do what you agreed'], ['live up to', 'be as good as expected'], ['fall through', 'fail to happen']] });
add('c1-idioms', { type: 'match', level: 'C1', pack: 'Idioms', area: 'vocab', title: 'Idioms for work and opinions', description: 'Match the idiom with its meaning.', instructions: 'Tap an idiom, then tap its meaning.', pairs: [['the tip of the iceberg', 'a small visible part of a big problem'], ['drop the ball', 'make a mistake in a job'], ['back to square one', 'start again from the beginning'], ['on the same page', 'agreeing and understanding'], ['bite the bullet', 'do something difficult'], ['a double-edged sword', 'something with good and bad sides'], ['move the goalposts', 'change the rules unfairly'], ['read between the lines', 'find the hidden meaning']] });
add('c1-prefixes-sort', { type: 'sort', level: 'C1', pack: 'Word formation', area: 'vocab', title: 'Negative prefixes: un-, in-, im-, dis-', description: 'Which prefix makes the opposite?', instructions: 'Tap a word, then tap the right prefix.', categories: [
  { name: 'un-', items: ['usual', 'fair', 'clear', 'aware'] },
  { name: 'in- / im-', items: ['possible', 'direct', 'patient', 'formal'] },
  { name: 'dis-', items: ['agree', 'honest', 'appear', 'like'] }] });
add('c1-verb-noun-gap', { type: 'gap', level: 'C1', pack: 'Collocations', area: 'vocab', title: 'Formal collocations: fill the gap', description: 'The verb that goes with the noun.', instructions: 'Type the missing word.', items: [
  { text: 'The new law will ___ into effect in January.', answer: ['come', 'take', 'go'], hint: 'start to be valid' },
  { text: 'The government must ___ action immediately.', answer: ['take'] },
  { text: 'The study aims to ___ light on the problem.', answer: ['shed', 'throw'] },
  { text: 'She ___ a vital role in the project.', answer: ['played', 'plays'] },
  { text: 'We have ___ the decision to postpone the event.', answer: ['made', 'taken'] },
  { text: 'The firm ___ a loss of two million last year.', answer: ['made', 'suffered', 'reported', 'recorded'] },
  { text: 'Their offer is ___ consideration.', answer: ['under'] },
  { text: 'The talks ___ to a halt.', answer: ['came', 'ground'] }] });
add('c1-error-hunt', { type: 'write', level: 'C1', pack: 'Mixed grammar', area: 'grammar', title: 'Advanced error hunt', description: 'Each sentence has one mistake.', instructions: 'Type the correct sentence.', items: [
  { prompt: 'Not only he was late, but he also forgot the documents.', answer: ['Not only was he late, but he also forgot the documents.'] },
  { prompt: 'The research, which results were published last week, is controversial.', answer: ['The research, whose results were published last week, is controversial.'] },
  { prompt: 'Hardly he had sat down when the phone rang.', answer: ['Hardly had he sat down when the phone rang.'] },
  { prompt: 'The number of students are increasing.', answer: ['The number of students is increasing.'] },
  { prompt: 'I look forward to meet you.', answer: ['I look forward to meeting you.'] },
  { prompt: 'I would rather you don\'t smoke here.', answer: ["I would rather you didn't smoke here.", 'I would rather you did not smoke here.'] },
  { prompt: 'Had I know, I would have told you.', answer: ['Had I known, I would have told you.'] },
  { prompt: 'It is high time we are leaving.', answer: ['It is high time we left.', "It's high time we left."] }] });
add('c1-business-negotiation', { type: 'quiz', level: 'C1', pack: 'Business English', area: 'other', title: 'Negotiation language', description: 'Choose the most diplomatic phrase.', instructions: 'Tap the best phrase.', items: [
  Q('You disagree politely. You say:', ['I see where you are coming from, but…', 'That is wrong.', 'No way.'], 0),
  Q('You want a better price:', ['Is there any room for negotiation on the price?', 'Give me a discount.', 'Your price is too high.'], 0),
  Q('You need more time:', ['Would it be possible to extend the deadline?', 'We need more time.', 'The deadline is stupid.'], 0),
  Q('You accept an offer with a condition:', ['We could agree to that, provided that delivery is in May.', 'OK, but May.', 'Fine whatever.'], 0),
  Q('You want to summarise:', ['So, to sum up what we have agreed…', 'So, we agree.', 'That is all.'], 0),
  Q('You cannot agree:', ['I am afraid we are unable to accept those terms.', 'We don\'t want it.', 'No, thanks.'], 0)] });

Object.assign(window.EXERCISES, ADD);
})();
