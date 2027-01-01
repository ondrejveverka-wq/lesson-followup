/* Dark mode switch for every page (Follow-up tool, Lesson plans, Practice, digital lessons).
   Load it in <head> (no defer) so a saved choice is applied before the page shows.
   How it works: the whole page is turned dark with one colour filter, so every part keeps working,
   including the digital lessons with their own PDF colours. Photos, pictures, video and emoji are
   turned back, so they keep their real colours. The choice is saved in this browser (lf-theme); with none saved the page follows the device (below). */
/* 28 Dec 2026: people who set very large text in their browser get class "bigtext" (CSS at the end of assets/plain.css): banners may wrap, cards stand one per row.
   How: the same letters are measured on the page (the browser enlarges them) and in a canvas (it does not). */
(function () {
  function check() {
    var s = document.createElement('span'), f = '16px Arial, Helvetica, sans-serif', t = 'mmmmmmmmmmmmmmmmmmmm';
    s.style.cssText = 'position:absolute;left:-9999px;top:0;visibility:hidden;white-space:nowrap;font:' + f; s.className = 'lf-probe'; s.setAttribute('aria-hidden', 'true'); s.textContent = t;
    document.body.appendChild(s);
    var c = document.createElement('canvas').getContext('2d'); if (c) { c.font = f; if (s.offsetWidth > c.measureText(t).width * 1.35) document.documentElement.classList.add('bigtext'); }
    s.remove();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', check); else check();
})();
/* Light or dark: the page follows the phone or computer setting, also while it is open. The moon button changes it until the device
   setting next changes (1 Jan 2027: a saved choice used to hold for ever, so the site stopped following). lf-theme-sys is the device
   setting the choice was made in. lfDark() is the one answer, lfChoose() saves a press; mode.js and brand.js draw the button. */
(function () {
  var H = document.documentElement, M = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null, printing = false;
  var get = function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } };
  var set = function (k, v) { try { if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) {} };
  var device = function () { return M && M.matches ? 'dark' : 'light'; };
  window.lfDark = function () {
    var v = get('lf-theme'), at = get('lf-theme-sys');
    if (v === 'dark' && at === null) set('lf-theme-sys', at = device()); /* a dark choice from before stays for now */
    if (v !== null && !printing && at !== device()) { set('lf-theme', null); set('lf-theme-sys', null); v = null; }
    return v === 'dark' || v === 'light' ? v === 'dark' : device() === 'dark';
  };
  window.lfChoose = function (dark) { set('lf-theme', dark ? 'dark' : 'light'); set('lf-theme-sys', device()); };
  var follow = function () { H.classList.toggle('ecb-night', window.lfDark()); document.dispatchEvent(new Event('lf-theme')); };
  H.classList.toggle('ecb-night', window.lfDark());
  if (M) { if (M.addEventListener) M.addEventListener('change', follow); else if (M.addListener) M.addListener(follow); }
  window.addEventListener('storage', function (e) { if (e.key === 'lf-theme') follow(); });
  /* printers leave the dark background out, so light text would be invisible on paper: print in the light look */
  window.addEventListener('beforeprint', function () { printing = true; H.classList.remove('ecb-night'); });
  window.addEventListener('afterprint', function () { printing = false; follow(); });
})();
(function () {
  var KEY = 'lf-theme';
  var root = document.documentElement;
  function saved() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function save(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  /* F turns colours dark; R turns them back. */
  var F = 'invert(1) hue-rotate(180deg) contrast(.86)', R = 'contrast(1.163) hue-rotate(180deg) invert(1)';
  var AREA = 'html.lf-dark body>*:not(.topswitch):not(.lf-theme):not(.lf-keep)';
  var css =
    '@media screen{' +
    /* everything on the page except the section bar and the switch goes through F */
    AREA + '{filter:' + F + ';color-scheme:light;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}' +
    'html.lf-dark,html.lf-dark body{background:var(--lf-bg,#1b1820)!important;color-scheme:dark}' +
    /* turn real pictures and emoji back */
    'html.lf-dark img,html.lf-dark video,html.lf-dark picture,html.lf-dark canvas,html.lf-dark iframe,html.lf-dark svg.g,html.lf-dark .lf-emo{filter:' + R + '}' +
    'html.lf-dark picture img{filter:none}' +
    /* big blocks that are dark already (some lessons have a dark header) keep their own look */
    'html.lf-dark .lf-keep{filter:' + R + '}' +
    'html.lf-dark body>.lf-keep{filter:none}' +
    'html.lf-dark .lf-keep img,html.lf-dark .lf-keep video,html.lf-dark .lf-keep picture,html.lf-dark .lf-keep canvas,html.lf-dark .lf-keep iframe,html.lf-dark .lf-keep .lf-emo{filter:none}' +
    /* the section bar: real dark colours, so blue, yellow and red stay exactly as bright as in light mode */
    'html.lf-dark .topswitch{background:color-mix(in srgb,var(--lf-bg,#1b1820) 86%,transparent)!important;border-bottom-color:rgba(255,255,255,.08)!important}' +
    'html.lf-dark .topswitch a{color:#E9E5EF!important}' +
    'html.lf-dark .topswitch a:hover{background:rgba(255,255,255,.09)!important;box-shadow:none!important}' +
    'html.lf-dark .topswitch a[aria-current="page"]{color:var(--on)!important}' +
    'html.lf-dark .topswitch .lf-emo,html.lf-dark .topswitch img,html.lf-dark .lf-theme .lf-emo{filter:none}' +
    'html.lf-dark .lf-theme{background:#2B2733;border-color:rgba(255,255,255,.16);box-shadow:0 4px 16px rgba(0,0,0,.45)}' +
    /* soft shadows look like glows when they are turned round */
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

  /* the page background in dark mode: this page's own light colour, put through F (same maths as the filter) */
  function darken(r, g, b) {
    r = 1 - r / 255; g = 1 - g / 255; b = 1 - b / 255;                       /* invert */
    var R = -0.574 * r + 1.43 * g + 0.144 * b, G = 0.426 * r + 0.43 * g + 0.144 * b, B = 0.426 * r + 1.43 * g - 0.856 * b;  /* hue-rotate 180 */
    function c(x) { x = Math.min(1, Math.max(0, x)); return Math.round(((x - 0.5) * 0.86 + 0.5) * 255); }  /* contrast .86 */
    return 'rgb(' + c(R) + ',' + c(G) + ',' + c(B) + ')';
  }
  function pageColour() {
    var src = document.body || root;
    var v = (getComputedStyle(src).getPropertyValue('--m-bg') || '').trim() || '#ffffff';
    var m = /^#([0-9a-f]{6})$/i.exec(v);
    if (!m) return;
    var n = parseInt(m[1], 16);
    var dark = darken(n >> 16, (n >> 8) & 255, n & 255);
    root.style.setProperty('--lf-bg', dark);
    /* some pages force their background with !important: a style on the body itself wins */
    if (document.body) {
      if (!document.body.hasAttribute('data-lf-body')) document.body.setAttribute('data-lf-body', document.body.style.getPropertyValue('background') || '');
      document.body.style.setProperty('background', dark, 'important');
    }
  }
  function pageColourOff() {
    root.style.removeProperty('--lf-bg');
    var b = document.body;
    if (b && b.hasAttribute('data-lf-body')) {
      var v = b.getAttribute('data-lf-body');
      if (v) b.style.setProperty('background', v); else b.style.removeProperty('background');
      b.removeAttribute('data-lf-body');
    }
  }
  function apply(dark) {
    root.classList.toggle('lf-dark', dark);
    if (dark) pageColour(); else pageColourOff();
    var b = document.querySelector('.lf-theme');
    if (b) {
      b.innerHTML = '<i class="lf-emo" aria-hidden="true" style="display:inline-block;width:1.2em;height:1.2em;vertical-align:middle;background:url(/assets/icons/' + (dark ? 'sun' : 'moon') + '.svg) center/contain no-repeat"></i>';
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

  /* A script of the page that did not arrive (bad signal) used to leave an empty page or "This exercise is not here". Say what happened and offer to load it again (27 Dec 2026).
     Extras that the page works without (counting, likes, QR, motion) do not count. */
  var lost = false;
  window.addEventListener('error', function (e) {
    var t = e.target; if (!t || t === window || t.nodeName !== 'SCRIPT' || !t.src || t.src.indexOf(location.origin) !== 0 || /\/(stats|gc-count|likes|qr|qrcode|motion|reviews|progress|mode|footer|cz-[^\/]*)\.js/.test(t.src)) return;
    window.lfLost = true; if (lost) return; lost = true;
    var show = function () {
      var d = document.createElement('div'); d.className = 'lf-lost lf-keep'; d.setAttribute('role', 'alert');
      d.style.cssText = 'position:fixed;left:0;right:0;top:0;z-index:200;background:#0E1A33;color:#F2E6CA;padding:14px 16px;font:15px/1.4 "DM Sans",Inter,system-ui,sans-serif;display:flex;gap:10px 14px;align-items:center;justify-content:center;flex-wrap:wrap;text-align:center';
      d.innerHTML = '<span>The page did not load completely. Your connection may be weak.<br><span lang="cs" style="font-size:13px;opacity:.85">Stránka se nenačetla celá. Možná máš slabý signál.</span></span>';
      var b = document.createElement('button'); b.type = 'button'; b.textContent = 'Try again'; b.style.cssText = 'font:700 15px "DM Sans",Inter,system-ui,sans-serif;border:0;border-radius:12px;background:#F5C842;color:#0E1A33;padding:11px 18px;min-height:44px;cursor:pointer';
      b.onclick = function () { location.reload(); }; d.appendChild(b); document.body.appendChild(d);
    };
    if (document.body) show(); else document.addEventListener('DOMContentLoaded', show);
  }, true);
})();
