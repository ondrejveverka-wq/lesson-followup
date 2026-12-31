/* Review page (19 Dec 2026): My words (saved words, spaced repetition) and Mistakes (exercises where I had a wrong answer). All saved in this browser. */
(function () {
  var root = document.getElementById('rvapp'); if (!root) return;
  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  function ls(k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } }
  var W = window.lfWords, EX = window.EXERCISES || {};
  function mistakes() { var m = ls('lf-mistakes') || []; return m.filter(function (x) { return EX[x]; }); }
  var tabW = document.getElementById('tab-words'), tabM = document.getElementById('tab-mistakes');
  var flipped = false;
  function counts() { var d = W.due().length, m = window.lfMistakes.due().filter(function (x) { return EX[x]; }).length; document.getElementById('nw').textContent = d ? '(' + d + ' due)' : '(' + W.all().length + ')'; document.getElementById('nm').textContent = '(' + m + ')'; }
  function show(which) {
    tabW.setAttribute('aria-selected', which === 'words'); tabM.setAttribute('aria-selected', which === 'mistakes');
    try { history.replaceState(null, '', '#' + which); } catch (e) {}
    root.innerHTML = ''; counts();
    (which === 'words' ? words : mist)();
  }
  tabW.onclick = function () { show('words'); }; tabM.onclick = function () { show('mistakes'); };

  function mist() {
    var box = el('div', 'rvbox'), m = mistakes();
    if (!m.length) {
      box.append(el('p', '', 'No mistakes to review. When you finish an exercise with a wrong answer, it comes back here a few days later.'));
      var a0 = el('a', 'btn go', 'Pick an exercise'); a0.href = 'index.html#browse'; box.append(a0); root.append(box); return;
    }
    var now = Date.now(), when = window.lfMistakes.when, due = m.filter(function (x) { return when(x) <= now; }), later = m.filter(function (x) { return when(x) > now; }).sort(function (a, b) { return when(a) - when(b); });
    box.append(el('p', 'sub', 'Exercises where you had a wrong answer. Each comes back after a few days. Finish it without a mistake on two different days and it leaves the list.'));
    var row = function (ul, slug) {
      var x = EX[slug], li = el('li'), d = el('div'), a = el('a', '', x.title); a.href = 'e/' + encodeURIComponent(slug) + '.html';
      var days = Math.ceil((when(slug) - now) / 864e5);
      d.append(a, el('small', '', (x.level || '') + (days > 0 ? ' · comes back ' + (days === 1 ? 'tomorrow' : 'in ' + days + ' days') : ''))); li.append(d); ul.append(li);
    };
    if (due.length) {
      box.append(el('p', 'rvhd', 'Ready today (' + due.length + ')'));
      var ul = el('ul', 'rvlist'); due.forEach(function (s) { row(ul, s); }); box.append(ul);
      var go = el('a', 'btn go', due.length === 1 ? 'Practise it now' : 'Play all ' + due.length + ' in a row');
      go.href = 'play.html?e=' + encodeURIComponent(due[0]) + '&pl=' + encodeURIComponent('p=' + due.map(encodeURIComponent).join(','));
      box.append(go);
    } else box.append(el('p', '', 'Nothing to practise today.'));
    if (later.length) { box.append(el('p', 'rvhd', 'Coming back later (' + later.length + ')')); var ul2 = el('ul', 'rvlist'); later.forEach(function (s) { row(ul2, s); }); box.append(ul2); }
    root.append(box);
  }

  /* ---- Review my words (31 Dec 2026): a short exercise made only from the saved words ---- */
  var norm = function (t) { return String(t || '').trim().toLowerCase(); };
  function shuffled(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = (Math.random() * (i + 1)) | 0, t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function gapped(x) { if (!x.s) return ''; var rx = new RegExp('(^|[^A-Za-z])' + x.w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?![A-Za-z])', 'i'); return rx.test(x.s) && x.s.length > x.w.length + 8 ? x.s.replace(rx, '$1_____') : ''; }
  function quiz() {
    fetch('dict.json').then(function (r) { return r.ok ? r.json() : {}; }).catch(function () { return {}; }).then(function (dict) {
      var due = W.due(), rest = shuffled(W.all().filter(function (x) { return due.indexOf(x) < 0 && !due.some(function (y) { return norm(y.w) === norm(x.w); }); }));
      var picked = shuffled(shuffled(due).concat(rest).slice(0, 10)), n = 0, right = 0, missed = [];
      var box = el('div', 'rvbox rvq'); root.innerHTML = ''; root.append(box);
      function others(x) {
        var own = shuffled(W.all().map(function (y) { return y.w; })), more = shuffled(Object.keys(dict).filter(function (k) { return k.split(' ').length === x.w.split(' ').length; }));
        var out = [], seen = {}; seen[norm(x.w)] = 1;
        own.slice(0, 2).concat(more, own).forEach(function (w) { if (out.length < 3 && !seen[norm(w)]) { seen[norm(w)] = 1; out.push(w); } });
        return out;
      }
      function ask() {
        box.textContent = '';
        if (n >= picked.length) return end();
        var x = picked[n], known = dict[norm(x.w)] || [], d = x.d || known[0] || '', cz = x.cz || known[1] || '';
        var kinds = []; if (gapped(x)) kinds.push('gap'); if (d) kinds.push('mean'); if (cz) kinds.push('cz');
        var kind = kinds[(Math.random() * kinds.length) | 0], wrong = others(x);
        if (!wrong.length) kind = undefined;
        var top = el('div', 'rvqtop'), stop = el('button', 'rvbtn', 'Stop'); stop.type = 'button'; stop.onclick = function () { show('words'); };
        top.append(el('span', 'sub', (n + 1) + ' of ' + picked.length), stop); box.append(top);
        var next = el('button', 'btn go rvnext', n === picked.length - 1 ? 'Finish' : 'Next'); next.type = 'button'; next.hidden = true; next.onclick = function () { n++; ask(); };
        var fb = el('p', 'rvfb'); fb.setAttribute('role', 'status');
        var done = function (ok) {
          if (ok) { right++; if (x.t <= Date.now()) W.grade(x.w, 'good'); } else { missed.push(x); W.grade(x.w, 'again'); }
          counts(); next.hidden = false; try { next.scrollIntoView({ block: 'nearest' }); } catch (e) {}
        };
        if (!kind) {
          box.append(el('p', 'rvask', 'Do you know what it means?'), el('p', 'rvbig', x.w));
          var two = el('div', 'rvopts');
          [['I know it', true], ['Not yet', false]].forEach(function (o) { var b = el('button', 'rvopt', o[0]); b.type = 'button'; b.onclick = function () { [].forEach.call(two.children, function (c) { c.disabled = true; }); b.classList.add('sel'); done(o[1]); }; two.append(b); });
          box.append(two, fb, next); return;
        }
        box.append(el('p', 'rvask', kind === 'gap' ? 'Which word is missing?' : 'Which word is it?'));
        var q = el('p', 'rvbig' + (kind === 'gap' ? ' long' : d.length > 30 && kind === 'mean' ? ' long' : ''), kind === 'gap' ? gapped(x) : kind === 'mean' ? d : cz);
        if (kind === 'cz') q.lang = 'cs';
        box.append(q);
        if (kind === 'gap' && (d || cz)) box.append(el('p', 'sub rvmean', 'Meaning: ' + (d || cz)));
        var list = el('div', 'rvopts');
        shuffled(wrong.concat([x.w])).forEach(function (w) {
          var b = el('button', 'rvopt', w); b.type = 'button';
          b.onclick = function () {
            var ok = norm(w) === norm(x.w);
            [].forEach.call(list.children, function (c) { c.disabled = true; if (norm(c.textContent) === norm(x.w)) c.classList.add('ok'); });
            if (!ok) b.classList.add('bad');
            fb.textContent = ok ? 'Right.' : 'Wrong. The word is "' + x.w + '".'; done(ok);
          };
          list.append(b);
        });
        box.append(list, fb, next);
      }
      function end() {
        if (window.lfProgress) window.lfProgress.done('words-review', { total: picked.length, wrong: 0 });
        box.append(el('h2', '', right === picked.length ? 'All right!' : 'Done.'), el('p', 'sub', right + ' of ' + picked.length + ' right. ' + (missed.length ? 'The others come back sooner.' : 'These words come back later.')));
        if (missed.length) { var ul = el('ul', 'rvlist'); missed.forEach(function (x) { var li = el('li'), d = el('div'); d.append(el('b', '', x.w), el('small', '', x.d || x.cz || '')); li.append(d); ul.append(li); }); box.append(ul); }
        var row = el('div', 'rvend'), again = el('button', 'btn go', 'Review again'), back = el('button', 'rvbtn', 'My words'); again.type = back.type = 'button'; again.onclick = quiz; back.onclick = function () { show('words'); };
        row.append(again, back); box.append(row);
      }
      ask();
    });
  }

  function words() {
    var box = el('div', 'rvbox'), due = W.due(), all = W.all();
    if (all.length) { var rv = el('button', 'btn go rvstart', 'Review my words'); rv.type = 'button'; rv.onclick = quiz; box.append(rv); }
    if (!all.length) {
      box.append(el('p', '', 'You have no saved words yet. In a story, a listening text or a conversation, tap a word you do not know and press "+ Save to My words". It comes back here at the right time, after 1, 3, 7, 21 and 45 days. You can also add your own below.'));
    } else if (!due.length) {
      var next = all.map(function (x) { return x.t; }).sort(function (a, b) { return a - b; })[0];
      var days = Math.max(1, Math.ceil((next - Date.now()) / 864e5));
      box.append(el('p', 'sub', 'Nothing to review right now. Your next word is due in ' + days + (days === 1 ? ' day.' : ' days.')));
    } else {
      var x = due[0];
      box.append(el('p', 'sub', due.length + (due.length === 1 ? ' word' : ' words') + ' to review today' + (x.f ? ' · from "' + x.f + '"' : '')));
      var card = el('div', 'rvcard'); card.tabIndex = 0; card.setAttribute('role', 'button');
      var paint = function () {
        card.innerHTML = '';
        card.append(el('b', '', x.w));
        if (flipped) {
          card.append(el('p', '', x.d || 'No meaning saved for this word.'));
          if (x.cz) { var c = el('p', 'cz', x.cz); c.lang = 'cs'; card.append(c); }
          if (!x.d && !x.cz) { var l = el('a', '', 'Look it up in Czech ↗'); l.href = 'https://slovnik.seznam.cz/preklad/anglicky_cesky/' + encodeURIComponent(x.w); l.target = '_blank'; l.rel = 'noopener'; var p = el('p'); p.append(l); card.append(p); }
        } else card.append(el('p', '', 'Tap the card to see the meaning'));
      };
      paint();
      card.onclick = function (e) { if (e.target.closest('a')) return; flipped = true; paint(); grade.hidden = false; };
      card.onkeydown = function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); card.onclick(e); } };
      box.append(card);
      var grade = el('div', 'rvgrade'); grade.hidden = !flipped;
      [['again', 'Again'], ['good', 'Good'], ['easy', 'Easy']].forEach(function (g) {
        var b = el('button', g[0]); b.type = 'button'; b.append(g[1]); var d = W.days(x, g[0]); b.append(el('small', '', d === 1 ? 'tomorrow' : 'in ' + d + ' days'));
        b.onclick = function () { W.grade(x.w, g[0]); flipped = false; show('words'); };
        grade.append(b);
      });
      box.append(grade);
    }
    /* add my own word */
    var add = el('form', 'rvadd'), iw = el('input'), id = el('input'), ab = el('button', 'rvbtn go', '+ Add');
    iw.placeholder = 'A word'; iw.setAttribute('aria-label', 'Word'); iw.maxLength = 60; id.placeholder = 'Meaning (optional)'; id.setAttribute('aria-label', 'Meaning'); id.maxLength = 160; ab.type = 'submit';
    add.onsubmit = function (e) { e.preventDefault(); if (W.add(iw.value, id.value, '', 'my own')) show('words'); else { iw.value = ''; iw.placeholder = 'Already saved'; } };
    add.append(iw, id, ab); box.append(add);
    if (all.length) {
      box.append(el('p', 'sub', 'All my words (' + all.length + ')'));
      var ul = el('ul', 'rvlist');
      all.forEach(function (x) {
        var li = el('li'), d = el('div'); d.append(el('b', '', x.w), el('small', '', x.d || ''));
        var rm = el('button', 'rvbtn', 'Remove'); rm.type = 'button'; rm.setAttribute('aria-label', 'Remove ' + x.w);
        rm.onclick = function () { W.remove(x.w); show('words'); };
        li.append(d, rm); ul.append(li);
      });
      box.append(ul);
    }
    root.append(box);
  }
  show(/mistakes/.test(location.hash) ? 'mistakes' : 'words');
})();
