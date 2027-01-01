/* Progress that survives (26 Dec 2026).
   Without an account: days practised, saved words and mistakes live in this browser. This file asks the browser to keep them
   (navigator.storage.persist) and counts lessons, the level test and games too, so the streak does not drop on a day you did practise.
   With a free Google sign-in (student account): the same data is also kept on the server and merged on every device.
   A signed-in teacher's own practice is kept the same way (29 Dec 2026), without the student parts (class name, homework page).
   Test: node tools/streak-test.mjs
   Only days, saved words, mistake names and results as numbers (right, all, day) are stored, no answers. Window API: lfSync.tick(), lfSync.changed(), lfSync.mount(el). */
(function () {
  'use strict';
  if (window.lfSync) return;
  var API = 'https://lessonfollowup-teachers.onrejveverka.workers.dev';
  var CID = '701113500359-lded3a92gejerjufnkca3mlcr4b5af7h.apps.googleusercontent.com';
  var KEY = 'lf-learner';
  var ACCOUNTS = true; /* switch to true once the server has migration 013 (teacher-worker/migrations/013-learners.sql) and is deployed */
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function jget(k, d) { try { var v = JSON.parse(get(k) || 'null'); return v == null ? d : v; } catch (e) { return d; } }
  function dkey(t) { var d = new Date(t); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function noon() { return new Date().setHours(12, 0, 0, 0); } /* days are counted back from noon: from just after midnight a 23-hour day (summer time) would be skipped */
  function uniq(a) { var o = {}; a.forEach(function (x) { o[x] = 1; }); return Object.keys(o).sort(); }
  function keep(a) { var o = {}, r = []; a.forEach(function (x) { if (!o[x]) { o[x] = 1; r.push(x); } }); return r; }
  /* the newest 600, and next to them the newest 600 marks of the roads (the same in teacher-worker/src/learners.js) */
  function trimDone(d) { var road = function (x) { return /^road-/.test(x); }; return d.filter(road).slice(-600).concat(d.filter(function (x) { return !road(x); }).slice(-600)); }
  function days() { var d = jget('lf-days', []); return Array.isArray(d) ? d : []; }
  function run(ds) { /* consecutive days ending today or yesterday */
    var o = {}; ds.forEach(function (x) { o[x] = 1; });
    var t = noon(), n = 0; if (!o[dkey(t)]) t -= 864e5;
    while (o[dkey(t)]) { n++; t -= 864e5; }
    return n;
  }
  function persist() { try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch (e) {} }

  /* a day of practice (lessons, level test, games call this; Practice exercises have their own copy in brand.js) */
  function tick() {
    var today = dkey(Date.now()), ds = days();
    if (ds.indexOf(today) < 0) {
      ds.push(today); set('lf-days', JSON.stringify(uniq(ds).slice(-400)));
      var s = jget('lf-streak', { n: 0, last: '' }), gap = s.last ? Math.round((new Date(today) - new Date(s.last)) / 864e5) : 99;
      s.n = Math.max(run(ds), gap === 0 ? s.n : gap === 1 ? s.n + 1 : 1); s.last = today; set('lf-streak', JSON.stringify(s)); /* never lowers an older streak that is longer than the days kept */
    }
    persist(); changed();
  }

  /* ---------- account ---------- */
  function acct() { return jget(KEY, null); }
  /* whose account the progress is saved to: the student's, or else the signed-in teacher's (same Google id, same place on the server) */
  function who() {
    var a = acct(); if (a && a.token) return a;
    var t = jget('lf-teacher', null); if (!t || !t.token || !t.teacher || !t.teacher.email) return null;
    var id = idOf(t.teacher.email), was = get('lf-owner');
    return was && was !== id ? null : { token: t.token, teacher: id }; /* somebody else's progress in this browser stays out of the teacher's account */
  }
  function api(path, o) {
    o = o || {}; var a = who(), h = {};
    if (a && a.token) h.Authorization = 'Bearer ' + a.token;
    if (o.body) h['Content-Type'] = 'application/json';
    return fetch(API + path, { method: o.method || 'GET', headers: h, body: o.body ? JSON.stringify(o.body) : undefined, keepalive: !!o.keepalive }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (j) {
        if (r.status === 401 && a && !a.teacher) { try { localStorage.removeItem(KEY); } catch (e) {} paintAll(); }
        if (!r.ok) throw new Error(j.error || 'Something went wrong.');
        return j;
      });
    });
  }
  function whoAll() { var o = {}; try { for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (k.indexOf('lf-who-') === 0) { var v = JSON.parse(localStorage.getItem(k) || 'null'); if (v && v.sid) o[k.slice(7)] = { sid: v.sid, name: v.name || '' }; } } } catch (e) {} return o; }
  /* Word Drill progress travels compactly: word -> [beans, due day] */
  function drillOut() { var o = {}, d = jget('lf-drill', {}); Object.keys(d).slice(0, 1200).forEach(function (k) { if (d[k] && d[k].n) o[k] = [d[k].n, Math.floor((d[k].t || 0) / 864e5)].concat(d[k].u ? [d[k].u] : []); }); return o; }
  function drillIn(o) { var d = {}; Object.keys(o || {}).forEach(function (k) { var v = o[k]; if (Array.isArray(v)) { d[k] = { n: v[0], t: v[1] * 864e5 }; if (v[2]) d[k].u = v[2]; } }); return d; }
  /* the days, with those that only the streak number remembers (browsers used before 26 Dec 2026 did not keep every day) */
  function allDays() {
    var ds = days(), s = jget('lf-streak', null); if (!s || !/^\d{4}-\d\d-\d\d$/.test(s.last || '')) return ds;
    var t = new Date(s.last + 'T12:00:00').getTime(), add = []; for (var i = 0; i < Math.min(s.n || 0, 400); i++) add.push(dkey(t - i * 864e5));
    return uniq(ds.concat(add)).slice(-400);
  }
  function local() { var o = mine(), w = who(); if (w && w.teacher) { o.who = {}; o.my = ''; o.name = ''; } return o; } /* a teacher is not a student of a class */
  function mine() { return { drill: drillOut(), days: allDays(), words: jget('lf-words', []), mistakes: jget('lf-mistakes', []), who: whoAll(), name: get('lf-name') || '', done: jget('lf-done', []), gone: jget('lf-gone', {}) || {}, my: get('lf-my') || '', level: levelOut(), res: resOut(), exams: jget('lf-exams', {}) || {} }; }
  /* results travel as exercise -> [right, all, day since 1970], the newest 600; in this browser the day is written out */
  function dayNo(k) { return Math.round(Date.parse(k + 'T00:00:00Z') / 864e5) || 0; }
  function resOut() { var o = {}, d = jget('lf-res', {}) || {}; Object.keys(d).filter(function (k) { return Array.isArray(d[k]); }).sort(function (a, b) { return d[a][2] < d[b][2] ? 1 : d[a][2] > d[b][2] ? -1 : 0; }).slice(0, 600).forEach(function (k) { o[k] = [d[k][0], d[k][1], dayNo(d[k][2])]; }); return o; }
  function resIn(o) { var d = jget('lf-res', {}) || {}; Object.keys(o || {}).forEach(function (k) { var v = o[k]; d[k] = [v[0], v[1], new Date(v[2] * 864e5).toISOString().slice(0, 10)]; }); return d; }
  function newRes(o) { var d = jget('lf-res', {}) || {}; return Object.keys(o || {}).some(function (k) { return !d[k] || dayNo(d[k][2]) !== o[k][2] || d[k][0] !== o[k][0] || d[k][1] !== o[k][1]; }); }
  function later(a, b, at) { var o = {}; Object.keys(a || {}).forEach(function (k) { o[k] = a[k]; }); Object.keys(b || {}).forEach(function (k) { if (!o[k] || b[k][at] > o[k][at]) o[k] = b[k]; }); return o; }
  function levelOut() { var l = get('lf-level') || ''; return /^(A1|A2|B1|B2|C1)$/.test(l) ? [l, +get('lf-level-at') || 1] : null; } /* the level from the level test; the later test wins */
  function laterLevel(a, b) { return !a ? b || null : !b ? a : b[1] > a[1] ? b : a; }
  /* same rules as mergeData on the server (teacher-worker/src/learners.js): the later change of a word wins, and what was removed on purpose stays removed */
  function merge(a, b) {
    var gone = {}; [a.gone || {}, b.gone || {}].forEach(function (g) { Object.keys(g).forEach(function (k) { if (!gone[k] || g[k][0] > gone[k][0]) gone[k] = g[k]; }); });
    var kept = function (k) { return !gone[k] || gone[k][1] === 1; };
    var w = {}, add = function (x) { var k = String(x.w || '').trim().toLowerCase(); if (!k || !kept('w:' + k)) return; var o = w[k]; if (!o) { w[k] = x; return; } if ((x.u || 0) !== (o.u || 0)) { if ((x.u || 0) > (o.u || 0)) w[k] = x; return; } if ((x.n || 0) > (o.n || 0) || ((x.n || 0) === (o.n || 0) && (x.t || 0) > (o.t || 0))) w[k] = x; };
    (a.words || []).forEach(add); (b.words || []).forEach(add);
    var ms = []; (a.mistakes || []).concat(b.mistakes || []).forEach(function (x) { if (ms.indexOf(x) < 0 && kept('m:' + x)) ms.push(x); });
    var dr = {}, da = a.drill || {}, db = b.drill || {}; Object.keys(da).concat(Object.keys(db)).forEach(function (k) { var x = da[k], y = db[k]; dr[k] = !x ? y : !y ? x : (x[2] || 0) !== (y[2] || 0) ? ((x[2] || 0) > (y[2] || 0) ? x : y) : (x[0] > y[0] || (x[0] === y[0] && x[1] >= y[1])) ? x : y; });
    var who = {}; [b.who || {}, a.who || {}].forEach(function (o) { Object.keys(o).forEach(function (k) { who[k] = o[k]; }); }); /* this device wins */
    return { gone: gone, drill: dr, days: uniq((a.days || []).concat(b.days || [])).slice(-400), words: Object.keys(w).map(function (k) { return w[k]; }).slice(0, 300), mistakes: ms.slice(0, 30), who: who, name: a.name || b.name || '', done: trimDone(keep((a.done || []).concat(b.done || []))), my: a.my || b.my || '', level: laterLevel(a.level, b.level), res: later(a.res, b.res, 2), exams: later(a.exams, b.exams, 0) };
  }
  var busy = false, timer = 0, more = false, lastOk = false;
  function sync() {
    var me = who(); if (!me) return Promise.resolve(false);
    if (busy) { more = true; return Promise.resolve(false); } /* something changed while a save was running: save once more after it */
    busy = true; lastOk = false; clearTimeout(timer); var mark = get('lf-unsaved');
    return api('/learner/data').then(function (r) {
      var mine = local(), m = merge(mine, r.data || {});
      var changedLocal = JSON.stringify(m.days) !== JSON.stringify(uniq(days())) || m.words.length !== mine.words.length || m.mistakes.length !== mine.mistakes.length || Object.keys(m.who).length !== Object.keys(mine.who).length || m.done.length !== (mine.done || []).length || Object.keys(m.drill).length !== Object.keys(mine.drill).length || (m.level || [])[0] !== (mine.level || [])[0] || newRes(m.res) || JSON.stringify(m.exams) !== JSON.stringify(mine.exams);
      if (me.teacher) { set('lf-owner', me.teacher); m.who = {}; m.my = ''; m.name = ''; }
      if (m.level) { set('lf-level', m.level[0]); set('lf-level-at', String(m.level[1])); }
      Object.keys(m.who).forEach(function (g) { if (!get('lf-who-' + g)) set('lf-who-' + g, JSON.stringify(m.who[g])); });
      if (m.name && !get('lf-name')) set('lf-name', m.name);
      if (m.my && !get('lf-my')) set('lf-my', m.my);
      set('lf-done', JSON.stringify(m.done)); var di = drillIn(m.drill), dl = jget('lf-drill', {}); Object.keys(di).forEach(function (k) { dl[k] = di[k]; }); set('lf-gone', JSON.stringify(m.gone)); set('lf-drill', JSON.stringify(dl));
      set('lf-res', JSON.stringify(resIn(m.res))); set('lf-exams', JSON.stringify(m.exams));
      set('lf-days', JSON.stringify(m.days)); set('lf-words', JSON.stringify(m.words)); set('lf-mistakes', JSON.stringify(m.mistakes));
      var s = jget('lf-streak', { n: 0, last: '' }), n = run(m.days);
      if (n > s.n || !s.last) { s.n = n; s.last = m.days[m.days.length - 1] || ''; set('lf-streak', JSON.stringify(s)); }
      return api('/learner/data', { method: 'PUT', body: { data: m } }).then(function () { lastOk = true; if (get('lf-unsaved') === mark) drop('lf-unsaved'); return changedLocal; });
    }).catch(function () { return false; }).then(function (ch) { busy = false; if (more) { more = false; changed(); } return ch; });
  }
  function drop(k) { try { localStorage.removeItem(k); } catch (e) {} }
  /* lf-unsaved stays until the server has it, so a page closed too early or a lost connection is made good on the next page */
  function changed() { if (!ACCOUNTS || !who()) return; set('lf-unsaved', Date.now() + '-' + Math.random()); clearTimeout(timer); timer = setTimeout(sync, 2500); }
  /* the page is being left: send what is not saved yet, now (the server puts it together with the rest) */
  function flush() { if (!ACCOUNTS || !get('lf-unsaved') || !who()) return; var mark = get('lf-unsaved'); api('/learner/data', { method: 'PUT', body: { data: local() }, keepalive: true }).then(function () { if (get('lf-unsaved') === mark) drop('lf-unsaved'); }).catch(function () {}); }
  /* opening or coming back to a page: get what the other devices have saved */
  function refresh(ev) {
    var shows = document.querySelector('.progrow, #acc, #way'); /* a page that shows the streak asks again after 5 seconds, the others after a minute */
    if (!ACCOUNTS || !who() || (Date.now() - (+get('lf-synced') || 0) < (shows ? 5000 : 60000) && !get('lf-unsaved'))) return;
    set('lf-synced', String(Date.now()));
    sync().then(function (ch) {
      if (ch && document.getElementById('way')) return document.dispatchEvent(new CustomEvent('lf-progress')); /* a road page draws itself again */
      if (!ch || !document.querySelector(ev ? '.progrow, #acc' : '.progrow, #acc, .rvbox')) return; /* asked now, because the streak card may have been drawn meanwhile */ /* never in the middle of a review */
      try { if (Date.now() - (+sessionStorage.getItem('lf-redrawn') || 0) < 60000) return document.dispatchEvent(new CustomEvent('lf-progress')); sessionStorage.setItem('lf-redrawn', String(Date.now())); } catch (e) { return; }
      location.reload();
    });
  }

  /* One computer, two students (a school PC): the first one's words, streak and name on the class list must not flow into the second one's account. */
  var MINE = ['lf-days', 'lf-streak', 'lf-words', 'lf-mistakes', 'lf-again', 'lf-done', 'lf-drill', 'lf-gone', 'lf-name', 'lf-my', 'lf-hwdone', 'lf-last', 'lf-level', 'lf-level-at', 'lf-level-detail', 'lf-synced', 'lf-unsaved', 'lf-owner', 'lf-road-off', 'lf-road-mail', 'lf-prac', 'lf-prac-on', 'lf-res', 'lf-exams', 'lf-test', 'lf-test-last', 'lf-way', 'lf-way-keep'];
  function forget() { try { MINE.forEach(function (k) { localStorage.removeItem(k); }); Object.keys(localStorage).forEach(function (k) { if (k.indexOf('lf-who-') === 0 || k.indexOf('lf-pl-') === 0) localStorage.removeItem(k); }); sessionStorage.removeItem('lf-hw-cache'); } catch (e) {} }
  function idOf(email) { var h = 5381; String(email || '').toLowerCase().split('').forEach(function (c) { h = ((h * 33) ^ c.charCodeAt(0)) >>> 0; }); return h.toString(36); } /* not the address itself */

  /* ---------- sign-in box ---------- */
  var boxes = [];
  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  function paint(box) {
    box.textContent = ''; var a = acct();
    if (a) {
      box.append(el('p', 'pg-acct-t', 'Saved to your account' + (a.name ? ' (' + a.name.split(' ')[0] + ')' : '') + '. It follows you to every device.'));
      var out = el('button', 'pg-acct-b', 'Sign out'); out.type = 'button';
      out.onclick = function () {
        out.disabled = true; clearTimeout(timer);
        sync().then(function () { var safe = lastOk; /* everything is on the server: this browser can forget it, so the next person starts clean */
          return api('/learner/logout', { method: 'POST' }).catch(function () {}).then(function () { try { localStorage.removeItem(KEY); } catch (e) {} if (safe) { forget(); location.reload(); } else paintAll(); }); });
      };
      var del = el('button', 'pg-acct-b', 'Delete my account'); del.type = 'button';
      del.onclick = function () { if (!confirm('Delete your account and the progress saved on our server? This browser keeps its own copy.')) return; api('/learner/me', { method: 'DELETE' }).catch(function () {}).then(function () { try { localStorage.removeItem(KEY); } catch (e) {} paintAll(); }); };
      box.append(out, del);
    } else {
      box.append(el('p', 'pg-acct-t', 'Keep your streak, words and mistakes safe on every device. Free, optional.'));
      var slot = el('div', 'pg-acct-g'); box.append(slot);
      var load = function () { gsi(function (ok) { if (ok) return button(slot); var r = el('button', 'pg-acct-b', 'Could not load Google. Try again'); r.type = 'button'; r.onclick = function () { r.remove(); load(); }; slot.append(r); }); };
      load(); /* the standard Google button, same as on the teacher page */
    }
  }
  function paintAll() { boxes.forEach(paint); }
  function gsi(done) {
    if (window.google && google.accounts && google.accounts.id) return done(true);
    var s = document.createElement('script'); s.src = 'https://accounts.google.com/gsi/client'; s.async = true;
    s.onload = function () { done(true); }; s.onerror = function () { done(false); }; document.head.append(s);
  }
  function button(slot) {
    google.accounts.id.initialize({ client_id: CID, callback: function (r) {
      api('/learner/auth', { method: 'POST', body: { credential: r.credential } }).then(function (j) {
        var id = idOf(j.learner && j.learner.email), was = get('lf-owner'); if (was && was !== id) forget(); set('lf-owner', id);
        set(KEY, JSON.stringify({ token: j.token, name: (j.learner && j.learner.name) || '' }));
        paintAll(); var stay = false; try { stay = !document.dispatchEvent(new CustomEvent('lf-signed-in', { cancelable: true })); } catch (e) {} /* whoever cancels it (account-pop.js) keeps the page as it is */
        return sync().then(function (ch) { if (stay) return; if (ch || /\/(account|login|index)?(\.html)?$/.test(location.pathname)) location.reload(); }); /* the progress pages are drawn again with the account's data */
      }).catch(function (e) { slot.textContent = e.message; });
    } });
    google.accounts.id.renderButton(slot, { theme: 'outline', size: 'large', text: 'signin_with', shape: 'pill' });
  }
  function mount(host) { if (!ACCOUNTS || !host || host.__lf) return; if (!acct() && window.lfWho && !window.lfWho.suggestAccount()) return; /* a signed-in teacher is not offered a student account */ host.__lf = 1; host.classList.add('pg-acct'); boxes.push(host); paint(host); }

  /* ---------- homework from the teacher (no account needed) ----------
     Sources: the student's own page (lf-my token, saved when they open their personal link) and the classes they picked their name in (lf-who-<class>).
     "Done" for class homework is remembered in this browser (lf-hwdone) when the student finishes the link. */
  function hwDone(code, sc) { var m = jget('lf-hwdone', {}); m[code] = { r: sc && sc.right != null ? sc.right : 0, t: sc && sc.total || 0, at: Date.now() }; var k = Object.keys(m); if (k.length > 80) { k.sort(function (a, b) { return m[a].at - m[b].at; }); k.slice(0, k.length - 80).forEach(function (x) { delete m[x]; }); } set('lf-hwdone', JSON.stringify(m)); try { sessionStorage.removeItem('lf-hw-cache'); } catch (e) {} changedHw(); }
  function changedHw() { try { document.dispatchEvent(new CustomEvent('lf-hw-changed')); } catch (e) {} }
  function homework(force) {
    var c = null; try { c = JSON.parse(sessionStorage.getItem('lf-hw-cache') || 'null'); } catch (e) {}
    if (!force && c && Date.now() - c.t < 300000) return Promise.resolve(c.items);
    var jobs = [], seen = {}, local = jget('lf-hwdone', {}), tok = get('lf-my') || '';
    if (/^[a-z0-9]{20}$/.test(tok)) jobs.push(fetch(API + '/my/' + tok).then(function (r) { return r.ok ? r.json() : { items: [] }; }).then(function (j) { return (j.items || []).map(function (x) { return { code: x.code, title: x.title, url: x.url, given: x.given, part: x.part || null, done: x.done ? { right: x.done.right, total: x.done.total, at: x.done.at } : null }; }); }).catch(function () { return []; }));
    whoGroups().forEach(function (g) { jobs.push(fetch(API + '/class/' + g + '/homework' + ((jget('lf-who-' + g, null) || {}).sid ? '?sid=' + jget('lf-who-' + g, null).sid : '')).then(function (r) { return r.ok ? r.json() : { items: [] }; }).then(function (j) { return (j.items || []).map(function (x) { var d = local[x.code]; return { code: x.code, title: x.title, url: x.url, given: x.given, done: d ? { right: d.r, total: d.t, at: d.at } : null }; }); }).catch(function () { return []; })); });
    return Promise.all(jobs).then(function (lists) {
      var out = []; lists.forEach(function (l) { l.forEach(function (x) { if (seen[x.code]) { if (!seen[x.code].done && x.done) seen[x.code].done = x.done; return; } seen[x.code] = x; out.push(x); }); });
      out.forEach(function (x) { if (!x.done && local[x.code]) x.done = { right: local[x.code].r, total: local[x.code].t, at: local[x.code].at }; });
      out.sort(function (a, b) { return b.given - a.given; });
      try { sessionStorage.setItem('lf-hw-cache', JSON.stringify({ t: Date.now(), items: out })); } catch (e) {}
      return out;
    });
  }
  function whoGroups() { var o = []; try { for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (k.indexOf('lf-who-') === 0 && /^[a-z0-9]{10}$/.test(k.slice(7))) o.push(k.slice(7)); } } catch (e) {} return o; }
  function hwLink(it) { try { var u = new URL(it.url, location.href); if (!/^https:\/\/(www\.)?lessonfollowup\.com$|^http:\/\/localhost/.test(u.origin)) return '#'; u.searchParams.set('h', it.code); return u.href; } catch (e) { return '#'; } }
  /* a finished exercise: kept as "slug|day" for the chart by level (no answers) */
  function doneLog(slug) { var d = jget('lf-done', []), k = slug + '|' + dkey(Date.now()); if (d.indexOf(k) < 0) { d.push(k); set('lf-done', JSON.stringify(trimDone(d))); changed(); } }

  /* Exercises finished WITHOUT a homework link also reach the teacher (29 Dec 2026): only the name of the exercise and the day.
     Only when this browser knows which student it is (a homework link, the class list or the personal page), or when the student presses Send and typed a name.
     They wait in lf-prac until the server has them, so no signal means nothing is lost. */
  function whoIds() { var w = whoAll(), o = []; Object.keys(w).forEach(function (k) { if (o.indexOf(w[k].sid) < 0) o.push(w[k].sid); }); return o.slice(0, 5); }
  function myTok() { var t = get('lf-my') || ''; return /^[a-z0-9]{20}$/.test(t) ? t : ''; }
  function known() { return !!(whoIds().length || myTok()); }
  function pracList() { var a = jget('lf-prac', []); return Array.isArray(a) ? a : []; }
  function setPrac(a) { try { if (a.length) set('lf-prac', JSON.stringify(a.slice(-200))); else localStorage.removeItem('lf-prac'); } catch (e) {} }
  function practised(slug, name) {
    if ((jget('lf-teacher', null) || {}).token) return; /* a teacher trying exercises is not a student */
    var it = { ex: slug, day: dkey(Date.now()) };
    if (known()) { if (name) return; /* already counted when it was finished */ it.sids = whoIds(); it.my = myTok(); } else if (name) it.name = String(name).slice(0, 60); else return;
    var a = pracList(), k = JSON.stringify(it); if (!a.some(function (x) { return JSON.stringify(x) === k; })) { a.push(it); setPrac(a); }
    sendPrac();
  }
  var pracBusy = false;
  function sendPrac() {
    var a = pracList().slice(0, 50); if (!a.length || pracBusy || navigator.onLine === false) return; pracBusy = true;
    fetch(API + '/practice', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ items: a }), keepalive: true }).then(function (r) {
      pracBusy = false; if (!r.ok && r.status !== 400) return; /* busy, or a server that does not know this yet: keep them for later */
      var sent = a.map(function (x) { return JSON.stringify(x); }), left = pracList().filter(function (x) { return sent.indexOf(JSON.stringify(x)) < 0; }); setPrac(left); if (left.length) sendPrac();
      return r.json().then(function (j) { if (j && 'counted' in j) set('lf-prac-on', j.counted ? '1' : ''); });
    }).catch(function () { pracBusy = false; });
  }
  window.addEventListener('online', sendPrac); setTimeout(sendPrac, 2000);

  window.lfSync = { practised: practised, teacherSees: function () { return known() && get('lf-prac-on') === '1'; }, homework: homework, hwDone: hwDone, hwLink: hwLink, doneLog: doneLog, learner: acct, tick: tick, changed: changed, mount: mount, sync: sync, signedIn: function () { return !!acct(); } };
  try { document.dispatchEvent(new CustomEvent('lfsync-ready')); } catch (e) {}
  persist();
  function boot() {
    [].slice.call(document.querySelectorAll('.pg-acct')).forEach(mount);
    refresh();
  }
  window.addEventListener('pagehide', flush);
  window.addEventListener('online', refresh);
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') flush(); else refresh(true); });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
