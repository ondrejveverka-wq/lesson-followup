/* Drawn pictures for the topic articles (Ondrej, 30 Dec 2026: "use more visuals than now"). Each is one SVG, readable at 390 px
   (letters are 15 or more in a 340 wide drawing) and on a cream card, so it is the same in light and dark mode.
   In a NAME.txt article: "pic: repeat-often". In build.js and NAME.js: pic('repeat-now'). */
const NAVY = '#0E1A33', GOLD = '#D9B968', RED = '#B3372F', GREEN = '#2F6B4A';
const box = (h, alt, inner) => `<svg viewBox="0 0 340 ${h}" role="img" aria-label="${alt}" style="display:block;width:100%;max-width:560px;height:auto;margin:14px 0 18px"><rect x="1.5" y="1.5" width="337" height="${h - 3}" rx="14" fill="#FFFDF6" stroke="${GOLD}" stroke-width="2"/><g font-family="'DM Sans',system-ui,sans-serif" fill="${NAVY}">${inner}</g></svg>`;
const text = (x, y, t, o = '') => `<text x="${x}" y="${y}" font-size="15" ${o}>${t}</text>`;
const B = 'font-weight="700"', END = 'text-anchor="end"', MID = 'text-anchor="middle"';
const tree = (x, y) => `<path d="M${x} ${y - 15}l8 11h-4l6 9h-20l6-9h-4z" fill="${GREEN}"/><path d="M${x} ${y + 5}v5" stroke="#7A4B22" stroke-width="4"/><circle cx="${x}" cy="${y - 15}" r="2.6" fill="#E0A92E"/>`;
const clock = (x, y) => `<circle cx="${x}" cy="${y}" r="9" fill="#F7E3A4" stroke="${NAVY}" stroke-width="2"/><path d="M${x} ${y - 5}v5l3.500 2.500" fill="none" stroke="${NAVY}" stroke-width="2" stroke-linecap="round"/>`;
const ball = (x, y) => `<circle cx="${x}" cy="${y}" r="8.500" fill="#D7E37A" stroke="${NAVY}" stroke-width="2"/><path d="M${x - 6} ${y - 5}q6 5 0 10M${x + 6} ${y - 5}q-6 5 0 10" fill="none" stroke="${NAVY}" stroke-width="1.500"/>`;
const bag = (x, y) => `<path d="M${x - 4} ${y - 8}v-3h8v3" fill="none" stroke="${NAVY}" stroke-width="2"/><rect x="${x - 9}" y="${y - 8}" width="18" height="16" rx="4" fill="#F2C94C" stroke="${NAVY}" stroke-width="2"/><path d="M${x - 9} ${y}h18" stroke="${NAVY}" stroke-width="1.500"/>`;
const cloud = (x, y) => `<path d="M${x - 17} ${y + 7}a9 9 0 0 1 1-18 12 12 0 0 1 22-3 10 10 0 0 1 10 21z" fill="#DCE6F2" stroke="${NAVY}" stroke-width="2" stroke-linejoin="round"/><path d="M${x - 9} ${y + 12}l-2 6M${x} ${y + 12}l-2 6M${x + 9} ${y + 12}l-2 6" stroke="#2F6DB3" stroke-width="2.500" stroke-linecap="round"/>`;
const sun = (x, y) => `<circle cx="${x}" cy="${y}" r="18" fill="#FFFDF6"/><circle cx="${x}" cy="${y}" r="9" fill="#F2C94C" stroke="${NAVY}" stroke-width="2"/>${[0, 45, 90, 135, 180, 225, 270, 315].map((a) => `<path d="M${x} ${y - 13}v-4" transform="rotate(${a} ${x} ${y})" stroke="${NAVY}" stroke-width="2" stroke-linecap="round"/>`).join('')}`;
const tag = (x, y) => `<rect x="${x - 26}" y="${y - 12}" width="52" height="24" rx="12" fill="${RED}"/><text x="${x}" y="${y + 5}" font-size="15" ${B} ${MID} fill="#fff">now</text>`;
const NOW = 170;
const line = (y) => `<path d="M16 ${y}H322" stroke="${GOLD}" stroke-width="3" stroke-linecap="round"/><path d="M317 ${y - 5}l7 5-7 5" fill="none" stroke="${GOLD}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`;
const now = (h) => `<path d="M${NOW} 34V${h - 14}" stroke="${RED}" stroke-width="2.500" stroke-dasharray="5 5"/><rect x="${NOW - 26}" y="10" width="52" height="24" rx="12" fill="${RED}"/><text x="${NOW}" y="27" font-size="15" ${B} ${MID} fill="#fff">now</text>`;
/* one row = a sentence on the left, how often on the right, a line with the pictures below */
const row = (y, en, often, marks) => `<g>${line(y + 34)}${marks(y + 34)}</g><rect x="12" y="${y - 15}" width="316" height="22" fill="#FFFDF6"/>${text(16, y, en, B)}${text(324, y, often, END)}`;
const at = (xs, f) => (y) => xs.map((x) => f(x, y)).join('');
const YEAR = at([50, 290], tree), WEEK = at([30, 86, 142, 198, 254, 306], ball), DAY = at([28, 53, 78, 103, 128, 153, 187, 212, 237, 262, 287, 309], clock);
const bar = (y) => `<rect x="${NOW - 38}" y="${y - 9}" width="76" height="18" rx="9" fill="${RED}"/>`;
/* word order: three blocks, the coloured one is the word that says how often */
const blocks = (y, parts) => { let x = 16; return parts.map(([t, w, hot]) => { const s = `<rect x="${x}" y="${y}" width="${w}" height="34" rx="9" fill="${hot ? '#F2C94C' : '#fff'}" stroke="${hot ? NAVY : GOLD}" stroke-width="2"/>${text(x + w / 2, y + 22, t, `${MID} ${hot ? B : ''}`)}`; x += w + 6; return s; }).join(''); };

