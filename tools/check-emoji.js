/* No emoji anywhere on the site (rule from Ondrej, 24 Dec 2026: emoji feel cheap). Use the own icon set (assets/icons) instead.
   Run: node tools/check-emoji.js   (also runs at the end of tools/seo/build.js, so the build fails when an emoji sneaks in).
   Emoji = anything that draws as a coloured picture: Emoji_Presentation characters (faces, objects, flags, ➕ ❓ ...) and
   any pictograph followed by the emoji selector (FE0F). Plain typographic marks (→ ✓ ✗ ★ © ♂ ♀ ☐ ▶) are fine. */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..');
const EMOJI = /\p{Emoji_Presentation}|\p{Extended_Pictographic}\uFE0F|\u200D\p{Extended_Pictographic}/gu;
const SKIP_DIR = new Set(['.git', 'node_modules', '.claude', 'img', 'audio', 'og', 'thumbs']);
const EXT = /\.(html|js|css|json|md|txt|xml|svg|py)$/;
const SELF = new Set(['tools/check-emoji.js']);
const bad = [];
(function walk(dir) {
  for (const f of fs.readdirSync(dir, { withFileTypes: true })) {
    if (f.isDirectory()) { if (!SKIP_DIR.has(f.name)) walk(path.join(dir, f.name)); continue; }
    const p = path.join(dir, f.name), rel = path.relative(ROOT, p).split(path.sep).join('/');
    if (!EXT.test(f.name) || SELF.has(rel) || fs.statSync(p).size > 3e6) continue;
    const lines = fs.readFileSync(p, 'utf8').split('\n');
    lines.forEach((l, i) => { const m = l.match(EMOJI); if (m) bad.push(rel + ':' + (i + 1) + '  ' + [...new Set(m)].join(' ') + '  ' + l.trim().slice(0, 70)); });
  }
})(ROOT);
if (bad.length) {
  console.error('Emoji found (' + bad.length + ' lines). Use an icon from assets/icons instead:\n' + bad.slice(0, 40).join('\n') + (bad.length > 40 ? '\n…and ' + (bad.length - 40) + ' more' : ''));
  process.exit(1);
}
console.log('No emoji found.');
