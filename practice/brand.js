/* English Coffee Break look for Practice (9 Dec 2026): opening animation, "now playing" demo, Surprise me,
   coffee stamp card, and Czech help hidden until the student turns it on. */
(function () {
  var S = {
    get: function (k, d) { try { var v = localStorage.getItem(k); return v == null ? d : v; } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };
  var mk = function (tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };

  /* Practice is already dark: the site-wide dark-mode filter would invert it to a pale, unreadable page (9 Dec fix). */
  var H = document.documentElement;
  H.classList.remove('lf-dark');
  /* Light is the default; the navy look is this section's dark mode. Same saved choice as the rest of the site (lf-theme). */
  var night = function () { try { return localStorage.getItem('lf-theme') === 'dark'; } catch (e) { return false; } };
  H.classList.toggle('ecb-night', night());
  function modeButton() {
    if (document.querySelector('.ecb-mode')) return;
    var b = document.createElement('button'); b.type = 'button'; b.className = 'ecb-mode';
    var paint = function () { var n = H.classList.contains('ecb-night'); b.textContent = n ? '☀' : '☾'; b.title = n ? 'Light mode' : 'Dark mode'; b.setAttribute('aria-label', n ? 'Switch to light mode' : 'Switch to dark mode'); b.setAttribute('aria-pressed', n); };
    b.onclick = function () { var n = !H.classList.contains('ecb-night'); H.classList.toggle('ecb-night', n); try { localStorage.setItem('lf-theme', n ? 'dark' : 'light'); } catch (e) {} paint(); };
    paint(); document.body.append(b);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', modeButton); else modeButton();
  try { new MutationObserver(function () { if (H.classList.contains('lf-dark')) H.classList.remove('lf-dark'); }).observe(H, { attributes: true, attributeFilter: ['class'] }); } catch (e) {}

  /* ---------- Czech help: hidden by default, one switch for everything Czech ---------- */
  var CZ = /[ěščřžýůťďňĚŠČŘŽÝŮŤĎŇ]|🇨🇿|\b(je|jsem|jsou|není|nebo|když|protože|tvrdě|skoro)\b/;
  function czOn() { return S.get('lf-cz', '0') === '1'; }
  function applyCz() { document.documentElement.classList.toggle('cz-on', czOn()); }
  applyCz();
  function markCz(root) {
    (root || document).querySelectorAll('.hint,.meta,.rule-en,.sub').forEach(function (n) { n.classList.toggle('czh', CZ.test(n.textContent || '')); });
  }
  window.lfCzButton = function () {
    var b = mk('button', 'btn ghost czbtn'); b.type = 'button';
    var paint = function () { b.innerHTML = '🇨🇿 <span class="lbl">Czech help: </span>' + (czOn() ? 'on' : 'off'); b.setAttribute('aria-pressed', czOn()); };
    b.title = 'Show or hide the Czech hints and translations';
    b.onclick = function () { S.set('lf-cz', czOn() ? '0' : '1'); applyCz(); paint(); };
    paint(); return b;
  };
  document.addEventListener('DOMContentLoaded', function () {
    var app = document.getElementById('app');
    if (app) { markCz(app); new MutationObserver(function () { markCz(app); }).observe(app, { subtree: true, childList: true, characterData: true }); }
  });

  /* ---------- coffee stamp card: a stamp for every exercise finished with at least half right ---------- */
  function stamps() { return parseInt(S.get('lf-stamps', '0'), 10) || 0; }
  function card(n, fresh) {
    var c = mk('div', 'stampcard');
    var on = n % 8 === 0 && n > 0 ? 8 : n % 8;
    var head = mk('div', 'sc-head');
    head.append(mk('b', '', 'Your coffee card'), mk('span', 'sc-n', on + ' / 8'));
    var row = mk('div', 'sc-row');
    for (var i = 0; i < 8; i++) { var d = mk('span', 'sc-dot' + (i < on ? ' on' : '') + (fresh && i === on - 1 ? ' fresh' : '')); d.setAttribute('aria-hidden', 'true'); row.append(d); }
    c.append(head, row);
    var full = Math.floor(n / 8);
    c.append(mk('p', 'sc-note', on === 8 ? 'Card full! Your coffee break is complete. Have a real one.' : 'One stamp for every exercise you finish with half or more right. Your card is saved in this browser, so it is still here when you come back.' + (full ? ' Full cards so far: ' + full + '.' : '')));
    return c;
  }
  window.lfStamp = function (box, great, sc) {
    var ok = sc ? sc.total && sc.right / sc.total >= 0.5 : true;
    var n = stamps();
    if (ok) { n += 1; S.set('lf-stamps', String(n)); }
    box.append(card(n, ok));
  };

  /* ---------- index page: intro, demo, surprise, card ---------- */
  window.lfIndex = function () {
    var cardSlot = document.getElementById('stampslot');
    if (cardSlot) cardSlot.append(card(stamps(), false));
    var ids = Object.keys(window.EXERCISES || {}).filter(function (k) { return !/^ai-/.test(k); });
    var sur = document.getElementById('surprise');
    if (sur) sur.onclick = function (e) { e.preventDefault(); location.href = 'e/' + encodeURIComponent(ids[(Math.random() * ids.length) | 0]) + '.html'; };
    /* demo: real multiple-choice questions from the site, answered by themselves */
    var pool = [];
    ids.forEach(function (k) { var x = window.EXERCISES[k]; if (x.type !== 'quiz' || !x.items) return;
      x.items.forEach(function (it) { if (typeof it.q === 'string' && it.q.length < 70 && !/img:/.test(it.q) && it.options && it.options.length <= 4 && it.options.every(function (o) { return typeof o === 'string' && o.length < 24 && !/img:/.test(o); })) pool.push({ it: it, ex: x, slug: k }); }); });
    var demo = document.getElementById('bhdemo');
    if (!demo || !pool.length) return;
    pool = pool.sort(function () { return Math.random() - 0.5; }).slice(0, 30);
    var lab = demo.querySelector('.bd-lab'), lvl = demo.querySelector('.bd-lvl'), q = demo.querySelector('.bd-q'), opts = demo.querySelector('.bd-opts'), note = demo.querySelector('.bd-note'), bar = demo.querySelector('.bd-bar i'), go = document.querySelector('.bd-go');
    var i = 0, ph = 0, cur;
    var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    function show() {
      cur = pool[i % pool.length];
      lab.textContent = (cur.ex.title || 'Multiple choice');
      lvl.textContent = cur.ex.level || '';
      q.textContent = cur.it.q;
      opts.innerHTML = '';
      cur.it.options.forEach(function (o) { opts.append(mk('span', 'bd-opt', o)); });
      note.textContent = ''; note.classList.remove('czh');
      go.href = 'e/' + encodeURIComponent(cur.slug) + '.html';
    }
    /* each question is a little script: sometimes a wrong tap first (red), then the right one (green) */
    var seq = [], k = 0;
    function plan() {
      var a = cur.it.answer, n = cur.it.options.length, w = -1;
      if (i % 2 === 1 && n > 1) { w = (a + 1 + Math.floor(Math.random() * (n - 1))) % n; }
      seq = w > -1 ? [['move', w], ['tap', w, 'bad'], ['wait'], ['move', a], ['tap', a, 'ok'], ['note'], ['wait'], ['next']]
                   : [['move', a], ['tap', a, 'ok'], ['note'], ['wait'], ['next']];
      k = 0;
    }
    function step() {
      var os = opts.children, cur_ = demo.querySelector('.bd-cur'), s2 = seq[k] || ['next'];
      if (s2[0] === 'move' && os[s2[1]]) { [].forEach.call(os, function (o) { o.classList.remove('hl'); }); os[s2[1]].classList.add('hl'); if (cur_) cur_.style.transform = 'translate(' + (os[s2[1]].offsetLeft + os[s2[1]].offsetWidth * 0.7) + 'px,' + (os[s2[1]].offsetTop + os[s2[1]].offsetHeight * 0.55) + 'px)'; }
      if (s2[0] === 'tap' && os[s2[1]]) { os[s2[1]].classList.remove('hl'); os[s2[1]].classList.add(s2[2]); if (cur_) { cur_.classList.remove('tap'); void cur_.offsetWidth; cur_.classList.add('tap'); } }
      if (s2[0] === 'note' && cur.it.explain) { note.textContent = cur.it.explain; note.classList.toggle('czh', CZ.test(cur.it.explain)); }
      k++;
      bar.style.width = Math.min(100, (k / seq.length) * 100) + '%';
      if (s2[0] === 'next') { i++; show(); plan(); bar.style.width = '0%'; }
    }
    show(); plan();
    if (!reduce) setInterval(step, 1300); else { seq = [['move', cur.it.answer], ['tap', cur.it.answer, 'ok'], ['note']]; step(); step(); step(); }
  };

  /* opening animation: once per visit to the site */
  window.lfIntro = function () {
    var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    var seen = false; try { seen = sessionStorage.getItem('lf-intro') === '1'; sessionStorage.setItem('lf-intro', '1'); } catch (e) {}
    if (seen || reduce || /[?&]nointro/.test(location.search)) return;
    var o = mk('div', 'bintro'); o.setAttribute('aria-hidden', 'true');
    o.innerHTML = '<svg width="150" height="150" viewBox="0 0 120 120" fill="none"><defs><clipPath id="bcup"><path d="M22 44h62l-6 50a10 10 0 0 1-10 9H38a10 10 0 0 1-10-9z"/></clipPath></defs>' +
      '<g clip-path="url(#bcup)"><rect class="bi-fill" x="20" y="54" width="70" height="52" fill="#6B4A31"/><rect class="bi-fill" x="20" y="54" width="70" height="5" fill="#C9A45C"/></g>' +
      '<path class="bi-line" d="M22 44h62l-6 50a10 10 0 0 1-10 9H38a10 10 0 0 1-10-9zM84 54h6a10 10 0 0 1 0 20h-9M16 108h76" stroke="#F5C842" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path class="bi-st" d="M44 34c-4-6 4-10 0-16" stroke="#F2E6CA" stroke-width="2.5" stroke-linecap="round"/><path class="bi-st" style="animation-delay:1.9s" d="M56 32c-4-6 4-10 0-16" stroke="#F2E6CA" stroke-width="2.5" stroke-linecap="round"/><path class="bi-st" style="animation-delay:2.1s" d="M68 34c-4-6 4-10 0-16" stroke="#F2E6CA" stroke-width="2.5" stroke-linecap="round"/></svg>' +
      '<div class="bi-word">English <em>Coffee</em> Break</div><div class="bi-tag">brewing your English…</div>';
    document.body.append(o);
    o.addEventListener('click', function () { o.remove(); });
    setTimeout(function () { o.remove(); }, 3800);
  };
})();