const PICS = {
  'repeat-now': () => box(256, 'A line with now in the middle. Christmas trees stand once a year on both sides of now. Alarm clocks stand every day on both sides of now. Reading is a red bar right on now.',
    now(256) + row(62, 'We celebrate Christmas.', 'every year', YEAR) + row(128, 'I wake up at 5 a.m.', 'every day', DAY) + row(194, 'I’m reading.', 'now', bar)),
  'repeat-often': () => box(256, 'A line with now in the middle. Alarm clocks stand close together, every day. Tennis balls stand further apart, once a week. Christmas trees stand far apart, once a year.',
    now(256) + row(62, 'I wake up at 5 a.m.', 'every day', DAY) + row(128, 'We play tennis.', 'once a week', WEEK) + row(194, 'We celebrate Christmas.', 'once a year', YEAR)),
  'used-to': () => box(256, 'A line with now at the right. School bags stand every day in the past and stop before now. A long bar, living in Pardubice, ends before now. One single point is the trip to Rome.',
    `<path d="M282 34V242" stroke="${RED}" stroke-width="2.500" stroke-dasharray="5 5"/><rect x="256" y="10" width="52" height="24" rx="12" fill="${RED}"/><text x="282" y="27" font-size="15" ${B} ${MID} fill="#fff">now</text>`
    + row(62, 'I used to go to school.', 'every day', at([28, 56, 84, 112, 140, 168, 196, 224], bag))
    + row(128, 'I used to live in Pardubice.', 'not now', (y) => `<rect x="24" y="${y - 8}" width="206" height="16" rx="8" fill="${GREEN}"/>`)
    + row(194, 'I went to Rome.', 'once', (y) => `<circle cx="126" cy="${y}" r="9" fill="#F2C94C" stroke="${NAVY}" stroke-width="2"/>`)),
  'interview': () => box(150, 'A job interview. Question: Do you live in Pardubice? Answer: I used to. Now I live here.',
    `<path d="M26 16h210a12 12 0 0 1 12 12v22a12 12 0 0 1-12 12H52l-14 12v-12H26a12 12 0 0 1-12-12V28a12 12 0 0 1 12-12z" fill="#fff" stroke="${GOLD}" stroke-width="2"/>${text(28, 44, 'Do you live in Pardubice?')}
<path d="M104 84h210a12 12 0 0 1 12 12v22a12 12 0 0 1-12 12h-12v12l-14-12H104a12 12 0 0 1-12-12V96a12 12 0 0 1 12-12z" fill="#F2C94C" stroke="${NAVY}" stroke-width="2"/>${text(106, 112, 'I used to. Now I live here.', B)}`),
  'get-used': () => box(150, 'Three faces. The first one is sad: it is new. The second one is calm: I’m getting used to it. The third one is happy: I’m used to it.',
    [[58, 'It’s new.', 'M-9 9q9-8 18 0'], [166, 'I’m getting', 'M-8 7h16', 'used to it.'], [276, 'I’m used', 'M-9 5q9 9 18 0', 'to it.']].map(([x, a, m, b], i) => `<circle cx="${x}" cy="50" r="27" fill="${['#fff', '#FBE9B0', '#F2C94C'][i]}" stroke="${NAVY}" stroke-width="2.500"/><circle cx="${x - 9}" cy="44" r="2.800"/><circle cx="${x + 9}" cy="44" r="2.800"/><path transform="translate(${x} 54)" d="${m}" fill="none" stroke="${NAVY}" stroke-width="2.500" stroke-linecap="round"/>${text(x, 102, a, `${B} ${MID}`)}${b ? text(x, 122, b, `${B} ${MID}`) : ''}`).join('')
    + [100, 209].map((x) => `<path d="M${x} 50h22m-7-6l7 6-7 6" fill="none" stroke="${GOLD}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`).join('')),
  'if-two': () => box(262, 'Two lines. If it rains, I will take an umbrella: the rain cloud is in the future, tomorrow. If it rained, I would take an umbrella: this is about now, and now the sun is shining, the rain is only in my head.',
    `${text(16, 28, 'If it rains, I will take an umbrella.', B)}${line(78)}${tag(70, 78)}${cloud(250, 74)}${text(250, 110, 'maybe tomorrow', MID)}
<path d="M16 130H324" stroke="${GOLD}" stroke-width="1.500" stroke-dasharray="4 5"/>
${text(16, 156, 'If it rained, I would take an umbrella.', B)}${line(206)}${tag(70, 206)}${sun(135, 204)}${text(238, 196, 'It isn’t raining now.', MID)}${text(16, 244, 'The verb is past, but it means now.')}`),
  'mixed-then-now': () => box(176, 'A line with last night on the left and now on the right. Last night: I didn’t sleep well. An arrow goes from last night to now. Now: I’m tired. The sentence: If I had slept well, I wouldn’t be tired.',
    `${text(16, 28, 'If I had slept well, I wouldn’t be tired.', B)}${line(104)}<path d="M84 82Q170 32 250 78m-12-1l12 1 1-12" fill="none" stroke="${GOLD}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
<circle cx="70" cy="104" r="17" fill="${NAVY}"/><path d="M75 95a10 10 0 1 0 3 14 8 8 0 0 1-3-14z" fill="#F2C94C"/>${tag(270, 104)}${text(70, 142, 'last night', MID + ' ' + B)}${text(270, 142, 'the result', MID + ' ' + B)}${text(70, 162, 'I slept badly.', MID)}${text(270, 162, 'I’m tired.', MID)}`),
  'mixed-always-then': () => box(196, 'A line with now on the right. A long red bar goes over the whole line: I’m shy, always. One point in the past is the party: I didn’t talk to her. The sentence: If I weren’t so shy, I would have talked to her.',
    `${text(16, 28, 'If I weren’t so shy,', B)}${text(16, 48, 'I would have talked to her.', B)}<rect x="20" y="68" width="300" height="30" rx="15" fill="#FBE9B0" stroke="${GOLD}" stroke-width="2"/>${text(170, 88, 'I’m shy: then, now, always', MID)}${line(130)}<path d="M100 100v16" stroke="${GOLD}" stroke-width="3"/><circle cx="100" cy="130" r="9" fill="#F2C94C" stroke="${NAVY}" stroke-width="2"/>${tag(270, 130)}${text(100, 164, 'at the party', MID + ' ' + B)}${text(100, 184, 'I didn’t talk to her.', MID)}`),
  'places': () => box(236, 'Word order. I always walk to work: always stands before the verb. I am always hungry: always stands after am. I swim twice a week: twice a week stands at the end.',
    text(16, 28, 'before the verb', B) + blocks(38, [['I', 34], ['always', 74, 1], ['walk', 58], ['to work', 76]])
    + text(16, 102, 'after am, is, are', B) + blocks(112, [['I', 34], ['am', 46], ['always', 74, 1], ['hungry', 74]])
    + text(16, 176, 'at the end', B) + blocks(186, [['I', 34], ['swim', 60], ['twice a week', 116, 1]])),
};
/* what the English in the drawing means, for Czech help */
const CZ = {
  'repeat-now': 'Na obrázku: Vánoce slavíme každý rok. V pět ráno vstávám každý den. Teď si čtu.',
  'repeat-often': 'Na obrázku: V pět ráno vstávám každý den. Jednou týdně hrajeme tenis. Vánoce slavíme jednou za rok.',
  'used-to': 'Na obrázku: Chodil jsem do školy (každý den, teď už ne). Bydlel jsem v Pardubicích (teď už ne). Byl jsem v Římě (jednou).',
  'interview': 'Na obrázku: „Bydlíte v Pardubicích?“ „Dřív jsem tam bydlel. Teď bydlím tady.“',
  'get-used': 'Na obrázku: Je to nové. Zvykám si na to. Jsem na to zvyklý.',
  'if-two': 'Na obrázku: Jestli bude pršet, vezmu si deštník (možná zítra). Kdyby pršelo, vzal bych si deštník (teď neprší). Sloveso je v minulém čase, ale znamená teď.',
  'mixed-then-now': 'Na obrázku: Kdybych se dobře vyspal, nebyl bych unavený. V noci jsem spal špatně. Výsledek teď: jsem unavený.',
  'mixed-always-then': 'Na obrázku: Kdybych nebyl tak stydlivý, promluvil bych si s ní. Stydlivý jsem pořád. Na té párty jsem s ní nemluvil.',
  'places': 'Na obrázku: před slovesem (Do práce vždycky chodím pěšky), za am, is, are (Mám pořád hlad), na konci (Plavu dvakrát týdně).',
};
module.exports = (name) => { if (!PICS[name] || !CZ[name]) throw new Error('no drawn picture ' + name); return `${PICS[name]()}<span class="lfcz" lang="cs">${CZ[name]}</span>`; };
