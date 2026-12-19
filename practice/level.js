/* Find your level (19 Dec 2026). Per level: 3 multiple-choice questions (4 answers) and 2 typed gap sentences. Levels A1 to C1.
   A level is passed with 3 right out of 5 and failed with 3 wrong. The test stops at the first level that is not passed and you are placed at the last level you passed.
   Typed answers and "I don't know" cannot be guessed, which keeps lucky guessing from moving anyone up (tools/level-sim/sim.js simulates learners: this rule places about 75% exactly and 99% within one level, and under 3% of pure guessers pass A1). */
(function () {
  var mc = function (q, ans, wrong) { return { t: 'mc', q: q, ans: ans, wrong: wrong }; };
  var gap = function (q, ok, hint) { return { t: 'gap', q: q, ok: ok, hint: hint || '' }; };
  var Q = {
    A1: [
      mc('My sister ___ a teacher.', 'is', ['are', 'am', 'be']),
      mc('___ you like coffee?', 'Do', ['Does', 'Are', 'Is']),
      mc('There ___ two cats in the garden.', 'are', ['is', 'am', 'be']),
      gap('My name ___ Anna.', ['is', "'s"], 'be'),
      gap('My brother ___ in a bank.', ['works'], 'work')
    ],
    A2: [
      mc('I ___ to the cinema yesterday.', 'went', ['go', 'gone', 'going']),
      mc('My brother is ___ than me.', 'taller', ['tall', 'tallest', 'more tall']),
      mc('We ___ dinner when the phone rang.', 'were having', ['have', 'are having', 'had had']),
      gap('Last weekend we ___ a film at home.', ['watched'], 'watch'),
      gap('She ___ to school yesterday because she was ill.', ["didn't go", 'did not go', "didn't attend", 'did not attend'], 'not go')
    ],
    B1: [
      mc('If I ___ more money, I would buy a bigger flat.', 'had', ['have', 'will have', 'would have']),
      mc('I have lived in Prague ___ 2015.', 'since', ['for', 'from', 'during']),
      mc('The report ___ by the manager yesterday.', 'was written', ['wrote', 'is writing', 'has wrote']),
      gap('If it rains tomorrow, we ___ at home.', ['will stay', "'ll stay", 'will be staying'], 'stay'),
      gap('If I ___ you, I would take the job.', ['were', 'was'], 'be')
    ],
    B2: [
      mc('By the time we arrived, the film ___.', 'had already started', ['already started', 'has already started', 'was already starting']),
      mc('I wish I ___ harder when I was at school.', 'had studied', ['studied', 'would study', 'have studied']),
      mc('She asked me where I ___ the night before.', 'had been', ['have been', 'was been', 'had I been']),
      gap('She suggested ___ a taxi to the airport.', ['taking', 'we take', 'that we take', 'that we took', 'that we should take'], 'take'),
      gap('By next June, I ___ here for ten years.', ['will have worked', "'ll have worked", 'will have been working', "'ll have been working", 'will have lived', "'ll have lived", 'will have stayed'], 'work')
    ],
    C1: [
      mc('Not only ___ late, but he also forgot the documents.', 'did he arrive', ['he arrived', 'he did arrive', 'arrived he']),
      mc('Hardly had we left the house ___ it started to rain.', 'when', ['than', 'that', 'as']),
      mc('No sooner ___ the door than the phone rang.', 'had he closed', ['he had closed', 'did he close', 'he closed']),
      gap('Had I known about the delay, I ___ earlier.', ['would have left', "'d have left", 'would have gone', "'d have gone"], 'leave'),
      gap('It is about time you ___ looking for a job.', ['started', 'began'], 'start')
    ]
  };
  var ORDER = ['A1', 'A2', 'B1', 'B2', 'C1'];
  var PASS = 3, MAX = 5, FAIL = MAX - PASS + 1;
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
  /* the whole decision lives here, so the page and the simulation use the very same rules */
  function start() { return { li: 0, qi: 0, right: 0, wrong: 0, asked: 0, passed: -1, done: false }; }
  function step(st, ok) {
    st.asked++; st.qi++; if (ok) st.right++; else st.wrong++;
    if (st.right >= PASS) { st.passed = st.li; st.li++; st.qi = 0; st.right = 0; st.wrong = 0; }
    else if (st.wrong >= FAIL) st.done = true;
    if (st.li >= ORDER.length) st.done = true;
    return st;
  }
  function levelOf(st) { return st.passed < 0 ? 'A1' : ORDER[st.passed]; }
  function item(st) { return Q[ORDER[st.li]][st.qi]; }
  window.lfLevelTest = { Q: Q, ORDER: ORDER, PASS: PASS, MAX: MAX, FAIL: FAIL, start: start, step: step, levelOf: levelOf, item: item, isRight: isRight, norm: norm };

  var root = document.getElementById('lvapp'); if (!root) return;
  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = (Math.random() * (i + 1)) | 0, t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  var st = start(), order = {}; /* the questions of one level are asked in a mixed order, chosen once per run */
  function levelItems() { var L = ORDER[st.li]; if (!order[L]) order[L] = shuffle(Q[L].map(function (_, i) { return i; })); return order[L]; }
  function cur() { return Q[ORDER[st.li]][levelItems()[st.qi]]; }
  function ask() {
    var it = cur();
    root.innerHTML = '';
    root.append(el('p', 'sub', 'Question ' + (st.asked + 1)));
    var bar = el('div', 'lvbar'), i = el('i'); i.style.width = Math.min(95, Math.round(st.asked / 13 * 100)) + '%'; bar.append(i); root.append(bar);
    root.append(el('h2', 'serif', it.q));
    if (it.t === 'mc') {
      var opts = el('div', 'lvopts');
      shuffle([it.ans].concat(it.wrong)).forEach(function (o) {
        var b = el('button', 'lvopt', o); b.type = 'button'; b.onclick = function () { answer(o === it.ans); }; opts.append(b);
      });
      root.append(opts);
    } else {
      root.append(el('p', 'sub', 'Fill in the gap. It does not have to be just one word.' + (it.hint ? ' Hint: ' + it.hint + '.' : '')));
      var f = el('form', 'lvgap'), inp = el('input'), go = el('button', 'btn go', 'Check'); go.type = 'submit';
      inp.type = 'text'; inp.autocomplete = 'off'; inp.autocapitalize = 'off'; inp.spellcheck = false; inp.setAttribute('aria-label', 'Your answer'); inp.maxLength = 40;
      f.onsubmit = function (e) { e.preventDefault(); answer(isRight(it, inp.value)); };
      f.append(inp, go); root.append(f); setTimeout(function () { inp.focus({ preventScroll: true }); }, 30);
    }
    var dk = el('button', 'lvskip', "I don't know"); dk.type = 'button'; dk.onclick = function () { answer(false); }; root.append(dk);
  }
  function answer(ok) { step(st, ok); if (st.done) finish(); else ask(); }
  function finish() {
    var lvl = levelOf(st), beginner = st.passed < 0;
    try { localStorage.setItem('lf-level', lvl); } catch (e) {}
    root.innerHTML = ''; root.classList.add('lvres');
    root.append(el('p', 'sub', 'Your result'));
    var h = el('h2', 'serif'); h.append(beginner ? "You're at the start: " : "You're around "); h.append(el('em', '', lvl)); root.append(h);
    root.append(el('p', '', beginner ? 'Start with the easiest exercises and build up. Everyone starts here.' : NOTE[lvl]));
    root.append(el('p', 'sub', 'Answered ' + st.asked + ' questions. A short test can be off by one level, so if the exercises feel too easy or too hard, just change the level filter.'));
    var a = el('a', 'btn go', 'Show me ' + lvl + ' exercises'); a.href = 'index.html?level=' + lvl + '#browse';
    var r = el('button', 'btn ghost', 'Take the test again'); r.type = 'button';
    r.onclick = function () { st = start(); order = {}; root.classList.remove('lvres'); ask(); };
    var p = el('div', 'lvbtns'); p.append(a, r); root.append(p);
  }
  ask();
})();
