/* Teacher page, private mode: ONE table of all my students.
   Who I teach, which group, my note, and for the latest homework who did it, who has it to do, who has not.
   Needs assets/teacher.js (window.lfTeacher). Students have no accounts; names are only on the teacher's own list. */
(function () {
  'use strict';
  var T = window.lfTeacher;
  if (!T) return;
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var api = T.api;
  var norm = function (x) { try { return String(x || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); } catch (e) { return String(x || '').toLowerCase(); } };

  var st = { groups: [], students: [], shares: [], results: {}, assigned: {}, group: 'all', q: '', sort: 'name', onlyTodo: false, addOpen: false, edit: '', detail: null, loaded: false };

  var css = '.ps .ps-top{display:flex;gap:12px;align-items:center;justify-content:space-between;flex-wrap:wrap;margin:4px 0 14px}' +
    '.ps h2{margin:0;font:700 26px/1.2 Gelasio,Georgia,serif}.ps h2 small{font:500 15px "DM Sans",Inter,sans-serif;color:#55607A;margin-left:6px}' +
    '.ps .bar{display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin:0 0 10px}' +
    '.ps .bar .tin{flex:1;min-width:180px}' +
    '.ps .pchips{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:0 0 6px}' +
    '.ps .pchip{font:600 14px "DM Sans",Inter,sans-serif;border:1.5px solid #0E1A33;background:transparent;color:#0E1A33;border-radius:999px;padding:7px 14px;cursor:pointer}' +
    '.ps .pchip.on{background:#0E1A33;color:#FFE58A}.ps .pchip.add{border-style:dashed}' +
    '.ps .gtools{font-size:14px;margin:0 0 10px;color:#55607A}' +
    '.ps .addbox{background:#fff;border:2px solid #0E1A33;border-radius:16px;padding:18px 20px;margin:0 0 16px}' +
    '.ps .addbox h3{margin:0 0 10px;font:700 18px "DM Sans",Inter,sans-serif}' +
    '.ps .fgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:10px}' +
    '.ps .fgrid label{display:block;font:600 13px "DM Sans",Inter,sans-serif;color:#55607A;margin-bottom:4px}' +
    '.ps .fgrid .tin,.ps .fgrid .tsel{width:100%;box-sizing:border-box}' +
    '.ps .twrap{overflow-x:auto;border:1px solid #E4DCC6;border-radius:14px;background:#fff}' +
    '.ps table{margin:0;min-width:640px}.ps th{white-space:nowrap;position:sticky;top:0;background:#FBF4E2}' +
    '.ps th.sortable{cursor:pointer}.ps th.sortable:hover{text-decoration:underline}' +
    '.ps td{vertical-align:middle}.ps tr.srow:hover td{background:#FFF9E3}' +
    '.ps .nm{font-weight:600;cursor:pointer;background:none;border:0;padding:0;font-size:15px;color:inherit;text-align:left;font-family:inherit}' +
    '.ps .nm:hover{text-decoration:underline}.ps td small{display:inline;margin-left:6px}' +
    '.ps .note{display:block;min-width:140px;max-width:260px;cursor:text;color:#33405c;border-radius:8px;padding:3px 6px;margin:-3px -6px;font-size:14px}' +
    '.ps .note:hover{background:#FFF1B8}.ps .note.empty{color:#9aa3b8;font-style:italic}' +
    '.ps .note-in{width:100%;box-sizing:border-box;font:inherit;font-size:14px;padding:5px 8px;border:1.5px solid #0E1A33;border-radius:8px}' +
    '.ps .cell{display:inline-block;min-width:62px;text-align:center;font:700 13px "DM Sans",Inter,sans-serif;border-radius:999px;padding:5px 10px;border:1.5px solid transparent;background:none}' +
    '.ps .cell.done{background:#FFE58A;color:#0E1A33}.ps .cell.todo{border-color:#0E1A33;color:#0E1A33}' +
    '.ps .cell.none{color:#b9b19b;font-weight:500;cursor:default}.ps button.cell.none{cursor:pointer}.ps button.cell.none:hover{border-color:#0E1A33;color:#0E1A33}' +
    '.ps button.cell.todo{cursor:pointer}.ps .hw{font:600 13px "DM Sans",Inter,sans-serif;min-width:96px;max-width:130px;white-space:normal;line-height:1.25}' +
    '.ps .hw small{display:block;font-weight:400;margin:2px 0 0}.ps .hw a{font-weight:500;font-size:12px;cursor:pointer}' +
    '.ps .detail td{background:#FFF9E3}.ps .detail .fgrid{margin-bottom:10px}' +
    '.ps .empty-card{text-align:center;padding:28px 16px}.ps .empty-card p{margin:0 0 14px}' +
    '.ps .tip{font-size:14px;color:#55607A;margin:12px 0 0}' +
    '.ps .beta{display:inline-block;font:700 11px "DM Sans",Inter,sans-serif;letter-spacing:.06em;background:#FFE58A;color:#0E1A33;border-radius:6px;padding:2px 7px;vertical-align:middle;margin-left:8px}' +
    '@media(max-width:640px){.ps .hide-s{display:none}.ps table{min-width:0}.ps .note{min-width:0;max-width:110px;font-size:13px}.ps th,.ps td{padding:8px 6px}.ps .hw{min-width:70px}}' +
    'html.ecb-night .ps .addbox,html.ecb-night .ps .twrap{background:#16223F;border-color:#2A3A60}html.ecb-night .ps th{background:#1B2A4D}' +
    'html.ecb-night .ps .pchip{border-color:#F2E6CA;color:#F2E6CA}html.ecb-night .ps .pchip.on{background:#FFE58A;color:#0E1A33}' +
    'html.ecb-night .ps .note{color:#d6dcec}html.ecb-night .ps tr.srow:hover td,html.ecb-night .ps .detail td{background:#1B2A4D}' +
    'html.ecb-night .ps .cell.todo{border-color:#F2E6CA;color:#F2E6CA}html.ecb-night .ps .gtools,html.ecb-night .ps .tip{color:#B8C0D8}';

  function groupName(id) { var g = st.groups.filter(function (x) { return x.id === id; })[0]; return g ? g.name : ''; }
  function ago(t) { if (!t) return ''; var d = Math.floor((Date.now() / 1000 - t) / 86400); return d <= 0 ? 'today' : d === 1 ? 'yesterday' : d + ' days ago'; }
  function shortDate(t) { return new Date(t * 1000).toLocaleDateString(undefined, { day: 'numeric', month: 'short' }); }

  function load() {
    return Promise.all([api('/groups'), api('/students'), api('/matrix?limit=5').catch(function () { return { shares: [], results: [], assigned: [] }; })]).then(function (r) {
      st.groups = r[0].groups; st.students = r[1].students; st.shares = r[2].shares;
      st.results = {}; r[2].results.forEach(function (x) { st.results[x.code + '|' + x.student_id] = x; });
      st.assigned = {}; r[2].assigned.forEach(function (x) { st.assigned[x.code + '|' + x.student_id] = 1; });
      if (st.group !== 'all' && st.group !== 'none' && !st.groups.some(function (g) { return g.id === st.group; })) st.group = 'all';
      st.loaded = true;
    });
  }
  function open() {
    if (!$('ps-css')) { var s = document.createElement('style'); s.id = 'ps-css'; s.textContent = css; document.head.append(s); }
    if (!st.loaded) $('classapp').innerHTML = '<p class="fine">Loading…</p>';
    load().then(draw).catch(function (e) { $('classapp').innerHTML = '<p class="err">' + esc(e.message) + '</p>'; });
  }
  function reload() { return load().then(draw); }

  /* is this student expected to do this homework? */
  function given(sh, s) { return sh.group ? s.group_id === sh.group : !!st.assigned[sh.code + '|' + s.id]; }
  function resOf(sh, s) { return st.results[sh.code + '|' + s.id]; }

  function visible() {
    var q = norm(st.q.trim());
    var latest = st.shares[0];
    var list = st.students.filter(function (s) {
      if (st.group === 'none' ? s.group_id : (st.group !== 'all' && s.group_id !== st.group)) return false;
      if (st.onlyTodo && latest && !(given(latest, s) && !resOf(latest, s))) return false;
      if (!q) return true;
      return norm(s.name).indexOf(q) >= 0 || norm(s.nick).indexOf(q) >= 0 || norm(s.note).indexOf(q) >= 0 || norm(groupName(s.group_id)).indexOf(q) >= 0;
    });
    var key = st.sort;
    list.sort(function (a, b) {
      if (key === 'group') return norm(groupName(a.group_id)).localeCompare(norm(groupName(b.group_id))) || norm(a.name).localeCompare(norm(b.name));
      if (key === 'done') return (b.done - a.done) || norm(a.name).localeCompare(norm(b.name));
      if (key === 'last') return (b.last_at || 0) - (a.last_at || 0) || norm(a.name).localeCompare(norm(b.name));
      return norm(a.name).localeCompare(norm(b.name));
    });
    return list;
  }

  function groupSelect(id, val, withNew) {
    var h = '<select id="' + id + '" class="tsel"><option value="">No group</option>';
    st.groups.forEach(function (g) { h += '<option value="' + g.id + '"' + (g.id === val ? ' selected' : '') + '>' + esc(g.name) + '</option>'; });
    if (withNew) h += '<option value="__new">+ New group…</option>';
    return h + '</select>';
  }

  function draw() {
    var n = st.students.length;
    var h = '<div class="ps">';
    h += '<div class="ps-top"><h2>My students<small>' + n + (n === 1 ? ' student' : ' students') + '</small></h2><button class="tbtn go" id="ps-add" type="button">+ Add student</button></div>';

    if (st.addOpen || !n) h += addBox(!n);

    if (n) {
      /* search + group chips */
      h += '<div class="bar"><input id="ps-q" class="tin" type="search" placeholder="Search a name, nickname, note or group" maxlength="60" value="' + esc(st.q) + '" aria-label="Search students"></div>';
      var noGroup = st.students.filter(function (s) { return !s.group_id; }).length;
      h += '<div class="pchips"><button class="pchip' + (st.group === 'all' ? ' on' : '') + '" data-g="all" type="button">All (' + n + ')</button>';
      st.groups.forEach(function (g) { h += '<button class="pchip' + (st.group === g.id ? ' on' : '') + '" data-g="' + g.id + '" type="button">' + esc(g.name) + ' (' + g.n + ')</button>'; });
      if (st.groups.length && noGroup) h += '<button class="pchip' + (st.group === 'none' ? ' on' : '') + '" data-g="none" type="button">No group (' + noGroup + ')</button>';
      h += '<button class="pchip add" id="ps-newg" type="button">+ New group</button></div>';
      if (st.group !== 'all' && st.group !== 'none') h += '<p class="gtools">Group <b>' + esc(groupName(st.group)) + '</b> · <a href="#" id="ps-rg">Rename</a> · <a href="#" id="ps-dg">Delete group and its students</a></p>';
      h += table();
    }
    h += '<p class="tip">Click a name to change it, move the student to another group, add a nickname or delete. Click a note to type in it. ' +
      (st.groups.length ? '' : 'Tip: make a group (for example <i>Monday 5pm</i>) and choose it when you press <b>Share as homework</b>; then this table also shows who has <i>not</i> done it. ') +
      'Results are kept for 90 days. Names and notes stay until you delete them, and only you see them. Teaching in a school with classes? <a href="#" id="ps-sw">Try school mode (beta)</a>.</p>';
    h += '</div>';
    $('classapp').innerHTML = h;
    wire();
  }

  function addBox(first) {
    var h = '<div class="addbox"><h3>' + (first ? 'Add your first student' : 'Add a student') + '</h3>';
    if (first) h += '<p class="fine" style="margin:0 0 12px">Just a first name (and the first letter of the surname) is enough, like <i>Honza K.</i> No e-mail and no account for the student.</p>';
    h += '<div class="fgrid">' +
      '<div><label for="a-name">Name *</label><input id="a-name" class="tin" type="text" maxlength="60" placeholder="Honza K."></div>' +
      '<div><label for="a-nick">Nickname (optional)</label><input id="a-nick" class="tin" type="text" maxlength="40" placeholder="how you call them"></div>' +
      '<div><label for="a-group">Group (optional)</label>' + groupSelect('a-group', st.group !== 'all' && st.group !== 'none' ? st.group : '', true) + '</div>' +
      '<div><label for="a-note">Note (optional)</label><input id="a-note" class="tin" type="text" maxlength="300" placeholder="e.g. Mondays 5pm, B1, weak on tenses"></div></div>' +
      '<div class="row"><button class="tbtn go" id="a-save" type="button">Add student</button>' + (first ? '' : '<button class="tbtn gh" id="a-cancel" type="button">Close</button>') + '<span class="err" id="a-err" style="align-self:center"></span></div>' +
      '<details style="margin-top:12px"><summary class="fine" style="cursor:pointer">Add many students at once</summary>' +
      '<p class="fine">One name per line. They go to the group above.</p><textarea id="a-many" rows="5" class="tin" style="width:100%;box-sizing:border-box" placeholder="Honza K.\nEva N.\nPetr S." maxlength="12000"></textarea>' +
      '<div class="row"><button class="tbtn gh" id="a-many-go" type="button">Add all</button></div></details></div>';
    return h;
  }

  function table() {
    var list = visible();
    var hw = st.shares;
    var latest = hw[0];
    var h = '';
    if (latest) {
      var assignedN = 0, doneN = 0;
      st.students.forEach(function (s) { if (given(latest, s)) { assignedN++; if (resOf(latest, s)) doneN++; } });
      h += '<p class="hello" style="margin:6px 0 8px"><b>Latest homework:</b> ' + esc(latest.title) + ' · ' + shortDate(latest.created) + ' · ' +
        (assignedN ? '<b>' + doneN + '</b> of <b>' + assignedN + '</b> did it' : (latest.sends ? latest.sends + ' sent' : 'nobody has it yet')) +
        (assignedN && assignedN > doneN ? ' <label style="margin-left:12px;font-size:14px;cursor:pointer"><input type="checkbox" id="ps-todo"' + (st.onlyTodo ? ' checked' : '') + '> only show who has not done it</label>' : '') + '</p>';
    } else {
      h += '<p class="fine" style="margin:6px 0 8px">No homework links yet. Open any exercise, press <b>Share as homework</b>, and the new homework appears here as a column.</p>';
    }
    h += '<div class="twrap"><table><thead><tr>' +
      '<th class="sortable" data-s="name">Student' + (st.sort === 'name' ? ' ↓' : '') + '</th>' +
      '<th class="sortable hide-s" data-s="group">Group' + (st.sort === 'group' ? ' ↓' : '') + '</th>' +
      '<th>Note</th>';
    hw.forEach(function (sh, i) {
      h += '<th class="hw' + (i > 1 ? ' hide-s' : '') + '">' + esc(sh.title.length > 34 ? sh.title.slice(0, 33) + '…' : sh.title) + '<small>' + shortDate(sh.created) + (i === 0 ? ' · newest' : '') + '</small>' +
        (sh.group ? '<small>' + esc(groupName(sh.group) || 'class') + '</small>' : '<small><a href="#" data-giveall="' + sh.code + '">Give to all shown</a></small>') + '</th>';
    });
    h += '<th class="sortable num" data-s="done">Done' + (st.sort === 'done' ? ' ↓' : '') + '</th></tr></thead><tbody>';
    if (!list.length) h += '<tr><td colspan="' + (4 + hw.length) + '"><span class="fine">No one matches.</span></td></tr>';
    list.slice(0, 500).forEach(function (s) {
      h += '<tr class="srow"><td><button class="nm" data-edit="' + s.id + '" type="button">' + esc(s.name) + '</button>' + (s.nick ? '<small>“' + esc(s.nick) + '”</small>' : '') + '</td>' +
        '<td class="hide-s">' + esc(groupName(s.group_id)) + '</td>' +
        '<td><span class="note' + (s.note ? '' : ' empty') + '" data-note="' + s.id + '" tabindex="0" role="button" aria-label="Note for ' + esc(s.name) + '">' + (s.note ? esc(s.note) : '+ note') + '</span></td>';
      hw.forEach(function (sh, i) {
        var r = resOf(sh, s), g = given(sh, s), cls = i > 1 ? ' class="hide-s"' : '';
        var c;
        if (r) c = '<span class="cell done" title="Sent ' + ago(r.at) + '">✓ ' + r.right_n + '/' + r.total + '</span>';
        else if (g) c = sh.group ? '<span class="cell todo">not yet</span>' : '<button class="cell todo" data-toggle="' + sh.code + '|' + s.id + '" type="button" title="Click to take this homework back">not yet</button>';
        else c = sh.group ? '<span class="cell none">–</span>' : '<button class="cell none" data-toggle="' + sh.code + '|' + s.id + '" type="button" title="Click: I gave this homework to ' + esc(s.name) + '">give</button>';
        h += '<td' + cls + '>' + c + '</td>';
      });
      h += '<td class="num">' + s.done + '</td></tr>';
      if (st.edit === s.id) h += editRow(s, 4 + hw.length);
    });
    h += '</tbody></table></div>';
    if (list.length > 500) h += '<p class="fine">Showing 500. Search to narrow it.</p>';
    return h;
  }

  function editRow(s, span) {
    var h = '<tr class="detail"><td colspan="' + span + '"><div class="fgrid">' +
      '<div><label for="e-name">Name</label><input id="e-name" class="tin" type="text" maxlength="60" value="' + esc(s.name) + '"></div>' +
      '<div><label for="e-nick">Nickname</label><input id="e-nick" class="tin" type="text" maxlength="40" value="' + esc(s.nick || '') + '"></div>' +
      '<div><label for="e-group">Group</label>' + groupSelect('e-group', s.group_id || '', true) + '</div>' +
      '<div><label for="e-note">Note</label><input id="e-note" class="tin" type="text" maxlength="300" value="' + esc(s.note || '') + '"></div></div>' +
      '<div class="row" style="margin:0 0 10px"><button class="tbtn go" id="e-save" type="button">Save</button><button class="tbtn gh" id="e-close" type="button">Close</button>' +
      '<button class="tbtn gh" id="e-del" type="button">Delete student</button><span class="err" id="e-err" style="align-self:center"></span></div>';
    var others = st.students.filter(function (x) { return x.id !== s.id; });
    if (others.length) {
      h += '<details><summary class="fine" style="cursor:pointer">Same person twice? Merge into another student</summary><div class="row"><select id="e-merge" class="tsel"><option value="">Choose the student to keep…</option>' +
        others.map(function (o) { return '<option value="' + o.id + '">' + esc(o.name) + '</option>'; }).join('') + '</select><button class="tbtn gh" id="e-mergego" type="button">Merge</button></div></details>';
    }
    h += '<div id="e-res" class="fine" style="margin-top:8px">Loading results…</div></td></tr>';
    return h;
  }

  function loadDetail(id) {
    api('/students/' + id + '/results').then(function (j) {
      var box = $('e-res'); if (!box || st.edit !== id) return;
      box.innerHTML = j.results.length ? '<b>Results (last 90 days)</b>' + j.results.map(function (r) {
        return '<div style="margin:6px 0 0"><b>' + esc(r.title) + '</b> · ' + r.right_n + '/' + r.total + ' · ' + ago(r.at) + (r.mistakes.length ? '<small style="display:block;margin:0">Mistakes: ' + r.mistakes.map(esc).join(' · ') + '</small>' : '') + '</div>';
      }).join('') : 'No results in the last 90 days.';
    }).catch(function () {});
  }

  function newGroup(then) {
    var n = prompt('Name of the new group (for example: Monday 5pm, or Pardubice B1)');
    if (!n || !n.trim()) return;
    api('/groups', { method: 'POST', body: { name: n.trim() } }).then(function (j) { return then ? then(j.group) : null; }).then(reload).catch(function (e) { alert(e.message); });
  }

  function wire() {
    var app = $('classapp');
    var on = function (id, fn) { var e = $(id); if (e) e.onclick = fn; };
    on('ps-sw', function (e) {
      e.preventDefault();
      api('/me', { method: 'POST', body: { mode: 'school' } }).then(function (j) { var se = T.session(); if (se) { se.teacher = j.teacher; T.saveSession(se); } var t = $('tab-c'); if (t) t.textContent = 'Classes'; document.dispatchEvent(new CustomEvent('lf-teacher-in', { detail: { mode: 'school' } })); }).catch(function (er) { alert(er.message); });
    });
    on('ps-add', function () { st.addOpen = !st.addOpen; draw(); var f = $('a-name'); if (f) f.focus(); });
    on('a-cancel', function () { st.addOpen = false; draw(); });
    var ag = $('a-group'); if (ag) ag.onchange = function () { if (ag.value === '__new') { ag.value = ''; newGroup(function (g) { st.group = g.id; st.addOpen = true; }); } };
    on('a-save', function () {
      var name = $('a-name').value.trim(); if (!name) { $('a-err').textContent = 'Type a name.'; $('a-name').focus(); return; }
      $('a-save').disabled = true;
      api('/students', { method: 'POST', body: { group: $('a-group').value || undefined, people: [{ name: name, nick: $('a-nick').value, note: $('a-note').value }] } })
        .then(function () { st.addOpen = true; return reload(); }).then(function () { var f = $('a-name'); if (f) f.focus(); })
        .catch(function (e) { $('a-save').disabled = false; $('a-err').textContent = e.message; });
    });
    ['a-name', 'a-nick', 'a-note'].forEach(function (id) { var e = $(id); if (e) e.onkeydown = function (ev) { if (ev.key === 'Enter') $('a-save').click(); }; });
    on('a-many-go', function () {
      var v = $('a-many').value; if (!v.trim()) { $('a-many').focus(); return; }
      $('a-many-go').disabled = true;
      api('/students', { method: 'POST', body: { names: v, group: $('a-group').value || undefined } }).then(function () { st.addOpen = false; return reload(); }).catch(function (e) { $('a-many-go').disabled = false; $('a-err').textContent = e.message; });
    });

    var q = $('ps-q'); if (q) q.oninput = function () { st.q = q.value; var pos = q.selectionStart; draw(); var n = $('ps-q'); n.focus(); n.setSelectionRange(pos, pos); };
    app.querySelectorAll('.pchip[data-g]').forEach(function (b) { b.onclick = function () { st.group = b.dataset.g; st.edit = ''; draw(); }; });
    on('ps-newg', function () { newGroup(function (g) { st.group = g.id; }); });
    on('ps-rg', function (e) { e.preventDefault(); var n = prompt('New name for the group', groupName(st.group)); if (n && n.trim()) api('/groups/' + st.group, { method: 'POST', body: { name: n } }).then(reload); });
    on('ps-dg', function (e) {
      e.preventDefault();
      if (!confirm('Delete the group ' + groupName(st.group) + ' together with all its students and their results? This cannot be undone.')) return;
      api('/groups/' + st.group, { method: 'DELETE' }).then(function () { st.group = 'all'; return reload(); });
    });
    var td = $('ps-todo'); if (td) td.onchange = function () { st.onlyTodo = td.checked; draw(); };
    app.querySelectorAll('th[data-s]').forEach(function (th) { th.onclick = function () { st.sort = th.dataset.s; draw(); }; });

    /* give / take back a homework (links that have no class) */
    app.querySelectorAll('[data-toggle]').forEach(function (b) {
      b.onclick = function () {
        var p = b.dataset.toggle.split('|'), has = !!st.assigned[b.dataset.toggle];
        b.disabled = true;
        api('/assign', { method: 'POST', body: { code: p[0], students: [p[1]], on: !has } }).then(function () { if (has) delete st.assigned[b.dataset.toggle]; else st.assigned[b.dataset.toggle] = 1; draw(); }).catch(function (e) { b.disabled = false; alert(e.message); });
      };
    });
    app.querySelectorAll('[data-giveall]').forEach(function (a) {
      a.onclick = function (e) {
        e.preventDefault();
        var code = a.dataset.giveall, ids = visible().map(function (s) { return s.id; });
        if (!ids.length) return;
        if (ids.length > 3 && !confirm('Give this homework to the ' + ids.length + ' students shown?')) return;
        api('/assign', { method: 'POST', body: { code: code, students: ids } }).then(function () { ids.forEach(function (id) { st.assigned[code + '|' + id] = 1; }); draw(); }).catch(function (er) { alert(er.message); });
      };
    });

    /* notes: click, type, Enter or click away to save */
    app.querySelectorAll('[data-note]').forEach(function (sp) {
      var start = function () {
        var s = st.students.filter(function (x) { return x.id === sp.dataset.note; })[0]; if (!s) return;
        var inp = document.createElement('input'); inp.className = 'note-in'; inp.maxLength = 300; inp.value = s.note || ''; inp.setAttribute('aria-label', 'Note for ' + s.name);
        var done = false;
        var save = function (keep) {
          if (done) return; done = true;
          var v = inp.value.trim();
          if (keep || v === (s.note || '')) { draw(); return; }
          s.note = v; draw();
          api('/students/' + s.id, { method: 'POST', body: { note: v } }).catch(function (e) { alert(e.message); reload(); });
        };
        inp.onkeydown = function (ev) { if (ev.key === 'Enter') save(false); if (ev.key === 'Escape') save(true); };
        inp.onblur = function () { save(false); };
        sp.replaceWith(inp); inp.focus();
      };
      sp.onclick = start;
      sp.onkeydown = function (ev) { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); start(); } };
    });

    /* edit one student */
    app.querySelectorAll('[data-edit]').forEach(function (b) { b.onclick = function () { st.edit = st.edit === b.dataset.edit ? '' : b.dataset.edit; draw(); if (st.edit) loadDetail(st.edit); }; });
    on('e-close', function () { st.edit = ''; draw(); });
    var eg = $('e-group'); if (eg) eg.onchange = function () { if (eg.value === '__new') { var cur = st.students.filter(function (x) { return x.id === st.edit; })[0]; eg.value = cur ? cur.group_id || '' : ''; newGroup(); } };
    on('e-save', function () {
      var name = $('e-name').value.trim(); if (!name) { $('e-err').textContent = 'The name cannot be empty.'; return; }
      $('e-save').disabled = true;
      api('/students/' + st.edit, { method: 'POST', body: { name: name, nick: $('e-nick').value, note: $('e-note').value, group: $('e-group').value || null } })
        .then(function () { st.edit = ''; return reload(); }).catch(function (e) { $('e-save').disabled = false; $('e-err').textContent = e.message; });
    });
    on('e-del', function () {
      var s = st.students.filter(function (x) { return x.id === st.edit; })[0]; if (!s) return;
      if (!confirm('Delete ' + s.name + ' and their results? This cannot be undone.')) return;
      api('/students/' + s.id, { method: 'DELETE' }).then(function () { st.edit = ''; return reload(); });
    });
    on('e-mergego', function () {
      var to = $('e-merge').value; if (!to) { $('e-merge').focus(); return; }
      var a = st.students.filter(function (x) { return x.id === st.edit; })[0], b = st.students.filter(function (x) { return x.id === to; })[0];
      if (!a || !b || !confirm('Merge ' + a.name + ' into ' + b.name + '? ' + a.name + ' is removed and their results move to ' + b.name + '.')) return;
      api('/students/' + a.id + '/merge', { method: 'POST', body: { into: to } }).then(function () { st.edit = ''; return reload(); }).catch(function (e) { alert(e.message); });
    });
  }

  window.lfStudentsUI = { open: open };
})();
