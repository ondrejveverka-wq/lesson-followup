/* Teacher page: mode choice, classes and students, and the morning view (who did the homework, who did not, what was missed).
   Needs assets/teacher.js (window.lfTeacher). Everything here talks to the teacher server; students have no accounts. */
(function () {
  'use strict';
  var T = window.lfTeacher;
  if (!T) return;
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var api = T.api;

  var st = { mode: null, groups: [], shares: [], students: [], group: '', share: '', q: '', board: null, openStudent: '', detail: null, busy: '' }; /* st.group: class id, or 'none' = pupils without a class */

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

  /* start loading at once from the saved session (the mode is remembered there), instead of waiting for the server's answer about the account first */
  var early = null;
  document.addEventListener('lf-teacher-in', function (ev) {
    var m = (ev.detail && ev.detail.mode) || null;
    setMode(m);
    if (early && early === m) { early = null; return; } /* already loading this */
    early = null; if ($('tab-c')) $('tab-c').click(); /* never skip the load above: when the account answer came before it, the page used to stay on Loading… for ever (27 Dec 2026) */
  });
  try { var s0 = T.session(); if (s0 && s0.teacher && s0.teacher.mode) { early = s0.teacher.mode; setMode(early); setTimeout(open, 0); } } catch (e) { /* no saved session */ }

  /* ---------- loading ---------- */
  function loadAll() {
    return api('/overview').then(function (r) { /* one call; it also has the e-mails and notes the pop-ups need */
      st.groups = r.groups; st.students = r.students; st.shares = r.shares;
      if (st.mode === 'school' && !st.group && st.groups.length) { try { st.group = localStorage.getItem('lf-last-class') || ''; } catch (e) { /* no storage */ } if (!st.groups.some(function (g) { return g.id === st.group; })) st.group = st.groups[0].id; }
      if (st.group && st.group !== 'none' && !st.groups.some(function (g) { return g.id === st.group; })) st.group = st.groups.length ? st.groups[0].id : '';
      return pickShare();
    });
  }
  function sharesForView() {
    return st.shares.filter(function (s) { return st.group ? s.group === st.group : true; }); /* 'none' = pupils without a class: no homework of their own here */
  }
  function pickShare() {
    var list = sharesForView();
    if (!list.some(function (s) { return s.code === st.share; })) st.share = list.length ? list[0].code : '';
    st.board = null;
    if (!st.share) return Promise.resolve();
    return api('/board?code=' + st.share).then(function (b) { st.board = b; }).catch(function () { st.board = null; });
  }
  /* both modes share the pop-ups (student, remind, give homework); these two draw / load whichever table is behind them */
  function redraw() { if (st.mode === 'school') draw(); else privDraw(); }
  function refresh() { return st.mode === 'school' ? loadAll().then(draw) : privOpen(); }
  function open() { if (st.mode !== 'school') { privOpen(); return; } loadAll().then(draw).catch(function (e) { $('classapp').innerHTML = '<p class="err">' + esc(e.message) + '</p>'; }); }

  /* ---------- drawing ---------- */
  function agoP(t) { if (!t) return ''; var m = Math.floor((Date.now() / 1000 - t) / 60); return m < 1 ? 'just now' : m < 60 ? m + (m === 1 ? ' minute ago' : ' minutes ago') : m < 1440 ? Math.floor(m / 60) + (m < 120 ? ' hour ago' : ' hours ago') : ago(t); }
  function ago(t) { if (!t) return ''; var d = Math.floor((Date.now() / 1000 - t) / 86400); return d <= 0 ? 'today' : d === 1 ? 'yesterday' : d + ' days ago'; }
  function mmss(s) { return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); }
  /* a result in words. have/need = exercises done of a homework with several (server from 27 Dec 2026); total 0 = done, but the exercise has no score (speaking, wheel) */
  function partly(s) { return !!s && s.need > 1 && s.have < s.need; }
  function resText(s, r, t) { return partly(s) ? s.have + ' of ' + s.need + ' done' : t ? r + '/' + t : 'done'; }
  /* after adding a list: tell what happened with names that were already there */
  function addedText(j) { return j.already ? (j.added ? j.added + ' added. ' : 'Nobody new was added. ') + j.already + ' already on the list.' : ''; }
  function groupName(id) { var g = st.groups.filter(function (x) { return x.id === id; })[0]; return g ? g.name : ''; }

  function draw() {
    var school = st.mode === 'school';
    pv.d = { students: st.students, groups: st.groups, cols: [] };
    var real = st.group && st.group !== 'none', noClass = st.students.filter(function (s) { return !s.group_id; }).length;
    var h = '<p class="fine" style="background:#FFF3C4;color:#0E1A33;padding:8px 12px;border-radius:10px">Classes are new here. If something is missing for your school, <a href="mailto:onrejveverka@gmail.com?subject=Classes" style="color:inherit">tell us</a>.</p>';
    /* class / group picker */
    h += '<div class="row" style="gap:10px;align-items:center;flex-wrap:wrap">';
    h += '<label class="fine" for="cg">' + (school ? 'Class' : 'Group') + '</label><select id="cg" class="tsel">';
    if (!school) h += '<option value="">All my students</option>';
    st.groups.forEach(function (g) { h += '<option value="' + g.id + '"' + (g.id === st.group ? ' selected' : '') + '>' + esc(g.name) + ' (' + g.n + ')</option>'; });
    if (noClass) h += '<option value="none"' + (st.group === 'none' ? ' selected' : '') + '>No class (' + noClass + ')</option>';
    h += '</select>';
    if (real) h += '<button class="tbtn go" id="c-give" type="button">Give homework to ' + esc(groupName(st.group)) + '</button>';
    h += '<input id="newg" type="text" class="tin" maxlength="60" placeholder="' + (school ? 'New class, e.g. 3.B' : 'New group (optional), e.g. Pardubice B1') + '"><button class="tbtn gh" id="addg" type="button">Add</button>';
    h += '</div>';
    if (school && !st.groups.length) h += '<p class="fine">Start by making your first class. Then paste the names of your students.</p>';

    /* morning view */
    h += '<h2 class="h-sub">Who did the homework</h2>';
    var list = sharesForView();
    if (!list.length) {
      h += '<p class="fine">' + (real ? 'No homework for this class yet. Press <b>Give homework to ' + esc(groupName(st.group)) + '</b> above.' : 'Choose a class above to see its homework.') + '</p>';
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
      '<div class="row"><button class="tbtn go" id="addn" type="button">Add to ' + (real ? esc(groupName(st.group)) : 'my list') + '</button><span class="err" id="adderr"></span></div></details>';

    /* footer */
    h += '<p class="fine" style="margin-top:18px">Results are kept for 90 days and then deleted; the names stay until you delete them. ' +
      (real ? '<a href="#" id="renameg">Rename this ' + (school ? 'class' : 'group') + '</a> · <a href="#" id="delg">Delete it with its students</a> · ' : '') +
      'Mode: school' + ' · <a href="#" id="swmode">switch to private</a></p>';
    if (pv.modal) h += privModal();
    $('classapp').innerHTML = h;
    wire(); if (pv.modal) modalWire();
  }

  function board() {
    var b = st.board; if (!b) return '<p class="fine">Loading…</p>';
    var school = st.mode === 'school';
    var rows = b.rows.slice().sort(function (a, c) { return (a.done - c.done) || ((a.started ? 1 : 0) - (c.started ? 1 : 0)) || a.name.localeCompare(c.name, 'cs'); });
    var h = '<p class="hello" style="margin:10px 0 4px"><b>' + b.done + '</b> of <b>' + b.total + '</b> did it' + (b.share.avgScore != null ? ' · average ' + b.share.avgScore + '%' : '') + (b.done < b.total ? ' <button class="mini" id="copymiss" type="button">Copy names of who did not do it</button>' : '') + '</p>';
    if (b.old) h += '<p class="fine">This homework is older than 90 days. Its results are deleted, so "not yet" does not mean the student did not do it.</p>';
    if (!b.group && !b.share.student) h += '<p class="fine">This link has no class, so you only see students who sent a result. Choose a class in the share dialog to also see who did <i>not</i> do it.</p>';
    h += '<table><thead><tr><th>Name</th><th>Done</th><th class="num">Score</th><th class="num hide-s">Time</th><th class="hide-s">When</th></tr></thead><tbody>';
    rows.forEach(function (r) {
      var open = st.openStudent === r.id;
      h += '<tr class="brow" data-sid="' + r.id + '" style="cursor:pointer"><td>' + esc(r.name) + (r.outside ? '<small>not in this class</small>' : '') + '</td>' +
        '<td>' + (r.done ? '<b style="color:#1d7a3c">✓</b>' + (r.attempts > 1 ? ' <small style="display:inline">(' + r.attempts + ' tries)</small>' : '') : r.started ? '<b style="color:#8a5a00">' + r.have + ' of ' + r.need + '</b>' : '<b style="color:#B3261E">✗ not yet</b>') + '</td>' +
        '<td class="num">' + ((r.done || r.started) && r.total ? r.right + '/' + r.total : '') + '</td><td class="num hide-s">' + (r.done || r.started ? mmss(r.secs) : '') + '</td><td class="hide-s">' + (r.done || r.started ? ago(r.at) : '') + '</td></tr>';
      if (open && (r.done || r.started)) h += '<tr><td colspan="5"><small style="display:block">Mistakes:</small>' + (r.mistakes.length ? '<ol style="margin:4px 0 0 18px;padding:0">' + r.mistakes.map(function (m) { return '<li>' + esc(m) + '</li>'; }).join('') + '</ol>' : 'none listed') + '</td></tr>';
    });
    h += '</tbody></table>';
    h += '<div class="row" style="margin-top:10px"><button class="tbtn gh" id="csv" type="button">Download as spreadsheet (CSV)</button></div>';
    if (b.missed.length) {
      h += '<h3 style="margin:18px 0 4px;font-size:17px">Most missed</h3><ol style="margin:0 0 0 18px;padding:0">' +
        b.missed.map(function (m) { return '<li>' + esc(m.q) + ' <small style="display:inline">· ' + m.n + ' of ' + b.done + ' students</small></li>'; }).join('') + '</ol>';
    } else if (b.done) h += '<p class="fine">No mistakes were listed for this homework.</p>';
    return h;
  }

  function studentList() {
    var q = plain(st.q.trim());
    var list = st.students.filter(function (s) {
      if (st.group === 'none' ? s.group_id : st.group && s.group_id !== st.group) return false;
      if (!q) return true;
      return plain(s.name).indexOf(q) >= 0 || plain(groupName(s.group_id)).indexOf(q) >= 0;
    });
    if (!list.length) return '<p class="fine">' + (st.students.length ? 'No one matches.' : 'No students yet.') + '</p>';
    var h = '<table><thead><tr><th>Name</th>' + (st.group ? '' : '<th class="hide-s">Group</th>') + '<th class="num">Done</th><th class="hide-s">Last</th><th></th></tr></thead><tbody>';
    list.slice(0, 400).forEach(function (s) {
      h += '<tr><td><a href="#" class="sname" data-sid="' + s.id + '">' + esc(s.name) + '</a></td>' + (st.group ? '' : '<td class="hide-s">' + esc(groupName(s.group_id)) + '</td>') +
        '<td class="num">' + exTotal(s) + (s.exWeek ? '<small>' + s.exWeek + ' this week</small>' : '') + '</td><td class="hide-s">' + ago(s.last_at) + '</td><td class="num"><button class="mini sedit" data-sid="' + s.id + '" type="button">History, edit</button></td></tr>';
    });
    return h + '</tbody></table>' + (list.length > 400 ? '<p class="fine">Showing 400. Search to narrow it.</p>' : '');
  }

  /* ---------- actions ---------- */
  function wire() {
    var app = $('classapp');
    var on = function (id, fn) { var e = $(id); if (e) e.onclick = fn; };
    var cg = $('cg'); if (cg) cg.onchange = function () { st.group = cg.value; try { localStorage.setItem('lf-last-class', st.group); } catch (e) { /* no storage */ } pickShare().then(draw); };
    var hs = $('hs'); if (hs) hs.onchange = function () { st.share = hs.value; st.openStudent = ''; api('/board?code=' + st.share).then(function (b) { st.board = b; draw(); }); };
    on('addg', function () {
      var n = $('newg').value.trim(); if (!n) { $('newg').focus(); return; }
      api('/groups', { method: 'POST', body: { name: n } }).then(function (j) { st.group = j.group.id; return loadAll(); }).then(draw).catch(function (e) { alert(e.message); });
    });
    on('addn', function () {
      var v = $('names').value; if (!v.trim()) { $('names').focus(); return; }
      $('addn').disabled = true;
      api('/students', { method: 'POST', body: { names: v, group: st.group && st.group !== 'none' ? st.group : undefined } }).then(function (j) { return loadAll().then(function () { draw(); var m = addedText(j); if (m) { var d = $('names').closest('details'); if (d) d.open = true; $('adderr').textContent = m; } }); }).catch(function (e) { $('addn').disabled = false; $('adderr').textContent = e.message; });
    });
    var sq = $('sq'); if (sq) sq.oninput = function () { st.q = sq.value; var pos = sq.selectionStart; draw(); var n = $('sq'); n.focus(); n.setSelectionRange(pos, pos); };
    app.querySelectorAll('.brow').forEach(function (tr) { tr.onclick = function () { st.openStudent = st.openStudent === tr.dataset.sid ? '' : tr.dataset.sid; draw(); }; });
    app.querySelectorAll('.sname').forEach(function (a) { a.onclick = function (e) { e.preventDefault(); studentOpen(a.dataset.sid); }; });
    app.querySelectorAll('.sedit').forEach(function (a) { a.onclick = function (e) { e.preventDefault(); studentOpen(a.dataset.sid); }; });
    on('c-give', function () { giveOpen({ group: st.group }); });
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
      api('/me', { method: 'POST', body: { mode: m } }).then(function (j) { var s = T.session(); if (s) { s.teacher = j.teacher; T.saveSession(s); } setMode(j.teacher.mode); st.group = ''; pv.modal = ''; open(); });
    });
  }

  function csv() {
    var b = st.board; if (!b) return;
    var q = function (x) { return '"' + String(x == null ? '' : x).replace(/"/g, '""') + '"'; };
    var lines = [['Name', 'Done', 'Right', 'Total', 'Percent', 'Seconds', 'Tries', 'Date'].map(q).join(',')];
    b.rows.forEach(function (r) { lines.push([r.name, r.done ? 'yes' : r.started ? r.have + ' of ' + r.need : 'no', r.right, r.total, r.total ? Math.round(100 * r.right / r.total) : '', r.secs, r.attempts || '', r.at ? new Date(r.at * 1000).toISOString().slice(0, 10) : ''].map(q).join(',')); });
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
    return api('/overview').then(function (d) { pv.d = d; privDraw(); drawLevels(); }).catch(function (e) { $('classapp').innerHTML = '<p class="err">' + esc(e.message) + '</p>'; });
  }

  /* Levels of the homework given (26 Dec 2026): a small chart under the student table. Level comes from practice/catalog.json by exercise name. */
  var lv = { range: 'month', group: '', shares: null };
  function drawLevels() {
    var host = $('levelsbox'); if (!host) { host = document.createElement('div'); host.id = 'levelsbox'; $('classapp').after(host); }
    function paint() {
      loadCatalog().then(function (cat) {
        var by = {}; cat.forEach(function (x) { by[x.i] = x.l; });
        var LV = ['A1', 'A2', 'B1', 'B2', 'C1'], n = { A1: 0, A2: 0, B1: 0, B2: 0, C1: 0 }, from = lv.range === 'week' ? Date.now() / 1000 - 7 * 86400 : lv.range === 'month' ? Date.now() / 1000 - 30 * 86400 : 0;
        (lv.shares || []).forEach(function (s) {
          if (from && s.created < from) return; if (lv.group && s.group !== lv.group) return;
          var m = String(s.url || '').match(/\/practice\/e\/([^\/?#]+)\.html/) || String(s.url || '').match(/[?&]e=([a-z0-9-]+)/), pl = String(s.url || '').match(/playlist\.html\?(?:[^#]*&)?p=([^&#]+)/);
          (m ? [m[1]] : pl ? pl[1].split(/,|%2C/i) : []).forEach(function (id) { var l = by[decodeURIComponent(id)], k = l && String(l).match(/^(A1|A2|B1|B2|C1)/); if (k) n[k[1]]++; });
        });
        var mx = Math.max.apply(null, LV.map(function (l) { return n[l]; }).concat([1])), tot = LV.reduce(function (a, l) { return a + n[l]; }, 0), top = LV.reduce(function (a, l) { return n[l] > n[a] ? l : a; }, 'A1');
        var h = '<div class="pcard" style="padding:16px 18px"><div class="row" style="justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap"><h3 style="margin:0;font:700 19px Gelasio,Georgia,serif">Levels of the homework you gave</h3><div class="row" style="gap:6px">';
        [['Week', 'week'], ['Month', 'month'], ['All', 'all']].forEach(function (x) { h += '<button type="button" class="tbtn ' + (lv.range === x[1] ? 'go' : 'gh') + '" data-r="' + x[1] + '" style="min-height:36px;padding:0 14px">' + x[0] + '</button>'; });
        h += '</div></div>';
        if (pv.d && pv.d.groups && pv.d.groups.length) { h += '<label class="plab" style="margin-top:8px;display:block;max-width:220px">Group<select id="lv-g" class="tsel"><option value="">All students</option>'; pv.d.groups.forEach(function (g) { h += '<option value="' + g.id + '"' + (lv.group === g.id ? ' selected' : '') + '>' + esc(g.name) + '</option>'; }); h += '</select></label>'; }
        h += '<p class="fine" style="margin:8px 0">' + (tot ? '<b>' + tot + '</b> exercises given ' + (lv.range === 'week' ? 'this week' : lv.range === 'month' ? 'this month' : 'in total') + '. The yellow bar is the level you give most.' : 'No exercises given in this time yet.') + '</p>';
        h += '<div style="display:flex;align-items:flex-end;justify-content:space-around;gap:10px;height:150px;border-bottom:2px solid #0E1A33;padding:0 6px" role="img" aria-label="' + LV.map(function (l) { return l + ': ' + n[l]; }).join(', ') + '">';
        LV.forEach(function (l) { h += '<div style="flex:1;max-width:72px;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;height:100%;gap:4px;position:relative"><b style="font-size:14px">' + n[l] + '</b><div style="width:100%;height:' + Math.max(3, Math.round(n[l] / mx * 100)) + 'px;border-radius:10px 10px 0 0;border:1.5px solid #0E1A33;border-bottom:0;background:' + (tot && l === top ? '#F7C948' : '#FBE7A6') + '"></div><span style="position:absolute;bottom:-26px;font-size:13px;font-weight:700;color:#55607A">' + l + '</span></div>'; });
        h += '</div><div style="height:30px"></div></div>';
        host.innerHTML = '<div style="margin-top:14px">' + h + '</div>';
        [].forEach.call(host.querySelectorAll('[data-r]'), function (b) { b.onclick = function () { lv.range = b.getAttribute('data-r'); paint(); }; });
        var gsel = $('lv-g'); if (gsel) gsel.onchange = function () { lv.group = gsel.value; paint(); };
      }).catch(function () {});
    }
    if (lv.shares) return paint();
    api('/shares').then(function (j) { lv.shares = j.shares || []; paint(); }).catch(function () {});
  }
  function pgName(id) { var g = pv.d.groups.filter(function (x) { return x.id === id; })[0]; return g ? g.name : ''; }
  function plain(x) { try { return String(x || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); } catch (e) { return String(x || '').toLowerCase(); } }

  /* the homework this student was given in the last 7 days (from the newest homework links) */
  function weekHw(r) {
    var since = Date.now() / 1000 - WEEK, out = [];
    pv.d.cols.forEach(function (c) {
      if (c.created < since) return;
      var x = r.cells[c.code]; if (!x || !x.assigned) return;
      out.push({ title: c.title, url: c.url, code: c.code, done: !!x.status && !partly(x.status), part: partly(x.status), status: x.status });
    });
    return out;
  }
  function exLink(url, title) { return /^https:\/\/(www\.)?lessonfollowup\.com\//.test(url || '') || /^http:\/\/localhost[:/]/.test(url || '') ? '<a href="' + esc(url) + '" target="_blank" rel="noopener" class="exl" title="Open this exercise">' + esc(title) + ' ↗</a>' : esc(title); }
  /* undone homework: owes = everything not done in the last 90 days (server from 27 Dec 2026); an older server only tells about the last week */
  function waiting(r) { return typeof r.owes === 'number' ? r.owes : weekHw(r).filter(function (h) { return !h.done; }).length; }
  function older(r) { return Math.max(0, waiting(r) - weekHw(r).filter(function (h) { return !h.done; }).length); }

  /* every exercise finished in the last 90 days, homework and own practice together (server from 29 Dec 2026; an older one only knows homework results) */
  function exTotal(r) { return typeof r.ex === 'number' ? r.ex : r.done; }
  function exCount(r) {
    var n = exTotal(r), l = [];
    if (r.exWeek) l.push(r.exWeek + ' this week');
    if (r.own) l.push(r.own + ' without homework');
    if (r.last_at) l.push('last: ' + ago(r.last_at));
    return '<div><b>' + n + '</b> ' + (n === 1 ? 'exercise' : 'exercises') + '</div>' + l.map(function (x) { return '<div class="exs">' + x + '</div>'; }).join(''); /* one block each, so the Czech help translates every line */
  }

  function privRows() {
    var q = plain(pv.q.trim());
    var rows = pv.d.students.filter(function (r) {
      if (pv.group === 'none' ? r.group_id : pv.group && r.group_id !== pv.group) return false;
      if (pv.filt === 'waiting' && !waiting(r)) return false;
      if (pv.filt === 'done' && !((weekHw(r).length || r.done) && !waiting(r))) return false;
      if (pv.filt === 'none' && weekHw(r).length) return false;
      if (!q) return true;
      return plain(r.name + ' ' + (r.nick || '') + ' ' + pgName(r.group_id) + ' ' + (r.note || '')).indexOf(q) >= 0;
    });
    var cmp = {
      name: function (a, b) { return a.name.localeCompare(b.name, 'cs'); },
      waiting: function (a, b) { return waiting(b) - waiting(a) || a.name.localeCompare(b.name, 'cs'); },
      done: function (a, b) { return exTotal(b) - exTotal(a) || a.name.localeCompare(b.name, 'cs'); },
      group: function (a, b) { return pgName(a.group_id).localeCompare(pgName(b.group_id), 'cs') || a.name.localeCompare(b.name, 'cs'); },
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
      $('p-add0').onclick = function () { pv.adding = true; privDraw(); if ($('a-n')) $('a-n').focus(); };
      return;
    }
    var rows = privRows();
    h += '<div class="row" style="gap:10px;align-items:flex-end;flex-wrap:wrap">';
    h += '<label class="plab" style="flex:1;min-width:140px">Search<input id="p-q" type="search" class="tin" placeholder="Search…" maxlength="60" value="' + esc(pv.q) + '"></label>';
    h += '<label class="plab" style="width:150px">Group<select id="p-g" class="tsel"><option value="">All groups</option>';
    d.groups.forEach(function (g) { h += '<option value="' + g.id + '"' + (pv.group === g.id ? ' selected' : '') + '>' + esc(g.name) + ' (' + g.n + ')</option>'; });
    h += '<option value="none"' + (pv.group === 'none' ? ' selected' : '') + '>No group</option></select></label>';
    h += '<label class="plab" style="width:180px">Show<select id="p-f" class="tsel"><option value="all">Everyone</option><option value="waiting"' + (pv.filt === 'waiting' ? ' selected' : '') + '>Homework not done</option><option value="done"' + (pv.filt === 'done' ? ' selected' : '') + '>Homework done</option><option value="none"' + (pv.filt === 'none' ? ' selected' : '') + '>Nothing given this week</option></select></label>';
    h += '<label class="plab" style="width:175px">Sort by<select id="p-s" class="tsel">' + [['name', 'Name A–Z'], ['waiting', 'Most homework waiting'], ['done', 'Most exercises done'], ['group', 'Group'], ['last', 'Last active']].map(function (o) { return '<option value="' + o[0] + '"' + (pv.sort === o[0] ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') + '</select></label>';
    h += '<span class="fine" style="white-space:nowrap">' + rows.length + (rows.length === 1 ? ' student' : ' students') + '</span>';
    h += (pv.group && pv.group !== 'none' ? '<button class="tbtn go" id="p-giveg" type="button">Give homework to ' + esc(pgName(pv.group)) + '</button><button class="tbtn gh" id="p-gren" type="button">Rename group</button><button class="tbtn gh" id="p-gdel" type="button">Remove group</button>' : '') + '<button class="tbtn gh" id="p-csv" type="button">Export to Excel</button><button class="tbtn go" id="p-add" type="button">+ Add student</button></div>';
    if (pv.adding) h += privAddForm();
    if (!d.cols.length) h += '<p class="fine" style="margin-top:10px">No homework yet. Press <b>Give homework</b> next to a student, or open any exercise and press <b>Share as homework</b>.</p>';
    h += '<div class="pcard"><table class="ptab"><thead><tr><th>Name</th><th class="hide-s">Group</th><th class="hide-s">Note <small style="display:inline;font-weight:400">(click to edit)</small></th><th>Homework for this week</th><th class="hide-s">Exercises done</th><th><span class="vh">Actions</span></th></tr></thead><tbody>';
    if (!rows.length) h += '<tr><td colspan="5" class="fine">No student matches.</td></tr>';
    rows.slice(0, 500).forEach(function (r) {
      var hw = weekHw(r), cell = '';
      hw.forEach(function (x) { cell += '<div style="display:flex;gap:6px;align-items:baseline"><span aria-hidden="true" style="color:' + (x.done ? '#1d7a3c' : x.part ? '#C98A00' : '#B3261E') + '">●</span><span>' + exLink(x.url, x.title) + ' · <b>' + (x.done ? 'done' + (x.status.total ? ' ' + x.status.right + '/' + x.status.total : '') : x.part ? x.status.have + ' of ' + x.status.need + ' done' : 'not yet') + '</b>' + (x.status ? ' <small style="display:inline">' + agoP(x.status.at) + '</small>' : '') + '</span></div>'; });
      if (!hw.length) cell = '<span class="fine">nothing this week</span>';
      if (older(r)) cell += '<div style="margin-top:4px"><b style="color:#B3261E" class="owes">+ ' + older(r) + ' older not done</b></div>';
      h += '<tr class="prow" data-id="' + r.id + '" style="cursor:pointer"><td><b>' + esc(r.name) + '</b>' + (r.nick ? '<small>' + esc(r.nick) + '</small>' : '') + (r.email ? '<small>' + esc(r.email) + '</small>' : '') + '</td>' +
        '<td class="hide-s">' + esc(pgName(r.group_id)) + '</td><td class="hide-s pnote" data-id="' + r.id + '" style="cursor:text" title="Click to edit the note">' + (r.note ? esc(r.note.slice(0, 80)) : '<span class="fine">+ note</span>') + '</td>' +
        '<td>' + cell + '<div class="only-s exn">' + exCount(r) + '</div></td><td class="hide-s exn">' + exCount(r) + '</td><td><div class="pact"><button class="tbtn go pgive" type="button" data-id="' + r.id + '">Give homework</button><button class="tbtn gh phist" type="button">History</button>' + (waiting(r) ? '<button class="tbtn gh prem" type="button" data-id="' + r.id + '">Remind</button>' : '') + '</div></td></tr>';
    });
    h += '</tbody></table></div>' + (rows.length > 500 ? '<p class="fine">Showing 500. Search to narrow it.</p>' : '');
    h += '<p class="fine" style="margin-top:14px">Results are kept for 90 days and then deleted; students and notes stay until you delete them. Mode: private · <a href="#" id="p-sw">switch to school classes</a></p>';
    if (pv.modal) h += privModal();
    var was = document.activeElement && $('classapp').contains(document.activeElement) ? document.activeElement.id : '';
    $('classapp').innerHTML = h;
    privWire();
    if (was && $(was) && !pv.modal) $(was).focus({ preventScroll: true });
  }

  /* a real list, so a typo cannot quietly make a second group; a new one is made on purpose */
  function groupField(cls, id, cur) {
    var w = st.mode === 'school' ? 'class' : 'group';
    return '<select class="tsel gsel ' + cls + '"' + (id ? ' id="' + id + '"' : '') + ' aria-label="' + (w === 'class' ? 'Class' : 'Group') + '"><option value="">No ' + w + '</option>' + pv.d.groups.map(function (g) { return '<option value="' + esc(g.name) + '"' + (g.name === cur ? ' selected' : '') + '>' + esc(g.name) + '</option>'; }).join('') + '<option value="__new">+ New ' + w + '…</option></select><input class="tin gnew" type="text" hidden placeholder="Name of the new ' + w + '" maxlength="60" aria-label="Name of the new ' + w + '">';
  }
  function groupVal(sel) { return sel.value === '__new' ? sel.nextElementSibling.value.trim() : sel.value; }
  document.addEventListener('change', function (e) { if (e.target.classList && e.target.classList.contains('gsel')) { var n = e.target.nextElementSibling; n.hidden = e.target.value !== '__new'; if (!n.hidden) n.focus(); } });
  function privAddForm() {
    return '<div class="tbox" style="margin-top:12px"><p class="hello" style="margin:0 0 8px">Add a student</p>' +
      '<div class="row" style="gap:10px;flex-wrap:wrap"><input id="a-n" class="tin" type="text" placeholder="Name (e.g. Tomáš N.)" maxlength="60" aria-label="Name"><input id="a-k" class="tin" type="text" placeholder="Nickname (optional)" maxlength="60" aria-label="Nickname">' + groupField('', 'a-g', pv.group && pv.group !== 'none' ? pgName(pv.group) : '') + '<input id="a-e" class="tin" type="email" placeholder="E-mail (optional)" maxlength="254" aria-label="E-mail (optional)"></div>' +
      '<textarea id="a-o" class="tin" rows="2" style="width:100%;box-sizing:border-box;margin-top:10px" placeholder="Note (optional): level, goals, what to remember" maxlength="500" aria-label="Note"></textarea>' +
      '<div class="row" style="margin-top:8px"><button class="tbtn go" id="a-save" type="button">Save student</button><button class="tbtn gh" id="a-cancel" type="button">Cancel</button><span class="err" id="a-err"></span></div>' +
      '<details style="margin-top:10px"><summary class="fine">Add many at once (paste a list)</summary><p class="fine">One name per line. They all go into the group chosen above.</p><textarea id="a-list" class="tin" rows="5" style="width:100%;box-sizing:border-box" maxlength="12000" placeholder="Honza K.\nEva N."></textarea><div class="row"><button class="tbtn gh" id="a-many" type="button">Add the list</button></div></details></div>';
  }

  /* the pop-up for one student */
  function privModal() {
    var r = pv.d.students.filter(function (x) { return x.id === pv.modal; })[0];
    if (!r) { pv.modal = ''; return ''; }
    var h = '<div class="pmodal" id="pm-bg" role="dialog" aria-modal="true" aria-label="' + esc(r.name) + '"><div class="pbox">';
    h += '<div class="row" style="justify-content:space-between;align-items:flex-start"><div><h2 style="margin:0;font-size:24px">' + esc(r.name) + '</h2><div class="fine">' + esc([r.nick, pgName(r.group_id)].filter(Boolean).join(' · ')) + '</div></div><button class="tbtn gh" id="pm-x" type="button" aria-label="Close">✕</button></div><div class="row" style="margin:10px 0 0"><button class="tbtn go" id="pm-give" type="button">Give homework</button><button class="tbtn gh" id="pm-remind" type="button">Remind about homework</button></div>';
    h += '<h3 class="plab" style="margin:14px 0 4px">History: homework and mistakes</h3><div id="pm-hist" class="fine" style="font-size:15px">Loading the history…</div><div id="pm-own"></div>';
    h += '<details style="margin-top:16px;border-top:2px solid #E6DDC3;padding-top:8px"><summary class="plab" style="cursor:pointer">Edit, move, merge or delete this student</summary><div class="row" style="gap:8px;flex-wrap:wrap;margin-top:8px"><input class="tin e-n" type="text" value="' + esc(r.name) + '" maxlength="60" aria-label="Name"><input class="tin e-k" type="text" value="' + esc(r.nick || '') + '" placeholder="Nickname" maxlength="60" aria-label="Nickname">' + groupField('e-g', '', pgName(r.group_id)) + '<input class="tin e-e" type="email" value="' + esc(r.email || '') + '" placeholder="E-mail (optional)" maxlength="254" aria-label="E-mail (optional)"></div>' +
      '<textarea class="tin e-o" rows="3" style="width:100%;box-sizing:border-box;margin-top:8px" placeholder="Note" maxlength="500" aria-label="Note">' + esc(r.note || '') + '</textarea>' +
      '<div class="row" style="margin-top:8px"><button class="tbtn go" id="pm-save" type="button">Save</button><button class="tbtn gh" id="pm-del" type="button">Delete student</button></div>' +
      '<details style="margin-top:8px"><summary class="fine">Same person twice? Merge</summary><div class="row" style="gap:8px;margin-top:6px"><select class="tsel e-m">' + pv.d.students.filter(function (x) { return x.id !== r.id; }).map(function (x) { return '<option value="' + x.id + '">' + esc(x.name + (x.group_id ? ' (' + pgName(x.group_id) + ')' : '')) + '</option>'; }).join('') + '</select><button class="tbtn gh" id="pm-merge" type="button">Merge into this one</button></div><p class="fine">The student you choose is removed; their results and homework links move to ' + esc(r.name) + '.</p></details>';
    return h + '</details></div></div>';
  }
  /* what the student did without homework: names and days only */
  function ownList(own) {
    var box = $('pm-own'), id = pv.modal; if (!box || !own.length) return;
    var draw = function (cat) {
      if (pv.modal !== id || !$('pm-own')) return;
      var by = {}; cat.forEach(function (x) { by[x.i] = x; });
      $('pm-own').innerHTML = '<details class="ownx"><summary><b>' + own.length + (own.length === 1 ? ' exercise' : ' exercises') + ' without homework</b></summary><ul>' + own.map(function (o) {
        var x = by[o.ex], d = new Date(o.day + 'T12:00:00');
        return '<li>' + exLink(new URL('practice/e/' + encodeURIComponent(o.ex) + '.html', location.href).href, x ? x.t + (x.l ? ' (' + x.l + ')' : '') : o.ex.replace(/-/g, ' ')) + ' <small>' + d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }) + '</small></li>';
      }).join('') + '</ul></details>';
    };
    loadCatalog().then(draw).catch(function () { draw([]); });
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
      ownList(j.own || []);
      if (!items.length) { el.textContent = 'No homework given to this student yet.'; return; }
      var nDone = items.filter(function (it) { return it.r && !partly(it.r); }).length;
      var sum = '<div style="margin-bottom:6px"><b>' + items.length + '</b> given · <b style="color:#1d7a3c">' + nDone + '</b> done · <b style="color:#B3261E">' + (items.length - nDone) + '</b> not done</div>';
      el.innerHTML = sum + items.map(function (it) {
        var x = it.r, g = it.g, when = function (t) { return new Date(t * 1000).toLocaleString(undefined, { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }); };
        if (!x) return '<div style="padding:8px 0;border-top:1px solid #E6DDC3"><div class="row" style="justify-content:space-between"><span>' + exLink(g.url, g.title) + '</span><b style="color:#B3261E">not done</b></div><small>given ' + when(g.created_at) + ' · ' + ago(g.created_at) + '</small></div>';
        var mist = function (r) { return r.mistakes && r.mistakes.length ? '<div style="margin-top:4px"><b style="color:#B3261E">Mistakes</b><ol style="margin:2px 0 0 18px;padding:0">' + r.mistakes.map(function (m) { return '<li>' + esc(m) + '</li>'; }).join('') + '</ol></div>' : (r.right_n < r.total ? '<small style="display:block">No mistakes were recorded for this one.</small>' : ''); };
        if (x.parts && x.parts.length) {
          /* playlist: one block per exercise the student finished */
          var cnt = 0; try { cnt = (new URL(g.url, location.href).searchParams.get('p') || '').split(',').filter(Boolean).length; } catch (e) {}
          return '<div style="padding:8px 0;border-top:1px solid #E6DDC3"><div class="row" style="justify-content:space-between"><span>' + exLink(g.url, g.title) + '</span><b>' + x.parts.length + (cnt ? ' of ' + cnt : '') + ' exercises done' + (x.total ? ' · ' + x.right_n + '/' + x.total : '') + '</b></div><small>last ' + when(x.at) + ' · ' + agoP(x.at) + (g.created_at ? ' · given ' + ago(g.created_at) : '') + '</small>' +
            x.parts.map(function (q) {
              var r = { right_n: q.r, total: q.n, mistakes: q.m || [] };
              return '<div style="margin:6px 0 0 10px;padding-left:10px;border-left:3px solid #F5C842"><div class="row" style="justify-content:space-between"><span>' + exLink(new URL('practice/e/' + encodeURIComponent(q.ex) + '.html', location.href).href, q.t) + '</span><b style="color:' + (q.r === q.n ? '#1d7a3c' : '#0E1A33') + '">' + (q.n ? q.r + '/' + q.n : 'done') + '</b></div><small>' + when(q.at) + (q.s ? ' · ' + Math.round(q.s / 60 * 10) / 10 + ' min' : '') + '</small>' + mist(r) + '</div>';
            }).join('') + '</div>';
        }
        return '<div style="padding:8px 0;border-top:1px solid #E6DDC3"><div class="row" style="justify-content:space-between"><span>' + exLink(g.url, g.title) + '</span><b style="color:' + (x.right_n === x.total ? '#1d7a3c' : '#0E1A33') + '">' + (x.total ? x.right_n + '/' + x.total : 'done') + '</b></div><small>done ' + when(x.at) + ' · ' + agoP(x.at) + (g.created_at ? ' · given ' + ago(g.created_at) : '') + (x.secs ? ' · ' + Math.round(x.secs / 60 * 10) / 10 + ' min' : '') + '</small>' +
          mist(x) + '</div>';
      }).join('');
    }).catch(function (e) { var el = $('pm-hist'); if (el) el.textContent = 'The history could not be loaded' + (e && e.message ? ': ' + e.message : '') + '. Close this and open it again.'; });
  }
  /* =====================================================================
     REMIND: a private page for one student (their own homework, done and not done) and a message with its link.
     The site sends nothing; the teacher sends it from Gmail / the mail app, or copies it.
     ===================================================================== */
  var rm = null;
  var RLANG = {
    cz: { subject: 'Cvičení na doma', hi: 'Ahoj,', missing: 'ještě ti chybí tato cvičení na doma:', alldone: 'všechna cvičení na doma už máš hotová, super!', page: 'Všechno najdeš na své stránce (je jen tvoje, nikomu ji neposílej):', bye: 'Díky!' },
    en: { subject: 'Homework', hi: 'Hi,', missing: 'you still have this homework to do:', alldone: 'you have done all your homework, well done!', page: 'You will find everything on your own page (only yours, please do not share it):', bye: 'Thanks,' }
  };
  function remindOpen(id) {
    var st = pv.d.students.filter(function (x) { return x.id === id; })[0]; if (!st) return;
    var nm = ''; try { nm = ((T.session() || {}).teacher || {}).name || ''; } catch (e) {}
    var lang = 'cz'; try { lang = localStorage.getItem('lf-hwlang') || 'cz'; } catch (e) {}
    rm = { st: st, lang: lang, teacher: nm.split(' ')[0] || '', missing: [], link: '', msgEdited: false, msg: '', busy: true, status: 'Getting the student page…' };
    pv.modal = ''; pv.last = id; redraw(); document.addEventListener('keydown', remindKey); remindDraw(); $('rm-x').focus();
    Promise.all([api('/students/' + id + '/results'), api('/students/' + id + '/link', { method: 'POST', body: {} })]).then(function (a) {
      var done = {}; a[0].results.forEach(function (x) { if (!partly(x)) done[x.code] = 1; });
      rm.missing = (a[0].given || []).filter(function (g) { return !done[g.code]; }).map(function (g) { return g.title; });
      var base = location.href.replace(/[#?].*$/, '').replace(/[^/]*$/, '');
      rm.link = base + 'homework.html?t=' + a[1].token; rm.busy = false; rm.status = ''; remindDraw();
    }).catch(function (e) { rm.busy = false; rm.status = (e && e.message) || 'Something went wrong.'; remindDraw(); });
  }
  function remindKey(e) { if (e.key === 'Escape') remindClose(); }
  function remindClose() { rm = null; document.removeEventListener('keydown', remindKey); var ov = $('rm-bg'); if (ov) ov.remove(); backToRow(); }
  function remindBody() {
    var L = RLANG[rm.lang], l = [L.hi, ''];
    if (rm.missing.length) { l.push(L.missing); rm.missing.slice(0, 8).forEach(function (t) { l.push('- ' + t); }); } else l.push(L.alldone);
    l.push('', L.page, rm.link || '[link]', '', L.bye, rm.teacher);
    return l.join('\n').replace(/\n+$/, '');
  }
  function remindDraw() {
    if (!rm) return;
    var ov = $('rm-bg'); if (!ov) { ov = document.createElement('div'); ov.id = 'rm-bg'; ov.className = 'pmodal'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); (document.querySelector('.tch') || document.body).append(ov); }
    if (!rm.msgEdited) rm.msg = remindBody();
    var dis = rm.busy || !rm.link ? ' disabled' : '';
    var h = '<div class="pbox" style="width:min(640px,100%)"><div class="row" style="justify-content:space-between;align-items:flex-start"><div><h2 style="margin:0;font-size:24px">Remind ' + esc(rm.st.name) + '</h2><div class="fine">A link to their own page (only their homework). You send it yourself.</div></div><button class="tbtn gh" id="rm-x" type="button" aria-label="Close">✕</button></div>';
    h += '<div class="fine" style="margin-top:10px">' + (rm.st.email ? 'To: ' + esc(rm.st.email) : 'No e-mail saved for this student (add one in Edit, or type it in the mail).') + '</div>';
    h += '<h3 class="plab" style="margin:14px 0 4px">Message <select id="rm-lang" class="tsel" style="padding:3px 8px" aria-label="Language"><option value="cz"' + (rm.lang === 'cz' ? ' selected' : '') + '>Čeština</option><option value="en"' + (rm.lang === 'en' ? ' selected' : '') + '>English</option></select></h3>';
    h += '<textarea id="rm-msg" class="tin" rows="10" style="width:100%;box-sizing:border-box" aria-label="Message">' + esc(rm.msg) + '</textarea>';
    h += '<div class="row" style="margin-top:10px;gap:8px;flex-wrap:wrap"><button class="tbtn go" id="rm-gmail" type="button"' + dis + '>Open in Gmail</button><button class="tbtn gh" id="rm-app" type="button"' + dis + '>Open in mail app</button><button class="tbtn gh" id="rm-copy" type="button"' + dis + '>Copy message</button><a class="tbtn gh" id="rm-view" href="' + esc(rm.link || '#') + '" target="_blank" rel="noopener"' + (rm.link ? '' : ' style="display:none"') + '>See their page ↗</a></div>';
    h += '<p class="fine" style="min-height:1.4em">' + esc(rm.status) + '</p></div>';
    keepPlace(ov, h);
    ov.onclick = function (e) { if (e.target === ov) remindClose(); };
    $('rm-x').onclick = remindClose;
    $('rm-lang').onchange = function () { rm.lang = this.value; try { localStorage.setItem('lf-hwlang', rm.lang); } catch (e) {} rm.msgEdited = false; remindDraw(); };
    $('rm-msg').oninput = function () { rm.msg = this.value; rm.msgEdited = true; };
    ['gmail', 'app', 'copy'].forEach(function (k) { $('rm-' + k).onclick = function () { remindSend(k); }; });
  }
  function remindSend(how) {
    if (!rm || !rm.link) return;
    var text = rm.msg, subj = RLANG[rm.lang].subject, to = rm.st.email || '';
    var done = function (t) { rm.status = t; remindDraw(); };
    if (how === 'copy') {
      if (navigator.clipboard) navigator.clipboard.writeText(text).then(function () { done('Copied. Paste it into your mail or chat.'); }, function () { done('Could not copy. Select the message and copy it yourself.'); });
      else done('Could not copy. Select the message and copy it yourself.');
      return;
    }
    var url = how === 'gmail' ? 'https://mail.google.com/mail/?view=cm&fs=1' + (to ? '&to=' + encodeURIComponent(to) : '') + '&su=' + encodeURIComponent(subj) + '&body=' + encodeURIComponent(text)
      : 'mailto:' + encodeURIComponent(to).replace(/%40/g, '@') + '?subject=' + encodeURIComponent(subj) + '&body=' + encodeURIComponent(text);
    if (url.length > 7000) { done('This message is too long for a mail link. Use Copy message.'); return; }
    if (how === 'gmail') window.open(url, '_blank'); else location.href = url;
    done('Opened. ' + (to ? 'Check the address and send it.' : 'Type the address in the To box and send it.'));
  }

  /* =====================================================================
     GIVE HOMEWORK: pick exercises, choose one student or the whole group, and the message opens in Gmail or the mail app (or is copied).
     The site sends nothing and keeps no e-mail addresses: the teacher adds the recipient in the mail.
     ===================================================================== */
  var gv = null, catalog = null;
  var LANG = {
    cz: { subject: 'Cvičení na doma', intro: 'posílám pár cvičení na doma:', hi: 'Ahoj,', end: 'Na začátku klepněte na své jméno. Výsledek se mi pak uloží sám.', one: 'Až to doděláš, výsledek se mi uloží sám. Nic posílat nemusíš.', bye: 'Díky!', pl: 'Cvičení na doma' },
    en: { subject: 'Homework', intro: 'here is some homework for you:', hi: 'Hi,', end: 'Tap your name at the start. Your result then saves for me by itself.', one: 'When you finish, your result saves for me by itself. You do not have to send anything.', bye: 'Thanks,', pl: 'Homework' }
  };
  function loadCatalog() {
    if (catalog) return Promise.resolve(catalog);
    return fetch('practice/catalog.json').then(function (r) { if (!r.ok) throw new Error('The exercise list did not load.'); return r.json(); }).then(function (j) { catalog = j; return j; });
  }
  function giveOpen(o) {
    var d = pv.d, st = o.student ? d.students.filter(function (x) { return x.id === o.student; })[0] : null;
    var gid = st ? st.group_id : o.group, gname = gid ? pgName(gid) : '';
    var nm = ''; try { nm = ((T.session() || {}).teacher || {}).name || ''; } catch (e) {}
    var lang = 'cz'; try { lang = localStorage.getItem('lf-hwlang') || 'cz'; } catch (e) {}
    gv = { st: st, gid: gid, gname: gname, target: st ? 'student' : 'group', picks: [], q: '', lvl: '', typ: '', lang: lang, teacher: nm.split(' ')[0] || '', msgEdited: false, msg: '', busy: false, status: '' };
    pv.modal = ''; pv.last = o.student || ''; redraw();
    document.addEventListener('keydown', giveKey); giveDraw(); if ($('gv-x')) $('gv-x').focus(); loadCatalog().then(giveDraw).catch(function (e) { gv.status = e.message; giveDraw(); });
  }
  function giveBody() {
    var L = LANG[gv.lang], lines = [L.hi, '', L.intro, '[link]'];
    gv.picks.forEach(function (x) { lines.push('- ' + x.t + (x.l ? ' (' + x.l + ')' : '')); });
    lines.push(gv.target === 'student' ? L.one : L.end, '', L.bye, gv.teacher);
    return lines.join('\n').replace(/\n+$/, '');
  }
  /* the teacher changed the text: keep it, only the line of the added or removed exercise changes */
  function giveLine(x, add) {
    if (!gv.msgEdited) return;
    var line = '- ' + x.t + (x.l ? ' (' + x.l + ')' : '');
    if (!add) { gv.msg = gv.msg.split('\n').filter(function (l) { return l !== line; }).join('\n'); return; }
    var l = gv.msg.split('\n'), at = -1; l.forEach(function (t, i) { if (/^- /.test(t) || t.indexOf('[link]') >= 0) at = i; });
    if (at < 0) l.push(line); else l.splice(at + 1, 0, line);
    gv.msg = l.join('\n');
  }
  function giveDraw() {
    if (!gv) return;
    var ov = $('gv-bg'); if (!ov) { ov = document.createElement('div'); ov.id = 'gv-bg'; ov.className = 'pmodal'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); (document.querySelector('.tch') || document.body).append(ov); }
    var keepQ = document.activeElement && document.activeElement.id === 'gv-q' ? document.activeElement.selectionStart : -1;
    if (!gv.msgEdited) gv.msg = giveBody();
    var h = '<div class="pbox" style="width:min(680px,100%)"><div class="row" style="justify-content:space-between;align-items:flex-start;flex-wrap:nowrap"><div><h2 style="margin:0;font-size:24px">Give homework</h2><div class="fine">1 to 3 exercises. You send the message yourself; the site sends nothing.</div></div><button class="tbtn gh" id="gv-x" type="button" aria-label="Close">✕</button></div>';
    h += '<h3 class="plab" style="margin:14px 0 4px">For</h3><div class="row" style="gap:14px">';
    if (gv.st) h += '<label><input type="radio" name="gv-t" value="student"' + (gv.target === 'student' ? ' checked' : '') + '> Only ' + esc(gv.st.name) + '</label>';
    if (gv.gid) h += '<label><input type="radio" name="gv-t" value="group"' + (gv.target === 'group' ? ' checked' : '') + '> Whole group: ' + esc(gv.gname) + '</label>';
    h += '</div>';
    var mm = giveMail(); h += '<div class="fine" style="margin-top:4px">' + (gv.target === 'student' ? (mm.to ? 'To: ' + esc(mm.to) : 'No e-mail saved for this student (add one in Edit, or type it in the mail).') : (mm.bcc ? 'Bcc: ' + mm.bcc.split(',').length + ' of ' + mm.all + ' have an e-mail (students do not see each other\'s addresses).' + (mm.miss.length ? ' <b>Without one:</b> ' + esc(mm.miss.slice(0, 12).join(', ')) + (mm.miss.length > 12 ? '…' : '') + '. Send them the link another way.' : '') : 'No e-mails saved in this group. Type them in the mail.')) + '</div>';
    h += '<h3 class="plab" style="margin:14px 0 4px">Exercises (' + gv.picks.length + ' of 3)</h3>';
    if (gv.picks.length) h += '<div class="row" style="gap:6px;flex-wrap:wrap;margin-bottom:6px">' + gv.picks.map(function (x, i) { return '<button class="tbtn gh gv-rm" data-i="' + i + '" type="button" title="Remove">' + esc(x.t) + ' ✕</button>'; }).join('') + '</div>';
    if (!catalog) h += '<p class="fine">' + esc(gv.status || 'Loading the exercises…') + '</p>';
    else {
      var types = {}; catalog.forEach(function (x) { types[x.y] = 1; });
      h += '<div class="row" style="gap:8px;flex-wrap:wrap"><input id="gv-q" class="tin" type="search" style="flex:1;min-width:160px" placeholder="Search exercises" maxlength="60" value="' + esc(gv.q) + '" aria-label="Search exercises">' +
        '<select id="gv-l" class="tsel" aria-label="Level"><option value="">All levels</option>' + ['A1', 'A2', 'B1', 'B2', 'C1'].map(function (l) { return '<option' + (gv.lvl === l ? ' selected' : '') + '>' + l + '</option>'; }).join('') + '</select>' +
        '<select id="gv-y" class="tsel" aria-label="Type"><option value="">All types</option>' + Object.keys(types).sort().map(function (y) { return '<option' + (gv.typ === y ? ' selected' : '') + '>' + esc(y) + '</option>'; }).join('') + '</select></div>';
      var q = plain(gv.q.trim()), hits = catalog.filter(function (x) { return (!gv.lvl || x.l === gv.lvl) && (!gv.typ || x.y === gv.typ) && (!q || plain(x.t + ' ' + x.p + ' ' + x.d).indexOf(q) >= 0); });
      h += '<div class="gv-list" style="max-height:240px;overflow:auto;margin-top:8px;border:1.5px solid #E6DDC3;border-radius:10px">';
      hits.slice(0, 40).forEach(function (x) {
        var on = gv.picks.some(function (p) { return p.i === x.i; });
        h += '<div class="row" style="gap:8px;padding:8px 10px;border-top:1px solid #E6DDC3;align-items:flex-start"><div style="flex:1;min-width:0"><b>' + esc(x.t) + '</b> <span class="fine"> ' + esc(x.l) + ' · ' + esc(x.y) + '</span><div class="fine">' + esc(x.d) + '</div></div>' +
          '<a href="practice/e/' + encodeURIComponent(x.i) + '.html" target="_blank" rel="noopener" class="fine">Preview ↗</a><button class="tbtn ' + (on ? 'gh' : 'go') + ' gv-add" data-i="' + esc(x.i) + '" type="button"' + (!on && gv.picks.length >= 3 ? ' disabled' : '') + '>' + (on ? 'Added' : 'Add') + '</button></div>';
      });
      if (!hits.length) h += '<p class="fine" style="padding:8px 10px;margin:0">Nothing matches.</p>';
      else if (hits.length > 40) h += '<p class="fine" style="padding:8px 10px;margin:0">Showing 40 of ' + hits.length + '. Search to narrow it.</p>';
      h += '</div>';
    }
    h += '<h3 class="plab" style="margin:14px 0 4px">Message <select id="gv-lang" class="tsel" style="padding:3px 8px" aria-label="Language"><option value="cz"' + (gv.lang === 'cz' ? ' selected' : '') + '>Čeština</option><option value="en"' + (gv.lang === 'en' ? ' selected' : '') + '>English</option></select></h3>';
    h += '<textarea id="gv-msg" class="tin" rows="8" style="width:100%;box-sizing:border-box" aria-label="Message">' + esc(gv.msg) + '</textarea><div class="fine">The [link] is made when you press one of the buttons below.</div>';
    var pref = ''; try { pref = localStorage.getItem('lf-mailpref') || ''; } catch (e) {}
    var dis = !gv.picks.length || gv.busy ? ' disabled' : '';
    h += '<div class="row" style="margin-top:10px;gap:8px;flex-wrap:wrap"><button class="tbtn ' + (pref === 'gmail' || !pref ? 'go' : 'gh') + '" id="gv-gmail" type="button"' + dis + '>Open in Gmail</button><button class="tbtn ' + (pref === 'app' ? 'go' : 'gh') + '" id="gv-app" type="button"' + dis + '>Open in mail app</button><button class="tbtn ' + (pref === 'copy' ? 'go' : 'gh') + '" id="gv-copy" type="button"' + dis + '>' + (/^Copied/.test(gv.status) ? 'Copied ✓' : 'Copy message') + '</button></div>';
    h += '<p class="fine" id="gv-st" role="status" style="min-height:1.4em' + (gv.status ? ';font-weight:700' : '') + '">' + esc(gv.status) + '</p></div>';
    keepPlace(ov, h);
    var $g = function (id) { return $(id); };
    ov.onclick = function (e) { if (e.target === ov) giveClose(); };
    $g('gv-x').onclick = giveClose;
    ov.querySelectorAll('input[name=gv-t]').forEach(function (r) { r.onchange = function () { gv.target = r.value; gv.status = ''; giveDraw(); }; });
    ov.querySelectorAll('.gv-rm').forEach(function (b) { b.onclick = function () { var out = gv.picks.splice(+b.dataset.i, 1)[0]; giveLine(out, false); gv.status = ''; giveDraw(); }; });
    ov.querySelectorAll('.gv-add').forEach(function (b) { b.onclick = function () {
      var x = catalog.filter(function (c) { return c.i === b.dataset.i; })[0]; if (!x) return;
      var at = gv.picks.findIndex(function (p) { return p.i === x.i; });
      if (at >= 0) { gv.picks.splice(at, 1); giveLine(x, false); } else if (gv.picks.length < 3) { gv.picks.push(x); giveLine(x, true); }
      gv.status = ''; giveDraw();
    }; });
    var q2 = $g('gv-q'); if (q2) { q2.oninput = function () { gv.q = q2.value; giveDraw(); }; if (keepQ >= 0) { q2.focus(); q2.setSelectionRange(keepQ, keepQ); } }
    var l2 = $g('gv-l'); if (l2) l2.onchange = function () { gv.lvl = l2.value; giveDraw(); };
    var y2 = $g('gv-y'); if (y2) y2.onchange = function () { gv.typ = y2.value; giveDraw(); };
    $g('gv-lang').onchange = function () { gv.lang = this.value; try { localStorage.setItem('lf-hwlang', gv.lang); } catch (e) {} gv.msgEdited = false; giveDraw(); };
    $g('gv-msg').oninput = function () { gv.msg = this.value; gv.msgEdited = true; };
    $g('gv-gmail').onclick = function () { giveSend('gmail'); };
    $g('gv-app').onclick = function () { giveSend('app'); };
    $g('gv-copy').onclick = function () { giveSend('copy'); };
  }
  function giveKey(e) { if (e.key === 'Escape') giveClose(); }
  function giveClose() { gv = null; document.removeEventListener('keydown', giveKey); var ov = $('gv-bg'); if (ov) ov.remove(); backToRow(); }
  /* who the mail goes to: one student = To; a whole group = Bcc, so students do not see each other's addresses */
  function giveMail() {
    if (!gv) return { to: '', bcc: '' };
    if (gv.target === 'student' && gv.st) return { to: (gv.st.email || ''), bcc: '' };
    var list = pv.d.students.filter(function (x) { return x.group_id === gv.gid && x.email; }).map(function (x) { return x.email; });
    var grp = pv.d.students.filter(function (x) { return x.group_id === gv.gid; });
    return { to: '', bcc: list.join(','), all: grp.length, miss: grp.filter(function (x) { return !x.email; }).map(function (x) { return x.name; }) };
  }
  function giveSend(how) {
    if (!gv || !gv.picks.length || gv.busy) return;
    var L = LANG[gv.lang], base = location.href.replace(/[#?].*$/, '').replace(/[^/]*$/, ''), ids = gv.picks.map(function (x) { return x.i; });
    var o = gv.picks.length === 1
      ? { kind: 'exercise', title: gv.picks[0].t, url: base + 'practice/e/' + encodeURIComponent(ids[0]) + '.html' }
      : { kind: 'playlist', title: gv.picks.map(function (x) { return x.t; }).join(' + ').slice(0, 150), url: base + 'practice/playlist.html?p=' + ids.map(encodeURIComponent).join(',') + '&t=' + encodeURIComponent(L.pl) };
    o.label = '';
    if (gv.target === 'student' && gv.st) o.student = gv.st.id; else if (gv.gid) o.group = gv.gid; else { gv.status = 'Choose who it is for.'; giveDraw(); return; }
    var win = null; if (how === 'gmail') { try { win = window.open('', '_blank'); } catch (e) {} } /* opened now, filled after the link exists, so the browser does not block it */
    gv.busy = true; gv.status = 'Making the link…'; var msg = gv.msg;
    try { localStorage.setItem('lf-mailpref', how); } catch (e) {}
    /* pressing a second button (Gmail, then Copy) sends the same link again, it does not give the homework twice */
    var key = [o.url, o.student || '', o.group || ''].join('|');
    (gv.made && gv.made.key === key ? Promise.resolve(gv.made.j) : T.createShare(o)).then(function (j) {
      gv.made = { key: key, j: j };
      var rc = giveMail(), u = new URL(o.url); u.searchParams.set('h', j.share.code);
      var text = msg.indexOf('[link]') >= 0 ? msg.replace('[link]', u.href) : msg + '\n' + u.href, subj = L.subject;
      gv.busy = false; lv.shares = null; /* the chart of levels reads the links again */ refresh();
      var done = function (t) { gv.status = t; giveDraw(); };
      if (how === 'copy') {
        if (navigator.clipboard) navigator.clipboard.writeText(text).then(function () { done('Copied. Paste it into your mail or chat. The link is saved, so results will show up here.'); }, function () { done('Could not copy. Select the message and copy it yourself.'); });
        else done('Could not copy. Select the message and copy it yourself.');
        return;
      }
      var url = how === 'gmail'
        ? 'https://mail.google.com/mail/?view=cm&fs=1' + (rc.to ? '&to=' + encodeURIComponent(rc.to) : '') + (rc.bcc ? '&bcc=' + encodeURIComponent(rc.bcc) : '') + '&su=' + encodeURIComponent(subj) + '&body=' + encodeURIComponent(text)
        : 'mailto:' + encodeURIComponent(rc.to).replace(/%40/g, '@') + '?' + (rc.bcc ? 'bcc=' + encodeURIComponent(rc.bcc) + '&' : '') + 'subject=' + encodeURIComponent(subj) + '&body=' + encodeURIComponent(text);
      if (url.length > 7000) { if (win) win.close(); done('This message is too long for a mail link. Use Copy message.'); return; }
      if (how === 'gmail') { if (win) win.location.href = url; else window.open(url, '_blank'); } else location.href = url;
      done('Opened. ' + (rc.to || rc.bcc ? 'Check the address and send it.' : 'Type the address in the To box and send it.') + ' The link is saved, so results will show up here.');
    }).catch(function (e) { gv.busy = false; if (win) win.close(); gv.status = e.message || 'Something went wrong.'; giveDraw(); });
  }

  function closeModal() { pv.last = pv.modal; pv.modal = ''; redraw(); backToRow(); }
  function studentOpen(id) { pv.modal = id; redraw(); var b = $('pm-x'); if (b) b.focus(); loadHist(); }
  /* after a pop-up closes, the keyboard is back at the student it was opened from */
  function backToRow() { var r = pv.last && $('classapp').querySelector('.prow[data-id="' + pv.last + '"] .phist, .sedit[data-sid="' + pv.last + '"]'); if (r) r.focus({ preventScroll: true }); }
  /* draws a pop-up again without losing the scroll position or the focused button */
  function keepPlace(ov, h) {
    var a = ov.contains(document.activeElement) ? document.activeElement : null, id = a && a.id, di = a && a.dataset.i, cl = a && (a.classList.contains('gv-add') ? '.gv-add' : ''), nm = a && a.name === 'gv-t' ? a.value : '';
    var pos = ['.pbox', '.gv-list'].map(function (s) { var e = ov.querySelector(s); return e ? e.scrollTop : 0; });
    ov.innerHTML = h;
    ['.pbox', '.gv-list'].forEach(function (s, i) { var e = ov.querySelector(s); if (e) e.scrollTop = pos[i]; });
    var f = id ? $(id) : cl ? ov.querySelector(cl + '[data-i="' + di + '"]') : nm ? ov.querySelector('input[value="' + nm + '"]') : null;
    if (a && (!f || f.disabled)) f = ov.querySelector('#gv-x,#rm-x');
    if (f) f.focus({ preventScroll: true });
  }

  /* the student pop-up, in both modes */
  function modalWire() {
    var on = function (id, fn) { var e = $(id); if (e) e.onclick = fn; };
    if (pv.modal) {
      var bg = $('pm-bg'); if (bg) { bg.onclick = function (e) { if (e.target === bg) closeModal(); }; }
      on('pm-x', closeModal);
      on('pm-give', function () { giveOpen({ student: pv.modal }); });
      on('pm-remind', function () { remindOpen(pv.modal); });
      on('pm-save', function () {
        var box = $('pm-bg');
        api('/students/' + pv.modal, { method: 'POST', body: { name: box.querySelector('.e-n').value, nick: box.querySelector('.e-k').value, groupName: groupVal(box.querySelector('.e-g')), note: box.querySelector('.e-o').value, email: box.querySelector('.e-e').value } }).then(function () { pv.modal = ''; return refresh(); }).catch(function (e) { alert(e.message); });
      });
      on('pm-del', function () {
        var b = $('pm-del'); if (b.dataset.sure !== '1') { b.dataset.sure = '1'; b.textContent = 'Really delete? Press again'; return; }
        api('/students/' + pv.modal, { method: 'DELETE' }).then(function () { pv.modal = ''; return refresh(); });
      });
      on('pm-merge', function () {
        var other = $('pm-bg').querySelector('.e-m').value; if (!other) return;
        api('/students/' + other + '/merge', { method: 'POST', body: { into: pv.modal } }).then(function () { pv.modal = ''; return refresh(); }).catch(function (e) { alert(e.message); });
      });
    }
  }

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
      api('/students', { method: 'POST', body: { name: n, nick: $('a-k').value, groupName: groupVal($('a-g')), note: $('a-o').value, email: $('a-e') ? $('a-e').value : '' } }).then(function () { pv.adding = false; return privOpen(); }).catch(function (e) { $('a-save').disabled = false; $('a-err').textContent = e.message; });
    });
    on('a-many', function () {
      var v = $('a-list').value; if (!v.trim()) return;
      api('/students', { method: 'POST', body: { names: v, groupName: groupVal($('a-g')) } }).then(function (j) { var m = addedText(j); if (j.added) pv.adding = false; return j.added ? privOpen().then(function () { if (m) alert(m); }) : ($('a-err').textContent = m); }).catch(function (e) { $('a-err').textContent = e.message; });
    });
    app.querySelectorAll('.exl').forEach(function (a) { a.onclick = function (e) { e.stopPropagation(); }; });
    app.querySelectorAll('.prem').forEach(function (b) { b.onclick = function (e) { e.stopPropagation(); remindOpen(b.dataset.id); }; });
    app.querySelectorAll('.prow').forEach(function (tr) { tr.onclick = function (e) { if (e.target.closest && (e.target.closest('a') || e.target.closest('.prem') || e.target.closest('.pgive'))) return; studentOpen(tr.dataset.id); }; });
    app.querySelectorAll('.pgive').forEach(function (b) { b.onclick = function () { giveOpen({ student: b.dataset.id }); }; });
    modalWire();
    on('p-gren', function () { var n = prompt('New name', pgName(pv.group)); if (n && n.trim()) api('/groups/' + pv.group, { method: 'POST', body: { name: n } }).then(privOpen).catch(function (e) { alert(e.message); }); });
    on('p-gdel', function () {
      var b = $('p-gdel'); if (b.dataset.sure !== '1') { b.dataset.sure = '1'; b.textContent = 'Really? The students stay, links given to the group stop working'; return; }
      api('/groups/' + pv.group, { method: 'POST', body: { remove: true } }).then(function () { pv.group = ''; return privOpen(); }).catch(function (e) { b.textContent = e.message; });
    });
    on('p-giveg', function () { giveOpen({ group: pv.group }); });
    on('p-csv', function () {
      var qv = function (x) { return '"' + String(x == null ? '' : x).replace(/"/g, '""') + '"'; };
      var lines = [['Name', 'Nickname', 'E-mail', 'Group', 'Note', 'Homework this week', 'Exercises done', 'Of that last 7 days', 'Of that without homework', 'Last active'].map(qv).join(',')];
      privRows().forEach(function (r) {
        var hw = weekHw(r).map(function (x) { return x.title + ': ' + (x.done ? 'done' + (x.status.total ? ' ' + x.status.right + '/' + x.status.total : '') : x.part ? x.status.have + ' of ' + x.status.need + ' done' : 'not yet'); }).join('; ');
        lines.push([r.name, r.nick, r.email || '', pgName(r.group_id), r.note, hw, exTotal(r), r.exWeek || 0, r.own || 0, r.last_at ? new Date(r.last_at * 1000).toISOString().slice(0, 10) : ''].map(qv).join(','));
      });
      var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['\ufeff' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8' })); a.download = 'students.csv';
      document.body.append(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
    });
    on('p-sw', function (e) { e.preventDefault(); api('/me', { method: 'POST', body: { mode: 'school' } }).then(function (j) { var s = T.session(); if (s) { s.teacher = j.teacher; T.saveSession(s); } setMode('school'); open(); }); });
  }

  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && pv.modal && $('pm-bg')) closeModal(); });
  window.lfClassUI = { open: open };
})();
