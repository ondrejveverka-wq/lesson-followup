/* Quiz Live, student's phone. No account: scan the QR, type your name (or a nickname), answer.
   If you leave the page during a question, the server takes points off and your teacher sees it. */
(function () {
  'use strict';
  var API = 'https://lessonfollowup-teachers.onrejveverka.workers.dev';
  var app = document.getElementById('app');
  var SHAPES = ['▲', '◆', '●', '■'];
  var code = (new URLSearchParams(location.search).get('g') || '').replace(/\D/g, '').slice(0, 5);
  var pid = '', myName = '', st = null, deadline = 0, poll = null, timer = null, sent = -1, warned = -1, sending = false;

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
    c.append(h('h1', '', 'Join the game'), h('p', 'lv-sub', 'Type the number from the board.'));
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
    c.append(h('h1', '', 'Who are you?'), h('p', 'lv-sub', 'Type your name. If you prefer, a nickname is fine too.'));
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

  function stopAll() { clearInterval(poll); clearInterval(timer); st = null; }
  function run() { st = null; clearInterval(poll); poll = setInterval(tick, 2000); tick(); }
  function tick() {
    api('/games/' + code + '?pid=' + encodeURIComponent(pid)).then(function (s) {
      var prev = st; st = s; deadline = Date.now() + (s.left || 0);
      if (!s.me) { ls('lf-game-pid-' + code, null); pid = ''; stopAll(); return gone(); }
      if (!prev || prev.state !== s.state || prev.qi !== s.qi || prev.me.answered !== s.me.answered || (s.me.leftNow && warned !== s.qi)) render(); else updateStat();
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
      if (st && st.state === 'q' && pid && !st.me.answered) api('/games/' + code + '/leave', { method: 'POST', body: { pid: pid }, keepalive: true }).catch(function () {});
    } else if (pid) tick();
  });

  function statline() {
    var d = h('div', 'ph-stat'); d.id = 'stat';
    d.append(h('span', '', st.me.name), h('span', '', st.me.total + ' points' + (st.me.penalty ? ' (−' + st.me.penalty + ' for leaving the page)' : '')), h('span', '', '#' + st.me.rank));
    return d;
  }
  function updateStat() { var s = document.getElementById('stat'); if (s) s.replaceWith(statline()); }

  function render() {
    clearInterval(timer);
    clear();
    if (st.state === 'lobby') {
      var c = h('div', 'lv-card'); c.append(h('h1', '', 'You are in!'), h('p', 'lv-sub', myName + ', wait for your teacher to start. ' + st.players + ' player' + (st.players === 1 ? '' : 's') + ' so far.'), h('div', 'lv-note', 'Stay on this page. Leaving it during a question costs ' + st.penaltyPoints + ' points, and your teacher sees it.'));
      app.append(c); return;
    }
    app.append(statline());
    if (st.state === 'q') return question();
    if (st.state === 'reveal') return reveal();
    return finish();
  }

  function question() {
    if (st.me.leftNow) { app.append(h('div', 'lv-warn', 'You left the game page during this question: −' + st.penaltyPoints + ' points. Your teacher can see it. Please stay on this page.')); warned = st.qi; }
    var tm = h('div', 'lv-timer'), f = h('i'); f.id = 'fill'; tm.append(f); app.append(tm);
    app.append(h('p', 'lv-q', st.q.q));
    var o = h('div', 'lv-opts');
    st.q.options.forEach(function (t, i) {
      var b = h('button', 'lv-o c' + i, t); b.type = 'button'; b.dataset.shape = SHAPES[i];
      if (st.me.answered) { b.disabled = true; if (st.me.choice === i) b.classList.add('mine'); else b.classList.add('dim'); }
      b.onclick = function () {
        if (sending || st.me.answered) return; sending = true;
        o.querySelectorAll('button').forEach(function (x) { x.disabled = true; }); b.classList.add('mine');
        api('/games/' + code + '/answer', { method: 'POST', body: { pid: pid, q: st.qi, choice: i } }).catch(function () {}).then(function () { sending = false; tick(); });
      };
      o.append(b);
    });
    app.append(o);
    if (st.me.answered) app.append(h('p', 'lv-msg', 'Answer sent. Wait for the others…'));
    var total = st.secs * 1000;
    function upd() { var fl = document.getElementById('fill'); if (fl) fl.style.width = Math.round(100 * Math.max(0, deadline - Date.now()) / total) + '%'; }
    upd(); timer = setInterval(upd, 250);
  }

  function reveal() {
    var m = st.me, c = h('div', 'lv-card');
    if (!m.answered) { c.append(h('div', 'ph-big ph-no', '⏱'), h('h2', '', 'No answer in time')); }
    else if (m.ok) { c.append(h('div', 'ph-big ph-ok', '✓'), h('h2', '', 'Correct! +' + m.pts)); }
    else c.append(h('div', 'ph-big ph-no', '✗'), h('h2', '', 'Not this time'));
    c.append(h('p', 'lv-sub', 'The answer: ' + st.q.options[st.correct]));
    if (m.leftNow) c.append(h('div', 'lv-warn', 'You left the page during this question: −' + st.penaltyPoints + ' points.'));
    app.append(c);
    app.append(h('h2', '', 'Top 5'), board(st.top));
    app.append(h('p', 'lv-msg', 'Look at the board for the next question.'));
  }
  function board(rows) {
    var t = h('table', 'lv-board'), hd = h('tr');
    ['#', 'Name', 'Points'].forEach(function (x, i) { var c = h('th', i > 1 ? 'n' : '', x); if (i > 1) c.style.textAlign = 'right'; hd.append(c); }); t.append(hd);
    rows.forEach(function (r) { var tr = h('tr', r.name === st.me.name ? 'me' : ''); tr.append(h('td', '', String(r.rank)), h('td', '', r.name + (r.leaves ? ' ⚠' : '')), h('td', 'n', String(r.total))); t.append(tr); });
    return t;
  }
  function finish() {
    clearInterval(poll);
    var m = st.me, c = h('div', 'lv-card');
    c.append(h('h1', '', m.rank === 1 ? '🏆 You won!' : 'Game over'), h('p', 'lv-sub', 'You finished #' + m.rank + ' of ' + st.players + ' with ' + m.total + ' points.'));
    if (m.penalty) c.append(h('div', 'lv-warn', 'You lost ' + m.penalty + ' points for leaving the page (' + m.leaves + ' question' + (m.leaves === 1 ? '' : 's') + ').'));
    app.append(c, board(st.top.slice(0, 10)));
    ls('lf-game-pid-' + code, null);
  }

  if (code.length === 5) enter(); else ask();
})();
