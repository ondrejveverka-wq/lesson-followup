/* The page Roads (1 Jan 2027): choose a road, or go on with the ones you have. What is on it: window.ROADS, written by tools/ways/build.js.
   A road is started on its own page (way.js), which also asks for the free account when it is a second one. Here are only links. */
(() => {
  'use strict';
  const A = window.ROADS, app = document.getElementById('way'); if (!A || !app) return;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])), cz = (t) => (t ? `<span class="lfcz" lang="cs">${esc(t)}</span>` : '');
  const get = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k) || 'null'); return v == null ? d : v; } catch (e) { return d; } };
  const IC = { road: '<circle cx="4.500" cy="19.500" r="2"/><path d="M6.500 19.500H16a3.500 3.500 0 0 0 0-7H8a3.500 3.500 0 0 1 0-7h5.500"/><path d="M16.500 9V2l5 2.300-5 2.300"/>', star: '<path d="M12 3.500l2.600 5.400 5.900.800-4.300 4.100 1 5.900L12 16.900l-5.200 2.800 1-5.900L3.500 9.700l5.900-.800z"/>', cert: '<circle cx="12" cy="9" r="6"/><path d="M9 14.500L7.500 21.500 12 19l4.500 2.500L15 14.500M9.500 9l2 2 3.500-3.500"/>' };
  function draw() {
    const D = {}; (get('lf-done', []) || []).forEach((x) => { const [k, d] = String(x).split('|'); if (!(D[k] > d)) D[k] = d || ''; });
    const off = get('lf-road-off', {}) || {}, all = Object.keys(A.r);
    const S = Object.fromEntries(all.map((id) => {
      /* p = [name, Czech, its number when it was added later, 1 = only in a long round]; the same rule as fit() in way.js */
      const ex = get('lf-exams', {}) || {}, lc = ex[id + '|long'], ck = ex[id + '|check'], lg = lc && lc[1] ? lc[1] === 1 : !!(ck && ck.length > 1 && A.r[id].pass && ck.slice(1).reduce((a, b) => a + b, 0) < A.r[id].pass);
      const L = A.r[id].st.flatMap((s, i) => { const key = (p, j) => `road-${id}-n${i + 1}x${p[2] || j + 1}`, over = key(s[s.length - 1], s.length - 1) in D; return s.map((p, j) => ({ t: p[0], c: p[1], s: i, k: key(p, j), add: p[2], g: p[3] })).filter((p) => !(p.add > 10) || p.k in D || (!over && (lg || !p.g))).map((p, j) => ({ ...p, j })); });
      const at = Object.keys(D).filter((k) => k.startsWith(`road-${id}-at`)).sort((a, b) => (D[a] < D[b] ? -1 : 1)).pop(), from = at ? L.findIndex((p) => p.k.replace(/-n(\d+x\d+)$/, '-at$1') === at) : 0;
      const n = L.filter((p) => p.k in D).length, next = L.slice(Math.max(0, from)).find((p) => !(p.k in D)) || L.find((p) => !(p.k in D));
      return [id, { n, all: L.length, next, on: `road-${id}-go` in D || n > 0, last: L.map((p) => D[p.k] || '').sort().pop() || '' }];
    }));
    const my = all.filter((id) => S[id].on && !off[id]).sort((a, b) => (S[a].last < S[b].last ? 1 : -1));
    const card = (id) => { const s = S[id], r = A.r[id], p = s.next;
      return `<section class="next"><p class="k">${esc(r.n[0].toUpperCase() + r.n.slice(1))} road</p>${p ? `<h2>${esc(p.t)}</h2>${cz(p.c)}<p>${r.r} ${p.s + 1}, practice ${p.j + 1}</p>` : `<h2>Everything is done</h2>${cz('Všechno máš hotové.')}`}<span class="meter"><b style="width:${s.n / s.all * 100}%"></b></span><p>${s.n} of ${s.all} practices done</p><a class="go" href="road-${id}.html">${p ? 'Continue' + cz('Pokračovat') : 'Open'}</a></section>`; };
    app.className = 'cz-skip one';
    app.innerHTML = (my.length ? `<h1>Your ${my.length > 1 ? 'roads' : 'road'}</h1>${cz(my.length > 1 ? 'Tvoje cesty' : 'Tvoje cesta')}<div class="mine${my.length > 1 ? ' two' : ''}">${my.map(card).join('')}</div><h2 class="wh">Start another road</h2>${cz('Začít další cestu')}`
      : `<h1>Choose your road</h1>${cz('Vyber si svou cestu')}<p class="lead">A road leads you step by step to one goal. Short practices of about ten minutes, and you always know what comes next.</p>${cz('Cesta tě krok za krokem dovede k jednomu cíli. Krátká procvičování asi na deset minut a vždy víš, co bude dál.')}`)
      + `<div class="goal3">${A.g.map((g) => `<section class="gr"><div class="h"><svg viewBox="0 0 24 24" aria-hidden="true">${IC[g.ic]}</svg><div><h2>${esc(g.n)}</h2>${cz(g.c)}</div></div><p>${esc(g.t)}</p>${cz(g.tc)}${g.r.map(([id, n, t, c]) => { const on = my.includes(id), was = S[id].on && !on; return `<a class="rw" href="road-${id}.html"><span><b>${esc(n)}</b><small>${esc(t)}</small>${cz(c)}</span><em${on ? ' class="on"' : ''}>${on ? 'Started' : was ? 'Come back' : 'Open'}</em></a>`; }).join('')}${g.later ? `<p class="later">Coming later: ${esc(g.later)}${cz('Připravujeme')}</p>` : ''}</section>`).join('')}</div>
<section class="card help"><p><b>Not sure about your level?</b><br>The level test takes a few minutes.${cz('Nevíš, jakou máš úroveň? Test zabere pár minut.')}</p><a class="alt" href="level.html">Find your level</a></section>
<p class="small">Want only one topic, such as the past simple? Choose it in <a href="topics.html">Topics</a>.${cz('Chceš jen jedno téma? Najdeš ho v záložce Topics.')}</p>`;
  }
  draw();
  addEventListener('pageshow', (e) => { if (e.persisted) draw(); });
  document.addEventListener('lf-progress', draw);
})();
