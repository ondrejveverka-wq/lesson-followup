/* Word Drill topics (27 Dec 2026): every word gets one plain topic. First by the set it comes from (when the set is about one thing),
   then by its own words and meaning, then "Everyday words". Used by practice/drill.js and tools/drill/gen.js. */
(function (root) {
  var SET = [
    ['Food and drinks', /cooking|recipe|food|restaurant|cafe|menu/i], ['Health and hospital', /health|injur|hospital|doctor|body parts/i],
    ['Travel and hotels', /hotel|^travel|vacation/i], ['Work and jobs', /describe the job|work and jobs|business english/i],
    ['Transport and delivery', /truck|dispatch|late, delayed|send it today|solve it by phone/i],
    ['Money and accounting', /^money|banking|accounting|finance/i], ['Politics and elections', /politic|election/i], ['Weather', /^weather/i],
    ['Feelings and personality', /feeling|emotion|personality|fear ladder/i], ['Home and house', /describing a home|rooms, things/i],
    ['Family and relationships', /family|relationship|wedding/i], ['Holidays and parties', /birthday|christmas|holidays/i], ['Crime and law', /crime|lawsuit|apps to blame/i],
    ['Environment and nature', /environment|nature|planet earth|eco project/i], ['News and media', /news|media|word of the year/i],
    ['Clothes and shopping', /^shopping|clothes/i], ['Countries and culture', /countr|nationalit|uk and british|culture|america|corrida/i],
    ['Daily routine', /daily routine/i], ['Games and sport', /english games/i], ['Phrasal verbs', /phrasal/i], ['Idioms', /idiom/i],
    ['Linking words', /linking|conjunction|if alternatives/i], ['Formal and informal', /formal|register|polite/i], ['Adjectives', /adjective/i],
  ];
  var WORD = [
    ['Holidays and parties', /halloween|ghost|witch|pumpkin|costume|spooky|trick or treat|christmas|santa|candle|festival|celebrat|tradition|easter|new year|carol|gift|holiday/],
    ['Food and drinks', /\b(food|eat|ate|cook|bake|recipe|meal|dinner|lunch|breakfast|fruit|vegetable|bread|meat|cheese|soup|sauce|spice|taste|delicious|hungry|dish|restaurant|menu|chef|drink|coffee|tea|milk)\b/],
    ['Health and hospital', /\b(ill|sick|doctor|nurse|hospital|pain|medicine|injur|health|patient|fever|cough|blood|ambulance|surgery|wound|headache|symptom|hurt|bandage|operation|ward|treat|pharmacy)\w*/],
    ['Opinions', /\b(opinion|agree|disagree|argue|argument|debate|believe|persuade|point of view|in my view|convince|claim|support|oppose|belief|view|think|idea|reason|evidence)\w*/],
    ['Politics and elections', /\b(elect|vote|government|president|minister|parliament|campaign|politic|citizen|democra)\w*/],
    ['Travel and hotels', /\b(hotel|travel|passport|flight|airport|ticket|luggage|trip|tourist|boarding|reservation|vacation|beach|reception|check in|check-in|room service|guest|tour|border|visa)\w*/],
    ['Transport and delivery', /\b(car|bike|bicycle|bus|train|taxi|plane|ship|truck|driver|delivery|cargo|warehouse|dispatch|shipment|road|traffic|tram|metro|ticket)\b/],
    ['Work and jobs', /\b(job|work|office|boss|salary|meeting|company|customer|manager|employee|interview|contract|business|colleague|career|deadline|client|staff|shift|hire)\w*/],
    ['Money and accounting', /\b(money|bank|pay|price|cost|cash|account|tax|invoice|debt|loan|profit|budget|sales|turnover|asset|income|expens|credit|salary|rich|poor|spend|save)\w*/],
    ['Family and relationships', /\b(family|mother|father|sister|brother|married|wedding|friend|partner|relationship|love|aunt|uncle|cousin|parent|child|baby|husband|wife|grand\w*|date|couple|divorce)\b/],
    ['Feelings and personality', /\b(feel|happy|sad|angry|afraid|fear|nervous|shy|kind|lazy|brave|worry|worried|proud|jealous|excited|bored|tired|lonely|polite|rude|friendly|honest|generous|stubborn|anxious)\w*/],
    ['Home and house', /\b(home|house|room|furniture|flat|bed|sofa|rent|garden|kitchen|bathroom|roof|floor|wall|door|window|apartment|neighbo\w*|chair|table|lamp)\b/],
    ['Weather', /\b(weather|rain|snow|sunny|storm|cold|hot|freezing|wind|cloud|fog|thunder|temperature|degrees|warm|cool|boiling)\w*/],
    ['Animals and nature', /\b(animal|bird|fish|dog|cat|horse|insect|bee|tree|forest|flower|plant|nature|planet|earth|ocean|sea|river|mountain|wild|species|farm|clock)\w*/],
    ['Environment and nature', /\b(climate|pollution|recycl|environment|energy|renewable|waste|carbon|sustainab|global warming|plastic|emission)\w*/],
    ['Crime and law', /\b(crime|police|steal|stole|thief|court|lawsuit|judge|illegal|sue|law|prison|arrest|guilty|witness|criminal|fraud|forg\w*|stolen|museum|painting)\w*/],
    ['News and media', /\b(news|media|journal|newspaper|headline|broadcast|reporter|article|press|channel|social media|online|internet|app|phone|computer|screen|digital|camera|website|download)\w*/],
    ['School and study', /\b(school|teacher|student|class|exam|homework|learn|study|university|lesson|pupil|grade|degree|course|library)\w*/],
    ['Clothes and shopping', /\b(shop|store|sale|clothes|wear|shirt|dress|shoes|trousers|jacket|fashion|size|try on|fit|customer)\w*/],
    ['Games and sport', /\b(game|sport|team|win|won|ball|score|player|champion|race|football|tennis|match|goal|coach|swim|run)\b/],
    ['Daily routine', /\b(wake|morning|daily|routine|breakfast|shower|brush|usually|every day|get up|alarm|commute)\w*/],
    ['Countries and culture', /\b(country|nation|history|culture|king|queen|war|empire|independen|flag|capital|british|english|american|czech|european|revolution|century)\w*/],
  ];
  function topicOf(b) {
    var set = b.set || '', i;
    for (i = 0; i < SET.length; i++) if (SET[i][1].test(set)) return SET[i][0];
    var t = ((b.w || '') + ' ' + (b.d || '')).toLowerCase();
    for (i = 0; i < WORD.length; i++) if (WORD[i][1].test(t)) return WORD[i][0];
    return 'Everyday words';
  }
  /* the name people see (29 Dec 2026: says what is inside). The topic itself stays the key, so exercise addresses and saved results do not change. */
  var NAME = { 'Games and sport': 'Games: guessing, true or false', 'Daily routine': 'Daily routine: morning to bedtime', 'Phrasal verbs': 'Phrasal verbs: give up, look after, turn on', 'Travel and hotels': 'Travel: hotel, airport, packing', 'Idioms': 'Idioms: piece of cake, break the ice', 'Countries and culture': 'Countries: US English and history', 'Work and jobs': 'Work: job names, office, careers', 'Health and hospital': 'Health: body, injuries, hospital', 'Transport and delivery': 'Dispatch: trucks, warehouse, calls', 'Politics and elections': 'Elections: candidates and voting', 'Everyday words': 'Mixed: numbers, formal verbs, rules', 'Food and drinks': 'Food: cooking and restaurant', 'Crime and law': 'Crime: courts, lawsuits, theft', 'Linking words': 'Linking words: unless, despite, and AI talk', 'Feelings and personality': 'Feelings: character and horror', 'Family and relationships': 'Family: wedding, dating, arguments', 'Clothes and shopping': 'Clothes: what to wear, returns', 'Home and house': 'Home: appliances, describing a flat', 'Formal and informal': 'Formal English: obtain, assist', 'News and media': 'News: headlines, fake news, slang', 'Weather': 'Weather: sunny, stormy, humid', 'Money and accounting': 'Money: banking and accounting', 'Environment and nature': 'Environment: climate, recycling', 'Adjectives': 'Adjectives: colours, very big or small', 'Animals and nature': 'Animals: birds, insects, wildlife', 'Holidays and parties': 'Holidays: Christmas and festivals', 'School and study': 'School: exams, classroom, university', 'Halloween': 'Halloween: ghosts, witches, costumes', 'Opinions': 'Opinions: agreeing and disagreeing', 'Hobbies and free time': 'Hobbies: outdoors, crafts, music' };
  root.lfDrillName = function (t) { return NAME[t] || t; };
  root.lfDrillTopic = topicOf;
  if (typeof module !== 'undefined') module.exports = topicOf;
})(typeof window !== 'undefined' ? window : this);
