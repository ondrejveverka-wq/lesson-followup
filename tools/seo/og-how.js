/* Share pictures of "what the site can do" (assets/og-how.jpg and og-how-cs.jpg, 1200×630), shown when the link is pasted
   into WhatsApp or Messenger. Run once after changing the words or assets/how/: node tools/seo/og-how.js  (needs Playwright) */
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');
const root = path.join(__dirname, '../..');
const data = (p, type) => `data:${type};base64,` + fs.readFileSync(path.join(root, p)).toString('base64');
const T = {
  '': ['English practice,<br><em>free</em> on your phone.', 'For students and teachers.', 'exercise'],
  '-cs': ['Angličtina<br>v mobilu <em>zdarma</em>.', 'Co umí a pro koho je. Pro studenty i učitele.', 'exercise-cz'],
};
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1200, height: 630 } });
  for (const [suffix, [title, sub, shot]] of Object.entries(T)) {
    await p.setContent(`<!doctype html><meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@500;700&family=Gelasio:ital,wght@0,700;1,700&display=swap" rel="stylesheet">
<style>body{margin:0;width:1200px;height:630px;overflow:hidden;background:linear-gradient(135deg,#0E1A33 0%,#1d3360 60%,#3D5FA3 100%);color:#FBF5E6;font-family:'DM Sans',sans-serif;position:relative}
.l{position:absolute;left:72px;top:70px;width:690px}.logo{display:flex;align-items:center;gap:14px;font:700 34px Gelasio,serif}.logo i,h1 em{color:#F5C842;font-style:italic}
h1{font:700 68px/1.12 Gelasio,serif;margin:70px 0 24px}p{font:500 29px/1.4 'DM Sans';margin:0;color:#D9E0F0}.u{position:absolute;left:72px;bottom:54px;font:700 27px 'DM Sans';color:#F5C842}
.ph{position:absolute;right:90px;top:56px;width:330px;border:10px solid #0A1428;border-radius:36px;box-shadow:0 30px 60px rgba(0,0,0,.4);transform:rotate(3deg)}</style>
<div class="l"><div class="logo"><img src="${data('assets/icons/cup.svg', 'image/svg+xml')}" width="52" height="52" alt=""><span>Lesson <i>Follow</i> Up</span></div><h1>${title}</h1><p>${sub}</p></div>
<div class="u">lessonfollowup.com</div><img class="ph" src="${data(`assets/how/${shot}.jpg`, 'image/jpeg')}" alt="">`, { waitUntil: 'networkidle' });
    await p.screenshot({ path: path.join(root, `assets/og-how${suffix}.jpg`), quality: 82, type: 'jpeg' });
  }
  await b.close();
})();
