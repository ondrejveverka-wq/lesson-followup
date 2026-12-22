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

  function applyHelp() {
    var hid = false; try { hid = localStorage.getItem('lf-teacher-help') === 'off'; } catch (e) {}
    $('helpbox').hidden = hid; $('mini').hidden = !hid;
  }
  function setHelp(off) { try { if (off) localStorage.setItem('lf-teacher-help', 'off'); else localStorage.removeItem('lf-teacher-help'); } catch (e) {} applyHelp(); }

  function showIn() {
    var s = T.session();
    $('out').hidden = true; $('in').hidden = false;
    $('who').textContent = s.teacher.name ? s.teacher.name + ' (' + s.teacher.email + ')' : s.teacher.email;
    $('who2').textContent = $('who').textContent;
    applyHelp();
    $('news2').checked = !!s.teacher.news;
    T.api('/me').then(function (j) {
      T.saveSession({ token: s.token, teacher: j.teacher, admin: j.admin });
      $('news2').checked = !!j.teacher.news;
      $('tabs').hidden = false;
      if (j.admin) { $('tab-a').hidden = false; loadStats(); }
      document.dispatchEvent(new CustomEvent('lf-teacher-in', { detail: { mode: j.teacher.mode || null, admin: !!j.admin } }));
    }).catch(function (e) { if (e.status === 401) showOut(); });
  }

  var newsEmails = [];
  function tab(which) {
    $('tab-class').hidden = which !== 'c'; $('admin').hidden = which !== 'a';
    ['c', 'a'].forEach(function (k) { $('tab-' + k).className = 'tbtn ' + (k === which ? 'go' : 'gh'); });
    if (which === 'c' && window.lfClassUI) window.lfClassUI.open();
  }
  $('tab-c').onclick = function () { tab('c'); };
  $('tab-a').onclick = function () { tab('a'); };

  function loadStats() {
    T.api('/admin/stats').then(function (j) {
      var tr = j.tracked;
      var sum = function (k) { return j.teachers.reduce(function (n, t) { return n + (t[k] || 0); }, 0); };
      var tile = function (n, l) { return '<div class="tbox" style="flex:1;min-width:120px;text-align:center"><b style="font-size:26px">' + n + '</b><br><small>' + l + '</small></div>'; };
      var rows = j.teachers.map(function (t) {
        return '<tr><td>' + esc(t.name || '') + '<small>' + esc(t.email) + (t.news_ok ? ' · news OK' : '') + '</small></td><td class="hide-s">' + day(t.created_at) + '</td>' +
          '<td class="num">' + t.shares + '</td>' +
          (tr ? '<td class="num">' + t.students_opened + '</td><td class="num">' + t.students_sent + '</td>' : '<td class="num">' + t.opens + '</td><td class="num">–</td>') +
          '<td class="num">' + t.sends + '</td>' +
          (tr ? '<td class="num hide-s">' + t.own_opens + ' <small>(' + t.own_opens_7d + ' this week)</small></td><td class="num hide-s">' + t.own_done + '</td>' : '') +
          '<td class="hide-s">' + day(t.last_share) + '</td></tr>';
      }).join('');
      $('stats').innerHTML = '<div class="row" style="gap:10px;flex-wrap:wrap">' + tile(j.teachers.length, 'teachers') + tile(sum('shares'), 'links shared') + tile(tr ? sum('students_opened') : sum('opens'), 'students opened') + tile(sum('sends'), 'results sent') + '</div>' +
        '<table><thead><tr><th>Teacher</th><th class="hide-s">Joined</th><th class="num">Links</th><th class="num">Students opened</th>' + (tr ? '<th class="num">Students sent</th>' : '<th class="num">Students sent</th>') + '<th class="num">Results sent</th>' +
        (tr ? '<th class="num hide-s">Exercises they opened</th><th class="num hide-s">They finished</th>' : '') + '<th class="hide-s">Last link</th></tr></thead><tbody>' + rows + '</tbody></table>' +
        '<p class="fine">Links = homework links made. Students opened = different students (devices) who opened a link, each counted once; your own opens when signed in are left out. Students sent = different students who pressed Send. Results sent = every Send (a student can send twice). Exercises they opened / finished = what the teacher did themselves while signed in.' +
        (tr ? ' Exact counting started 21 Dec 2026; older links were counted once per device per day.' : ' (Exact counting is not switched on yet: the database step is missing, so "opened" is the old rough count.)') + '</p>';
      newsEmails = j.teachers.filter(function (t) { return t.news_ok; }).map(function (t) { return t.email; });
      $('copynews').textContent = 'Copy e-mails of teachers who want news (' + newsEmails.length + ')';
    }).catch(function () {});
  }

  $('copynews').onclick = function () {
    var b = $('copynews'), t = newsEmails.join(', '), n = b.textContent;
    var done = function () { b.textContent = 'Copied ' + newsEmails.length + ' e-mails'; setTimeout(function () { b.textContent = n; }, 1800); };
    if (navigator.clipboard) navigator.clipboard.writeText(t).then(done, function () {}); else done();
  };
  $('news2').onchange = function () {
    var v = $('news2').checked;
    T.api('/me', { method: 'POST', body: { news: v } }).then(function (j) { var s = T.session(); s.teacher = j.teacher; T.saveSession(s); }).catch(function () { $('news2').checked = !v; });
  };
  $('closehelp').onclick = function () { setHelp(true); };
  $('showhelp').onclick = function (e) { e.preventDefault(); setHelp(false); };
  $('signout2').onclick = function (e) { e.preventDefault(); $('signout').onclick(); };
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
