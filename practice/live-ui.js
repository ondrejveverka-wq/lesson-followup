/* Play Together: the small pieces both screens share (the coffee cup, a tick, a cross). */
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
  var calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* confetti in the brand colours: beans, ribbons and dots. opts: {x, y (0..1 of the screen), count, spread, power, rain} */
  var COL = ['#F5C842', '#F2E6CA', '#C9A45C', '#E2B42F', '#6B4A31', '#FFFFFF'];
  var cv = null, ctx = null, parts = [], raf = 0;
  function confetti(o) {
    if (calm) return;
    o = o || {};
    if (!cv) { cv = document.createElement('canvas'); cv.className = 'lv-confetti'; cv.setAttribute('aria-hidden', 'true'); document.body.append(cv); ctx = cv.getContext('2d'); }
    var dpr = Math.min(2, window.devicePixelRatio || 1);
    cv.width = innerWidth * dpr; cv.height = innerHeight * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var n = o.count || 90, x0 = (o.x == null ? .5 : o.x) * innerWidth, y0 = (o.y == null ? .4 : o.y) * innerHeight;
    for (var i = 0; i < n; i++) {
      var a = o.rain ? Math.PI / 2 : -Math.PI / 2 + (Math.random() - .5) * (o.spread || 2.4), v = (o.power || 13) * (.4 + Math.random() * .8);
      parts.push({ x: o.rain ? Math.random() * innerWidth : x0, y: o.rain ? -20 - Math.random() * 200 : y0, vx: Math.cos(a) * v * (o.rain ? .15 : 1) + (Math.random() - .5) * 2, vy: Math.sin(a) * v * (o.rain ? .3 : 1),
        r: Math.random() * 6.28, vr: (Math.random() - .5) * .35, w: 6 + Math.random() * 8, h: 4 + Math.random() * 5, c: COL[Math.floor(Math.random() * COL.length)], k: Math.floor(Math.random() * 3), life: 0 });
    }
    if (!raf) raf = requestAnimationFrame(step);
  }
  function step() {
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    parts = parts.filter(function (p) { return p.y < innerHeight + 30 && p.life < 420; });
    parts.forEach(function (p) {
      p.life++; p.vy += .32; p.vx *= .992; p.vy *= .992; p.x += p.vx; p.y += p.vy; p.r += p.vr;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.fillStyle = p.c; ctx.globalAlpha = Math.min(1, (420 - p.life) / 60);
      if (p.k === 0) { ctx.beginPath(); ctx.ellipse(0, 0, p.w / 2, p.h / 2, 0, 0, 6.3); ctx.fill(); ctx.strokeStyle = 'rgba(14,26,51,.55)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(-p.w / 2 + 2, 0); ctx.lineTo(p.w / 2 - 2, 0); ctx.stroke(); } /* a coffee bean */
      else if (p.k === 1) ctx.fillRect(-p.w / 2, -p.h / 4, p.w, p.h / 2); /* a ribbon */
      else { ctx.beginPath(); ctx.arc(0, 0, p.h / 2, 0, 6.3); ctx.fill(); }
      ctx.restore();
    });
    if (parts.length) raf = requestAnimationFrame(step); else { raf = 0; ctx.clearRect(0, 0, innerWidth, innerHeight); }
  }
  /* beans drifting up behind everything (once per page) */
  function ambient() {
    if (calm || document.querySelector('.lv-beans')) return;
    var d = document.createElement('div'); d.className = 'lv-beans'; d.setAttribute('aria-hidden', 'true');
    for (var i = 0; i < 16; i++) { var b = document.createElement('i'); b.style.cssText = 'left:' + Math.round(Math.random() * 100) + '%;--s:' + (14 + Math.random() * 20).toFixed(0) + 'px;--d:' + (14 + Math.random() * 16).toFixed(1) + 's;--w:' + (-Math.random() * 20).toFixed(1) + 's;--r:' + Math.round(Math.random() * 360) + 'deg'; d.append(b); }
    document.body.append(d);
  }
  /* a number that counts up to its value */
  function countUp(el, from, to, ms, fmt) {
    fmt = fmt || String;
    if (calm || from === to) { el.textContent = fmt(to); return; }
    var t0 = performance.now(); ms = ms || 900;
    (function f(t) { var k = Math.min(1, (t - t0) / ms); k = 1 - Math.pow(1 - k, 3); el.textContent = fmt(Math.round(from + (to - from) * k)); if (k < 1) requestAnimationFrame(f); })(t0);
  }
  /* the big "3, 2, 1" before a question */
  function countdown(ms, host) {
    var o = document.createElement('div'); o.className = 'lv-count'; o.setAttribute('aria-hidden', 'true'); host.append(o);
    var end = Date.now() + ms, last = -1;
    var iv = setInterval(function () { var n = Math.ceil((end - Date.now()) / 1000); if (n <= 0) { clearInterval(iv); o.remove(); return; } if (n !== last) { last = n; o.innerHTML = '<b>' + n + '</b>'; } }, 80);
    return function () { clearInterval(iv); o.remove(); };
  }
  /* Czech help (24 Dec 2026): same switch and key (lf-cz) as the rest of the site; Czech lines come from CZ_TR (cz-tr*.js) when the sentence is known */
  function czOn() { try { return localStorage.getItem('lf-cz') === '1'; } catch (e) { return false; } }
  document.documentElement.classList.toggle('cz-on', czOn());
  function cz(t) { var c = window.CZ_TR && window.CZ_TR[t]; if (!c) return null; var e = document.createElement('small'); e.className = 'lv-cz'; e.textContent = c; e.lang = 'cs'; return e; }
  function czSwitch(host) {
    var b = document.createElement('button'); b.type = 'button'; b.className = 'lv-czb';
    var paint = function () { b.setAttribute('aria-pressed', czOn() ? 'true' : 'false'); b.innerHTML = '<img src="../assets/icons/czech.svg" alt="" width="20" height="20"><span>Czech help</span>'; b.title = 'Show or hide the Czech translations'; };
    b.onclick = function () { try { localStorage.setItem('lf-cz', czOn() ? '0' : '1'); } catch (e) {} document.documentElement.classList.toggle('cz-on', czOn()); paint(); };
    paint(); host.append(b); return b;
  }
  function mountCz() { var r = document.querySelector('.lv-bar .r'); if (r && !r.querySelector('.lv-czb')) czSwitch(r); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mountCz); else mountCz();
  return { cz: cz, czSwitch: czSwitch, cup: cup, setLevel: setLevel, mark: mark, confetti: confetti, ambient: ambient, countUp: countUp, countdown: countdown, calm: calm };
})();
