/* The free account pop-up (29 Dec 2026). Loaded by app.js on the result card, only for somebody who may see it:
   nobody signed in (student or teacher), two or more finished exercises, or a whole homework done, and not in the two weeks after it was last shown.
   It opens when they go on (Next), or by itself when a homework is finished and saved. It never opens during an exercise.
   lfAccountPop(go): go() is called when it closes, so the tap on Next still leads where it led.
   Say only what an account really does (assets/progress.js): exercises and homework work without one. */
(function () {
  'use strict';
  if (window.lfAccountPop) return;
  var open = false;
  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  function icon(n, s) { return Object.assign(el('img'), { src: '../assets/icons/' + n + '.svg', alt: '', width: s, height: s }); }
  window.lfAccountPop = function (go) {
    if (open || !window.lfSync || !window.lfWho || !window.lfWho.suggestAccount()) { if (go) go(); return; }
    try { localStorage.setItem('lf-acct-pop', String(Date.now())); } catch (e) { /* no storage */ }
    open = true;
    var d = el('dialog', 'acpop'), top = el('div', 'acpop-top'), body = el('div', 'acpop-in'), h = el('h2', '', 'Don\u2019t lose your progress');
    h.id = 'acpop-h'; h.tabIndex = -1; d.setAttribute('aria-labelledby', 'acpop-h');
    var x = el('button', 'acpop-x', '\u00d7'); x.type = 'button'; x.setAttribute('aria-label', 'Close');
    top.append(icon('cup', 52), h, el('p', 'acpop-free', 'A free account keeps it safe on every device.'), x);
    var ul = el('ul', 'acpop-l');
    [['flame', 'Your streak is the same on your phone and computer.'], ['book', 'Your saved words stay with you.'], ['restart', 'Your mistakes wait for you to repeat them.']].forEach(function (r) {
      var li = el('li'); li.append(icon(r[0], 24), el('div', '', r[1])); /* a div, so the Czech line goes under the text */ ul.append(li);
    });
    var g = el('div', 'acpop-g'), no = el('button', 'acpop-no', 'Not now'); no.type = 'button';
    var foot = el('p', 'acpop-s', 'You pay nothing. All exercises stay open without an account too.');
    var t = el('a', 'acpop-t', 'Are you a teacher? Teacher login'); t.href = '../teacher.html';
    body.append(ul, g, no, foot, t); d.append(top, body);
    var signed = function (e) {
      e.preventDefault(); /* progress.js does not reload the page: the result stays, and Continue leads on */
      h.textContent = 'You are signed in'; top.querySelector('.acpop-free').textContent = 'Your progress is saved to your account.';
      var ok = el('button', 'btn go acpop-ok', 'Continue'); ok.type = 'button'; ok.onclick = function () { d.close(); };
      body.replaceChildren(ok); ok.focus();
    };
    document.addEventListener('lf-signed-in', signed);
    x.onclick = no.onclick = function () { d.close(); };
    d.addEventListener('click', function (e) { if (e.target === d) d.close(); });
    d.addEventListener('close', function () { open = false; document.removeEventListener('lf-signed-in', signed); d.remove(); if (go) go(); });
    document.body.append(d);
    if (d.showModal) d.showModal(); else d.setAttribute('open', '');
    h.focus({ preventScroll: true });
    window.lfSync.mount(g);
  };
})();
