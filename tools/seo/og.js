/* Share-preview pictures for exercise pages, one per exercise type (assets/og/<type>.png, 1200×630).
   Same look as assets/og-practice.png. Run once after changing a type: node tools/seo/og.js [type…]  (needs Playwright) */
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');
const IC = (n) => 'data:image/svg+xml;base64,' + fs.readFileSync(path.join(__dirname, '../../assets/icons', n + '.svg')).toString('base64');
const T = {
  quiz: ['Multiple choice', 'Choose the right answer.', { q: 'She ____ here since 2019.', opts: ['lived', 'has lived ✓', 'lives'], ok: 1 }],
  gap: ['Gap fill', 'Type the missing word.', { q: 'Can I pay by ____?', type: 'card' }],
  match: ['Matching', 'Match the pairs.', { pairs: [['give up', 'stop trying'], ['look after', 'take care of'], ['put off', 'postpone']] }],
  flip: ['Flip cards', 'Flip the card, learn the word.', { card: ['the bill', 'účet'] }],
  wheel: ['Spin the wheel', 'Spin and talk for a minute.', { wheel: 'Your perfect weekend' }],
  sort: ['Sorting', 'Put each word in the right box.', { sort: [['Countable', 'apple · chair · idea'], ['Uncountable', 'water · advice · money']] }],
  order: ['Word order', 'Build the sentence.', { chips: ['Could', 'you', 'tell', 'me', 'where', 'the', 'station', 'is?'] }],
  memory: ['Memory game', 'Turn two cards. Find the pair.', { mem: ['big', '?', 'small', '?', '?', 'cheap'] }],
  speak: ['Speaking', 'Answer out loud.', { q: 'What do you do in the evening?', note: 'I usually… · Sometimes I…' }],
  circle: ['Choose the right form', 'Tap the right word.', { q: 'My parents', opts: ['is', 'are ✓', 'am'], ok: 1, after: 'teachers.' }],
  write: ['Write the sentence', 'From a cue to a whole sentence.', { q: '−  I / hungry', type: "I'm not hungry." }],
  dialogue: ['Conversation', 'Fill in the dialogue, then read it out loud.', { lines: [['A', 'Is it really taller in summer?'], ['B', 'Yes, it ____ !']] }],
  listen: ['Listening', 'Listen to a true story, then answer.', { listen: 'The dog at the station' }],
  story: ['Short story', 'Read a story. Tap the words you don’t know.', { story: ['On the twentieth of December, my dad came home with a ', 'fish', ' in a plastic bag.'] }],
  spell: ['Listen and write', 'Hear the letters and numbers. Write them.', { q: '▶  “My licence plate is…”', type: 'H12 C1893' }],
};
const esc = (s) => String(s).replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
function card(name, d) {
  let inner = '';
  if (d.opts) inner = (d.q ? `<p class="q">${esc(d.q)}</p>` : '') + d.opts.map((o, i) => `<div class="opt${i === d.ok ? ' ok' : ''}">${esc(o)}</div>`).join('') + (d.after ? `<p class="q sm">${esc(d.after)}</p>` : '');
  else if (d.type) inner = `<p class="q">${esc(d.q)}</p><div class="opt typed">${esc(d.type)}<i></i></div>`;
  else if (d.pairs) inner = d.pairs.map(([a, b], i) => `<div class="pair"><span class="opt${i === 0 ? ' ok' : ''}">${esc(a)}</span><span class="opt${i === 0 ? ' ok' : ''}">${esc(b)}</span></div>`).join('');
  else if (d.card) inner = `<div class="flip"><b>${esc(d.card[0])}</b><span>tap to flip ↻</span></div>`;
  else if (d.wheel) inner = `<div class="wheel"><div class="w"></div><p class="q sm">${esc(d.wheel)}</p></div>`;
  else if (d.sort) inner = d.sort.map(([h, w]) => `<div class="box"><b>${esc(h)}</b><span>${esc(w)}</span></div>`).join('');
  else if (d.chips) inner = `<div class="chips">${d.chips.map((c, i) => `<span class="${i < 4 ? 'on' : ''}">${esc(c)}</span>`).join('')}</div>`;
  else if (d.mem) inner = `<div class="mem">${d.mem.map((c) => `<span class="${c === '?' ? 'back' : ''}">${c === '?' ? `<img src="${IC('cup')}" width="44" height="44" alt="">` : esc(c)}</span>`).join('')}</div>`;
  else if (d.note) inner = `<p class="q">${esc(d.q)}</p><div class="opt typed"><img src="${IC('mic')}" width="26" height="26" alt="" style="vertical-align:middle;margin-right:8px">${esc(d.note)}</div>`;
  else if (d.lines) inner = d.lines.map(([s, l]) => `<div class="line"><b>${s}</b><span>${esc(l)}</span></div>`).join('');
  else if (d.story) inner = `<p class="q" style="font-family:Gelasio,serif;font-weight:400;line-height:1.6">${esc(d.story[0])}<span style="background:#F5C842;border-radius:4px;padding:0 3px">${esc(d.story[1])}</span>${esc(d.story[2])}</p><div class="opt"><b>fish</b> · an animal that lives in water <i style="opacity:.6">· I give up</i></div>`;
  else if (d.listen) inner = `<div class="play"><span>▶</span><div class="bar"><i></i></div></div><p class="q sm">${esc(d.listen)}</p>`;
  return `<div class="card"><div class="ch">▶ ${esc(name.toUpperCase())}</div><div class="cb">${inner}</div></div>`;
}
const html = (k) => { const [name, sub, d] = T[k]; return `<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,700&family=Gelasio:ital,wght@0,600;0,700;1,700&display=swap" rel="stylesheet">
<style>*{box-sizing:border-box}body{margin:0;width:1200px;height:630px;background:#FBF5E6;color:#0E1A33;font-family:'DM Sans',sans-serif;position:relative;overflow:hidden;border-top:14px solid #0E1A33}
.l{position:absolute;left:72px;top:64px;width:600px}.logo{display:flex;align-items:center;gap:14px;font:700 26px Gelasio,serif}.logo i{font-style:italic;color:#8A6A35}.cup{width:52px;height:52px;border-radius:12px;background:#0E1A33;display:grid;place-items:center;font-size:28px}
.eb{margin:56px 0 14px;font:700 17px 'DM Sans';letter-spacing:.12em;color:#8A6A35}h1{margin:0;font:700 ${name.length > 14 ? 64 : 84}px/1.02 Gelasio,serif;letter-spacing:-.01em}h1 em{display:inline;background:linear-gradient(transparent 58%,#F5C842 58%);font-style:italic}
.sub{margin:22px 0 0;font:500 26px/1.35 'DM Sans';color:#3D4A66}.foot{position:absolute;left:72px;bottom:46px;font:500 24px 'DM Sans';color:#3D4A66}.foot b{color:#0E1A33}
.card{position:absolute;right:66px;top:118px;width:420px;background:#13213F;border-radius:22px;box-shadow:0 30px 60px rgba(14,26,51,.28);transform:rotate(2deg);overflow:hidden;color:#F2E6CA}
.ch{background:#0A1428;padding:16px 24px;font:700 15px 'DM Sans';letter-spacing:.08em;color:#F2E6CA}.ch{color:#F5C842}.cb{padding:24px}
.q{margin:0 0 16px;font:700 30px/1.2 Gelasio,serif;color:#F2E6CA}.q.sm{font-size:24px;margin:14px 0 0}
.opt{display:block;border:2px dashed rgba(242,230,202,.25);border-radius:12px;padding:13px 18px;margin:10px 0;font:600 22px 'DM Sans'}.opt.ok{background:#22A05A;border:2px solid #22A05A;color:#fff}
.typed{border-style:solid;border-color:#F5C842;background:rgba(245,200,66,.08)}.typed i{display:inline-block;width:3px;height:24px;background:#F5C842;vertical-align:middle;margin-left:4px}
.pair{display:grid;grid-template-columns:1fr 1fr;gap:10px}.pair .opt{margin:6px 0;font-size:19px}
.flip{height:210px;border-radius:16px;background:#F5C842;color:#0E1A33;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px}.flip b{font:700 40px Gelasio,serif}.flip span{font:600 18px 'DM Sans';opacity:.7}
.wheel{display:flex;flex-direction:column;align-items:center}.w{width:190px;height:190px;border-radius:50%;background:conic-gradient(#F5C842 0 60deg,#8A6A35 0 120deg,#F2E6CA 0 180deg,#3D5FA3 0 240deg,#22A05A 0 300deg,#C2553B 0);border:6px solid #F2E6CA}
.box{border:2px solid rgba(242,230,202,.3);border-radius:14px;padding:14px 18px;margin:0 0 12px}.box b{display:block;font:700 15px 'DM Sans';letter-spacing:.08em;text-transform:uppercase;color:#F5C842;margin-bottom:6px}.box span{font:600 22px 'DM Sans'}
.chips{display:flex;flex-wrap:wrap;gap:10px}.chips span{border:2px dashed rgba(242,230,202,.3);border-radius:10px;padding:10px 14px;font:600 22px 'DM Sans'}.chips .on{background:#F5C842;color:#0E1A33;border:2px solid #F5C842}
.mem{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}.mem span{height:90px;border-radius:12px;background:#F2E6CA;color:#0E1A33;display:grid;place-items:center;font:700 24px Gelasio,serif}.mem .back{background:#0A1428;border:2px solid rgba(242,230,202,.25);font-size:30px}
.line{display:flex;gap:12px;align-items:baseline;margin:6px 0 14px}.line b{background:#F5C842;color:#0E1A33;border-radius:50%;width:36px;height:36px;flex:none;display:grid;place-items:center;font:700 18px 'DM Sans'}.line span{font:600 24px/1.3 'DM Sans'}
.play{display:flex;align-items:center;gap:16px}.play span{width:72px;height:72px;border-radius:50%;background:#F5C842;color:#0E1A33;display:grid;place-items:center;font-size:30px}.bar{flex:1;height:10px;border-radius:9px;background:rgba(242,230,202,.2)}.bar i{display:block;width:40%;height:100%;border-radius:9px;background:#F5C842}
</style></head><body><div class="l"><div class="logo"><span class="cup"><img src="${IC('cup')}" width="34" height="34" alt=""></span><span>Lesson <i>Follow</i> Up</span></div>
<p class="eb">FREE · NO LOGIN${k === 'all' ? ' · A1 TO C1' : ''}</p><h1>${k === 'all' ? 'All the <em>exercises</em>' : esc(name)}</h1><p class="sub">${k === 'all' ? 'Free English exercises by level and topic.' : 'Free English exercise. ' + esc(sub)}</p></div>
${card(name, d)}<p class="foot"><b>lessonfollowup.com</b> · exercises from real lessons</p></body></html>`; };
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
  const only = process.argv.slice(2); /* node tools/seo/og.js spell  = only that type */
  for (const k of Object.keys(T).filter((k) => !only.length || only.includes(k))) { await p.setContent(html(k), { waitUntil: 'networkidle' }); await p.screenshot({ path: path.join(__dirname, '../../assets/og', k + '.png') }); }
  await b.close();
})();
