/* Quiz Live: the small pieces both screens share (the coffee cup, a tick, a cross). */
window.LFLive = (function () {
  var n = 0;
  /* the brand's coffee cup. level 0..1 = how full; steam rises by itself (CSS). */
  function cup(level, cls) {
    var id = 'lvcup' + (++n);
    var s = document.createElement('span'); s.className = 'lv-cup ' + (cls || ''); s.setAttribute('aria-hidden', 'true');
    s.style.setProperty('--lv', level == null ? 1 : level);
    s.innerHTML = '<svg viewBox="0 0 120 120" fill="none"><defs><clipPath id="' + id + '"><path d="M22 44h62l-6 50a10 10 0 0 1-10 9H38a10 10 0 0 1-10-9z"/></clipPath></defs>' +
      '<g clip-path="url(#' + id + ')"><g class="lv-fill"><rect x="20" y="50" width="70" height="60" fill="#6B4A31"/><rect x="20" y="50" width="70" height="6" fill="#C9A45C"/></g></g>' +
      '<path d="M22 44h62l-6 50a10 10 0 0 1-10 9H38a10 10 0 0 1-10-9zM84 54h6a10 10 0 0 1 0 20h-9M14 108h80" stroke="#F5C842" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<g class="lv-steam" stroke="#C9A45C" stroke-width="5" stroke-linecap="round"><path d="M44 34c-4-6 4-10 0-16"/><path d="M56 32c-4-6 4-10 0-16"/><path d="M68 34c-4-6 4-10 0-16"/></g></svg>';
    return s;
  }
  function setLevel(c, level) { c.style.setProperty('--lv', Math.max(0, Math.min(1, level))); }
  var NS = 'http://www.w3.org/2000/svg';
  function mark(kind) { /* a tick or a cross, drawn, not an emoji */
    var s = document.createElementNS(NS, 'svg'); s.setAttribute('viewBox', '0 0 48 48'); s.setAttribute('class', 'lv-mark ' + kind); s.setAttribute('aria-hidden', 'true');
    s.innerHTML = '<circle cx="24" cy="24" r="22"/><path d="' + (kind === 'ok' ? 'M14 25l7 7 14-15' : 'M16 16l16 16M32 16L16 32') + '"/>';
    return s;
  }
  return { cup: cup, setLevel: setLevel, mark: mark };
})();
