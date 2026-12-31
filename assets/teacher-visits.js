/* Visitors tab on the teacher page, only for the site owner (31 Dec 2026). The numbers come from
   GoatCounter through the teacher server (/admin/visits), so the key never reaches this page. */
(function () {
  var box = document.getElementById('visits'), T = window.lfTeacher;
  if (!box) return;
  var data = null, view = 'week', busy = false, at = 0;

  var css = '#visits{--v-card:#fff;--v-line:#E6E0D2;--v-ink:#0E1A33;--v-muted:#55607A;--v-blue:#1F5FD6;--v-yellow:#F5C842;--v-soft:#E7EFFD;--v-soft2:#FFF1C2;color:var(--v-ink);margin-top:18px;font-family:"DM Sans",Inter,sans-serif}' +
    'html.ecb-night #visits{--v-card:#16244A;--v-line:#2A3A66;--v-ink:#F4F0E4;--v-muted:#B6BfD6;--v-blue:#7AA7FF;--v-soft:#24397A;--v-soft2:#5A4A1C}' +
    '#visits *{box-sizing:border-box}#visits .vtabs{display:inline-flex;gap:4px;background:var(--v-card);border:1px solid var(--v-line);border-radius:999px;padding:4px}' +
    '#visits .vtabs button{border:0;background:none;color:var(--v-ink);font:700 14px "DM Sans",Inter,sans-serif;border-radius:999px;padding:0 16px;min-height:38px;cursor:pointer}#visits .vtabs button.on{background:var(--v-ink);color:var(--v-card)}' +
    '#visits .vbig{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:12px}#visits .vk{border-radius:20px;padding:16px}' +
    '#visits .vk.a{background:linear-gradient(135deg,#1F5FD6,#3F7FEA);color:#fff}#visits .vk.b{background:linear-gradient(135deg,#F5C842,#FFE08A);color:#0E1A33}' +
    'html body #visits .vk.a *{color:#fff!important;-webkit-text-fill-color:#fff!important}html body #visits .vk.b *{color:#0E1A33!important;-webkit-text-fill-color:#0E1A33!important}' +
    '#visits .vk span{display:block;font-weight:700;font-size:14px}#visits .vk strong{display:block;font-size:44px;line-height:1.1;letter-spacing:-.02em}#visits .vk small{display:block;font-size:12px;margin-top:2px}' +
    '#visits .vcard{background:var(--v-card);border:1px solid var(--v-line);border-radius:20px;padding:16px;margin-top:12px;min-width:0}#visits h3{font:700 18px/1.25 Gelasio,Georgia,serif;margin:0 0 12px}' +
    '#visits .vchart{display:flex;align-items:stretch;gap:3px;height:150px}#visits .vday{flex:1 1 0;min-width:0;display:flex;flex-direction:column;align-items:center}' +
    '#visits .vbars{flex:1;width:100%;display:flex;align-items:flex-end;justify-content:center;gap:1px}#visits .vbars i{flex:1;max-width:16px;border-radius:4px 4px 1px 1px}' +
    '#visits .v1{background:var(--v-blue)}#visits .v2{background:var(--v-yellow)}#visits .vday em{font-style:normal;font-size:12px;color:var(--v-muted);white-space:nowrap;height:18px}' +
    '#visits .vleg{display:flex;gap:16px;flex-wrap:wrap;font-size:13px;color:var(--v-muted);margin-top:8px}#visits .vleg i{display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:6px}' +
    '#visits .vcols{display:grid;grid-template-columns:1fr 1fr;gap:0 12px}#visits .vr{position:relative;display:flex;justify-content:space-between;gap:10px;padding:8px 10px;font-size:14px;margin-bottom:4px}' +
    '#visits .vr s{position:absolute;left:0;top:0;bottom:0;background:var(--v-soft);border-radius:10px;text-decoration:none}#visits .ex .vr s{background:var(--v-soft2)}#visits .vr span,#visits .vr b{position:relative}#visits .vr span{min-width:0}' +
    '#visits .vfine{font-size:13px;color:var(--v-muted);margin:12px 0 0}' +
    '@media(max-width:640px){#visits .vcols{grid-template-columns:1fr}#visits .vk strong{font-size:38px}#visits .vchart.long{gap:1px}}';

  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var sum = function (a) { return a.reduce(function (x, y) { return x + y; }, 0); };

  var NAMES = { '/': 'Home page', '/practice': 'Practice home', '/practice/': 'Practice home', '/practice/playlist.html': 'A playlist', '/practice/topics.html': 'Topics', '/practice/level.html': 'Level test', '/practice/how-it-works.html': 'How it works', '/practice/teachers.html': 'For teachers', '/practice/about.html': 'Contact', '/teacher.html': 'Teacher page', '/homework.html': 'A student’s homework page', '/lessons.html': 'Lessons', '/blog/': 'Blog', '/blog': 'Blog', '/start/': 'Introduction slides' };
  function pageName(p) {
    if (NAMES[p.path]) return NAMES[p.path];
    var t = (p.title || '').replace(/^Finished: /, '').split(/ [·|] /)[0].trim();
    if (!t || /^Page not found/i.test(t)) return p.path;
    if (p.path.indexOf('/digital/') === 0) t = t.split(': ')[0] + ' lesson';
    return t;
  }
  function refName(n) {
    try { n = decodeURIComponent(n); } catch (e) {}
    if (!n || n === '(unknown)') return 'Typed address or not known';
    return ({ 'playlist link': 'Playlist link', 'teacher share link': 'Teacher share link', 'one-exercise link': 'One-exercise link', 'homework e-mail (follow-up tool)': 'Homework e-mail', qr: 'QR code', QR: 'QR code' })[n] || n;
  }
  function sizeName(n) { return /^phone/i.test(n) ? 'Phone' : /^tablet/i.test(n) ? 'Tablet' : /^computer/i.test(n) ? 'Computer' : 'Not known'; }

  function list(title, rows, cls, unit) {
    var max = Math.max.apply(null, rows.map(function (r) { return r[1]; }).concat(1));
    return '<div class="vcard ' + (cls || '') + '"><h3>' + title + '</h3>' + (rows.length ? rows.map(function (r) {
      return '<div class="vr"><s style="width:' + Math.round(r[1] / max * 100) + '%"></s><span>' + esc(r[0]) + '</span><b>' + r[1] + (unit || '') + '</b></div>';
    }).join('') : '<p class="vfine">Nothing yet.</p>') + '</div>';
  }
  function merged(rows, name) {
    var m = {};
    rows.forEach(function (r) { var k = name(r.name); m[k] = (m[k] || 0) + r.n; });
    return Object.keys(m).map(function (k) { return [k, m[k]]; }).sort(function (a, b) { return b[1] - a[1]; });
  }
  var date = function (d, o) { return new Date(d + 'T12:00:00Z').toLocaleDateString('en-GB', Object.assign({ timeZone: 'UTC' }, o)); };

  function draw() {
    var o = data[view], n = o.days.length, v = sum(o.visits), f = sum(o.finished);
    var max = Math.max.apply(null, o.visits.concat(o.finished, 1));
    var note = function (k) { return o.before ? o.before[k] + ' the ' + n + ' days before' : o.days[0] < data.since ? 'since ' + date(data.since, { day: 'numeric', month: 'long' }) + ', when counting started' : 'in the last ' + n + ' days'; };
    /* GoatCounter's API leaves screen sizes unnamed and gives them in a fixed order */
    var ORDER = ['Phones', 'Tablets', 'Computer', 'Computer'];
    var sizes = merged(o.sizes.map(function (x, i) { return { name: x.name || ORDER[i] || '', n: x.n }; }), sizeName), all = sum(sizes.map(function (s) { return s[1]; })) || 1;
    box.innerHTML = '<div class="vtabs" role="group" aria-label="Period"><button type="button" data-view="week"' + (view === 'week' ? ' class="on" aria-pressed="true"' : '') + '>Last 7 days</button><button type="button" data-view="month"' + (view === 'month' ? ' class="on" aria-pressed="true"' : '') + '>Last 30 days</button></div>' +
      '<div class="vbig"><div class="vk a"><span>Page visits</span><strong>' + v + '</strong><small>' + note('visits') + '</small></div><div class="vk b"><span>Exercises finished</span><strong>' + f + '</strong><small>' + note('finished') + '</small></div></div>' +
      '<div class="vcard"><h3>Day by day</h3><div class="vchart' + (n > 7 ? ' long' : '') + '">' + o.days.map(function (d, i) {
        var label = n <= 7 ? date(d, { weekday: 'short' }) : (n - 1 - i) % 7 === 0 ? date(d, { day: 'numeric' }) : '';
        return '<div class="vday" title="' + date(d, { day: 'numeric', month: 'short' }) + ': ' + o.visits[i] + ' visits, ' + o.finished[i] + ' finished"><div class="vbars"><i class="v1" style="height:' + (o.visits[i] / max * 100) + '%"></i><i class="v2" style="height:' + (o.finished[i] / max * 100) + '%"></i></div><em>' + label + '</em></div>';
      }).join('') + '</div><div class="vleg"><span><i class="v1"></i>visits</span><span><i class="v2"></i>finished exercises</span></div></div>' +
      '<div class="vcols">' + list('Most visited', o.pages.slice(0, 6).map(function (p) { return [pageName(p), p.n]; })) +
      list('Most finished exercises', o.exercises.slice(0, 6).map(function (p) { return [pageName(p), p.n]; }), 'ex') +
      list('How people came', merged(o.refs, refName).slice(0, 6)) +
      list('What they use', sizes.map(function (s) { return [s[0], Math.round(s[1] / all * 100)]; }).filter(function (s) { return s[1]; }), '', '%') + '</div>' +
      '<p class="vfine">Updated ' + new Date(data.at).toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) + '. A visit is one person opening one page. This device is not counted.</p>';
  }

  box.addEventListener('click', function (ev) {
    var b = ev.target.closest('button'); if (!b) return;
    if (b.dataset.view) { view = b.dataset.view; draw(); } else if (b.dataset.again) load();
  });

  function load() {
    if (busy) return;
    busy = true;
    if (!data) box.innerHTML = '<p class="vfine">Loading the numbers…</p>';
    T.api('/admin/visits').then(function (j) {
      busy = false;
      if (j.setup) { box.innerHTML = '<p class="vfine">The numbers show here once the read-only key is saved on the server as GOATCOUNTER_TOKEN.</p>'; return; }
      data = j; at = Date.now(); draw();
    }).catch(function (e) {
      busy = false;
      if (!data) box.innerHTML = '<p class="vfine">' + esc(e.message === 'Not found' ? 'The server is not updated yet.' : e.message) + '</p><div class="row"><button class="tbtn gh" type="button" data-again="1">Try again</button></div>';
    });
  }

  window.lfVisits = {
    open: function () {
      if (!document.getElementById('visits-css')) { var s = document.createElement('style'); s.id = 'visits-css'; s.textContent = css; document.head.append(s); }
      if (!data || Date.now() - at > 5 * 60 * 1000) load();
    }
  };
})();
