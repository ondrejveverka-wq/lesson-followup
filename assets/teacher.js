/* Teacher accounts (11 Dec 2026). A teacher signs in with Google on teacher.html, shares an exercise
   or playlist as homework (?h=<code> in the link), and each student's result is e-mailed to THAT teacher
   by the teacher server (teacher-worker/, a Cloudflare Worker). Students never sign up.

   OFF until both values below are filled in (see teacher-worker/README.md). While it is off,
   the site behaves exactly as before: no Share button, results go to Ondřej as today. */
window.LF_TEACHER = window.LF_TEACHER || {
  api: 'https://lessonfollowup-teachers.onrejveverka.workers.dev', /* the teacher server (teacher-worker/) */
  googleClientId: '701113500359-lded3a92gejerjufnkca3mlcr4b5af7h.apps.googleusercontent.com', /* Google "Web client ID" (not secret) */
};

(function () {
  'use strict';
  var C = window.LF_TEACHER;
  var KEY = 'lf-teacher';
  var CODE_RE = /^[a-z0-9]{8}$/;
  /* the site root, worked out from where this file is loaded (works from / and from /practice/e/) */
  var ROOT = new URL('../', (document.currentScript && document.currentScript.src) || location.href).href;
  function load() { try { return JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { return null; } }
  function save(v) { try { if (v) localStorage.setItem(KEY, JSON.stringify(v)); else localStorage.removeItem(KEY); } catch (e) {} }

  function api(path, opt) {
    opt = opt || {};
    var h = {};
    var s = load();
    if (opt.auth !== false && s && s.token) h.Authorization = 'Bearer ' + s.token;
    if (opt.body) h['Content-Type'] = 'application/json';
    return fetch(C.api.replace(/\/+$/, '') + path, { method: opt.method || 'GET', headers: h, body: opt.body ? JSON.stringify(opt.body) : undefined })
      .then(function (r) {
        return r.json().catch(function () { return {}; }).then(function (j) {
          if (r.status === 401 && opt.auth !== false) save(null); /* signed out elsewhere or expired */
          if (!r.ok) { var e = new Error(j.error || 'Something went wrong. Try again.'); e.status = r.status; throw e; }
          return j;
        });
      });
  }

  /* homework code of this page: ?h=, or inside a playlist link (?pl=...&h=) */
  function hwCode() {
    var q = new URLSearchParams(location.search);
    var c = q.get('h') || '';
    if (!c && q.get('pl')) c = new URLSearchParams(q.get('pl')).get('h') || '';
    return CODE_RE.test(c) ? c : '';
  }

  var T = window.lfTeacher = {
    on: !!(C.api && C.googleClientId),
    api: api,
    hwCode: hwCode,
    session: load,
    signedIn: function () { var s = load(); return !!(s && s.token); },
    saveSession: save,
    signOut: function () { var p = T.signedIn() ? api('/logout', { method: 'POST' }).catch(function () {}) : Promise.resolve(); return p.then(function () { save(null); }); },
    shareInfo: function (code) { return api('/h/' + code, { auth: false }); },
    /* a student opened a homework link: counted once per device per day (the server also limits it) */
    opened: function (code) {
      try { var k = 'lf-open-' + code, d = new Date().toISOString().slice(0, 10); if (localStorage.getItem(k) === d) return; localStorage.setItem(k, d); } catch (e) {}
      api('/h/' + code + '/open', { method: 'POST', auth: false }).catch(function () {});
    },
    send: function (o) { return api('/send', { method: 'POST', auth: false, body: o }); },
    createShare: function (o) { return api('/shares', { method: 'POST', body: o }); },
    pageUrl: ROOT + 'teacher.html',
  };

  /* ---------- "Share as homework" dialog (practice player) ---------- */
  var css = '.lfsh{position:fixed;inset:0;z-index:210;background:rgba(6,12,26,.82);display:flex;align-items:center;justify-content:center;padding:16px;overflow:auto}' +
    '.lfsh-box{background:#FBF5E6;color:#0E1A33;border-radius:20px;padding:24px;width:min(520px,94vw);display:flex;flex-direction:column;gap:12px;font:16px/1.5 "DM Sans",Inter,sans-serif;max-height:94vh;overflow:auto}' +
    '.lfsh h2{margin:0;font:700 23px/1.2 Gelasio,Georgia,serif}.lfsh p{margin:0}.lfsh .sm{font-size:14px;color:#3D4A66}' +
    '.lfsh input[type=text]{font:inherit;padding:11px 13px;border:1.5px solid #c9c2b0;border-radius:10px;background:#fff;color:#0E1A33;width:100%;box-sizing:border-box}' +
    '.lfsh .row{display:flex;gap:10px;flex-wrap:wrap;align-items:center}' +
    '.lfsh button,.lfsh a.b{font:700 15px "DM Sans",Inter,sans-serif;border:0;border-radius:12px;padding:12px 18px;cursor:pointer;min-height:46px;text-decoration:none;display:inline-flex;align-items:center}' +
    '.lfsh .go{background:#F5C842;color:#0E1A33}.lfsh .gh{background:transparent;color:#0E1A33;border:1.5px solid #0E1A33}' +
    '.lfsh .qr{width:min(260px,70vw);align-self:center;background:#fff;padding:8px;border-radius:12px}.lfsh .qr svg{width:100%;height:auto;display:block}' +
    '.lfsh .err{color:#B3261E;min-height:1.2em}' +
    'html.ecb-night .lfsh-box{background:#16223F;color:#F2E6CA}html.ecb-night .lfsh .sm{color:#cfd6e6}html.ecb-night .lfsh .gh{color:#F2E6CA;border-color:#F2E6CA}' +
    '@media print{.lfsh{display:none!important}}';
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function copy(text, btn) {
    var done = function () { var t = btn.textContent; btn.textContent = 'Copied'; setTimeout(function () { btn.textContent = t; }, 1500); };
    if (navigator.clipboard) navigator.clipboard.writeText(text).then(done, function () {}); else done();
  }

  /* o = {kind, title, url (without ?h=), label?} */
  T.shareDialog = function (o) {
    if (!document.getElementById('lfsh-css')) { var s = el('style'); s.id = 'lfsh-css'; s.textContent = css; document.head.append(s); }
    var ov = el('div', 'lfsh'); ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-label', 'Share as homework');
    var box = el('div', 'lfsh-box'); ov.append(box);
    var close = function () { ov.remove(); document.removeEventListener('keydown', key); };
    var key = function (e) { if (e.key === 'Escape') close(); };
    document.addEventListener('keydown', key);
    ov.onclick = function (e) { if (e.target === ov) close(); };
    var x = el('button', 'gh', 'Close'); x.type = 'button'; x.onclick = close;

    if (!T.signedIn()) {
      box.append(el('h2', '', 'Share as homework'),
        el('p', '', 'Sign in with your Google account first. Then every student who finishes this ' + (o.kind === 'playlist' ? 'playlist' : 'exercise') + ' can send the result straight to your inbox.'),
        el('p', 'sm', 'Free. Students do not need an account.'));
      var r0 = el('div', 'row');
      var a = el('a', 'b go', 'Sign in as a teacher'); a.href = T.pageUrl + '?next=' + encodeURIComponent(location.href);
      r0.append(a, x); box.append(r0);
      document.body.append(ov); a.focus(); return;
    }

    box.append(el('h2', '', 'Share as homework'), el('p', 'sm', esc(o.title)));
    var lab = el('input'); lab.type = 'text'; lab.placeholder = 'Class or note, e.g. 3.B Tuesday (optional)'; lab.maxLength = 60; if (o.label) lab.value = o.label;
    var err = el('p', 'err sm', '');
    var mk = el('button', 'go', 'Make the homework link'); mk.type = 'button';
    var r1 = el('div', 'row'); r1.append(mk, x);
    box.append(el('p', '', 'Results from this link come to your e-mail. Add a class name, so you know which class sent them.'), lab, err, r1);
    mk.onclick = function () {
      mk.disabled = true; err.textContent = 'Making the link…';
      T.createShare({ kind: o.kind || 'exercise', title: o.title, url: o.url, label: lab.value.trim() }).then(function (j) {
        var u = new URL(o.url); u.searchParams.set('h', j.share.code);
        var link = u.href;
        box.innerHTML = '';
        box.append(el('h2', '', 'Your homework link'), el('p', 'sm', esc(o.title) + (j.share.label ? ' · ' + esc(j.share.label) : '')));
        var li = el('input'); li.type = 'text'; li.readOnly = true; li.value = link; li.onfocus = function () { li.select(); };
        var cp = el('button', 'go', 'Copy the link'); cp.type = 'button'; cp.onclick = function () { copy(link, cp); };
        var r2 = el('div', 'row'); r2.append(cp);
        if (navigator.share) { var sh = el('button', 'gh', 'Share…'); sh.type = 'button'; sh.onclick = function () { navigator.share({ title: o.title, url: link }).catch(function () {}); }; r2.append(sh); }
        box.append(li, r2);
        if (typeof qrcode === 'function') { var q = qrcode(0, 'M'); q.addData(link); q.make(); var qd = el('div', 'qr', q.createSvgTag({ cellSize: 6, margin: 2, scalable: true })); box.append(qd); }
        box.append(el('p', 'sm', 'Send it to your students or show the QR code. When a student finishes and presses Send, you get an e-mail with their score and every mistake. You can switch the link off on <a href="' + T.pageUrl + '">your teacher page</a>.'));
        var r3 = el('div', 'row'); r3.append(x); box.append(r3);
        cp.focus();
      }).catch(function (e) {
        mk.disabled = false; err.textContent = e.message;
        if (e.status === 401) { err.textContent = 'Please sign in again.'; setTimeout(function () { close(); T.shareDialog(o); }, 900); }
      });
    };
    document.body.append(ov); lab.focus();
  };
})();
