/* English Coffee Break: speeds up repeat visits (19 Dec 2026).
   Scripts, styles and icons whose address carries ?v= are shown from the cache at once, and refreshed in the background, so a changed file shows on the next visit.
   Pages (html), audio, the teacher server and everything else always come straight from the network. Bump CACHE to throw the old copies away. */
var CACHE = 'ecb-static-2';
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  var r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin || !/\.(js|css|svg|png|woff2?)$/.test(u.pathname) || !u.searchParams.has('v')) return;
  e.respondWith(caches.open(CACHE).then(function (c) {
    return c.match(r).then(function (hit) {
      var net = fetch(r).then(function (res) { if (res && res.ok) c.put(r, res.clone()); return res; });
      if (hit) { net.catch(function () {}); return hit; }
      return net;
    });
  }));
});
