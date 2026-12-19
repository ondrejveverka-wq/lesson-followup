/* Puts one Content-Security-Policy <meta> into every HTML page (GitHub Pages cannot send headers).
   Safe to run again: it replaces the old line. Run: node tools/security/add-csp.js
   What it does: the page may only load scripts, styles, fonts, images and make requests to the places listed here,
   so a hacked or injected script cannot send a teacher's sign-in token to a stranger's server. */
const fs = require('fs'), path = require('path');
const CSP = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://accounts.google.com/gsi/client https://lessonfollowup.goatcounter.com",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://accounts.google.com/gsi/style",
  "font-src 'self' https://fonts.gstatic.com data:",
  "img-src 'self' data: blob: https://i.etsystatic.com",
  "media-src 'self' blob: data:",
  "connect-src 'self' https://lessonfollowup-teachers.onrejveverka.workers.dev https://api.web3forms.com https://lessonfollowup.goatcounter.com https://accounts.google.com",
  "frame-src https://www.youtube-nocookie.com https://accounts.google.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self' https://api.web3forms.com",
].join('; ');
const TAG = `<meta http-equiv="Content-Security-Policy" content="${CSP}">`;
const RE = /<meta http-equiv="Content-Security-Policy"[^>]*>\n?/;
let n = 0;
(function walk(d) {
  for (const f of fs.readdirSync(d, { withFileTypes: true })) {
    if (['.git', 'node_modules', '.claude'].includes(f.name)) continue;
    const p = path.join(d, f.name);
    if (f.isDirectory()) { walk(p); continue; }
    if (!f.name.endsWith('.html')) continue;
    let s = fs.readFileSync(p, 'utf8');
    if (!/<meta charset="utf-8">/i.test(s)) { console.log('no charset tag, skipped:', p); continue; }
    s = s.replace(RE, '');
    s = s.replace(/<meta charset="utf-8">/i, (m) => m + '\n' + TAG);
    fs.writeFileSync(p, s); n++;
  }
})('.');
console.log('CSP set on', n, 'pages');
