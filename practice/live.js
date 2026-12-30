/* Play Together (was Quiz Live), teacher's board. Pick a multiple-choice exercise, open a room, show the QR, press Start.
   The room lives on the teacher server (teacher-worker/src/games.js); this page only draws it and presses the buttons. */
(function () {
  'use strict';
  var T = window.lfTeacher, EX = window.EXERCISES || {};
  var app = document.getElementById('app');
  var LETTERS = ['A', 'B', 'C', 'D'];
  var UI = window.LFLive;
  var game = null;      /* {code} once a room is open */
  var st = null;        /* last state from the server */
  var deadline = 0;     /* when the question time ends, by this computer's clock */
  var timer = null, poll = null, revealed = -1, busy = false;
  var chosen = null, ended = false;

  function h(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function clear() { app.textContent = ''; }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function pic(n) { return n ? (n.indexOf('.') >= 0 ? 'img/' + n : 'img/' + n + '.jpg') : ''; }
  function party(on) { document.body.classList.toggle('party', on); if (on) UI.ambient(); if (stopCount) { stopCount(); stopCount = null; } }
  var stopCount = null, lastTotals = null;
  function call(path, opt) { return T.api(path, opt); }

  /* exercises that can be played as a quiz: every item has a question and 2 to 4 text options, one right */
  function usable(e) {
    if (!e || e.type !== 'quiz' || !Array.isArray(e.items) || e.items.length < 5) return false;
    return e.items.every(function (x) { return x && typeof x.q === 'string' && x.q.length < 300 && Array.isArray(x.options) && x.options.length >= 2 && x.options.length <= 4 && x.options.every(function (o) { return typeof o === 'string' && o && o.length < 120; }) && x.answer >= 0 && x.answer < x.options.length; });
  }

  /* ---------- 1. sign in check + pick an exercise ---------- */
  function start() {
    party(false); clear();
    if (!T || !T.on || !T.signedIn()) {
      var c = h('div', 'lv-card');
      var t0 = h('h1'); t0.append('Play ', h('em', '', 'Together')); c.append(t0, h('p', 'lv-kick', 'Coffee table'), h('p', 'lv-sub', 'A class game: students scan a QR code, type their name and answer together. You run it from here, so you need to be signed in as a teacher.'));
      var a = h('a', 'lv-btn', 'Sign in as a teacher'); a.href = '../teacher.html'; a.style.textDecoration = 'none'; a.style.display = 'inline-block';
      c.append(a); app.append(c); return;
    }
    call('/me').then(pick, function () { start(); });
  }

  function pick() {
    party(false); clear();
    var list = Object.keys(EX).filter(function (k) { return usable(EX[k]); }).map(function (k) { return { id: k, e: EX[k] }; });
    var sel = null;
    var t1 = h('h1'); t1.append('Play ', h('em', '', 'Together')); app.append(t1, h('p', 'lv-kick', 'Coffee table'), h('p', 'lv-sub', 'Pick a quiz. Your students answer on their phones, you show the question on the board. Right and fast earns more points.'));
    var card = h('div', 'lv-card');
    var q = h('input', 'lv-in'); q.type = 'search'; q.placeholder = 'Search: past simple, travel, B1…'; q.style.width = '100%'; q.setAttribute('aria-label', 'Search exercises');
    var ul = h('ul', 'lv-list');
    var opts = h('div', 'lv-row'); opts.style.marginTop = '14px';
    var nSel = h('select', 'lv-in'); [['6', '6 questions'], ['10', '10 questions'], ['15', '15 questions']].forEach(function (o) { var op = h('option', '', o[1]); op.value = o[0]; nSel.append(op); }); nSel.value = '10';
    var sSel = h('select', 'lv-in'); [['10', '10 seconds each'], ['15', '15 seconds each'], ['20', '20 seconds each'], ['30', '30 seconds each']].forEach(function (o) { var op = h('option', '', o[1]); op.value = o[0]; sSel.append(op); }); sSel.value = '10';
    var mSel = h('select', 'lv-in'); [['live', 'Everyone together (I show each question)'], ['race', 'Race: each student at their own pace']].forEach(function (o) { var op = h('option', '', o[1]); op.value = o[0]; mSel.append(op); }); mSel.setAttribute('aria-label', 'Game type');
    var go = h('button', 'lv-btn', 'Open the game'); go.disabled = true;
    var err = h('p', 'lv-err'); err.hidden = true;
    opts.append(mSel, nSel, sSel, go);
    function paint() {
      ul.textContent = '';
      var t = q.value.trim().toLowerCase();
      var shown = list.filter(function (x) { return !t || (x.e.title + ' ' + (x.e.pack || '') + ' ' + (x.e.level || '')).toLowerCase().indexOf(t) >= 0; }).slice(0, 60);
      if (!shown.length) { var li = h('li', 'lv-msg', 'No quiz found. Try another word.'); ul.append(li); }
      shown.forEach(function (x) {
        var li = h('li'), b = h('button'); b.type = 'button';
        if (sel === x.id) b.className = 'on';
        if (x.e.icon) { var ic = h('img'); ic.src = pic(x.e.icon); ic.alt = ''; b.append(ic); }
        b.append(h('b', '', x.e.title), h('small', '', (x.e.level || '') + ' · ' + x.e.items.length + ' questions'));
        b.onclick = function () { sel = x.id; go.disabled = false; paint(); };
        li.append(b); ul.append(li);
      });
    }
    q.oninput = paint; paint();
    go.onclick = function () {
      var e = EX[sel], n = Math.min(parseInt(nSel.value, 10), e.items.length);
      var items = shuffle(e.items).slice(0, n).map(function (it) {
        var order = shuffle(it.options.map(function (_, i) { return i; })); /* shuffled answers, so a neighbour's phone is no help */
        return { q: it.q, img: pic(it.img), options: order.map(function (i) { return it.options[i]; }), right: order.indexOf(it.answer) };
      });
      go.disabled = true; err.hidden = true;
      call('/games', { method: 'POST', body: { ex: sel, title: e.title, icon: pic(e.icon), secs: parseInt(sSel.value, 10), mode: mSel.value, qs: items.map(function (x) { return { q: x.q, img: x.img, options: x.options }; }), key: items.map(function (x) { return x.right; }) } })
        .then(function (r) { game = { code: r.code, title: e.title, icon: pic(e.icon), mode: mSel.value }; revealed = -1; ended = false; st = null; chosen = null; lobby(); begin(); })
        .catch(function (x) { err.textContent = x.message; err.hidden = false; go.disabled = false; });
    };
    card.append(q, ul, opts, err); app.append(card);
    var tip = h('p', 'lv-msg', 'Only multiple-choice quizzes appear here. More games are coming.'); app.append(tip);
  }

  /* ---------- polling ---------- */
  function begin() { clearInterval(poll); poll = setInterval(tick, 2000); tick(); }
  function tick() {
    if (!game || busy) return;
    call('/games/' + game.code).then(function (s) {
      var prev = st; st = s;
      deadline = Date.now() + (s.left || 0);
      if (!prev || prev.state !== s.state || prev.qi !== s.qi) render(); else live();
      /* a race ends by itself when every student has finished */
      if (s.mode === 'race' && s.state === 'q' && !ended && s.players > 0 && s.finished >= s.players) { ended = true; act('end'); }
      /* the board moves on by itself: when time is up or everyone answered, show the answer */
      if (s.mode !== 'race' && s.state === 'q' && revealed !== s.qi && ((s.left || 0) <= 0 || (s.players > 0 && s.answered >= s.players))) { revealed = s.qi; act('reveal'); }
    }).catch(function () {});
  }
  function act(action) {
    busy = true;
    return call('/games/' + game.code + '/host', { method: 'POST', body: { action: action } }).catch(function () {}).then(function () { busy = false; tick(); });
  }

  function render() {
    if (!st) return;
    if (st.state === 'lobby') return lobby();
    if (st.state === 'q') return st.mode === 'race' ? race() : question(false);
    if (st.state === 'reveal') return question(true);
    if (st.state === 'end') return finish();
  }
  function live() {
    if (st.state === 'lobby') { var c = document.getElementById('chips'); if (c) chips(c); }
    if (st.state === 'q' && st.mode === 'race') { var rb = document.getElementById('racebox'); if (rb) raceTable(rb); return; }
    if (st.state === 'q') { var a = document.getElementById('ans'); if (a) a.textContent = st.answered + ' of ' + st.players + ' answered'; }
  }

  function joinUrl() { var u = new URL('join.html', location.href); u.search = '?g=' + game.code; return u.href; }

  /* ---------- 2. lobby: QR and who joined ---------- */
  function chips(box) {
    box.textContent = '';
    (st ? st.top : []).forEach(function (p) {
      var c = h('span', 'lv-chip', p.name), x = h('button', '', '×'); x.type = 'button'; x.title = 'Remove ' + p.name; x.setAttribute('aria-label', 'Remove ' + p.name);
      x.onclick = function () { call('/games/' + game.code + '/kick', { method: 'POST', body: { pid: p.pid } }).then(tick); };
      c.append(x); box.append(c);
    });
    var cn = document.getElementById('cnt'); if (cn) cn.textContent = st && st.players ? st.players + (st.players === 1 ? ' player is in' : ' players are in') : 'Waiting for the first player…';
    var cu = document.getElementById('lobbycup'); if (cu) UI.setLevel(cu, Math.min(1, ((st && st.players) || 0) / 20 + 0.08));
  }
  function lobby() {
    party(true); clear();
    var top = h('div', 'lv-lobby');
    var left = h('div');
    var q = qrcode(0, 'M'); q.addData(joinUrl()); q.make();
    var qr = h('div', 'lv-qr'); qr.innerHTML = q.createSvgTag({ cellSize: 8, margin: 1, scalable: true });
    left.append(qr);
    var right = h('div');
    var lh = h('div', 'lv-head'); if (game.icon) { var gi = h('img', 'lv-pic'); gi.src = game.icon; gi.alt = ''; gi.style.cssText = 'width:44px;height:44px;animation:none'; lh.append(gi); } lh.append(h('span', 'lv-lab', game.title)); right.append(lh);
    var t = h('h1'); t.append('Scan with your phone, ', h('em', '', 'join'), '.'); right.append(t);
    right.append(h('p', 'lv-sub', 'Or open this page and type the number:'), h('p', 'lv-code', game.code), h('p', 'lv-url', joinUrl().replace(/^https?:\/\//, '').replace(/\?.*/, '')));
    var who = h('div', 'lv-who'); var cp = UI.cup(0.1); cp.id = 'lobbycup'; var wt = h('p', 'lv-msg'); wt.id = 'cnt'; who.append(cp, wt);
    var box = h('div', 'lv-chips'); box.id = 'chips';
    var go = h('button', 'lv-btn big', 'Start the game'); go.onclick = function () { go.disabled = true; act('start'); };
    right.append(who, box); chips(box);
    if (st && st.mode === 'race') right.append(h('p', 'lv-sub', 'Race: each student answers the questions at their own speed. Most right answers wins, the faster the better.'));
    right.append(h('div', 'lv-note', 'Tell your students: stay on the game page. If you leave it during a question, you lose ' + ((st && st.penaltyPoints) || 200) + ' points, and I can see it.'));
    var row = h('div', 'lv-row'); row.append(go);
    var cancel = h('button', 'lv-btn ghost', 'Close this game'); cancel.onclick = function () { if (confirm('Close this game?')) { act('end').then(function () { stop(); pick(); }); } };
    row.append(cancel);
    right.append(row);
    top.append(left, right); app.append(top);
  }
  function stop() { clearInterval(poll); clearInterval(timer); game = null; st = null; }

  /* ---------- 3. question and answer ---------- */
  function bar() {
    clearInterval(timer);
    var fill = document.getElementById('fill'); if (!fill) return;
    var total = st.secs * 1000;
    function upd() {
      var l = Math.max(0, deadline - Date.now());
      fill.style.width = Math.min(100, Math.round(100 * l / total)) + '%';
      var sec = Math.min(st.secs, Math.ceil(l / 1000)), t = document.getElementById('sec');
      if (t) { t.textContent = sec; t.classList.toggle('hot', sec <= 5 && l > 0); }
      fill.classList.toggle('hot', sec <= 5);
    }
    upd(); timer = setInterval(upd, 250);
  }
  function question(reveal) {
    party(true); clear(); clearInterval(timer);
    var head = h('div', 'lv-head');
    head.append(h('span', 'lv-lab', 'Question ' + (st.qi + 1) + ' of ' + st.n), h('span', 'lv-sp'));
    if (!reveal) { var s = h('b', 'lv-sec', ''); s.id = 'sec'; head.append(s); }
    app.append(head);
    if (!reveal) { var tm = h('div', 'lv-timer'), f = h('i'); f.id = 'fill'; tm.append(f); app.append(tm); }
    var qr = h('div', 'lv-qrow'); { var qp = h('p', 'lv-q', st.q.q), qz = UI.cz(st.q.q); if (qz) qp.append(qz); qr.append(qp); }
    if (st.q.img) { var im = h('img', 'lv-pic'); im.src = st.q.img; im.alt = ''; qr.append(im); }
    app.append(qr);
    if (!reveal && st.startsIn > 0) stopCount = UI.countdown(st.startsIn, document.body);
    if (reveal && (st.counts || [])[st.correct] > 0) setTimeout(function () { UI.confetti({ count: 50, y: .32, power: 11 }); }, 250);
    var o = h('div', 'lv-opts board');
    var tot = reveal ? (st.counts || []).reduce(function (a, b) { return a + b; }, 0) : 0;
    st.q.options.forEach(function (t, i) {
      var d = h('div', 'lv-o');
      if (reveal) { d.style.setProperty('--p', (tot ? Math.round(100 * (st.counts[i] || 0) / tot) : 0) + '%'); d.append(h('span', 'lv-bar2')); }
      { var ts = h('span', 'lv-t', t), tz = UI.cz(t); if (tz) ts.append(tz); d.append(h('span', 'lv-l', LETTERS[i]), ts); }
      if (reveal) { d.classList.add(i === st.correct ? 'right' : 'dim'); d.append(h('span', 'lv-n', String((st.counts || [])[i] || 0))); }
      o.append(d);
    });
    app.append(o);
    var foot = h('div', 'lv-row'); foot.style.marginTop = '20px';
    if (!reveal) {
      var a = h('span', 'lv-msg', st.answered + ' of ' + st.players + ' answered'); a.id = 'ans';
      var rv = h('button', 'lv-btn ghost', 'Show the answer'); rv.onclick = function () { revealed = st.qi; act('reveal'); };
      foot.append(a, h('span', 'lv-sp'), rv);
      app.append(foot); bar();
    } else {
      var last = st.qi + 1 >= st.n;
      var nx = h('button', 'lv-btn big', last ? 'Finish: show the results' : 'Next question →'); nx.onclick = function () { nx.disabled = true; act('next'); };
      app.append(h('h2', '', 'Top 5'), h('div', 'lv-card', null), foot);
      app.querySelector('.lv-card').append(table(st.top.slice(0, 5), false, true));
      lastTotals = {}; st.top.forEach(function (r) { lastTotals[r.name] = { rank: r.rank, total: r.total }; });
      foot.append(h('span', 'lv-sp'), nx);
    }
  }

  /* ---------- 3b. race: live leaderboard with everybody's progress ---------- */
  function race() {
    party(true); clear(); clearInterval(timer);
    var head = h('div', 'lv-head'); head.append(h('span', 'lv-lab', game.title + ' · race'), h('span', 'lv-sp'));
    var fin = h('span', 'lv-msg'); fin.id = 'racecnt'; head.append(fin); app.append(head);
    var t = h('h1'); t.append('The race is ', h('em', '', 'on'), '!'); app.append(t);
    var box = h('div', 'lv-card'); box.id = 'racebox'; app.append(box); raceTable(box);
    var row = h('div', 'lv-row'); var end = h('button', 'lv-btn big', 'Finish the race: show the results'); end.onclick = function () { end.disabled = true; ended = true; act('end'); };
    row.append(end); app.append(row);
  }
  function raceTable(box) {
    box.textContent = '';
    var c = document.getElementById('racecnt'); if (c) c.textContent = st.finished + ' of ' + st.players + ' finished';
    var t = h('table', 'lv-board'), hd = h('tr');
    ['#', 'Name', 'Done', 'Points', 'Right'].forEach(function (x, i) { hd.append(h('th', i > 2 ? 'n' : '', x)); }); t.append(hd);
    st.top.forEach(function (r) {
      var tr = h('tr'), nm = h('td', '', r.name);
      if (r.left) nm.append(h('span', 'lv-mv down', 'left the page'));
      var pg = h('td', ''), bar = h('span', 'lv-prog'), fill = h('i'); fill.style.width = Math.round(100 * (r.at || 0) / st.n) + '%'; bar.append(fill); pg.append(bar, h('small', '', ' ' + (r.at || 0) + '/' + st.n));
      tr.append(h('td', '', String(r.rank)), nm, pg, h('td', 'n', String(r.total)), h('td', 'n', String(r.correct))); t.append(tr);
    });
    box.append(t);
  }

  function table(rows, full, moves) {
    var t = h('table', 'lv-board'), hd = h('tr');
    ['#', 'Name', 'Points', 'Right'].concat(full ? ['Left the page'] : []).forEach(function (x, i) { hd.append(h('th', i > 1 ? 'n' : '', x)); });
    t.append(hd);
    rows.forEach(function (r) {
      var tr = h('tr'), nm = h('td', '', r.name), pt = h('td', 'n', String(r.total));
      if (moves && lastTotals && lastTotals[r.name] != null) {
        var d = lastTotals[r.name].rank - r.rank;
        if (d) nm.append(h('span', 'lv-mv ' + (d > 0 ? 'up' : 'down'), (d > 0 ? '↑' : '↓') + Math.abs(d)));
        UI.countUp(pt, lastTotals[r.name].total, r.total, 1000);
      }
      tr.append(h('td', '', String(r.rank)), nm, pt, h('td', 'n', String(r.correct)));
      if (full) tr.append(h('td', 'n pen', r.leaves ? r.leaves + '× (−' + r.penalty + ')' : ''));
      t.append(tr);
    });
    return t;
  }

  /* ---------- 4. the end ---------- */
  function finish() {
    party(true); clear(); clearInterval(timer); clearInterval(poll);
    setTimeout(function () { UI.confetti({ x: .15, y: .55, count: 110, power: 17 }); UI.confetti({ x: .85, y: .55, count: 110, power: 17 }); }, 500);
    setTimeout(function () { UI.confetti({ rain: true, count: 140 }); }, 1100);
    var t = h('h1'); t.append('Well ', h('em', '', 'brewed'), '!'); app.append(t, h('p', 'lv-sub', game.title + ' · ' + st.n + ' questions · ' + st.top.length + ' players'));
    var pod = h('div', 'lv-podium');
    [1, 0, 2].forEach(function (i) { var r = st.top[i]; if (!r) return; var d = h('div', 'p' + (i + 1)); if (i === 0) d.append(UI.cup(1, 'sm')); var sp = h('span', '', '0 points'); UI.countUp(sp, 0, r.total, 1400, function (v) { return v + ' points'; }); d.append(h('span', 'lv-medal', ['1st', '2nd', '3rd'][i]), h('b', '', r.name), sp); pod.append(d); });
    app.append(pod);
    var c = h('div', 'lv-card'); c.append(table(st.top, true));
    if (st.top.some(function (r) { return r.leaves; })) c.append(h('p', 'lv-msg', 'Points were taken off for leaving the game page during a question (' + st.penaltyPoints + ' per question).'));
    app.append(c);
    var row = h('div', 'lv-row');
    var csv = h('button', 'lv-btn', 'Download results (CSV)');
    csv.onclick = function () {
      var q = function (s) { return '"' + String(s).replace(/"/g, '""') + '"'; };
      var lines = [['Rank', 'Name', 'Points', 'Right answers', 'Questions with the page left', 'Points taken off'].join(',')].concat(st.top.map(function (r) { return [r.rank, q(r.name), r.total, r.correct, r.leaves, r.penalty].join(','); }));
      var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['\ufeff' + lines.join('\n')], { type: 'text/csv' })); a.download = 'play-together-' + game.code + '.csv'; a.click();
    };
    var again = h('button', 'lv-btn ghost', 'New game'); again.onclick = function () { stop(); pick(); };
    row.append(csv, again); app.append(row);
  }

  start();
})();
