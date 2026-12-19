/* Print a worksheet + answer key for one exercise (19 Dec 2026): quiz, gap, match, order, sort. print.html?e=<slug> */
(function () {
  var root = document.getElementById('prapp'); if (!root) return;
  var slug = new URLSearchParams(location.search).get('e'), ex = (window.EXERCISES || {})[slug];
  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  var css = el('style'); css.textContent =
    '#prapp{max-width:820px;margin:0 auto}.prbar{display:flex;gap:8px;flex-wrap:wrap;margin:0 0 16px}' +
    '.prsheet{background:#fff;color:#111;border:1px solid #ccc;border-radius:8px;padding:28px 32px;margin:0 0 20px;font:16px/1.6 "DM Sans",Arial,sans-serif}' +
    '.prsheet h1{font:700 26px Georgia,serif;margin:0 0 4px;color:#111}.prsheet h2{font:700 20px Georgia,serif;color:#111;margin:0 0 8px}.prmeta{color:#555;margin:0 0 6px}' +
    '.prname{margin:10px 0 18px;color:#333}.prln{display:inline-block;border-bottom:1px solid #555;min-width:140px}.prln.s{min-width:60px}.prln.l{min-width:260px}' +
    '.prsheet ol{padding-left:24px}.prsheet li{margin:0 0 12px}.prsheet .op{display:inline-block;margin:2px 18px 2px 0}.prsheet .bx{display:inline-block;width:13px;height:13px;border:1.5px solid #333;border-radius:3px;margin-right:6px;vertical-align:-2px}' +
    '.prcols{display:grid;grid-template-columns:1fr 1fr;gap:30px}.prtab{width:100%;border-collapse:collapse}.prtab td,.prtab th{border:1px solid #666;padding:8px;vertical-align:top;height:90px}.prtab th{height:auto;background:#f1f1f1}' +
    '.prfoot{margin-top:18px;color:#777;font-size:12px}.pkey{break-before:page}' +
    '@media print{body{background:#fff!important}.noprint,.topswitch,footer,#lf-footer,.backbtn{display:none!important}.wrap{padding:0!important;margin:0!important;max-width:none!important}.prsheet{border:0;border-radius:0;padding:0;margin:0}#prapp{max-width:none}body.only-key .pws{display:none}body.only-ws .pkey{display:none}.pkey{break-before:auto}body:not(.only-key) .pkey{break-before:page}}';
  document.head.append(css);
  var SUP = { quiz: 1, gap: 1, match: 1, order: 1, sort: 1 };
  if (!ex || !SUP[ex.type] || /img:/.test(JSON.stringify(ex))) {
    root.append(el('h1', '', 'This exercise cannot be printed'), el('p', 'sub', 'Printing works for multiple choice, gap fill, matching, word order and sorting exercises without pictures.'));
    var b0 = el('a', 'btn go', 'Back to Practice'); b0.href = 'index.html'; root.append(b0); return;
  }
  document.title = 'Worksheet: ' + ex.title + ' · English Coffee Break';
  var seed = 7; function rnd() { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; }
  function shuf(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = (rnd() * (i + 1)) | 0, t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  var L = 'ABCDEFGHIJKLMNOP';
  function head(key) {
    var d = el('div');
    d.append(el('h1', '', ex.title + (key ? ' · answer key' : '')), el('p', 'prmeta', (ex.level ? ex.level + ' · ' : '') + (ex.instructions || ex.description || '')));
    if (!key) { var n = el('p', 'prname'); n.append('Name ', el('span', 'prln l'), '   Date ', el('span', 'prln')); d.append(n); }
    return d;
  }
  var ws = el('section', 'prsheet pws'), ky = el('section', 'prsheet pkey');
  ws.append(head(false)); ky.append(head(true));
  var olw = el('ol'), olk = el('ol');
  if (ex.type === 'quiz') {
    ex.items.forEach(function (it) {
      var li = el('li'); li.append(it.q); li.append(el('br'));
      it.options.forEach(function (o, i) { var s = el('span', 'op'); s.append(el('span', 'bx'), L[i] + ') ' + o); li.append(s); });
      olw.append(li);
      var k = el('li', '', L[it.answer] + ') ' + it.options[it.answer] + (it.explain ? ' · ' + it.explain : '')); olk.append(k);
    });
  } else if (ex.type === 'gap') {
    ex.items.forEach(function (it) {
      var li = el('li'), parts = String(it.text).split('___');
      parts.forEach(function (p, i) { li.append(p); if (i < parts.length - 1) li.append(el('span', 'prln')); });
      if (it.hint) li.append(' (' + it.hint + ')');
      olw.append(li);
      olk.append(el('li', '', String(it.text).replace('___', [].concat(it.answer)[0]) + ((Array.isArray(it.answer) && it.answer.length > 1) ? '  (also: ' + it.answer.slice(1).join(', ') + ')' : '')));
    });
  } else if (ex.type === 'order') {
    ex.items.forEach(function (it) {
      var w = String(it.text).replace(/[.?!]$/, '').split(' '), end = (String(it.text).match(/[.?!]$/) || [''])[0], sh = shuf(w), tries = 0;
      while (sh.join(' ') === w.join(' ') && tries++ < 5) sh = shuf(w);
      var li = el('li', '', sh.join(' / ') + end); li.append(el('br'), el('span', 'prln l'), ' ', el('span', 'prln l'));
      olw.append(li); olk.append(el('li', '', it.text));
    });
  } else if (ex.type === 'match') {
    var left = ex.pairs.map(function (p) { return p[0]; }), idx = shuf(ex.pairs.map(function (p, i) { return i; })), t0 = 0;
    while (idx.every(function (v, i) { return v === i; }) && t0++ < 5 && idx.length > 1) idx = shuf(idx);
    var cols = el('div', 'prcols'), c1 = el('div'), c2 = el('div');
    ex.pairs.forEach(function (p, i) { c1.append(el('p', '', (i + 1) + '. ' + p[0] + '   →  ')); c1.lastChild.append(el('span', 'prln s')); });
    idx.forEach(function (pi, i) { c2.append(el('p', '', L[i] + ') ' + ex.pairs[pi][1])); });
    cols.append(c1, c2); ws.append(cols);
    ex.pairs.forEach(function (p, i) { olk.append(el('li', '', p[0] + ' → ' + L[idx.indexOf(i)] + ') ' + p[1])); });
  } else if (ex.type === 'sort') {
    var all = []; ex.categories.forEach(function (c) { c.items.forEach(function (x) { all.push(x); }); });
    ws.append(el('p', '', 'Words: ' + shuf(all).join(' · ')));
    var tab = el('table', 'prtab'), tr = el('tr'); ex.categories.forEach(function (c) { tr.append(el('th', '', c.name)); }); tab.append(tr);
    var tr2 = el('tr'); ex.categories.forEach(function () { tr2.append(el('td')); }); tab.append(tr2); ws.append(tab);
    var tk = el('table', 'prtab'), h2 = el('tr'), b2 = el('tr'); ex.categories.forEach(function (c) { h2.append(el('th', '', c.name)); var td = el('td', '', c.items.join(', ')); td.style.height = 'auto'; b2.append(td); }); tk.append(h2, b2); ky.append(tk);
  }
  if (olw.childNodes.length) ws.append(olw); if (olk.childNodes.length) ky.append(olk);
  var f1 = el('p', 'prfoot', 'lessonfollowup.com · English Coffee Break'), f2 = el('p', 'prfoot', 'lessonfollowup.com · English Coffee Break');
  ws.append(f1); ky.append(f2);
  var bar = el('div', 'prbar noprint'), pw = el('button', 'btn go', 'Print worksheet'), pk = el('button', 'btn ghost', 'Print answer key'), pb = el('button', 'btn ghost', 'Print both');
  [pw, pk, pb].forEach(function (b) { b.type = 'button'; });
  function pr(c) { document.body.classList.remove('only-ws', 'only-key'); if (c) document.body.classList.add(c); window.print(); }
  pw.onclick = function () { pr('only-ws'); }; pk.onclick = function () { pr('only-key'); }; pb.onclick = function () { pr(''); };
  bar.append(pw, pk, pb);
  root.append(bar, ws, ky);
})();
