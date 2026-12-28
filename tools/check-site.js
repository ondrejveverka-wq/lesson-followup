/* Checks the built site before it goes live (27 Dec 2026). Run from the repo root:  node tools/check-site.js
   1. every link, script, style and picture in every page points to a file that exists
   2. every script can be read by the browser
   3. every exercise can be answered: the right answer is there, the options differ, nothing is empty
   4. every address in sitemap.xml has a page that Google may index
   Runs on every pull request (.github/workflows/site-checks.yml). Any problem = exit code 1. */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.resolve(__dirname, '..'), bad = [], say = (s) => bad.push(s);
const SKIP = new Set(['.git', '.claude', '.github', 'node_modules', 'tools', 'teacher-worker', 'ai-worker']);
const files = [];
(function walk(d) { for (const f of fs.readdirSync(d, { withFileTypes: true })) { if (SKIP.has(f.name)) continue; const p = path.join(d, f.name); if (f.isDirectory()) walk(p); else files.push(p); } })(ROOT);
const have = new Set(files), rel = (f) => path.relative(ROOT, f), read = (f) => fs.readFileSync(f, 'utf8');
const exists = (p) => have.has(p) || have.has(path.join(p, 'index.html')) || have.has(p + '.html');

/* 1. links */
let links = 0;
const lost = new Map();
for (const f of files.filter((x) => x.endsWith('.html'))) {
  const s = read(f).replace(/<script(?![^>]*src=)[\s\S]*?<\/script>/g, '');
  const dir = /<base href="\.\.\/">/.test(s) ? path.dirname(path.dirname(f)) : path.dirname(f);
  for (const m of s.matchAll(/\s(?:href|src|poster|data-src)="([^"]*)"/g)) {
    if (!m[1]) continue;
    let u = m[1].replace(/&amp;/g, '&').replace(/^https:\/\/lessonfollowup\.com(?=\/|$)/, '') || '/';
    if (/^(#|[a-z][a-z0-9+.-]*:|\/\/)/i.test(u)) continue;
    u = decodeURIComponent(u.split(/[?#]/)[0]);
    if (!u) continue;
    links++;
    const p = path.normalize(u.startsWith('/') ? path.join(ROOT, u) : path.join(dir, u)).replace(/\/$/, '');
    if (!exists(p)) { const k = rel(p); if (!lost.has(k)) lost.set(k, []); lost.get(k).push(rel(f)); }
  }
}
for (const [k, from] of lost) say(`missing file ${k}, linked from ${from[0]}${from.length > 1 ? ' and ' + (from.length - 1) + ' more pages' : ''}`);

/* 2. scripts */
const js = files.filter((x) => x.endsWith('.js'));
for (const f of js) { try { new vm.Script(read(f), { filename: rel(f) }); } catch (e) { say(`${rel(f)}: ${e.message}`); } }

/* 3. exercises */
const ctx = { window: {} }; ctx.window.window = ctx.window; vm.createContext(ctx);
for (const m of read(path.join(ROOT, 'practice/play.html')).matchAll(/<script src="(exercises[^"?]*\.js)/g)) vm.runInContext(read(path.join(ROOT, 'practice', m[1])), ctx);
/* pages that let someone pick from all exercises must know all of them (until 27 Dec 2026 playlist.html knew 600 of 1031, so homework went missing) */
const dataFiles = (f) => new Set([...read(path.join(ROOT, 'practice', f)).matchAll(/<script src="(exercises[^"?]*\.js)/g)].map((m) => m[1]));
for (const page of ['playlist.html', 'live.html']) for (const f of dataFiles('play.html')) if (f !== 'exercises-icons.js' && !dataFiles(page).has(f)) say(`practice/${page} does not load ${f}, so its exercises are missing there`);
const EX = ctx.window.EXERCISES, str = (v) => typeof v === 'string' && v.trim() !== '', low = (s) => String(s).trim().toLowerCase();
for (const [k, e] of Object.entries(EX)) {
  const no = (i, t) => say(`exercise ${k}${i == null ? '' : ', item ' + (i + 1)}: ${t}`);
  if (!str(e.title) || !str(e.type)) { no(null, 'no title or type'); continue; }
  const items = e.items || [];
  if (['quiz', 'gap', 'circle', 'write', 'order'].includes(e.type) && !items.length) no(null, 'no items');
  items.forEach((it, i) => {
    const a = [].concat(it.answer == null ? [] : it.answer);
    if (e.type === 'quiz') {
      if (!Array.isArray(it.options) || it.options.length < 2) return no(i, 'fewer than 2 options');
      if (a.length && !a.every((x) => Number.isInteger(x) && x >= 0 && x < it.options.length)) no(i, 'the answer is not one of the options');
      if (new Set(it.options.map((o) => String(o).trim())).size !== it.options.length) no(i, 'two options are the same: ' + it.options.join(' / '));
    } else if (e.type === 'gap' || e.type === 'write') {
      if (!a.length || !a.flat().every((x) => str(String(x)))) no(i, 'empty answer');
      if (e.type === 'gap' && !/_{2,}/.test(it.text || '')) no(i, 'no gap in the sentence');
    } else if (e.type === 'circle') {
      const g = String(typeof it === 'string' ? it : it.text).match(/\{[^}]*\}/g);
      if (!g) return no(i, 'nothing to choose');
      g.forEach((x) => { const o = x.slice(1, -1).split('|').map((y) => y.trim()); if (o.length < 2 || new Set(o).size !== o.length) no(i, 'bad choice ' + x); });
    }
  });
  if (['match', 'memory'].includes(e.type)) {
    const l = (e.pairs || []).map((p) => low(p[0])), r = (e.pairs || []).map((p) => low(p[1]));
    if (!l.length) no(null, 'no pairs');
    if (new Set(l).size !== l.length || new Set(r).size !== r.length) no(null, 'the same tile twice, so a right pair can count as wrong');
  }
  if (e.type === 'sort') {
    const w = (e.categories || []).flatMap((c) => c.items || []).map(low), d = w.filter((x, i) => w.indexOf(x) !== i);
    if ((e.categories || []).length < 2) no(null, 'fewer than 2 boxes');
    if (d.length) no(null, 'the same word in the boxes twice: ' + d.join(', '));
  }
}

