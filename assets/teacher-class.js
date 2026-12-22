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
    var b = $('tab-c'); if (b) b.textContent = mode === 'school' ? 'Classes (beta)' : 'My students';
    $('modebox').hidden = !!mode;
  }

  /* ---------- first sign-in: which kind of teacher ---------- */
  function chooseMode(m) {
    api('/me', { method: 'POST', body: { mode: m } }).then(function (j) {
      var s = T.session(); if (s) { s.teacher = j.teacher; T.saveSession(s); }
      setMode(j.teacher.mode);
      if (m === 'school') { document.getElementById('tab-c').click(); }
    }).catch(function (e) { $('modeerr').textContent = e.message; });
  }
  $('mode-private').onclick = function () { chooseMode('private'); };
  $('mode-school').onclick = function () { chooseMode('school'); };

  document.addEventListener('lf-teacher-in', function (ev) { setMode((ev.detail && ev.detail.mode) || null); if ($('tab-c')) $('tab-c').click(); });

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
  function open() { if (st.mode !== 'school') { privOpen(); return; } loadAll().then(draw).catch(function (e) { $('classapp').innerHTML = '<p class="err">' + esc(e.message) + '</p>'; }); }

  /* ---------- drawing ---------- */
  function agoP(t) { if (!t) return ''; var m = Math.floor((Date.now() / 1000 - t) / 60); return m < 1 ? 'just now' : m < 60 ? m + (m === 1 ? ' minute ago' : ' minutes ago') : m < 1440 ? Math.floor(m / 60) + (m < 120 ? ' hour ago' : ' hours ago') : ago(t); }
  function ago(t) { if (!t) return ''; var d = Math.floor((Date.now() / 1000 - t) / 86400); return d <= 0 ? 'today' : d === 1 ? 'yesterday' : d + ' days ago'; }
  function mmss(s) { return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); }
  function groupName(id) { var g = st.groups.filter(function (x) { return x.id === id; })[0]; return g ? g.name : ''; }

  function draw() {
    var school = st.mode === 'school';
    var h = '<p class="fine" style="background:#FFF3C4;padding:8px 12px;border-radius:10px"><b>Beta:</b> classes for schools are still being tried out. Private mode is the finished part.</p>';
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
      'Mode: school (beta)' + ' · <a href="#" id="swmode">switch to private</a></p>';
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
    on('swmode', function (e) {
      e.preventDefault();
      var m = st.mode === 'school' ? 'private' : 'school';
      api('/me', { method: 'POST', body: { mode: m } }).then(function (j) { var s = T.session(); if (s) { s.teacher = j.teacher; T.saveSession(s); } setMode(j.teacher.mode); st.group = ''; return loadAll(); }).then(draw);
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

  /* =====================================================================
     PRIVATE MODE: one table of my students, set up like a Notion table.
     Search, filter by group, sort, export to Excel. Columns: name, group, note,
     homework for this week (with status) and done exercises. Click a row: pop-up.
     ===================================================================== */
  var pv = { d: null, q: '', group: '', filt: 'all', sort: 'name', adding: false, modal: '', hist: null };
  var WEEK = 7 * 86400;

  function privOpen() {
    return api('/overview').then(function (d) { pv.d = d; privDraw(); }).catch(function (e) { $('classapp').innerHTML = '<p class="err">' + esc(e.message) + '</p>'; });
  }
  function pgName(id) { var g = pv.d.groups.filter(function (x) { return x.id === id; })[0]; return g ? g.name : ''; }
  function plain(x) { try { return String(x || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); } catch (e) { return String(x || '').toLowerCase(); } }

  /* the homework this student was given in the last 7 days (from the newest homework links) */
  function weekHw(r) {
    var since = Date.now() / 1000 - WEEK, out = [];
    pv.d.cols.forEach(function (c) {
      if (c.created < since) return;
      var x = r.cells[c.code]; if (!x || !x.assigned) return;
      out.push({ title: c.title, url: c.url, code: c.code, done: !!x.status, status: x.status });
    });
    return out;
  }
  function exLink(url, title) { return /^https:\/\/(www\.)?lessonfollowup\.com\//.test(url || '') || /^http:\/\/localhost[:/]/.test(url || '') ? '<a href="' + esc(url) + '" target="_blank" rel="noopener" class="exl" title="Open this exercise">' + esc(title) + ' ↗</a>' : esc(title); }
  function waiting(r) { return weekHw(r).filter(function (h) { return !h.done; }).length; }

  function privRows() {
    var q = plain(pv.q.trim());
    var rows = pv.d.students.filter(function (r) {
      if (pv.group === 'none' ? r.group_id : pv.group && r.group_id !== pv.group) return false;
      if (pv.filt === 'waiting' && !waiting(r)) return false;
      if (pv.filt === 'done' && !(weekHw(r).length && !waiting(r))) return false;
      if (pv.filt === 'none' && weekHw(r).length) return false;
      if (!q) return true;
      return plain(r.name + ' ' + (r.nick || '') + ' ' + pgName(r.group_id) + ' ' + (r.note || '')).indexOf(q) >= 0;
    });
    var cmp = {
      name: function (a, b) { return a.name.localeCompare(b.name); },
      waiting: function (a, b) { return waiting(b) - waiting(a) || a.name.localeCompare(b.name); },
      done: function (a, b) { return b.done - a.done || a.name.localeCompare(b.name); },
      group: function (a, b) { return pgName(a.group_id).localeCompare(pgName(b.group_id)) || a.name.localeCompare(b.name); },
      last: function (a, b) { return (b.last_at || 0) - (a.last_at || 0); }
    }[pv.sort] || null;
    if (cmp) rows.sort(cmp);
    return rows;
  }

  function privDraw() {
    var d = pv.d, h = '';
    if (!d.students.length && !pv.adding) {
      $('classapp').innerHTML = '<div class="tbox" style="text-align:center;padding:28px 18px"><p class="hello" style="margin:0 0 6px">Your students will be here</p>' +
        '<p class="fine" style="margin:0 0 14px">Add the people you teach once. Then you can give them homework and see who did it and who did not.</p>' +
        '<button class="tbtn go" id="p-add0" type="button">+ Add my first student</button></div>';
      $('p-add0').onclick = function () { pv.adding = true; privDraw(); };
      return;
    }
    var rows = privRows();
    h += '<div class="row" style="gap:10px;align-items:flex-end;flex-wrap:wrap">';
    h += '<label class="plab" style="flex:1;min-width:140px">Search<input id="p-q" type="search" class="tin" placeholder="Search…" maxlength="60" value="' + esc(pv.q) + '"></label>';
    h += '<label class="plab" style="width:150px">Group<select id="p-g" class="tsel"><option value="">All groups</option>';
    d.groups.forEach(function (g) { h += '<option value="' + g.id + '"' + (pv.group === g.id ? ' selected' : '') + '>' + esc(g.name) + ' (' + g.n + ')</option>'; });
    h += '<option value="none"' + (pv.group === 'none' ? ' selected' : '') + '>No group</option></select></label>';
    h += '<label class="plab" style="width:135px">Show<select id="p-f" class="tsel"><option value="all">Everyone</option><option value="waiting"' + (pv.filt === 'waiting' ? ' selected' : '') + '>Homework not done</option><option value="done"' + (pv.filt === 'done' ? ' selected' : '') + '>Homework done</option><option value="none"' + (pv.filt === 'none' ? ' selected' : '') + '>Nothing given this week</option></select></label>';
    h += '<label class="plab" style="width:175px">Sort by<select id="p-s" class="tsel">' + [['name', 'Name A–Z'], ['waiting', 'Most homework waiting'], ['done', 'Most exercises done'], ['group', 'Group'], ['last', 'Last active']].map(function (o) { return '<option value="' + o[0] + '"' + (pv.sort === o[0] ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') + '</select></label>';
    h += '<span class="fine" style="white-space:nowrap">' + rows.length + ' students</span>';
    h += '<button class="tbtn gh" id="p-csv" type="button">Export to Excel</button><button class="tbtn go" id="p-add" type="button">+ Add student</button></div>';
    if (pv.adding) h += privAddForm();
    if (!d.cols.length) h += '<p class="fine" style="margin-top:10px">No homework yet. Open an exercise, press <b>Share as homework</b> and choose a student or a group.</p>';
    h += '<div class="pcard"><table class="ptab"><thead><tr><th>Name</th><th class="hide-s">Group</th><th class="hide-s">Note <small style="display:inline;font-weight:400">(click to edit)</small></th><th>Homework for this week</th><th class="hide-s">Done exercises</th></tr></thead><tbody>';
    if (!rows.length) h += '<tr><td colspan="5" class="fine">No student matches.</td></tr>';
    rows.slice(0, 500).forEach(function (r) {
      var hw = weekHw(r), cell = '';
      hw.forEach(function (x) { cell += '<div style="display:flex;gap:6px;align-items:baseline"><span aria-hidden="true" style="color:' + (x.done ? '#1d7a3c' : '#B3261E') + '">●</span><span>' + exLink(x.url, x.title) + ' · <b>' + (x.done ? 'done ' + x.status.right + '/' + x.status.total : 'not yet') + '</b>' + (x.done ? ' <small style="display:inline">' + agoP(x.status.at) + '</small>' : '') + '</span></div>'; });
      if (!hw.length) cell = '<span class="fine">nothing this week</span>';
      h += '<tr class="prow" data-id="' + r.id + '" style="cursor:pointer"><td><b>' + esc(r.name) + '</b>' + (r.nick ? '<small>' + esc(r.nick) + '</small>' : '') + '</td>' +
        '<td class="hide-s">' + esc(pgName(r.group_id)) + '</td><td class="hide-s pnote" data-id="' + r.id + '" style="cursor:text" title="Click to edit the note">' + (r.note ? esc(r.note.slice(0, 80)) : '<span class="fine">+ note</span>') + '</td>' +
        '<td>' + cell + '</td><td class="hide-s"><b>' + r.done + '</b> ' + (r.done === 1 ? 'exercise' : 'exercises') + (r.last_at ? '<small>last: ' + ago(r.last_at) + '</small>' : '') + '</td></tr>';
    });
    h += '</tbody></table></div>' + (rows.length > 500 ? '<p class="fine">Showing 500. Search to narrow it.</p>' : '');
    h += '<p class="fine" style="margin-top:14px">Results are kept for 90 days and then deleted; students and notes stay until you delete them. Mode: private · <a href="#" id="p-sw">switch to school (beta)</a></p>';
    if (pv.modal) h += privModal();
    $('classapp').innerHTML = h;
    privWire();
  }

  function groupOptions() { return '<datalist id="p-gl">' + pv.d.groups.map(function (g) { return '<option value="' + esc(g.name) + '">'; }).join('') + '</datalist>'; }
  function privAddForm() {
    return '<div class="tbox" style="margin-top:12px"><p class="hello" style="margin:0 0 8px">Add a student</p>' +
      '<div class="row" style="gap:10px;flex-wrap:wrap"><input id="a-n" class="tin" type="text" placeholder="Name (e.g. Tomáš N.)" maxlength="60" aria-label="Name"><input id="a-k" class="tin" type="text" placeholder="Nickname (optional)" maxlength="60" aria-label="Nickname"><input id="a-g" class="tin" type="text" list="p-gl" placeholder="Group (optional)" maxlength="60" aria-label="Group"></div>' + groupOptions() +
      '<textarea id="a-o" class="tin" rows="2" style="width:100%;box-sizing:border-box;margin-top:10px" placeholder="Note (optional): level, goals, what to remember" maxlength="500" aria-label="Note"></textarea>' +
      '<div class="row" style="margin-top:8px"><button class="tbtn go" id="a-save" type="button">Save student</button><button class="tbtn gh" id="a-cancel" type="button">Cancel</button><span class="err" id="a-err"></span></div>' +
      '<details style="margin-top:10px"><summary class="fine">Add many at once (paste a list)</summary><p class="fine">One name per line. They all go into the group above, if you typed one.</p><textarea id="a-list" class="tin" rows="5" style="width:100%;box-sizing:border-box" maxlength="12000" placeholder="Honza K.\nEva N."></textarea><div class="row"><button class="tbtn gh" id="a-many" type="button">Add the list</button></div></details></div>';
  }

  /* the pop-up for one student */
  function privModal() {
    var r = pv.d.students.filter(function (x) { return x.id === pv.modal; })[0];
    if (!r) { pv.modal = ''; return ''; }
    var h = '<div class="pmodal" id="pm-bg" role="dialog" aria-modal="true" aria-label="' + esc(r.name) + '"><div class="pbox">';
    h += '<div class="row" style="justify-content:space-between;align-items:flex-start"><div><h2 style="margin:0;font-size:24px">' + esc(r.name) + '</h2><div class="fine">' + esc([r.nick, pgName(r.group_id)].filter(Boolean).join(' · ')) + '</div></div><button class="tbtn gh" id="pm-x" type="button" aria-label="Close">✕</button></div>';
    h += '<h3 class="plab" style="margin:14px 0 4px">History: homework and mistakes</h3><div id="pm-hist" class="fine">Loading…</div>';
    h += '<h3 class="plab" style="margin:14px 0 4px">Edit</h3><div class="row" style="gap:8px;flex-wrap:wrap"><input class="tin e-n" type="text" value="' + esc(r.name) + '" maxlength="60" aria-label="Name"><input class="tin e-k" type="text" value="' + esc(r.nick || '') + '" placeholder="Nickname" maxlength="60" aria-label="Nickname"><input class="tin e-g" type="text" list="p-gl" value="' + esc(pgName(r.group_id)) + '" placeholder="Group" maxlength="60" aria-label="Group"></div>' + groupOptions() +
      '<textarea class="tin e-o" rows="3" style="width:100%;box-sizing:border-box;margin-top:8px" placeholder="Note" maxlength="500" aria-label="Note">' + esc(r.note || '') + '</textarea>' +
      '<div class="row" style="margin-top:8px"><button class="tbtn go" id="pm-save" type="button">Save</button><button class="tbtn gh" id="pm-del" type="button">Delete student</button></div>' +
      '<details style="margin-top:8px"><summary class="fine">Same person twice? Merge</summary><div class="row" style="gap:8px;margin-top:6px"><select class="tsel e-m">' + pv.d.students.filter(function (x) { return x.id !== r.id; }).map(function (x) { return '<option value="' + x.id + '">' + esc(x.name) + '</option>'; }).join('') + '</select><button class="tbtn gh" id="pm-merge" type="button">Merge into this one</button></div><p class="fine">The student you choose is removed; their results move to ' + esc(r.name) + '.</p></details>';
    return h + '</div></div>';
  }
  function loadHist() {
    var id = pv.modal; if (!id) return;
    api('/students/' + id + '/results').then(function (j) {
      var el = $('pm-hist'); if (!el || pv.modal !== id) return;
      var byCode = {}; j.results.forEach(function (x) { byCode[x.code] = x; });
      var seen = {}, items = [];
      (j.given || []).forEach(function (g) { seen[g.code] = 1; items.push({ at: (byCode[g.code] ? byCode[g.code].at : g.created_at), g: g, r: byCode[g.code] || null }); });
      j.results.forEach(function (x) { if (!seen[x.code]) items.push({ at: x.at, g: { code: x.code, title: x.title, url: x.url, created_at: 0 }, r: x }); });
      items.sort(function (a, b) { return ((b.g.created_at || b.at) - (a.g.created_at || a.at)); });
      if (!items.length) { el.textContent = 'No homework given to this student yet.'; return; }
      el.innerHTML = items.map(function (it) {
        var x = it.r, g = it.g, when = function (t) { return new Date(t * 1000).toLocaleString(undefined, { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }); };
        if (!x) return '<div style="padding:8px 0;border-top:1px solid #E6DDC3"><div class="row" style="justify-content:space-between"><span>' + exLink(g.url, g.title) + '</span><b style="color:#B3261E">not done</b></div><small>given ' + when(g.created_at) + ' · ' + ago(g.created_at) + '</small></div>';
        return '<div style="padding:8px 0;border-top:1px solid #E6DDC3"><div class="row" style="justify-content:space-between"><span>' + exLink(g.url, g.title) + '</span><b style="color:' + (x.right_n === x.total ? '#1d7a3c' : '#0E1A33') + '">' + x.right_n + '/' + x.total + '</b></div><small>done ' + when(x.at) + ' · ' + agoP(x.at) + (g.created_at ? ' · given ' + ago(g.created_at) : '') + (x.secs ? ' · ' + Math.round(x.secs / 60 * 10) / 10 + ' min' : '') + '</small>' +
          (x.mistakes && x.mistakes.length ? '<div style="margin-top:4px"><b style="color:#B3261E">Mistakes</b><ol style="margin:2px 0 0 18px;padding:0">' + x.mistakes.map(function (m) { return '<li>' + esc(m) + '</li>'; }).join('') + '</ol></div>' : (x.right_n < x.total ? '<small style="display:block">No mistakes were recorded for this one.</small>' : '')) + '</div>';
      }).join('');
    }).catch(function () { var el = $('pm-hist'); if (el) el.textContent = ''; });
  }
  function closeModal() { pv.modal = ''; privDraw(); }

  function privWire() {
    var app = $('classapp'), on = function (id, fn) { var e = $(id); if (e) e.onclick = fn; };
    var q = $('p-q'); if (q) q.oninput = function () { pv.q = q.value; var pos = q.selectionStart; privDraw(); var n = $('p-q'); n.focus(); n.setSelectionRange(pos, pos); };
    var g = $('p-g'); if (g) g.onchange = function () { pv.group = g.value; privDraw(); };
    var f = $('p-f'); if (f) f.onchange = function () { pv.filt = f.value; privDraw(); };
    var s = $('p-s'); if (s) s.onchange = function () { pv.sort = s.value; privDraw(); };
    app.querySelectorAll('.pnote').forEach(function (td) { td.onclick = function (e) {
      e.stopPropagation(); if (td.querySelector('input')) return;
      var id = td.dataset.id, cur = pv.d.students.filter(function (x) { return x.id === id; })[0], inp = document.createElement('input'); inp.type = 'text'; inp.className = 'tin'; inp.maxLength = 500; inp.value = cur.note || ''; inp.style.width = '100%'; inp.setAttribute('aria-label', 'Note');
      td.innerHTML = ''; td.append(inp); inp.focus();
      var done = false, save = function () { if (done) return; done = true; if (inp.value === (cur.note || '')) { privDraw(); return; } api('/students/' + id, { method: 'POST', body: { note: inp.value } }).then(function () { cur.note = inp.value; privDraw(); }).catch(function (er) { alert(er.message); privDraw(); }); };
      inp.onblur = save; inp.onkeydown = function (ev) { if (ev.key === 'Enter') save(); if (ev.key === 'Escape') { done = true; privDraw(); } };
    }; });
    on('p-add', function () { pv.adding = !pv.adding; privDraw(); if (pv.adding && $('a-n')) $('a-n').focus(); });
    on('a-cancel', function () { pv.adding = false; privDraw(); });
    on('a-save', function () {
      var n = $('a-n').value.trim(); if (!n) { $('a-err').textContent = 'Please type a name.'; $('a-n').focus(); return; }
      $('a-save').disabled = true;
      api('/students', { method: 'POST', body: { name: n, nick: $('a-k').value, groupName: $('a-g').value, note: $('a-o').value } }).then(function () { pv.adding = false; return privOpen(); }).catch(function (e) { $('a-save').disabled = false; $('a-err').textContent = e.message; });
    });
    on('a-many', function () {
      var v = $('a-list').value; if (!v.trim()) return;
      api('/students', { method: 'POST', body: { names: v, groupName: $('a-g').value } }).then(function () { pv.adding = false; return privOpen(); }).catch(function (e) { $('a-err').textContent = e.message; });
    });
    app.querySelectorAll('.exl').forEach(function (a) { a.onclick = function (e) { e.stopPropagation(); }; });
    app.querySelectorAll('.prow').forEach(function (tr) { tr.onclick = function (e) { if (e.target.closest && e.target.closest('a')) return; pv.modal = tr.dataset.id; privDraw(); var b = $('pm-x'); if (b) b.focus(); loadHist(); }; });
    /* pop-up */
    if (pv.modal) {
      var bg = $('pm-bg'); if (bg) { bg.onclick = function (e) { if (e.target === bg) closeModal(); }; bg.onkeydown = function (e) { if (e.key === 'Escape') closeModal(); }; }
      on('pm-x', closeModal);
      on('pm-save', function () {
        var box = $('pm-bg');
        api('/students/' + pv.modal, { method: 'POST', body: { name: box.querySelector('.e-n').value, nick: box.querySelector('.e-k').value, groupName: box.querySelector('.e-g').value, note: box.querySelector('.e-o').value } }).then(function () { pv.modal = ''; return privOpen(); }).catch(function (e) { alert(e.message); });
      });
      on('pm-del', function () {
        var b = $('pm-del'); if (b.dataset.sure !== '1') { b.dataset.sure = '1'; b.textContent = 'Really delete? Press again'; return; }
        api('/students/' + pv.modal, { method: 'DELETE' }).then(function () { pv.modal = ''; return privOpen(); });
      });
      on('pm-merge', function () {
        var other = $('pm-bg').querySelector('.e-m').value; if (!other) return;
        api('/students/' + other + '/merge', { method: 'POST', body: { into: pv.modal } }).then(function () { pv.modal = ''; return privOpen(); }).catch(function (e) { alert(e.message); });
      });
    }
    on('p-csv', function () {
      var qv = function (x) { return '"' + String(x == null ? '' : x).replace(/"/g, '""') + '"'; };
      var lines = [['Name', 'Nickname', 'Group', 'Note', 'Homework this week', 'Exercises done', 'Last active'].map(qv).join(',')];
      privRows().forEach(function (r) {
        var hw = weekHw(r).map(function (x) { return x.title + ': ' + (x.done ? 'done ' + x.status.right + '/' + x.status.total : 'not yet'); }).join('; ');
        lines.push([r.name, r.nick, pgName(r.group_id), r.note, hw, r.done, r.last_at ? new Date(r.last_at * 1000).toISOString().slice(0, 10) : ''].map(qv).join(','));
      });
      var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['\ufeff' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8' })); a.download = 'students.csv';
      document.body.append(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
    });
    on('p-sw', function (e) { e.preventDefault(); api('/me', { method: 'POST', body: { mode: 'school' } }).then(function (j) { var s = T.session(); if (s) { s.teacher = j.teacher; T.saveSession(s); } setMode('school'); open(); }); });
  }

  window.lfClassUI = { open: open };
})();
