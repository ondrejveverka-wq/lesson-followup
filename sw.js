/* Lesson Follow Up: works offline and never shows an old page (rewritten 24 Dec 2026).
   Pages (html): always asked fresh from the server (revalidated), so a deploy shows at once, not after the 10-minute browser cache.
   Scripts, styles, icons and fonts whose address carries ?v=: network first (the browser's own 10-minute cache still applies); a copy is kept and used only when the network is slow (3 s) or offline.
   Audio, the teacher server and everything else go straight to the network. Bump CACHE to throw the old copies away. */
<<<<<<< HEAD
var CACHE = 'ecb-static-90';
=======
var CACHE = 'ecb-static-95';
>>>>>>> origin/main
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); }));
});
function timed(p, ms) { return new Promise(function (ok, no) { var t = setTimeout(function () { no(new Error('slow')); }, ms); p.then(function (v) { clearTimeout(t); ok(v); }, function (e) { clearTimeout(t); no(e); }); }); }
self.addEventListener('fetch', function (e) {
  var r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin) return;
  if (r.mode === 'navigate') { e.respondWith(fetch(r, { cache: 'no-cache' })); return; }
  if (!/\.(js|css|svg|png|woff2?)$/.test(u.pathname) || !u.searchParams.has('v')) return;
  e.respondWith(caches.open(CACHE).then(function (c) {
    var net = fetch(r).then(function (res) { if (res && res.ok) c.put(r, res.clone()); return res; });
    return timed(net, 3000).catch(function () { net.catch(function () {}); return c.match(r).then(function (hit) { return hit || net; }); });
  }));
});
