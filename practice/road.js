/* The learning road of a topic page (28 Dec 2026). Which exercises are on it: tools/seo/roads.js. The box #road is written by tools/seo/build.js.
   It starts only when somebody presses "Start learning". Points: 4 exercises, the explanation (read = scrolled to its end), 3 exercises, 2 exercises two days later, 2 exercises three days after those.
   Where someone is on the road is kept as dated marks among the finished exercises (lf-done: "road-past-simple-start|2026-12-28", also -read, -p2, -p3, -done), so it follows an account to other devices by itself.
   His rule: the explanation counts only after the exercises before it. Reading it earlier is fine, but does not tick the point.
   p2 = the first day is finished, p3 = the first later visit is finished, done = the topic is completed.
   His rule: one road at a time needs no account. A second one at the same time does (free). A road counts as running only until its first day (p2) is finished. */
(function () {
  'use strict';
  var box = document.getElementById('road'); if (!box) return;
  var R = JSON.parse(box.dataset.road), start = box.querySelector('.rdstart'), live = box.querySelector('.rdlive'), path = document.getElementById('path'), end = document.querySelector('.pthnext');
  var GAP = [2, 3], NS = 'http://www.w3.org/2000/svg', moved = false;
  function get(k, d) { try { var v = JSON.parse(localStorage.getItem(k) || 'null'); return v == null ? d : v; } catch (e) { return d; } }
  function key(t) { var d = new Date(t); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function plus(day, n) { var d = new Date(day + 'T12:00:00'); d.setDate(d.getDate() + n); return key(d); }
  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  function cz(x) { var s = el('span', 'lfcz', x); s.lang = 'cs'; return s; }
  function both(t, c, en, cs) { var e = el(t, c, en); e.append(cz(cs)); return e; }
  function off() { return get('lf-road-off', {}) || {}; }
  function setOff(v) { var o = off(); if (v) o[R.s] = 1; else delete o[R.s]; try { localStorage.setItem('lf-road-off', JSON.stringify(o)); } catch (e) { /* no storage */ } }

  /* ---------- where am I ---------- */
  function days() { var o = {}; (get('lf-done', []) || []).forEach(function (x) { var p = String(x).split('|'); (o[p[0]] = o[p[0]] || []).push(p[1] || ''); }); Object.keys(o).forEach(function (k) { o[k].sort(); }); return o; }
  function mark(what, day) {
    var d = get('lf-done', []) || [], m = 'road-' + R.s + '-' + what;
    if (d.some(function (x) { return String(x).split('|')[0] === m; })) return;
    d.push(m + '|' + (day || key(Date.now())));
    try { localStorage.setItem('lf-done', JSON.stringify(d)); } catch (e) { /* no storage */ }
    if (window.lfSync) window.lfSync.changed();
  }
  function state() {
    var D = days(), today = key(Date.now()), M = function (w) { return (D['road-' + R.s + '-' + w] || [])[0] || ''; };
    var first = function (k, from) { return (D[k] || []).filter(function (x) { return x >= from; })[0] || ''; };
    var all = function (g, from) { return g.every(function (x) { return first(x.k, from); }); };
    var last = function (list) { return list.slice().sort().pop(); };
    var firsts = function (g, from) { return g.map(function (x) { return first(x.k, from); }); };
    var s = { start: M('start'), read: M('read'), p2: M('p2'), p3: M('p3'), done: M('done'), today: today };
    s.g = [0, 1].map(function (i) { return R.g[i].map(function (x) { return !!s.p2 || !!first(x.k, ''); }); });
    if (s.start && !s.p2 && s.read && all(R.g[0], '') && all(R.g[1], '')) { s.p2 = last([s.start, s.read].concat(firsts(R.g[0], ''), firsts(R.g[1], ''))); mark('p2', s.p2); }
    s.o2 = s.p2 ? plus(s.p2, GAP[0]) : '';
    if (s.p2 && !s.p3 && all(R.g[2], s.o2)) { s.p3 = last(firsts(R.g[2], s.o2)); mark('p3', s.p3); }
    s.o3 = s.p3 ? plus(s.p3, GAP[1]) : '';
    if (s.p3 && !s.done && all(R.g[3], s.o3)) { s.done = last(firsts(R.g[3], s.o3)); mark('done', s.done); }
    s.g[2] = R.g[2].map(function (x) { return !!s.p3 || !!(s.o2 && first(x.k, s.o2)); });
    s.g[3] = R.g[3].map(function (x) { return !!s.done || !!(s.o3 && first(x.k, s.o3)); });
    var full = function (i) { return s.g[i].every(Boolean); };
    if (!full(0)) s.read = '';
    /* the step: 0-3 = an exercise of that part, 'read', 'wait' (until the day s.on), 'done' */
    s.at = s.done ? 'done' : !full(0) ? 0 : !s.read ? 'read' : !s.p2 ? 1 : !s.p3 ? (today < s.o2 ? 'wait' : 2) : today < s.o3 ? 'wait' : 3;
    s.on = s.p3 ? s.o3 : s.o2;
    return s;
  }
  /* ---------- the two e-mails (teacher-worker/src/roads.js) ---------- */
  var API = 'https://lessonfollowup-teachers.onrejveverka.workers.dev';
  function mailTok(v) { var o = get('lf-road-mail', {}) || {}; if (v === undefined) return o[R.s] || ''; if (v) o[R.s] = v; else delete o[R.s]; try { localStorage.setItem('lf-road-mail', JSON.stringify(o)); } catch (e) { /* no storage */ } return v; }
  function post(where, body, auth) {
    var h = { 'Content-Type': 'application/json' }; if (auth && auth.token) h.Authorization = 'Bearer ' + auth.token;
    return fetch(API + where, { method: 'POST', headers: h, body: JSON.stringify(body) }).then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { if (!r.ok) throw new Error(j.error || 'It did not work. Try again.'); return j; }); });
  }
  /* the server follows the road: the second e-mail waits for the day the last part opens, and a finished topic gets none */
  function tell(s) {
    var t = mailTok(); if (!t || t.length !== 32) return;
    if (s.done) post('/road/stop', { t: t, done: 1 }).then(function () { mailTok(''); }).catch(function () {});
    else if (s.p3 && s.at === 'wait') post('/road/move', { t: t, on: s.o3 }).catch(function () {});
  }
  /* the link in an e-mail (?road=3 or 4, m = its code) also works on another device, where this browser knows nothing: the earlier parts count as done */
  function fromMail() {
    var q = new URLSearchParams(location.search), n = +q.get('road'), m = q.get('m') || '', today = key(Date.now());
    if (n !== 3 && n !== 4) return;
    if (/^[a-f0-9]{32}$/.test(m)) mailTok(m);
    setOff(false);
    if (!state().p2) { var ago = plus(today, n === 3 ? -GAP[0] : -GAP[0] - GAP[1]); mark('start', ago); mark('read', ago); mark('p2', ago); if (n === 4) mark('p3', plus(today, -GAP[1])); }
    try { history.replaceState(null, '', location.pathname + '#road'); } catch (e) { /* the address stays */ }
    setTimeout(function () { box.scrollIntoView(); }, 0);
  }
  /* The reminder offer (his words, 31 Dec 2026): offer the e-mail, and a free account to whoever has none. A first "no" is answered once with what they would miss,
     with the same offer; after a second "no" this road never asks again. A signed-in teacher is not asked. */
  function said(v) { var o = get('lf-road-no', {}) || {}; if (v === undefined) return +o[R.s] || 0; o[R.s] = v; try { localStorage.setItem('lf-road-no', JSON.stringify(o)); } catch (e) { /* no storage */ } return v; }
  function mailForm(s) {
    var w = el('div', 'rdmail'), f = el('form'), L = window.lfSync && window.lfSync.learner && window.lfSync.learner(), i = null, msg = el('p', 'rdtip'), b;
    msg.setAttribute('role', 'status');
    var ok = function () { w.replaceChildren(both('p', 'rdok', 'You will get an e-mail on ' + sayDay(s.on)[0] + '.', 'E-mail ti přijde ' + sayDay(s.on)[1])); if (!L) account(w, both('p', 'rdm', 'Do you want to find this road on your other devices too? Make a free account with Google.', 'Chceš cestu najít i na dalších zařízeních? Udělej si zdarma účet přes Google.')); };
    if (mailTok()) { ok(); return w; }
    f.noValidate = true;
    f.append(said() ? both('p', 'rdm', 'You would miss the most important part of learning: spaced repetition. Practising again a few days later is what makes it stay.', 'Přijdeš tím o to nejdůležitější: opakování s odstupem. Teprve když si to za pár dní zopakuješ, zůstane ti to v hlavě.') : both('p', 'rdm', 'Do you want an e-mail reminder when they open?', 'Chceš připomenout e-mailem, až se otevřou?'));
    if (!L) { i = el('input'); i.type = 'email'; i.autocomplete = 'email'; i.maxLength = 120; i.placeholder = 'Your e-mail'; i.setAttribute('aria-label', 'Your e-mail'); f.append(i); }
    b = both('button', 'rdgo', 'Remind me', 'Připomeňte mi to'); b.type = 'submit';
    f.append(b, both('p', 'rdfine', 'Two e-mails, then nothing more. You can stop them with one click.', 'Dva e-maily a pak už nic. Zrušit je můžeš jedním kliknutím.'), msg);
    f.onsubmit = function (e) {
      e.preventDefault(); var v = i ? i.value.trim() : '';
      if (i && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) { msg.textContent = 'Please type a full e-mail address.'; i.focus(); return; }
      b.disabled = true; msg.textContent = '';
      post('/road/mails', { topic: R.s, on: s.on, email: v || undefined }, L).then(function (j) { mailTok(j.t || 'yes'); ok(); }).catch(function (x) { b.disabled = false; msg.textContent = /fetch|network|load failed/i.test(x.message) ? 'No connection. Check your internet and try again.' : x.message; });
    };
    w.append(f);
    if (!L) account(w, both('p', 'rdm rdor', 'Or make a free account with Google. You pay nothing, and your road is kept on every device.', 'Nebo si udělej účet přes Google. Je zdarma a cestu najdeš na každém zařízení.'));
    var no = both('button', 'rdno', 'No, thanks', 'Ne, díky'); no.type = 'button';
    no.onclick = function () { said(said() + 1); paint(); var n = live.querySelector('.rdmail input, .rdmail .rdgo, .rdcard .rdalt'); if (n) n.focus({ preventScroll: true }); };
    w.append(no);
    return w;
  }
  /* another road that somebody without an account has started and not finished */
  function running() {
    var D = days(), no = off(), out = '';
    Object.keys(D).forEach(function (k) { var m = k.match(/^road-(.+)-start$/); if (m && m[1] !== R.s && !no[m[1]] && !D['road-' + m[1] + '-p2'] && !D['road-' + m[1] + '-done']) out = m[1]; });
    return out;
  }
  function openPart(s) { return typeof s.at === 'number' ? s.at : -1; }
  function link(i, x, s) { return 'e/' + x.k + '.html?road=' + (i + 1) + (i === 0 ? '&path=1' : '') + (i > 1 ? '&since=' + (i === 2 ? s.o2 : s.o3) : ''); }

  /* ---------- the drawing: three bends, 360 x 306 ---------- */
  var ARC = Math.PI * 39, PT = [[[36, 36, 6], [124, 36, 94], [212, 36, 182], [300, 36, 270]], [180, 114, 390 + ARC], [[72, 192, 522 + 2 * ARC], [180, 192, 630 + 2 * ARC], [288, 192, 738 + 2 * ARC]], [280, 270, 770 + 3 * ARC], [170, 270, 880 + 3 * ARC], [60, 270, 990 + 3 * ARC]];
  var LINE = 'M30 36H300A39 39 0 0 1 300 114H60A39 39 0 0 0 60 192H300A39 39 0 0 1 300 270H60';
  var ICON = { ok: 'M5 13l4.5 4.5L19 7.5', ear: 'M4 15v-2a8 8 0 0 1 16 0v2M4 15h4v5H5.500a1.500 1.500 0 0 1-1.500-1.500zM20 15h-4v5h2.500a1.500 1.500 0 0 0 1.500-1.500z', book: 'M12 6.500C10 5 7 4.500 3.500 4.500v13c3.500 0 6.500.5 8.500 2 2-1.500 5-2 8.500-2v-13C17 4.500 14 5 12 6.500zM12 6.500v13', cal: 'M5 6h14v13H5zM5 10h14M9 4v4M15 4v4', flag: 'M7 21V4M7 5h11l-2.500 4L18 13H7' };
  function svg(d) { var s = document.createElementNS(NS, 'svg'), p = document.createElementNS(NS, 'path'); s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('aria-hidden', 'true'); p.setAttribute('d', d); s.append(p); return s; }
  var tip = null;
  function point(p, o) {
    var e = el(o.href ? 'a' : 'button', 'rdpt ' + o.c + (o.wide ? ' wide' : ''));
    if (o.href) e.href = o.href; else e.type = 'button';
    e.style.left = (p[0] / 360 * 100) + '%'; e.style.top = (p[1] / 306 * 100) + '%';
    if (o.c === 'done' && !o.wide) e.append(svg(ICON.ok)); else if (o.icon) e.append(svg(ICON[o.icon])); else e.append(el('b', '', o.n));
    if (o.text) e.append(el('b', '', o.text));
    if (o.wide && o.c === 'done') e.append(svg(ICON.ok));
    if (o.under) e.append(both('small', '', o.under[0], o.under[1]));
    e.setAttribute('aria-label', o.say + (o.c === 'done' ? ', finished' : o.c === 'now' ? ', you are here' : o.href ? '' : ', not open yet'));
    if (o.c === 'now') e.setAttribute('aria-current', 'step');
    if (!o.href) e.onclick = o.go || function () { tip.textContent = ''; tip.append(o.c === 'done' ? 'You have finished this one.' : o.why[0], cz(o.c === 'done' ? 'Tohle už máš hotové.' : o.why[1])); };
    return e;
  }
  var EN = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], MO = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'], CS = ['v neděli', 'v pondělí', 'v úterý', 've středu', 've čtvrtek', 'v pátek', 'v sobotu'];
  function sayDay(k) { var d = new Date(k + 'T12:00:00'); return [EN[d.getDay()] + ' ' + d.getDate() + ' ' + MO[d.getMonth()], CS[d.getDay()] + ' ' + d.getDate() + '. ' + (d.getMonth() + 1) + '.']; }
  function draw(s) {
    var map = el('div', 'rdmap cz-skip'), part = openPart(s), far = 0;
    var t = document.createElementNS(NS, 'svg'); t.setAttribute('viewBox', '0 0 360 306'); t.setAttribute('aria-hidden', 'true');
    ['rdbase', 'rddash', 'rdgone'].forEach(function (c) { var p = document.createElementNS(NS, 'path'); p.setAttribute('d', LINE); p.setAttribute('class', c); t.append(p); });
    map.append(t);
    var reach = function (p, c) { if (c !== 'lock' && p[2] > far) far = p[2]; };
    var row = function (i, pts, from, why) {
      var now = s.g[i].indexOf(false);
      R.g[i].forEach(function (x, j) {
        var c = s.g[i][j] ? 'done' : part === i && j === now ? 'now' : 'lock', open = s.g[i][j] || part === i;
        reach(pts[j], c);
        map.append(point(pts[j], { c: c, n: from + j, icon: x.y === 'Listening' ? 'ear' : '', href: open ? link(i, x, s) : '', say: 'Exercise ' + (from + j) + ': ' + x.t, why: why }));
      });
    };
    row(0, PT[0], 1, ['', '']);
    var rc = s.read ? 'done' : s.at === 'read' ? 'now' : 'lock'; reach(PT[1], rc);
    map.append(point(PT[1], { c: rc, wide: 1, icon: 'book', text: 'Explanation', say: 'The explanation', go: toArticle }));
    row(1, PT[2], 5, ['These three open when you have read the explanation.', 'Tahle tři se otevřou, až si přečteš vysvětlení.']);
    [2, 3].forEach(function (i) {
      var full = s.g[i].every(Boolean), c = full ? 'done' : part === i ? 'now' : 'lock', next = R.g[i][s.g[i].indexOf(false)]; reach(PT[i + 1], c);
      var day = i === 2 ? s.o2 : s.o3, w = day ? sayDay(day) : null;
      map.append(point(PT[i + 1], { c: c, icon: 'cal', under: i === 2 ? ['2 days later', 'za 2 dny'] : ['3 days later', 'za další 3 dny'], href: c === 'now' ? link(i, next, s) : '', say: 'Two exercises, ' + (i === 2 ? '2 days later' : '3 days after that'),
        why: w ? ['Two short exercises open on ' + w[0] + '.', 'Dvě krátká cvičení se otevřou ' + w[1]] : ['Two short exercises on a later day, so that you remember it.', 'Dvě krátká cvičení jindy, aby ti to zůstalo v hlavě.'] }));
    });
    var dc = s.done ? 'done' : 'lock'; reach(PT[5], dc);
    map.append(point(PT[5], { c: dc, icon: 'flag', under: ['Completed', 'Hotovo'], say: 'Topic completed', why: ['The end of the road: the topic is completed.', 'Konec cesty: téma je hotové.'] }));
    t.lastChild.style.strokeDasharray = far + ' 2000';
    return map;
  }
  function toArticle() { var a = document.getElementById('explain'); if (a) a.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); }
  function button(text, href, go) { var b = el(href ? 'a' : 'button', 'rdgo', text); if (href) b.href = href; else { b.type = 'button'; b.onclick = go; } return b; }

  /* ---------- what to do now ---------- */
  var NUM11 = R.g.reduce(function (n, g) { return n + g.length; }, 0);
  function exercise(c, s) {
    var i = s.at, g = R.g[i], j = s.g[i].indexOf(false), x = g[j], left = s.g[i].filter(function (d) { return !d; }).length;
    c.append(both('p', 'rdk', (i > 1 ? 'Repeat: exercise ' : 'Exercise ') + (j + 1) + ' of ' + g.length, (i > 1 ? 'Opakování: cvičení ' : 'Cvičení ') + (j + 1) + ' z ' + g.length), el('h3', '', x.t), el('p', 'rdm', x.y + ' · ' + x.l + ' · ' + x.m + ' min'), button(left < g.length ? 'Next exercise' : 'Start', link(i, x, s)));
  }
  function card(s) {
    var c = el('div', 'rdcard'), w;
    if (typeof s.at === 'number') exercise(c, s);
    else if (s.at === 'read') c.append(both('p', 'rdk', 'Four exercises done', 'Čtyři cvičení máš hotová'), both('h3', '', 'Now read the explanation', 'Teď si přečti vysvětlení'), both('p', 'rdm', 'Scroll to its end. Then three more exercises open, one of them a listening.', 'Projdi ho až na konec. Pak se otevřou další tři cvičení, jedno z nich je poslech.'), button('Read the explanation', '', toArticle));
    else if (s.at === 'wait') {
      w = sayDay(s.on);
      c.append(s.p3 ? both('p', 'rdk', 'First repeat done', 'První opakování máš hotové') : both('p', 'rdk', 'Done for today', 'Pro dnešek hotovo'), both('h3', '', 'Come back on ' + w[0], 'Vrať se ' + w[1]), both('p', 'rdm', 'Two short exercises wait for you here. Repeating on a later day helps you remember.', 'Budou tu na tebe čekat dvě krátká cvičení. Když si to zopakuješ jindy, líp si to zapamatuješ.'));
      var teacher = window.lfWho && window.lfWho.teacher(), offer = R.mail && !s.p3 && !teacher && (mailTok() || said() < 2);
      if (offer) c.append(mailForm(s));
      else if (!said()) { var a = el('div', 'rdacct'); c.append(a); account(a, both('p', 'rdm', 'Do you want to find this road on your other devices too? Log in with Google. It is free.', 'Chceš cestu najít i na dalších zařízeních? Přihlas se přes Google. Je to zdarma.')); }
      var l = el('a', 'rdalt', 'Choose another topic'); l.href = 'topics.html'; c.append(l);
    } else { w = sayDay(s.done); c.append(both('p', 'rdk', 'Finished on ' + w[0], 'Dokončeno ' + w[1]), both('h3', '', 'Topic completed', 'Téma máš hotové'), both('p', 'rdm', 'You have finished ' + R.t + ': ' + NUM11 + ' exercises and the explanation, on three different days.', 'Máš za sebou ' + NUM11 + ' cvičení i vysvětlení, ve třech různých dnech.'), button('Choose a new topic', 'topics.html')); }
    tip = el('p', 'rdtip'); tip.setAttribute('role', 'status'); c.append(tip);
    return c;
  }
  /* the Google button, only for somebody who has no account (never a signed-in teacher) */
  function account(host, words) {
    var go = function () { if (!window.lfSync || (window.lfWho && !window.lfWho.suggestAccount()) || window.lfSync.signedIn()) return; var w = el('div', 'rdacct'), m = el('div', ''), no = host.querySelector('.rdno'); w.append(m); host.insertBefore(words, no); host.insertBefore(w, no); window.lfSync.mount(m); };
    if (window.lfSync) go(); else document.addEventListener('lfsync-ready', go, { once: true });
  }

  /* ---------- the end of the explanation ---------- */
  function ending(s, on) {
    if (!end) return;
    var mine = end.querySelector('.rdend'); if (mine) mine.remove();
    [].forEach.call(end.children, function (e) { e.hidden = on && s.at !== 0; });
    if (!on || s.at === 0) { if (on) { var a = end.querySelector('[data-next]'), j = s.g[0].indexOf(false); if (a) { a.href = link(0, R.g[0][j], s); a.textContent = 'Do exercise ' + (j + 1) + ' of ' + R.g[0].length; }
      mine = el('div', 'rdend'); mine.append(both('p', 'rdm', 'On your road the explanation counts after the first ' + R.g[0].length + ' exercises. Finish them, then read it again.', 'Na tvojí cestě se vysvětlení počítá až po prvních ' + R.g[0].length + ' cvičeních. Dodělej je a pak si ho přečti znovu.')); end.append(mine); } return; }
    mine = el('div', 'rdend');
    if (s.at === 1) { var k = s.g[1].indexOf(false); mine.append(both('h2', '', 'You have read it. Three more exercises are open.', 'Máš přečteno. Otevřela se ti další tři cvičení.'), button(k ? 'Next exercise' : 'Start with the first one', link(1, R.g[1][k], s))); }
    else mine.append(both('h2', '', 'That is the whole explanation', 'To je celé vysvětlení'), button('Back to the steps', '#road'));
    end.append(mine);
  }
  function watch() {
    if (!end || !window.IntersectionObserver) return;
    addEventListener('scroll', function () { moved = true; }, { passive: true, once: true });
    var io = new IntersectionObserver(function (e) {
      if (!e.some(function (x) { return x.isIntersecting; }) || !moved) return;
      var s = state(); if (s.at !== 'read' || !s.start || off()[R.s]) return;
      mark('read'); paint();
    }, { threshold: 0.4 });
    io.observe(end);
  }

  /* ---------- start, close, paint ---------- */
  function paint() {
    var s = state(), on = !!s.start && !off()[R.s];
    start.hidden = on; live.hidden = !on; live.textContent = '';
    if (path) path.classList.toggle('onroad', on);
    ending(s, on);
    if (!on) { start.querySelector('.rdbtn').firstChild.textContent = s.done ? 'Show my steps' : s.start ? 'Back to my steps' : 'Start learning'; return; }
    var h = el('div', 'rdhead'), x = both('button', 'rdx', 'Close', 'Zavřít'); x.type = 'button'; x.setAttribute('aria-label', 'Close the steps');
    x.onclick = function () { setOff(true); paint(); start.querySelector('.rdbtn').focus(); };
    h.append(both('h2', '', 'Your steps: ' + R.t, 'Tvoje cesta: ' + R.c), x);
    var two = el('div', 'rdtwo'), c = card(s); two.append(draw(s), c); live.append(h, two);
  }
  function gate(other) {
    var g = box.querySelector('.rdgate'), name = other.replace(/-/g, ' '); if (g) { g.focus(); return; }
    name = name.charAt(0).toUpperCase() + name.slice(1);
    g = el('div', 'rdgate'); g.tabIndex = -1;
    g.append(both('h3', '', 'Two roads at once need an account. It is free.', 'Na dvě cesty najednou potřebuješ účet. Je zdarma.'), both('p', 'rdfree', 'You pay nothing. We want nothing from you.', 'Nic neplatíš. Nic za to nechceme.'), both('p', 'rdm', 'The account only keeps your roads safe, on every device.', 'Účet jen hlídá tvoje cesty, ať o ně nepřijdeš na žádném zařízení.'));
    var a = el('div', 'rdacct'); g.append(a); account(a, el('span', ''));
    var p = both('p', 'rdm', '', ''); p.textContent = 'Or finish one road first: ';
    var l = el('a', '', name); l.href = 'topic-' + other + '.html#road'; p.append(l, '. One road at a time never needs an account, and all exercises are open to everybody.', cz('Nebo nejdřív dokonči jednu cestu. Na jednu cestu účet nikdy nepotřebuješ a všechna cvičení jsou otevřená všem.')); g.append(p);
    start.after(g); g.focus();
  }
  start.querySelector('.rdbtn').onclick = function () {
    var s = state(), other = !s.p2 && running();
    if (other && !(window.lfWho && window.lfWho.any())) { gate(other); return; }
    var g = box.querySelector('.rdgate'); if (g) g.remove();
    setOff(false); mark('start'); paint(); box.scrollIntoView({ block: 'start' }); live.querySelector('.rdgo').focus({ preventScroll: true });
  };
  document.addEventListener('lf-signed-in', function () { var g = box.querySelector('.rdgate'); if (g) start.querySelector('.rdbtn').click(); else paint(); });
  try { localStorage.setItem('lf-t', '1'); localStorage.removeItem('lf-t'); } catch (e) { return; } /* a browser that keeps nothing cannot keep a road: the box stays hidden */
  box.hidden = false; fromMail(); paint(); tell(state()); watch();
  if (location.hash === '#road') box.scrollIntoView();
  addEventListener('pageshow', function (e) { if (e.persisted) paint(); });
})();
