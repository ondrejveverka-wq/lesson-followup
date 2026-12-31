/* One footer for every page (9 Dec 2026): columns of links and contacts, like a real site's footer.
   Replaces the page's own <footer> if it has one. Links are relative to the site root, worked out from this script's address. */
(function () {
  /* Who is signed in? One shared check (26 Dec 2026). Rule from Ondrej: suggest an account only to someone who has none. A signed-in teacher is never
     asked to make a student account, and a signed-in student is never asked again. Use window.lfWho.suggestAccount() before showing any log-in suggestion. */
  window.lfWho = (function () {
    function tok(k) { try { var v = JSON.parse(localStorage.getItem(k) || 'null'); return !!(v && v.token); } catch (e) { return false; } }
    var w = { teacher: function () { return tok('lf-teacher'); }, student: function () { return tok('lf-learner'); } };
    w.any = function () { return w.teacher() || w.student(); };
    w.suggestAccount = function () { return !w.any(); };
    return w;
  })();
  var me = document.currentScript && document.currentScript.getAttribute('src') || 'assets/footer.js';
  var R = me.replace(/assets\/footer\.js.*$/, '');
  /* 14 Dec 2026: the "For teachers" section (lesson plans, follow-up tool) is hidden from menus for now. Its pages still work if you know the address.
     To bring it back: set window.LF_TEACHER_MENU = true before this script, or change the next line to true. */
  var SHOW_TEACHER_MENU = window.LF_TEACHER_MENU === true;
  var MAIL = 'onrejveverka@gmail.com';
  /* 23 Dec 2026: Czech help switch for the static pages. Same key as the exercises (lf-cz). Text marked .lfcz shows only when it is on. */
  function czOn() { try { return localStorage.getItem('lf-cz') === '1'; } catch (e) { return false; } }
  document.documentElement.classList.toggle('cz-on', czOn());
  /* 26 Dec 2026: Czech help for every text that is not an exercise sentence (menus, buttons, tables, teacher page...). Loaded only when the switch is on. */
  function loadCz() {
    if (window.LF_CZ_LOADING) return; window.LF_CZ_LOADING = 1;
    ['cz-ui-common.js?v=13646bdf', 'cz-ui-teacher.js?v=61aa12a1', 'cz-ui-catalog.js?v=c25a17f1', 'cz-ui-roads.js?v=a3a8f086', 'cz-ui-prose.js?v=930fad35'].concat(/\/digital\//.test(location.pathname) ? ['cz-ui-lessons.js?v=b4fd34ec'] : []).concat(/\/(tool-)?(privacy|terms)\.html$/.test(location.pathname) ? ['cz-ui-legal.js?v=9c13522e'] : []).concat(['cz-ui-more.js?v=a3e8a07a', 'cz-dom.js?v=5042daea']).forEach(function (f) { var x = document.createElement('script'); x.async = false; x.src = R + 'assets/' + f; document.head.appendChild(x); });
  }
  if (czOn()) loadCz();
  /* a homework result that could not be sent (no signal) waits in this browser: teacher.js sends it, so load it on any page the student opens next */
  try { if (/^\[\{/.test(localStorage.getItem('lf-pending') || '')) window.addEventListener('load', function () { if (window.lfTeacher) return; var x = document.createElement('script'); x.src = R + 'assets/teacher.js?v=df9375b1'; document.head.append(x); }); } catch (e) {}
  new MutationObserver(function () { if (document.documentElement.classList.contains('cz-on')) loadCz(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
  (function () { var c = document.createElement('style'); c.textContent = '.lfcz{display:none}html.cz-on .lfcz{display:block;color:#7a5a2c;font-size:.93em;margin:2px 0 8px}html.cz-on li>.lfcz{margin-top:3px}html.ecb-night.cz-on .lfcz,html.cz-on.ecb-night .lfcz{color:#d9b968}'; document.head.append(c); })();
  var cols = [
    ['Practice', [['All exercises', 'practice/index.html'], ['Whole digital lessons', 'digital/index.html'], ['Playlist for one goal', 'practice/playlist.html'], ['Blog: learn English', 'blog/index.html'], ['Create an activity', 'practice/create.html?kind=activity']]],
    ['Exercises by topic', [['Present perfect', 'practice/topic-present-perfect.html'], ['Present simple', 'practice/topic-present-simple.html'], ['Past simple', 'practice/topic-past-simple.html'], ['Conditionals', 'practice/topic-conditionals.html'], ['Passive voice', 'practice/topic-passive-voice.html'], ['Modal verbs', 'practice/topic-modal-verbs.html'], ['All topics', 'practice/topics.html'], ['Free worksheets (PDF)', 'practice/worksheets.html'], ['Play Together class game', 'practice/quiz-live.html'], ['All levels A1 to C1', 'practice/all.html']]],
    ['For teachers', [['Shop on Etsy', 'https://www.etsy.com/shop/ESLCoffeeBreak']]],
    ['Contact', [['Contact and English classes', 'practice/about.html'], ['E-mail me', 'mailto:' + MAIL], ['Ask about a lesson pack', 'mailto:' + MAIL + '?subject=Lesson%20pack'], ['Report a mistake in an exercise', 'mailto:' + MAIL + '?subject=Mistake%20in%20an%20exercise']]],
    ['This website', [['Support it (50 CZK)', 'practice/index.html#support'], ['My progress', 'practice/account.html'], ['For teachers', 'practice/how-it-works.html#teachers'], ['Teacher login', 'teacher.html'], ['Privacy policy', 'privacy.html'], ['Terms', 'terms.html']]]
  ];
  /* a signed-in teacher sees the teacher's links, not the student ones (26 Dec 2026) */
  try { var tj = JSON.parse(localStorage.getItem('lf-teacher') || 'null'); if (tj && tj.token) cols.forEach(function (c) { c[1].forEach(function (l) { if (l[0] === 'My progress') { l[0] = 'My students'; l[1] = 'teacher.html'; } else if (l[0] === 'Teacher login') { l[0] = 'My teacher account'; } }); }); } catch (e) {}
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var href = function (h) { return /^(https?:|mailto:)/.test(h) ? h : R + h; };
  var html = '<div class="lff-in"><div class="lff-brand"><a class="lff-logo" href="' + R + 'practice/index.html">' +
    '<svg width="34" height="34" viewBox="0 0 120 120" fill="none" aria-hidden="true"><path d="M22 44h62l-6 50a10 10 0 0 1-10 9H38a10 10 0 0 1-10-9z" fill="#6B4A31"/><path d="M22 44h62l-6 50a10 10 0 0 1-10 9H38a10 10 0 0 1-10-9zM84 54h6a10 10 0 0 1 0 20h-9M16 108h76" stroke="#F5C842" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
    '<span>Lesson <em>Follow</em> Up</span></a><p>English lessons and exercises by Ondřej Veverka, an English teacher. Free to practise. Students need no login.</p>' +
    '<a class="lff-mail" href="mailto:' + MAIL + '">' + MAIL + '</a></div>';
  cols.forEach(function (c) {
    if (c[0] === 'For teachers' && !SHOW_TEACHER_MENU) return;
    html += '<nav class="lff-col" aria-label="' + esc(c[0]) + '"><h2>' + esc(c[0]) + '</h2><ul>' +
      c[1].map(function (l) { var ext = /^https?:/.test(l[1]); return '<li><a href="' + esc(href(l[1])) + '"' + (ext ? ' target="_blank" rel="noopener"' : '') + '>' + esc(l[0]) + (ext ? ' ↗' : '') + '</a></li>'; }).join('') + '</ul></nav>';
  });
  html += '</div><div class="lff-base"><span>© ' + new Date().getFullYear() + ' Ondřej Veverka · Lesson Follow Up</span>' +
    '<span>Free lessons are free to use in your own teaching. Please don\'t resell them or share them as your own.</span></div>';
  var F = 'html body footer.lff[translate]';
  var css = F + '{all:revert;display:block!important;background:#0A1328!important;color:#E9DDBF!important;font:15px/1.5 "DM Sans",Inter,system-ui,sans-serif!important;margin:56px 0 0!important;padding:0!important;border:0!important;border-top:1px solid #22345A!important;text-align:left!important;position:relative;z-index:1}' +
    F + ' a{color:#F2E6CA!important;text-decoration:none!important;font:inherit!important;background:none!important}' + F + ' a:hover{color:#F5C842!important;text-decoration:underline!important}' +
    F + ' .lff-in{max-width:1180px;margin:0 auto;padding:48px 24px 32px;display:grid;grid-template-columns:1.4fr repeat(' + (SHOW_TEACHER_MENU ? 4 : 3) + ',1fr);gap:32px}' +
    F + ' .lff-logo{display:flex!important;align-items:center;gap:10px;font:700 21px/1.2 "Gelasio",Georgia,serif!important;color:#F2E6CA!important}' + F + ' .lff-logo em{color:#F5C842!important;font-style:italic}' +
    F + ' .lff-brand p{margin:12px 0!important;color:#C9BFA8!important;max-width:300px;font-size:15px!important}' + F + ' a.lff-mail{color:#F5C842!important;font-weight:600!important}' +
    F + ' h2{margin:4px 0 14px!important;padding:0!important;font:13px/1.3 "DM Sans",system-ui,sans-serif!important;letter-spacing:.06em!important;text-transform:uppercase!important;color:#C9A45C!important;background:none!important}' +
    F + ' ul{list-style:none!important;margin:0!important;padding:0!important;display:grid;gap:10px}' + F + ' li{margin:0!important;padding:0!important}' + F + ' li::before{content:none!important}' +
    F + ' .lff-base{max-width:1180px;margin:0 auto;padding:18px 24px 28px;border-top:1px solid #22345A;display:flex;flex-wrap:wrap;gap:8px 24px;justify-content:space-between;font-size:13px;color:#A99F88!important}' +
    '@media(max-width:900px){' + F + ' .lff-in{grid-template-columns:1fr 1fr}' + F + ' .lff-brand{grid-column:1/-1}}' +
    '@media(max-width:420px){' + F + ' .lff-in{grid-template-columns:1fr}}' +
    'html.lf-dark body footer.lff{filter:none!important}' +
    '@media print{' + F + '{display:none!important}}' +
    /* site-wide (9 Dec): top-bar dots, and the light/dark button sits in the top bar on phones */
    'html body .topswitch > a::before{background:#C9A45C!important}html body .topswitch > a[aria-current="page"]::before{background:#0E1A33!important}' +
    (SHOW_TEACHER_MENU ? '' : 'html body .topswitch .ts-lessons,html body .topswitch .ts-sub{display:none!important}') +
    /* teacher login chip, top right, left of the light/dark button (14 Dec 2026) */
    'html body a.lf-acct{position:fixed;top:10px;left:14px;z-index:60;height:42px;max-width:min(240px,42vw);box-sizing:border-box;display:inline-flex;align-items:center;gap:8px;padding:0 16px;border-radius:999px;border:1px solid rgba(255,255,255,.25);background:#16264A!important;color:#F2E6CA!important;font:600 15px/1 "DM Sans",Inter,system-ui,sans-serif!important;text-decoration:none!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
    'html body ::selection{background:#F5C842!important;color:#0E1A33!important;-webkit-text-fill-color:#0E1A33!important}html body ::-moz-selection{background:#F5C842!important;color:#0E1A33!important}' +
    'html body a.lf-acct:hover{border-color:#F5C842;color:#F5C842!important;text-decoration:none!important}html body a.lf-acct:focus-visible{outline:3px solid #F5C842;outline-offset:2px}' +
    'html body a.lf-acct.on{color:#F5C842!important}html body a.lf-acct svg{flex:none}html body a.lf-acct span{overflow:hidden;text-overflow:ellipsis}' +
    '@media (max-width:700px){html body a.lf-acct{top:9px;left:10px;height:36px;padding:0 11px;font-size:13px;gap:6px;max-width:calc(100vw - 164px)}html body .topswitch{justify-content:flex-end!important;padding-right:56px!important}}' +
    '@media (max-width:520px){html body a.lf-acct{width:36px;padding:0!important;justify-content:center;gap:0!important}html body a.lf-acct span{display:none}html body .topswitch{padding-right:56px!important}}' +
    'body.present a.lf-acct,body.lfpresent a.lf-acct{display:none!important}@media print{a.lf-acct{display:none!important}}' +
    '@media (max-width:700px){html body .ecb-mode{top:9px!important;bottom:auto!important;left:auto!important;right:10px!important;width:36px!important;height:36px!important;font-size:17px!important;box-shadow:none!important}html body.is-play{position:relative}html body.is-play a.lf-acct,html body.is-play .ecb-mode{position:absolute!important}}';
  /* private visit counts, cookie-free (assets/stats.js, 9 Dec 2026) */
  if (!window.lfStat) { var gs = document.createElement('script'); gs.src = R + 'assets/stats.js?v=9fad8222'; gs.async = true; document.head.append(gs); }
  /* "Teacher login" chip, or the teacher's first name once signed in (the sign-in is kept in this browser by assets/teacher.js).
     Hidden on links a student gets from a teacher (?h= ?s= ?t= ?pl= ?p=), because students need no account. */
  function chip() {
    if (document.querySelector('.lf-acct') || window.self !== window.top) return;
    var q = new URLSearchParams(location.search);
    if (['h', 's', 't', 'pl', 'p'].some(function (k) { return q.has(k); })) return;
    var name = ''; try { var t = JSON.parse(localStorage.getItem('lf-teacher') || 'null'); if (t && t.token && t.teacher) name = String(t.teacher.name || t.teacher.email || '').trim().split(/\s+/)[0]; } catch (e) {}
    var kid = ''; if (!name) { try { var lk = JSON.parse(localStorage.getItem('lf-learner') || 'null'); if (lk && lk.token) kid = String(lk.name || '').trim().split(/\s+/)[0] || 'My progress'; } catch (e) {} }
    var a = document.createElement('a'); a.className = 'lf-acct' + (name || kid ? ' on' : ''); a.href = R + (name ? 'teacher.html' : kid ? 'practice/account.html' : 'practice/login.html'); a.setAttribute('translate', 'no');
    a.title = kid ? 'Your progress and homework' : name ? 'Your teacher account' : 'Log in as a student or a teacher'; a.setAttribute('aria-label', a.title);
    a.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c1-4.5 4.5-6.5 8-6.5s7 2 8 6.5"/></svg><span></span>';
    a.lastChild.textContent = name || kid || 'Log in';
    document.body.append(a);
  }
  /* 22 Dec 2026: the top bar's only tab is now a big coffee-cup logo + "Lesson Follow Up" that leads to the home page (was "Practice"). */
  function logo() {
    var a = document.querySelector('.topswitch a.ts-practice'); if (!a || a.getAttribute('data-logo')) return;
    a.setAttribute('data-logo', '1'); a.href = R + 'practice/index.html'; a.removeAttribute('aria-current'); a.setAttribute('aria-label', 'Lesson Follow Up, home page'); a.setAttribute('translate', 'no');
    a.innerHTML = '<svg width="52" height="52" viewBox="11 8 94 108" fill="none" aria-hidden="true"><path d="M44 34c-4-6 4-10 0-16M56 32c-4-6 4-10 0-16M68 34c-4-6 4-10 0-16" stroke="#F2E6CA" stroke-width="5" stroke-linecap="round"/><path d="M22 44h62l-6 50a10 10 0 0 1-10 9H38a10 10 0 0 1-10-9z" fill="#6B4A31"/><rect x="24" y="52" width="58" height="6" fill="#C9A45C"/><path d="M22 44h62l-6 50a10 10 0 0 1-10 9H38a10 10 0 0 1-10-9zM84 54h6a10 10 0 0 1 0 20h-9M16 108h76" stroke="#F5C842" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg><b>Lesson <i style="font-style:normal;white-space:nowrap"><em>Follow</em> Up</i></b>';
    var st = document.createElement('style');
    st.textContent = 'html body .topswitch a.ts-practice[data-logo]{background:transparent!important;box-shadow:none!important;color:#F2E6CA!important;gap:14px!important;padding:6px 18px!important;transform:none!important;border-color:transparent!important}' +
      'html body .topswitch a[data-logo]::before{display:none!important}' +
      'html body .topswitch a[data-logo] b{font:700 clamp(22px,4.2vw,32px)/1.1 "Gelasio",Georgia,serif!important;color:#F2E6CA!important;letter-spacing:0!important}html body .topswitch a[data-logo] b em{color:#F5C842!important;font-style:italic}' +
      'html body .topswitch a[data-logo]:hover{background:rgba(245,200,66,.1)!important}html body .topswitch a[data-logo]:hover b{text-decoration:none!important}' +
      /* 30 Dec: the two round buttons sit on the logo's centre line */
      'html body>a.lf-acct,html body>.ecb-mode.ecb-mode{top:22px!important}' +
      '@media (max-width:700px){html body>a.lf-acct,html body>.ecb-mode.ecb-mode{top:13px!important}html body .topswitch a.ts-practice[data-logo]{gap:7px!important;padding:4px 8px!important}}' +
      '@media (max-width:700px){html body .topswitch{padding-left:56px!important;padding-right:56px!important;justify-content:center!important}html body .topswitch a[data-logo] b{max-width:none!important}html body .topswitch a[data-logo]{margin-left:auto!important;margin-right:auto!important}html body .topswitch a[data-logo]{padding:4px 8px!important;gap:9px!important}html body .topswitch a[data-logo] svg{width:34px;height:34px}html body .topswitch a[data-logo] b{font-size:15px!important;max-width:115px;white-space:normal!important}html body .topswitch a[data-logo]{flex:0 0 auto!important}html body .topswitch a[data-logo] b{flex:none}}';
    document.head.append(st);
    var tc = document.querySelector('meta[name="theme-color"]'); if (!tc) { tc = document.createElement('meta'); tc.name = 'theme-color'; document.head.append(tc); } tc.content = '#0E1A33';
  }

  /* 31 Dec 2026: a thin navy edge that never leaves the top. Browsers colour their own toolbar from what is at the top of the page
     (Dia, Safari on iPhone), so without it the toolbar flipped from navy to cream as the header scrolled away. */
  function cap() {
    if (document.querySelector('.lf-cap') || window.self !== window.top || !document.querySelector('.topswitch, header.top')) return;
    var c = document.createElement('div'); c.className = 'lf-cap'; c.setAttribute('aria-hidden', 'true');
    var st = document.createElement('style');
    st.textContent = '.lf-cap{position:fixed;top:0;left:0;right:0;height:8px;background:#0E1A33;z-index:75}html body .lbar,html body .lf-menu,html body .lfm{top:8px}body.present .lf-cap,body.lfpresent .lf-cap{display:none}@media print{.lf-cap{display:none}}';
    document.head.append(st); document.body.append(c);
  }

  /* 23 Dec 2026: a slim menu row under the top bar: Topics, Blog, Home, How the website works, Contact. The page you are on is marked with a pale gold rounded shape. */
  function menu() {
    var ts = document.querySelector('.topswitch'), path = location.pathname;
    if (!ts || document.querySelector('.lf-menu') || document.body.classList.contains('is-play')) return;
    if (/\/practice\/(e\/|play\.html)|\/digital\/(l\/|lesson\.html)/.test(path)) return;
    var cur = /\/practice\/about\.html$/.test(path) ? 'contact' : /\/blog\//.test(path) ? 'blog' : /\/practice\/all\.html$/.test(path) ? 'ex' : /\/practice\/teachers\.html$|\/teacher\.html$/.test(path) ? 'teachers' : /how-it-works|jak-to-funguje/.test(path) ? (location.hash === '#teachers' ? 'teachers' : 'how') : /\/practice\/(topics|topic-[^\/]*)\.html$/.test(path) ? 'topics' : /\/practice\/(index\.html)?$|\/digital\/index\.html$/.test(path) ? 'home' : '';
    var CZL = { ex: 'Cvičení', topics: 'Témata', home: 'Domů', blog: 'Blog', teachers: 'Pro učitele', how: 'Jak to funguje', contact: 'Kontakt' };
    var items = [['ex', 'Exercises', R + 'practice/index.html#browse'], ['topics', 'Topics', R + 'practice/topics.html'], ['home', 'Home', R + 'practice/index.html'], ['blog', 'Blog', R + 'blog/index.html'], ['teachers', 'For teachers', R + 'practice/how-it-works.html#teachers'], ['how', 'How the website works', R + 'practice/how-it-works.html'], ['contact', 'Contact', R + 'practice/about.html']];
    var nav = document.createElement('nav'); nav.className = 'lf-menu'; nav.setAttribute('aria-label', 'Site menu'); nav.setAttribute('translate', 'no');
    nav.innerHTML = '<div class="lf-row">' + items.map(function (i) { return '<a href="' + i[2] + '"' + (i[0] === cur ? ' aria-current="page"' : '') + '>' + (i[0] === 'how' ? '<span class="lf-f">How the website works</span><span class="lf-s">How it works</span>' : esc(i[1])) + '<small class="lfcz">' + CZL[i[0]] + '</small></a>'; }).join('') + '</div><button type="button" class="lf-czb" aria-label="Czech help" title="Czech help: show Czech translations"><img src="' + R + 'assets/icons/czech.svg" alt="" width="20" height="20"></button>';
    var cb = nav.querySelector('.lf-czb'); var paintCb = function () { cb.setAttribute('aria-pressed', czOn() ? 'true' : 'false'); }; paintCb();
    cb.onclick = function () { var pb = document.getElementById('czbtn'); if (pb) { pb.click(); paintCb(); return; } try { localStorage.setItem('lf-cz', czOn() ? '0' : '1'); } catch (e) {} document.documentElement.classList.toggle('cz-on', czOn()); paintCb(); };
    var st = document.createElement('style');
    st.textContent = 'html body .topswitch{position:static!important}html body a.lf-acct,html body .ecb-mode{position:absolute!important}.lf-menu{position:sticky;top:0;z-index:70;display:flex;align-items:center;justify-content:center;gap:4px 6px;padding:9px 12px;background:#FBF3DD;border-bottom:1.5px solid rgba(201,164,92,.5);font:600 15px "DM Sans",Inter,system-ui,sans-serif}' +
      '.lf-menu .lf-row{display:flex;flex-wrap:wrap;justify-content:center;gap:4px 6px}.lf-menu a,.lf-menu a:visited{color:#0E1A33;text-decoration:none;padding:6px 15px;border-radius:999px;border:1.5px solid transparent}.lf-menu a:hover{background:rgba(245,200,66,.2)}' +
      '.lf-menu a[aria-current="page"]{background:rgba(245,200,66,.38);border-color:#D9B968}' +
      'html.ecb-night .lf-menu{background:#101C36;border-bottom-color:#2C3F69}html.ecb-night .lf-menu a,html.ecb-night .lf-menu a:visited{color:#F2E6CA}html.ecb-night .lf-menu a[aria-current="page"]{background:rgba(245,200,66,.2);border-color:#8A7236}' +
      '.lf-menu a{display:inline-flex;flex-direction:column;align-items:center;line-height:1.2}.lf-menu a small.lfcz,html.cz-on .lf-menu a small.lfcz{font-size:.72em;font-weight:500;margin:0;color:inherit;opacity:.75}.lf-menu .lf-czb{border:1.5px solid transparent;background:transparent;border-radius:999px;padding:3px 6px;cursor:pointer;display:inline-flex;align-items:center}.lf-menu .lf-czb[aria-pressed="true"]{background:rgba(245,200,66,.55);border-color:#0E1A33}html.ecb-night .lf-menu .lf-czb[aria-pressed="true"]{border-color:#F5C842}.lf-menu .lf-s{display:none}@media (max-width:900px) and (min-width:521px){.lf-menu a{padding:6px 10px}.lf-menu .lf-row{gap:2px 2px}}@media (max-width:520px){.lf-menu{font-size:16px;padding:6px 0 6px 8px;gap:0;flex-wrap:nowrap;justify-content:flex-start}.lf-menu .lf-row{flex:1 1 auto;min-width:0;padding-right:6px;flex-wrap:nowrap;justify-content:flex-start;gap:2px;overflow-x:auto;-webkit-overflow-scrolling:touch;scrollbar-width:none}.lf-menu .lf-row::-webkit-scrollbar{display:none}.lf-menu .lf-row{-webkit-mask-image:linear-gradient(90deg,transparent 0,#000 16px,#000 calc(100% - 22px),transparent 100%);mask-image:linear-gradient(90deg,transparent 0,#000 16px,#000 calc(100% - 22px),transparent 100%)}.lf-menu a{padding:9px 13px;white-space:nowrap;flex:none}.lf-menu .lf-czb{flex:none;margin:0 8px 0 4px;padding:6px 9px}.lf-menu .lf-f{display:none}.lf-menu .lf-s{display:inline}}';
    document.head.append(st); ts.parentNode.insertBefore(nav, ts.nextSibling);
    var homeA = nav.querySelector('a[aria-current]') || nav.querySelectorAll('a')[2], row = nav.querySelector('.lf-row'), centerHome = function () { if (homeA && row.scrollWidth > row.clientWidth) row.scrollLeft = Math.max(0, homeA.offsetLeft - (row.clientWidth - homeA.offsetWidth) / 2); }; centerHome(); window.addEventListener('load', centerHome); setTimeout(centerHome, 400);
  }
  /* 23 Dec 2026: the "Exercises" menu link jumps to #browse; the page above it is still loading and growing, so the browser lands too high and then it shifts. Scroll again as the page settles, until the person scrolls themselves. */
  function settle() {
    var id = location.hash === '#browse' ? 'browse' : location.hash === '#teachers' ? 'teachers' : '';
    if (!id) return;
    var stop = false, go = function () { var e = document.getElementById(id); if (e && !stop) window.scrollTo({ top: Math.max(0, e.getBoundingClientRect().top + window.pageYOffset - 64), behavior: 'instant' }); };
    ['wheel', 'touchstart', 'touchmove', 'pointerdown', 'scroll', 'keydown', 'mousedown'].forEach(function (ev) { window.addEventListener(ev, function () { if (ev === 'scroll' && !armed) return; stop = true; }, { passive: true, once: true }); });
    var armed = false; setTimeout(function () { armed = true; }, 1200);
    [300, 900, 1800, 3200].forEach(function (ms) { setTimeout(go, ms); });
  }
  settle();
  function put() {
    logo();
    menu();
    cap();
    chip();
    if (document.querySelector('.lff')) return;
    var st = document.createElement('style'); st.textContent = css; document.head.append(st);
    var f = document.createElement('footer'); f.className = 'lff lf-keep'; f.setAttribute('translate', 'no'); f.innerHTML = html;
    var old = document.querySelector('body > footer:not(.lff)');
    if (old) old.replaceWith(f); else document.body.append(f);
    note();
  }
  /* one-time notice (9 Dec 2026): no cookies, no ads; anonymous visit counts (GoatCounter); own settings stay in this browser.
     Key lf-ok2 (was lf-ok) so earlier visitors see the updated wording once. */
  function note() {
    var seen; try { seen = localStorage.getItem('lf-ok2'); } catch (e) { return; }
    if (seen || document.querySelector('.lfok') || window.self !== window.top) return;
    var st = document.createElement('style');
    st.textContent = '.lfok{position:fixed;left:0;right:0;bottom:0;z-index:80;display:flex;gap:12px;align-items:center;justify-content:center;background:#0E1A33;color:#F2E6CA;border-top:1px solid #2C3F69;padding:7px 12px;font:13px/1.35 "DM Sans",Inter,system-ui,sans-serif;animation:lfokin .4s ease both;transition:opacity .5s}' +
      '.lfok.out{opacity:0}.lfok p{margin:0}.lfok a,.lfok a:visited{color:#F5C842!important;text-decoration:underline}.lfok button{flex:none;border:0;border-radius:8px;background:transparent;color:#F2E6CA;font:700 13px "DM Sans",Inter,sans-serif;padding:4px 10px;cursor:pointer;border:1px solid #2C3F69}' +
      '@media (max-width:560px){.lfok-x{display:none}.lfok{padding:4px 12px;font-size:12.5px}.lfok button{padding:6px 12px}}@keyframes lfokin{from{opacity:0}}@media print{.lfok{display:none}}';
    document.head.append(st);
    var b = document.createElement('div'); b.className = 'lfok'; b.setAttribute('role', 'dialog'); b.setAttribute('aria-label', 'About cookies'); b.setAttribute('translate', 'no');
    b.innerHTML = '<p>No ads, no tracking cookies.<span class="lfok-x"> Visits are counted anonymously.</span> <a href="' + R + 'privacy.html">Privacy</a></p><button type="button">OK</button>';
    /* one slim line; it also fades away by itself after 8 seconds and is then remembered as seen (22 Dec 2026) */
    function done() { try { localStorage.setItem('lf-ok2', '1'); } catch (e) {} b.classList.add('out'); setTimeout(function () { b.remove(); }, 500); }
    b.querySelector('button').onclick = done; setTimeout(done, 8000);
    document.body.append(b);
    /* lesson pages on phones have the round dark-mode button at the bottom left: keep the notice above it (test 10 Dec) */
    function lift() {
      var t = document.querySelector('.lf-theme'); b.style.bottom = '';
      if (t && getComputedStyle(t).display !== 'none') { var r = t.getBoundingClientRect(); if (r.height && r.top > innerHeight / 2) b.style.bottom = Math.round(innerHeight - r.top + 10) + 'px'; }
    }
    /* slim bar spans the width, so no lift is needed */
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', put); else put();
})();
