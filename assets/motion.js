/* Back-to-top button. The scroll reveal was switched off on purpose (Dec 2026 audit: fading every block in reads as template). */
(function () {
  if (document.body.classList.contains('dig') && !document.body.classList.contains('dig-index')) return;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var SEL = '.card,.lc,.fact,.step,.freecard,.ex,.dl-card,.dl,.libblock .h-sec,section .h-sec,.mock,.about p,.inside li,.pack h2';
  var io = false && 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('m-in'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -6% 0px', threshold: 0.08 }) : null;

  function prep(el) {
    if (!io || el.__m || el.closest('.hero,dialog,#app,.fin,.drow')) return;
    el.__m = 1;
    var sibs = el.parentNode ? Array.prototype.indexOf.call(el.parentNode.children, el) : 0;
    el.style.setProperty('--d', ((sibs % 6) * 0.06) + 's');
    el.classList.add('m-rv');
    io.observe(el);
  }
  function scan(root) {
    if (root.matches && root.matches(SEL)) prep(root);
    if (root.querySelectorAll) root.querySelectorAll(SEL).forEach(prep);
  }
  scan(document);
  // lists drawn later by library.js / app.js
  new MutationObserver(function (ms) {
    ms.forEach(function (m) { m.addedNodes.forEach(function (n) { if (n.nodeType === 1) scan(n); }); });
  }).observe(document.body, { childList: true, subtree: true });

  var b = document.createElement('button');
  b.className = 'm-top'; b.type = 'button'; b.setAttribute('aria-label', 'Back to top'); b.textContent = '↑';
  b.onclick = function () { scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }); };
  document.body.appendChild(b);
  addEventListener('scroll', function () { b.classList.toggle('on', scrollY > 900); }, { passive: true });
})();
