/* Czech help for pages whose text is written straight into the page or built by scripts (teacher page, progress, word drill...).
   26 Dec 2026. Same switch as everywhere else (localStorage lf-cz, class cz-on on <html>).
   How it works: dictionary files push objects {"English text": "Czech text"} into window.LF_CZ_D. This script walks the page,
   and under every text block, button, table head, option or placeholder whose English text is in the dictionary it adds the Czech
   (a small line, class lfcz lfz). It watches the page, so text drawn later (tables, pop-ups) gets its Czech too.
   Dictionary keys may hold {n} (a number) and {s} (any text); the Czech text then uses the same placeholders in the same order.
   Add "cz-skip" to an element, or translate="no", to leave it alone. */
(function () {
  'use strict';
  if (window.LF_CZ_DOM) return; window.LF_CZ_DOM = 1;
  var KEY = 'lf-cz';
  function on() { try { return localStorage.getItem(KEY) === '1'; } catch (e) { return false; } }
  var root = document.documentElement;
  var st = document.createElement('style');
  st.textContent = '.lfz{display:none}html.cz-on .lfz{display:block;opacity:1;color:#6d4f22;font:500 max(12px,.82em)/1.3 "DM Sans",Inter,system-ui,sans-serif;margin:2px 0 0;letter-spacing:0;text-transform:none;white-space:normal;text-align:inherit}' +
    'html.cz-on .lfz.lfc{flex:0 0 100%;width:100%;text-decoration:none;text-align:inherit;text-transform:none}html.cz-on .lfz.lfcol{flex:none;width:auto}' +
    'html.cz-on button>.lfz,html.cz-on a.tbtn>.lfz,html.cz-on a.btn>.lfz,html.cz-on [role=button]>.lfz{color:inherit!important;-webkit-text-fill-color:inherit!important;opacity:.85;font-size:max(12px,.72em)}html.cz-on .tbtn:has(>.lfz),html.cz-on a.btn:has(>.lfz):not(:has(>.lbl)){flex-direction:column;flex-wrap:nowrap!important;justify-content:center;align-items:center;text-align:center}html.cz-on .tbtn>.lfz,html.cz-on a.btn:not(:has(>.lbl))>.lfz{flex:none!important}' +
    'html.cz-on th>.lfz,html.cz-on thead .lfz{color:inherit;opacity:.8}html.cz-on .lfz.lfb{display:block;margin:2px 0 8px}html.cz-on h1>.lfz{font-size:clamp(14px,.42em,24px);font-weight:500;margin-top:6px}html.cz-on h2>.lfz,html.cz-on h3>.lfz{font-size:max(12px,.6em);font-weight:500;margin-top:2px}' +
    'html.cz-on body a.np .lfz{color:#fff!important;-webkit-text-fill-color:#fff;opacity:.9;margin:1px 0 0;font-size:12px;font-style:normal;font-weight:500;line-height:1.25}html.ecb-night.cz-on .lfz{color:inherit}' +
    'html.cz-on .lfz.lfi{color:inherit!important;-webkit-text-fill-color:inherit!important;opacity:.88}html.cz-on summary>.lfz{color:inherit}';
  document.head.appendChild(st);

  var exact = null, tpls = null, built = 0;
  /* no space before a full stop or comma: a link or bold word at the end of a sentence would leave one (28 Dec 2026) */
  function norm(s) { return String(s).replace(/\s+/g, ' ').replace(/ ([.,;:!?)])/g, '$1').replace(/\( /g, '(').trim(); }
  function esc(s) { return s.replace(/[.*+?^$()|[\]\\]/g, '\\$&'); }
  function build() {
    var list = window.LF_CZ_D || [];
    if (built === list.length && exact) return;
    built = list.length; exact = Object.create(null); tpls = [];
    list.forEach(function (d) {
      Object.keys(d).forEach(function (k) {
        var nk = norm(k);
        if (/\{[ns]\}/.test(nk)) {
          var re = '^' + esc(nk).replace(/\\?\{n\}/g, '(\\d+)').replace(/\\?\{s\}/g, '(.+?)') + '$';
          try { tpls.push({ re: new RegExp(re), cz: d[k] }); } catch (e) {}
        } else exact[nk] = d[k];
      });
    });
  }
  function lookup(t) {
    build();
    var c = exact[t];
    if (c) return c;
    for (var i = 0; i < tpls.length; i++) {
      var m = tpls[i].re.exec(t);
      if (m) { var n = 0; return tpls[i].cz.replace(/\{[ns]\}/g, function () { n++; var v = m[n]; if (v == null) return ''; return exact[v] || v; }); }
    }
    return '';
  }
  window.LF_CZ_LOOKUP = lookup;

  var SKIP = /^(SCRIPT|STYLE|SVG|NOSCRIPT|CODE|PRE|TEXTAREA|INPUT|SELECT|OPTION|OPTGROUP|IMG|CANVAS|IFRAME|TEMPLATE|HEAD|META|LINK)$/;
  var INLINE = /^(A|B|STRONG|I|EM|SPAN|SMALL|U|MARK|ABBR|SUP|SUB|TIME|BDI|S)$/;
  var CTRL = /^(BUTTON|SELECT|INPUT|TEXTAREA|LABEL)$/;
  /* text that belongs to element e itself: its own text nodes and the text of inline children that are not controls */
  function isCtrl(n) { return CTRL.test(n.tagName) || n.classList.contains('tbtn') || n.classList.contains('btn') || n.classList.contains('xc') || n.getAttribute('role') === 'button'; }
  function ownText(e) {
    var out = '';
    for (var n = e.firstChild; n; n = n.nextSibling) {
      if (n.nodeType === 3) out += n.nodeValue;
      else if (n.nodeType === 1) {
        if (n.classList.contains('lfz') || n.classList.contains('lf-czb')) continue;
        if (INLINE.test(n.tagName) && !isCtrl(n) && n.getAttribute('translate') !== 'no') out += ' ' + ownText(n) + ' ';
        else if (n.tagName === 'BR') out += ' ';
      }
    }
    return norm(out);
  }
  /* a box that only holds other blocks plus a small span or link is not a sentence: each part gets its own Czech (27 Dec 2026) */
  function isBox(e) {
    if (e.classList.contains('xc')) return true; /* exercise card on the level pages: name, minutes and description are separate */
    var block = false;
    for (var n = e.firstChild; n; n = n.nextSibling) {
      if (n.nodeType === 3 && /[A-Za-z]/.test(n.nodeValue)) return false;
      if (n.nodeType === 1 && /^(DIV|P|H1|H2|H3|H4|UL|OL|TABLE|SECTION|DETAILS|FORM|FIGURE|HEADER|NAV)$/.test(n.tagName)) block = true;
    }
    return block;
  }
  /* a link, bold word or span inside a sentence belongs to the sentence: the sentence gets the Czech, not the word */
  function proseInline(e) {
    if (!INLINE.test(e.tagName) || isCtrl(e) && e.tagName !== 'A') return false;
    var p = e.parentNode; if (!p || p.nodeType !== 1) return false;
    if (e.tagName === 'A' && e.classList.length && /(^| )(hp|ic|tbtn|btn|np|ibtn|go|ghost)( |$)/.test(e.className)) return false;
    var d = getComputedStyle(p).display;
    if (/flex|grid/.test(d) || isBox(p)) return false;
    if (p.tagName !== 'TD' && p.tagName !== 'TH') return true;
    /* a bold word inside a sentence in a table ("I <b>work</b>") is not a label of its own */
    for (var n = p.firstChild; n; n = n.nextSibling) if (n.nodeType === 3 && /[A-Za-z]/.test(n.nodeValue)) return true;
    return false;
  }
  function hasDirectText(e) {
    for (var n = e.firstChild; n; n = n.nextSibling) {
      if (n.nodeType === 3 && /[A-Za-z]/.test(n.nodeValue)) return true;
      if (n.nodeType === 1 && INLINE.test(n.tagName) && !isCtrl(n) && !n.classList.contains('lfz') && hasDirectText(n)) return true;
    }
    return false;
  }
  function skipped(e) {
    for (var p = e; p && p.nodeType === 1; p = p.parentNode) {
      if (SKIP.test(p.tagName) || p.classList.contains('cz-skip') || p.classList.contains('lf-menu') || p.classList.contains('lfm') || p.classList.contains('lfz') || (p.getAttribute('translate') === 'no' && p !== root)) return true;
      if (p.classList.contains('czline') || p.classList.contains('cz') || p.classList.contains('lfcz') || p.classList.contains('np-new') || p.classList.contains('np-go')) return true;
    }
    return false;
  }
  /* the page already has its own Czech line right after this text (older pages): do not add a second one */
  function hasCzechNext(e) {
    var n = e.nextElementSibling; if (!n || n.classList.contains('lfz')) return false;
    var t = (n.textContent || '').replace(/Ondřej( Veverka)?/g, ''); return /[áčďéěíňóřšťúůýž]/i.test(t) && t.length < (e.textContent || '').length * 2 + 80;
  }
  /* light English text means a dark panel behind it: the brown Czech would not be readable there, so it takes the colour of the English (28 Dec 2026) */
  function lightText(e) {
    var m = (getComputedStyle(e).color.match(/[\d.]+/g) || []).map(Number);
    return m.length > 2 && 0.299 * m[0] + 0.587 * m[1] + 0.114 * m[2] > 150;
  }
  var busy = false;
  function put(e, cz, src) {
    var old = e.querySelector(':scope > .lfz');
    if (old) { if (old.getAttribute('data-src') === src) return; old.remove(); }
    if (cz === src) return; /* "3 min" is the same in Czech */
    var s = document.createElement('small');
    var inFlex = /flex|grid/.test(getComputedStyle(e.parentNode || e).display);
    var kind = (e.tagName === 'A' || e.tagName === 'BUTTON' || isCtrl(e) || INLINE.test(e.tagName)) ? ' lfc' : ' lfb';
    if (e.tagName === 'LABEL' || e.tagName === 'SUMMARY') kind = '';
    s.className = 'lfz' + kind + (lightText(e) ? ' lfi' : ''); s.lang = 'cs';
    s.setAttribute('data-src', src); s.setAttribute('translate', 'no');
    s.textContent = cz;
    var cs = getComputedStyle(e);
    if (/flex/.test(cs.display)) { if (cs.flexDirection.indexOf('column') === 0) s.className += ' lfcol'; else e.style.flexWrap = 'wrap'; }
    e.appendChild(s);
  }
  function drop(rootEl) {
    [].forEach.call(rootEl.querySelectorAll('.lfz'), function (x) { x.remove(); });
    [].forEach.call(rootEl.querySelectorAll('option[data-lfen]'), function (o) { o.textContent = o.getAttribute('data-lfen'); o.removeAttribute('data-lfen'); });
    [].forEach.call(rootEl.querySelectorAll('[data-lfph]'), function (i) { i.setAttribute('placeholder', i.getAttribute('data-lfph')); i.removeAttribute('data-lfph'); });
  }
  function walk(e, covered) {
    if (e.nodeType !== 1 || skipped(e)) return;
    var done = covered;
    if (!covered && hasDirectText(e) && !isBox(e) && !proseInline(e)) {
      var t = ownText(e);
      if (t && /[A-Za-z]/.test(t)) {
        var cz = lookup(t);
        if (cz) { if (!hasCzechNext(e)) put(e, cz, t); done = true; }
      }
    }
    for (var c = e.firstElementChild; c; c = c.nextElementSibling) walk(c, isCtrl(c) ? false : done);
  }
  function attrs(r) {
    [].forEach.call(r.querySelectorAll('input[placeholder],textarea[placeholder]'), function (i) {
      if (skipped(i.parentNode || i)) return;
      var p = i.getAttribute('data-lfph') || i.getAttribute('placeholder');
      var cz = lookup(norm(p)); if (!cz) return;
      if (!i.hasAttribute('data-lfph')) i.setAttribute('data-lfph', p);
      i.setAttribute('placeholder', p + ' / ' + cz);
    });
    [].forEach.call(r.querySelectorAll('option'), function (o) {
      if (skipped(o.parentNode.parentNode || o)) return;
      var en = o.getAttribute('data-lfen') || o.textContent; var cz = lookup(norm(en)); if (!cz) return;
      if (!o.hasAttribute('data-lfen')) o.setAttribute('data-lfen', en);
      o.textContent = en + ' / ' + cz;
    });
  }
  function run(r) {
    if (busy) return; busy = true;
    try { if (mo) mo.disconnect(); if (on()) { walk(r || document.body, false); attrs(r || document.body); } } finally { busy = false; if (mo) mo.observe(document.body, { childList: true, subtree: true, characterData: true }); }
  }
  /* for the test script: the English texts on the page that have no Czech yet */
  window.LF_CZ_AUDIT = function () {
    var out = [];
    (function w(e, covered) {
      if (e.nodeType !== 1 || skipped(e)) return;
      var done = covered;
      if (!covered && hasDirectText(e)) { var t = ownText(e); if (t && /[A-Za-z]/.test(t)) { if (lookup(t) || hasCzechNext(e) || e.querySelector(':scope > .cz, :scope > .czs, :scope > .czline') || (e.nextElementSibling && /(^| )(cz|czs|czline)( |$)/.test(e.nextElementSibling.className))) done = true; else out.push(t); } }
      for (var c = e.firstElementChild; c; c = c.nextElementSibling) w(c, done && !isCtrl(c));
    })(document.body, false);
    [].forEach.call(document.querySelectorAll('input[placeholder],textarea[placeholder]'), function (i) { var p = i.getAttribute('data-lfph') || i.getAttribute('placeholder'); if (p && /[A-Za-z]/.test(p) && !lookup(norm(p))) out.push(p); });
    [].forEach.call(document.querySelectorAll('option'), function (o) { var t = norm(o.getAttribute('data-lfen') || o.textContent); if (/[A-Za-z]/.test(t) && !lookup(t)) out.push(t); });
    return out;
  };
  var mo = null, timer = 0;
  function later() { if (timer) return; timer = setTimeout(function () { timer = 0; run(document.body); }, 60); }
  function start() {
    mo = new MutationObserver(function (list) {
      for (var i = 0; i < list.length; i++) { var m = list[i]; if (m.type === 'characterData' || m.addedNodes.length) { later(); return; } }
    });
    var cls = new MutationObserver(function () { if (on() && root.classList.contains('cz-on')) run(document.body); else if (!root.classList.contains('cz-on')) { if (mo) mo.disconnect(); drop(document.body); mo.observe(document.body, { childList: true, subtree: true, characterData: true }); } });
    cls.observe(root, { attributes: true, attributeFilter: ['class'] });
    run(document.body);
  }
  window.addEventListener('storage', function (e) { if (e.key === KEY) { root.classList.toggle('cz-on', on()); } });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
  /* the dictionary files may load after this one */
  window.addEventListener('load', function () { exact = null; later(); });
})();
