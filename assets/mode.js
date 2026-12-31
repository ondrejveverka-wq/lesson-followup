/* Light / dark for the teacher pages (9 Dec 2026), the same way as Practice: light or dark as theme.js says (device setting or the saved choice), and dark mode = the navy look,
   drawn with real colours (html.ecb-night) instead of the old colour-inverting filter (html.lf-dark). Same saved choice: lf-theme. */
(function () {
  var H = document.documentElement;
  var night = function () { return !!(window.lfDark && window.lfDark()); };
  H.classList.remove('lf-dark'); H.classList.toggle('ecb-night', night());
  try { new MutationObserver(function () { if (H.classList.contains('lf-dark')) H.classList.remove('lf-dark'); }).observe(H, { attributes: true, attributeFilter: ['class'] }); } catch (e) {}
  function button() {
    if (document.querySelector('.ecb-mode')) return;
    var st = document.createElement('style');
    st.textContent = '.lf-theme{display:none!important}.ecb-mode{position:fixed;top:10px;right:14px;z-index:60;width:42px;height:42px;border-radius:50%;border:1px solid rgba(255,255,255,.25);background:#16264A;color:#F5C842;font-size:19px;line-height:1;cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0;box-shadow:0 4px 14px rgba(0,0,0,.25)}.ecb-mode:hover{transform:scale(1.08)}.ecb-mode:focus-visible{outline:3px solid #F5C842;outline-offset:2px}@media (max-width:700px){.ecb-mode{top:auto;bottom:16px;left:16px;right:auto;width:40px;height:40px}}@media print{.ecb-mode{display:none!important}}';
    st.textContent += '.ecb-mode{background-repeat:no-repeat;background-position:center;background-size:22px}.ecb-mode.to-light{background-image:url("/assets/icons/sun.svg")}.ecb-mode.to-dark{background-image:url("/assets/icons/moon.svg")}';
    document.head.append(st);
    var b = document.createElement('button'); b.type = 'button'; b.className = 'ecb-mode';
    var paint = function () { var n = H.classList.contains('ecb-night'); b.textContent = ''; b.classList.toggle('to-light', n); b.classList.toggle('to-dark', !n); b.title = n ? 'Light mode' : 'Dark mode'; b.setAttribute('aria-label', n ? 'Switch to light mode' : 'Switch to dark mode'); b.setAttribute('aria-pressed', n); };
    b.onclick = function () { var n = !H.classList.contains('ecb-night'); H.classList.toggle('ecb-night', n); try { localStorage.setItem('lf-theme', n ? 'dark' : 'light'); } catch (e) {} paint(); };
    paint(); document.body.append(b); document.addEventListener('lf-theme', paint);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', button); else button();
})();

/* 25 Dec 2026: the phone's status bar follows dark mode (theme-color), so no light strip above the navy page. */
(function () {
  var H = document.documentElement, M = document.querySelector('meta[name="theme-color"]');
  if (!M) { M = document.createElement('meta'); M.name = 'theme-color'; document.head.appendChild(M); }
  if (!M.getAttribute('data-day')) M.setAttribute('data-day', M.content || '');
  var sync = function () { M.content = H.classList.contains('ecb-night') ? '#0E1A33' : M.getAttribute('data-day'); };
  sync(); try { new MutationObserver(sync).observe(H, { attributes: true, attributeFilter: ['class'] }); } catch (e) {}
})();
