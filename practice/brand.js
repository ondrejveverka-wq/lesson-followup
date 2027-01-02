/* Lesson Follow Up look for Practice (9 Dec 2026): opening animation, "now playing" demo, Surprise me,
   coffee stamp card, and Czech help hidden until the student turns it on. */
(function () {
  var S = {
    get: function (k, d) { try { var v = localStorage.getItem(k); return v == null ? d : v; } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };
  /* progress.js: asks the browser to keep the data, counts days, optional account sync (26 Dec 2026) */
  try { var ps = document.createElement('script'); ps.src = new URL('../assets/progress.js?v=91be179b', (document.currentScript && document.currentScript.src) || location.href).href; ps.async = true; document.head.append(ps); } catch (e) {}
  var mk = function (tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };

  /* Practice is already dark: the site-wide dark-mode filter would invert it to a pale, unreadable page (9 Dec fix). */
  var H = document.documentElement;
  H.classList.remove('lf-dark');
  /* Light or dark as theme.js says (device setting or the saved choice lf-theme); the navy look is this section's dark mode. */
  var night = function () { return !!(window.lfDark && window.lfDark()); };
  H.classList.toggle('ecb-night', night());
  function modeButton() {
    if (document.querySelector('.ecb-mode')) return;
    var b = document.createElement('button'); b.type = 'button'; b.className = 'ecb-mode';
    var paint = function () { var n = H.classList.contains('ecb-night'); b.textContent = ''; b.classList.toggle('to-light', n); b.classList.toggle('to-dark', !n); b.title = n ? 'Light mode' : 'Dark mode'; b.setAttribute('aria-label', n ? 'Switch to light mode' : 'Switch to dark mode'); b.setAttribute('aria-pressed', n); };
    b.onclick = function () { var n = !H.classList.contains('ecb-night'); H.classList.toggle('ecb-night', n); if (window.lfChoose) window.lfChoose(n); paint(); };
    paint(); document.body.append(b); document.addEventListener('lf-theme', paint);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', modeButton); else modeButton();
  try { new MutationObserver(function () { if (H.classList.contains('lf-dark')) H.classList.remove('lf-dark'); }).observe(H, { attributes: true, attributeFilter: ['class'] }); } catch (e) {}

  /* ---------- Czech help: hidden by default, one switch for everything Czech ---------- */
  var CZ = /[ěščřžýůťďňĚŠČŘŽÝŮŤĎŇ]|\b(je|jsem|jsou|není|nebo|když|protože|tvrdě|skoro)\b/;
  function czOn() { return S.get('lf-cz', '0') === '1'; }
  function applyCz() { document.documentElement.classList.toggle('cz-on', czOn()); }
  applyCz();
  /* the line is Czech only when its own words are: a Czech translation inside it (.czline) does not count, and lines with people's names (a homework for Šárka) are never hidden */
  function enOf(n) {
    if (!n.querySelector('.czline,.lfz')) return n.textContent || '';
    var c = n.cloneNode(true); c.querySelectorAll('.czline,.lfz').forEach(function (x) { x.remove(); }); return c.textContent || '';
  }
  function markCz(root) {
    (root || document).querySelectorAll('.hint,.meta,.rule-en,.sub').forEach(function (n) { n.classList.toggle('czh', !n.matches('.hwnote,#hwnote,.hwsaved,.cz-skip') && CZ.test(enOf(n))); });
  }
  window.lfCzButton = function () {
    var b = mk('button', 'btn ghost czbtn'); b.type = 'button';
    var paint = function () { b.innerHTML = '<img class="czic" src="../assets/icons/czech.svg" alt="" width="20" height="20"> <span class="lbl">Czech help: </span>' + (czOn() ? 'on' : 'off'); b.setAttribute('aria-pressed', czOn()); };
    b.title = 'Show or hide the Czech hints and translations';
    b.onclick = function () { S.set('lf-cz', czOn() ? '0' : '1'); applyCz(); paint(); };
    paint(); return b;
  };
  document.addEventListener('DOMContentLoaded', function () {
    var app = document.getElementById('app');
    if (app) { markCz(app); new MutationObserver(function () { markCz(app); }).observe(app, { subtree: true, childList: true, characterData: true }); }
  });

  /* ---------- coffee stamp card: a stamp for every exercise finished with at least half right ---------- */
  /* ---------- hand-drawn coffee beans (own drawing, 3 slightly different wobbly outlines) ---------- */
  var TILT = [-18, 12, -6, 20, -14, 8, -22, 15];
  var BEAN = [
    'M20 2.8C29.5 2.5 36 10.5 35.6 20.4C35.2 30.5 28.6 37.4 20 37.2C11 37 4.6 30 4.8 20C5 10.4 11 3 20 2.8Z',
    'M20.6 2.5C30 3.4 36.2 11.4 35.4 21C34.6 30.8 28 37.6 19.4 37C10.6 36.4 4.4 29.2 5.2 19.6C6 10.2 11.6 1.7 20.6 2.5Z',
    'M19.4 2.6C28.6 2.4 35.8 9.8 35.8 19.6C35.8 29.8 28.8 37.5 20.2 37.5C11.2 37.5 4.4 30.4 4.6 20.4C4.8 10.6 10.4 2.8 19.4 2.6Z'
  ];
  var CREASE = ['M23 4C14 11.5 26.5 17 20 22C13.5 27 25.5 31.5 17.5 36', 'M22 3.5C14.5 10.5 26 16.5 20.5 22C15 27.5 25 31 18.5 36.5', 'M22.5 3.8C13.5 11 26 17.5 19.5 22.2C13 27 25.5 31.8 17 36.2'];
  var RIB = 'M23.0 4.0L20.9 5.2L19.6 6.7L18.7 8.3L18.3 10.0L18.4 11.6L18.6 13.1L19.0 14.6L19.5 15.8L19.8 17.0L20.0 17.9L20.0 18.6L19.9 19.1L19.5 19.7L18.8 20.4L17.3 21.8L16.4 23.4L16.1 25.0L16.2 26.5L16.7 27.8L17.2 29.0L17.8 29.9L18.4 30.8L18.8 31.6L19.1 32.2L19.2 32.8L19.1 33.6L18.5 34.6L17.5 36.0L17.5 36.0L19.3 35.5L20.5 34.6L21.3 33.4L21.6 32.1L21.5 30.7L21.2 29.5L20.8 28.4L20.4 27.4L20.1 26.5L19.9 25.8L19.9 25.3L20.1 24.9L20.4 24.3L21.2 23.6L22.7 22.2L23.6 20.5L23.9 18.8L23.7 17.2L23.3 15.8L22.7 14.5L22.1 13.3L21.6 12.2L21.1 11.1L20.9 10.0L20.8 8.8L21.1 7.5L21.8 6.0L23.0 4.0Z';
  function bean(i) {
    var v = i % 3, id = 'bc' + i;
    return '<svg viewBox="0 0 40 40" focusable="false"><defs><clipPath id="' + id + '"><path d="' + BEAN[v] + '"/></clipPath></defs>' +
      '<path class="b-fill" d="' + BEAN[v] + '"/>' +
      '<g clip-path="url(#' + id + ')"><path class="b-half" d="' + CREASE[0] + 'L44 44L44 0Z"/>' +
      '<path class="b-hl" d="M9 14C10 10 13 6.8 16.5 5.5"/><path class="b-hl2" d="M30.5 17C31.6 21 31.2 25.5 29.4 29"/></g>' +
      '<path class="b-seam" d="' + RIB + '"/><path class="b-out" d="' + BEAN[v] + '"/></svg>';
  }
  function stamps() { return parseInt(S.get('lf-stamps', '0'), 10) || 0; }
  function card(n, fresh) {
    var c = mk('div', 'stampcard');
    var on = n % 8 === 0 && n > 0 ? 8 : n % 8;
    var head = mk('div', 'sc-head');
    head.append(mk('b', '', 'Your coffee card'), mk('span', 'sc-n', on + ' / 8'));
    var row = mk('div', 'sc-row');
    row.setAttribute('role', 'img'); row.setAttribute('aria-label', on + ' of 8 coffee beans collected');
    for (var i = 0; i < 8; i++) { var d = mk('span', 'sc-dot' + (i < on ? ' on' : '') + (fresh && i === on - 1 ? ' fresh' : '')); d.setAttribute('aria-hidden', 'true'); d.style.setProperty('--tilt', TILT[i] + 'deg'); d.style.setProperty('--spin', '-' + (i * 0.83).toFixed(2) + 's'); d.innerHTML = bean(i); row.append(d); }
    c.append(head, row);
    var full = Math.floor(n / 8);
    c.append(mk('p', 'sc-note', on === 8 ? 'Card full! Your coffee break is complete. Have a real one.' : 'One stamp for every exercise you finish with half or more right. Your card is saved in this browser, so it is still here when you come back.' + (full ? ' Full cards so far: ' + full + '.' : '')));
    return c;
  }
  window.lfStamp = function (box, great, sc) {
    var ok = sc ? sc.total && sc.right / sc.total >= 0.5 : true;
    var n = stamps();
    if (ok) { n += 1; S.set('lf-stamps', String(n)); }
    box.append(card(n, ok));
    if (ok && n % 8 === 0) setTimeout(function () { window.lfCelebrate(n / 8); }, 700);
  };

  /* ---------- full card: big celebration + share it (9 Dec, Ondrej's idea) ---------- */
  var SITE = 'https://lessonfollowup.com/practice/';
  window.lfCelebrate = function (cards, visitor) {
    var old = document.querySelector('.cheers'); if (old) old.remove();
    var ov = mk('div', 'cheers'); ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', '8 coffees!');
    var rain = mk('div', 'ch-rain'); rain.setAttribute('aria-hidden', 'true');
    var bits = ['cup', 'cup', 'cup', 'bean', 'sparkle', 'star', 'cookie'];
    for (var i = 0; i < 46; i++) {
      var d = mk('span', 'ch-drop'); d.style.backgroundImage = 'url(/assets/icons/' + bits[i % bits.length] + '.svg)';
      d.style.left = (Math.random() * 100) + '%';
      d.style.animationDelay = (Math.random() * 2.2) + 's';
      d.style.animationDuration = (2.6 + Math.random() * 2.4) + 's';
      d.style.width = d.style.height = (20 + Math.random() * 26) + 'px';
      d.style.setProperty('--r', ((Math.random() * 720) - 360) + 'deg');
      rain.append(d);
    }
    var bx = mk('div', 'ch-box');
    var x = mk('button', 'ch-x', '×'); x.type = 'button'; x.setAttribute('aria-label', 'Close');
    var cup = mk('div', 'ch-cup'); cup.setAttribute('aria-hidden', 'true');
    cup.innerHTML = '<div class="ch-steam"><i></i><i></i><i></i></div><div class="ch-mug"><div class="ch-fill"></div></div><div class="ch-handle"></div>';
    var dots = mk('div', 'ch-dots'); dots.setAttribute('aria-hidden', 'true');
    for (var j = 0; j < 8; j++) { var o = mk('span', 'ch-dot'); o.style.animationDelay = (0.25 + j * 0.12) + 's'; dots.append(o); }
    var link = SITE + 'cheers.html' + (cards > 1 ? '?n=' + cards : '');
    bx.append(x, cup, dots);
    if (visitor) {
      bx.append(mk('h2', '', 'Someone just drank 8 coffees!'),
        mk('p', 'ch-sub', 'They finished a whole coffee card of English exercises on Lesson Follow Up. One coffee for every exercise done. Your turn?'));
      var go = mk('a', 'btn go ch-go', 'Start my own card'); go.href = 'index.html';
      bx.append(go);
    } else {
      bx.append(mk('h2', '', 'You finished 8 coffees!'),
        mk('p', 'ch-sub', (cards > 1 ? 'That is coffee card number ' + cards + '. ' : '') + 'Eight exercises done. Your coffee break is complete. Have a real one, then tell someone.'));
      var msg = 'Hey, I finished 8 coffees of English on Lesson Follow Up (8 of 8). Let\'s go! ' + link;
      var sh = mk('div', 'ch-share');
      if (navigator.share) { var ns = mk('button', 'btn go', 'Send it'); ns.type = 'button'; ns.onclick = function () { navigator.share({ title: '8 coffees!', text: 'Hey, I finished 8 coffees of English. Let\'s go!', url: link }).catch(function () {}); }; sh.append(ns); }
      var wa = mk('a', 'btn ' + (navigator.share ? 'ghost' : 'go'), 'WhatsApp'); wa.href = 'https://wa.me/?text=' + encodeURIComponent(msg); wa.target = '_blank'; wa.rel = 'noopener';
      var em = mk('button', 'btn ghost', 'E-mail'); em.type = 'button';
      var cp = mk('button', 'btn ghost', 'Copy link'); cp.type = 'button';
      cp.onclick = function () { var done = function () { cp.textContent = '✓ Copied'; }; if (navigator.clipboard) navigator.clipboard.writeText(link).then(done, function () { prompt('Copy this link:', link); }); else prompt('Copy this link:', link); };
      sh.append(wa, em, cp);
      var ed = mk('div', 'ch-mail'); ed.hidden = true;
      var to = mk('input'); to.type = 'email'; to.placeholder = 'Their e-mail (optional)'; to.setAttribute('aria-label', 'Their e-mail');
      var tx = mk('textarea'); tx.rows = 4; tx.value = 'Hey,\n\nI just finished 8 coffees of English on Lesson Follow Up (8 exercises, one coffee each). Let\'s go, try it too:\n' + link + '\n';
      var sd = mk('a', 'btn go', 'Open in my e-mail →');
      var upd = function () { sd.href = 'mailto:' + encodeURIComponent(to.value.trim()).replace(/%40/g, '@') + '?subject=' + encodeURIComponent('I finished 8 coffees!') + '&body=' + encodeURIComponent(tx.value); };
      to.oninput = upd; tx.oninput = upd; upd();
      ed.append(to, tx, sd);
      em.onclick = function () { ed.hidden = !ed.hidden; if (!ed.hidden) tx.focus(); };
      var next = mk('button', 'ch-next', 'Start a fresh card →'); next.type = 'button';
      next.onclick = function () { close(); };
      bx.append(sh, ed, next);
    }
    ov.append(rain, bx);
    function close() { ov.classList.add('out'); setTimeout(function () { ov.remove(); }, 300); document.removeEventListener('keydown', key); }
    function key(e) { if (e.key === 'Escape') close(); }
    x.onclick = close;
    ov.addEventListener('click', function (e) { if (e.target === ov) close(); });
    document.addEventListener('keydown', key);
    document.body.append(ov);
    try { if (navigator.vibrate && !(navigator.userActivation && !navigator.userActivation.hasBeenActive)) navigator.vibrate([60, 40, 60]); } catch (e) {} /* no vibrate before a tap (cheers.html console error, test 10 Dec) */
    setTimeout(function () { x.focus({ preventScroll: true }); }, 50);
  };

  /* ---------- progress: streak, continue where you left off, review my mistakes (19 Dec 2026) ---------- */
  function jget(k, d) { try { var v = JSON.parse(S.get(k, '') || 'null'); return v == null ? d : v; } catch (e) { return d; } }
  function dkey(t) { var d = new Date(t); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function noon() { return new Date().setHours(12, 0, 0, 0); } /* counted back from noon, so the short day of summer time is never skipped (29 Dec 2026) */
  function streakNow() {
    var s = jget('lf-streak', null), old = 0;
    if (s && s.last) { var gap = Math.round((new Date(dkey(Date.now())) - new Date(s.last)) / 864e5); old = gap <= 1 ? s.n : 0; } /* today or yesterday keeps it alive */
    /* also counted from the days themselves (they come from every device after sign-in, and lessons add days too) */
    var o = {}, t = noon(), n = 0; daysDone().forEach(function (x) { o[x] = 1; });
    if (!o[dkey(t)]) t -= 864e5; while (o[dkey(t)]) { n++; t -= 864e5; }
    return Math.max(old, n);
  }
  /* days I practised (last 21), for the coffee cups. Older browsers only have the streak: rebuild the days from it. */
  function daysDone() {
    var d = jget('lf-days', null);
    if (Array.isArray(d)) return d;
    var s = jget('lf-streak', null); d = [];
    if (s && s.last && s.n) { for (var i = 0; i < s.n && i < 21; i++) d.unshift(dkey(new Date(s.last + 'T12:00:00').getTime() - i * 864e5)); }
    return d;
  }
  /* My words: saved words, shown again after 1, 3, 7, 21, 45 days (this browser only). */
  var INT = [1, 3, 7, 21, 45];
  function wget() { var a = jget('lf-words', []); return Array.isArray(a) ? a : []; }
  function wsave(a) { S.set('lf-words', JSON.stringify(a.slice(0, 300))); if (window.lfSync) window.lfSync.changed(); }
  /* what was removed on purpose (0) or added again (1), so another device does not bring it back at the next sync (assets/progress.js, server learners.js) */
  function nowS() { return Math.floor(Date.now() / 1000); }
  function gone(k, on) { var g = jget('lf-gone', {}) || {}; if (on && !g[k]) return; g[k] = [nowS(), on]; var ks = Object.keys(g); if (ks.length > 400) { ks.sort(function (a, b) { return g[a][0] - g[b][0]; }); ks.slice(0, ks.length - 400).forEach(function (x) { delete g[x]; }); } S.set('lf-gone', JSON.stringify(g)); }
  function wkey(w) { return String(w || '').trim().toLowerCase(); }
  function startOfToday() { return new Date(dkey(Date.now()) + 'T00:00:00').getTime(); }
  function nextStep(x, g) { return g === 'again' ? 0 : Math.min((x.n || 0) + (g === 'easy' ? 2 : 1), INT.length - 1); }
  window.lfWords = {
    all: wget,
    has: function (w) { return wget().some(function (x) { return wkey(x.w) === wkey(w); }); },
    add: function (w, d, cz, from, s) { /* s: the sentence it was found in (this device only, the server keeps the rest) */
      w = String(w || '').trim(); if (!w) return false;
      var a = wget(), i = a.findIndex(function (x) { return wkey(x.w) === wkey(w); });
      if (i > -1) { if (!a[i].d && d) { a[i].d = d; wsave(a); } return false; }
      a.unshift({ w: w, d: d || '', cz: cz || '', f: from || '', s: s || '', n: 0, t: Date.now(), u: nowS() }); gone('w:' + wkey(w), 1); wsave(a); return true;
    },
    remove: function (w) { gone('w:' + wkey(w), 0); wsave(wget().filter(function (x) { return wkey(x.w) !== wkey(w); })); },
    due: function () { var now = Date.now(); return wget().filter(function (x) { return x.t <= now; }); },
    days: function (x, g) { return INT[nextStep(x, g)]; },
    grade: function (w, g) {
      var a = wget(), x = a.find(function (y) { return wkey(y.w) === wkey(w); }); if (!x) return;
      x.n = nextStep(x, g); x.t = startOfToday() + INT[x.n] * 864e5; x.u = nowS(); wsave(a);
    }
  };
  /* Mistakes come back a few days later (31 Dec 2026; before this one perfect replay straight away removed them).
     A mistake is due again in 2 days, a clean replay then puts it 5 days further, and a second clean replay removes it. Playing it early changes nothing.
     lf-mistakes = the list (synced), lf-again = { slug: [clean replays, due] } (this browser; a slug without it is due now). */
  var AGAIN = [2, 5];
  function mlist() { var m = jget('lf-mistakes', []); return Array.isArray(m) ? m : []; }
  window.lfMistakes = {
    all: mlist,
    when: function (slug) { var a = (jget('lf-again', {}) || {})[slug]; return a ? a[1] : 0; },
    due: function () { var now = Date.now(); return mlist().filter(function (x) { return window.lfMistakes.when(x) <= now; }); },
    note: function (slug, sc) {
      var m = mlist(), ag = jget('lf-again', {}) || {}, was = m.indexOf(slug) > -1, a = ag[slug] || [0, 0];
      var out = function () { return m.filter(function (x) { return x !== slug; }); };
      if (sc && sc.total && sc.wrong > 0) { m = out(); m.unshift(slug); ag[slug] = [0, startOfToday() + AGAIN[0] * 864e5]; gone('m:' + slug, 1); }
      else if (was && a[1] <= Date.now()) {
        if (a[0] >= 1) { m = out(); delete ag[slug]; gone('m:' + slug, 0); }
        else ag[slug] = [1, startOfToday() + AGAIN[1] * 864e5];
      }
      m = m.slice(0, 30);
      Object.keys(ag).forEach(function (k) { if (m.indexOf(k) < 0) delete ag[k]; });
      S.set('lf-mistakes', JSON.stringify(m)); S.set('lf-again', JSON.stringify(ag));
    }
  };
  window.lfProgress = {
    streak: function () { return streakNow(); }, days: function () { return daysDone(); }, cup: function (on, today, i) { return CUP(on, today, i); },
    opened: function (slug) { if (window.EX_HID) return; /* a check of a road (tools/ways) is not "not finished" and never comes back as a mistake */ S.set('lf-last', JSON.stringify({ s: slug, t: Date.now() })); },
    done: function (slug, sc) {
      var l = jget('lf-last', null); if (l && l.s === slug) S.set('lf-last', '');
      var today = dkey(Date.now()), s = jget('lf-streak', null) || { n: 0, last: '' };
      var ds = daysDone(); /* read BEFORE the streak is updated: it rebuilds missing days from the streak, and would then already contain today and never save it (26 Dec 2026 fix) */
      if (s.last !== today) { var sn = streakNow(); s.n = sn ? sn + 1 : 1; s.last = today; S.set('lf-streak', JSON.stringify(s)); }
      if (ds.indexOf(today) < 0) { ds.push(today); S.set('lf-days', JSON.stringify(ds.slice(-400))); }
      if (!window.EX_HID) window.lfMistakes.note(slug, sc);
      /* the newest result of every exercise, for the big roads (practice/way.js): slug -> [right, all, day]. Only in this browser. */
      if (sc && sc.total) { var rs = jget('lf-res', {}) || {}; delete rs[slug]; rs[slug] = [sc.right, sc.total, today]; var rk = Object.keys(rs); rk.slice(0, Math.max(0, rk.length - 1500)).forEach(function (k) { delete rs[k]; }); S.set('lf-res', JSON.stringify(rs)); }
      if (window.lfSync) { if (window.lfSync.doneLog) window.lfSync.doneLog(slug); window.lfSync.changed(); try { navigator.storage && navigator.storage.persist && navigator.storage.persist(); } catch (e) {} }
    }
  };
  /* hand-drawn coffee cup for the streak (own drawing): yellow two-tone cup on a saucer, rising steam, coffee that sloshes a little */
  var CUPBODY = 'M6.6 14.2C6.5 13.2 7.4 12.6 8.4 12.6L29.6 12.6C30.6 12.6 31.5 13.2 31.4 14.2C31.6 21 30.8 26.6 27.6 29.8C25.4 32 21.6 32.6 19 32.6C15.6 32.6 11.8 31.6 10 28.2C7.8 24.2 6.8 19.4 6.6 14.2Z';
  var CUP = function (on, today, k) {
    var d = ' style="--d:-' + ((k || 0) * 0.7).toFixed(1) + 's"', id = 'cpc' + (k || 0);
    var handle = '<path class="cp-hd" d="M31 15.4C36.4 14.2 37.6 22.2 30.4 24.6"/>';
    var saucer = '<path class="cp-sc" d="M4.4 34.6C10 37.6 28 37.6 33.6 34.6"/>';
    if (!on) return '<svg viewBox="0 0 42 42" aria-hidden="true" class="cp-off"><path class="cp-line" d="' + CUPBODY + '"/>' + handle.replace('cp-hd', 'cp-line') + saucer.replace('cp-sc', 'cp-line') + '</svg>';
    return '<svg viewBox="0 0 42 42" aria-hidden="true"' + d + '><defs><clipPath id="' + id + '"><path d="' + CUPBODY + '"/></clipPath></defs>' +
      '<path class="cp-steam s1" d="M13 9.4C10.6 7.4 15 5.6 12.6 2.6"/><path class="cp-steam s2" d="M19.4 9.4C17 7.4 21.4 5.6 19 2.6"/><path class="cp-steam s3" d="M25.8 9.4C23.4 7.4 27.8 5.6 25.4 2.6"/>' +
      handle + saucer +
      '<path class="cp-fill" d="' + CUPBODY + '"/>' +
      '<g clip-path="url(#' + id + ')"><path class="cp-shade" d="M4 24C12 28 26 28 34 23L34 36L4 36Z"/><path class="cp-hl" d="M9.6 17C9.8 20.4 10.4 23.2 11.6 25.4"/></g>' +
      '<ellipse class="cp-coffee" cx="19" cy="13.2" rx="11.4" ry="2.9"/><ellipse class="cp-crema" cx="19" cy="13.4" rx="6.6" ry="1.4"/>' +
      '<path class="cp-out" d="' + CUPBODY + '"/></svg>';
  };
  function progressBox() {
    var ex = window.EXERCISES || {}, s = streakNow();
    var l = jget('lf-last', null); if (l && !ex[l.s]) l = null;
    var done = daysDone(), todayDone = done.indexOf(dkey(Date.now())) > -1;
    var wrap = mk('div', 'progrow');
    /* card 1: streak */
    var c = mk('div', 'progcard');
    c.append(mk('h3', 'pg-h', 'Your streak'));
    c.append(mk('p', 'pg-big', s ? s + (s === 1 ? ' day' : ' days') + ' in a row' + '' : done.length ? 'Welcome back' : 'Not started yet'));
    c.append(mk('p', 'pg-sub', !s && done.length ? 'You have practised on ' + done.length + (done.length === 1 ? ' day' : ' days') + ' so far. One exercise today starts a new row of coffees.' : !s ? 'Finish one exercise today to start. You get a coffee for every day you practise.' : todayDone ? 'Nice, today is done. Come back tomorrow.' : 'Do one exercise today to keep it going.'));
    var row = mk('div', 'pg-cups'), names = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    for (var i = 6; i >= 0; i--) {
      var t = noon() - i * 864e5, k = dkey(t), on = done.indexOf(k) > -1;
      var cup = mk('span', 'pg-cup' + (on ? ' on' : '') + (i === 0 ? ' today' : '')); cup.innerHTML = CUP(on, i === 0, i);
      cup.append(mk('small', '', i === 0 ? 'Today' : names[new Date(t).getDay()]));
      cup.setAttribute('aria-label', names[new Date(t).getDay()] + (on ? ': practised' : ': not yet'));
      row.append(cup);
    }
    c.append(row);
    var tchr = false; try { var tj = JSON.parse(localStorage.getItem('lf-teacher') || 'null'); tchr = !!(tj && tj.token); } catch (e) {}
    var mp = mk('a', 'pg-go', tchr ? 'My students \u203A' : 'My progress and homework \u203A'); mp.href = tchr ? '../teacher.html' : 'account.html'; c.append(mp); /* a signed-in teacher gets the teacher's page, not the student account (26 Dec 2026) */
    wrap.append(c);
    /* the big roads somebody is on (practice/roads.html, 1 Jan 2027) */
    var rn = { b1: 'B1', maturita: 'maturita', 'a2-key': 'A2 Key', 'b1-preliminary': 'B1 Preliminary', 'b2-first': 'B2 First', 'c1-advanced': 'C1 Advanced' }, roff = jget('lf-road-off', null) || {}, rdone = (jget('lf-done', null) || []).map(function (x) { return String(x).split('|')[0]; });
    if (!tchr) Object.keys(rn).forEach(function (k) {
      if (roff[k] || rdone.indexOf('road-' + k + '-go') < 0) return;
      var n = rdone.filter(function (x, i) { return x.indexOf('road-' + k + '-n') === 0 && rdone.indexOf(x) === i; }).length;
      var d = mk('div', 'progcard pg-rd'); d.append(mk('h3', 'pg-h', 'Your ' + rn[k] + ' road'), mk('p', 'pg-sub', n ? n + (n === 1 ? ' practice' : ' practices') + ' done. The next one takes about ten minutes.' : 'Your first practice takes about ten minutes.'));
      var g = mk('a', 'pg-go', 'Continue \u203A'); g.href = 'road-' + k + '.html'; d.append(g); wrap.append(d);
    });
    /* card 2: the exercise I opened and did not finish */
    if (l) {
      var u = mk('div', 'progcard pg-nf'); u.append(mk('h3', 'pg-h', 'Not finished'));
      u.append(mk('p', 'pg-sub', 'You started this exercise but did not finish it:'));
      u.append(mk('p', 'pg-big pg-title', ex[l.s].title));
      var a = mk('a', 'pg-go', 'Finish it ›'); a.href = 'e/' + encodeURIComponent(l.s) + '.html'; u.append(a); wrap.append(u);
    }
    return wrap;
  }
  /* the three helper pills in the pill row under the hero buttons */
  function helperPills() { /* the three buttons are written in index.html, so nothing below them moves; only the counts are added here */
    var ex = window.EXERCISES || {}, row = document.querySelector('.bhero .hprow'); if (!row) return;
    var m = window.lfMistakes.due().filter(function (x) { return ex[x]; }), due = window.lfWords.due().length, lv = S.get('lf-level', '');
    function count(href, n) { var a = row.querySelector('a[href="' + href + '"]'); if (a && n) a.append(mk('span', 'hp-n', String(n))); }
    var lb = document.querySelector('#lvlban .np-t'); if (lb && lv) lb.innerHTML = 'Your level: ' + lv + ' <i>test again</i>';
    count('review.html#words', due);
    count('review.html#mistakes', m.length);
  }

  /* gentle fade-up for blocks below the fold (22 Dec 2026). Off for "reduce motion"; if this script fails nothing is hidden. */
  function softReveal() {
    if (!('IntersectionObserver' in window) || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
    var vh = window.innerHeight, els = document.querySelectorAll('.stampcard,.progcard,#sec-ex>.exh,.pend-me,.pend .support,.dsec-h');
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('rv-in'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -8% 0px' });
    Array.prototype.forEach.call(els, function (el, i) {
      if (el.getBoundingClientRect().top < vh) return;
      el.classList.add('rv'); el.style.transitionDelay = (i % 2) * 90 + 'ms'; io.observe(el);
    });
  }


  /* "Homework from your teacher" banner (26 Dec 2026): shows only when the student has homework to do. Works without an account:
     the browser remembers the student's personal link (lf-my) or the class they picked their name in (lf-who-*). */
  function whenSync(f) { if (window.lfSync && window.lfSync.homework) f(); else document.addEventListener('lfsync-ready', f, { once: true }); }
  function hwBanner() {
    var first = document.querySelector('.wrap > .newpills'); if (!first) return;
    var slot = mk('div', 'newpills one hwslot'); first.parentNode.insertBefore(slot, first);
    function paint() {
      window.lfSync.homework().then(function (items) {
        var left = items.filter(function (x) { return !x.done; }).length; slot.textContent = '';
        if (!items.length) return;
        var a = mk('a', 'np np-purple'); a.href = 'account.html#homework';
        a.setAttribute('aria-label', 'Homework from your teacher: ' + (left ? left + ' to do' : 'all done'));
        a.innerHTML = '<svg class="np-pad" viewBox="0 0 64 64" fill="none" aria-hidden="true"><rect x="12" y="8" width="40" height="50" rx="6" fill="#F2E6CA"/><rect x="24" y="4" width="16" height="10" rx="4" fill="#C9A45C"/><path d="M20 28l5 5 9-10M20 44h24" stroke="#5B2A86" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
        a.append(mk('span', 'np-new', 'For you'));
        var t = mk('span', 'np-t', 'Your homework '); t.append(mk('i', '', left ? left + (left === 1 ? ' task left' : ' tasks left') : 'all done, well done'));
        a.append(t, mk('span', 'np-go', '\u203A')); a.lastChild.setAttribute('aria-hidden', 'true'); slot.append(a);
      }).catch(function () {});
    }
    paint(); document.addEventListener('lf-hw-changed', paint);
  }

  /* ---------- index page: intro, demo, surprise, card ---------- */
  window.lfIndex = function () {
    var cardSlot = document.getElementById('stampslot');
    helperPills(); whenSync(hwBanner);
    if (cardSlot) cardSlot.append(card(stamps(), false), progressBox()); /* below the introduction: coffee card, streak, then Not finished (Ondrej's choice, 28 Dec 2026) */
    /* back from an exercise, or the page was left open overnight: the browser shows the old page from memory, so draw the streak again */
    var sig = function () { return [dkey(Date.now()), S.get('lf-days', ''), S.get('lf-streak', ''), S.get('lf-last', ''), S.get('lf-done', '').length].join('|'); }, drawn = sig();
    var again = function () { var o = document.querySelector('.progrow'), s = sig(); if (!o || s === drawn) return; drawn = s; o.replaceWith(progressBox()); };
    window.addEventListener('pageshow', again); document.addEventListener('lf-progress', again); document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') again(); });
    softReveal();
    var ids = Object.keys(window.EXERCISES || {}).filter(function (k) { return !/^ai-/.test(k); });
    var sur = document.getElementById('surprise');
    if (sur) sur.onclick = function (e) { e.preventDefault(); location.href = 'e/' + encodeURIComponent(ids[(Math.random() * ids.length) | 0]) + '.html'; };
    /* demo: real multiple-choice questions from the site, answered by themselves */
    var pool = [];
    ids.forEach(function (k) { var x = window.EXERCISES[k]; if (x.type !== 'quiz' || !x.items) return;
      x.items.forEach(function (it) { if (typeof it.q === 'string' && it.q.length < 70 && !/img:/.test(it.q) && it.options && it.options.length <= 4 && it.options.every(function (o) { return typeof o === 'string' && o.length < 24 && !/img:/.test(o); })) pool.push({ it: it, ex: x, slug: k }); }); });
    var demo = document.getElementById('bhdemo');
    if (!demo || !pool.length) return;
    pool = pool.sort(function () { return Math.random() - 0.5; }).slice(0, 30);
    var lab = demo.querySelector('.bd-lab'), lvl = demo.querySelector('.bd-lvl'), q = demo.querySelector('.bd-q'), opts = demo.querySelector('.bd-opts'), note = demo.querySelector('.bd-note'), bar = demo.querySelector('.bd-bar i'), go = document.querySelector('.bd-go');
    var i = 0, ph = 0, cur;
    var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    function show() {
      cur = pool[i % pool.length];
      lab.textContent = (cur.ex.title || 'Multiple choice');
      lvl.textContent = cur.ex.level || '';
      q.textContent = cur.it.q;
      opts.innerHTML = '';
      cur.it.options.forEach(function (o) { opts.append(mk('span', 'bd-opt', o)); });
      note.textContent = ''; note.classList.remove('czh');
      go.href = 'e/' + encodeURIComponent(cur.slug) + '.html';
    }
    /* each question is a little script: sometimes a wrong tap first (red), then the right one (green) */
    var seq = [], k = 0;
    function plan() {
      var a = cur.it.answer, n = cur.it.options.length, w = -1;
      if (i % 2 === 1 && n > 1) { w = (a + 1 + Math.floor(Math.random() * (n - 1))) % n; }
      seq = w > -1 ? [['move', w], ['tap', w, 'bad'], ['wait'], ['move', a], ['tap', a, 'ok'], ['note'], ['wait'], ['next']]
                   : [['move', a], ['tap', a, 'ok'], ['note'], ['wait'], ['next']];
      k = 0;
    }
    var body0 = demo.querySelector('.bd-body');
    function step() {
      var os = opts.children, cur_ = demo.querySelector('.bd-cur'), s2 = seq[k] || ['next'];
      if (s2[0] === 'move' && os[s2[1]]) { if (cur_ && !cur_.classList.contains('on')) { cur_.style.transition = 'none'; cur_.style.transform = 'translate(' + (os[s2[1]].offsetLeft + os[s2[1]].offsetWidth * 0.95) + 'px,' + (os[s2[1]].offsetTop + os[s2[1]].offsetHeight * 1.5) + 'px)'; void cur_.offsetWidth; cur_.style.transition = ''; cur_.classList.add('on'); } [].forEach.call(os, function (o) { o.classList.remove('hl'); }); os[s2[1]].classList.add('hl'); if (cur_) cur_.style.transform = 'translate(' + (os[s2[1]].offsetLeft + os[s2[1]].offsetWidth * 0.7) + 'px,' + (os[s2[1]].offsetTop + os[s2[1]].offsetHeight * 0.55) + 'px)'; }
      if (s2[0] === 'tap' && os[s2[1]]) { os[s2[1]].classList.remove('hl'); os[s2[1]].classList.add(s2[2]); if (cur_) { cur_.classList.remove('tap'); void cur_.offsetWidth; cur_.classList.add('tap'); } }
      if (s2[0] === 'note' && cur.it.explain) { note.textContent = cur.it.explain; note.classList.toggle('czh', CZ.test(cur.it.explain)); }
      k++;
      bar.style.width = Math.min(100, (k / seq.length) * 100) + '%';
      if (s2[0] === 'next') {
        bar.style.width = '0%';
        if (reduce) { i++; show(); plan(); return; }
        /* slide the finished question out, the next one in; options arrive one after another */
        body0.classList.remove('bd-in'); body0.classList.add('bd-out'); var c0 = demo.querySelector('.bd-cur'); if (c0) c0.classList.remove('on');
        setTimeout(function () { i++; show(); plan(); body0.classList.remove('bd-out'); void body0.offsetWidth; body0.classList.add('bd-in'); }, 240);
      }
    }
    /* keep the panel the height of its tallest question so the page beside it never jumps */
    var body = demo.querySelector('.bd-body');
    function fit() {
      if (!body) return;
      var keep = i, h = 0; body.style.minHeight = '';
      for (var n = 0; n < pool.length; n++) {
        i = n; show(); note.textContent = pool[n].it.explain || '';
        h = Math.max(h, body.offsetHeight);
      }
      i = keep; show(); body.style.minHeight = h + 'px';
    }
    fit();
    var fitT; window.addEventListener('resize', function () { clearTimeout(fitT); fitT = setTimeout(fit, 150); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
    show(); plan();
    if (!reduce) setInterval(step, 1300); else { seq = [['move', cur.it.answer], ['tap', cur.it.answer, 'ok'], ['note']]; step(); step(); step(); }
  };

  /* faster repeat visits: sw.js keeps versioned scripts/styles (?v=) and shows them at once while it checks for newer ones */
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
    window.addEventListener('load', function () { navigator.serviceWorker.register('/sw.js').catch(function () {}); });
  }

  /* opening animation: once per visit to the site */
  window.lfIntro = function () {
    var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    var seen = false; try { seen = sessionStorage.getItem('lf-intro') === '1'; sessionStorage.setItem('lf-intro', '1'); } catch (e) {}
    if (seen || reduce || /[?&]nointro/.test(location.search)) return;
    var o = mk('div', 'bintro'); o.setAttribute('aria-hidden', 'true');
    o.innerHTML = '<svg width="150" height="150" viewBox="0 0 120 120" fill="none"><defs><clipPath id="bcup"><path d="M22 44h62l-6 50a10 10 0 0 1-10 9H38a10 10 0 0 1-10-9z"/></clipPath></defs>' +
      '<g clip-path="url(#bcup)"><rect class="bi-fill" x="20" y="54" width="70" height="52" fill="#6B4A31"/><rect class="bi-fill" x="20" y="54" width="70" height="5" fill="#C9A45C"/></g>' +
      '<path class="bi-line" d="M22 44h62l-6 50a10 10 0 0 1-10 9H38a10 10 0 0 1-10-9zM84 54h6a10 10 0 0 1 0 20h-9M16 108h76" stroke="#F5C842" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path class="bi-st" d="M44 34c-4-6 4-10 0-16" stroke="#F2E6CA" stroke-width="2.5" stroke-linecap="round"/><path class="bi-st" style="animation-delay:1.9s" d="M56 32c-4-6 4-10 0-16" stroke="#F2E6CA" stroke-width="2.5" stroke-linecap="round"/><path class="bi-st" style="animation-delay:2.1s" d="M68 34c-4-6 4-10 0-16" stroke="#F2E6CA" stroke-width="2.5" stroke-linecap="round"/></svg>' +
      '<div class="bi-word">Lesson <em>Follow</em> Up</div><div class="bi-tag">brewing your English…</div>';
    document.body.append(o);
    o.addEventListener('click', function () { o.remove(); });
    setTimeout(function () { o.remove(); }, 3800);
  };
})();

/* 25 Dec 2026: the phone's status bar follows dark mode (theme-color), so no light strip above the navy page. */
(function () {
  var H = document.documentElement, M = document.querySelector('meta[name="theme-color"]');
  if (!M) { M = document.createElement('meta'); M.name = 'theme-color'; document.head.appendChild(M); }
  if (!M.getAttribute('data-day')) M.setAttribute('data-day', M.content || '');
  var sync = function () { M.content = H.classList.contains('ecb-night') ? '#0E1A33' : M.getAttribute('data-day'); };
  sync(); try { new MutationObserver(sync).observe(H, { attributes: true, attributeFilter: ['class'] }); } catch (e) {}
})();
