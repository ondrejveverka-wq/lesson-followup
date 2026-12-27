/* "Show QR": a big QR code of this page, so a class can scan it from the board or a shared screen (9 Dec 2026).
   Needs assets/qrcode.js (qrcode-generator, MIT, Kazuhiko Arase). Pages with <body data-qr="float"> get a floating button;
   the practice player adds its own button to the top bar and calls lfShowQR(). */
(function () {
  /* the QR link carries ?ref=qr, so the private stats show visits from QR codes separately (assets/stats.js) */
  function url() { var u = new URL(location.href); u.hash = ''; if (!u.searchParams.get('ref')) u.searchParams.set('ref', 'qr'); return u.href; }
  function shown() { var u = new URL(url()); u.searchParams.delete('ref'); return u.href.replace(/^https?:\/\//, ''); }
  function close(o) { o.remove(); if (o._from && o._from.focus) o._from.focus({ preventScroll: true }); document.removeEventListener('keydown', o._k); }
  window.lfShowQR = function () {
    if (typeof qrcode !== 'function') return;
    var q = qrcode(0, 'M'); q.addData(url()); q.make();
    var o = document.createElement('div'); o.className = 'lfqr'; o._from = document.activeElement; o.setAttribute('role', 'dialog'); o.setAttribute('aria-label', 'QR code for this exercise');
    var b = document.createElement('div'); b.className = 'lfqr-box';
    var h = document.createElement('p'); h.className = 'lfqr-h'; h.textContent = 'Scan to open this on your phone';
    var img = document.createElement('div'); img.className = 'lfqr-img'; img.innerHTML = q.createSvgTag({ cellSize: 8, margin: 2, scalable: true });
    var u = document.createElement('p'); u.className = 'lfqr-u'; u.textContent = shown();
    var x = document.createElement('button'); x.type = 'button'; x.className = 'lfqr-x'; x.textContent = 'Close';
    x.onclick = function () { close(o); };
    o.onclick = function (e) { if (e.target === o) close(o); };
    o._k = function (e) { if (e.key === 'Escape') close(o); };
    document.addEventListener('keydown', o._k);
    b.append(h, img, u, x); o.append(b); document.body.append(o); x.focus();
  };
  var css = '.lfqr{position:fixed;inset:0;z-index:200;background:rgba(6,12,26,.82);display:flex;align-items:center;justify-content:center;padding:20px}' +
    '.lfqr-box{background:#fff;color:#0E1A33;border-radius:22px;padding:26px;width:min(520px,92vw);display:flex;flex-direction:column;align-items:center;gap:14px;text-align:center}' +
    '.lfqr-h{margin:0;font:700 22px/1.2 Gelasio,Georgia,serif}.lfqr-img{width:min(420px,78vw)}.lfqr-img svg{width:100%;height:auto;display:block}' +
    '.lfqr-u{margin:0;font:14px/1.4 ui-monospace,monospace;color:#3D4A66;word-break:break-all}' +
    '.lfqr-x{font:700 16px DM Sans,Inter,sans-serif;border:0;border-radius:12px;background:#0E1A33;color:#F5C842;padding:13px 28px;cursor:pointer;min-height:48px}' +
    '.lfqr-btn{position:fixed;right:14px;bottom:14px;z-index:70;font:700 15px DM Sans,Inter,sans-serif;border:0;border-radius:999px;background:#0E1A33;color:#F5C842;padding:12px 18px;cursor:pointer;box-shadow:0 8px 24px rgba(0,0,0,.3);min-height:46px}' +
    '@media print{.lfqr,.lfqr-btn{display:none!important}}';
  var s = document.createElement('style'); s.textContent = css; document.head.append(s);
  function floatBtn() {
    if (document.body.dataset.qr !== 'float') return;
    var b = document.createElement('button'); b.type = 'button'; b.className = 'lfqr-btn'; b.textContent = 'Show QR';
    b.title = 'Show a QR code of this page, so students can scan it'; b.onclick = window.lfShowQR; document.body.append(b);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', floatBtn); else floatBtn();
})();
