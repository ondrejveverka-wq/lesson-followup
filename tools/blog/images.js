/* Blog pictures (23 Dec 2026). Run from the repo root:  node tools/blog/images.js
   Draws the 1200x630 pictures used by the blog articles (also their share pictures) with Playwright into blog/img/.
   File names say what is in the picture, because Google Images reads them. Edit the cards below and run again. */
'use strict';
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const OUT = path.resolve(__dirname, '../../blog/img');
const CSS = `
*{box-sizing:border-box;margin:0}
body{width:1200px;height:630px;background:#FBF5E6;color:#0E1A33;font:400 26px/1.35 'DM Sans',sans-serif;padding:44px 56px;position:relative;overflow:hidden}
h1{font:700 50px/1.1 Gelasio,Georgia,serif;margin-bottom:6px}
.sub{font-size:24px;color:#5B5446;margin-bottom:22px}
.brand{position:absolute;left:56px;bottom:26px;font:700 22px Gelasio,serif;color:#0E1A33}
.brand i{font:400 20px 'DM Sans';color:#5B5446;font-style:normal;margin-left:10px}
.pill{display:inline-block;background:#F5C842;border-radius:999px;padding:2px 16px;font-weight:700}
.navy{background:#0E1A33;color:#F2E6CA}
`;
const cards = {
  'english-levels-a1-to-c2-staircase-chart': `
<h1>What is my English level?</h1><div class="sub">Five steps on the CEFR scale. The sixth, C2, is the ceiling.</div>
<style>.st{position:absolute;left:56px;right:56px;bottom:74px;display:flex;gap:12px;align-items:flex-end}
.st div{flex:1;border-radius:14px 14px 0 0;padding:14px 14px;font-size:21px;line-height:1.25}
.st b{display:block;font:700 40px Gelasio,serif;margin-bottom:4px}
.c2{border:3px dashed #0E1A33;background:none;color:#0E1A33}</style>
<div class="st">
<div style="height:150px;background:#F4EBD6"><b>A1</b>Introduce yourself</div>
<div style="height:200px;background:#F5C842"><b>A2</b>Simple everyday talk</div>
<div style="height:250px;background:#E2B42F"><b>B1</b>Handle most travel situations</div>
<div style="height:300px;background:#16264A;color:#F2E6CA"><b>B2</b>Deal with problems without strain</div>
<div style="height:350px;background:#0E1A33;color:#F2E6CA"><b>C1</b>Argue and convince</div>
<div class="c2" style="height:390px"><b>C2</b>Near-native: the ceiling</div></div>
<div class="brand">Lesson Follow Up<i>free English level test</i></div>`,
  'hotel-problem-english-levels-a1-to-c1-example-sentences': `
<h1>One hotel problem, five levels</h1><div class="sub">Somebody is in your room. What can you say?</div>
<style>.r{display:flex;align-items:center;gap:16px;margin-bottom:20px}.r .pill{width:64px;text-align:center;flex:none}
.r span.t{background:#fff;border:2px solid rgba(14,26,51,.18);border-radius:16px;padding:9px 20px;font-size:28px}</style>
<div class="r"><span class="pill">A1</span><span class="t">“Room. Man in room. Help, please.”</span></div>
<div class="r"><span class="pill">A2</span><span class="t">“Somebody is in our room. Can you come, please?”</span></div>
<div class="r"><span class="pill">B1</span><span class="t">“Could you tell me what happened?”</span></div>
<div class="r"><span class="pill">B2</span><span class="t">“Could you check your system, please?”</span></div>
<div class="r"><span class="pill navy">C1</span><span class="t">“I'd rather we settle this now than argue about whose fault it is.”</span></div>
<div class="brand">Lesson Follow Up<i>lessonfollowup.com</i></div>`,
  'present-perfect-vs-past-simple-timeline': `
<h1>Present perfect or past simple?</h1><div class="sub">Ask one question: is the time finished?</div>
<style>.col{display:flex;gap:22px}.box{flex:1;border-radius:18px;padding:22px 26px;height:350px}
.box h2{font:700 34px Gelasio,serif;margin-bottom:8px}.box p{font-size:25px;margin-bottom:10px}.k{font-weight:700;color:#F5C842}
.line{height:6px;border-radius:3px;margin:16px 0 14px}</style>
<div class="col"><div class="box" style="background:#fff;border:2px solid rgba(14,26,51,.18)"><h2>Past simple</h2><p>Finished time: <b>yesterday, last week, in 2019</b></p><div class="line" style="background:#0E1A33;width:65%"></div><p>I <b>saw</b> him yesterday.</p></div>
<div class="box navy"><h2 style="color:#F2E6CA">Present perfect</h2><p>Time not finished, or the result matters now: <b class="k">today, ever, just, yet</b></p><div class="line" style="background:#F5C842"></div><p>I<b class="k">'ve seen</b> him today.</p></div></div>
<div class="brand">Lesson Follow Up<i>free exercise: past simple or present perfect?</i></div>`,
  'do-vs-make-collocations-cheat-sheet': `
<h1>Do or make?</h1><div class="sub">Make creates something. Do is a task or an activity.</div>
<style>.col{display:flex;gap:22px}.box{flex:1;border-radius:18px;padding:20px 26px;height:360px}.box h2{font:700 38px Gelasio,serif;margin-bottom:8px}.box li{list-style:none;font-size:27px;margin:6px 0}</style>
<div class="col"><div class="box" style="background:#F5C842"><h2>do</h2><ul><li>do your homework</li><li>do the dishes</li><li>do a favour</li><li>do the shopping</li><li>do your best</li></ul></div>
<div class="box navy"><h2 style="color:#F2E6CA">make</h2><ul><li>make a mistake</li><li>make a decision</li><li>make a phone call</li><li>make dinner</li><li>make progress</li></ul></div></div>
<div class="brand">Lesson Follow Up<i>take a photo, not make a photo</i></div>`,
  'formal-email-in-english-template-example': `
<h1>How to write a formal email</h1><div class="sub">Subject, greeting, reason, request, closing.</div>
<style>.mail{background:#fff;border:2px solid rgba(14,26,51,.18);border-radius:18px;padding:10px 24px;width:100%}
.l{display:flex;justify-content:space-between;align-items:center;font-size:26px;padding:9px 0;border-bottom:1px solid rgba(14,26,51,.1)}.l:last-child{border:0}
.tag{font-weight:700;font-size:21px;background:#F5C842;border-radius:999px;padding:2px 16px;flex:none;margin-left:20px}</style>
<div class="mail"><div class="l"><span><b>Subject:</b> Question about your January course</span><span class="tag">1 subject</span></div>
<div class="l"><span>Dear Ms Jones,</span><span class="tag">2 greeting</span></div>
<div class="l"><span>I am writing to ask about your evening English course.</span><span class="tag">3 reason</span></div>
<div class="l"><span>Could you please tell me the price?</span><span class="tag">4 request</span></div>
<div class="l"><span>I look forward to hearing from you. Kind regards, Petr Novák</span><span class="tag">5 closing</span></div></div>
<div class="brand">Lesson Follow Up<i>free exercise: emails and phone calls</i></div>`,
  'czech-speakers-common-english-mistakes-chart': `
<h1>Mistakes Czech speakers make</h1><div class="sub">Each one comes from translating Czech word for word.</div>
<style>.g{display:grid;grid-template-columns:1fr 1fr;gap:12px 26px}.m{background:#fff;border:2px solid rgba(14,26,51,.18);border-radius:14px;padding:10px 18px;font-size:24px}
.x{color:#B3261E;text-decoration:line-through}.ok{font-weight:700}</style>
<div class="g"><div class="m"><span class="x">I am agree</span><br><span class="ok">I agree</span></div><div class="m"><span class="x">I have 30 years</span><br><span class="ok">I am 30</span></div>
<div class="m"><span class="x">I have seen him yesterday</span><br><span class="ok">I saw him yesterday</span></div><div class="m"><span class="x">Many informations</span><br><span class="ok">A lot of information</span></div>
<div class="m"><span class="x">It depends of</span><br><span class="ok">It depends on</span></div><div class="m"><span class="x">I made a photo</span><br><span class="ok">I took a photo</span></div></div>
<div class="brand">Lesson Follow Up<i>free exercise: find the right sentence</i></div>`,
};
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1200, height: 630 } });
  for (const [name, html] of Object.entries(cards)) {
    await p.setContent(`<!doctype html><html><head><meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;700&family=Gelasio:wght@500;700&display=swap" rel="stylesheet"><style>${CSS}</style></head><body>${html}</body></html>`);
    await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
    await p.screenshot({ path: path.join(OUT, name + '.png') }); console.log(name);
  }
  await b.close();
})();
