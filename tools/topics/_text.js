/* Topic articles written as plain text: tools/topics/NAME.txt (28 Dec 2026). The format is described in README.md.
   parse(text, file) gives the same object as a NAME.js file, plus what only the text articles have: title, see, src, toc. */
const pic = require('./_pics.js');
const esc = (s) => String(s).replace(/&(?!\w+;)/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const slugify = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
const SOURCES = { 'CERMAT': 'https://maturita.cermat.cz/', 'Cambridge Dictionary': 'https://dictionary.cambridge.org/', 'Cambridge Grammar': 'https://dictionary.cambridge.org/grammar/british-grammar/', 'Oxford Learner’s Dictionaries': 'https://www.oxfordlearnersdictionaries.com/', 'Longman Dictionary': 'https://www.ldoceonline.com/', 'Merriam-Webster': 'https://www.merriam-webster.com/', 'British Council LearnEnglish': 'https://learnenglish.britishcouncil.org/', 'Britannica': 'https://www.britannica.com/', 'NHS': 'https://www.nhs.uk/', 'Cambridge English': 'https://www.cambridgeenglish.org/', 'NASA': 'https://www.nasa.gov/history/55-years-ago-apollo-12-makes-a-pinpoint-landing-on-the-moon',
  'NASA: Artemis II record': 'https://www.nasa.gov/news-release/nasas-artemis-ii-crew-eclipses-record-for-farthest-human-spaceflight', 'US National Archives: signing the Declaration': 'https://prologue.blogs.archives.gov/2016/08/02/making-it-official-the-day-the-declaration-of-independence-was-signed', 'US National Archives: 13th Amendment': 'https://www.archives.gov/milestone-documents/13th-amendment', 'History: Montgomery bus boycott': 'https://www.history.com/articles/montgomery-bus-boycott', 'JSTOR Daily: the American Dream': 'https://daily.jstor.org/james-truslow-adams-dreaming-american-dream',
  'Essential Vermeer: Han van Meegeren': 'https://www.essentialvermeer.com/misc/van_meegeren.html', 'Wikipedia: Han van Meegeren': 'https://en.wikipedia.org/wiki/Han_van_Meegeren', 'British Council: deductions about the past': 'https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/modals-deductions-about-past',
  'Jewish Museum Berlin: Hanukkah': 'https://www.jmberlin.de/en/hanukkah', 'National Geographic: Diwali': 'https://www.nationalgeographic.com/history/article/diwali-history-customs-indian-festival-of-lights', 'History: Eid al-Fitr': 'https://www.history.com/articles/eid-al-fitr', 'Japan Travel: New Year': 'https://en.japantravel.com/guide/new-years-in-japan/55887',
  'Apple Newsroom': 'https://www.apple.com/newsroom/2026/06/due-to-dma-siri-ai-delayed-in-eu-for-ios-27-and-ipados-27/', 'European Commission: Digital Markets Act': 'https://digital-markets-act.ec.europa.eu/about-dma_en', 'British Council: reported speech': 'https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/reported-speech-statements' };

function parse(text, file, EX) {
  const fail = (m) => { throw new Error(`tools/topics/${file}: ${m}`); };
  const links = new Set();
  const inline = (s) => esc(s)
    .replace(/\[\[([a-z0-9-]+)\|([^\]]+)\]\]/g, (_, k, t) => { if (!EX[k]) fail(`no exercise ${k}`); links.add(k); return `<a class="art-ex" href="e/${k}.html">${t}</a>`; })
    .replace(/\[\[topic:([a-z0-9-]+)\|([^\]]+)\]\]/g, '<a class="art-ex" href="topic-$1.html">$2</a>')
    .replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>');
  const two = (s) => { const i = s.indexOf(' ~ '); if (i >= 0 && s.indexOf(' ~ ', i + 3) > 0) fail('two " ~ " in: ' + s); return i < 0 ? [s.trim(), ''] : [s.slice(0, i).trim(), s.slice(i + 3).trim()]; };
  const cz = (s) => (s ? `<span class="lfcz" lang="cs">${inline(s)}</span>` : '');
  const A = { text: true, faq: [], mistakes: [], links: [], toc: [], see: [], src: [], wg: [] };
  const traps = [], out = []; let table = null, talk = null, open = false;
  const flush = () => {
    if (table) { const [h, ...rows] = table, head = h.some(Boolean);
      out.push(`<div class="art-t"><table class="c${h.length}">${head ? `<thead><tr>${h.map((c) => `<th>${two(c)[0] ? inline(two(c)[0]) : ''}${cz(two(c)[1])}</th>`).join('')}</tr></thead>` : ''}<tbody>${rows.map((r) => { if (r.length !== h.length) fail(`table row with ${r.length} cells, not ${h.length}: ${r.join(' | ')}`); return `<tr>${r.map((c, i) => { const [e, x] = two(c), t = i ? 'td' : 'th'; return `<${t}${x ? ' class="cz-skip"' : ''}>${inline(e)}${cz(x)}</${t}>`; }).join('')}</tr>`; }).join('')}</tbody></table></div>`); table = null; }
    if (talk) { const who = [...new Set(talk.map((l) => l[0]))]; out.push(`<div class="art-talk">${talk.map(([w, e, x]) => `<p class="${who.indexOf(w) % 2 ? 'b' : 'a'}">${w ? `<small>${esc(w)}</small>` : ''}${inline(e)}${cz(x)}</p>`).join('')}</div>`); talk = null; }
  };
  for (const raw of text.split('\n')) {
    const l = raw.trim(); if (!l) continue; let m;
    if (!l.startsWith('|')) { if (table) flush(); } if (!l.startsWith('> ')) { if (talk) flush(); }
    if (!open && !l.startsWith('## ') && (m = l.match(/^([a-z]+): (.*)$/))) { if (m[1] === 'wg') { const w = m[2].split(' | '); if (w.length !== 3 || !/___/.test(w[0])) fail(`worksheet line: ${l}`); A.wg.push(w); } else A['_' + m[1]] = m[2]; continue; }
    if (l.startsWith('## ')) { const [e, x] = l.slice(3).split(' || '); if (!x) fail(`heading without Czech: ${l}`); if (open) out.push('</section>'); const id = slugify(e); A.toc.push([id, e, x]); out.push(`<section class="art-s" id="${id}"><h2>${inline(e)}</h2>${cz(x)}`); open = true; continue; }
    if (l.startsWith('pic: ')) { if (!open) fail(`picture before the first heading: ${l}`); out.push(pic(l.slice(5).trim())); continue; }
    if (l.startsWith('|')) { const c = l.slice(1).split(' | ').map((x) => x.trim()); (table = table || []).push(c); continue; }
    if (l.startsWith('> ')) { const [e, x] = two(l.slice(2)); if (!x) fail(`line without Czech: ${l}`); const w = e.match(/^([^:.?!]{1,24}): (.*)$/); (talk = talk || []).push(w ? [w[1], w[2], x] : ['', e, x]); continue; }
    if (l.startsWith('! ')) { const [e, x] = two(l.slice(2)), p = e.split(' → '); if (p.length !== 2 || !x) fail(`a mistake needs "wrong → right ~ Czech": ${l}`); traps.push([p[0], p[1], x]); continue; }
    if (l.startsWith('? ')) { const [e, x] = two(l.slice(2)), q = e.split(' || '), c = x.split(' || '); if (q.length !== 2 || c.length !== 2) fail(`a question needs "Q || A ~ CZ Q || CZ A": ${l}`); A.faq.push([q[0].trim(), q[1].trim(), c[0].trim(), c[1].trim()]); continue; }
    if (!open) fail(`text before the first heading: ${l}`);
    const [e, x] = two(l); if (!x) fail(`paragraph without Czech: ${l}`); out.push(`<p>${inline(e)}</p>${cz(x)}`);
  }
  flush(); if (open) out.push('</section>');
  if (traps.length) { A.toc.push(['traps', 'Mistakes Czech speakers make', 'Chyby, které Češi dělají']); out.push(`<section class="art-s" id="traps"><h2>Mistakes Czech speakers make</h2>${cz('Chyby, které Češi dělají')}<ul class="art-x">${traps.map(([w, r, x]) => `<li><p class="no"><span class="vh">Wrong: </span>${inline(w)}</p><p class="ok"><span class="vh">Right: </span>${inline(r)}</p>${cz(x)}</li>`).join('')}</ul></section>`); }
  for (const k of ['topic', 'title', 'lead', 'see', 'src']) if (!A['_' + k]) fail(`"${k}:" is missing`);
  if (links.size < 3) fail(`only ${links.size} exercise links in the text, 3 are needed`);
  A.name = A._topic; A.cz = A._cz; A.title = A._title; A.titleCz = A._titlecz || ''; [A.intro, A.czIntro] = two(A._lead).map((s) => s.replace(/\*\*/g, ''));
  A.short = A._short || ''; A.see = A._see.split('; '); A.links = A.see.map((n) => [n]); A.shelf = A._shelf || '';
  A.src = A._src.split(', ').map((n) => { if (!SOURCES[n]) fail(`unknown source ${n}`); return [n, SOURCES[n]]; });
  A.chart = out.join('\n');
  A.mistakes = [];
  return A;
}
module.exports = { parse };
