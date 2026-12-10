/* Spelling and numbers: listen and write (type 'spell', runner runSpell in app.js). Added 10 Dec 2026, Ondřej's idea.
   Level 1 = only letters, or only numbers. Level 2 = short codes in a sentence (orders, shelves, a name to spell).
   Level 3 = long codes in a short phone call (licence plates, phone numbers, tracking numbers).
   The browser reads everything aloud (speech synthesis, works offline), and every round is new, made at random from gen:
   - letters: pool = the letters, per = how many letters in item 1, 2, 3… (the last number is used for the rest)
   - numbers: pool = the numbers, per = how many numbers in each item (each one gets its own box)
   - codes / calls: frames = sentences, {code} = a code made from patterns (L letter, # digit, N digit 1-9, D 10-99);
     say: 'num' reads digits as one number (H12 = "H, twelve"), 'digits' reads them one by one ("H, one two")
   - names: a surname said, then spelled letter by letter. */
(function () {
const P = 'Spelling and numbers', V = 'vocab';
const range = (a, b, step) => { const o = []; for (let i = a; i <= b; i += step || 1) o.push(i); return o; };
const ADD = {
  'spell-letters-a-m': {
    type: 'spell', level: 'A1', pack: P, area: V, tags: ['listening', 'spelling', 'alphabet', 'letters'], icon: '../../assets/icons/abc.svg', icons: ['tw/1f524.svg', 'tw/1f442.svg'],
    title: 'Level 1: letters A to M',
    description: 'Listen to the letters A to M and write them. One letter first, then two, then three.',
    instructions: 'Write only the letters. You can write them together (HJC) or with spaces (H J C).',
    examples: ['H', 'J C', 'B G E'],
    gen: { kind: 'letters', pool: 'ABCDEFGHIJKLM', per: [1, 1, 1, 2, 2, 2, 3, 3, 3, 3] },
  },
  'spell-letters-n-z': {
    type: 'spell', level: 'A1', pack: P, area: V, tags: ['listening', 'spelling', 'alphabet', 'letters'], icon: '../../assets/icons/abc.svg', icons: ['tw/1f524.svg', 'tw/1f442.svg'],
    title: 'Level 1: letters N to Z',
    description: 'Listen to the letters N to Z and write them. Watch out for R, W and Y.',
    instructions: 'Write only the letters. You can write them together (RWY) or with spaces (R W Y).',
    examples: ['R', 'W Y', 'Q U Z'],
    gen: { kind: 'letters', pool: 'NOPQRSTUVWXYZ', per: [1, 1, 1, 2, 2, 2, 3, 3, 3, 3] },
  },
  'spell-letters-all': {
    type: 'spell', level: 'A1', pack: P, area: V, tags: ['listening', 'spelling', 'alphabet', 'letters'], icon: '../../assets/icons/abc.svg', icons: ['tw/1f524.svg', 'tw/1f442.svg'],
    title: 'Level 1: the whole alphabet',
    description: 'Letters from A to Z, three or four at a time, like when someone spells a word.',
    instructions: 'Write only the letters, together or with spaces.',
    examples: ['H J C', 'A E I', 'K Q W X'],
    gen: { kind: 'letters', pool: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', per: [2, 2, 3, 3, 3, 3, 4, 4, 4, 4] },
  },
  'spell-letters-tricky': {
    type: 'spell', level: 'A1', pack: P, area: V, tags: ['listening', 'spelling', 'alphabet', 'letters'], icon: '../../assets/icons/abc.svg', icons: ['tw/1f524.svg', 'tw/1f442.svg'],
    title: 'Level 1: tricky letters (A E I, G J, R Y)',
    description: 'The letters Czech speakers mix up most: A, E, I, G, J, R, Y, H, U, W, Q and K.',
    instructions: 'Listen carefully: E sounds like Czech "í", I sounds like "aj", A sounds like "ej".',
    examples: ['E I', 'G J', 'A R Y'],
    gen: { kind: 'letters', pool: 'AEIGJRYHUWQK', per: [1, 1, 1, 1, 2, 2, 2, 3, 3, 3] },
  },
  'spell-numbers-0-20': {
    type: 'spell', level: 'A1', pack: P, area: V, tags: ['listening', 'numbers'], icon: '../../assets/icons/numbers.svg', icons: ['tw/1f442.svg', 'tw/1f4f1.svg'],
    title: 'Level 1: numbers 0 to 20',
    description: 'Listen to the numbers from zero to twenty and write them in digits.',
    instructions: 'Write each number in digits (8, not eight). One number in each box.',
    examples: ['8', '1 9', '12 20'],
    gen: { kind: 'numbers', pool: range(0, 20), per: [1, 1, 1, 1, 2, 2, 2, 3, 3, 3] },
  },
  'spell-numbers-teens-tens': {
    type: 'spell', level: 'A1', pack: P, area: V, tags: ['listening', 'numbers'], icon: '../../assets/icons/numbers.svg', icons: ['tw/1f442.svg', 'tw/1f4f1.svg'],
    title: 'Level 1: 13 or 30? 15 or 50?',
    description: 'Thirteen or thirty? Fifteen or fifty? Listen for the end of the word and write the number.',
    instructions: 'Thir-TEEN has a long "teen" at the end. THIR-ty is short. Write the number in digits.',
    examples: ['13', '30', '15 50'],
    gen: { kind: 'numbers', pool: range(13, 19).concat(range(30, 90, 10)), per: [1, 1, 1, 1, 1, 2, 2, 2, 2, 2] },
  },
  'spell-numbers-20-100': {
    type: 'spell', level: 'A1', pack: P, area: V, tags: ['listening', 'numbers'], icon: '../../assets/icons/numbers.svg', icons: ['tw/1f442.svg', 'tw/1f4f1.svg'],
    title: 'Level 1: numbers 1 to 100',
    description: 'Numbers like 1, 8, 9, 99. Listen and write them in digits.',
    instructions: 'Write each number in digits. One number in each box.',
    examples: ['1', '8 9', '99 45 72'],
    gen: { kind: 'numbers', pool: range(1, 100), per: [1, 1, 2, 2, 2, 3, 3, 3, 4, 4] },
  },

  'spell-codes-orders': {
    type: 'spell', level: 'A1', pack: P, area: V, tags: ['listening', 'spelling', 'numbers', 'business', 'logistics'], icon: '../../assets/icons/parcel.svg', icons: ['tw/1f4e6.svg', 'tw/1f69a.svg', 'tw/1f4cb.svg'],
    title: 'Level 2: new orders today (H12, C18, 3J)',
    description: 'At work in logistics: new orders arrived today. Listen to the short order codes and write them.',
    instructions: 'Write each code in its own box, for example H12 or 3J.',
    examples: ['H12', 'C18', '3J'],
    gen: {
      kind: 'codes', say: 'num', situation: 'At the office: new orders',
      patterns: ['LD', 'LD', 'LN', 'NL', 'LLN', 'LD'],
      frames: [
        'New orders arrived today. The first one is {code}.',
        'Good morning! Two new orders came in today: {code} and {code}.',
        'We have new orders from Germany. The order numbers are {code} and {code}.',
        'Please check order {code} before lunch.',
        'Three new orders arrived today: {code}, {code} and {code}.',
        'Order {code} is late. Can you call the customer?',
        'The orders for Vienna are {code} and {code}.',
        'Today we send order {code}, order {code} and order {code}.',
        'A new order is here. The number is {code}.',
        'Order {code} is ready. Order {code} is not ready yet.',
      ],
    },
  },
  'spell-codes-warehouse': {
    type: 'spell', level: 'A1', pack: P, area: V, tags: ['listening', 'spelling', 'numbers', 'business', 'logistics'], icon: '../../assets/icons/parcel.svg', icons: ['tw/1f4e6.svg', 'tw/1f69a.svg', 'tw/1f4cb.svg'],
    title: 'Level 2: in the warehouse (shelf B7)',
    description: 'Logistics English: where is it in the warehouse? Listen to the shelf and gate codes and write them.',
    instructions: 'Write each code in its own box, for example B7 or D14.',
    examples: ['B7', 'D14', 'A3'],
    gen: {
      kind: 'codes', say: 'num', situation: 'In the warehouse',
      patterns: ['LN', 'LD', 'LN', 'LD'],
      frames: [
        'The printer paper is on shelf {code}.',
        'Take the box from shelf {code} and put it on shelf {code}.',
        'The truck for Prague is at gate {code}.',
        'The new chairs are in aisle {code}.',
        'Sorry, the box is not on shelf {code}. It is on shelf {code}.',
        'Please bring two boxes from shelf {code} to gate {code}.',
        'The orders for today are at gate {code}.',
        'The coffee for the office is on shelf {code}, at the top.',
      ],
    },
  },
  'spell-names-booking': {
    type: 'spell', level: 'A1', pack: P, area: V, tags: ['listening', 'spelling', 'phone', 'business', 'names'], icon: '../../assets/icons/speak.svg', icons: ['tw/1f4de.svg', 'tw/1f3e2.svg'],
    title: 'Level 2: spell the name (on the phone)',
    description: 'Someone says their surname and spells it, like on the phone at a hotel or an office. Write the name.',
    instructions: 'Write the surname. Capital letters or small letters, both are fine.',
    examples: ['NOVAK', 'SVOBODA', 'HUGHES'],
    gen: {
      kind: 'names', situation: 'A phone call: spell your name, please',
      names: ['Novak', 'Svoboda', 'Dvorak', 'Cerny', 'Kucera', 'Vesely', 'Horak', 'Nemec', 'Pokorny', 'Marek', 'Hajek', 'Jelinek', 'Kral', 'Benes', 'Fiala', 'Zeman', 'Kolar', 'Vanek', 'Urban', 'Blaha', 'Kriz', 'Bartos', 'Smith', 'Wright', 'Hughes', 'Walsh', 'Kelly', 'Young', 'Taylor', 'Jackson', 'Quinn', 'Fox', 'Gray', 'Webb'],
      frames: [
        'Hello, I have a meeting at ten. My name is {name}.',
        'Hi, I would like to book a table for two. The name is {name}.',
        'Good morning, I have a room for tonight. My surname is {name}.',
        'Hello, this is the delivery for Mr {name}.',
        'Hi, I am calling about my order. The name is {name}.',
        'Good afternoon. A parcel for Ms {name}, please.',
      ],
    },
  },

  'spell-calls-licence-plates': {
    type: 'spell', level: 'A2', pack: P, area: V, tags: ['listening', 'spelling', 'numbers', 'phone', 'business', 'logistics', 'cars'], icon: '../../assets/icons/plate.svg', icons: ['tw/1f69a.svg', 'tw/1f697.svg', 'tw/1f4f1.svg'],
    title: 'Level 3: licence plates (a phone call)',
    description: 'Drivers call the warehouse and say their licence plate, like H12 C1893. Listen and write the whole plate.',
    instructions: 'Write the whole licence plate in one box. Spaces don’t matter.',
    examples: ['H12 C1893', '2AB 4471', 'KL21 MZX'],
    gen: {
      kind: 'calls', say: 'digits', situation: 'A phone call at the warehouse',
      patterns: ['L## L####', 'NLL ####', 'NL# ####', 'LL## LLL', 'L## L####', 'NLL ####'],
      frames: [
        'Hi, this is Petr from Fast Freight. I am at the gate with your delivery. My licence plate is {code}.',
        'Good morning, it is Anna. I am parked outside the warehouse. The licence plate is {code}.',
        'Hello, I am the driver for the furniture order. My truck is outside, licence plate {code}.',
        'Hi, I am here to pick up the pallets. Can you open the gate, please? My plate number is {code}.',
        'Hello, reception? A car is in the loading area. The licence plate is {code}.',
        'Hi, it is Tomas from Euro Transport. Sorry, we are late. The truck is {code}. We are there at ten.',
        'Hello, I have a meeting with your boss tomorrow. Can I park at your office? My licence plate is {code}.',
        'Hi, this is the courier. I am at the back door in a white van. The licence plate is {code}.',
      ],
    },
  },
  'spell-calls-phone-numbers': {
    type: 'spell', level: 'A2', pack: P, area: V, tags: ['listening', 'numbers', 'phone', 'business'], icon: '../../assets/icons/numbers.svg', icons: ['tw/1f4f1.svg', 'tw/1f4de.svg'],
    title: 'Level 3: phone numbers (call me back)',
    description: 'Colleagues and customers leave their phone numbers. Listen to the call and write the number.',
    instructions: 'Write the whole phone number in one box, digits only. Spaces don’t matter.',
    examples: ['777 123 456', '602 418 937'],
    gen: {
      kind: 'calls', say: 'digits', situation: 'A message on the phone',
      patterns: ['7## ### ###', '6## ### ###', '7## ### ###', '2## ### ###'],
      frames: [
        'Hi, it is Jana from accounts. Can you call me back, please? My number is {code}.',
        'Hello, this is the driver. I can’t find your office. Please call me on {code}.',
        'Good morning, I am calling about the job. You can call me on {code}. Thank you!',
        'Hi, it is Martin. My new work number is {code}.',
        'Hello, I am a customer. My order is late. Please call me back on {code}.',
        'Hi, this is Eva from the hotel. Your room is ready. Our number is {code}.',
      ],
    },
  },
  'spell-calls-tracking': {
    type: 'spell', level: 'A2', pack: P, area: V, tags: ['listening', 'spelling', 'numbers', 'phone', 'business', 'logistics'], icon: '../../assets/icons/parcel.svg', icons: ['tw/1f4e6.svg', 'tw/1f69a.svg', 'tw/1f4cb.svg'],
    title: 'Level 3: tracking numbers (where is my parcel?)',
    description: 'Customers call about their parcels and read the long tracking number. Listen and write it.',
    instructions: 'Write the whole tracking number in one box. Spaces don’t matter.',
    examples: ['CZ 4471 9823', 'DE 2093 HK'],
    gen: {
      kind: 'calls', say: 'digits', situation: 'A customer calls the shop',
      patterns: ['LL #### ####', 'LL #### LL', 'LL ### ### #', 'LL #### ####'],
      frames: [
        'Hello, I am calling about my parcel. It is not here yet. The tracking number is {code}.',
        'Hi, my parcel is late. Can you check it, please? The number is {code}.',
        'Good morning. I have a parcel with the wrong address. Tracking number {code}.',
        'Hello, I want to send this parcel back. The tracking number is {code}.',
        'Hi, the box arrived, but it is broken. The tracking number is {code}.',
      ],
    },
  },
};
window.EXERCISES = Object.assign(window.EXERCISES || {}, ADD);
})();
