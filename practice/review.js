/* Review page (19 Dec 2026): My words (saved words, spaced repetition) and Mistakes (exercises where I had a wrong answer). All saved in this browser. */
(function () {
  var root = document.getElementById('rvapp'); if (!root) return;
  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  function ls(k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } }
  var W = window.lfWords, EX = window.EXERCISES || {};
  function mistakes() { var m = ls('lf-mistakes') || []; return m.filter(function (x) { return EX[x]; }); }
  var tabW = document.getElementById('tab-words'), tabM = document.getElementById('tab-mistakes');
  var flipped = false;
  function counts() { var d = W.due().length, m = mistakes().length; document.getElementById('nw').textContent = d ? '(' + d + ' due)' : '(' + W.all().length + ')'; document.getElementById('nm').textContent = '(' + m + ')'; }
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
      box.append(el('p', '', 'No mistakes to review. When you finish an exercise with a wrong answer, it appears here so you can try it again.'));
      var a0 = el('a', 'btn go', 'Pick an exercise'); a0.href = 'index.html#browse'; box.append(a0); root.append(box); return;
    }
    box.append(el('p', 'sub', 'Exercises where you had a wrong answer. Finish one without a mistake and it leaves the list.'));
    var ul = el('ul', 'rvlist');
    m.forEach(function (slug) {
      var x = EX[slug], li = el('li'), d = el('div'), a = el('a', '', x.title); a.href = 'e/' + encodeURIComponent(slug) + '.html';
      d.append(a, el('small', '', (x.level || '') + (x.type ? ' · ' + x.type : '')));
      li.append(d); ul.append(li);
    });
    box.append(ul);
    var go = el('a', 'btn go', 'Play all ' + m.length + ' in a row');
    go.href = 'play.html?e=' + encodeURIComponent(m[0]) + '&pl=' + encodeURIComponent('p=' + m.map(encodeURIComponent).join(','));
    box.append(go); root.append(box);
  }

  function words() {
    var box = el('div', 'rvbox'), due = W.due(), all = W.all();
    if (!all.length) {
      box.append(el('p', '', 'You have no saved words yet. In a story, tap a word you do not know and press "+ Save to My words". It comes back here at the right time, after 1, 3, 7, 21 and 45 days. You can also add your own below.'));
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
