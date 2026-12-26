/* Grammar topics that had too few exercises for their own page: present perfect continuous, past continuous, question tags.
   Written for the site, rules checked against Murphy's English Grammar in Use (own sentences). Added 24 Dec 2026. */
(function () {
const ADD = {
  /* ---------- Present perfect continuous ---------- */
  'ppc-how-long-gap': {
    type: 'gap', level: 'B1', pack: 'Present perfect continuous',
    title: 'How long have you been …? Fill the gap',
    description: 'Write the missing part of have / has been + -ing.',
    instructions: 'Use the verb in brackets and press Enter.',
    items: [
      { text: 'How long have you ___ (learn) English?', answer: ['been learning'] },
      { text: 'She has been ___ (wait) for the bus for twenty minutes.', answer: ['waiting'] },
      { text: 'Why are your hands dirty? I ___ (work) in the garden.', answer: ["have been working", "'ve been working"] },
      { text: 'It ___ (snow) since the morning. The roads are white.', answer: ['has been snowing', "'s been snowing"] },
      { text: 'We ___ (not / sleep) well recently.', answer: ["haven't been sleeping", 'have not been sleeping'] },
      { text: 'Tom ___ (play) tennis since he was eight.', answer: ['has been playing', "'s been playing"] },
    ],
  },
  'ppc-or-simple-quiz': {
    type: 'quiz', level: 'B1', pack: 'Present perfect continuous',
    title: 'Been doing or done?',
    description: 'The activity (continuous) or the result and the number (simple)?',
    items: [
      { q: 'Why are you so tired?', options: ['What have you been doing?', 'What have you done?', 'What did you do?'], answer: 0 },
      { q: 'She has been writing emails all morning. She ___ six so far.', options: ['has written', 'has been writing', 'writes'], answer: 0 },
      { q: 'Paul ___ for two hours and he is still working.', options: ['has been working', 'is working', 'works'], answer: 0 },
      { q: 'I ___ the book. Here, you can have it.', options: ['have finished', 'have been finishing', 'finish'], answer: 0 },
      { q: 'The ground is wet. It ___.', options: ['has been raining', 'is raining', 'rains'], answer: 0 },
      { q: 'How many emails ___ today?', options: ['have you written', 'have you been writing', 'are you writing'], answer: 0 },
    ],
  },
  'ppc-mistakes-circle': {
    type: 'circle', level: 'B1', pack: 'Present perfect continuous',
    title: 'Common mistakes: since and for',
    description: 'Choose the right form. A mistake many Czech speakers make.',
    instructions: 'Tap the right form.',
    items: [
      { text: 'I {have been living|am living|live} here since 2015.' },
      { text: 'How long {have you been learning|do you learn|are you learning} English?' },
      { text: 'She {has been working|is working|works} here for three years.' },
      { text: 'It {has been raining|is raining|rains} all day and it is still raining.' },
      { text: 'We {have been waiting|are waiting|waited} since seven o\u2019clock.' },
      { text: 'I {have known|have been knowing|am knowing} her for ten years.' },
    ],
  },

  /* ---------- Past continuous ---------- */
  'pastcont-form-gap': {
    type: 'gap', level: 'A2', pack: 'Past continuous',
    title: 'was / were + -ing: fill the gap',
    description: 'Write the past continuous of the verb in brackets.',
    instructions: 'Use the verb in brackets and press Enter.',
    items: [
      { text: 'At eight o\u2019clock last night I ___ (cook) dinner.', answer: ['was cooking'] },
      { text: 'They ___ (not / watch) TV. They were asleep.', answer: ["weren't watching", 'were not watching'] },
      { text: 'What were you ___ (do) at ten o\u2019clock?', answer: ['doing'] },
      { text: 'She ___ (talk) on the phone when I came in.', answer: ['was talking'] },
      { text: 'We ___ (play) football when it started to rain.', answer: ['were playing'] },
      { text: 'It ___ (rain) all morning, so we stayed at home.', answer: ['was raining'] },
    ],
  },
  'pastcont-interrupted-quiz': {
    type: 'quiz', level: 'A2', pack: 'Past continuous',
    title: 'In the middle of something',
    description: 'Past continuous for the longer action, past simple for the short one.',
    items: [
      { q: 'I ___ along the road when I saw Dan.', options: ['was walking', 'walked', 'am walking'], answer: 0 },
      { q: 'Kate ___ TV when we arrived.', options: ['was watching', 'watched', 'watches'], answer: 0 },
      { q: 'I ___ him in the park. He was sitting on the grass.', options: ['saw', 'was seeing', 'see'], answer: 0 },
      { q: 'While we ___ dinner, Matt phoned.', options: ['were having', 'had', 'have'], answer: 0 },
      { q: 'She ___ the answer, so she kept quiet.', options: ["didn't know", "wasn't knowing", "doesn't know"], answer: 0, explain: 'Verbs like know and want are not used in the continuous.' },
    ],
  },
  'pastcont-mistakes-circle': {
    type: 'circle', level: 'B1', pack: 'Past continuous',
    title: 'Common mistakes: was doing',
    description: 'Choose the right form. A mistake many Czech speakers make.',
    instructions: 'Tap the right form.',
    items: [
      { text: 'I {was reading|read|am reading} a book when you called.' },
      { text: 'They {weren\u2019t listening|not were listening|weren\u2019t listen} to the teacher.' },
      { text: 'What {were you doing|you were doing|did you doing} at nine o\u2019clock?' },
      { text: 'We {were having|had|have} dinner when the lights went out.' },
      { text: 'He {was driving|were driving|was drive} to work when he had an accident.' },
      { text: 'I {knew|was knowing|have been knowing} the answer, but I said nothing.' },
    ],
  },

  /* ---------- Question tags ---------- */
  'tags-a2-quiz': {
    type: 'quiz', level: 'A2', pack: 'Question tags',
    title: 'You are a teacher, aren\u2019t you?',
    description: 'A positive sentence gets a negative tag, a negative sentence a positive tag.',
    items: [
      { q: 'You are a teacher, ___?', options: ["aren't you", "don't you", 'are you'], answer: 0 },
      { q: "He doesn't smoke, ___?", options: ['does he', "doesn't he", 'is he'], answer: 0 },
      { q: 'They live in Prague, ___?', options: ["don't they", "aren't they", 'do they'], answer: 0 },
      { q: "She can't swim, ___?", options: ['can she', "can't she", 'does she'], answer: 0 },
      { q: 'We were late, ___?', options: ["weren't we", "didn't we", 'were we'], answer: 0 },
      { q: 'He will come, ___?', options: ["won't he", "doesn't he", 'will he'], answer: 0 },
    ],
  },
  'tags-a2-gap': {
    type: 'gap', level: 'A2', pack: 'Question tags',
    title: 'Question tags: write the tag',
    description: 'Write only the tag, for example: isn\'t it',
    items: [
      { text: 'You like pizza, ___?', answer: ["don't you", 'do not you'] },
      { text: "She isn't from Brno, ___?", answer: ['is she'] },
      { text: "They didn't call, ___?", answer: ['did they'] },
      { text: "He's a nurse, ___?", answer: ["isn't he"] },
      { text: 'We can park here, ___?', answer: ["can't we"] },
      { text: 'It was cold yesterday, ___?', answer: ["wasn't it"] },
    ],
  },
  'tags-special-quiz': {
    type: 'quiz', level: 'B2', pack: 'Question tags',
    title: 'Let\u2019s \u2026 shall we? Don\u2019t \u2026 will you?',
    description: 'The special cases of question tags.',
    items: [
      { q: 'Let\u2019s have a coffee, ___?', options: ['shall we', "don't we", 'will you'], answer: 0 },
      { q: 'Don\u2019t be late, ___?', options: ['will you', 'do you', 'shall we'], answer: 0 },
      { q: 'I\u2019m right, ___?', options: ["aren't I", "amn't I", "isn't I"], answer: 0 },
      { q: 'You couldn\u2019t do me a favour, ___?', options: ['could you', "couldn't you", 'did you'], answer: 0 },
      { q: 'There was a lot of traffic, ___?', options: ["wasn't there", "wasn't it", "didn't there"], answer: 0 },
      { q: 'Kate should pass the exam, ___?', options: ["shouldn't she", "doesn't she", "won't she"], answer: 0 },
    ],
  },
};
Object.keys(ADD).forEach((k) => { ADD[k].area = 'grammar'; });
Object.assign(window.EXERCISES, ADD);
})();
/* EXPLAIN-BEGIN: made by tools/explain-build.js. Do not edit. Short "why" lines for items without their own explain: [item number, English, Czech]. Applied by applyWhy() in app.js. */
window.EXPLAIN = Object.assign(window.EXPLAIN || {}, {"ps-he-gap":[[0,"He, she, it: add -s to the verb. Work becomes works.","On, ona, ono: ke slovesu přidej -s. Work se změní na works."],[1,"With I, you, we, they the verb stays the same. No -s.","S I, you, we, they se sloveso nemění. Bez -s."],[2,"After go, add -es: he goes.","Po go přidej -es: he goes."],[3,"Verbs ending in -ch add -es: watches.","Slovesa končící na -ch berou -es: watches."],[4,"A consonant + y becomes -ies: study, studies.","Souhláska + y se mění na -ies: study, studies."],[5,"We goes with I, you, they: no -s. We live.","We patří k I, you, they: bez -s. We live."],[6,"The shop is it, so the verb gets -s: opens.","The shop je it, takže sloveso dostane -s: opens."],[7,"Have is irregular: he has, not he haves.","Have je nepravidelné: he has, ne he haves."],[8,"My parents means they, so no -s: live.","My parents je they, takže bez -s: live."],[9,"Our dog is it, so add -s: sleeps.","Our dog je it, takže přidej -s: sleeps."]],"ps-dodoes-quiz":[[0,"With you we use do in questions: Do you like...?","S you se v otázce používá do: Do you like...?"],[1,"With she we use does: Does she work...? The verb stays work.","S she se používá does: Does she work...? Sloveso zůstává work."],[2,"With he we make a negative with doesn't + the base verb.","S he se záporná věta tvoří doesn't + základní tvar slovesa."],[4,"They takes do, not does. The verb after it stays the same.","They se pojí s do, ne does. Sloveso za ním se nemění."],[5,"With I the negative is don't: I don't understand.","S I je záporná forma don't: I don't understand."],[6,"The film is it, so use does: What time does the film start?","The film je it, proto does: What time does the film start?"],[7,"My son is he, so the negative is doesn't.","My son je he, proto záporné doesn't."],[8,"After doesn't use the base verb: doesn't have, not doesn't has.","Po doesn't následuje základní tvar: doesn't have, ne doesn't has."],[9,"A short answer repeats the helper verb: Yes, I do.","Krátká odpověď opakuje pomocné sloveso: Yes, I do."]],"superlative-gap":[[0,"The superlative of a short adjective is the + -est: the highest.","Superlativ krátkého přídavného jména je the + -est: the highest."],[1,"A long adjective uses the most + adjective: the most interesting.","Dlouhé přídavné jméno tvoří superlativ the most + přídavné jméno: the most interesting."],[2,"Than means comparing two things: use the -er form, younger.","Than znamená porovnání dvou věcí: tvar na -er, younger."],[3,"Hot doubles the t before -est: the hottest.","Hot zdvojí t před -est: the hottest."],[4,"Comfortable is long, so use more + adjective + than.","Comfortable je dlouhé, proto more + přídavné jméno + than."],[5,"Good is irregular: good, better, the best.","Good je nepravidelné: good, better, the best."]],"be-do-quiz-a1":[[4,"Use is to describe where she is from. No other verb follows.","Is použij, když říkáš, odkud je. Žádné jiné sloveso nenásleduje."],[5,"Live is a verb, so the negative needs doesn't: She doesn't live.","Live je sloveso, proto záporka potřebuje doesn't: She doesn't live."],[6,"Work is a verb, so the question needs does: Where does he work?","Work je sloveso, proto otázka potřebuje does: Where does he work?"],[7,"No other verb here, so use is: Where is he?","Tady není jiné sloveso, použij is: Where is he?"],[8,"Hungry is an adjective, so use the verb be: aren't.","Hungry je přídavné jméno, proto sloveso be: aren't."],[9,"Have is a verb, so the negative needs don't: We don't have.","Have je sloveso, proto záporka potřebuje don't: We don't have."],[10,"Expensive is an adjective, so the question starts with is.","Expensive je přídavné jméno, proto otázka začíná is."],[11,"Cost is a verb, so the question starts with does.","Cost je sloveso, proto otázka začíná does."]],"be-do-gap-a1":[[0,"Use be (am) with a noun: I'm not a teacher.","S podstatným jménem použij be (am): I'm not a teacher."],[1,"Like is a verb, so the negative is doesn't like.","Like je sloveso, záporka je doesn't like."],[2,"Married is an adjective, so the question uses is.","Married je přídavné jméno, otázka používá is."],[3,"Speak is a verb, so the question uses does.","Speak je sloveso, otázka používá does."],[4,"At home is a place, so use be: we aren't.","At home je místo, proto be: we aren't."],[5,"Eat is a verb, so the negative uses don't.","Eat je sloveso, záporka používá don't."],[7,"Do is the helper verb in a question with a normal verb: What do you do?","Do je pomocné sloveso v otázce s běžným slovesem: What do you do?"],[8,"Cold is an adjective, so use is.","Cold je přídavné jméno, proto is."],[9,"Work is a verb, so the negative is doesn't work.","Work je sloveso, záporka je doesn't work."]],"be-do-past-quiz-a2":[[0,"Past of be (I): I was. The negative is wasn't.","Minulý čas be (I): I was. Záporka je wasn't."],[1,"Go is a normal verb, so the past negative is didn't + base verb.","Go je běžné sloveso, proto minulá záporka je didn't + základní tvar."],[2,"Happy is an adjective, so the past question uses were.","Happy je přídavné jméno, proto minulá otázka používá were."],[3,"See is a normal verb, so the past question starts with Did.","See je běžné sloveso, proto minulá otázka začíná Did."],[5,"Buy is a normal verb, so use did: What did you buy?","Buy je běžné sloveso, proto did: What did you buy?"],[6,"Where you were is a place, so use were, not did.","Místo se vyjadřuje slovesem be, tedy were, ne did."],[7,"Rain is a normal verb, so the past negative is didn't rain.","Rain je běžné sloveso, minulá záporka je didn't rain."],[8,"Sunny is an adjective, so use be: it wasn't sunny.","Sunny je přídavné jméno, proto be: it wasn't sunny."]],"comparatives-quiz":[[0,"Heavy changes to heavier: y becomes -ier before than.","Heavy se změní na heavier: y přejde na -ier před than."],[1,"Boring is long, so the superlative is the most boring.","Boring je dlouhé, superlativ je the most boring."],[2,"Good is irregular: better, not gooder.","Good je nepravidelné: better, ne gooder."],[4,"Short adjective + the + -est: the shortest.","Krátké přídavné jméno + the + -est: the shortest."],[5,"Bad is irregular: worse, the worst.","Bad je nepravidelné: worse, the worst."]],"pic-food-gap":[[0,"In questions and negatives use any: Is there any milk?","V otázkách a záporech použij any: Is there any milk?"],[1,"In positive sentences use some: some eggs.","V kladných větách použij some: some eggs."],[2,"In negatives use any: There isn't any bread.","V záporu použij any: There isn't any bread."],[3,"A positive sentence needs some: some apples.","Kladná věta potřebuje some: some apples."],[4,"Questions normally use any: Do you have any cheese?","Otázky obvykle používají any: Do you have any cheese?"],[5,"An offer uses some, even in a question: Would you like some coffee?","Nabídka používá some i v otázce: Would you like some coffee?"]],"ps-dont-doesnt-quiz":[[3,"With I the negative is don't, and have stays have.","S I je záporka don't a have zůstává have."]],"ps-third-s-gap":[[0,"My brother is he, so add -s: works.","My brother je he, přidej -s: works."],[1,"Verbs ending in -ch add -es: watches.","Slovesa na -ch berou -es: watches."],[2,"A consonant + y becomes -ies: studies.","Souhláska + y se mění na -ies: studies."],[3,"Have is irregular: has.","Have je nepravidelné: has."],[4,"After go add -es: goes.","Po go přidej -es: goes."],[5,"The train is it, so add -s: leaves.","The train je it, přidej -s: leaves."],[6,"Verbs ending in -x add -es: fixes.","Slovesa na -x berou -es: fixes."],[7,"It also takes -s: rains.","It také bere -s: rains."]],"ps-mistakes-quiz":[[1,"After doesn't use the base verb: know, not knows.","Po doesn't následuje základní tvar: know, ne knows."],[4,"With I the negative is don't. Doesn't is for he, she, it.","S I je záporka don't. Doesn't je pro he, she, it."],[5,"After does the verb has no -s: does the film start.","Po does sloveso nemá -s: does the film start."],[6,"With you the question starts with Do, and any fits a question.","S you začíná otázka Do a v otázce se hodí any."],[7,"My boss is he, so the verb needs -s: hates.","My boss je he, takže sloveso potřebuje -s: hates."]],"ps-negative-gap":[[0,"Negative with he: doesn't + base verb: doesn't eat.","Záporka s he: doesn't + základní tvar: doesn't eat."],[1,"We takes don't: don't work.","We bere don't: don't work."],[2,"My sister is she, so doesn't like.","My sister je she, proto doesn't like."],[3,"With I use don't + base verb.","S I použij don't + základní tvar."],[4,"The shop is it, so doesn't sell.","The shop je it, proto doesn't sell."],[5,"My parents means they, so don't speak.","My parents je they, proto don't speak."],[6,"She takes doesn't + have. Hasn't got also works.","She bere doesn't + have. Hasn't got také funguje."]],"ps-question-gap":[[0,"With you the question starts with do.","S you začíná otázka do."],[1,"My mother is she, so use does.","My mother je she, proto does."],[2,"A student is a noun, so use be: Are you a student?","Student je podstatné jméno, proto be: Are you a student?"],[3,"With he use does.","S he použij does."],[4,"My parents means they, so use do.","My parents je they, proto do."],[5,"A teacher is a noun, so use is.","Teacher je podstatné jméno, proto is."],[6,"Your brother is he, so use does.","Your brother je he, proto does."],[7,"These shoes means they, so use do.","These shoes je they, proto do."]],"ps-short-answer-gap":[[0,"Repeat the helper verb from the question, negative: No, I don't.","Zopakuj pomocné sloveso z otázky, záporně: No, I don't."],[1,"Repeat does: Yes, he does.","Zopakuj does: Yes, he does."],[2,"Repeat do: Yes, they do.","Zopakuj do: Yes, they do."],[3,"Repeat does, negative: No, she doesn't.","Zopakuj does, záporně: No, she doesn't."],[4,"Hungry goes with be, so the answer is Yes, I am.","Hungry se pojí s be, odpověď je Yes, I am."],[5,"Be question, so answer with is: No, he isn't.","Otázka s be, proto odpověz is: No, he isn't."]],"ps-b1-quiz":[[1,"Does goes with this word (it): What does this word mean?","Does patří k this word (it): What does this word mean?"],[3,"How often + you takes do: How often do you check?","How often + you bere do: How often do you check?"],[4,"My brother is he, so tends needs -s.","My brother je he, proto tends potřebuje -s."],[6,"With I the negative is don't.","S I je záporka don't."],[7,"Do you know...? is a polite indirect question with do.","Do you know...? je zdvořilá nepřímá otázka s do."]],"ps-b1-gap":[[0,"With she/he: doesn't + base verb.","S she/he: doesn't + základní tvar."],[1,"Your colleagues means they, so use do.","Your colleagues je they, proto do."],[2,"Who is the subject here, so the verb takes -s: cleans.","Who je tady podmět, proto sloveso bere -s: cleans."],[3,"Never goes before the verb, and he needs -s: never answers.","Never stojí před slovesem a he potřebuje -s: never answers."],[4,"A ticket is it, so use does.","A ticket je it, proto does."],[5,"My boss is he, so use has.","My boss je he, proto has."],[6,"They takes don't. Usually goes before the main verb.","They bere don't. Usually stojí před hlavním slovesem."]],"much-many-quiz":[[0,"Water is uncountable, so use much.","Water je nepočitatelné, proto much."],[1,"Apples can be counted, so use many.","Apples se dají počítat, proto many."],[2,"A negative sentence uses any: I don't have any money.","Záporná věta používá any: I don't have any money."],[3,"Positive sentences use some: some eggs.","Kladné věty používají some: some eggs."],[4,"Questions use any: Is there any milk?","Otázky používají any: Is there any milk?"],[5,"A lot of is a fixed phrase: a lot of friends.","A lot of je ustálené spojení: a lot of friends."]],"much-many-gap":[[0,"People can be counted, so use many.","People se dají počítat, proto many."],[1,"Time is uncountable, so use much.","Time je nepočitatelné, proto much."],[2,"An offer or request uses some: some coffee.","Nabídka nebo prosba používá some: some coffee."],[3,"A negative sentence uses any.","Záporná věta používá any."],[4,"Meat is uncountable, so use much in a negative.","Meat je nepočitatelné, proto much v záporu."]],"comp-gap":[[0,"A short adjective + -er + than: faster.","Krátké přídavné jméno + -er + than: faster."],[1,"A long adjective: more + adjective + than.","Dlouhé přídavné jméno: more + přídavné jméno + than."],[2,"With the, use the superlative: the highest.","S the použij superlativ: the highest."],[3,"Good is irregular: better.","Good je nepravidelné: better."],[4,"Equal comparison: as tall as.","Rovnost: as tall as."]],"comp-quiz":[[0,"Heavy: change y to i, add -er: heavier.","Heavy: y změň na i a přidej -er: heavier."],[1,"Good is irregular: the best.","Good je nepravidelné: the best."],[2,"Intelligent is long, so more intelligent.","Intelligent je dlouhé, proto more intelligent."],[3,"Not as big as means smaller.","Not as big as znamená menší."],[4,"Fast does not change: faster.","Fast se nemění: faster."]]});
/* EXPLAIN-END */
