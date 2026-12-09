/* Topic photos for Practice (Dec 2026).
   Every photo is from Unsplash (free to use under the Unsplash License, no attribution needed;
   the source pages are in img/u/CREDITS.md). Files: img/u/<key>.webp (wide, 1200x600) and
   img/u/<key>-s.webp (small, 480x240, for the cards in the list). Item photos: img/u/i_<name>.webp.
   Only topic and vocabulary exercises get a photo. Grammar drills stay without one on purpose. */
(function () {
  const ALT = {
    meeting: 'A man talks to colleagues around a table with laptops',
    cafe: 'A barista pours coffee in a café',
    coffee: 'A cup of coffee with latte art',
    restaurant: 'A long dinner table with plates and candles',
    groceries: 'Fresh vegetables at a market stall',
    cooking: 'Someone cooks in a frying pan',
    airport: 'A plane at an airport at sunset',
    station: 'A train station with a glass roof',
    hotel: 'A hotel lobby with sofas',
    budapest: 'The Parliament building in Budapest by the Danube',
    citystreet: 'People cross a busy city street',
    countryside: 'Green hills in the countryside',
    clothesshop: 'Clothes on a rail in a shop',
    wedding: 'A bride and groom on their wedding day',
    party: 'Friends at a party around a table',
    toast: 'People raise their glasses for a toast',
    prom: 'A graduation cap',
    weather: 'A person with a red umbrella in the rain',
    winterclothes: 'A woman in a warm scarf and jumper',
    livingroom: 'A bright living room with a sofa',
    dishes: 'Someone washes the dishes in the sink',
    doctor: 'A doctor talks to a patient',
    injury: 'A nurse bandages an arm',
    office: 'People working in an office',
    laptop: 'Hands typing on a laptop',
    money: 'A wallet and some coins',
    forest: 'A green forest in the mist',
    newspaper: 'A man reads a newspaper',
    vote: 'A hand puts a vote into a ballot box',
    court: 'A judge’s gavel',
    museum: 'A visitor looks at paintings in a museum',
    classroom: 'An empty classroom with desks',
    friends: 'Friends talk at a table',
    debate: 'A group of people discuss something',
    animals: 'An owl in a tree',
    family: 'A family has a picnic in the park',
    halloween: 'Two Halloween pumpkins with candles',
    london: 'A red bus on a London street',
    america: 'The flag of the USA',
    flags: 'Flags of many countries',
    boardgames: 'A board game with counters',
    sport: 'A football on the grass',
    clock: 'An alarm clock',
    calendar: 'A calendar with dates marked',
    prices: 'Price tags',
    warehouse: 'A forklift in a warehouse',
    teens: 'Teenagers sitting together',
    phone: 'A smartphone with apps',
    dog: 'A happy dog',
    keys: 'A bunch of keys on a table',
    fox: 'A red fox',
    fuel: 'A petrol station at night',
    earth: 'The Earth from space',
    festival: 'People celebrate at a festival',
    colleagues: 'Two colleagues talk at a table',
    emu: 'An emu',
    eiffel: 'The Eiffel Tower in Paris',
    train: 'A steam train in the forest',
    dancing: 'People dance in the street',
    babysmile: 'A man laughing',
    holiday: 'A sunny beach on holiday',
    luggage: 'A baggage belt at the airport',
    smalltalk: 'A coffee machine in an office',
    speaking: 'Two people talk over coffee',
    wordscrabble: 'Letter tiles from a word game',
    bank: 'Paying with a bank card',
    tech: 'A computer keyboard',
  };
  /* by lesson / topic (pack). First match wins. */
  const PACK = {
    'A trip to Budapest': 'budapest', 'Agreeing and disagreeing': 'debate', 'Apple vs the EU': 'phone',
    'Are the Apps to Blame? (Lawsuit)': 'court', 'Art Crime Files (True Crime)': 'museum', 'Body Parts & Injuries': 'injury',
    'Business English: e-mails': 'laptop', 'Business English: meetings and phone calls': 'meeting', 'Business English: negotiating': 'colleagues',
    'Business English: words and collocations': 'office', 'Casual questions': 'friends', 'Christmas toast: say a few words': 'toast',
    'City vs Countryside': 'countryside', 'Clothes': 'winterclothes', 'Cooking: verbs and recipes': 'cooking',
    'Countries & Nationalities': 'flags', 'Crime and the law (B2)': 'court', 'Culture & Corrida': 'festival',
    'Daily routine': 'clock', 'Days, months and dates': 'calendar', 'Describe the Job': 'office', 'Describing a home': 'livingroom',
    'Describing people: appearance': 'babysmile', 'Dispatch Desk': 'warehouse', 'Students Logistics': 'warehouse', 'English Games': 'boardgames',
    'Environment and nature': 'forest', 'The environment (B2)': 'forest', 'Family Trees': 'family', 'Feelings and emotions': 'babysmile',
    'Food and drink': 'restaurant', 'Giving feedback': 'colleagues', "Health: at the doctor's": 'doctor', 'Health and medicine (B2)': 'doctor',
    'Hotel stay': 'hotel', 'Housework and chores': 'dishes', 'Idioms by topic: food': 'groceries', 'Idioms by topic: money and time': 'money',
    'In town: places and directions': 'citystreet', 'Introducing yourself': 'speaking', 'Is It Worth It?': 'prices', 'Just a Minute': 'clock',
    'Kin-Ball: Rules of the Game': 'sport', 'Listening: business English': 'office', 'Money and banking': 'bank', 'My Dog, Your Dog': 'dog',
    'Names & Spelling': 'wordscrabble', 'News and media (B2)': 'newspaper', 'The news and media': 'newspaper', 'Numbers and prices': 'prices',
    'Personality': 'friends', 'Phrasal verbs: relationships': 'friends', 'Relationships': 'friends', 'Plan a party': 'party',
    'Planet Earth, You Are a Crew': 'earth', 'Polite English: dinner with the boss': 'restaurant', 'Politics and elections': 'vote',
    'Prom and graduation': 'prom', 'Rankings: first, second, third': 'sport', 'Rooms, things and furniture': 'livingroom',
    'School and education': 'classroom', 'Shopping': 'clothesshop', 'Small talk: start, keep going, finish': 'smalltalk',
    'Speaking for teens (B1)': 'teens', 'Speaking for teens (B2)': 'teens', 'Speaking prompts': 'speaking', 'Sport and free time': 'sport',
    'Technology and computers': 'tech', 'Telling the time': 'clock', 'The Animal Clock': 'animals', 'The Fear Ladder': 'halloween',
    'The Great Classroom Debate': 'debate', 'The Overlooked Story of America': 'america', 'The UK and British English': 'london',
    'Transport and travel': 'station', 'Travel and holidays (B1)': 'holiday', 'Travel problems: delays, lost bags, complaints': 'luggage',
    'Travel situations': 'airport', 'Vacation Series': 'holiday', 'Weather': 'weather', 'Wedding': 'wedding', 'What Fuels You?': 'fuel',
    'Where Are My Keys?': 'keys', 'Who Is Mr. Fox?': 'fox', 'Work and jobs (B1)': 'office', 'Word of the Year': 'wordscrabble',
    'Homophones and rhymes': 'wordscrabble',
  };
  /* by title, for exercises without a pack or in mixed packs */
  const TITLE = [
    [/eiffel/i, 'eiffel'], [/train was early/i, 'train'], [/dog at the station/i, 'dog'], [/lost to birds/i, 'emu'],
    [/couldn.t stop dancing/i, 'dancing'], [/a toast, a fish/i, 'toast'],
    [/caf[eé] vocabulary/i, 'coffee'], [/caf[eé]|coffee/i, 'cafe'], [/travel/i, 'airport'], [/work vocabulary/i, 'office'], [/^food|food:|food memory/i, 'groceries'],
    [/e-?mails and phone/i, 'laptop'], [/speaking wheel/i, 'speaking'], [/weather/i, 'weather'], [/city and countryside/i, 'countryside'],
    [/family photos/i, 'family'],
  ];
  window.LF_PHOTO_ALT = ALT;
  window.lfPhotoKey = function (ex) {
    if (!ex) return null;
    if (ex.photo !== undefined) return ex.photo || null; // an exercise can name its own (or false for none)
    if (ex.type === 'lesson' || ex.type === 'lessonex') return null;
    for (const [re, k] of TITLE) if (re.test(ex.title || '')) return k;
    return PACK[ex.pack] || null;
  };
  window.lfPhoto = function (ex, small) {
    const k = window.lfPhotoKey(ex);
    if (!k || !ALT[k]) return null;
    return { src: 'img/u/' + k + (small ? '-s' : '') + '.webp', alt: ALT[k], key: k };
  };
})();
