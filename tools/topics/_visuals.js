/* Drawings for the articles, three or more in each (his rule, 31 Dec 2026). They live in tools/topics/visuals/*.js, so an article itself does not have to change:
   'Article name': [['start of a heading', () => drawing, 'what the English means in Czech'], …]
   The drawing goes right under that heading; '>' before the heading puts it at the end of that part. The kit is _draw.js. */
const fs = require('fs'), path = require('path');
const D = require('./_draw.js');
const say = (s) => String(s).replace(/\*/g, '').replace(/\|/g, ' ');
const end = (s) => (/[.?!…]$/.test(s) ? s : s + '.');
/* the same kit, but the text for blind visitors is made from the drawing itself */
const kit = {
  pair: (a, b) => D.pair([a, b].map((p) => say(p[1]) + (p[2] ? ': ' + say(p[2]) : '')).map(end).join(' '), a, b),
  rows: (l) => D.rows(l.map((p) => say(p[1]) + (p[2] ? ': ' + say(p[2]) : '')).map(end).join(' '), l),
  flow: (l) => D.flow(l.map((p) => `${say(p[0])}: ${say(p[1])}` + (p[2] ? ` (${say(p[2])})` : '')).map(end).join(' '), l),
  down: (l) => D.down(l.map((p) => say(p[0])).map(end).join(' '), l),
  talk: (l) => D.talk(l.map((p) => say(p.slice(1).join(' '))).map(end).join(' '), l),
  time: (l, o) => D.time('Time line. ' + l.map((p) => say(p[0]) + (p[2] ? ': ' + say(p[2]) : '')).map(end).join(' '), l, o),
  scale: (l) => D.scale('From more to less: ' + l.map((p) => say(p[0])).join(', '), l),
  blocks: (l) => D.blocks(l.map((p) => (p[0] ? p[0] + ': ' : '') + p[1].map((w) => w.replace(/^!/, '')).join(' ')).map(end).join(' '), l),
  /* statement, question, negative */
  sqn: (s, q, n) => kit.blocks([['+', s], ['?', q], ['−', n]].map(([t, w]) => [t === '+' ? 'You say it:' : t === '?' ? 'You ask:' : 'You say no:', w])),
};
const ALL = {}, bad = [];
for (const f of fs.readdirSync(path.join(__dirname, 'visuals')).filter((x) => x.endsWith('.js')).sort()) {
  const V = require('./visuals/' + f)(kit);
  for (const n of Object.keys(V)) (ALL[n] = ALL[n] || []).push(...V[n]);
}
/* puts the drawings of one article into its text */
function addVisuals(name, html) {
  for (const [h, draw, cz] of ALL[name] || []) {
    const last = h[0] === '>', want = last ? h.slice(1) : h, m = [...html.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>(\s*<span class="lfcz"[^>]*>[\s\S]*?<\/span>)?/g)], i = m.findIndex((x) => x[1].replace(/<[^>]+>/g, '').startsWith(want));
    if (i < 0) { bad.push(`${name}: no heading "${want}" (${m.map((x) => x[1].replace(/<[^>]+>/g, '')).join(' | ')})`); continue; }
    let at = m[i].index + m[i][0].length;
    if (last) { at = m[i + 1] ? m[i + 1].index : html.length; const cut = html.slice(m[i].index, at).search(/<\/section>\s*(<section[^>]*>\s*)?$/); if (cut >= 0) at = m[i].index + cut; }
    try { html = html.slice(0, at) + `\n${draw()}<span class="lfcz" lang="cs">Na obrázku: ${cz}</span>\n` + html.slice(at); } catch (e) { bad.push(`${name}, ${want}: ${e.message}`); }
  }
  return html;
}
const count = (html) => (html.match(/<svg viewBox="0 0 340/g) || []).length + (html.match(/img\/u\/[a-z-]+\.webp"/g) || []).length;
module.exports = { ALL, addVisuals, bad, count, kit };
