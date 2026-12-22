/* Teacher page: mode choice, classes and students, and the morning view (who did the homework, who did not, what was missed).
   Needs assets/teacher.js (window.lfTeacher). Everything here talks to the teacher server; students have no accounts. */
(function () {
  'use strict';
  var T = window.lfTeacher;
  if (!T) return;
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var api = T.api;

  var st = { mode: null, groups: [], shares: [], students: [], group: '', share: '', q: '', board: null, openStudent: '', detail: null, busy: '' };

  function setMode(mode) {
    st.mode = mode;
    var b = $('tab-c'); if (b) b.textContent = mode === 'school' ? 'Classes' : 'Students';
    $('modebox').hidden = !!mode;
  }

  /* ---------- first sign-in: which kind of teacher ---------- */
  function chooseMode(m) {
    api('/me', { method: 'POST', body: { mode: m } }).then(function (j) {
      var s = T.session(); if (s) { s.teacher = j.teacher; T.saveSession(s); }
      setMode(j.teacher.mode);
      $('tabs').hidden = false; $('tab-c').click();
    }).catch(function (e) { $('modeerr').textContent = e.message; });
  }
  $('mode-private').onclick = function () { chooseMode('private'); };
  $('mode-school').onclick = function () { chooseMode('school'); };

  document.addEventListener('lf-teacher-in', function (ev) { setMode((ev.detail && ev.detail.mode) || null); });

  /* ---------- loading ---------- */
  function loadAll() {
    return Promise.all([api('/groups'), api('/students'), api('/shares')]).then(function (r) {
      st.groups = r[0].groups; st.students = r[1].students; st.shares = r[2].shares;
      if (st.mode === 'school' && !st.group && st.groups.length) st.group = st.groups[0].id;
      if (st.group && !st.groups.some(function (g) { return g.id === st.group; })) st.group = st.groups.length ? st.groups[0].id : '';
      return pickShare();
    });
  }
  function sharesForView() {
    return st.shares.filter(function (s) { return st.group ? s.group === st.group : true; });
  }
  function pickShare() {
    var list = sharesForView();
    if (!list.some(function (s) { return s.code === st.share; })) st.share = list.length ? list[0].code : '';
    st.board = null;
    if (!st.share) return Promise.resolve();
    return api('/board?code=' + st.share).then(function (b) { st.board = b; }).catch(function () { st.board = null; });
  }
  function open() {
    if (st.mode !== 'school' && window.lfStudentsUI) { window.lfStudentsUI.open(); return; }
    loadAll().then(draw).catch(function (e) { $('classapp').innerHTML = '<p class="err">' + esc(e.message) + '</p>'; }); }

  /* ---------- drawing ---------- */
  function ago(t) { if (!t) return ''; var d = Math.floor((Date.now() / 1000 - t) / 86400); return d <= 0 ? 'today' : d === 1 ? 'yesterday' : d + ' days ago'; }
  function mmss(s) { return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); }
  function groupName(id) { var g = st.groups.filter(function (x) { return x.id === id; })[0]; return g ? g.name : ''; }

  function draw() {
    var school = st.mode === 'school';
    var h = '<p class="tbox" style="margin:0 0 14px;padding:12px 16px"><b>School mode is in beta.</b> It works, but it is still being tested, so tell Ondřej what is missing or confusing. <a href="#" id="swmode2">Switch to private mode</a></p>';
    /* class / group picker */
    h += '<div class="row" style="gap:10px;align-items:center;flex-wrap:wrap">';
    h += '<label class="fine" for="cg">' + (school ? 'Class' : 'Group') + '</label><select id="cg" class="tsel">';
    if (!school) h += '<option value="">All my students</option>';
    st.groups.forEach(function (g) { h += '<option value="' + g.id + '"' + (g.id === st.group ? ' selected' : '') + '>' + esc(g.name) + ' (' + g.n + ')</option>'; });
    h += '</select>';
    h += '<input id="newg" type="text" class="tin" maxlength="60" placeholder="' + (school ? 'New class, e.g. 3.B' : 'New group (optional), e.g. Pardubice B1') + '"><button class="tbtn gh" id="addg" type="button">Add</button>';
    h += '</div>';
    if (school && !st.groups.length) h += '<p class="fine">Start by making your first class. Then paste the names of your students.</p>';

    /* morning view */
    h += '<h2 class="h-sub">Who did the homework</h2>';
    var list = sharesForView();
    if (!list.length) {
      h += '<p class="fine">No homework links for ' + (st.group ? 'this ' + (school ? 'class' : 'group') : 'you') + ' yet. Open an exercise, press <b>Share as homework</b> and choose ' + (st.group ? esc(groupName(st.group)) : 'a class') + '.</p>';
    } else {
      h += '<div class="row" style="gap:10px;align-items:center;flex-wrap:wrap"><label class="fine" for="hs">Homework</label><select id="hs" class="tsel">';
      list.forEach(function (s) { h += '<option value="' + s.code + '"' + (s.code === st.share ? ' selected' : '') + '>' + esc(s.title) + ' · ' + new Date(s.created * 1000).toLocaleDateString() + '</option>'; });
      h += '</select></div>';
      h += board();
    }

    /* students */
    h += '<h2 class="h-sub">' + (school ? 'Students in this class' : 'My students') + '</h2>';
    h += '<div class="row" style="gap:10px;align-items:center;flex-wrap:wrap"><input id="sq" type="text" class="tin" placeholder="Search a name or group" value="' + esc(st.q) + '" maxlength="60"></div>';
    h += studentList();
    h += '<details class="tbox" style="margin-top:12px"' + (st.students.length ? '' : ' open') + '><summary><b>Add students</b></summary>' +
      '<p class="fine">One name per line. First name and the first letter of the surname is enough, like <i>Honza K.</i> Students pick their name from this list, so no one has to type or make an account.</p>' +
      '<textarea id="names" rows="6" class="tin" style="width:100%;box-sizing:border-box" placeholder="Honza K.\nEva N.\nPetr S." maxlength="12000"></textarea>' +
      '<div class="row"><button class="tbtn go" id="addn" type="button">Add to ' + (st.group ? esc(groupName(st.group)) : 'my list') + '</button><span class="err" id="adderr"></span></div></details>';

    /* footer */
    h += '<p class="fine" style="margin-top:18px">Results are kept for 90 days and then deleted; the names stay until you delete them. ' +
      (st.group ? '<a href="#" id="renameg">Rename this ' + (school ? 'class' : 'group') + '</a> · <a href="#" id="delg">Delete it with its students</a> · ' : '') +
      'Mode: ' + (school ? 'school (classes, beta)' : 'private (my own students)') + ' · <a href="#" id="swmode">switch to ' + (school ? 'private' : 'school') + '</a></p>';
    $('classapp').innerHTML = h;
    wire();
  }

  function board() {
    var b = st.board; if (!b) return '<p class="fine">Loading…</p>';
    var school = st.mode === 'school';
    var rows = b.rows.slice().sort(function (a, c) { return (a.done - c.done) || a.name.localeCompare(c.name); });
    var h = '<p class="hello" style="margin:10px 0 4px"><b>' + b.done + '</b> of <b>' + b.total + '</b> did it' + (b.share.avgScore != null ? ' · average ' + b.share.avgScore + '%' : '') + '</p>';
    if (!b.group) h += '<p class="fine">This link has no class, so you only see students who sent a result. Choose a class in the share dialog to also see who did <i>not</i> do it.</p>';
    h += '<table><thead><tr><th>Name</th><th>Done</th><th class="num">Score</th><th class="num hide-s">Time</th><th class="hide-s">When</th></tr></thead><tbody>';
    rows.forEach(function (r) {
      var open = st.openStudent === r.id;
      h += '<tr class="brow" data-sid="' + r.id + '" style="cursor:pointer"><td>' + esc(r.name) + (r.outside ? '<small>not in this class</small>' : '') + '</td>' +
        '<td>' + (r.done ? '<b style="color:#1d7a3c">✓</b>' + (r.attempts > 1 ? ' <small style="display:inline">(' + r.attempts + ' tries)</small>' : '') : '<b style="color:#B3261E">✗ not yet</b>') + '</td>' +
        '<td class="num">' + (r.done ? r.right + '/' + r.total : '') + '</td><td class="num hide-s">' + (r.done ? mmss(r.secs) : '') + '</td><td class="hide-s">' + (r.done ? ago(r.at) : '') + '</td></tr>';
      if (open && r.done) h += '<tr><td colspan="5"><small style="display:block">Mistakes:</small>' + (r.mistakes.length ? '<ol style="margin:4px 0 0 18px;padding:0">' + r.mistakes.map(function (m) { return '<li>' + esc(m) + '</li>'; }).join('') + '</ol>' : 'none listed') + '</td></tr>';
    });
    h += '</tbody></table>';
    h += '<div class="row" style="margin-top:10px"><button class="tbtn gh" id="copymiss" type="button">Copy names of who did not do it</button><button class="tbtn gh" id="csv" type="button">Download as spreadsheet (CSV)</button></div>';
    if (b.missed.length) {
      h += '<h3 style="margin:18px 0 4px;font-size:17px">Most missed</h3><ol style="margin:0 0 0 18px;padding:0">' +
        b.missed.map(function (m) { return '<li>' + esc(m.q) + ' <small style="display:inline">· ' + m.n + ' of ' + b.done + ' students</small></li>'; }).join('') + '</ol>';
    } else if (b.done) h += '<p class="fine">No mistakes were listed for this homework.</p>';
    return h;
  }

  function studentList() {
    var q = st.q.trim().toLowerCase();
    var list = st.students.filter(function (s) {
      if (st.group && s.group_id !== st.group) return false;
      if (!q) return true;
      return s.name.toLowerCase().indexOf(q) >= 0 || groupName(s.group_id).toLowerCase().indexOf(q) >= 0;
    });
    if (!list.length) return '<p class="fine">' + (st.students.length ? 'No one matches.' : 'No students yet.') + '</p>';
    var h = '<table><thead><tr><th>Name</th>' + (st.group ? '' : '<th class="hide-s">Group</th>') + '<th class="num">Done</th><th class="hide-s">Last</th><th></th></tr></thead><tbody>';
    list.slice(0, 400).forEach(function (s) {
      h += '<tr><td><a href="#" class="sname" data-sid="' + s.id + '">' + esc(s.name) + '</a></td>' + (st.group ? '' : '<td class="hide-s">' + esc(groupName(s.group_id)) + '</td>') +
        '<td class="num">' + s.done + '</td><td class="hide-s">' + ago(s.last_at) + '</td><td class="num"><a href="#" class="sedit" data-sid="' + s.id + '">Edit</a></td></tr>';
      if (st.detail && st.detail.student.id === s.id) {
        h += '<tr><td colspan="5">' + (st.detail.results.length ? st.detail.results.map(function (r) {
          return '<div style="margin:0 0 8px"><b>' + esc(r.title) + '</b> · ' + r.right_n + '/' + r.total + ' · ' + ago(r.at) + (r.mistakes.length ? '<small style="display:block">Mistakes: ' + r.mistakes.map(esc).join(' · ') + '</small>' : '') + '</div>';
        }).join('') : '<small>No results in the last 90 days.</small>') + '</td></tr>';
      }
    });
    return h + '</tbody></table>' + (list.length > 400 ? '<p class="fine">Showing 400. Search to narrow it.</p>' : '');
  }

  /* ---------- actions ---------- */
  function wire() {
    var app = $('classapp');
    var on = function (id, fn) { var e = $(id); if (e) e.onclick = fn; };
    var cg = $('cg'); if (cg) cg.onchange = function () { st.group = cg.value; st.detail = null; pickShare().then(draw); };
    var hs = $('hs'); if (hs) hs.onchange = function () { st.share = hs.value; st.openStudent = ''; api('/board?code=' + st.share).then(function (b) { st.board = b; draw(); }); };
    on('addg', function () {
      var n = $('newg').value.trim(); if (!n) { $('newg').focus(); return; }
      api('/groups', { method: 'POST', body: { name: n } }).then(function (j) { st.group = j.group.id; return loadAll(); }).then(draw).catch(function (e) { alert(e.message); });
    });
    on('addn', function () {
      var v = $('names').value; if (!v.trim()) { $('names').focus(); return; }
      $('addn').disabled = true;
      api('/students', { method: 'POST', body: { names: v, group: st.group || undefined } }).then(function () { return loadAll(); }).then(draw).catch(function (e) { $('addn').disabled = false; $('adderr').textContent = e.message; });
    });
    var sq = $('sq'); if (sq) sq.oninput = function () { st.q = sq.value; var pos = sq.selectionStart; draw(); var n = $('sq'); n.focus(); n.setSelectionRange(pos, pos); };
    app.querySelectorAll('.brow').forEach(function (tr) { tr.onclick = function () { st.openStudent = st.openStudent === tr.dataset.sid ? '' : tr.dataset.sid; draw(); }; });
    app.querySelectorAll('.sname').forEach(function (a) { a.onclick = function (e) { e.preventDefault(); if (st.detail && st.detail.student.id === a.dataset.sid) { st.detail = null; draw(); return; } api('/students/' + a.dataset.sid + '/results').then(function (j) { st.detail = j; draw(); }); }; });
    app.querySelectorAll('.sedit').forEach(function (a) { a.onclick = function (e) { e.preventDefault(); editStudent(a.dataset.sid); }; });
    on('copymiss', function () {
      var t = st.board.rows.filter(function (r) { return !r.done; }).map(function (r) { return r.name; }).join('\n');
      var b = $('copymiss'), n = b.textContent;
      var done = function () { b.textContent = 'Copied'; setTimeout(function () { b.textContent = n; }, 1500); };
      if (navigator.clipboard) navigator.clipboard.writeText(t || '(everyone did it)').then(done, function () {}); else done();
    });
    on('csv', csv);
    on('renameg', function (e) { e.preventDefault(); var n = prompt('New name', groupName(st.group)); if (n && n.trim()) api('/groups/' + st.group, { method: 'POST', body: { name: n } }).then(loadAll).then(draw); });
    on('delg', function (e) {
      e.preventDefault();
      if (!confirm('Delete ' + groupName(st.group) + ' with all its students and their results? This cannot be undone.')) return;
      api('/groups/' + st.group, { method: 'DELETE' }).then(function () { st.group = ''; return loadAll(); }).then(draw);
    });
    on('swmode2', function (e) { var s = $('swmode'); if (s) s.onclick(e); });
    on('swmode', function (e) {
      e.preventDefault();
      var m = st.mode === 'school' ? 'private' : 'school';
      api('/me', { method: 'POST', body: { mode: m } }).then(function (j) { var s = T.session(); if (s) { s.teacher = j.teacher; T.saveSession(s); } setMode(j.teacher.mode); st.group = ''; open(); });
    });
  }

  function editStudent(id) {
    var s = st.students.filter(function (x) { return x.id === id; })[0]; if (!s) return;
    var n = prompt('Name (leave as it is, or type the corrected name). Type DELETE to remove this student and their results.', s.name);
    if (n == null) return;
    n = n.trim();
    if (n === 'DELETE') { api('/students/' + id, { method: 'DELETE' }).then(loadAll).then(draw); return; }
    if (!n || n === s.name) { moveOrMerge(s); return; }
    api('/students/' + id, { method: 'POST', body: { name: n } }).then(loadAll).then(draw).then(function () { }).catch(function (e) { alert(e.message); });
  }
  /* a second step for the rare cases: move to another class, or merge two spellings of one student */
  function moveOrMerge(s) {
    var others = st.students.filter(function (x) { return x.id !== s.id; });
    var txt = prompt('Merge with another student? Type the exact name of the student to keep (this one is removed, their results move over). Or leave empty to cancel.', '');
    if (!txt) return;
    var keep = others.filter(function (x) { return x.name.toLowerCase() === txt.trim().toLowerCase(); })[0];
    if (!keep) { alert('No student with that exact name.'); return; }
    api('/students/' + s.id + '/merge', { method: 'POST', body: { into: keep.id } }).then(loadAll).then(draw).catch(function (e) { alert(e.message); });
  }

  function csv() {
    var b = st.board; if (!b) return;
    var q = function (x) { return '"' + String(x == null ? '' : x).replace(/"/g, '""') + '"'; };
    var lines = [['Name', 'Done', 'Right', 'Total', 'Percent', 'Seconds', 'Tries', 'Date'].map(q).join(',')];
    b.rows.forEach(function (r) { lines.push([r.name, r.done ? 'yes' : 'no', r.right, r.total, r.done ? Math.round(100 * r.right / r.total) : '', r.secs, r.attempts || '', r.at ? new Date(r.at * 1000).toISOString().slice(0, 10) : ''].map(q).join(',')); });
    var blob = new Blob(['\ufeff' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8' });
    var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'homework-' + (b.share.code || 'results') + '.csv';
    document.body.append(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
  }

  window.lfClassUI = { open: open };
})();
