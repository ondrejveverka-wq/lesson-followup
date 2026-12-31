/* A small drawing kit for the topic articles (Ondrej's rule, 31 Dec 2026: at least three visuals in every article, and each must help to understand the point).
   One look for all drawings, readable at 390 px (letters 15 or more in a 340 wide drawing). *word* in a text is drawn red and bold.
   Used by _pics2.js; the older drawings in _pics.js have their own code. */
const NAVY = '#0E1A33', GOLD = '#D9B968', RED = '#B3372F', GREEN = '#2F6B4A', YEL = '#F2C94C', CREAM = '#FBE9B0', BLUE = '#DCE6F2', WOOD = '#7A4B22';
/* the hyphen is written as a code: the build puts -ing into a span so that it does not break, and a span is not allowed in a drawing */
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/-/g, '&#45;');
const plain = (s) => String(s).replace(/\*/g, '');
const mark = (s) => esc(s).replace(/\*(.+?)\*/g, `<tspan font-weight="700" fill="${RED}">$1</tspan>`);
/* rough width of a text at 15 px, so that a box is never too narrow; the build stops when a text cannot fit */
const wide = (s, size = 15) => [...plain(s)].reduce((n, c) => n + (/[mwMW—@]/.test(c) ? 12.6 : /[A-Z]/.test(c) ? 10.2 : /[iljtfrI.,:;’'!|() ]/.test(c) ? 5 : 8.5), 0) * size / 15;
const fit = (s, max, size = 15) => { if (wide(s, size) > max) throw new Error(`_draw.js: too long for the drawing (${Math.round(wide(s, size))} of ${max}): ${s}`); return s; };
const T = (x, y, s, o = '', size = 15) => `<text x="${x}" y="${y}" font-size="${size}" ${o}>${mark(s)}</text>`;
const MID = 'text-anchor="middle"', B = 'font-weight="700"', ST = `stroke="${NAVY}" stroke-width="2.500" stroke-linejoin="round" stroke-linecap="round"`;
const card = (h, alt, inner) => `<svg viewBox="0 0 340 ${h}" role="img" aria-label="${esc(plain(alt)).replace(/"/g, '&quot;')}" style="display:block;width:100%;max-width:560px;height:auto;margin:14px 0 18px"><rect x="1.5" y="1.5" width="337" height="${h - 3}" rx="14" fill="#FFFDF6" stroke="${GOLD}" stroke-width="2"/><g font-family="'DM Sans',system-ui,sans-serif" fill="${NAVY}">${inner}</g></svg>`;
const dash = (x1, y1, x2, y2) => `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${GOLD}" stroke-width="1.500" stroke-dasharray="4 5"/>`;
const arrow = (x1, y1, x2, y2, c = GOLD, w = 3.5) => { const a = Math.atan2(y2 - y1, x2 - x1), p = (t) => `${(x2 - 9 * Math.cos(a + t)).toFixed(1)} ${(y2 - 9 * Math.sin(a + t)).toFixed(1)}`; return `<path d="M${x1} ${y1}L${x2} ${y2}M${p(0.65)}L${x2} ${y2}L${p(-0.65)}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`; };

/* icons: each is drawn around 0,0 and is about 56 wide */
const face = (x, y, r, mood) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${YEL}" ${ST}/><circle cx="${x - r * 0.35}" cy="${y - r * 0.15}" r="1.9" fill="${NAVY}"/><circle cx="${x + r * 0.35}" cy="${y - r * 0.15}" r="1.9" fill="${NAVY}"/><path d="M${x - r * 0.4} ${y + r * (mood < 0 ? 0.5 : 0.3)}q${r * 0.4} ${r * 0.4 * mood} ${r * 0.8} 0" fill="none" ${ST}/>`;
const I = {
  person: () => `<circle cx="0" cy="-13" r="12" fill="${YEL}" ${ST}/><path d="M-22 26q0-23 22-23t22 23z" fill="${GREEN}" ${ST}/>`,
  people: () => `<g transform="translate(-14 0)">${I.person()}</g><g transform="translate(16 2)"><circle cx="0" cy="-13" r="12" fill="${CREAM}" ${ST}/><path d="M-22 24q0-21 22-21t22 21z" fill="${RED}" ${ST}/></g>`,
  crowd: () => [[-24, 0], [0, -6], [24, 0]].map(([x, y]) => `<circle cx="${x}" cy="${y - 8}" r="8" fill="${YEL}" ${ST}/><path d="M${x - 13} ${y + 18}q0-15 13-15t13 15z" fill="${GREEN}" ${ST}/>`).join(''),
  happy: () => face(0, 0, 22, 1), sad: () => face(0, 0, 22, -1), flat: () => face(0, 0, 22, 0),
  bored: () => `${face(0, 0, 22, 0)}<path d="M-13-6h9M4-6h9" ${ST}/>`,
  house: () => `<path d="M-22 -2v28h44V-2" fill="${CREAM}" ${ST}/><path d="M-30 0L0-26 30 0z" fill="${RED}" ${ST}/><path d="M-6 26V8H6v18" fill="#fff" ${ST}/>`,
  clock: () => `<circle r="24" fill="${CREAM}" ${ST}/><path d="M0-15V0l10 7" fill="none" ${ST}/>`,
  sun: () => `<circle r="13" fill="${YEL}" ${ST}/>${[0, 45, 90, 135, 180, 225, 270, 315].map((a) => `<path d="M0-19v-7" transform="rotate(${a})" ${ST}/>`).join('')}`,
  rain: () => `<path d="M-20 4a11 11 0 0 1 1-22 15 15 0 0 1 28-3 12.500 12.500 0 0 1 11 25z" fill="${BLUE}" ${ST}/><path d="M-13 12l-4 10M0 12l-4 10M13 12l-4 10" stroke="#2F6DB3" stroke-width="3" stroke-linecap="round"/>`,
  cloud: () => `<path d="M-20 14a11 11 0 0 1 1-22 15 15 0 0 1 28-3 12.500 12.500 0 0 1 11 25z" fill="${BLUE}" ${ST}/>`,
  sea: () => `<path d="M-29 -4q7-10 14.500 0t14.500 0 14.500 0 14.500 0v26h-58z" fill="${BLUE}" ${ST}/><path d="M-20 8q5-6 10 0t10 0M2 15q5-6 10 0t10 0" fill="none" stroke="#2F6DB3" stroke-width="3" stroke-linecap="round"/>`,
  umbrella: () => `<path d="M-26 0a26 24 0 0 1 52 0q-6-6-13 0-6-6-13 0-6-6-13 0-7-6-13 0z" fill="${RED}" ${ST}/><path d="M0 0v20a6 6 0 0 0 12 0" fill="none" ${ST}/>`,
  cup: () => `<path d="M-18-8h32v18a14 14 0 0 1-14 14h-4a14 14 0 0 1-14-14z" fill="#fff" ${ST}/><path d="M14-4h5a7 7 0 0 1 0 14h-5" fill="none" ${ST}/><path d="M-9-15q-4-5 0-10M3-15q-4-5 0-10" fill="none" stroke="${GOLD}" stroke-width="2.500" stroke-linecap="round"/>`,
  cake: () => `<path d="M-24 2h48v22h-48z" fill="${CREAM}" ${ST}/><path d="M-24 2q6 9 12 0 6 9 12 0 6 9 12 0 6 9 12 0" fill="${RED}" ${ST}/><path d="M0 0v-14" ${ST}/><path d="M0-24q5 5 0 9-5-4 0-9z" fill="${YEL}" stroke="${NAVY}" stroke-width="1.500"/>`,
  slice: () => `<path d="M-22 14L18-8v30h-40z" fill="${CREAM}" ${ST}/><path d="M-22 14L18-8v8L-22 22z" fill="${RED}" ${ST}/>`,
  key: () => `<circle cx="-13" cy="0" r="11" fill="${YEL}" ${ST}/><circle cx="-13" cy="0" r="3.500" fill="#fff" ${ST}/><path d="M-2 0h28v9M16 0v7" fill="none" ${ST}/>`,
  car: () => `<path d="M-28 12V2l8-3 7-12h20l9 12 12 3v10z" fill="${RED}" ${ST}/><path d="M-10-2l4-7h5v7zM5-9h4l5 7H5z" fill="#fff" stroke="${NAVY}" stroke-width="1.500"/><circle cx="-14" cy="13" r="6" fill="#fff" ${ST}/><circle cx="15" cy="13" r="6" fill="#fff" ${ST}/>`,
  bus: () => `<rect x="-29" y="-17" width="58" height="32" rx="6" fill="${YEL}" ${ST}/><path d="M-22-10h12v10h-12zM-5-10H7V0H-5zM12-10h11V0H12z" fill="#fff" stroke="${NAVY}" stroke-width="1.500"/><circle cx="-15" cy="16" r="6" fill="#fff" ${ST}/><circle cx="15" cy="16" r="6" fill="#fff" ${ST}/>`,
  book: () => `<path d="M0-13q-12-8-27-4v30q15-4 27 4 12-8 27-4v-30q-15-4-27 4z" fill="#fff" ${ST}/><path d="M0-13v30" ${ST}/><path d="M-20-7q7-1 13 2M-20 1q7-1 13 2M20-7q-7-1-13 2M20 1q-7-1-13 2" fill="none" stroke="${GOLD}" stroke-width="2.500" stroke-linecap="round"/>`,
  phone: () => `<rect x="-14" y="-25" width="28" height="50" rx="6" fill="${NAVY}"/><rect x="-10" y="-19" width="20" height="34" rx="2" fill="${BLUE}"/><circle cy="20" r="2.300" fill="#fff"/>`,
  bed: () => `<path d="M-28-14v36M28 6v16M-28 14h56" ${ST} fill="none"/><path d="M-28 2h56v12h-56z" fill="${BLUE}" ${ST}/><rect x="-24" y="-7" width="17" height="9" rx="4" fill="#fff" ${ST}/>`,
  ball: () => `<circle r="19" fill="#D7E37A" ${ST}/><path d="M-14-12q12 12 0 24M14-12q-12 12 0 24" fill="none" ${ST}/>`,
  dog: () => `<path d="M-22 22V-2h30l4-15 5 5h9v9l-8 4v21h-6V10h-22v12z" fill="#C98B4E" ${ST}/><path d="M-22-2q-8-3-7-13" fill="none" ${ST}/><circle cx="17" cy="-8" r="1.700" fill="${NAVY}"/>`,
  cat: () => `<path d="M-17-8l-1-15 10 7h16l10-7-1 15a18 18 0 1 1-34 0z" fill="#E6A15A" ${ST}/><circle cx="-7" cy="0" r="2" fill="${NAVY}"/><circle cx="7" cy="0" r="2" fill="${NAVY}"/><path d="M-3 7l3 2 3-2M-24 3l9 2M24 3l-9 2" fill="none" ${ST}/>`,
  heart: () => `<path d="M0 22C-34-2-20-24-8-20q6 2 8 9 2-7 8-9c12-4 26 18-8 42z" fill="${RED}" ${ST}/>`,
  letter: () => `<rect x="-26" y="-17" width="52" height="34" rx="4" fill="#fff" ${ST}/><path d="M-26-14L0 6l26-20" fill="none" ${ST}/>`,
  door: () => `<rect x="-15" y="-26" width="30" height="50" rx="2" fill="#C98B4E" ${ST}/><circle cx="8" cy="0" r="2.500" fill="${YEL}" stroke="${NAVY}" stroke-width="1.500"/><path d="M-24 24h48" ${ST}/>`,
  shirt: () => `<path d="M-10-20l-18 10 6 13 7-4v24h30V-1l7 4 6-13-18-10q-10 9-20 0z" fill="#2F6DB3" ${ST}/>`,
  redshirt: () => I.shirt().replace('#2F6DB3', RED),
  shoe: () => `<path d="M-24-12h14q3 12 22 14 13 2 13 12h-49z" fill="${RED}" ${ST}/><path d="M-24 14h49" ${ST}/>`,
  coins: () => `<ellipse cx="0" cy="14" rx="20" ry="7" fill="${YEL}" ${ST}/><ellipse cx="0" cy="5" rx="20" ry="7" fill="${YEL}" ${ST}/><ellipse cx="0" cy="-4" rx="20" ry="7" fill="${YEL}" ${ST}/>`,
  bill: () => `<rect x="-28" y="-15" width="56" height="30" rx="4" fill="#CFE3D2" ${ST}/><circle r="8" fill="#fff" ${ST}/>`,
  bottle: () => `<path d="M-6-26H6v12q8 5 8 14v24h-28V0q0-9 8-14z" fill="${BLUE}" ${ST}/><path d="M-14 5h28v12h-28z" fill="#fff" ${ST}/>`,
  glass: () => `<path d="M-14-20h28l-4 42h-20z" fill="#fff" ${ST}/><path d="M-12.500-4h25l-2.500 26h-20z" fill="${BLUE}" ${ST}/>`,
  bread: () => `<path d="M-26 16V-2q-6-14 12-15h28q18 1 12 15v18z" fill="#D9A15B" ${ST}/><path d="M-10-8l-4 10M2-8L-2 2M14-8l-4 10" ${ST}/>`,
  apple: () => `<path d="M0-10q-20-8-20 12 0 20 13 22 4 0 7-3 3 3 7 3 13-2 13-22 0-20-20-12z" fill="${RED}" ${ST}/><path d="M0-10q0-9 8-13" fill="none" ${ST}/>`,
  apples: () => [[-17, 6], [17, 6], [0, -12]].map(([x, y]) => `<g transform="translate(${x} ${y}) scale(.62)">${I.apple()}</g>`).join(''),
  box: () => `<path d="M-24-8h48v32h-48z" fill="${CREAM}" ${ST}/><path d="M-24-8l-9-10M24-8l9-10M0-8v32" ${ST}/>`,
  chair: () => `<path d="M-14-24v46M14 0v22M-14 2h28" fill="none" stroke="${WOOD}" stroke-width="5" stroke-linecap="round"/>`,
  tv: () => `<rect x="-27" y="-20" width="54" height="34" rx="4" fill="${NAVY}"/><rect x="-22" y="-15" width="44" height="24" fill="${BLUE}"/><path d="M-10 21h20" ${ST}/>`,
  pc: () => `<rect x="-22" y="-20" width="44" height="29" rx="3" fill="${BLUE}" ${ST}/><path d="M-29 15h58l-5 6h-48z" fill="#fff" ${ST}/>`,
  mountain: () => `<path d="M-30 22L-6-20 6 0l6-8 18 30z" fill="${GREEN}" ${ST}/><path d="M-6-20l-7 13 6-3 4 5 5-3z" fill="#fff" ${ST}/>`,
  tree: () => `<path d="M0-26l15 20h-7l11 16h-38l11-16h-7z" fill="${GREEN}" ${ST}/><path d="M0 10v14" stroke="${WOOD}" stroke-width="6" stroke-linecap="round"/>`,
  plane: () => `<path d="M28-10q5-4 0-7-4-2-10 3L6-5-20-13l-5 4L-5 5l-9 9-9-1-4 4 12 5 5 12 4-4-1-9 9-9L16 32l4-5L12 2z" transform="scale(.82) translate(0 -6)" fill="#fff" ${ST}/>`,
  bin: () => `<path d="M-16-12h32l-3 36h-26z" fill="${BLUE}" ${ST}/><path d="M-21-12h42M-6-12v-6H6v6M-6-3l1 19M6-3l-1 19" fill="none" ${ST}/>`,
  gift: () => `<rect x="-21" y="-6" width="42" height="29" fill="${RED}" ${ST}/><path d="M0-6v29M-21 6h42" stroke="${YEL}" stroke-width="5"/><path d="M0-6q-18-16-14 0M0-6q18-16 14 0" fill="none" ${ST}/>`,
  no: () => `<circle r="22" fill="#fff" stroke="${RED}" stroke-width="5"/><path d="M-15 15l30-30" stroke="${RED}" stroke-width="5"/>`,
  tick: () => `<circle r="22" fill="${GREEN}" ${ST}/><path d="M-10 1l7 8 14-17" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`,
  cross: () => `<circle r="22" fill="${RED}" ${ST}/><path d="M-9-9l18 18M9-9L-9 9" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`,
  ask: () => `<circle r="22" fill="${YEL}" ${ST}/><text x="0" y="10" font-size="28" ${B} ${MID}>?</text>`,
  work: () => `<rect x="-26" y="-11" width="52" height="33" rx="5" fill="#C98B4E" ${ST}/><path d="M-9-11v-8H9v8M-26 4h52" fill="none" ${ST}/>`,
  run: () => `<circle cx="7" cy="-19" r="7" fill="${YEL}" ${ST}/><path d="M3-10l-6 16 12 6-3 14M-3 6l-7 9h-12M2-6l-13 1-6 9M4-6l8 8h10" fill="none" stroke="${NAVY}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`,
  walk: () => `<circle cx="2" cy="-20" r="7" fill="${YEL}" ${ST}/><path d="M1-11v18M1 7l-9 17M1 7l9 17M1-6l-9 9M1-6l10 7" fill="none" stroke="${NAVY}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`,
  pan: () => `<path d="M-26 0h36q0 16-18 16T-26 0z" fill="${NAVY}"/><path d="M10 3h20" stroke="${WOOD}" stroke-width="6" stroke-linecap="round"/><path d="M-17-7q-4-6 0-11M-8-7q-4-6 0-11M1-7q-4-6 0-11" fill="none" stroke="${GOLD}" stroke-width="2.500" stroke-linecap="round"/>`,
  talk: () => `<path d="M-26-18h52v30H2l-11 11v-11h-17z" fill="#fff" ${ST}/><path d="M-16-8h32M-16 2h20" stroke="${GOLD}" stroke-width="3" stroke-linecap="round"/>`,
  shop: () => `<path d="M-24-4v28h48V-4" fill="#fff" ${ST}/><path d="M-28-4l5-18h46l5 18q-7 8-14 0-7 8-14 0-7 8-14 0-7 8-14 0z" fill="${RED}" ${ST}/><path d="M-15 24V9h12v15M4 9h13v8H4z" fill="${BLUE}" ${ST}/>`,
  ruler: () => `<rect x="-29" y="-9" width="58" height="18" rx="2" fill="${YEL}" ${ST}/><path d="M-20-9v8M-10-9v5M0-9v8M10-9v5M20-9v8" ${ST}/>`,
  star: () => `<path d="M0-24l7 16 17 1-13 11 5 17L0 12l-16 9 5-17L-24-7l17-1z" fill="${YEL}" ${ST}/>`,
  fire: () => `<path d="M0-26q18 16 17 32a17 17 0 0 1-34 0q0-10 7-16 1 7 5 8Q-6-12 0-26z" fill="${RED}" ${ST}/><path d="M0 4q8 6 7 12a7 7 0 0 1-14 0q0-6 7-12z" fill="${YEL}"/>`,
  city: () => `<path d="M-28 24V-6h15v-16H4v12h10v-6h14v40z" fill="${BLUE}" ${ST}/><path d="M-22 4h4M-22 12h4M-8-12h6M-8-3h6M-8 6h6M12-2h6M12 8h6" stroke="${NAVY}" stroke-width="2.500"/>`,
  pot: () => `<path d="M-20-6h40v22q0 8-8 8h-24q-8 0-8-8z" fill="${BLUE}" ${ST}/><path d="M-28-1h8M20-1h8M-24-6h48" ${ST}/><path d="M-8-12q-4-6 0-12M6-12q-4-6 0-12" fill="none" stroke="${GOLD}" stroke-width="2.500" stroke-linecap="round"/>`,
  catin: () => `<g transform="translate(0 -9) scale(.72)">${I.cat()}</g><path d="M-24 0h48v26h-48z" fill="${CREAM}" ${ST}/>`,
  catunder: () => `<path d="M-30-26v50M30-10v34M-30-4h60" ${ST} fill="none"/><path d="M-30-12h60v9h-60z" fill="${BLUE}" ${ST}/><g transform="translate(0 13) scale(.5)">${I.cat()}</g>`,
  catnext: () => `<g transform="translate(-16 6) scale(.62)">${I.cat()}</g><g transform="translate(17 2) scale(.72)">${I.bin()}</g>`,
  none: () => '',
};
/* a clock that shows the real time: 'clock5:30' */
const clock = (h, m) => { const p = (a, r) => `${(r * Math.sin(a)).toFixed(1)} ${(-r * Math.cos(a)).toFixed(1)}`, t = Math.PI * 2; return `<circle r="25" fill="${CREAM}" ${ST}/>${[0, 1, 2, 3].map((i) => `<path d="M${p(i * t / 4, 21)}L${p(i * t / 4, 18)}" stroke="${NAVY}" stroke-width="2"/>`).join('')}<path d="M0 0L${p((h % 12 + m / 60) * t / 12, 10)}" ${ST}/><path d="M0 0L${p(m * t / 60, 17)}" stroke="${RED}" stroke-width="2.500" stroke-linecap="round"/>`; };
const icon = (name, x, y, k = 1) => { const c = /^clock(\d+):(\d\d)$/.exec(name); if (c) return `<g transform="translate(${x} ${y})${k === 1 ? '' : ` scale(${k})`}">${clock(+c[1], +c[2])}</g>`; if (!I[name]) throw new Error('_draw.js: no icon ' + name); return `<g transform="translate(${x} ${y})${k === 1 ? '' : ` scale(${k})`}">${I[name]()}</g>`; };

/* two panels next to each other: [icon, bold line, line under it] ; the lines may have a second row after | */
function pair(alt, a, b) {
  const two = [a, b].some((p) => /\|/.test(p[1])), low = [a, b].some((p) => /\|/.test(p[2] || '')), y0 = two ? 122 : 104, h = y0 + (a[2] || b[2] ? 24 + (low ? 19 : 0) : 4) + 14;
  return card(h, alt, [a, b].map(([ic, t, n], i) => { const x = i ? 255 : 85; return icon(ic, x, 46) + t.split('|').map((l, k) => T(x, 104 + k * 19, fit(l, 162), `${MID} ${B}`)).join('') + (n ? n.split('|').map((l, k) => T(x, y0 + 24 + k * 19, fit(l, 162), MID)).join('') : ''); }).join('') + dash(170, 14, 170, h - 14));
}
/* rows with a picture: [icon, bold line, line under it] */
function rows(alt, list) {
  return card(14 + list.length * 74, alt, list.map(([ic, t, n], i) => `${icon(ic, 44, 44 + i * 74, 0.92)}${T(86, n ? 40 + i * 74 : 50 + i * 74, fit(t, 246), B)}${n ? T(86, 61 + i * 74, fit(n, 246)) : ''}${i ? dash(12, 7 + i * 74, 328, 7 + i * 74) : ''}`).join(''));
}
/* how a form changes: [from, to, note] in a row; the note stands under the row */
function flow(alt, list) {
  let y = 16; const out = list.map(([a, b, n]) => { const s = `<rect x="14" y="${y}" width="136" height="36" rx="9" fill="#fff" stroke="${GOLD}" stroke-width="2"/>${T(82, y + 23, fit(a, 130), MID)}${arrow(157, y + 18, 183, y + 18)}<rect x="190" y="${y}" width="136" height="36" rx="9" fill="${CREAM}" stroke="${NAVY}" stroke-width="2"/>${T(258, y + 23, fit(b, 130), MID)}${n ? T(16, y + 56, fit(n, 312)) : ''}`; y += n ? 72 : 46; return s; });
  return card(y + 4, alt, out.join(''));
}
/* a long sentence that changes: every line in its own box, an arrow down between them; a second field = small note on the arrow */
function down(alt, list) {
  let y = 14; const out = list.map(([t, n], i) => { const last = i === list.length - 1, s = `<rect x="14" y="${y}" width="312" height="38" rx="9" fill="${last ? CREAM : '#fff'}" stroke="${last ? NAVY : GOLD}" stroke-width="2"/>${T(170, y + 25, fit(t, 304), MID)}${last ? '' : arrow(36, y + 43, 36, y + 65)}${!last && n ? T(54, y + 59, fit(n, 270)) : ''}`; y += last ? 38 : 70; return s; });
  return card(y + 14, alt, out.join(''));
}
/* a talk: [L or R, line, second line] */
function talk(alt, list) {
  let y = 14; const out = list.map(([side, ...ls]) => { const w = Math.min(258, Math.max(...ls.map((l) => wide(fit(l, 238)))) + 26), h = 18 + ls.length * 19, r = side === 'R', x = r ? 280 - w : 60; const s = `<g transform="translate(${r ? 308 : 32} ${y + h / 2 - 2}) scale(.66)">${r ? `<circle cx="0" cy="-13" r="12" fill="${CREAM}" ${ST}/><path d="M-22 26q0-23 22-23t22 23z" fill="${RED}" ${ST}/>` : I.person()}</g><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${r ? CREAM : '#fff'}" stroke="${r ? NAVY : GOLD}" stroke-width="2"/>${ls.map((l, i) => T(x + 13, y + 24 + i * 19, l)).join('')}`; y += Math.max(h, 40) + 10; return s; });
  return card(y + 4, alt, out.join(''));
}
/* time lines: { mark: 'now' or another word, at: 170 } and rows [sentence, what is drawn, note]; drawn = dot x · bar x1 x2 · to x1 x2 (a band with an arrow end) · many x x x · open x */
function time(alt, list, { mark: m = 'now', at = 170 } = {}) {
  const h = 44 + list.length * 66 + 2;
  const draw = (d, y) => d.split(';').map((p) => { const [k, ...n] = p.trim().split(/\s+/), v = n.map(Number); if (k === 'dot' || k === 'many') return v.map((x) => `<circle cx="${x}" cy="${y}" r="8" fill="${YEL}" ${ST}/>`).join(''); if (k === 'open') return v.map((x) => `<circle cx="${x}" cy="${y}" r="8" fill="#fff" ${ST} stroke-dasharray="3 4"/>`).join(''); if (k === 'bar') return `<rect x="${v[0]}" y="${y - 8}" width="${v[1] - v[0]}" height="16" rx="8" fill="${YEL}" ${ST}/>`; if (k === 'to') return `<rect x="${v[0]}" y="${y - 6}" width="${v[1] - v[0]}" height="12" rx="6" fill="${CREAM}" stroke="${GOLD}" stroke-width="2"/>${arrow(v[0] + 14, y, v[1] - 5, y, RED, 3)}`; throw new Error('_draw.js: what is ' + p); }).join('');
  const w = wide(m) + 22;
  return card(h, alt, `<path d="M${at} 34V${h - 12}" stroke="${RED}" stroke-width="2.500" stroke-dasharray="5 5"/><rect x="${at - w / 2}" y="10" width="${w}" height="24" rx="12" fill="${RED}"/><text x="${at}" y="27" font-size="15" ${B} ${MID} fill="#fff">${esc(m)}</text>` + list.map(([t, d, n], i) => { const y = 62 + i * 66; if (wide(t) + (n ? wide(n) + 14 : 0) > 316) throw new Error('_draw.js: row too long: ' + t); return `<path d="M16 ${y + 30}H318" stroke="${GOLD}" stroke-width="3" stroke-linecap="round"/><rect x="12" y="${y - 15}" width="316" height="22" fill="#FFFDF6"/>${T(16, y, t, B)}${n ? `<text x="324" y="${y}" font-size="15" text-anchor="end">${esc(n)}</text>` : ''}${draw(d, y + 30)}`; }).join(''));
}
/* a scale from little to much: [word, 0 to 100, note] */
function scale(alt, list) {
  return card(18 + list.length * 40, alt, list.map(([t, p, n], i) => { const y = 14 + i * 40, b = Math.max(22, 1.84 * p), w = n ? wide(n) : 0, inside = b >= w + 16; if (!inside && 184 - b < w + 14) throw new Error(`_draw.js: the note does not fit in or behind the bar: ${n}`); return `${T(16, y + 22, fit(t, 122), B)}<rect x="142" y="${y + 6}" width="184" height="22" rx="11" fill="#fff" stroke="${GOLD}" stroke-width="2"/><rect x="142" y="${y + 6}" width="${b}" height="22" rx="11" fill="${p >= 75 ? RED : p >= 40 ? YEL : BLUE}" stroke="${NAVY}" stroke-width="2"/>${n ? `<text x="${inside ? 152 : 318}" y="${y + 22}" font-size="15" ${inside ? '' : 'text-anchor="end"'} fill="${inside && p >= 75 ? '#fff' : NAVY}">${esc(n)}</text>` : ''}`; }).join(''));
}
/* word order: rows of blocks, a block that starts with ! is the important one ; a row may be [title, blocks] */
function blocks(alt, list) {
  let y = 12; const out = list.map(([title, words]) => { let x = 14, s = title ? T(16, y + 16, fit(title, 312), B) : ''; if (title) y += 26; for (const q of words) { const hot = q[0] === '!', w0 = hot ? q.slice(1) : q, w = wide(w0) + 17; if (x > 14 && x + w > 328) { x = 14; y += 40; } if (x + w > 330) throw new Error('_draw.js: block too long: ' + w0); s += `<rect x="${x}" y="${y}" width="${w.toFixed(1)}" height="34" rx="9" fill="${hot ? YEL : '#fff'}" stroke="${hot ? NAVY : GOLD}" stroke-width="2"/>${T((x + w / 2).toFixed(1), y + 22, w0, `${MID} ${hot ? B : ''}`)}`; x += w + 5; } y += 48; return s; });
  return card(y, alt, out.join(''));
}
module.exports = { pair, rows, flow, down, talk, time, scale, blocks, icons: Object.keys(I), icon, card };
