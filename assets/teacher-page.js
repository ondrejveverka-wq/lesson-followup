/* teacher.html: Google sign-in, the teacher's homework links, account settings (11 Dec 2026).
   Uses assets/teacher.js (window.lfTeacher) and Google's "Sign in with Google" button. */
(function () {
  'use strict';
  var T = window.lfTeacher;
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var day = function (t) { return t ? new Date(t * 1000).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' }) : ''; };
  var next = (function () {
    var n = new URLSearchParams(location.search).get('next') || '';
    try { var u = new URL(n, location.href); return u.origin === location.origin ? u.href : ''; } catch (e) { return ''; }
  })();

  if (!T || !T.on) { $('off').hidden = false; return; }

  function showOut() {
    $('in').hidden = true; $('out').hidden = false;
    var ac = document.querySelector('a.lf-acct'); if (ac) { ac.classList.remove('on'); ac.lastChild.textContent = 'Log in'; } /* session ended: the top-left button must not still show the name */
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
    tab('c', true); /* always land on My students, not My links, even before the server answers */
    $('news2').checked = !!s.teacher.news; $('results2').checked = s.teacher.emailResults !== false;
    T.api('/me').then(function (j) {
      T.saveSession({ token: s.token, teacher: j.teacher, admin: j.admin });
      $('news2').checked = !!j.teacher.news; $('results2').checked = j.teacher.emailResults !== false;
      $('tabs').hidden = false;
      if (j.admin) { try { localStorage.setItem('skipgc', 't'); } catch (e) {} /* a device where the owner is signed in is never counted (same switch as #toggle-goatcounter) */ $('tab-v').hidden = false; $('tab-a').hidden = false; loadStats(); }
      document.dispatchEvent(new CustomEvent('lf-teacher-in', { detail: { mode: j.teacher.mode || null, admin: !!j.admin } }));
    }).catch(function (e) {
      if (e.status === 401) { showOut(); return; }
      /* the account answer failed (slow network): still show the students from the saved session */
      $('tabs').hidden = false; document.dispatchEvent(new CustomEvent('lf-teacher-in', { detail: { mode: (s.teacher && s.teacher.mode) || null, admin: false } }));
    });
    loadShares();
  }

  function loadShares() {
    var nm = function (j, k) { var m = {}; (j[k] || []).forEach(function (x) { m[x.id] = x.name; }); return m; };
    Promise.all([T.api('/shares'), T.api('/groups').catch(function () { return {}; }), T.api('/students').catch(function () { return {}; })]).then(function (all) {
      var j = all[0], G = nm(all[1], 'groups'), S = nm(all[2], 'students'), box = $('shares');
      if (!j.shares.length) { $('totals').innerHTML = ''; $('sharesnote').hidden = true; box.innerHTML = '<p class="fine">No homework links yet. Open an exercise and press <b>Share as homework</b>.</p>'; return; }
      var opens = 0, sends = 0;
      j.shares.forEach(function (s) { opens += s.opens; sends += s.sends; });
      var scored = j.shares.filter(function (s) { return s.avgScore != null; });
      var avg = scored.length ? Math.round(scored.reduce(function (a, s) { return a + s.avgScore * s.sends; }, 0) / scored.reduce(function (a, s) { return a + s.sends; }, 0)) : null;
      $('totals').innerHTML = '<div class="tot"><div><b>' + j.shares.length + '</b><span>links shared</span></div><div><b>' + opens + '</b><span>opened</span></div><div><b>' + sends + '</b><span>results</span></div><div><b>' + (avg == null ? '–' : avg + '%') + '</b><span>average score</span></div></div>';
      $('sharesnote').hidden = false;
      var rows = j.shares.map(function (s) {
        var link = s.url + (s.url.indexOf('?') < 0 ? '?' : '&') + 'h=' + s.code;
        var last = Math.max(s.lastSend || 0, s.lastOpen || 0);
        return '<tr class="' + (s.active ? '' : 'off') + '"><td><a href="' + esc(link) + '" target="_blank" rel="noopener">' + esc(s.title) + '</a>' +
          '<small><b>' + (s.student ? 'for ' + esc(S[s.student] || 'a student') : s.group ? 'for ' + esc(G[s.group] || 'a group') : 'anyone with the link') + '</b>' + [s.label ? esc(s.label) : '', 'given ' + day(s.created), last ? 'last used ' + day(last) : 'not opened yet', s.active ? '' : 'switched off'].filter(Boolean).map(function (x) { return ' · ' + x; }).join('') + '</small></td>' +
          '<td class="num hide-s">' + s.opens + '</td><td class="num">' + s.sends + '</td><td class="num hide-s">' + (s.avgScore == null ? '–' : s.avgScore + '%') + '</td>' +
          '<td class="lact"><button class="mini" data-copy="' + esc(link) + '" type="button">Copy link</button>' +
          '<button class="mini" data-code="' + s.code + '" data-on="' + (s.active ? 0 : 1) + '" type="button">' + (s.active ? 'Take back' : 'Give again') + '</button></td></tr>';
      }).join('');
      box.innerHTML = '<table><thead><tr><th>Homework</th><th class="num hide-s">Opened</th><th class="num">Results</th><th class="num hide-s">Avg score</th><th><span class="vh">Actions</span></th></tr></thead><tbody>' + rows + '</tbody></table>';
    }).catch(function (e) { $('shares').innerHTML = '<p class="err">' + esc(e.message) + '</p>'; if (e.status === 401) showOut(); });
  }

  $('shares').addEventListener('click', function (ev) {
    var b = ev.target.closest('button'); if (!b) return;
    if (b.dataset.copy) {
      var done = function () { b.textContent = 'Copied'; setTimeout(function () { b.textContent = 'Copy link'; }, 1500); };
      if (navigator.clipboard) navigator.clipboard.writeText(b.dataset.copy).then(done, function () {}); else done();
    } else if (b.dataset.code) {
      if (b.dataset.on === '0' && b.dataset.sure !== '1') { b.dataset.sure = '1'; b.textContent = 'Take back? Press again'; setTimeout(function () { if (b.isConnected && !b.disabled) { b.dataset.sure = ''; b.textContent = 'Take back'; } }, 5000); return; }
      b.disabled = true;
      T.api('/shares/' + b.dataset.code, { method: 'POST', body: { active: b.dataset.on === '1' } }).then(loadShares).catch(function (e) { b.disabled = false; b.textContent = e.message; });
    }
  });

  var newsEmails = [];
  function tab(which, quiet) {
    $('tab-links').hidden = which !== 'l'; $('tab-class').hidden = which !== 'c'; $('admin').hidden = which !== 'a'; $('visits').hidden = which !== 'v';
    ['l', 'c', 'a', 'v'].forEach(function (k) { $('tab-' + k).className = 'tbtn ' + (k === which ? 'go' : 'gh'); });
    if (which === 'c' && !quiet && window.lfClassUI) window.lfClassUI.open();
  }
  $('tab-c').onclick = function () { tab('c'); };
  $('tab-l').onclick = function () { tab('l'); };
  $('tab-a').onclick = function () { tab('a'); };
  $('tab-v').onclick = function () { tab('v'); if (window.lfVisits) window.lfVisits.open(); };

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
  $('results2').onchange = function () {
    var v = $('results2').checked;
    T.api('/me', { method: 'POST', body: { emailResults: v } }).then(function (j) { var s = T.session(); s.teacher = j.teacher; T.saveSession(s); }).catch(function (e) { $('results2').checked = !v; alert(e.message); });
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
