/* Progress that survives (26 Dec 2026).
   Without an account: days practised, saved words and mistakes live in this browser. This file asks the browser to keep them
   (navigator.storage.persist) and counts lessons, the level test and games too, so the streak does not drop on a day you did practise.
   With a free Google sign-in (student account): the same data is also kept on the server and merged on every device.
   Only days, saved words and mistake names are stored, no answers. Window API: lfSync.tick(), lfSync.changed(), lfSync.mount(el). */
(function () {
  'use strict';
  if (window.lfSync) return;
  var API = 'https://lessonfollowup-teachers.onrejveverka.workers.dev';
  var CID = '701113500359-lded3a92gejerjufnkca3mlcr4b5af7h.apps.googleusercontent.com';
  var KEY = 'lf-learner';
  var ACCOUNTS = false; /* switch to true once the server has migration 013 (teacher-worker/migrations/013-learners.sql) and is deployed */
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function jget(k, d) { try { var v = JSON.parse(get(k) || 'null'); return v == null ? d : v; } catch (e) { return d; } }
  function dkey(t) { var d = new Date(t); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function uniq(a) { var o = {}; a.forEach(function (x) { o[x] = 1; }); return Object.keys(o).sort(); }
  function days() { var d = jget('lf-days', []); return Array.isArray(d) ? d : []; }
  function run(ds) { /* consecutive days ending today or yesterday */
    var o = {}; ds.forEach(function (x) { o[x] = 1; });
    var t = Date.now(), n = 0; if (!o[dkey(t)]) t -= 864e5;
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
      s.n = Math.max(run(ds), gap <= 1 ? s.n + 1 : 1); s.last = today; set('lf-streak', JSON.stringify(s)); /* never lowers an older streak that is longer than the days kept */
    }
    persist(); changed();
  }

  /* ---------- account ---------- */
  function acct() { return jget(KEY, null); }
  function api(path, o) {
    o = o || {}; var a = acct(), h = {};
    if (a && a.token) h.Authorization = 'Bearer ' + a.token;
    if (o.body) h['Content-Type'] = 'application/json';
    return fetch(API + path, { method: o.method || 'GET', headers: h, body: o.body ? JSON.stringify(o.body) : undefined }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (j) {
        if (r.status === 401 && a) { try { localStorage.removeItem(KEY); } catch (e) {} paintAll(); }
        if (!r.ok) throw new Error(j.error || 'Something went wrong.');
        return j;
      });
    });
  }
  function whoAll() { var o = {}; try { for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (k.indexOf('lf-who-') === 0) { var v = JSON.parse(localStorage.getItem(k) || 'null'); if (v && v.sid) o[k.slice(7)] = { sid: v.sid, name: v.name || '' }; } } } catch (e) {} return o; }
  function local() { return { days: days(), words: jget('lf-words', []), mistakes: jget('lf-mistakes', []), who: whoAll(), name: get('lf-name') || '' }; }
  function merge(a, b) {
    var w = {}, add = function (x) { var k = String(x.w || '').trim().toLowerCase(); if (!k) return; var o = w[k]; if (!o || (x.n || 0) > (o.n || 0) || ((x.n || 0) === (o.n || 0) && (x.t || 0) > (o.t || 0))) w[k] = x; };
    (a.words || []).forEach(add); (b.words || []).forEach(add);
    var ms = []; (a.mistakes || []).concat(b.mistakes || []).forEach(function (x) { if (ms.indexOf(x) < 0) ms.push(x); });
    var who = {}; [b.who || {}, a.who || {}].forEach(function (o) { Object.keys(o).forEach(function (k) { who[k] = o[k]; }); }); /* this device wins */
    return { days: uniq((a.days || []).concat(b.days || [])).slice(-400), words: Object.keys(w).map(function (k) { return w[k]; }).slice(0, 300), mistakes: ms.slice(0, 30), who: who, name: a.name || b.name || '' };
  }
  var busy = false, timer = 0;
  function sync() {
    if (!acct() || busy) return Promise.resolve(false);
    busy = true;
    return api('/learner/data').then(function (r) {
      var mine = local(), m = merge(mine, r.data || {});
      var changedLocal = JSON.stringify(m.days) !== JSON.stringify(uniq(mine.days)) || m.words.length !== mine.words.length || m.mistakes.length !== mine.mistakes.length || Object.keys(m.who).length !== Object.keys(mine.who).length;
      Object.keys(m.who).forEach(function (g) { if (!get('lf-who-' + g)) set('lf-who-' + g, JSON.stringify(m.who[g])); });
      if (m.name && !get('lf-name')) set('lf-name', m.name);
      set('lf-days', JSON.stringify(m.days)); set('lf-words', JSON.stringify(m.words)); set('lf-mistakes', JSON.stringify(m.mistakes));
      var s = jget('lf-streak', { n: 0, last: '' }), n = run(m.days);
      if (n > s.n || !s.last) { s.n = n; s.last = m.days[m.days.length - 1] || ''; set('lf-streak', JSON.stringify(s)); }
      return api('/learner/data', { method: 'PUT', body: { data: m } }).then(function () { return changedLocal; });
    }).catch(function () { return false; }).then(function (ch) { busy = false; return ch; });
  }
  function changed() { if (!ACCOUNTS || !acct()) return; clearTimeout(timer); timer = setTimeout(sync, 2500); }

  /* ---------- sign-in box ---------- */
  var boxes = [];
  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  function paint(box) {
    box.textContent = ''; var a = acct();
    if (a) {
      box.append(el('p', 'pg-acct-t', 'Saved to your account' + (a.name ? ' (' + a.name.split(' ')[0] + ')' : '') + '. It follows you to every device.'));
      var out = el('button', 'pg-acct-b', 'Sign out'); out.type = 'button';
      out.onclick = function () { api('/learner/logout', { method: 'POST' }).catch(function () {}).then(function () { try { localStorage.removeItem(KEY); } catch (e) {} paintAll(); }); };
      var del = el('button', 'pg-acct-b', 'Delete my account'); del.type = 'button';
      del.onclick = function () { if (!confirm('Delete your account and the progress saved on our server? This browser keeps its own copy.')) return; api('/learner/me', { method: 'DELETE' }).catch(function () {}).then(function () { try { localStorage.removeItem(KEY); } catch (e) {} paintAll(); }); };
      box.append(out, del);
    } else {
      box.append(el('p', 'pg-acct-t', 'Keep your streak, words and mistakes safe on every device. Free, optional.'));
      var b = el('button', 'pg-acct-b pg-acct-go', 'Save my progress'); b.type = 'button';
      var slot = el('div', 'pg-acct-g');
      b.onclick = function () { b.disabled = true; b.textContent = 'Loading...'; gsi(function (ok) { if (!ok) { b.disabled = false; b.textContent = 'Could not load Google. Try again'; return; } b.remove(); button(slot); }); };
      box.append(b, slot);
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
        set(KEY, JSON.stringify({ token: j.token, name: (j.learner && j.learner.name) || '' }));
        paintAll(); return sync().then(function (ch) { if (ch) location.reload(); });
      }).catch(function (e) { slot.textContent = e.message; });
    } });
    google.accounts.id.renderButton(slot, { theme: 'outline', size: 'large', text: 'signin_with', shape: 'pill' });
  }
  function mount(host) { if (!ACCOUNTS || !host || host.__lf) return; host.__lf = 1; host.classList.add('pg-acct'); boxes.push(host); paint(host); }

  window.lfSync = { tick: tick, changed: changed, mount: mount, sync: sync, signedIn: function () { return !!acct(); } };
  persist();
  function boot() {
    [].slice.call(document.querySelectorAll('.pg-acct')).forEach(mount);
    if (ACCOUNTS && acct()) {
      var last = +get('lf-synced') || 0;
      if (Date.now() - last > 60000) { set('lf-synced', String(Date.now())); sync().then(function (ch) { if (ch && document.querySelector('.progrow, .rvbox')) location.reload(); }); }
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
