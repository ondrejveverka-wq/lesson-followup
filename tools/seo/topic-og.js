/* Share pictures (1200x630) for topic pages: node tools/seo/topic-og.js. Needs Playwright. Reads the built practice/topic-*.html (h1 and Czech name), writes assets/og/topic-<slug>.png. Commit the PNGs. */
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..', '..');
(async () => {
  const { chromium } = require('playwright'); const b = await chromium.launch();
  const files = fs.readdirSync(path.join(ROOT, 'practice')).filter((f) => /^topic-.*\.html$/.test(f));
  let n = 0;
  for (const f of files) {
    const h = fs.readFileSync(path.join(ROOT, 'practice', f), 'utf8');
    const m = h.match(/<h1>([^<]*)<\/h1>/); if (!m) continue;
    let title = m[1].replace(/ exercises/, ''), cz = '';
    const c = title.match(/^(.*) \((.*)\)$/); if (c) { title = c[1]; cz = c[2]; }
    const ws = /class="wsheet"/.test(h);
    const html = `<!doctype html><meta charset="utf-8"><style>*{box-sizing:border-box}body{margin:0;width:1200px;height:630px;background:#FBF5E6;color:#0E1A33;font-family:"DM Sans",Inter,Arial,sans-serif;padding:64px 80px;position:relative;overflow:hidden}
    .top{font:700 30px Georgia,serif;color:#6B4A31}.top b{color:#C9A45C;font-style:italic}
    h1{font:700 ${title.length > 22 ? 82 : 104}px/1.05 Georgia,serif;margin:70px 0 10px}.cz{font:italic 44px Georgia,serif;color:#6B4A31;margin:0 0 40px}
    .pills{display:flex;gap:14px}.pills span{background:#F5C842;border-radius:99px;padding:10px 26px;font-weight:700;font-size:28px}.pills span.o{background:#F3E7C6;border:2px solid #D9B968}
    .url{position:absolute;left:80px;bottom:54px;font-size:26px;color:#6B4A31}.cup{position:absolute;right:70px;top:60px;width:150px;height:150px;border-radius:50%;background:#0E1A33;display:flex;align-items:center;justify-content:center;font-size:0}.cup:before{content:"";width:70px;height:56px;background:#F5C842;border-radius:6px 6px 30px 30px}</style>
    <div class="top">Lesson <b>Follow</b> Up</div><h1>${title.replace(/&/g, '&amp;')}</h1>${cz ? `<p class="cz">${cz}</p>` : '<p class="cz">&nbsp;</p>'}
    <div class="pills"><span>Free exercises</span>${ws ? '<span>PDF worksheet</span>' : ''}<span class="o">Czech help</span></div><div class="url">lessonfollowup.com</div>`;
    const pg = await b.newPage({ viewport: { width: 1200, height: 630 } }); await pg.setContent(html); await pg.waitForTimeout(150);
    await pg.screenshot({ path: path.join(ROOT, 'assets', 'og', f.replace('.html', '.png')) }); await pg.close(); n++;
  }
  await b.close(); console.log(n, 'share pictures');
})();
