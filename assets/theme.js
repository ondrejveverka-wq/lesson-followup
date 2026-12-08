/* Dark mode switch for every page (Follow-up tool, Lesson plans, Practice, digital lessons).
   Load it in <head> (no defer) so a saved choice is applied before the page shows.
   How it works: the whole page is turned dark with one colour filter, so every part keeps working,
   including the digital lessons with their own PDF colours. Photos, pictures, video and emoji are
   turned back, so they keep their real colours. The choice is saved in this browser (lf-theme). */
(function () {
  var KEY = 'lf-theme';
  var root = document.documentElement;
  function saved() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function save(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  var css =
    '@media screen{' +
    'html.lf-dark{filter:invert(1) hue-rotate(180deg) contrast(.86);background:#fff}' +
    /* turn real pictures and emoji back */
    'html.lf-dark img,html.lf-dark video,html.lf-dark picture,html.lf-dark canvas,html.lf-dark iframe,html.lf-dark svg.g,html.lf-dark .lf-emo{filter:contrast(1.163) hue-rotate(180deg) invert(1)}' +
    'html.lf-dark picture img{filter:none}' +
    /* the three section colours stay bright: blue, yellow, red */
    'html.lf-dark .topswitch a[aria-current="page"],html.lf-dark .topswitch a:not([aria-current="page"])::before{filter:contrast(1.163) hue-rotate(180deg) invert(1)!important}' +
    /* big blocks that are dark already (some lessons have a dark header) keep their own look */
    'html.lf-dark .lf-keep{filter:contrast(1.163) hue-rotate(180deg) invert(1)}' +
    'html.lf-dark .lf-keep img,html.lf-dark .lf-keep video,html.lf-dark .lf-keep picture,html.lf-dark .lf-keep canvas,html.lf-dark .lf-keep iframe,html.lf-dark .lf-keep .lf-emo{filter:none}' +
    /* soft shadows look like glows when they are turned round: make them faint */
    'html.lf-dark *{text-shadow:none!important}' +
    '}' +
    /* the switch: top right, level with the section bar; on phones bottom left, where the bar has no room */
    '.lf-theme{position:fixed;top:10px;right:14px;z-index:60;width:42px;height:42px;border-radius:50%;' +
    'border:1px solid var(--m-line2,rgba(0,0,0,.16));background:var(--m-card,#fff);cursor:pointer;font-size:19px;line-height:1;' +
    'display:flex;align-items:center;justify-content:center;padding:0;box-shadow:var(--m-shadow,0 4px 14px rgba(0,0,0,.15));transition:transform .3s}' +
    '.lf-theme i{font-style:normal;display:inline-block;line-height:1}' +
    '.lf-theme:hover{transform:scale(1.08)}' +
    '.lf-theme:focus-visible{outline:3px solid var(--z,#E4472A);outline-offset:2px}' +
    '@media (max-width:700px){.lf-theme{top:auto;bottom:16px;left:16px;right:auto;width:40px;height:40px}}' +
    '@media print{.lf-theme{display:none!important}}';

  var st = document.createElement('style');
  st.id = 'lf-theme-css';
  st.textContent = css;
  (document.head || root).appendChild(st);

  function isDark() { return root.classList.contains('lf-dark'); }
  function apply(dark) {
    root.classList.toggle('lf-dark', dark);
    root.style.colorScheme = dark ? 'dark' : '';
    var b = document.querySelector('.lf-theme');
    if (b) {
      b.innerHTML = '<i class="lf-emo" aria-hidden="true">' + (dark ? '☀️' : '🌙') + '</i>';
      b.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
      b.title = dark ? 'Light mode' : 'Dark mode';
      b.setAttribute('aria-pressed', dark ? 'true' : 'false');
    }
    if (dark) { wrapEmoji(document.body); markDark(); }
    else if (document.body) [].forEach.call(document.querySelectorAll('[data-lf-bg]'), function (el) {
      var v = el.getAttribute('data-lf-bg');
      if (v) el.style.setProperty('background-color', v); else el.style.removeProperty('background-color');
      el.removeAttribute('data-lf-bg');
    });
  }

  /* find big blocks with a dark background of their own */
  var seen = window.WeakSet ? new WeakSet() : null;  /* each block is looked at once (fast on big pages) */
  function markDark() {
    if (!document.body) return;
    var all = document.body.getElementsByTagName('*');
    for (var i = 0; i < all.length; i++) {
      var el = all[i];
      if (seen && seen.has(el)) continue;
      if (el.classList.contains('lf-keep') || /^(SCRIPT|STYLE|IMG|SVG|VIDEO|CANVAS|IFRAME|I|B|SPAN|A|BUTTON|INPUT|TEXTAREA|P|H1|H2|H3|H4|LI|LABEL|SMALL|EM|STRONG)$/i.test(el.nodeName)) continue;
      var w = el.offsetWidth;
      if (!w) continue;  /* hidden now: look again when it shows */
      if (seen) seen.add(el);
      if (w < 300 || el.offsetHeight < 80) continue;
      var cs = getComputedStyle(el), RX = /rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?/;
      var m = RX.exec(cs.backgroundColor);
      if (!m || (m[4] !== undefined && +m[4] < 0.5)) m = /gradient/.test(cs.backgroundImage) ? RX.exec(cs.backgroundImage) : null;
      if (!m || (m[4] !== undefined && +m[4] < 0.2)) continue;
      if ((0.299 * m[1] + 0.587 * m[2] + 0.114 * m[3]) / 255 > 0.3) continue;
      if (el.parentElement && el.parentElement.closest('.lf-keep')) continue;
      if (m[4] !== undefined && +m[4] < 0.95) {
        /* a see-through dark layer (the shade behind a pop-up): give it the opposite colour, which shows dark */
        if (!el.hasAttribute('data-lf-bg')) {
          el.setAttribute('data-lf-bg', el.style.getPropertyValue('background-color') || '');
          el.style.setProperty('background-color', 'rgba(' + (255 - m[1]) + ',' + (255 - m[2]) + ',' + (255 - m[3]) + ',' + m[4] + ')', 'important');
        }
        continue;
      }
      el.classList.add('lf-keep');
    }
  }
  apply(saved() === 'dark');

  /* emoji are text, so they get turned dark too: wrap them in a span that turns them back */
  var EMO;
  try { EMO = new RegExp('(?:\\p{Extended_Pictographic}|\\p{Regional_Indicator})(?:\\uFE0F|\\u200D|\\p{Extended_Pictographic}|\\p{Regional_Indicator}|\\p{Emoji_Modifier})*', 'gu'); } catch (e) { EMO = null; }
  function wrapEmoji(node) {
    if (!EMO || !node) return;
    var walker = document.createTreeWalker(node, NodeFilter.SHOW_TEXT, {
      acceptNode: function (t) {
        var p = t.parentNode;
        if (!p || /^(SCRIPT|STYLE|TEXTAREA|INPUT|OPTION|TITLE)$/.test(p.nodeName) || p.isContentEditable) return NodeFilter.FILTER_REJECT;
        if (p.closest && p.closest('.lf-emo,.lf-theme')) return NodeFilter.FILTER_REJECT;
        EMO.lastIndex = 0;
        return EMO.test(t.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      }
    });
    var list = [], t;
    while ((t = walker.nextNode())) list.push(t);
    list.forEach(function (tn) {
      var s = tn.nodeValue, frag = document.createDocumentFragment(), last = 0, m;
      EMO.lastIndex = 0;
      while ((m = EMO.exec(s))) {
        if (m.index > last) frag.appendChild(document.createTextNode(s.slice(last, m.index)));
        var sp = document.createElement('span');
        sp.className = 'lf-emo';
        sp.textContent = m[0];
        frag.appendChild(sp);
        last = m.index + m[0].length;
      }
      if (last < s.length) frag.appendChild(document.createTextNode(s.slice(last)));
      tn.parentNode.replaceChild(frag, tn);
    });
  }

  function addButton() {
    if (document.querySelector('.lf-theme')) return;
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'lf-theme';
    b.addEventListener('click', function () {
      var dark = !isDark();
      save(dark ? 'dark' : 'light');
      apply(dark);
    });
    document.body.appendChild(b);
    apply(isDark());
  }

  function start() {
    addButton();
    /* exercises are built after the page loads: wrap their emoji as they appear */
    var pending = false;
    new MutationObserver(function () {
      if (!isDark() || pending) return;
      pending = true;
      setTimeout(function () { pending = false; wrapEmoji(document.body); markDark(); }, 150);
    }).observe(document.body, { childList: true, subtree: true, characterData: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();

  /* the same choice in other open tabs */
  window.addEventListener('storage', function (e) { if (e.key === KEY) apply(e.newValue === 'dark'); });
})();
