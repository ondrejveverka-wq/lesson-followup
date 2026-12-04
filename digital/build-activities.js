/* Builds digital/activities.js: every exercise inside the digital lessons as its own
   searchable activity for the Practice page. Run after changing a lesson:
     node digital/build-activities.js
   Block ids (b1, b2, …) are counted exactly like lesson.js counts them. */
const fs = require('fs');
const path = require('path');
const dir = path.join(__dirname, 'lessons');
global.window = {};
for (const f of fs.readdirSync(dir).filter((f) => f.endsWith('.js')).sort()) eval(fs.readFileSync(path.join(dir, f), 'utf8'));

const KEEP = /^(choose|write|story|sort|match|truefalse|whoami|listen|discuss|vocab|chain|survey|tick|cards|grid)$/;
const KIND = { choose: 'Choose', write: 'Write', story: 'Story gaps', sort: 'Sorting', match: 'Matching', truefalse: 'True or false', whoami: 'Who am I?', listen: 'Listening', discuss: 'Speaking', vocab: 'Words', chain: 'Speaking', survey: 'Speaking', tick: 'Tick', cards: 'Speaking cards', grid: 'Grid' };
const strip = (s) => String(s || '').replace(/<[^>]+>/g, ' ').replace(/&[a-z]+;/g, ' ').replace(/\s+/g, ' ').trim();
const words = (b) => {
  const out = [];
  (function walk(v) {
    if (typeof v === 'string') { if (!/\.(jpg|png|svg|mp3|webp)$/i.test(v)) out.push(strip(v)); }
    else if (Array.isArray(v)) v.forEach(walk);
    else if (v && typeof v === 'object') Object.entries(v).forEach(([k, x]) => { if (k !== 'teacher' && k !== 'cz' && k !== 'img') walk(x); });
  })(b);
  return out.join(' ').slice(0, 350);
};

const list = [];
for (const [slug, L] of Object.entries(window.LESSONS)) {
  const lvl = (String(L.level).match(/[ABC][12]/) || [''])[0];
  let n = 0;
  for (const p of L.parts) {
    const pl = (String(p.label || '').match(/[ABC][12]/) || [lvl])[0];
    for (const b of p.blocks) {
      const id = 'b' + ++n;
      if (!KEEP.test(b.type)) continue;
      list.push({ l: slug, id, t: strip(b.title), k: KIND[b.type], lv: pl, d: strip(b.instr || b.intro || ''), w: words(b) });
    }
  }
}
const out = '/* Made by build-activities.js from the digital lessons. Do not edit by hand. */\nwindow.LESSON_ACTIVITIES = ' + JSON.stringify(list) + ';\n';
fs.writeFileSync(path.join(__dirname, 'activities.js'), out);
console.log(list.length + ' activities from ' + Object.keys(window.LESSONS).length + ' lessons, ' + Math.round(out.length / 1024) + ' KB');
