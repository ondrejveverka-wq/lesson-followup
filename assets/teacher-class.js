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
     PRIVATE MODE: one big table of my students. Filter by name, nickname, group or note.
     Each row: group, note, and whether they did the homework I picked above the table.
     ===================================================================== */
  var pv = { d: null, q: '', group: '', filt: 'all', code: '', adding: false, open: '', edit: '', msg: '' };

  function privOpen() {
    var url = '/overview' + (pv.code ? '?code=' + encodeURIComponent(pv.code) : '');
    return api(url).then(function (d) { pv.d = d; if (d.share) pv.code = d.share.code; else pv.code = ''; privDraw(); }).catch(function (e) { $('classapp').innerHTML = '<p class="err">' + esc(e.message) + '</p>'; });
  }
  function pgName(id) { var g = pv.d.groups.filter(function (x) { return x.id === id; })[0]; return g ? g.name : ''; }
  function plain(x) { try { return String(x || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); } catch (e) { return String(x || '').toLowerCase(); } }

  function privRows() {
    var q = plain(pv.q.trim());
    return pv.d.students.filter(function (r) {
      if (pv.group === 'none' ? r.group_id : pv.group && r.group_id !== pv.group) return false;
      if (pv.filt === 'did' && !r.status) return false;
      if (pv.filt === 'not' && !(r.assigned && !r.status)) return false;
      if (!q) return true;
      return plain(r.name + ' ' + (r.nick || '') + ' ' + pgName(r.group_id) + ' ' + (r.note || '')).indexOf(q) >= 0;
    });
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
    /* toolbar */
    h += '<div class="row" style="gap:10px;align-items:center;flex-wrap:wrap"><input id="p-q" type="text" class="tin" style="flex:1;min-width:180px" placeholder="Search name, nickname, group or note" maxlength="60" value="' + esc(pv.q) + '" aria-label="Search students">';
    h += '<select id="p-g" class="tsel" aria-label="Group"><option value="">All groups</option>';
    d.groups.forEach(function (g) { h += '<option value="' + g.id + '"' + (pv.group === g.id ? ' selected' : '') + '>' + esc(g.name) + ' (' + g.n + ')</option>'; });
    h += '<option value="none"' + (pv.group === 'none' ? ' selected' : '') + '>No group</option></select>';
    h += '<button class="tbtn go" id="p-add" type="button">+ Add student</button></div>';
    if (pv.adding) h += privAddForm();
    /* homework: the newest five are columns; click a heading to look at that one (most missed, "who did not") */
    if (d.cols.length) {
      var asg = d.students.filter(function (r) { return r.assigned; }), did = asg.filter(function (r) { return r.status; }).length;
      h += '<div class="row" style="gap:10px;align-items:center;flex-wrap:wrap;margin-top:12px">';
      if (asg.length) h += '<b>' + esc(d.share.title) + ': ' + did + ' of ' + asg.length + ' did it</b>';
      h += '<select id="p-f" class="tsel" aria-label="Show"><option value="all">Show everyone</option><option value="did"' + (pv.filt === 'did' ? ' selected' : '') + '>Only who did it</option><option value="not"' + (pv.filt === 'not' ? ' selected' : '') + '>Only who did not</option></select>' +
        '<span class="fine">Click a homework heading to look at it.</span></div>';
      if (!asg.length) h += '<p class="fine">This link was given to nobody in particular, so only students who sent a result show a tick. When you press <b>Share as homework</b>, choose a student or a group and the others will show as "not yet".</p>';
    } else {
      h += '<p class="fine" style="margin-top:10px">No homework yet. Open an exercise, press <b>Share as homework</b> and choose a student or a group.</p>';
    }
    /* the table */
    var rows = privRows();
    var nc = 4 + d.cols.length;
    h += '<div style="overflow-x:auto"><table style="margin-top:10px"><thead><tr><th>Student</th><th class="hide-s">Group</th><th class="hide-s">Note <small style="display:inline;font-weight:400">(click to edit)</small></th>';
    d.cols.forEach(function (c) { h += '<th class="num hcol" data-code="' + c.code + '" style="cursor:pointer;' + (c.code === pv.code ? 'text-decoration:underline;' : '') + '" title="' + esc(c.title) + '">' + esc(c.title.length > 14 ? c.title.slice(0, 13) + '…' : c.title) + '<small style="display:block;font-weight:400">' + new Date(c.created * 1000).toLocaleDateString(undefined, { day: 'numeric', month: 'short' }) + '</small></th>'; });
    h += '<th class="num hide-s">Done</th></tr></thead><tbody>';
    if (!rows.length) h += '<tr><td colspan="' + (nc + 1) + '" class="fine">No student matches.</td></tr>';
    rows.slice(0, 500).forEach(function (r) {
      var cells = '';
      d.cols.forEach(function (c) {
        var x = r.cells[c.code], cell;
        if (x.status) cell = '<b style="color:#1d7a3c">✓</b> ' + x.status.right + '/' + x.status.total;
        else if (x.assigned) cell = '<b style="color:#B3261E">✗ not yet</b>';
        else cell = '<span class="fine">–</span>';
        cells += '<td class="num">' + cell + '</td>';
      });
      h += '<tr class="prow" data-id="' + r.id + '" style="cursor:pointer"><td><b>' + esc(r.name) + '</b>' + (r.nick ? '<small>' + esc(r.nick) + '</small>' : '') + '</td>' +
        '<td class="hide-s">' + esc(pgName(r.group_id)) + '</td><td class="hide-s pnote" data-id="' + r.id + '" style="cursor:text" title="Click to edit the note">' + (r.note ? esc(r.note.slice(0, 80)) : '<span class="fine">+ note</span>') + '</td>' + cells + '<td class="num hide-s">' + r.done + '</td></tr>';
      if (pv.open === r.id) h += '<tr><td colspan="' + (nc + 1) + '">' + privDetail(r) + '</td></tr>';
    });
    h += '</tbody></table></div>' + (rows.length > 500 ? '<p class="fine">Showing 500. Search to narrow it.</p>' : '');
    if (d.missed.length && d.share) h += '<h3 style="margin:16px 0 4px;font-size:17px">Most missed in this homework</h3><ol style="margin:0 0 0 18px;padding:0">' + d.missed.map(function (m) { return '<li>' + esc(m.q) + ' <small style="display:inline">· ' + m.n + '</small></li>'; }).join('') + '</ol>';
    h += '<div class="row" style="margin-top:14px"><button class="tbtn gh" id="p-copy" type="button">Copy names of who did not do it</button><button class="tbtn gh" id="p-csv" type="button">Download the table (CSV)</button></div>';
    h += '<p class="fine" style="margin-top:14px">Results are kept for 90 days and then deleted; students and notes stay until you delete them. Mode: private · <a href="#" id="p-sw">switch to school (beta)</a></p>';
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
  function privDetail(r) {
    var st = r.status, h = '<div class="row" style="gap:10px;flex-wrap:wrap;align-items:flex-start">';
    h += '<div style="flex:1;min-width:220px">';
    if (st && st.mistakes.length) h += '<small style="display:block">Mistakes in this homework:</small><ol style="margin:2px 0 8px 18px;padding:0">' + st.mistakes.map(function (m) { return '<li>' + esc(m) + '</li>'; }).join('') + '</ol>';
    else if (st) h += '<small style="display:block">No mistakes listed in this homework.</small>';
    h += '<a href="#" class="p-hist" data-id="' + r.id + '">All their results</a><div id="hist-' + r.id + '"></div></div>';
    h += '<div style="flex:1;min-width:240px"><div class="row" style="gap:8px;flex-wrap:wrap"><input class="tin e-n" type="text" value="' + esc(r.name) + '" maxlength="60" aria-label="Name"><input class="tin e-k" type="text" value="' + esc(r.nick || '') + '" placeholder="Nickname" maxlength="60" aria-label="Nickname"><input class="tin e-g" type="text" list="p-gl" value="' + esc(pgName(r.group_id)) + '" placeholder="Group" maxlength="60" aria-label="Group"></div>' + groupOptions() +
      '<textarea class="tin e-o" rows="3" style="width:100%;box-sizing:border-box;margin-top:8px" placeholder="Note" maxlength="500" aria-label="Note">' + esc(r.note || '') + '</textarea>' +
      '<div class="row" style="margin-top:6px"><button class="tbtn go e-save" type="button" data-id="' + r.id + '">Save</button><button class="tbtn gh e-del" type="button" data-id="' + r.id + '">Delete student</button></div>' +
      '<details style="margin-top:6px"><summary class="fine">Same person twice? Merge</summary><div class="row" style="gap:8px;margin-top:6px"><select class="tsel e-m">' + pv.d.students.filter(function (x) { return x.id !== r.id; }).map(function (x) { return '<option value="' + x.id + '">' + esc(x.name) + '</option>'; }).join('') + '</select><button class="tbtn gh e-merge" type="button" data-id="' + r.id + '">Merge into this one</button></div><p class="fine">The student you choose is removed; their results move to ' + esc(r.name) + '.</p></details></div></div>';
    return h;
  }

  function privWire() {
    var app = $('classapp'), on = function (id, fn) { var e = $(id); if (e) e.onclick = fn; };
    var q = $('p-q'); if (q) q.oninput = function () { pv.q = q.value; var pos = q.selectionStart; privDraw(); var n = $('p-q'); n.focus(); n.setSelectionRange(pos, pos); };
    var g = $('p-g'); if (g) g.onchange = function () { pv.group = g.value; privDraw(); };
    var f = $('p-f'); if (f) f.onchange = function () { pv.filt = f.value; privDraw(); };
    app.querySelectorAll('.hcol').forEach(function (th) { th.onclick = function () { pv.code = th.dataset.code; privOpen(); }; });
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
    app.querySelectorAll('.prow').forEach(function (tr) { tr.onclick = function () { pv.open = pv.open === tr.dataset.id ? '' : tr.dataset.id; privDraw(); }; });
    app.querySelectorAll('.p-hist').forEach(function (a) { a.onclick = function (e) { e.preventDefault(); api('/students/' + a.dataset.id + '/results').then(function (j) { $('hist-' + a.dataset.id).innerHTML = j.results.length ? j.results.map(function (r) { return '<div style="margin:4px 0">' + esc(r.title) + ' · ' + r.right_n + '/' + r.total + ' · ' + ago(r.at) + '</div>'; }).join('') : '<small>No results in the last 90 days.</small>'; }); }; });
    app.querySelectorAll('.e-save').forEach(function (b) { b.onclick = function () {
      var box = b.closest('td'), id = b.dataset.id;
      api('/students/' + id, { method: 'POST', body: { name: box.querySelector('.e-n').value, nick: box.querySelector('.e-k').value, groupName: box.querySelector('.e-g').value, note: box.querySelector('.e-o').value } }).then(function () { return privOpen(); }).catch(function (e) { alert(e.message); });
    }; });
    app.querySelectorAll('.e-del').forEach(function (b) { b.onclick = function () {
      if (b.dataset.sure !== '1') { b.dataset.sure = '1'; b.textContent = 'Really delete? Press again'; return; }
      api('/students/' + b.dataset.id, { method: 'DELETE' }).then(function () { pv.open = ''; return privOpen(); });
    }; });
    app.querySelectorAll('.e-merge').forEach(function (b) { b.onclick = function () {
      var other = b.closest('td').querySelector('.e-m').value; if (!other) return;
      api('/students/' + other + '/merge', { method: 'POST', body: { into: b.dataset.id } }).then(function () { return privOpen(); }).catch(function (e) { alert(e.message); });
    }; });
    on('p-copy', function () {
      var t = pv.d.students.filter(function (r) { return r.assigned && !r.status; }).map(function (r) { return r.name; }).join('\n');
      var b = $('p-copy'), n = b.textContent, done = function () { b.textContent = 'Copied'; setTimeout(function () { b.textContent = n; }, 1500); };
      if (navigator.clipboard) navigator.clipboard.writeText(t || '(everyone did it)').then(done, function () {}); else done();
    });
    on('p-csv', function () {
      var qv = function (x) { return '"' + String(x == null ? '' : x).replace(/"/g, '""') + '"'; };
      var lines = [['Name', 'Nickname', 'Group', 'Note', 'Homework', 'Status', 'Right', 'Total', 'Date'].map(qv).join(',')];
      privRows().forEach(function (r) { var st = r.status; lines.push([r.name, r.nick, pgName(r.group_id), r.note, pv.d.share ? pv.d.share.title : '', st ? 'done' : r.assigned ? 'not yet' : '', st ? st.right : '', st ? st.total : '', st ? new Date(st.at * 1000).toISOString().slice(0, 10) : ''].map(qv).join(',')); });
      var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['\ufeff' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8' })); a.download = 'students.csv';
      document.body.append(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
    });
    on('p-sw', function (e) { e.preventDefault(); api('/me', { method: 'POST', body: { mode: 'school' } }).then(function (j) { var s = T.session(); if (s) { s.teacher = j.teacher; T.saveSession(s); } setMode('school'); open(); }); });
  }

  window.lfClassUI = { open: open };
})();
