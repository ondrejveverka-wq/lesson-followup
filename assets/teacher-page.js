/* teacher.html: Google sign-in, the teacher's homework links, account settings (11 Dec 2026).
   Uses assets/teacher.js (window.lfTeacher) and Google's "Sign in with Google" button. */
(function () {
  'use strict';
  var T = window.lfTeacher;
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var day = function (t) { return t ? new Date(t * 1000).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' }) : ''; };
  var next = (function () {
    var n = new URLSearchParams(location.search).get('next') || '';
    try { var u = new URL(n, location.href); return u.origin === location.origin ? u.href : ''; } catch (e) { return ''; }
  })();

  if (!T || !T.on) { $('off').hidden = false; return; }

  function showOut() {
    $('in').hidden = true; $('out').hidden = false;
    var s = document.createElement('script');
    s.src = 'https://accounts.google.com/gsi/client'; s.async = true;
    s.onload = function () {
      google.accounts.id.initialize({ client_id: window.LF_TEACHER.googleClientId, callback: onGoogle, ux_mode: 'popup', auto_select: false });
      google.accounts.id.renderButton($('gbtn'), { theme: 'outline', size: 'large', text: 'signin_with', shape: 'pill', logo_alignment: 'left' });
    };
    s.onerror = function () { $('err').textContent = 'Google sign-in could not load. Check your internet, or turn off a blocker for accounts.google.com.'; };
    document.head.append(s);
  }

  function onGoogle(resp) {
    $('err').textContent = 'Signing in…';
    T.api('/auth/google', { method: 'POST', auth: false, body: { credential: resp.credential, news: $('news').checked } })
      .then(function (j) {
        T.saveSession({ token: j.token, teacher: j.teacher, admin: j.admin });
        if (next) { location.href = next; return; }
        $('err').textContent = ''; showIn();
      })
      .catch(function (e) { $('err').textContent = e.message; });
  }

  function showIn() {
    var s = T.session();
    $('out').hidden = true; $('in').hidden = false;
    $('who').textContent = s.teacher.name ? s.teacher.name + ' (' + s.teacher.email + ')' : s.teacher.email;
    $('news2').checked = !!s.teacher.news;
    T.api('/me').then(function (j) {
      T.saveSession({ token: s.token, teacher: j.teacher, admin: j.admin });
      $('news2').checked = !!j.teacher.news;
      if (j.admin) { $('admin').hidden = false; loadStats(); }
    }).catch(function (e) { if (e.status === 401) showOut(); });
    loadShares();
  }

  function loadShares() {
    T.api('/shares').then(function (j) {
      var box = $('shares');
      if (!j.shares.length) { box.innerHTML = '<p class="fine">No homework links yet. Open an exercise and press <b>Share as homework</b>.</p>'; return; }
      var rows = j.shares.map(function (s) {
        var link = s.url + (s.url.indexOf('?') < 0 ? '?' : '&') + 'h=' + s.code;
        return '<tr class="' + (s.active ? '' : 'off') + '"><td><a href="' + esc(link) + '" target="_blank" rel="noopener">' + esc(s.title) + '</a>' +
          '<small>' + esc(s.label || (s.kind === 'playlist' ? 'Playlist' : '')) + (s.active ? '' : ' · switched off') + '</small></td>' +
          '<td class="hide-s">' + day(s.created) + '</td><td class="num">' + s.sends + '</td>' +
          '<td><button class="mini" data-copy="' + esc(link) + '" type="button">Copy link</button>' +
          '<button class="mini" data-code="' + s.code + '" data-on="' + (s.active ? 0 : 1) + '" type="button">' + (s.active ? 'Switch off' : 'Switch on') + '</button></td></tr>';
      }).join('');
      box.innerHTML = '<table><thead><tr><th>Exercise</th><th class="hide-s">Shared</th><th class="num">Results</th><th></th></tr></thead><tbody>' + rows + '</tbody></table>';
    }).catch(function (e) { $('shares').innerHTML = '<p class="err">' + esc(e.message) + '</p>'; if (e.status === 401) showOut(); });
  }

  $('shares').addEventListener('click', function (ev) {
    var b = ev.target.closest('button'); if (!b) return;
    if (b.dataset.copy) {
      var done = function () { b.textContent = 'Copied'; setTimeout(function () { b.textContent = 'Copy link'; }, 1500); };
      if (navigator.clipboard) navigator.clipboard.writeText(b.dataset.copy).then(done, function () {}); else done();
    } else if (b.dataset.code) {
      b.disabled = true;
      T.api('/shares/' + b.dataset.code, { method: 'POST', body: { active: b.dataset.on === '1' } }).then(loadShares).catch(function (e) { b.disabled = false; b.textContent = e.message; });
    }
  });

  function loadStats() {
    T.api('/admin/stats').then(function (j) {
      var rows = j.teachers.map(function (t) {
        return '<tr><td>' + esc(t.name || '') + '<small>' + esc(t.email) + (t.news_ok ? ' · news OK' : '') + '</small></td><td class="hide-s">' + day(t.created_at) + '</td>' +
          '<td class="num">' + t.shares + '</td><td class="num">' + t.shares_used + '</td><td class="num">' + t.sends + '</td><td class="hide-s">' + day(t.last_share) + '</td></tr>';
      }).join('');
      $('stats').innerHTML = '<table><thead><tr><th>Teacher</th><th class="hide-s">Joined</th><th class="num">Links</th><th class="num">Used</th><th class="num">Results</th><th class="hide-s">Last link</th></tr></thead><tbody>' + rows + '</tbody></table>' +
        '<p class="fine">Links = homework links made. Used = links that got at least one result.</p>';
    }).catch(function () {});
  }

  $('news2').onchange = function () {
    var v = $('news2').checked;
    T.api('/me', { method: 'POST', body: { news: v } }).then(function (j) { var s = T.session(); s.teacher = j.teacher; T.saveSession(s); }).catch(function () { $('news2').checked = !v; });
  };
  $('signout').onclick = function () { T.signOut().then(function () { if (window.google && google.accounts) google.accounts.id.disableAutoSelect(); showOut(); }); };
  $('del').onclick = function () { $('delbox').hidden = false; $('delno').focus(); };
  $('delno').onclick = function () { $('delbox').hidden = true; };
  $('delyes').onclick = function () {
    $('delyes').disabled = true;
    T.api('/me', { method: 'DELETE' }).then(function () { T.saveSession(null); $('delbox').hidden = true; showOut(); $('err').textContent = 'Your account and all your homework links are deleted.'; })
      .catch(function (e) { $('delyes').disabled = false; $('delyes').textContent = e.message; });
  };

  if (T.signedIn()) showIn(); else showOut();
})();
