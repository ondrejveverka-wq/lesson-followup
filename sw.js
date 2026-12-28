/* Lesson Follow Up: works offline and never shows an old page (rewritten 24 Dec 2026).
   Pages (html): always asked fresh from the server (revalidated), so a deploy shows at once, not after the 10-minute browser cache.
   Scripts, styles, icons and fonts whose address carries ?v=: network first (the browser's own 10-minute cache still applies); a copy is kept and used only when the network is slow (3 s) or offline.
   A page that was opened before opens again without internet (its last copy, only when the network fails); a page never opened shows a short "you are offline" page.
   Audio, the teacher server and everything else go straight to the network. CACHE is renamed by tools/stamp.js whenever a script or style changes; that throws the old copies away. */
var CACHE = 'lf-29395cfc';
var OFFLINE = '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>You are offline</title><body style="margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;background:#E7EFFD;color:#0E1A33;font:17px/1.5 system-ui,sans-serif;text-align:center"><div style="padding:24px;max-width:420px"><h1 style="font:700 28px Georgia,serif">You are offline</h1><p>Exercises you have already opened on this device still work. For a new one, connect to the internet.</p><p lang="cs" style="opacity:.8">Jsi bez internetu. Cvičení, která jsi tu už otevřel/a, fungují dál. Pro nové se připoj.</p><p><a href="" style="display:inline-block;background:#0E1A33;color:#F5C842;padding:12px 24px;border-radius:12px;text-decoration:none;font-weight:700">Try again</a></p></div>';
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); }));
});
function timed(p, ms) { return new Promise(function (ok, no) { var t = setTimeout(function () { no(new Error('slow')); }, ms); p.then(function (v) { clearTimeout(t); ok(v); }, function (e) { clearTimeout(t); no(e); }); }); }
self.addEventListener('fetch', function (e) {
  var r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin) return;
  if (r.mode === 'navigate') {
    var key = u.origin + u.pathname + (/\/practice\/play\.html$/.test(u.pathname) ? u.search : ''); /* one copy per page, whatever homework code follows the ? */
    e.respondWith(fetch(r, { cache: 'no-cache' }).then(function (res) {
      if (res.ok && res.type === 'basic' && !res.redirected) { var copy = res.clone(); e.waitUntil(caches.open(CACHE).then(function (c) { return c.put(key, copy); }).catch(function () {})); }
      return res;
    }, function () {
      return caches.open(CACHE).then(function (c) { return c.match(key); }).then(function (hit) { return hit || new Response(OFFLINE, { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8' } }); });
    }));
    return;
  }
  if (!/\.(js|css|svg|png|woff2?)$/.test(u.pathname) || !u.searchParams.has('v')) return;
  e.respondWith(caches.open(CACHE).then(function (c) {
    var net = fetch(r).then(function (res) { if (res && res.ok) c.put(r, res.clone()); return res; });
    return timed(net, 3000).catch(function () { net.catch(function () {}); return c.match(r).then(function (hit) { return hit || net; }); });
  }));
});
