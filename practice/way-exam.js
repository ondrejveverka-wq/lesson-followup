/* The whole tests of an exam road (1 Jan 2027): our own test and the first check, with a clock, a pause and points for every part. Loaded before way.js, which hands over its helpers.
   Questions: practice/ways/<road>-<test>.json (tools/ways/build.js). Nothing is shown as right or wrong before the end, as in a real test.
   A test that is not finished waits in lf-test: { id, h: '' whole | 'a' listening | 'b' reading, at: part, a: { part: [answers] }, left: [seconds, seconds], pl: { part: times played }, way: practice, s: step }.
   Points: lf-exams = { "maturita|own-1": [when, points of part 1, part 2 ...] }, numbers only; only a whole test is kept there. */
window.WAY_EXAM = (K) => {
  'use strict';
  const { W, app, esc, cz, ic, get, put, page } = K;
  const T = Object.fromEntries(W.tests.map((t) => [t.id, t])), norm = (s) => String(s).trim().toLowerCase().replace(/[’‘`´]/g, "'").replace(/[.!?]+$/, '').replace(/\s+/g, ' ');
  const nowS = () => Math.floor(Date.now() / 1000), ekey = (id) => W.id + '|' + id;
  const exams = () => get('lf-exams', {}) || {}, points = (id) => { const e = exams()[ekey(id)]; return e && e.length > 1 ? e.slice(1) : null; }, sum = (a) => a.reduce((x, y) => x + y, 0), when = (id) => (exams()[ekey(id)] || [0])[0];
  const pn = (i) => W.parts[i].lb || `Part ${i + 1}`, pd = (i) => (W.parts[i].lb ? W.parts[i].lb + ':' : `${i + 1}.`); /* an exam can count its listening parts from 1 again */
  const ALL = sum(W.parts.map((p) => p.pt));
  const save = (id, pts) => { const e = exams(); e[ekey(id)] = [nowS(), ...pts]; put('lf-exams', e); if (window.lfSync) window.lfSync.changed(); };
  let Q = null, S = null, tick = 0, busy = false;
  const keep = () => put('lf-test', S), drop = () => { S = null; try { localStorage.removeItem('lf-test'); } catch (e) { /* no storage */ } };
  const running = () => get('lf-test', null), isMine = (s) => s && s.r === W.id && T[s.id];
  const inHalf = (t, h) => t.ls.map((x, i) => [x, i]).filter(([x]) => h === '' || (h === 'a') === !!x).map((x) => x[1]);
  const mmss = (s) => `${Math.floor(s / 60)}:${('0' + s % 60).slice(-2)}`, stop = () => { clearInterval(tick); tick = 0; const a = app.querySelector('audio'); if (a) a.pause(); };
  /* right answers of one part */
  const good = (q, v) => (q.o ? v === q.a : v != null && v !== '' && q.a.some((x) => norm(x) === norm(v))), right = (p, a) => p.it.filter((q, j) => good(q, (a || [])[j])).length;
  const pts = (i, n, of) => Math.round(n / of * W.parts[i].pt);
  const pic = (t, big) => (String(t).startsWith('pic:') ? `<img src="img/tw/${esc(t.slice(4).split(' ')[0])}.svg" alt="" width="${big ? 72 : 30}" height="${big ? 72 : 30}"><span class="vh">${esc(t.slice(4).split(' ').slice(1).join(' '))}</span>` : esc(t)), word = (t) => String(t).replace(/^pic:\S+ /, '');
  /* the right answer is written first in the source, so the order is mixed, the same every time; A to G and True / False stay as they are */
  const order = (q, s) => { const o = q.o.map((_, i) => i); if (q.o.length === 2 && q.o[0] === 'True' || q.o.every((x) => /^[A-H]$/.test(x))) return o; let n = s * 7 + 3; for (let i = o.length - 1; i > 0; i--) { n = (n * 31 + 17) % 9973; const j = n % (i + 1); [o[i], o[j]] = [o[j], o[i]]; } return o; };

  function begin(id, h, way, s) {
    const t = T[id], r = running(); if (isMine(r) && r.id === id && r.h === h) { S = r; if (way) { S.way = way; S.s = s; } return open(); }
    S = { r: W.id, id, h, at: inHalf(t, h)[0], a: {}, left: [t.m[0] * 60, t.m[1] * 60], pl: {}, ...(way ? { way, s } : {}) }; keep(); open();
  }
  const open = () => {
    page('<p class="lead">Loading…</p>');
    return fetch(`ways/${W.id}-${S.id}.json`).then((r) => { if (!r.ok) throw 0; return r.json(); }).then((j) => { Q = j.p; draw(); }, () => { page(`<p class="lead">It did not load. Check your internet and try again.</p>${cz('Nenačetlo se to. Zkontroluj internet a zkus to znovu.')}<button class="alt" data-t="open">Try again</button>`); });
  };
  const half = () => (T[S.id].ls[S.at] ? 0 : 1), answered = (i) => (S.a[i] || []).filter((x) => x != null && x !== '').length;
  function clock() {
    stop(); const t = T[S.id]; if (!t.m[half()]) return;
    tick = setInterval(() => {
      if (!S || document.hidden && !app.querySelector('audio')) return; const h = half(), el = document.getElementById('tclock'); if (!el) return stop();
      S.left[h]--; if (S.left[h] % 5 === 0) keep();
      el.textContent = S.left[h] > 0 ? mmss(S.left[h]) : 'Time is up'; el.classList.toggle('low', S.left[h] < 300);
      if (S.left[h] === 0) { keep(); const m = document.getElementById('tmsg'); if (m) { m.innerHTML = `<b>The time is up.</b> In the real test you would stop here. You can still finish, just to practise.${cz('Čas vypršel. U opravdového testu bys teď skončil(a). Pro cvičení to můžeš dodělat.')}`; m.hidden = false; } }
    }, 1000);
  }
  function draw() {
    const t = T[S.id], I = inHalf(t, S.h), p = Q[S.at], n = I.indexOf(S.at), A = S.a[S.at] || [], hasClock = t.m[half()] > 0;
    const para = (x) => { const m = x.match(/^([^|]{1,90}) \|\| ([\s\S]+)$/); return m ? `<h3>${esc(m[1])}</h3><p>${esc(m[2])}</p>` : `<p>${esc(x)}</p>`; };
    const ask = (q, j) => {
      const num = /^\d+\. /.test(q.q) ? '' : `${j + 1}. `;
      if (!q.o) { const g = q.q.split('___'); return g.length > 1 ? `<label class="tq">${num}${esc(g[0])}<input data-q="${j}" value="${esc(A[j] || '')}" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Missing word">${esc(g[1])}</label>` : `<label class="tq">${num}${esc(q.q)}<input class="w" data-q="${j}" value="${esc(A[j] || '')}" autocomplete="off" autocapitalize="off" spellcheck="false"></label>`; }
      const pics = String(q.o[0]).startsWith('pic:'), sh = q.o.every((x) => x.length < 7);
      return `<fieldset class="tq${pics ? ' pics' : sh ? ' sh' : ''}"><legend>${num}${esc(q.q)}</legend>${order(q, j + S.at * 5).map((k) => `<button type="button" data-a="${j}:${k}" aria-pressed="${A[j] === k}">${pic(q.o[k], 1)}</button>`).join('')}</fieldset>`;
    };
    const left = 2 - (S.pl[S.at] || 0), body = p.sp ? p.pg.map((x, j) => `<div class="ttext">${para(x)}</div>${p.it[j] ? ask(p.it[j], j) : ''}`).join('') : `${p.pg ? `<div class="ttext">${p.pg.map(para).join('')}</div>` : ''}${p.it.map(ask).join('')}`;
    page(`<div class="thead"><b>${esc(t.n)}</b>${hasClock ? `<span id="tclock" class="${S.left[half()] < 300 ? 'low' : ''}">${S.left[half()] > 0 ? mmss(S.left[half()]) : 'Time is up'}</span><button class="alt" data-t="pause">Pause</button>` : '<button class="alt" data-t="pause">Stop for now</button>'}</div>
<div class="tnav" role="group" aria-label="Parts">${I.map((i) => `<button data-t="to:${i}" class="${i === S.at ? 'now' : answered(i) === Q[i].it.length ? 'ok' : answered(i) ? 'some' : ''}" aria-label="${pn(i)}, ${answered(i)} of ${Q[i].it.length} answered">${W.parts[i].lb ? W.parts[i].lb.replace(/^(.).* /, "$1") : i + 1}</button>`).join('')}</div><p class="keep" id="tmsg" hidden></p>
<section class="card test"><p class="k">Part ${S.at + 1} · ${W.parts[S.at].pt} points</p><h1>${esc(W.parts[S.at].n)}</h1>${cz(W.parts[S.at].c)}<p class="lead">${esc(p.d)}</p>${p.ty === 'listen' ? (p.au ? `<div class="tplay"><button class="go" data-t="play"${left > 0 ? '' : ' disabled'}>${left > 0 ? 'Play the recording' : 'Played twice'}</button><small>${left === 2 ? 'You can hear it twice, as in the real test.' : left === 1 ? 'You can hear it once more.' : 'In the real test you hear it twice too.'}</small><audio src="${esc(p.au)}" preload="auto"></audio></div>` : '<p class="keep">The recording is not ready yet.</p>') : ''}${body}</section>
<div class="rowb">${n ? `<button class="alt" data-t="to:${I[n - 1]}">← ${pn(I[n - 1])}</button>` : ''}${n < I.length - 1 ? `<button class="go" data-t="to:${I[n + 1]}">${pn(I[n + 1])} →</button>` : `<button class="go" data-t="end">${S.id === 'check' ? 'Finish' : 'Hand it in'}${cz('Odevzdat')}</button>`}</div>`);
    clock();
  }
  const ask = (h) => K.dialog(h);
  const act = {
    open: () => open(), to: (i) => { stop(); S.at = +i; keep(); draw(); },
    pause: () => { stop(); keep(); const t = T[S.id], h = half(); page(`<section class="card"><h1>Paused</h1>${cz('Pauza')}<p>Your answers are saved in this browser.${t.m[h] ? ` ${S.left[h] > 0 ? mmss(S.left[h]) + ' left for this half.' : ''}` : ''} In the real test there is no pause.</p>${cz('Odpovědi jsou uložené v tomto prohlížeči. U opravdového testu pauza není.')}<div class="rowb"><button class="go" data-t="on">Go on${cz('Pokračovat')}</button><a class="alt" href="road-${W.id}.html">Later${cz('Později')}</a></div><button class="link" data-t="again">Start the test again from the beginning</button></section>`); },
    on: () => draw(), again: () => { const { id, h, way, s } = S; drop(); begin(id, h, way, s); },
    play: () => { const a = app.querySelector('audio'), b = app.querySelector('.tplay .go'); if (!a || busy || (S.pl[S.at] || 0) > 1) return; busy = true; b.disabled = true; b.textContent = 'Playing…';
      const at = S.at, end = (ok) => { if (!busy) return; busy = false; if (ok) { S.pl[at] = (S.pl[at] || 0) + 1; keep(); } if (S && S.at === at && app.contains(b)) { const l = 2 - (S.pl[at] || 0); b.disabled = l < 1; b.textContent = l > 0 ? (ok ? 'Play it again' : 'Play the recording') : 'Played twice'; b.nextElementSibling.textContent = !ok ? 'It did not play. Try again.' : l ? 'You can hear it once more.' : 'In the real test you hear it twice too.'; } };
      a.currentTime = 0; a.onended = () => end(true); a.onerror = () => end(false); a.onpause = () => { if (!a.ended) busy = false; }; a.play().catch(() => end(false)); },
    end: () => { const I = inHalf(T[S.id], S.h), e = I.reduce((x, i) => x + Q[i].it.length - answered(i), 0); if (!e) return act.hand();
      ask(`<h3>${e === 1 ? 'One question is' : e + ' questions are'} empty</h3>${cz('Něco zůstalo prázdné.')}<p>A wrong answer takes no points away, so always write something.</p>${cz('Za špatnou odpověď se body neodečítají, tak vždycky něco vyplň.')}<div class="rowb"><button class="go" data-t="first">Go back</button><button class="alt" data-t="hand">Hand it in</button></div>`); },
    first: () => act.to(inHalf(T[S.id], S.h).find((i) => answered(i) < Q[i].it.length)),
    hand: () => { stop(); const t = T[S.id], I = inHalf(t, S.h), r = {}; I.forEach((i) => { r[i] = right(Q[i], S.a[i]); });
      const whole = S.h === '' || t.ls.every((x) => !x); if (whole) save(S.id, W.parts.map((_, i) => pts(i, r[i], Q[i].it.length))); if (window.lfSync) window.lfSync.tick();
      const s = S, back = S.way ? K.stepDone(S.way, S.s) : ''; put('lf-test-last', { r: W.id, id: s.id, h: s.h, a: s.a, back }); drop(); result(s, r, I, whole, back); },
    last: () => { const l = get('lf-test-last', null); if (!l || l.r !== W.id || !T[l.id]) return; S = { ...l, at: 0 }; page('<p class="lead">Loading…</p>'); fetch(`ways/${W.id}-${l.id}.json`).then((r) => r.json()).then((j) => { Q = j.p; const I = inHalf(T[l.id], l.h), r = {}; I.forEach((i) => { r[i] = right(Q[i], l.a[i]); }); S = null; result(l, r, I, l.h === '', ''); }).catch(() => K.home()); },
    del: (id) => { const e = exams(); e[ekey(id)] = [nowS()]; put('lf-exams', e); if (window.lfSync) window.lfSync.changed(); K.home(); },
  };
  const verdict = (n) => (!W.pass ? '' : n >= W.pass[1] ? [`You need ${W.pass[0]} to pass, so there is room for a bad day.`, `K úspěchu stačí ${W.pass[0]}, máš tedy rezervu.`] : n >= W.pass[0] ? [`${W.pass[0]} is enough to pass. Our goal is ${W.pass[1]}, so that a bad day doesn’t matter.`, `K úspěchu stačí ${W.pass[0]}. Náš cíl je ${W.pass[1]}, aby nevadil ani horší den.`] : [`You need ${W.pass[0]} to pass. ${W.pass[0] - n} more, and the road shows you where to get them.`, `K úspěchu je potřeba ${W.pass[0]}. Chybí ${W.pass[0] - n} a cesta ti ukáže, kde je získat.`]);
  function result(s, r, I, whole, back) {
    const P = I.map((i) => pts(i, r[i], Q[i].it.length)), tot = sum(P), of = sum(I.map((i) => W.parts[i].pt)), check = s.id === 'check', v = whole && of === ALL ? verdict(tot) : '';
    const miss = I.map((i) => [i, Q[i].it.map((q, j) => [q, (s.a[i] || [])[j], j]).filter(([q, a]) => !good(q, a))]).filter((x) => x[1].length);
    page(`<section class="card"><p class="k">${esc(T[s.id].n)}${s.h ? (s.h === 'a' ? ' · listening' : ' · reading and grammar') : ''}</p><h1>${check ? 'About ' : ''}${tot} of ${of} points</h1>${check ? `<p>This is only a first guess from a short test. It shows where you can gain most, and the road starts there.</p>${cz('Je to jen první odhad z krátkého testu. Ukazuje, kde můžeš získat nejvíc, a tam cesta začne.')}` : v ? `<p>${v[0]}</p>${cz(v[1])}` : ''}${whole ? '' : `<p class="small">Only a whole test counts in your chart.${cz('Do grafu se počítá jen celý test.')}</p>`}
${I.map((i, k) => `<div class="it"><div><b>${pd(i)} ${esc(W.parts[i].n)}</b><small>${P[k]} of ${W.parts[i].pt} points</small><span class="meter"><b style="width:${P[k] / W.parts[i].pt * 100}%"></b></span></div></div>`).join('')}<div class="rowb"><a class="go" href="${back || `road-${W.id}.html#test`}">${back ? 'Go on' : 'Back to my tests'}${cz(back ? 'Pokračovat' : 'Zpět na testy')}</a></div></section>
<h2 class="wh">${miss.length ? 'Look at your mistakes' : 'No mistakes'}</h2>${cz(miss.length ? 'Podívej se na chyby' : 'Bez chyby')}${miss.map(([i, l]) => `<details class="card all2 tm"><summary>${pn(i)}: ${esc(W.parts[i].n)}, ${l.length} wrong</summary>${Q[i].w && Q[i].au ? `<details class="all2"><summary>Read what they say</summary>${Q[i].w.map((x) => `<p><b>${esc(x[0])}:</b> ${esc(x[1])}</p>`).join('')}</details>` : ''}${l.map(([q, a]) => `<div class="mis"><p><b>${esc(q.q)}</b></p>${cz(q.c)}<p>${a == null || a === '' ? 'You left it empty.' : `You: <s>${esc(word(q.o ? q.o[a] : a))}</s>`}</p><p class="rg">${ic('ok')}<span>${esc(word(q.o ? q.o[q.a] : q.a[0]))}</span></p><p>${esc(q.y[0])}</p>${cz(q.y[1])}</div>`).join('')}</details>`).join('')}`);
  }
  /* a real test done somewhere else: the student types the points of each part */
  function type(id) {
    const t = W.off.find((x) => x.id === id); if (!t) return K.home(); const p = points(id);
    page(`<a class="link" href="#test">← My tests</a><section class="card"><p class="k">${esc(t.n)}</p><h1>Type your points</h1>${cz('Napiš svoje body')}<p>Count them with the official answer key and write how many points you got in each part.</p>${cz('Spočítej je podle oficiálního klíče a napiš body za každou část.')}<form id="tform">${W.parts.map((x, i) => `<label class="it"><div><b>${pd(i)} ${esc(x.n)}</b><small>0 to ${x.pt}</small></div><input inputmode="numeric" type="number" min="0" max="${x.pt}" step="1" value="${p ? p[i] : ''}" required></label>`).join('')}<p class="tot"><b id="tsum">${p ? sum(p) : 0}</b> of ${ALL} points</p><div class="rowb"><button class="go" type="submit">Save</button>${p ? `<button type="button" class="link" data-t="del:${esc(id)}">Remove this result</button>` : ''}</div></form></section>`);
    const f = document.getElementById('tform'), v = () => [...f.querySelectorAll('input')].map((x) => Math.max(0, Math.min(+x.max, Math.floor(+x.value || 0))));
    f.oninput = () => { document.getElementById('tsum').textContent = sum(v()); }; f.onsubmit = (e) => { e.preventDefault(); save(id, v()); if (window.lfSync) window.lfSync.tick(); K.typed(id); };
  }
  app.addEventListener('click', (e) => {
    const a = e.target.closest('[data-a]'); if (a && S) { const [j, k] = a.dataset.a.split(':').map(Number), A = S.a[S.at] = S.a[S.at] || []; A[j] = A[j] === k ? null : k; keep(); a.parentNode.querySelectorAll('[data-a]').forEach((b) => b.setAttribute('aria-pressed', b === a && A[j] === k)); paintNav(); }
  });
  document.addEventListener('click', (e) => { const b = e.target.closest('#way [data-t],.waydlg [data-t]'); if (!b) return; K.close(); const [k, x] = b.dataset.t.split(':'); act[k](x); });
  app.addEventListener('input', (e) => { const q = e.target.dataset && e.target.dataset.q; if (q == null || !S) return; const A = S.a[S.at] = S.a[S.at] || []; A[+q] = e.target.value; keep(); paintNav(); });
  const paintNav = () => { const b = app.querySelector('.tnav .now'); if (b) b.setAttribute('aria-label', `${pn(S.at)}, ${answered(S.at)} of ${Q[S.at].it.length} answered`); };
  addEventListener('pagehide', () => { if (S) keep(); });

  /* ---------- the Test tab ---------- */
  const DAY = 864e5, daysLeft = () => { const d = W.date && (W.date[0] === 'own' ? (exams()[ekey('date')] || [])[1] && new Date(exams()[ekey('date')][1] * DAY).toISOString().slice(0, 10) : W.date[0]); return d ? [Math.round((Date.parse(d) - Date.parse(K.today())) / DAY), d] : null; };
  const setDate = (d) => { const e = exams(), n = Math.round(Date.parse(d) / DAY); e[ekey('date')] = n > 0 ? [nowS(), n] : [nowS()]; put('lf-exams', e); if (window.lfSync) window.lfSync.changed(); };
  /* the length of a round: 1 = long, 2 = short, kept with the results so it follows an account; before the student chooses, the first check decides */
  const long = () => { const c = exams()[ekey('long')], p = points('check'); return c && c[1] ? c[1] === 1 : !!(p && W.pass && sum(p) < W.pass[0]); };
  const setLong = (v) => { const e = exams(); e[ekey('long')] = [nowS(), v]; put('lf-exams', e); if (window.lfSync) window.lfSync.changed(); };
  const newest = () => [...W.tests, ...W.off].filter((t) => points(t.id)).sort((a, b) => when(b.id) - when(a.id))[0];
  /* the parts where most points are still to gain, by the newest test; before the first one the parts with most points */
  const weak = () => { const t = newest(), p = t && points(t.id); return W.parts.map((x, i) => [i, p ? x.pt - p[i] : x.pt, x.pt]).filter(([i]) => W.parts[i].l.length || (W.les[W.parts[i].les] || {}).exam).sort((a, b) => b[1] - a[1] || b[2] - a[2] || a[0] - b[0]); };
  function tab(tabs) {
    const d = daysLeft(), r = running(), mineR = isMine(r) ? r : null, tests = W.tests.filter((t) => t.id !== 'check'), done = [...W.tests, ...W.off].filter((t) => points(t.id)), w = weak().slice(0, 3), t0 = newest(), last = get('lf-test-last', null);
    const bar = (t) => { const n = sum(points(t.id)); return `<div class="pbar"><span>${esc(t.n)}</span><i><b class="${W.pass && n >= W.pass[0] ? 'ok' : ''}" style="width:${n / ALL * 100}%"></b>${W.pass ? `<u style="left:${W.pass[0] / ALL * 100}%"></u><u class="g" style="left:${W.pass[1] / ALL * 100}%"></u>` : ''}</i><em>${t.id === 'check' ? 'about ' : ''}${n}</em></div>`; };
    app.className = 'cz-skip one';
    app.innerHTML = tabs + `<div class="narrow"><h1>My tests</h1>${cz('Moje testy')}${d && d[0] >= 0 ? `<p class="lead"><b>${d[0]} ${d[0] === 1 ? 'day' : 'days'}</b> to the test${W.date[0] !== 'own' ? ` (from ${esc(W.date[1])})` : ''}</p>${W.date[0] !== 'own' ? cz(`Do testu zbývá ${d[0]} dní (od ${W.date[2]})`) : ''}` : ''}
${W.date && W.date[0] === 'own' ? `<section class="card"><h2 class="wh">When is your exam?</h2>${cz('Kdy máš zkoušku?')}<label class="it"><div><b>Date</b><small>Only you see it.</small></div><input type="date" id="tdate" value="${d ? d[1] : ''}"></label></section>` : ''}
${mineR ? `<section class="next"><p class="k">Not finished</p><h2>${esc(T[mineR.id].n)}</h2><p>Your answers are waiting for you.</p>${cz('Odpovědi na tebe čekají.')}<button class="go" data-go="test:${mineR.id}-${mineR.h || 'w'}">Go on</button></section>` : ''}
<section class="card"><h2 class="wh">Will I pass?</h2>${cz('Zvládnu to?')}${done.length ? `${done.sort((a, b) => when(a.id) - when(b.id)).map(bar).join('')}<p class="small">${W.pass ? `The dark line is ${W.pass[0]} points, enough to pass. The gold line is ${W.pass[1]}, our goal. ` : ''}Only you see this.${cz(W.pass ? `Tmavá čára: ${W.pass[0]} bodů stačí. Zlatá čára: ${W.pass[1]} bodů je náš cíl.` : 'Vidíš to jen ty.')}</p>` : `<p>After your first test you will see your points here${W.pass ? ` and how far it is to ${W.pass[0]}, which is enough to pass` : ''}.</p>${cz('Po prvním testu tu uvidíš svoje body.')}`}</section>
${t0 ? `<section class="card"><h2 class="wh">Most to gain</h2>${cz('Kde získáš nejvíc')}${w.map(([i, g, of]) => `<div class="it"><div><b>${pd(i)} ${esc(W.parts[i].n)}</b><small>${g ? `up to ${g} more points` : 'all points'}</small><span class="meter"><b style="width:${(of - g) / of * 100}%"></b></span></div>${W.parts[i].les ? `<a class="alt" href="#lesson-${W.parts[i].les}">Lesson</a>` : ''}</div>`).join('')}</section>` : ''}
<section class="card"><h2 class="wh">Our own test${W.tests.length > 2 ? 's' : ''}</h2>${cz(W.tests.length > 2 ? 'Naše vlastní testy' : 'Náš vlastní test')}<p>Here on the site, with a clock. Every mistake gets a reason at the end. ${W.tests.length > 2 ? 'We wrote them like the real ones, but nobody has compared them yet' : 'We wrote it like the real one, but nobody has compared the two yet'}, so take the points as a guess.</p>${cz('Tady na webu a s časem. Na konci u každé chyby uvidíš proč. ' + (W.tests.length > 2 ? 'Napsali jsme je podle skutečných testů, ale nikdo je zatím neporovnal' : 'Napsali jsme ho podle skutečného testu, ale nikdo je zatím neporovnal') + ', ber body jako odhad.')}${W.tests.map((t) => { const L = t.ls.some((x) => x), q = (h) => sum(inHalf(t, h).map((i) => t.q[i])), p = points(t.id), b = (h, n, m, c) => `<div class="it"><div><b>${n}</b><small>${q(h)} questions${m ? `, ${m} minutes` : ''}</small>${cz(c)}</div><button class="alt" data-go="test:${t.id}-${h || 'w'}">Start</button></div>`; return `<h3 class="tt">${esc(t.n)}${p ? `<small>Last result: ${sum(p)} points</small>` : ''}</h3>${t.ok ? b('', 'The whole test', t.m[0] + t.m[1], 'Celý test') : ''}${t.id !== 'check' || !t.ok ? (L && t.ok ? b('a', 'Only listening', t.m[0], 'Jen poslech') : '') + (L ? b('b', 'Only reading and grammar', t.m[1], 'Jen čtení a gramatika') : '') : ''}${t.ok ? '' : `<p class="small">The recordings are being made, so for now only the reading half is open.${cz('Nahrávky se připravují, zatím je otevřená jen část se čtením.')}</p>`}`; }).join('')}${last && last.r === W.id && T[last.id] ? '<button class="link" data-t="last">Look at the mistakes from your last test again</button>' : ''}</section>
${W.off.length ? `<section class="card"><h2 class="wh">${W.date && W.date[0] === 'own' ? 'Official sample tests' : 'Real past tests'}</h2>${cz(W.date && W.date[0] === 'own' ? 'Oficiální ukázkové testy' : 'Skutečné testy z minulých let')}<p>Free, with recordings and answers, on the official page. Do the test on paper, then type your points here.${W.date && W.date[0] === 'own' ? ' There are only a few, so leave some for the last weeks.' : ' Save the newest one for last.'}</p>${cz('Zdarma na oficiálních stránkách. Udělej test na papíře a body napiš sem. ' + (W.date && W.date[0] === 'own' ? 'Je jich jen pár, tak si nějaké nech na poslední týdny.' : 'Nejnovější si nech na konec.'))}${W.off.map((t) => { const p = points(t.id); return `<div class="it"><div><b>${esc(t.n)}</b>${cz(t.c)}<small>${p ? sum(p) + ' points' : '<a href="' + esc(t.u) + '" target="_blank" rel="noopener">Open the official page</a>'}</small></div><a class="alt" href="#type-${t.id}">${p ? 'Change' : 'Type points'}</a></div>`; }).join('')}</section>` : ''}
${W.day.length ? `<details class="card all2"><summary>What the exam day looks like</summary>${cz('Jak vypadá den zkoušky')}${W.day.map((x) => `<div class="it"><div><b>${esc(x[0])}</b>${cz(x[1])}<p>${esc(x[2])}</p>${cz(x[3])}</div></div>`).join('')}</details>` : ''}</div>`;
    const i = document.getElementById('tdate'); if (i) i.onchange = () => { if (!i.value || i.value > K.today()) { setDate(i.value || 0); tab(tabs); } };
  }
  return { begin, tab, type, weak, long, setLong, daysLeft, points, sum, ALL, title: (id) => (T[id] || W.off.find((t) => t.id === id) || {}), own: (id) => T[id], stop };
};
