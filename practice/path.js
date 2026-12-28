/* Topic page with a path of up to four exercises (28 Dec 2026): ticks for finished ones, "Play" on the next one, and ?path=1 on every exercise link,
   so the end screen of the exercise knows the way back here (EX_PATH in practice/app.js). The path comes from tools/seo/build.js. */
(function () {
  'use strict';
  var box = document.getElementById('path'); if (!box) return;
  document.querySelectorAll('main a[href^="e/"]').forEach(function (a) { a.href = a.getAttribute('href').split('?')[0] + '?path=1'; });
  var links = [].slice.call(box.querySelectorAll('ol a')), next = document.querySelector('[data-next]'), all = box.querySelector('.pthall');
  function paint() {
    var done = {}; try { (JSON.parse(localStorage.getItem('lf-done') || '[]') || []).forEach(function (x) { done[String(x).split('|')[0]] = 1; }); } catch (e) { /* no storage: no ticks */ }
    var now = -1;
    links.forEach(function (a, i) {
      var ok = !!done[a.dataset.k]; if (!ok && now < 0) now = i;
      a.parentNode.className = ok ? 'done' : now === i ? 'now' : '';
      a.querySelector('.n').textContent = ok ? '✓' : i + 1;
      if (ok) a.setAttribute('aria-label', a.querySelector('.t').firstChild.textContent + ', finished'); else a.removeAttribute('aria-label');
    });
    all.hidden = now > -1;
    if (!next) return; /* a topic without an explanation */
    if (now > -1) { next.href = links[now].href; next.textContent = 'Do exercise ' + (now + 1) + ' of ' + links.length; }
    else { next.href = '#path'; next.textContent = 'Choose another exercise'; next.onclick = function () { var d = box.querySelector('details'); if (d) d.open = true; }; }
  }
  paint();
  window.addEventListener('pageshow', function (e) { if (e.persisted) paint(); }); /* back button: the page comes from memory */
})();
