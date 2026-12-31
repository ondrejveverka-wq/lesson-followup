/* My account / My progress page (26 Dec 2026). Everything works without signing in (data from this browser);
   with a free Google sign-in the same data follows the student to every device (assets/progress.js). */
(function () {
  var root = document.getElementById('acc'); if (!root) return;
  var EX = window.EXERCISES || {};
  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  function ls(k, d) { try { var v = JSON.parse(localStorage.getItem(k) || 'null'); return v == null ? d : v; } catch (e) { return d; } }
  function cz(en, cs) { var s = el('small', 'acz', cs); s.lang = 'cs'; return s; } /* Czech help line: shown when Czech help is on */
  function dkey(t) { var d = new Date(t); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function card(cls, title) { var c = el('section', 'progcard acc-card' + (cls ? ' ' + cls : '')); if (title) c.append(el('h2', 'pg-h', title)); return c; }
  function when(ts) { var d = Math.floor((Date.now() / 1000 - ts) / 86400); return d <= 0 ? 'today' : d === 1 ? 'yesterday' : d + ' days ago'; }
  var P = window.lfProgress, W = window.lfWords;

  function head() {
    var l = window.lfSync && window.lfSync.learner && window.lfSync.learner();
    var h = document.getElementById('acch');
    if (l && l.name) { h.textContent = ''; h.append('Hello, ', el('em', '', l.name.split(' ')[0] + '.')); }
  }
  function teacher() { try { var t = JSON.parse(localStorage.getItem('lf-teacher') || 'null'); return t && t.token ? String((t.teacher && (t.teacher.name || t.teacher.email)) || 'teacher').trim().split(/\s+/)[0] : ''; } catch (e) { return ''; } }
  function signin() {
    var tn = teacher();
    if (tn) { var tc = card('acc-signin', 'Signed in as a teacher'); tc.append(el('p', 'pg-sub', 'Hello ' + tn + '. This page shows the progress saved in this browser. Your homework and results are on the teacher page.')); var ta = el('a', 'pg-go', 'Open the teacher page \u203A'); ta.href = '../teacher.html'; tc.append(ta); root.append(tc); return; }
    var c = card('acc-signin', 'Log in');
    c.append(el('p', 'pg-sub', 'Your streak, saved words and mistakes follow you to every device. Free and optional. The site works without it.'), cz('', 'Sérii, slovíčka i chyby najdeš na každém svém zařízení. Je to zdarma a nepovinné.'));
    var box = el('div', 'pg-acct'); c.append(box); var tl = el('a', 'acc-teach', 'Are you a teacher? Teacher login \u203A'); tl.href = '../teacher.html'; c.append(tl); root.append(c);
    var go = function () { window.lfSync && window.lfSync.mount(box); };
    if (window.lfSync) go(); else document.addEventListener('lfsync-ready', go, { once: true });
  }
  function streak() {
    var s = P.streak(), done = P.days(), c = card('', 'Your streak'), today = dkey(Date.now());
    c.append(el('p', 'pg-big', s ? s + (s === 1 ? ' day' : ' days') + ' in a row' : done.length ? 'Welcome back' : 'Not started yet'));
    c.append(el('p', 'pg-sub', !s && done.length ? 'You have practised on ' + done.length + (done.length === 1 ? ' day' : ' days') + ' so far. One exercise today starts a new row of coffees.' : !s ? 'Finish one exercise today to start.' : done.indexOf(today) > -1 ? 'Nice, today is done. Come back tomorrow.' : 'Do one exercise today to keep it going.'));
    var row = el('div', 'pg-cups'), names = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    for (var i = 6; i >= 0; i--) {
      var t = new Date().setHours(12, 0, 0, 0) - i * 864e5, on = done.indexOf(dkey(t)) > -1, cup = el('span', 'pg-cup' + (on ? ' on' : '') + (i === 0 ? ' today' : ''));
      cup.innerHTML = P.cup(on, i === 0, i); cup.append(el('small', '', i === 0 ? 'Today' : names[new Date(t).getDay()])); row.append(cup);
    }
    c.append(row); return c;
  }
  function unfinished() {
    var l = ls('lf-last', null); if (!l || !EX[l.s]) return null;
    var c = card('', 'Not finished'); c.append(el('p', 'pg-sub', 'You started this exercise but did not finish it:'), el('p', 'pg-big pg-title', EX[l.s].title));
    var a = el('a', 'pg-go', 'Finish it ›'); a.href = 'e/' + encodeURIComponent(l.s) + '.html'; c.append(a); return c;
  }
  function tiles() {
    var due = W ? W.due().length : 0, m = (window.lfMistakes ? window.lfMistakes.due() : []).filter(function (x) { return EX[x]; }).length, lv = '';
    try { lv = localStorage.getItem('lf-level') || ''; } catch (e) {}
    var g = el('div', 'acc-tiles');
    [['My words', due, due === 1 ? 'word ready to repeat' : 'words ready to repeat', 'review.html#words'], ['Review mistakes', m, m === 1 ? 'exercise to practise' : 'exercises to practise', 'review.html#mistakes'], ['Word Drill', 'Start', 'short rounds', 'drill.html'], ['Level test', lv || 'Start', lv ? 'take it again' : 'find your level', 'level.html']].forEach(function (x) {
      var a = el('a', 'progcard acc-tile'); a.href = x[3]; a.append(el('span', 'acc-tl', x[0]), el('span', 'acc-tn', String(x[1])), el('span', 'acc-ts', x[2])); g.append(a);
    });
    return g;
  }
  function chart() {
    var c = card('', 'Exercises you finished'), range = 'month', LV = ['A1', 'A2', 'B1', 'B2', 'C1'];
    var seg = el('div', 'acc-seg'), body = el('div', 'acc-chart');
    function counts() {
      var from = range === 'week' ? Date.now() - 7 * 864e5 : range === 'month' ? Date.now() - 30 * 864e5 : 0, n = { A1: 0, A2: 0, B1: 0, B2: 0, C1: 0, all: 0 };
      ls('lf-done', []).forEach(function (k) { var p = k.split('|'), ex = EX[p[0]], m = ex && String(ex.level || '').match(/^(A1|A2|B1|B2|C1)/); if (!ex) return; if (from && new Date(p[1] + 'T12:00:00').getTime() < from) return; n.all++; if (m) n[m[1]]++; });
      return n;
    }
    function paint() {
      body.textContent = ''; var n = counts(), all = n.all, mx = Math.max.apply(null, LV.map(function (l) { return n[l]; }).concat([1])), tot = LV.reduce(function (a, l) { return a + n[l]; }, 0), top = LV.reduce(function (a, l) { return n[l] > n[a] ? l : a; }, 'A1');
      if (all) body.append(el('p', 'pg-big', all + (all === 1 ? ' exercise' : ' exercises')));
      body.append(el('p', 'pg-sub', all ? 'Finished ' + (range === 'week' ? 'this week' : range === 'month' ? 'this month' : 'in total') + '. Homework and your own practice both count.' : 'Finish an exercise and it is counted here.'), cz('', all ? 'Počítají se domácí úkoly i to, co si procvičíš navíc.' : 'Dokonči cvičení a započítá se tady.'));
      if (window.lfSync && window.lfSync.teacherSees && window.lfSync.teacherSees()) body.append(el('p', 'pg-sub', 'Your teacher also sees which exercises you finish, not your answers.'), cz('', 'Učitel také vidí, která cvičení dokončíš, ne tvoje odpovědi.'));
      var bars = el('div', 'acc-bars'); bars.setAttribute('role', 'img'); bars.setAttribute('aria-label', LV.map(function (l) { return l + ': ' + n[l]; }).join(', '));
      LV.forEach(function (l) { var col = el('div', 'acc-col' + (tot && l === top ? ' top' : '')); col.append(el('span', 'acc-v', String(n[l]))); var b = el('div', 'acc-bar'); b.style.height = Math.max(3, Math.round(n[l] / mx * 100)) + 'px'; col.append(b, el('span', 'acc-l', l)); bars.append(col); });
      body.append(bars);
    }
    [['Week', 'week'], ['Month', 'month'], ['All', 'all']].forEach(function (x) {
      var b = el('button', 'acc-sb', x[0]); b.type = 'button'; b.setAttribute('aria-pressed', x[1] === range);
      b.onclick = function () { range = x[1]; [].forEach.call(seg.children, function (k) { k.setAttribute('aria-pressed', k === b); }); paint(); }; seg.append(b);
    });
    var top = el('div', 'acc-top'); top.append(c.firstChild, seg); c.append(top, body); paint(); return c;
  }
  /* the learning roads (practice/road.js): only for somebody who has started one */
  function roads() {
    var o = {}; ls('lf-done', []).forEach(function (x) { var m = String(x).match(/^road-(.+)-(start|read|p2|p3|done)\|(.+)$/); if (m) { o[m[1]] = o[m[1]] || {}; if (!o[m[1]][m[2]] || m[3] < o[m[1]][m[2]]) o[m[1]][m[2]] = m[3]; } });
    var ks = Object.keys(o).filter(function (k) { return o[k].start; }); if (!ks.length) return null;
    var c = card('', 'My topics'), box = el('div', 'acc-hw'); c.append(box);
    ks.forEach(function (k) {
      var s = o[k], name = k.replace(/-/g, ' '), from = s.p3 || s.p2, open = from ? new Date(from + 'T12:00:00').getTime() + (s.p3 ? 3 : 2) * 864e5 : 0, now = !open || dkey(open) <= dkey(Date.now()), d = new Date(open);
      var r = el('div', 'acc-hwr'), t = el('div', 'acc-hwt'), day = d.getDate() + '. ' + (d.getMonth() + 1) + '.';
      t.append(el('b', '', name.charAt(0).toUpperCase() + name.slice(1)));
      if (s.done) t.append(el('small', '', 'Topic completed'), cz('', 'Téma máš hotové'));
      else if (!open) t.append(el('small', '', 'You are on the road'), cz('', 'Jsi na cestě'));
      else if (now) t.append(el('small', '', 'Two short exercises are ready'), cz('', 'Čekají na tebe dvě krátká cvičení'));
      else t.append(el('small', '', 'Two short exercises open on ' + d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long' })), cz('', 'Dvě krátká cvičení se otevřou ' + day));
      r.append(t); if (s.done) r.append(el('span', 'acc-ok', 'Completed'));
      var a = el('a', 'acc-go' + (s.done || !now ? ' alt' : ''), s.done || !now ? 'Open' : 'Continue'); a.href = 'topic-' + k + '.html#road'; r.append(a); box.append(r);
    });
    return c;
  }
  function homework() {
    var c = card('', 'Homework from your teacher'); c.id = 'homework'; var box = el('div', 'acc-hw'); c.append(box);
    function paint() {
      if (!window.lfSync || !window.lfSync.homework) return;
      window.lfSync.homework(true).then(function (items) {
        box.textContent = '';
        if (!items.length) { box.append(el('p', 'pg-sub', 'Nothing yet. When your teacher gives you homework with a link, it appears here.'), cz('', 'Zatím nic. Až ti učitel zadá úkol odkazem, objeví se tady.')); return; }
        var left = items.filter(function (x) { return !x.done; }).length;
        box.append(el('p', 'pg-sub', (items.length - left) + ' done, ' + left + ' left'));
        items.forEach(function (it) {
          var r = el('div', 'acc-hwr'), t = el('div', 'acc-hwt'); t.append(el('b', '', it.title), el('small', '', 'given ' + when(it.given)));
          r.append(t);
          if (it.done) r.append(el('span', 'acc-ok', it.done.total ? 'Done ' + it.done.right + '/' + it.done.total : 'Done'));
          else if (it.part) r.append(el('span', 'acc-ok', it.part.have + ' of ' + it.part.need + ' done'));
          var a = el('a', 'acc-go' + (it.done ? ' alt' : ''), it.done ? 'Again' : 'Start'); a.href = window.lfSync.hwLink(it); r.append(a); box.append(r);
        });
      });
    }
    if (window.lfSync) paint(); else document.addEventListener('lfsync-ready', paint, { once: true });
    document.addEventListener('lf-hw-changed', paint); return c;
  }
  function settings() {
    var c = card('', 'Settings'), row = el('div', 'acc-set');
    var t = el('div', 'acc-st'); t.append(el('b', '', 'Czech help'), el('small', '', 'Czech under every English sentence')); row.append(t);
    var b = el('button', 'acc-sw'); b.type = 'button'; b.setAttribute('role', 'switch'); b.setAttribute('aria-label', 'Czech help');
    var on = function () { try { return localStorage.getItem('lf-cz') === '1'; } catch (e) { return false; } };
    var paint = function () { b.setAttribute('aria-checked', on()); }; paint();
    b.onclick = function () { try { localStorage.setItem('lf-cz', on() ? '0' : '1'); } catch (e) {} document.documentElement.classList.toggle('cz-on', on()); paint(); };
    row.append(b); c.append(row);
    var l = window.lfSync && window.lfSync.learner && window.lfSync.learner();
    if (l) { var s2 = el('div', 'acc-set'); var t2 = el('div', 'acc-st'); t2.append(el('b', '', 'Saved to your account'), el('small', '', 'Only days, saved words, your level and names of finished exercises are stored. No answers.')); s2.append(t2); c.append(s2); var m = el('div', 'pg-acct'); c.append(m); window.lfSync.mount(m); }
    return c;
  }
  function build() {
    root.textContent = ''; head();
    if (!(window.lfSync && window.lfSync.signedIn())) signin();
    root.append(streak()); var u = unfinished(); if (u) root.append(u);
    var rd = roads(); if (rd) root.append(rd);
    root.append(tiles(), chart(), homework(), settings());
    if (location.hash === '#homework') setTimeout(function () { var h = document.getElementById('homework'); h && h.scrollIntoView(); }, 300);
  }
  var start = function () { build(); };
  if (window.lfSync) start(); else document.addEventListener('lfsync-ready', start, { once: true });
  setTimeout(function () { if (!root.firstChild) build(); }, 1500);
  document.addEventListener('lf-progress', build);
  window.addEventListener('pageshow', function (e) { if (e.persisted) build(); }); /* Back button: the page comes from memory */
})();
