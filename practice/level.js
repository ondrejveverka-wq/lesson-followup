/* Find your level (19 Dec 2026). 3 questions per level, A1 to C1, four answers each plus "I don't know".
   A level is passed with 2 right answers out of 3. The test stops at the first level that is not passed, and you are placed at the last level you passed.
   (Guessing among 4 answers passes a level only about 16% of the time, and "I don't know" is there so people do not guess.) */
(function () {
  var Q = {
    A1: [
      ['My sister ___ a teacher.', ['is', 'are', 'am', 'be'], 0],
      ['___ you like coffee?', ['Do', 'Does', 'Are', 'Is'], 0],
      ['There ___ two cats in the garden.', ['are', 'is', 'am', 'be'], 0]
    ],
    A2: [
      ['I ___ to the cinema yesterday.', ['went', 'go', 'gone', 'going'], 0],
      ['My brother is ___ than me.', ['taller', 'tall', 'tallest', 'more tall'], 0],
      ['We ___ dinner when the phone rang.', ['were having', 'have', 'are having', 'had had'], 0]
    ],
    B1: [
      ['If I ___ more money, I would buy a bigger flat.', ['had', 'have', 'will have', 'would have'], 0],
      ['I have lived in Prague ___ 2015.', ['since', 'for', 'from', 'during'], 0],
      ['The report ___ by the manager yesterday.', ['was written', 'wrote', 'is writing', 'has wrote'], 0]
    ],
    B2: [
      ['By the time we arrived, the film ___.', ['had already started', 'already started', 'has already started', 'was already starting'], 0],
      ['I wish I ___ harder when I was at school.', ['had studied', 'studied', 'would study', 'have studied'], 0],
      ['She asked me where I ___ the night before.', ['had been', 'have been', 'was been', 'had I been'], 0]
    ],
    C1: [
      ['Not only ___ late, but he also forgot the documents.', ['did he arrive', 'he arrived', 'he did arrive', 'arrived he'], 0],
      ['Hardly had we left the house ___ it started to rain.', ['when', 'than', 'that', 'as'], 0],
      ['No sooner ___ the door than the phone rang.', ['had he closed', 'he had closed', 'did he close', 'he closed'], 0]
    ]
  };
  var ORDER = ['A1', 'A2', 'B1', 'B2', 'C1'];
  var NOTE = {
    A1: 'You can handle very simple everyday English. Start with short, easy exercises.',
    A2: 'You can talk about everyday things in simple sentences. Past simple, comparing and everyday vocabulary are a good focus.',
    B1: 'You cope well in most everyday situations. Time to work on tenses, phrasal verbs and longer speaking.',
    B2: 'You are comfortable with complex language. Focus on accuracy, idioms and natural phrasing.',
    C1: 'You are very advanced. Focus on subtle grammar, style and precise vocabulary.'
  };
  var root = document.getElementById('lvapp'); if (!root) return;
  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = (Math.random() * (i + 1)) | 0, t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  var li = 0, qi = 0, right = 0, asked = 0, passed = -1; /* passed = index of the last level passed */
  var maxQ = 15;
  function levelQs(L) { return Q[L]; }
  function ask() {
    var L = ORDER[li], q = levelQs(L)[qi];
    root.innerHTML = '';
    root.append(el('p', 'sub', 'Question ' + (asked + 1)));
    var bar = el('div', 'lvbar'), i = el('i'); i.style.width = Math.round(asked / maxQ * 100) + '%'; bar.append(i); root.append(bar);
    root.append(el('h2', 'serif', q[0]));
    var opts = el('div', 'lvopts');
    shuffle(q[1].map(function (o, k) { return { o: o, ok: k === q[2] }; })).forEach(function (x) {
      var b = el('button', 'lvopt', x.o); b.type = 'button'; b.onclick = function () { answer(x.ok); }; opts.append(b);
    });
    root.append(opts);
    var dk = el('button', 'lvskip', "I don't know"); dk.type = 'button'; dk.onclick = function () { answer(false); }; root.append(dk);
    var f = root.querySelector('.lvopt'); if (f && asked > 0) f.focus({ preventScroll: true });
  }
  var wrong = 0;
  function answer(ok) {
    asked++; if (ok) right++; else wrong++; qi++;
    /* the level is decided as soon as it has 2 right or 2 wrong */
    if (right >= 2) { passed = li; li++; qi = 0; right = 0; wrong = 0; }
    else if (wrong >= 2) return finish();
    if (li >= ORDER.length) return finish();
    ask();
  }
  function finish() {
    var lvl = passed < 0 ? 'A1' : ORDER[passed], beginner = passed < 0;
    try { localStorage.setItem('lf-level', lvl); } catch (e) {}
    root.innerHTML = ''; root.classList.add('lvres');
    root.append(el('p', 'sub', 'Your result'));
    var h = el('h2', 'serif'); h.append(beginner ? "You're at the start: " : "You're around "); var em = el('em', '', beginner ? 'A1' : lvl); h.append(em); root.append(h);
    root.append(el('p', '', beginner ? 'Start with the easiest exercises and build up. Everyone starts here.' : NOTE[lvl]));
    root.append(el('p', 'sub', 'Answered ' + asked + ' questions. A short test can be off by one level, so if the exercises feel too easy or too hard, just change the level filter.'));
    var a = el('a', 'btn go', 'Show me ' + lvl + ' exercises'); a.href = 'index.html?level=' + lvl + '#browse';
    var r = el('button', 'btn ghost', 'Take the test again'); r.type = 'button'; r.style.marginLeft = '8px';
    r.onclick = function () { li = qi = right = wrong = asked = 0; passed = -1; root.classList.remove('lvres'); ask(); };
    var p = el('p'); p.append(a, r); root.append(p);
  }
  window.lfLevelTest = { Q: Q, ORDER: ORDER };
  ask();
})();