/* 4. sitemap */
const urls = [...read(path.join(ROOT, 'sitemap.xml')).matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (new Set(urls).size !== urls.length) say('sitemap.xml names an address twice');
for (const u of urls) {
  const p = path.join(ROOT, decodeURIComponent(new URL(u).pathname)).replace(/\/$/, ''), f = have.has(p) ? p : path.join(p, 'index.html');
  if (!have.has(f)) { say('sitemap address without a page: ' + u); continue; }
  if (!f.endsWith('.html')) continue;
  const h = read(f), c = h.match(/<link rel="canonical" href="([^"]+)"/);
  if (/<meta name="robots" content="[^"]*noindex/.test(h)) say('sitemap address is closed to Google (noindex): ' + u);
  if (c && c[1] !== u) say(`sitemap address ${u} says its real address is ${c[1]}`);
}

/* 5. levels: one level or two neighbours ("B1", "A2-B1"), never "A1-C1" */
{
  const { LEVELS, isWide } = require('./seo/levels.js'), wide = (what, l) => { if (isWide(l)) say(`${what}: the level "${l}" is too wide, give one level or two neighbours`); };
  for (const [k, e] of Object.entries(EX)) { if (e.level && !LEVELS.includes(e.level)) say(`exercise ${k}: the level "${e.level}" is not one of ${LEVELS.join(', ')}`); wide('exercise ' + k, e.title); }
  for (const m of read(path.join(ROOT, 'digital/catalog.js')).matchAll(/slug: "([^"]+)".*?level: "([^"]+)"/g)) wide('digital lesson ' + m[1], m[2]);
  for (const m of fs.readdirSync(path.join(ROOT, 'digital/lessons')).filter((f) => f.endsWith('.js'))) { const l = read(path.join(ROOT, 'digital/lessons', m)).match(/^\s*"?level"?: ?"([^"]+)"/m); if (l) wide('digital/lessons/' + m, l[1]); }
  for (const [k, v] of Object.entries(JSON.parse(read(path.join(ROOT, 'assets/worksheets/manifest.json'))))) wide('worksheet ' + k, v.level);
  for (const [k, v] of Object.entries(JSON.parse(read(path.join(ROOT, 'tools/seo/topic-levels.json'))))) wide('topic ' + k, v.length > 1 ? v[0] + '-' + v[v.length - 1] : v[0]);
}

bad.forEach((b) => console.log('PROBLEM', b));
console.log(`${files.filter((x) => x.endsWith('.html')).length} pages, ${links} links, ${js.length} scripts, ${Object.keys(EX).length} exercises, ${urls.length} sitemap addresses: ${bad.length ? bad.length + ' problems' : 'all fine'}`);
process.exit(bad.length ? 1 : 0);
