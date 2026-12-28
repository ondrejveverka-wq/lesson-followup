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
      .catch(function () { throw new Error('No connection. Check your internet and try again.'); })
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
    var c = rawCode().toLowerCase().replace(/[^a-z0-9]+$/, ''); /* a full stop or bracket that stuck to the link in a message does no harm */
    return CODE_RE.test(c) ? c : '';
  }
  function rawCode() { var q = new URLSearchParams(location.search), c = q.get('h') || ''; if (!c && q.get('pl')) c = new URLSearchParams(q.get('pl')).get('h') || ''; return c; }
  /* the link says it is homework, but its code was cut off */
  function hwBroken() { return !hwCode() && (!!rawCode() || /[?&]h=?$/.test(location.search)); }

  var T = window.lfTeacher = {
    on: !!(C.api && C.googleClientId),
    api: api,
    hwCode: hwCode,
    hwBroken: hwBroken,
    session: load,
    signedIn: function () { var s = load(); return !!(s && s.token); },
    saveSession: save,
    signOut: function () { var p = T.signedIn() ? api('/logout', { method: 'POST' }).catch(function () {}) : Promise.resolve(); return p.then(function () { save(null); }); },
    shareInfo: function (code) { return api('/h/' + code); }, /* a signed-in teacher is told when the link is their own (mine) */
    /* a student opened a homework link: counted once per device per day (the server also limits it) */
    opened: function (code) {
      if (T.signedIn()) return; /* a teacher previewing a link is not a student */
      try { var k = 'lf-open-' + code, d = new Date().toISOString().slice(0, 10); if (localStorage.getItem(k) === d) return; localStorage.setItem(k, d); } catch (e) {}
      api('/h/' + code + '/open', { method: 'POST', auth: false, body: { did: T.did() } }).catch(function () {});
    },
    copy: function (o) { return api('/copy', { method: 'POST', auth: false, body: o }); },
    /* a random id for this browser (no name in it); lets the server count each student once */
    did: function () { try { var d = localStorage.getItem('lf-did'); if (!/^[a-z0-9]{12,40}$/.test(d || '')) { d = ''; var a = new Uint8Array(12); (window.crypto || {}).getRandomValues ? crypto.getRandomValues(a) : a.forEach(function (_, i) { a[i] = Math.random() * 256; }); a.forEach(function (x) { d += (x % 36).toString(36); }); localStorage.setItem('lf-did', d); } return d; } catch (e) { return ''; } },
    send: function (o) { o = Object.assign({ did: T.did() }, o); return api('/send', { method: 'POST', auth: false, body: o }).then(function (j) { unqueue(o); return j; }); },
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
    '.lfsh .pk{display:flex;flex-direction:column;gap:6px;max-height:44vh;overflow:auto;margin:0;padding:0;list-style:none}.lfsh .pk button{width:100%;justify-content:flex-start;background:#fff;color:#0E1A33;border:1.5px solid #c9c2b0;font-weight:600}.lfsh .pk button:hover,.lfsh .pk button:focus-visible{border-color:#0E1A33;background:#FFF3C4}' +
    '.lfsh select{font:inherit;padding:10px 12px;border:1.5px solid #c9c2b0;border-radius:10px;background:#fff;color:#0E1A33;max-width:100%}' +
    '@media print{.lfsh{display:none!important}}';
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function copy(text, btn) {
    var done = function () { var t = btn.textContent; btn.textContent = 'Copied'; setTimeout(function () { btn.textContent = t; }, 1500); };
    if (navigator.clipboard) navigator.clipboard.writeText(text).then(done, function () {}); else done();
  }

  /* ---------- student side: "Who are you?" (class links) and the automatic result ---------- */
  /* a class link (?h=) gives the class list; the student taps their name once and this browser remembers it for that class.
     No account, no cookie: the choice sits in localStorage. Resolves to {sid, name, group} or null (no list: the student types a name on Send). */
  function plain(x) { x = String(x || '').trim().replace(/\s+/g, ' ').toLowerCase(); try { return x.normalize('NFD').replace(/[\u0300-\u036f]/g, ''); } catch (e) { return x; } }
  function picker(info) {
    return new Promise(function (resolve) {
      if (!document.getElementById('lfsh-css')) { var st = el('style'); st.id = 'lfsh-css'; st.textContent = css; document.head.append(st); }
      var ov = el('div', 'lfsh'); ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-label', 'Who are you?');
      var box = el('div', 'lfsh-box'); ov.append(box);
      box.append(el('h2', '', 'Who are you?'), el('p', 'sm', esc((info.group && info.group.name) || '') + (info.teacher ? ' · homework from ' + esc(info.teacher) : '') + '. Tap your name.'));
      var q = el('input'); q.type = 'text'; q.placeholder = 'Search your name'; q.setAttribute('aria-label', 'Search your name'); q.autocomplete = 'off'; q.maxLength = 60;
      var ul = el('ul', 'pk'); var free = el('div');
      box.append(q, ul, free);
      var norm = plain;
      function done(w) { ov.remove(); resolve(w); }
      function draw() {
        var t = norm(q.value.trim()); ul.innerHTML = '';
        var hits = info.students.filter(function (s) { return !t || norm(s.name).indexOf(t) >= 0; });
        hits.forEach(function (s) {
          var li = el('li'), b = el('button', '', esc(s.name)); b.type = 'button';
          b.onclick = function () { done({ sid: s.id, name: s.name, group: info.group }); };
          li.append(b); ul.append(li);
        });
        free.innerHTML = '';
        if (!hits.length) free.append(el('p', 'sm', 'No name like that on the list.'));
        var nb = el('button', 'gh', 'My name is not on the list'); nb.type = 'button';
        nb.onclick = function () {
          free.innerHTML = ''; var ti = el('input'); ti.type = 'text'; ti.placeholder = 'Type your name'; ti.maxLength = 60; ti.value = q.value.trim();
          var ok = el('button', 'go', 'Continue'); ok.type = 'button';
          ok.onclick = function () { var n = ti.value.trim(); if (!n) { ti.focus(); return; } done({ sid: null, name: n, group: info.group }); };
          ti.onkeydown = function (e) { if (e.key === 'Enter') ok.click(); };
          var r = el('div', 'row'); r.append(ok); free.append(ti, r); ti.focus();
        };
        free.append(nb);
      }
      q.oninput = draw; draw();
      document.body.append(ov); q.focus();
    });
  }
  var whoCache = {};
  T.who = function (code, forget) {
    if (!forget && whoCache[code]) return whoCache[code];
    return (whoCache[code] = T.shareInfo(code).then(function (j) {
      if (j.mine) return { mine: true }; /* the teacher tries their own link: nobody is asked for a name and nothing is saved */
      if (j.active && j.student) try { localStorage.setItem('lf-who-personal', JSON.stringify({ sid: j.student.id, name: j.student.name })); if (window.lfSync) window.lfSync.changed(); } catch (e) {} /* so that exercises they do on their own count for them too (progress.js, practised) */
      if (j.active && j.student) return { sid: j.student.id, name: j.student.name, personal: true }; /* a link made for one student: no list */
      if (!j.active || !j.group || !j.students || !j.students.length) return null;
      var key = 'lf-who-' + j.group.id, saved = null;
      try { saved = forget ? null : JSON.parse(localStorage.getItem(key) || 'null'); } catch (e) {}
      if (saved && j.students.some(function (s) { return s.id === saved.sid; })) return { sid: saved.sid, name: saved.name, group: j.group };
      /* a name typed by hand is remembered too; once the teacher's list has it, it becomes that student */
      if (saved && !saved.sid && saved.name) { var me = j.students.filter(function (s) { return plain(s.name) === plain(saved.name); }); return { sid: me.length === 1 ? me[0].id : null, name: saved.name, group: j.group }; }
      return picker(j).then(function (w) { try { localStorage.setItem(key, JSON.stringify({ sid: w.sid || null, name: w.name })); if (w.name) localStorage.setItem('lf-name', w.name); } catch (e) {} if (window.lfSync) window.lfSync.changed(); return w; });
    }).catch(function () { return null; }));
  };
  /* "Not you?": forget the remembered name for that class and ask again */
  T.notMe = function (code) { try { localStorage.removeItem('lf-hwdone'); localStorage.removeItem('lf-prac'); localStorage.removeItem('lf-prac-on'); localStorage.removeItem('lf-who-personal'); localStorage.removeItem('lf-my'); sessionStorage.removeItem('lf-hw-cache'); } catch (e) {} /* the ticks belong to the other person */ return T.shareInfo(code).then(function (j) { try { if (j.group) localStorage.removeItem('lf-who-' + j.group.id); } catch (e) {} return T.who(code, true); }); };
  /* the finished exercise goes to the dashboard by itself (only for a student who picked a name; no e-mail) */
  T.report = function (o) {
    try { if (!o.did && T.did) o.did = T.did(); } catch (e) { /* no storage */ }
    return api('/report', { method: 'POST', auth: false, body: o }).then(function (j) {
      if (!o.score && !(j && j.saved)) { var e = new Error('This exercise has no score. Press Send below to tell your teacher you did it.'); e.status = 400; throw e; } /* a server older than 27 Dec 2026 answers "ok" but does not keep it: never say "saved" then */
      return j;
    }).catch(function (e) {
      if (!again(e)) throw e;
      queue(o); e.message = 'No connection right now. Your result is kept on this device and goes to your teacher by itself the next time you open this site.'; e.queued = true; throw e;
    });
  };
  /* results that could not go out (no signal, server busy) wait in this browser and are sent on the next page that opens */
  var PEND = 'lf-pending';
  function again(e) { return !e.status || e.status === 429 || e.status >= 500; }
  function pend() { try { var a = JSON.parse(localStorage.getItem(PEND) || '[]'); return Array.isArray(a) ? a : []; } catch (e) { return []; } }
  function setPend(a) { try { if (a.length) localStorage.setItem(PEND, JSON.stringify(a.slice(-20))); else localStorage.removeItem(PEND); } catch (e) { /* no storage */ } }
  function same(a, b) { return a.code === b.code && (a.ex || '') === (b.ex || ''); }
  function queue(o) { setPend(pend().filter(function (x) { return !same(x, o); }).concat([o])); }
  function unqueue(o) { setPend(pend().filter(function (x) { return !same(x, o); })); }
  function flush() { var a = pend(); if (!a.length || navigator.onLine === false) return; var o = a[0]; api('/report', { method: 'POST', auth: false, body: o }).then(function () { unqueue(o); if (o.code === hwCode()) window.dispatchEvent(new Event('lf-sent')); flush(); }).catch(function (e) { if (!again(e)) { unqueue(o); flush(); } }); }
  setTimeout(flush, 1500); window.addEventListener('online', flush);

  /* pop-ups keep the keyboard: Tab goes round inside the top one, not over the page behind it */
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Tab') return;
    var all = document.querySelectorAll('.pmodal,.lfsh,.lfqr,.fin,.acpop'), m = all[all.length - 1]; if (!m) return;
    var f = [].filter.call(m.querySelectorAll('a[href],button,input,select,textarea,summary'), function (x) { return !x.disabled && x.offsetParent; }); if (!f.length) return;
    var a = document.activeElement, first = f[0], last = f[f.length - 1];
    if (!m.contains(a) || (e.shiftKey ? a === first : a === last)) { e.preventDefault(); (e.shiftKey && m.contains(a) ? last : first).focus(); }
  });

  /* o = {kind, title, url (without ?h=), label?} */
  T.shareDialog = function (o) {
    if (!document.getElementById('lfsh-css')) { var s = el('style'); s.id = 'lfsh-css'; s.textContent = css; document.head.append(s); }
    var ov = el('div', 'lfsh'); ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-label', 'Share as homework');
    var box = el('div', 'lfsh-box'); ov.append(box);
    var from = document.activeElement;
    var close = function () { ov.remove(); document.removeEventListener('keydown', key); if (from && from.focus) from.focus({ preventScroll: true }); };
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

    box.append(el('h2', '', 'Your homework link'), el('p', 'sm', esc(o.title)));
    var st = el('p', 'sm', 'Making the link…'); box.append(st);
    document.body.append(ov);
    var ck = 'lf-hwc:' + o.url, cached = null;
    try { cached = JSON.parse(sessionStorage.getItem(ck) || 'null'); } catch (e) {}
    if (cached && (cached.group || cached.student)) cached = null; /* that link already belongs to somebody: the next student or class gets a new one, or the first would lose their homework */
    /* opening this window gives the homework to nobody: the teacher chooses who it is for (27 Dec 2026; it used to go to the last group at once) */
    var made = cached ? Promise.resolve({ share: cached }) : T.createShare({ kind: o.kind || 'exercise', title: o.title, url: o.url, label: '' });
    made.then(function (j) {
      var link = '', given = false; /* given = the teacher has copied or shared this link */
      var remember = function () { try { sessionStorage.setItem(ck, JSON.stringify({ code: j.share.code, label: j.share.label || '', group: j.share.group || null, student: j.share.student || null })); } catch (e) {} var u = new URL(o.url); u.searchParams.set('h', j.share.code); link = u.href; };
      remember();
      st.remove();
      var li = el('input'); li.type = 'text'; li.readOnly = true; li.value = link; li.onfocus = function () { li.select(); }; li.oncopy = function () { given = true; };
      var cp = el('button', 'go', 'Copy link'); cp.type = 'button'; cp.onclick = function () { given = true; copy(link, cp); };
      var r2 = el('div', 'row'); r2.append(cp);
      if (navigator.share) { var sh = el('button', 'gh', 'Share…'); sh.type = 'button'; sh.onclick = function () { given = true; navigator.share({ title: o.title, url: link }).catch(function () {}); }; r2.append(sh); }
      r2.append(x);
      box.append(li, r2);
      Promise.all([api('/groups'), api('/students')]).then(function (r) {
        var groups = r[0].groups, studs = r[1].students;
        if (!groups.length && !studs.length) return;
        var sel = el('select'); sel.setAttribute('aria-label', 'Who is this homework for');
        sel.append(new Option('Not chosen: anyone with the link', ''));
        if (groups.length) { var og = el('optgroup'); og.label = 'A group or class'; groups.forEach(function (x) { og.append(new Option(x.name + ' (' + x.n + ')', 'g:' + x.id)); }); sel.append(og); }
        if (studs.length) { var os = el('optgroup'); os.label = 'One student'; studs.forEach(function (x) { os.append(new Option(x.name + (x.nick ? ' (' + x.nick + ')' : ''), 's:' + x.id)); }); sel.append(os); }
        sel.value = '';
        var note = el('p', 'sm', 'Choose a group or a student, so you can also see who did not do it.');
        sel.onchange = function () {
          note.textContent = 'Saving…';
          var v = sel.value, body = v.slice(0, 2) === 's:' ? { student: v.slice(2) } : { group: v.slice(2) || null };
          /* the link was already copied for somebody else: they keep it, and the new choice gets a link of its own */
          var fresh = given && (j.share.group || j.share.student);
          var saving = fresh ? T.createShare({ kind: o.kind || 'exercise', title: o.title, url: o.url, label: '', group: body.group || undefined, student: body.student }) : api('/shares/' + j.share.code, { method: 'POST', body: body });
          saving.then(function (r) {
            j.share = r.share; given = false; remember(); li.value = link; drawQr(); if (typeof qo !== 'undefined' && qo) { qb.hidden = true; qo.textContent = 'Show QR code'; }
            note.textContent = (fresh ? 'This is a new link. Copy it again. ' : '') + (!v ? 'Students type their name.' : v.slice(0, 2) === 's:' ? 'This link is for one student. They do not need to pick a name, and you will see if they did it.' : 'Students open the link and pick their name from this group.');
          }).catch(function (e) { note.textContent = e.message || 'Could not save.'; });
        };
        var wrap = el('div'); wrap.append(el('p', 'sm', 'Who is this homework for?'), sel, note);
        li.before(wrap);
      }).catch(function () {});
      var qb = el('div', 'qr'); var drawQr = function () { if (typeof qrcode !== 'function') return; var q = qrcode(0, 'M'); q.addData(link); q.make(); qb.innerHTML = q.createSvgTag({ cellSize: 6, margin: 2, scalable: true }); };
      /* the QR code opens on a press: once a class could scan it, the link is theirs, and another class gets a new one */
      if (typeof qrcode === 'function') { drawQr(); qb.hidden = true; var qo = el('button', 'gh', 'Show QR code'); qo.type = 'button'; qo.onclick = function () { given = true; qb.hidden = !qb.hidden; qo.textContent = qb.hidden ? 'Show QR code' : 'Hide QR code'; if (!qb.hidden) qb.scrollIntoView({ block: 'nearest' }); }; r2.insertBefore(qo, x); box.append(qb); }
      box.append(el('p', 'sm', 'When a student finishes, you see the result in <a href="' + T.pageUrl + '">My students</a>, and by e-mail if you have that on.'));
      cp.focus();
    }).catch(function (e) {
      if (e.status === 401) { st.textContent = 'Please sign in again.'; setTimeout(function () { close(); T.shareDialog(o); }, 900); return; }
      st.className = 'err'; st.textContent = e.message || 'The link could not be made. Try again.'; var r4 = el('div', 'row'); r4.append(x); box.append(r4);
    });
  };
})();
