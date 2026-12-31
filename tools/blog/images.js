/* Blog pictures (23 Dec 2026). Run from the repo root:  node tools/blog/images.js   (ONLY=signal draws just the pictures with that in the name)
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
<div class="r"><span class="pill">A1</span><span class="t">“I am in my room. Please help me.”</span></div>
<div class="r"><span class="pill">A2</span><span class="t">“Somebody is in our room. Can you come, please?”</span></div>
<div class="r"><span class="pill">B1</span><span class="t">“Could you tell me what happened?”</span></div>
<div class="r"><span class="pill">B2</span><span class="t">“Could you check your system, please?”</span></div>
<div class="r"><span class="pill navy">C1</span><span class="t">“I'd rather we settle this now than argue about whose fault it is.”</span></div>
<div class="brand">Lesson Follow Up<i>lessonfollowup.com</i></div>`,
  'present-perfect-timeline-arrow-vs-past-simple-point': `
<h1>Present perfect: past, but no time</h1><div class="sub">No time given: an arrow back from now. Time given: a point on the line.</div>
<style>.lane{position:relative;height:190px;margin-bottom:6px}.lane .say{font:700 31px Gelasio,serif;position:absolute;left:0;top:0}
.lane svg{position:absolute;left:0;top:50px}.tag{font:700 20px 'DM Sans';position:absolute}.pp{background:#F5C842;border-radius:999px;padding:2px 14px;font-size:19px;font-weight:700;margin-left:12px;vertical-align:middle}.ps{background:#0E1A33;color:#F2E6CA;border-radius:999px;padding:2px 14px;font-size:19px;font-weight:700;margin-left:12px;vertical-align:middle}</style>
<div class="lane"><div class="say">“I have been to Italy.”<span class="pp">present perfect</span></div>
<svg width="1088" height="120" viewBox="0 0 1088 120"><line x1="20" y1="70" x2="1060" y2="70" stroke="#0E1A33" stroke-width="5"/><circle cx="1040" cy="70" r="13" fill="#0E1A33"/>
<text x="1040" y="112" text-anchor="middle" font-family="DM Sans" font-weight="700" font-size="22" fill="#0E1A33">now</text>
<path d="M1010 40 C 800 -5, 450 -5, 200 40" fill="none" stroke="#E2B42F" stroke-width="9" stroke-linecap="round"/><path d="M215 18 L 190 44 L 226 50" fill="none" stroke="#E2B42F" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
<text x="600" y="30" text-anchor="middle" font-family="DM Sans" font-size="22" fill="#5B5446">somewhere in here, I'm not saying when</text></svg></div>
<div class="lane"><div class="say">“I was in Italy a year and a half ago.”<span class="ps">past simple</span></div>
<svg width="1088" height="120" viewBox="0 0 1088 120"><line x1="20" y1="70" x2="1060" y2="70" stroke="#0E1A33" stroke-width="5"/><circle cx="1040" cy="70" r="13" fill="#0E1A33"/>
<text x="1040" y="112" text-anchor="middle" font-family="DM Sans" font-weight="700" font-size="22" fill="#0E1A33">now</text>
<circle cx="640" cy="70" r="15" fill="#F5C842" stroke="#0E1A33" stroke-width="4"/>
<text x="640" y="112" text-anchor="middle" font-family="DM Sans" font-weight="700" font-size="22" fill="#0E1A33">1.5 years ago: draw the point here</text></svg></div>
<div class="brand">Lesson Follow Up<i>free exercise: past simple or present perfect?</i></div>`,
  'english-listening-practice-chess-videos-to-films-ladder': `
<h1>English listening practice: my ladder</h1><div class="sub">Start with something you love. English is just the vehicle.</div>
<style>.st{position:absolute;border-radius:18px;padding:16px 24px}.st b{font:700 30px Gelasio,serif;display:block}.st span{font-size:23px}</style>
<div class="st" style="left:56px;top:190px;width:330px;height:190px;background:#F5C842"><b>1. Chess videos</b><span>20 minutes, once or twice a day. I wanted chess, not English.</span></div>
<div class="st" style="left:420px;top:150px;width:330px;height:230px;background:#FBF5E6;border:4px solid #0E1A33"><b>2. Films and series</b><span>English subtitles on, a topic I already know.</span></div>
<div class="st navy" style="left:784px;top:110px;width:360px;height:270px"><b style="color:#F5C842">3. No translating</b><span>One day you notice you stopped thinking about English.</span></div>
<svg width="1100" height="40" style="position:absolute;left:56px;top:380px"><path d="M10 20 L1070 20" stroke="#0E1A33" stroke-width="5" stroke-dasharray="2 14" stroke-linecap="round"/><path d="M1050 6 L1078 20 L1050 34" fill="none" stroke="#0E1A33" stroke-width="5" stroke-linecap="round"/></svg>
<div class="sub" style="position:absolute;left:56px;top:440px">It feels like doing nothing for a long time. Then it feels like a miracle.</div>
<div class="brand">Lesson Follow Up<i>free listening exercises: lessonfollowup.com/practice</i></div>`,
  'english-speaking-practice-imperfect-english-solves-problem': `
<h1>English speaking practice: say it anyway</h1><div class="sub">Nobody is marking your grammar. People want to know what you need.</div>
<style>.sp{position:absolute;top:150px;width:520px;height:300px;border-radius:20px;padding:22px 28px}.sp h3{font:700 30px Gelasio,serif;margin-bottom:10px}.sp p{font-size:26px;margin:7px 0}.tick{font:700 56px Gelasio,serif;position:absolute;right:26px;top:14px}</style>
<div class="sp" style="left:56px;border:4px dashed #5B5446"><h3>Perfect English, silence</h3><p>“I will wait until my grammar is better.”</p><p>The problem stays a problem.</p><div class="tick" style="color:#5B5446">✗</div></div>
<div class="sp navy" style="left:620px"><h3 style="color:#F5C842">Imperfect English, said</h3><p>“This is heavy. I need help, please.”</p><p>They understand. The problem is solved.</p><div class="tick" style="color:#F5C842">✓</div></div>
<div class="sub" style="position:absolute;left:56px;top:480px">Freeze? Breathe in, then say what you want.</div>
<div class="brand">Lesson Follow Up<i>free speaking exercises: lessonfollowup.com/practice</i></div>`,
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
  'b1-preliminary-exam-4-papers-reading-writing-listening-speaking': `
<h1>B1 Preliminary: 4 papers</h1><div class="sub">Each paper is 25 % of your result. 140 points = B1 certificate.</div>
<style>.pp{display:flex;align-items:center;gap:20px;margin-bottom:16px}.nm{width:300px;flex:none}.nm b{font:700 32px Gelasio,serif;display:block;line-height:1.1}.nm span{font-size:22px;color:#5B5446}
.bar{border-radius:14px;padding:12px 20px;font-size:23px;font-weight:700;min-height:62px;display:flex;align-items:center}</style>
<div class="pp"><div class="nm"><b>Reading</b><span>45 min</span></div><div class="bar" style="width:100%;background:#F5C842;color:#0E1A33">6 parts, 32 questions</div></div><div class="pp"><div class="nm"><b>Writing</b><span>45 min</span></div><div class="bar" style="width:100%;background:#E2B42F;color:#0E1A33">email + article or story, about 100 words</div></div><div class="pp"><div class="nm"><b>Listening</b><span>about 30 min</span></div><div class="bar" style="width:75%;background:#16264A;color:#F2E6CA">4 parts, 25 questions, heard twice</div></div><div class="pp"><div class="nm"><b>Speaking</b><span>10 to 12 min</span></div><div class="bar" style="width:50%;background:#0E1A33;color:#F2E6CA">4 parts, in a pair</div></div>
<div class="brand">Lesson Follow Up<i>free B1 exercises: lessonfollowup.com/practice</i></div>`,
  'b2-first-exam-4-papers-reading-use-of-english-writing-listening-speaking': `
<h1>B2 First: 4 papers</h1><div class="sub">Grammar sits inside the biggest paper. 160 points = B2 certificate.</div>
<style>.pp{display:flex;align-items:center;gap:20px;margin-bottom:16px}.nm{width:300px;flex:none}.nm b{font:700 32px Gelasio,serif;display:block;line-height:1.1}.nm span{font-size:22px;color:#5B5446}
.bar{border-radius:14px;padding:12px 20px;font-size:23px;font-weight:700;min-height:62px;display:flex;align-items:center}</style>
<div class="pp"><div class="nm"><b>Reading and Use of English</b><span>1 h 15 min, 40 %</span></div><div class="bar" style="width:100%;background:#F5C842;color:#0E1A33">7 parts, 52 questions</div></div><div class="pp"><div class="nm"><b>Writing</b><span>1 h 20 min, 20 %</span></div><div class="bar" style="width:100%;background:#E2B42F;color:#0E1A33">essay + one choice, 140 to 190 words</div></div><div class="pp"><div class="nm"><b>Listening</b><span>about 40 min, 20 %</span></div><div class="bar" style="width:65%;background:#16264A;color:#F2E6CA">4 parts, 30 questions</div></div><div class="pp"><div class="nm"><b>Speaking</b><span>14 min, 20 %</span></div><div class="bar" style="width:40%;background:#0E1A33;color:#F2E6CA">4 parts, in a pair</div></div>
<div class="brand">Lesson Follow Up<i>free B2 exercises: lessonfollowup.com/practice</i></div>`,
  'signal-words-english-tenses-chart': `
<h1>Signal words point to the tense</h1><div class="sub">Find the word first. Then choose the verb.</div>
<style>.kg{display:grid;grid-template-columns:1fr 1fr 1fr;gap:18px}.k{border-radius:18px;padding:18px 22px;height:186px}.k b{font:700 29px/1.1 Gelasio,serif;display:block;margin-bottom:10px}.k span{font-size:25px;line-height:1.35;display:block}</style>
<div class="kg"><div class="k" style="background:#F5C842;color:#0E1A33"><b>present simple</b><span>every day, usually,<br>once a week, never</span></div><div class="k" style="background:#E2B42F;color:#0E1A33"><b>present continuous</b><span>now, right now,<br>at the moment</span></div><div class="k" style="background:#0E1A33;color:#F2E6CA"><b>past simple</b><span>yesterday, last week,<br>two days ago, in 2019</span></div><div class="k" style="background:#16264A;color:#F2E6CA"><b>past continuous</b><span>while, when,<br>this time yesterday</span></div><div class="k" style="background:#F4EBD6;border:3px solid #0E1A33;color:#0E1A33"><b>present perfect</b><span>just, already, yet,<br>ever, since, for</span></div><div class="k" style="background:#FBF5E6;border:3px dashed #0E1A33;color:#0E1A33"><b>future forms</b><span>tomorrow, soon,<br>next week, in two days</span></div></div>
<div class="brand">Lesson Follow Up<i>free exercise: now or every day?</i></div>`,
  'signal-words-timeline-past-now-future': `
<h1>Where is the word on the line?</h1><div class="sub">Every signal word tells you when, or how often.</div>
<svg width="1088" height="400" viewBox="0 0 1088 400" style="position:absolute;left:56px;top:160px">
<line x1="20" y1="200" x2="1050" y2="200" stroke="#0E1A33" stroke-width="5"/><path d="M1036 184 L1062 200 L1036 216" fill="none" stroke="#0E1A33" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="150" cy="200" r="15" fill="#F5C842" stroke="#0E1A33" stroke-width="4"/><text x="150" y="250" text-anchor="middle" font-family="DM Sans" font-weight="700" font-size="26" fill="#0E1A33">yesterday</text><text x="150" y="282" text-anchor="middle" font-family="DM Sans" font-weight="400" font-size="22" fill="#5B5446">past simple</text><path d="M300 160 C 400 95, 540 95, 622 160" fill="none" stroke="#E2B42F" stroke-width="9" stroke-linecap="round"/><path d="M594 156 L624 162 L622 132" fill="none" stroke="#E2B42F" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><text x="460" y="50" text-anchor="middle" font-family="DM Sans" font-weight="700" font-size="26" fill="#0E1A33">already, since 2020</text><text x="460" y="82" text-anchor="middle" font-family="DM Sans" font-weight="400" font-size="22" fill="#5B5446">present perfect</text><circle cx="640" cy="200" r="17" fill="#0E1A33"/><text x="640" y="250" text-anchor="middle" font-family="DM Sans" font-weight="700" font-size="26" fill="#0E1A33">right now</text><text x="640" y="282" text-anchor="middle" font-family="DM Sans" font-weight="400" font-size="22" fill="#5B5446">present continuous</text><circle cx="900" cy="200" r="15" fill="#FBF5E6" stroke="#0E1A33" stroke-width="4" stroke-dasharray="6 5"/><text x="900" y="250" text-anchor="middle" font-family="DM Sans" font-weight="700" font-size="26" fill="#0E1A33">tomorrow</text><text x="900" y="282" text-anchor="middle" font-family="DM Sans" font-weight="400" font-size="22" fill="#5B5446">future forms</text><circle cx="300" cy="342" r="10" fill="#F5C842" stroke="#0E1A33" stroke-width="3"/><circle cx="385" cy="342" r="10" fill="#F5C842" stroke="#0E1A33" stroke-width="3"/><circle cx="470" cy="342" r="10" fill="#F5C842" stroke="#0E1A33" stroke-width="3"/><circle cx="555" cy="342" r="10" fill="#F5C842" stroke="#0E1A33" stroke-width="3"/><circle cx="640" cy="342" r="10" fill="#F5C842" stroke="#0E1A33" stroke-width="3"/><circle cx="725" cy="342" r="10" fill="#F5C842" stroke="#0E1A33" stroke-width="3"/><circle cx="810" cy="342" r="10" fill="#F5C842" stroke="#0E1A33" stroke-width="3"/><circle cx="895" cy="342" r="10" fill="#F5C842" stroke="#0E1A33" stroke-width="3"/><circle cx="980" cy="342" r="10" fill="#F5C842" stroke="#0E1A33" stroke-width="3"/><text x="20" y="338" font-family="DM Sans" font-weight="700" font-size="26" fill="#0E1A33">every week</text><text x="20" y="368" font-family="DM Sans" font-size="22" fill="#5B5446">present simple: it repeats</text></svg>
<div class="brand">Lesson Follow Up<i>lessonfollowup.com</i></div>`,
  'signal-words-same-word-two-tenses': `
<h1>One signal word, two tenses</h1><div class="sub">The word is a hint. The meaning decides.</div>
<style>.tw{display:flex;gap:18px;align-items:stretch;margin-bottom:18px;height:112px}.w{width:190px;flex:none;font:700 34px Gelasio,serif;display:flex;align-items:center}.s{flex:1;border-radius:16px;padding:22px 20px;font-size:23px;font-weight:700;white-space:nowrap}.s i{display:block;font:400 22px 'DM Sans';margin-top:4px}.y{background:#F5C842}</style>
<div class="tw"><div class="w">never</div><div class="s y">I never eat meat.<i>a habit</i></div><div class="s navy">I’ve never eaten sushi.<i>my life up to now</i></div></div><div class="tw"><div class="w">for</div><div class="s y">I’ve worked here for two years.<i>I still work here</i></div><div class="s navy">I worked there for two years.<i>I don’t any more</i></div></div><div class="tw"><div class="w">this week</div><div class="s y">I’m working from home this week.<i>it’s going on now</i></div><div class="s navy">I’ve been there twice this week.<i>up to now</i></div></div>
<div class="brand">Lesson Follow Up<i>lessonfollowup.com</i></div>`,
  'signal-words-english-tenses-chart-phone': `<style>h1{font-size:46px}.sub{font-size:27px}.brand{position:static;margin-top:26px;font-size:24px}.brand i{font-size:22px}body{padding:34px 30px}.kg{display:grid;grid-template-columns:1fr 1fr;gap:16px}.k{border-radius:18px;padding:16px 18px;height:206px}.k b{font:700 29px/1.1 Gelasio,serif;display:block;margin-bottom:8px}.k span{font-size:26px;line-height:1.3;display:block}</style>
<h1>Signal words point to the tense</h1><div class="sub">Find the word first. Then choose the verb.</div><div class="kg"><div class="k" style="background:#F5C842;color:#0E1A33"><b>present simple</b><span>every day, usually, once a week, never</span></div><div class="k" style="background:#E2B42F;color:#0E1A33"><b>present continuous</b><span>now, right now, at the moment</span></div><div class="k" style="background:#0E1A33;color:#F2E6CA"><b>past simple</b><span>yesterday, last week, two days ago, in 2019</span></div><div class="k" style="background:#16264A;color:#F2E6CA"><b>past continuous</b><span>while, when, this time yesterday</span></div><div class="k" style="background:#F4EBD6;border:3px solid #0E1A33;color:#0E1A33"><b>present perfect</b><span>just, already, yet, ever, since, for</span></div><div class="k" style="background:#FBF5E6;border:3px dashed #0E1A33;color:#0E1A33"><b>future forms</b><span>tomorrow, soon, next week, in two days</span></div></div><div class="brand">Lesson Follow Up<i>lessonfollowup.com</i></div>`,
  'signal-words-timeline-past-now-future-phone': `<style>h1{font-size:46px}.sub{font-size:27px}.brand{position:static;margin-top:26px;font-size:24px}.brand i{font-size:22px}body{padding:34px 30px}</style>
<h1>Where is the word on the line?</h1><div class="sub">Every signal word tells you when, or how often.</div><svg width="580" height="760" viewBox="0 0 580 760"><line x1="110" y1="10" x2="110" y2="640" stroke="#0E1A33" stroke-width="5"/><path d="M94 628 L110 654 L126 628" fill="none" stroke="#0E1A33" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="110" cy="70" r="15" fill="#F5C842" stroke="#0E1A33" stroke-width="4"/><text x="150" y="68" font-family="DM Sans" font-weight="700" font-size="30" fill="#0E1A33">yesterday</text><text x="150" y="102" font-family="DM Sans" font-size="26" fill="#5B5446">past simple</text><path d="M82 170 C 20 230, 20 330, 80 392" fill="none" stroke="#E2B42F" stroke-width="9" stroke-linecap="round"/><path d="M50 392 L82 394 L82 362" fill="none" stroke="#E2B42F" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><text x="150" y="270" font-family="DM Sans" font-weight="700" font-size="30" fill="#0E1A33">already, since 2020</text><text x="150" y="304" font-family="DM Sans" font-size="26" fill="#5B5446">present perfect</text><circle cx="110" cy="410" r="17" fill="#0E1A33"/><text x="150" y="408" font-family="DM Sans" font-weight="700" font-size="30" fill="#0E1A33">right now</text><text x="150" y="442" font-family="DM Sans" font-size="26" fill="#5B5446">present continuous</text><circle cx="110" cy="550" r="15" fill="#FBF5E6" stroke="#0E1A33" stroke-width="4" stroke-dasharray="6 5"/><text x="150" y="548" font-family="DM Sans" font-weight="700" font-size="30" fill="#0E1A33">tomorrow</text><text x="150" y="582" font-family="DM Sans" font-size="26" fill="#5B5446">future forms</text><circle cx="520" cy="30" r="10" fill="#F5C842" stroke="#0E1A33" stroke-width="3"/><circle cx="520" cy="96" r="10" fill="#F5C842" stroke="#0E1A33" stroke-width="3"/><circle cx="520" cy="162" r="10" fill="#F5C842" stroke="#0E1A33" stroke-width="3"/><circle cx="520" cy="228" r="10" fill="#F5C842" stroke="#0E1A33" stroke-width="3"/><circle cx="520" cy="294" r="10" fill="#F5C842" stroke="#0E1A33" stroke-width="3"/><circle cx="520" cy="360" r="10" fill="#F5C842" stroke="#0E1A33" stroke-width="3"/><circle cx="520" cy="426" r="10" fill="#F5C842" stroke="#0E1A33" stroke-width="3"/><circle cx="520" cy="492" r="10" fill="#F5C842" stroke="#0E1A33" stroke-width="3"/><circle cx="520" cy="558" r="10" fill="#F5C842" stroke="#0E1A33" stroke-width="3"/><circle cx="520" cy="624" r="10" fill="#F5C842" stroke="#0E1A33" stroke-width="3"/><text x="550" y="692" text-anchor="end" font-family="DM Sans" font-weight="700" font-size="30" fill="#0E1A33">every week</text><text x="550" y="726" text-anchor="end" font-family="DM Sans" font-size="26" fill="#5B5446">present simple: it repeats</text></svg><div class="brand">Lesson Follow Up<i>lessonfollowup.com</i></div>`,
  'signal-words-same-word-two-tenses-phone': `<style>h1{font-size:46px}.sub{font-size:27px}.brand{position:static;margin-top:26px;font-size:24px}.brand i{font-size:22px}body{padding:34px 30px}h2{font:700 36px Gelasio,serif;margin:20px 0 8px}.s{border-radius:16px;padding:14px 20px;font-size:29px;font-weight:700;margin-bottom:10px}.s i{display:block;font:400 26px 'DM Sans'}.y{background:#F5C842}</style>
<h1>One signal word, two tenses</h1><div class="sub">The word is a hint. The meaning decides.</div><h2>never</h2><div class="s y">I never eat meat.<i>a habit</i></div><div class="s navy">I’ve never eaten sushi.<i>my life up to now</i></div><h2>for</h2><div class="s y">I’ve worked here for two years.<i>I still work here</i></div><div class="s navy">I worked there for two years.<i>I don’t any more</i></div><h2>this week</h2><div class="s y">I’m working from home this week.<i>it’s going on now</i></div><div class="s navy">I’ve been there twice this week.<i>up to now</i></div><div class="brand">Lesson Follow Up<i>lessonfollowup.com</i></div>`,
};
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1200, height: 630 } });
  for (const [name, html] of Object.entries(cards)) {
    if (process.env.ONLY && !name.includes(process.env.ONLY)) continue;
    await p.setContent(`<!doctype html><html><head><meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;700&family=Gelasio:wght@500;700&display=swap" rel="stylesheet"><style>${CSS}</style></head><body${name.endsWith('-phone') ? ' style="width:640px;height:auto"' : ''}>${html}</body></html>`);
    await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
    const up = name.endsWith('-phone'); /* NAME-phone = upright version for phones, 640 wide, as tall as it needs */
    if (up) await p.setViewportSize({ width: 640, height: 400 });
    await p.screenshot({ path: path.join(OUT, name + '.png'), fullPage: up });
    if (up) await p.setViewportSize({ width: 1200, height: 630 }); console.log(name);
  }
  await b.close();
})();
