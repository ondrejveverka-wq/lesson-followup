/* Play Together, student's phone. No account: scan the QR, type your name (or a nickname), answer.
   If you leave the page during a question, the server takes points off and your teacher sees it. */
(function () {
  'use strict';
  var API = 'https://lessonfollowup-teachers.onrejveverka.workers.dev';
  var app = document.getElementById('app');
  var LETTERS = ['A', 'B', 'C', 'D'];
  var UI = window.LFLive;
  var code = (new URLSearchParams(location.search).get('g') || '').replace(/\D/g, '').slice(0, 5);
  var streak = 0, counted = -1, startAt = 0, shownTotal = 0, stopCount = null;
  var pid = '', myName = '', st = null, deadline = 0, poll = null, timer = null, sent = -1, warned = -1, sending = false, holdUntil = 0;

  document.body.classList.add('party'); UI.ambient();
  function h(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function clear() { app.textContent = ''; }
  function api(path, opt) {
    opt = opt || {};
    return fetch(API + path, { method: opt.method || 'GET', headers: opt.body ? { 'Content-Type': 'application/json' } : {}, body: opt.body ? JSON.stringify(opt.body) : undefined, keepalive: !!opt.keepalive })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { if (!r.ok) { var e = new Error(j.error || 'Something went wrong. Try again.'); e.status = r.status; throw e; } return j; }); });
  }
  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) {} return null; }

  /* ---------- the game number ---------- */
  function ask() {
    clear(); stopAll();
    var c = h('div', 'lv-card');
    var t0 = h('h1'); t0.append('Join the ', h('em', '', 'game')); c.append(h('p', 'lv-kick', 'Play Together · Coffee table'), t0, h('p', 'lv-sub', 'Type the number from the board.'));
    var inp = h('input', 'lv-in'); inp.inputMode = 'numeric'; inp.maxLength = 5; inp.placeholder = '12345'; inp.autocomplete = 'off'; inp.style.width = '100%'; inp.style.fontSize = '32px'; inp.setAttribute('aria-label', 'Game number');
    var go = h('button', 'lv-btn big', 'Next'); go.style.marginTop = '14px'; go.style.width = '100%';
    var err = h('p', 'lv-err'); err.hidden = true;
    function run() {
      var v = inp.value.replace(/\D/g, '');
      if (v.length !== 5) { err.textContent = 'The number has 5 digits.'; err.hidden = false; return; }
      api('/games/' + v).then(function () { code = v; history.replaceState(null, '', '?g=' + v); enter(); }, function (e) { err.textContent = e.message; err.hidden = false; });
    }
    go.onclick = run; inp.onkeydown = function (e) { if (e.key === 'Enter') run(); };
    c.append(inp, go, err); app.append(c); inp.focus();
  }

  /* ---------- your name ---------- */
  function enter() {
    stopAll();
    pid = ls('lf-game-pid-' + code) || '';
    if (pid) { myName = ls('lf-game-name') || 'you'; return run(); }
    clear();
    var c = h('div', 'lv-card');
    var t1 = h('h1'); t1.append('Who ', h('em', '', 'are'), ' you?'); c.append(t1, h('p', 'lv-sub', 'Type your name. A nickname is fine too.'));
    var inp = h('input', 'lv-in'); inp.maxLength = 24; inp.placeholder = 'Your name'; inp.autocomplete = 'given-name'; inp.style.width = '100%'; inp.style.fontSize = '24px'; inp.value = ls('lf-game-name') || ''; inp.setAttribute('aria-label', 'Your name or nickname');
    var go = h('button', 'lv-btn big', 'Join'); go.style.marginTop = '14px'; go.style.width = '100%';
    var err = h('p', 'lv-err'); err.hidden = true;
    function join() {
      var n = inp.value.trim();
      if (!n) { err.textContent = 'Please type your name or a nickname.'; err.hidden = false; return; }
      go.disabled = true;
      api('/games/' + code + '/join', { method: 'POST', body: { name: n } }).then(function (r) { pid = r.pid; myName = r.name; ls('lf-game-pid-' + code, pid); ls('lf-game-name', n); run(); }, function (e) { err.textContent = e.message; err.hidden = false; go.disabled = false; });
    }
    go.onclick = join; inp.onkeydown = function (e) { if (e.key === 'Enter') join(); };
    c.append(inp, go, err);
    c.append(h('div', 'lv-note', 'Stay on this page while the game runs. If you switch to another app during a question, you lose 200 points and your teacher can see it.'));
    app.append(c);
  }

  /* Play Together counts for the streak: the first answer of the day (26 Dec 2026) */
  var counted = false;
  function countDay() {
    if (counted) return; counted = true;
    try { var ps = document.createElement('script'); ps.src = '../assets/progress.js?v=91be179b'; ps.onload = function () { window.lfSync && window.lfSync.tick(); }; document.head.append(ps); } catch (e) {}
  }
  function stopAll() { clearInterval(poll); clearInterval(timer); st = null; }
  function run() { st = null; clearInterval(poll); poll = setInterval(function () { if (!document.hidden) tick(); }, 2500); tick(); }
  function tick() {
    api('/games/' + code + '?pid=' + encodeURIComponent(pid)).then(function (s) {
      var prev = st; st = s; deadline = Date.now() + (s.mode === 'race' && s.me ? s.me.left || 0 : s.left || 0);
      if (!s.me) { ls('lf-game-pid-' + code, null); pid = ''; stopAll(); return gone(); }
      if (holdUntil > Date.now()) return; /* the right answer is on the screen for a moment */
      var rc = s.mode === 'race' && prev && (prev.me.qi !== s.me.qi || prev.me.done !== s.me.done);
      if (!prev || rc || prev.state !== s.state || prev.qi !== s.qi || prev.me.answered !== s.me.answered || (s.me.leftNow && warned !== (s.mode === 'race' ? s.me.qi : s.qi))) render(); else updateStat();
    }).catch(function (e) { if (e.status === 404) { stopAll(); ask(); } });
  }
  function gone() {
    clear();
    var c = h('div', 'lv-card'); c.append(h('h1', '', 'You are out of the game'), h('p', 'lv-sub', 'Your teacher removed you, or the game was closed.'));
    var b = h('button', 'lv-btn', 'Join again'); b.onclick = enter; c.append(b); app.append(c);
  }

  /* leaving the page during a question costs points (the server counts it once per question) */
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'hidden') {
      if (st && st.state === 'q' && pid && !st.me.answered && (st.mode !== 'race' || (!st.me.done && st.me.q && Date.now() >= holdUntil))) api('/games/' + code + '/leave', { method: 'POST', body: { pid: pid }, keepalive: true }).catch(function () {});
    } else if (pid) tick();
  });

  function statline() {
    var d = h('div', 'ph-stat'); d.id = 'stat';
    var pts = h('span'); var pb = h('b', '', st.me.total + ' points'); if (st.me.total !== shownTotal) { UI.countUp(pb, shownTotal, st.me.total, 900, function (v) { return v + ' points'; }); shownTotal = st.me.total; }
    pts.append(pb, st.me.penalty ? ' (−' + st.me.penalty + ' for leaving the page)' : '');
    d.append(h('span', '', st.me.name), pts, h('span', '', '#' + st.me.rank));
    return d;
  }
  function updateStat() { var s = document.getElementById('stat'); if (s) s.replaceWith(statline()); }

  function render() {
    clearInterval(timer); if (stopCount) { stopCount(); stopCount = null; }
    clear();
    if (st.state === 'lobby') {
      var c = h('div', 'lv-card'), t = h('h1'); t.append('You are ', h('em', '', 'in'), '!');
      var w = h('div', 'ph-wait'); w.append(UI.cup(0.6, 'sm'), h('span', '', myName + ', wait for your teacher to start. ' + st.players + ' player' + (st.players === 1 ? '' : 's') + ' so far.'));
      c.append(t, w, h('div', 'lv-note', 'Stay on this page. Leaving it during a question costs ' + st.penaltyPoints + ' points, and your teacher sees it.'));
      app.append(c); return;
    }
    app.append(statline());
    if (st.state === 'q') return st.mode === 'race' ? raceView() : question();
    if (st.state === 'reveal') return reveal();
    return finish();
  }

  function question() {
    if (st.me.leftNow) { app.append(h('div', 'lv-warn', 'You left the game page during this question: −' + st.penaltyPoints + ' points. Your teacher can see it. Please stay on this page.')); warned = st.qi; }
    app.append(h('div', 'lv-head', null)); app.lastChild.append(h('span', 'lv-lab', 'Question ' + (st.qi + 1) + ' of ' + st.n));
    var tm = h('div', 'lv-timer'), f = h('i'); f.id = 'fill'; tm.append(f); app.append(tm);
    var qr = h('div', 'lv-qrow'); { var qp = h('p', 'lv-q', st.q.q), qz = UI.cz(st.q.q); if (qz) qp.append(qz); qr.append(qp); }
    if (st.q.img) { var im = h('img', 'lv-pic'); im.src = st.q.img; im.alt = ''; qr.append(im); }
    app.append(qr);
    startAt = Date.now() + (st.startsIn || 0);
    if (st.startsIn > 0 && !st.me.answered) stopCount = UI.countdown(st.startsIn, document.body);
    var o = h('div', 'lv-opts');
    st.q.options.forEach(function (t, i) {
      var b = h('button', 'lv-o'); b.type = 'button'; { var ts = h('span', 'lv-t', t), tz = UI.cz(t); if (tz) ts.append(tz); b.append(h('span', 'lv-l', LETTERS[i]), ts); }
      if (st.me.answered) { b.disabled = true; if (st.me.choice === i) b.classList.add('mine'); else b.classList.add('dim'); }
      b.onclick = function () {
        if (sending || st.me.answered || Date.now() < startAt - 30) return; sending = true;
        o.querySelectorAll('button').forEach(function (x) { x.disabled = true; if (x !== b) x.classList.add('dim'); }); b.classList.add('mine');
        (countDay(), api('/games/' + code + '/answer', { method: 'POST', body: { pid: pid, q: st.qi, choice: i } })).catch(function () {}).then(function () { sending = false; tick(); });
      };
      o.append(b);
    });
    app.append(o);
    if (st.me.answered) { var w = h('div', 'ph-wait'); w.append(UI.cup(0.7, 'sm'), h('span', '', 'Answer sent. Waiting for the others…')); app.append(w); }
    var total = st.secs * 1000;
    function upd() { var fl = document.getElementById('fill'); if (fl) var l = Math.max(0, deadline - Date.now()); fl.style.width = Math.min(100, Math.round(100 * l / total)) + '%'; fl.classList.toggle('hot', l <= 5000); }
    upd(); timer = setInterval(upd, 250);
  }

  /* ---------- race: my own questions at my own pace ---------- */
  function raceView() {
    var m = st.me;
    if (m.done) {
      var c = h('div', 'lv-card'), t = h('h1'); t.append('You ', h('em', '', 'finished'), '!');
      c.append(t, h('p', 'lv-sub', m.correct + ' right of ' + st.n + ' · ' + m.total + ' points · #' + m.rank + ' so far'));
      var w = h('div', 'ph-wait'); w.append(UI.cup(0.9, 'sm'), h('span', '', 'Waiting for the others. The places can still change.')); c.append(w);
      var k = h('div', 'lv-card'); k.append(board(st.top.slice(0, 5)));
      app.append(c, k);
      if (warned !== -2) { warned = -2; setTimeout(function () { UI.confetti({ y: .35, count: 90, power: 14 }); }, 250); }
      return;
    }
    if (!m.q) { var wc = h('div', 'lv-card'); wc.append(h('h1', '', 'Get ready…')); app.append(wc); return; }
    var qn = m.qi;
    if (m.leftNow) { app.append(h('div', 'lv-warn', 'You left the game page during this question: −' + st.penaltyPoints + ' points. Your teacher can see it. Please stay on this page.')); warned = qn; }
    var hd = h('div', 'lv-head'); hd.append(h('span', 'lv-lab', 'Question ' + (qn + 1) + ' of ' + st.n)); app.append(hd);
    var tm = h('div', 'lv-timer'), f = h('i'); f.id = 'fill'; tm.append(f); app.append(tm);
    var qr = h('div', 'lv-qrow'); { var qp = h('p', 'lv-q', m.q.q), qz = UI.cz(m.q.q); if (qz) qp.append(qz); qr.append(qp); }
    if (m.q.img) { var im = h('img', 'lv-pic'); im.src = m.q.img; im.alt = ''; qr.append(im); }
    app.append(qr);
    startAt = Date.now() + (m.startsIn || 0);
    if (m.startsIn > 0) stopCount = UI.countdown(m.startsIn, document.body);
    var o = h('div', 'lv-opts'), fb = h('div', 'ph-fb'); fb.setAttribute('aria-live', 'polite');
    function send(choice, b) {
      if (sending) return; sending = true;
      o.querySelectorAll('button').forEach(function (x) { x.disabled = true; if (x !== b) x.classList.add('dim'); }); if (b) b.classList.add('mine');
      countDay(); api('/games/' + code + '/answer', { method: 'POST', body: { pid: pid, q: qn, choice: choice } }).then(function (r) {
        var btns = o.querySelectorAll('button');
        btns.forEach(function (x, j) { x.classList.remove('dim', 'mine'); if (j === r.correct) x.classList.add('right'); else if (j === choice) x.classList.add('wrong'); else x.classList.add('dim'); });
        streak = r.right ? streak + 1 : 0;
        if (r.right) { fb.textContent = 'Correct! +' + r.pts + (streak >= 2 ? ' · ' + streak + ' in a row!' : ''); fb.className = 'ph-fb ok'; setTimeout(function () { UI.confetti({ y: .4, count: 50, power: 11 }); }, 100); }
        else { fb.textContent = choice === -1 ? 'Time is up. The answer is ' + m.q.options[r.correct] : 'Not this time. The answer is ' + m.q.options[r.correct]; fb.className = 'ph-fb no'; }
        holdUntil = Date.now() + (r.done ? 1600 : 1400);
        setTimeout(function () { holdUntil = 0; sending = false; st = null; tick(); }, r.done ? 1600 : 1400);
      }, function () { sending = false; holdUntil = 0; st = null; tick(); });
    }
    m.q.options.forEach(function (t, i) {
      var b = h('button', 'lv-o'); b.type = 'button'; { var ts = h('span', 'lv-t', t), tz = UI.cz(t); if (tz) ts.append(tz); b.append(h('span', 'lv-l', LETTERS[i]), ts); }
      b.onclick = function () { if (Date.now() < startAt - 30) return; send(i, b); };
      o.append(b);
    });
    app.append(o, fb);
    var total = st.secs * 1000;
    function upd() {
      var fl = document.getElementById('fill'); if (!fl) return;
      var l = Math.max(0, deadline - Date.now());
      fl.style.width = Math.min(100, Math.round(100 * l / total)) + '%'; fl.classList.toggle('hot', l <= 5000);
      if (l <= 0 && !sending && Date.now() > startAt) send(-1, null); /* time ran out: the next question comes */
    }
    upd(); timer = setInterval(upd, 250);
  }

  function reveal() {
    var m = st.me, c = h('div', 'lv-card ph-res'), top = h('div', 'ph-resrow');
    if (counted !== st.qi) { counted = st.qi; streak = m.ok ? streak + 1 : 0; if (m.ok) setTimeout(function () { UI.confetti({ y: .3, count: 70, power: 12 }); }, 200); }
    var head = h('div');
    if (!m.answered) { top.append(UI.mark('no')); head.append(h('h2', '', 'No answer in time')); }
    else if (m.ok) { top.append(UI.mark('ok')); var hh = h('h2', '', 'Correct! +0'); UI.countUp(hh, 0, m.pts, 900, function (v) { return 'Correct! +' + v; }); head.append(hh); }
    else { top.append(UI.mark('no')); head.append(h('h2', '', 'Not this time')); }
    head.append(h('p', 'lv-msg', 'Answer: ' + st.q.options[st.correct]));
    top.append(head); c.append(top);
    if (streak >= 2) { var sk = h('div', 'ph-streak'); sk.append(UI.cup(1), h('span', '', streak + ' in a row!')); c.append(sk); }
    if (m.leftNow) c.append(h('p', 'ph-pen', 'You left the page: −' + st.penaltyPoints + ' points.'));
    var list = h('ol', 'ph-top');
    st.top.slice(0, 3).forEach(function (r) { var li = h('li', r.name === m.name ? 'me' : ''); li.append(h('span', '', r.rank + '. ' + r.name), h('b', '', String(r.total))); list.append(li); });
    if (m.rank > 3) { var me = h('li', 'me'); me.append(h('span', '', m.rank + '. ' + m.name), h('b', '', String(m.total))); list.append(me); }
    c.append(list);
    app.append(c, h('p', 'lv-msg', 'Look at the board for the next question.'));
  }
  function board(rows) {
    var t = h('table', 'lv-board'), hd = h('tr');
    ['#', 'Name', 'Points'].forEach(function (x, i) { hd.append(h('th', i > 1 ? 'n' : '', x)); }); t.append(hd);
    rows.forEach(function (r) { var tr = h('tr', r.name === st.me.name ? 'me' : ''); tr.append(h('td', '', String(r.rank)), h('td', '', r.name), h('td', 'n' + (r.leaves ? ' pen' : ''), String(r.total) + (r.leaves ? ' (−' + r.penalty + ')' : ''))); t.append(tr); });
    return t;
  }
  function finish() {
    clearInterval(poll);
    if (st.me.rank <= 3) { setTimeout(function () { UI.confetti({ y: .35, count: 140, power: 16 }); }, 300); if (st.me.rank === 1) setTimeout(function () { UI.confetti({ rain: true, count: 120 }); }, 900); }
    var m = st.me, c = h('div', 'lv-card'), t = h('h1');
    if (m.rank === 1) t.append('You ', h('em', '', 'won'), '!'); else t.append('Game ', h('em', '', 'over'));
    c.append(t, h('p', 'lv-sub', 'You finished #' + m.rank + ' of ' + st.players + ' with ' + m.total + ' points.'));
    if (m.rank === 1) c.append(UI.cup(1, ''));
    if (m.penalty) c.append(h('div', 'lv-warn', 'You lost ' + m.penalty + ' points for leaving the page (' + m.leaves + ' question' + (m.leaves === 1 ? '' : 's') + ').'));
    var k = h('div', 'lv-card'); k.append(board(st.top.slice(0, 10)));
    app.append(c, k);
    ls('lf-game-pid-' + code, null);
  }

  if (code.length === 5) enter(); else ask();
})();
