/* Find your level, adaptive (21 Dec 2026). Items live in level-bank.js (per level 12 grammar + 12 vocabulary, one 30-second listening).
   Quick: blocks of 4 items (2 grammar, 2 vocabulary). Medium: blocks of 6 (3 + 3), no listening. Accurate: the same as Medium, then a listening.
   A block is passed with 70% right, failed with 30% or less. In between, 3 (Quick) or 4 (Accurate) more items of the SAME level are asked to be sure.
   The test starts at A2 and only goes up one level after a passed level, so nobody meets C1 items without passing B2. After a failed level it goes one level down
   (never back to a level it already settled). The whole decision lives in step(), so the page and tools/level-sim/sim.js use the very same rules. */
(function () {
  var ORDER = ['A1', 'A2', 'B1', 'B2', 'C1'];
  var CFG = { quick: { n: 4, c: 3, total: 14 }, medium: { n: 6, c: 4, total: 22 }, accurate: { n: 6, c: 4, total: 24 } };
  var NOTE = {
    A1: 'You can handle very simple everyday English. Start with short, easy exercises.',
    A2: 'You can talk about everyday things in simple sentences. Past simple, comparing and everyday vocabulary are a good focus.',
    B1: 'You cope well in most everyday situations. Time to work on tenses, phrasal verbs and longer speaking.',
    B2: 'You are comfortable with complex language. Focus on accuracy, idioms and natural phrasing.',
    C1: 'You are very advanced. Focus on subtle grammar, style and precise vocabulary.'
  };
  function norm(s) { return String(s).toLowerCase().replace(/[’‘]/g, "'").replace(/\s+/g, ' ').trim().replace(/[.!?,]+$/g, '').trim(); }
  function isRight(it, a) {
    if (it.t === 'mc') return a === it.ans;
    var n = norm(a).replace(/'/g, ''); if (!n) return false; /* "'ll stay" and "ll stay" both count */
    return it.ok.some(function (o) { return norm(o).replace(/'/g, '') === n; });
  }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = (Math.random() * (i + 1)) | 0, t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  var B = window.lfLevelBank;

  /* ---------- the engine ---------- */
  function start(mode) {
    var c = CFG[mode] || CFG.quick;
    var st = { mode: mode, cfg: c, li: 1, passed: {}, failed: {}, answers: [], asked: 0, done: false, pool: {}, block: null, cur: null };
    newBlock(st); return st;
  }
  function pool(st, li) { /* grammar and vocabulary items of a level in a random order, taken alternately; an item is never asked twice */
    var L = ORDER[li]; if (!st.pool[L]) st.pool[L] = { g: shuffle(B.items[L].g), v: shuffle(B.items[L].v), k: 'g' };
    return st.pool[L];
  }
  function take(st, li) {
    var p = pool(st, li), k = p.k; if (!p[k].length) k = k === 'g' ? 'v' : 'g';
    var it = p[k].shift(); p.k = p.k === 'g' ? 'v' : 'g';
    return { it: it, level: li, kind: k };
  }
  function newBlock(st) { st.block = { n: 0, right: 0, target: st.cfg.n, confirm: false }; st.cur = take(st, st.li); }
  function step(st, ok) {
    var b = st.block, n0 = st.cfg.n;
    st.asked++; b.n++; if (ok) b.right++;
    st.answers.push({ level: st.cur.level, kind: st.cur.kind, ok: !!ok, it: st.cur.it });
    if (b.n < b.target) { st.cur = take(st, st.li); return st; }
    var verdict;
    if (b.confirm) verdict = b.right >= Math.ceil(0.7 * b.target) ? 'pass' : 'fail';
    else if (b.right >= Math.ceil(0.7 * n0)) verdict = 'pass';
    else if (b.right <= Math.floor(0.3 * n0)) verdict = 'fail';
    else { b.confirm = true; b.target = n0 + st.cfg.c; st.cur = take(st, st.li); return st; }
    if (verdict === 'pass') { st.passed[st.li] = true; if (st.li >= ORDER.length - 1 || st.failed[st.li + 1]) st.done = true; else st.li++; }
    else { st.failed[st.li] = true; if (st.li === 0 || st.passed[st.li - 1]) st.done = true; else st.li--; }
    if (!st.done) newBlock(st);
    return st;
  }
  function levelIdx(st) { var m = -1; for (var k in st.passed) if (st.passed[k] && +k > m) m = +k; return m; } /* -1 = not even A1 */
  /* grammar or vocabulary level: the highest level where that skill is 60% right (at least 2 items), kept within one level of the overall result */
  function skillIdx(st, kind) {
    var all = levelIdx(st), best = -1;
    for (var l = 0; l < ORDER.length; l++) {
      var r = 0, t = 0; st.answers.forEach(function (a) { if (a.level === l && a.kind === kind) { t++; if (a.ok) r++; } });
      if (t >= 2 && r / t >= 0.6) best = l;
    }
    return Math.max(Math.min(best, all + 1), all - 1, -1);
  }
  /* listening: starts at the level reached, goes up while both questions are right, down while they are not */
  function lstart(st) { return { li: Math.max(0, levelIdx(st)), passed: {}, failed: {}, done: false, asked: 0 }; }
  function lstep(ls, ok) {
    ls.asked++;
    if (ok) { ls.passed[ls.li] = true; if (ls.li >= ORDER.length - 1 || ls.failed[ls.li + 1]) ls.done = true; else ls.li++; }
    else { ls.failed[ls.li] = true; if (ls.li === 0 || ls.passed[ls.li - 1]) ls.done = true; else ls.li--; }
    return ls;
  }
  function lIdx(ls) { var m = -1; for (var k in ls.passed) if (ls.passed[k] && +k > m) m = +k; return m; }
  /* listening can pull the overall result down one level if it is two or more levels lower; it never lifts it */
  function overall(st, ls) {
    var m = levelIdx(st); if (!ls || m < 2) return m;
    return Math.max(lIdx(ls), 0) <= m - 2 ? m - 1 : m;
  }
  window.lfLevelTest = { ORDER: ORDER, CFG: CFG, isRight: isRight, norm: norm, start: start, step: step, levelIdx: levelIdx, skillIdx: skillIdx, lstart: lstart, lstep: lstep, lIdx: lIdx, overall: overall, item: function (st) { return st.cur.it; } };

  /* ---------- the page ---------- */
  var root = document.getElementById('lvapp'); if (!root) return;
  var TCH = window.lfTeacher && window.lfTeacher.on ? window.lfTeacher : null, hw = TCH ? TCH.hwCode() : '';
  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  var st, ls, lq, lplays;
  function lbl(i) { return i < 0 ? 'Starting out' : ORDER[i]; }
  /* Czech help (24 Dec 2026): the Czech line under a question, shown only when the switch is on (.lvcz is hidden otherwise) */
  function czq(t) { var c = window.CZ_TR && window.CZ_TR[t], p = el('p', 'lvcz', c || ''); p.lang = 'cs'; p.hidden = !c; p.setAttribute('data-q', t); root.append(p); }
  /* the Czech sentences (half a megabyte) load only when Czech help is on; a question already on the screen gets its line when they arrive (27 Dec 2026) */
  var czAsked = false;
  function czLoad() {
    if (czAsked || !document.documentElement.classList.contains('cz-on')) return; czAsked = true;
    ['cz-tr.js?v=ce51c3d6', 'cz-tr-lifted.js?v=3271ec18', 'cz-tr-upper.js?v=ad13d065', 'cz-tr-grammar.js?v=46371d34', 'cz-tr-opts.js?v=a6cb7971'].forEach(function (f) {
      var x = document.createElement('script'); x.src = f; x.async = false;
      x.onload = function () { [].forEach.call(root.querySelectorAll('.lvcz[data-q]'), function (p) { var c = window.CZ_TR && window.CZ_TR[p.getAttribute('data-q')]; if (c) { p.textContent = c; p.hidden = false; } }); };
      document.head.append(x);
    });
  }
  czLoad(); new MutationObserver(czLoad).observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
  function bar(frac) { var b = el('div', 'lvbar'), i = el('i'); i.style.width = Math.min(95, Math.round(frac * 100)) + '%'; b.append(i); return b; }

  function chooser() {
    root.innerHTML = ''; root.classList.remove('lvres');
    root.append(el('p', 'sub', 'Choose a test'));
    var w = el('div', 'lvmodes');
    [['quick', 'Quick', 'About 3 minutes, around 14 questions. Grammar and vocabulary.', 'Start the quick test'],
     ['medium', 'Medium', 'About 7 minutes, around 22 questions. Grammar and vocabulary, checked more carefully.', 'Start the medium test'],
     ['accurate', 'Accurate', 'About 10 minutes. Grammar, vocabulary and short listenings. Headphones help.', 'Start the accurate test']].forEach(function (m) {
      var c = el('div', 'lvmode'); c.append(el('h3', 'serif', m[1]), el('p', '', m[2]));
      var b = el('button', 'btn go', m[3]); b.type = 'button'; b.onclick = function () { begin(m[0]); }; c.append(b); w.append(c);
    });
    root.append(w);
    if (TCH && TCH.signedIn() && !hw) {
      var sh = el('p', 'sub'); sh.append('Teacher? Send this test to your students and the results come to you: ');
      [['quick', 'Quick test'], ['medium', 'Medium test'], ['accurate', 'Accurate test']].forEach(function (m, i) {
        var a = el('button', 'btn ghost', 'Share the ' + m[1]); a.type = 'button';
        a.onclick = function () { TCH.shareDialog({ kind: 'exercise', title: 'Level test: ' + m[1], url: new URL('level.html?m=' + m[0], document.baseURI).href }); };
        sh.append(a, ' ');
      });
      root.append(sh);
    }
  }
  function begin(mode) { st = start(mode); ls = null; ask(); }
  function ask() {
    var c = st.cur, it = c.it;
    root.innerHTML = '';
    root.append(el('p', 'sub', 'Question ' + (st.asked + 1) + ' · ' + (c.kind === 'g' ? 'Grammar' : 'Vocabulary')));
    root.append(bar(st.asked / st.cfg.total));
    root.append(el('h2', 'serif', it.q)); czq(it.q);
    if (it.t === 'mc') {
      var opts = el('div', 'lvopts');
      shuffle([it.ans].concat(it.wrong)).forEach(function (o) {
        var b = el('button', 'lvopt', o); b.type = 'button'; b.onclick = function () { answer(o === it.ans, o); }; opts.append(b);
      });
      root.append(opts);
    } else {
      var vh = c.kind === 'v' && /[a-z]_{3,}/i.test(it.q);
      root.append(el('p', 'sub', 'Fill in the gap. It does not have to be just one word.' + (vh ? ' The first letter is given.' : '') + (it.hint ? ' Hint: ' + it.hint + '.' : '')));
      var f = el('form', 'lvgap'), inp = el('input'), go = el('button', 'btn go', 'Check'); go.type = 'submit';
      inp.type = 'text'; inp.autocomplete = 'off'; inp.autocapitalize = 'off'; inp.spellcheck = false; inp.setAttribute('aria-label', 'Your answer'); inp.maxLength = 40;
      f.onsubmit = function (e) { e.preventDefault(); answer(isRight(it, inp.value), inp.value.trim()); };
      f.append(inp, go); root.append(f); setTimeout(function () { inp.focus({ preventScroll: true }); }, 30);
    }
    var dk = el('button', 'lvskip', "I don't know"); dk.type = 'button'; dk.onclick = function () { answer(false, ''); }; root.append(dk);
  }
  function answer(ok, given) {
    st.cur.given = given; step(st, ok);
    if (st.answers.length) st.answers[st.answers.length - 1].given = given;
    if (!st.done) return ask();
    if (st.mode === 'accurate') { ls = lstart(st); return listen(); }
    finish();
  }

  /* listening: the recording is practice/audio/level-<LEVEL>.mp3 when it exists, otherwise the browser reads the text aloud */
  var voice = null, audioEl = null;
  function pickVoice() { try { var v = speechSynthesis.getVoices().filter(function (x) { return /^en/i.test(x.lang); }); voice = v.filter(function (x) { return /en-(GB|US)/i.test(x.lang); })[0] || v[0] || null; } catch (e) {} }
  function playText(text, done) {
    try { speechSynthesis.cancel(); pickVoice(); var u = new SpeechSynthesisUtterance(text); u.lang = 'en-GB'; if (voice) u.voice = voice; u.rate = 0.92; u.onend = done || null; speechSynthesis.speak(u); return true; } catch (e) { return false; }
  }
  function playListening(L, btn) {
    var text = B.listen[L].text, fallback = function () { if (!playText(text)) btn.textContent = 'Sound is not available'; };
    try { speechSynthesis.cancel(); } catch (e) {}
    if (audioEl) { try { audioEl.pause(); } catch (e) {} }
    audioEl = new Audio('audio/level-' + L + '.mp3'); audioEl.onerror = fallback;
    var p = audioEl.play(); if (p && p.catch) p.catch(function (e) { if (e && e.name !== 'NotAllowedError') fallback(); });
  }
  function listen() {
    var L = ORDER[ls.li], item = B.listen[L]; lq = 0; lplays = 0; var rights = 0;
    function screen() {
      root.innerHTML = '';
      root.append(el('p', 'sub', 'Listening · part ' + (ls.asked + 1)));
      root.append(bar((st.asked + ls.asked * 2) / (st.cfg.total + 6)));
      var play = el('button', 'btn go', lplays ? 'Listen again (last time)' : '▶ Play the recording'); play.type = 'button';
      play.onclick = function () { if (lplays >= 2) return; lplays++; playListening(L, play); play.textContent = lplays >= 2 ? 'Played twice' : 'Listen again (last time)'; if (lplays >= 2) play.disabled = true; };
      var wrap = el('div', 'lvbtns'); wrap.append(play); root.append(el('p', '', 'Listen to the short recording, then answer the 2 questions. You can play it twice.'), wrap);
      var q = item.q[lq]; root.append(el('h2', 'serif', q.q)); czq(q.q);
      var opts = el('div', 'lvopts');
      shuffle([q.ans].concat(q.wrong)).forEach(function (o) {
        var b = el('button', 'lvopt', o); b.type = 'button';
        b.onclick = function () {
          if (o === q.ans) rights++; st.answers.push({ level: ls.li, kind: 'l', ok: o === q.ans, it: { q: q.q, ans: q.ans }, given: o });
          try { speechSynthesis.cancel(); if (audioEl) audioEl.pause(); } catch (e) {}
          lq++; if (lq < item.q.length) return screen();
          lstep(ls, rights === item.q.length); if (ls.done) finish(); else listen();
        };
        opts.append(b);
      });
      root.append(opts);
      var sk = el('button', 'lvskip', "I can't listen now (skip the listening)"); sk.type = 'button'; sk.onclick = function () { ls = null; finish(); }; root.append(sk);
    }
    screen();
  }

  function finish() {
    var m = levelIdx(st), o = overall(st, ls), lvl = ORDER[Math.max(o, 0)], beginner = o < 0;
    var g = skillIdx(st, 'g'), v = skillIdx(st, 'v'), l = ls ? lIdx(ls) : null;
    var res = { overall: lvl, grammar: lbl(g), vocabulary: lbl(v), listening: ls ? lbl(l) : '', mode: st.mode, date: new Date().toISOString().slice(0, 10) };
    try { var ps = document.createElement('script'); ps.src = '../assets/progress.js?v=91be179b'; ps.onload = function () { window.lfSync && window.lfSync.tick(); }; document.head.append(ps); } catch (e) {}
    try { localStorage.setItem('lf-level', lvl); localStorage.setItem('lf-level-at', String(Math.floor(Date.now() / 1000))); localStorage.setItem('lf-level-detail', JSON.stringify(res)); } catch (e) {}
    root.innerHTML = ''; root.classList.add('lvres');
    root.append(el('p', 'sub', 'Your result'));
    var h = el('h2', 'serif'); h.append(beginner ? "You're at the start: " : "You're around "); h.append(el('em', '', lvl)); root.append(h);
    var row = el('div', 'lvparts');
    [['Grammar', res.grammar], ['Vocabulary', res.vocabulary]].concat(ls ? [['Listening', res.listening]] : []).forEach(function (p) { var d = el('div', 'lvpart'); d.append(el('b', '', p[1]), el('span', '', p[0])); row.append(d); });
    root.append(row);
    root.append(el('p', '', beginner ? 'Start with the easiest exercises and build up. Everyone starts here.' : NOTE[lvl]));
    root.append(el('p', 'sub', 'Answered ' + st.asked + ' questions' + (ls ? ' and ' + ls.asked + ' listening' + (ls.asked > 1 ? 's' : '') : '') + '. A short test can be off by one level, so if the exercises feel too easy or too hard, just change the level filter.' + (st.mode !== 'accurate' ? ' The accurate test adds listening.' : '')));
    var a = el('a', 'btn go', 'Show me ' + lvl + ' exercises'); a.href = 'index.html?level=' + lvl + '#browse';
    var r = el('button', 'btn ghost', 'Take the test again'); r.type = 'button'; r.onclick = function () { chooser(); };
    var p = el('div', 'lvbtns'); p.append(a, r); root.append(p);
    if (lvl === 'A2' && !hw) { var rb = el('p', 'sub', 'Do you want to get to B1? The B1 road leads you there step by step, ten minutes at a time. '), ra = el('a', '', 'See the B1 road'); ra.href = 'road-b1.html'; rb.append(ra); root.append(rb); }
    if (hw) sendBox(res);
  }
  function sendBox(res) {
    var saved = ''; try { saved = localStorage.getItem('lf-name') || ''; } catch (e) {}
    var box = el('div', 'send sendme hwsend'), hd = el('p', 'sendhd', 'Send your result to your teacher'); box.append(hd);
    TCH.shareInfo(hw).then(function (j) { if (j.teacher && !auto) hd.textContent = 'Send your result to your teacher, ' + j.teacher; if (!j.active) { out.textContent = 'Your teacher has switched this link off, so it cannot send.'; b.disabled = true; } }).catch(function () {});
    var n = el('input'); Object.assign(n, { type: 'text', placeholder: 'Your name', autocomplete: 'name', maxLength: 60 }); n.value = saved;
    var out = el('p', 'senderr', ''), b = el('button', 'btn go', 'Send'), done = false;
    var who = null, saving = Promise.resolve(), auto = false;
    var right = st.answers.filter(function (a) { return a.ok; }).length;
    var line = 'Level test (' + st.mode + '): ' + res.overall + '. Grammar ' + res.grammar + ', vocabulary ' + res.vocabulary + (res.listening ? ', listening ' + res.listening : '');
    var wrong = st.answers.filter(function (a) { return !a.ok; }).slice(0, 40).map(function (a) { return '[' + ORDER[a.level] + ' ' + (a.kind === 'g' ? 'grammar' : a.kind === 'v' ? 'vocabulary' : 'listening') + '] ' + a.it.q + ' Answer: ' + (a.given || "(didn't know)") + ' · Correct: ' + (a.it.ans || a.it.ok[0]); });
    var pack = function (o) { return Object.assign({ code: hw, score: { right: right, total: st.answers.length }, done: true, mistakes: [line].concat(wrong) }, o); }; /* the level is the first line, so it is on the dashboard too, not only in the e-mail */
    if (TCH.who) saving = TCH.who(hw).then(function (w) {
      who = w; if (w && w.mine) { box.textContent = 'This is your own homework link. You are only trying it out: nothing is saved.'; return; }
      if (window.lfSync && window.lfSync.hwDone) window.lfSync.hwDone(hw, null);
      if (!w || !w.sid) return; n.value = w.name;
      return TCH.report(pack({ sid: w.sid })).then(function () { auto = true; hd.textContent = '✓ Your result is saved for your teacher.'; n.hidden = true; b.hidden = true; }).catch(function (e) { out.textContent = e.message; });
    });
    b.onclick = function () {
      if (done) return; var name = n.value.trim();
      if (!name) { out.textContent = 'Please write your name first, so your teacher knows who you are.'; n.focus(); return; }
      try { localStorage.setItem('lf-name', name); } catch (e) {}
      done = true; b.disabled = true; out.textContent = 'Sending…';
      saving.then(function () { return TCH.send(pack({ name: name, sid: who && who.sid && who.name === name ? who.sid : undefined, note: line, title: 'Level test' })); })
        .then(function (j) { out.textContent = '✓ Sent to ' + (j.teacher || 'your teacher') + '. Thank you!'; b.textContent = '✓ Sent'; })
        .catch(function (e) { done = false; b.disabled = false; out.textContent = (e && e.message) || "It didn't send. Check your internet and try again."; });
    };
    var rw = el('div', 'row'); rw.append(b); box.append(n, out, rw); root.append(box);
  }
  if (TCH && hw) { TCH.opened(hw); if (TCH.who) TCH.who(hw); /* a class link asks for the name first */ }
  var qm = new URLSearchParams(location.search).get('m');
  if (qm === 'quick' || qm === 'medium' || qm === 'accurate') begin(qm); else chooser();
})();
