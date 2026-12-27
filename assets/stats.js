/* Private visit counts (9 Dec 2026), only Ondřej sees them, at https://lessonfollowup.goatcounter.com
   GoatCounter: no cookies, no personal data, no IP addresses kept, nothing follows a visitor to other sites.
   Counts: page views (each exercise and each digital lesson counted separately) and "done" events when an exercise is finished.
   To not count your own visits: open any page with #toggle-goatcounter once in each browser you use.
   Loaded by assets/footer.js on every page. Other scripts call window.lfStat('done/<slug>', 'Title'). */
(function () {
  if (window.lfStat) return;
  var CODE = 'lessonfollowup';
  var host = location.hostname;
  if (!/(^|\.)lessonfollowup\.com$/.test(host)) { window.lfStat = function () {}; return; } /* not on the live site: count nothing */

  /* one path per exercise / lesson, so the dashboard lists them separately (the page's canonical link would merge them) */
  var q = new URLSearchParams(location.search);
  var path = location.pathname.replace(/\/index\.html$/, '/');
  if (q.get('e')) path += '?e=' + q.get('e');
  else if (q.get('l')) path += '?l=' + q.get('l');
  else if (q.get('pl')) path += '?playlist';
  /* where a visit came from, when it is one of Ondřej's own links (shows under Referrers / Campaigns).
     ?ref=… or ?utm_source=… in a link is read by GoatCounter itself (QR codes add ?ref=qr). */
  var own = q.get('ref') || q.get('utm_source') || q.get('utm_campaign') ? '' :
    q.get('s') ? 'homework e-mail (follow-up tool)' :
    q.get('t') ? 'teacher share link' :
    q.get('only') ? 'one-exercise link' :
    q.get('pl') ? 'playlist link' : '';
  window.goatcounter = { path: path };
  if (own) window.goatcounter.referrer = own;

  var queue = [];
  var send = function (p, t) { window.goatcounter.count({ path: p, title: t || p, event: true }); };
  window.lfStat = function (p, t) {
    if (window.goatcounter && window.goatcounter.count) send(p, t); else queue.push([p, t]);
  };
  var s = document.createElement('script');
  s.async = true;
  s.src = '/assets/gc-count.js?v=792b7abd'; /* GoatCounter's count.js (ISC licence), kept on this site: ad blockers often block gc.zgo.at */
  s.setAttribute('data-goatcounter', 'https://' + CODE + '.goatcounter.com/count');
  s.onload = function () { queue.splice(0).forEach(function (x) { send(x[0], x[1]); }); };
  document.head.append(s);
})();
