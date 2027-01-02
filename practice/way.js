/* A big road (1 Jan 2027): practice/road-b1.html and the others. What is on it: window.WAY, written by tools/ways/build.js from tools/ways/<id>.txt. Extra exercises (Practise): practice/ways/<id>.json.
   One practice = a plan of steps: repeat an older exercise, the card with the rule, the exercises, one more skill. The plan waits in lf-way while app.js leads from step to step (?way=b1&p=1.1&s=0), so the exercise pages know nothing about roads.
   Where somebody is: dated marks in lf-done, so they follow an account: road-b1-go (started), road-b1-n1x4 (stage 1, practice 4 done), road-b1-at3x1 (starts here). They must not end in -start, -read, -p2, -p3 or -done: those belong to the topics (road.js).
   Results: lf-res = { slug: [right, all, day] }, the newest of each exercise, written by app.js.
   His rules: everything is always open, the road only suggests. Only exercises that help with the goal are counted. One road at a time needs no account, a second one does (free). Never an account for somebody signed in as a teacher. */
(() => {
  'use strict';
  const W = window.WAY, app = document.getElementById('way'); if (!W || !app) return;
  const esc = (s) => String(s).replace(/(^|[\s+(“„*])-(?=(ing|s|es|ies|ed|d|ly)\b)/g, '$1\u2011').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const get = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k) || 'null'); return v == null ? d : v; } catch (e) { return d; } };
  const put = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* no storage */ } };
  const key = (t) => { const d = new Date(t); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); };
  const ago = (n) => key(Date.now() - n * 864e5), today = () => key(Date.now());
  const I = { ok: 'M5 13l4.500 4.500L19 7.500', star: 'M12 4l2.400 5 5.600.700-4.100 3.800 1.100 5.500-5-2.800-5 2.800 1.100-5.500L4 9.700 9.600 9z', gram: 'M4 18L9 6l5 12M6 14h6M16 10v8M16 14a2.500 2.500 0 1 1 0 2', book: 'M12 6.500C10 5 7 4.500 3.500 4.500v13c3.500 0 6.500.500 8.500 2 2-1.500 5-2 8.500-2v-13c-3.500 0-6.500.500-8.500 2zM12 6.500v13', ear: 'M4 15v-2a8 8 0 0 1 16 0v2M4 15h4v5H5.500A1.500 1.500 0 0 1 4 18.500zM20 15h-4v5h2.500a1.500 1.500 0 0 0 1.500-1.500z', words: 'M7 4h12v13H7zM7 8H4v12h12v-3M10 9h6M10 12.500h4', pen: 'M5 19l1-4L16 5l3 3L9 18zM14 7l3 3', word: 'M4 9h7v7H4zM15 6h5v5h-5zM15 15h5v4h-5zM11 12h2M13 8.500v8.500M13 8.500h2M13 17h2', sent: 'M4 7h13l-3-3M20 17H7l3 3' };
  const ic = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${I[d]}"/></svg>`, cz = (t) => (t ? `<span class="lfcz" lang="cs">${esc(t)}</span>` : ''), mk = (t) => esc(t).replace(/\*([^*]+)\*/g, '<mark>$1</mark>');
  const pl = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`, lcf = (t) => t.replace(/^[A-Z](?=[a-z]|  *[a-z])/, (c) => c.toLowerCase());

  /* ---------- the road ---------- */
  /* m = the number in the mark and the address; a practice added later has its own (mark: 11), so nobody loses a step when a round changes. j = its place on the screen */
  const ALL = W.st.flatMap((s, i) => s.p.map((p, j) => ({ ...p, s: i, j, m: p.m || j + 1, at: `${i + 1}.${p.m || j + 1}` }))), by = Object.fromEntries(ALL.map((p) => [p.at, p])), TWO = ALL.some((p) => p.g);
  let LIST = ALL, ALLP = 0;
  const open = W.st.filter((s) => s.p.length).length, last = W.st.length, round = W.kind === 'exam' ? 'Round' : 'Stage', roundC = W.kind === 'exam' ? 'kolo' : 'etapa';
  const M = (m) => `road-${W.id}-${m}`, pm = (p) => M(`n${p.s + 1}x${p.m}`);
  const days = () => { const o = {}; (get('lf-done', []) || []).forEach((x) => { const [k, d] = String(x).split('|'); if (!(o[k] > d)) o[k] = d || ''; }); return o; };
  const mark = (m) => { const d = get('lf-done', []) || []; if (d.some((x) => String(x).split('|')[0] === m)) return; d.push(m + '|' + today()); put('lf-done', d); if (window.lfSync) window.lfSync.changed(); };
  const unmark = (re) => { put('lf-done', (get('lf-done', []) || []).filter((x) => !re.test(String(x).split('|')[0]))); };
  let D = {}, RES = {}, X = null, SKILL = {}, more = false;
  const isDone = (p) => pm(p) in D;
  /* two lengths of a round (an exam road): a practice with g is only in the long one. What was added later (a mark over 10) never calls a student back into a round whose test is done */
  function fit() {
    const lg = TWO && E.long(), over = W.st.map((_, i) => ALL.some((p) => p.s === i && p.k === 'check' && isDone(p))), n = {};
    LIST = ALL.filter((p) => p.m < 11 || isDone(p) || (!over[p.s] && (lg || !p.g))); LIST.forEach((p) => { p.j = n[p.s] = (p.s in n ? n[p.s] + 1 : 0); });
    ALLP = LIST.length + W.st.filter((s) => !s.p.length).length * (W.kind === 'exam' ? 7 : 9);
  }
  const perRound = (s) => LIST.filter((p) => p.s === s && p.k !== 'check').length;
  function state() {
    D = days(); RES = get('lf-res', {}) || {}; fit();
    const at = Object.keys(D).filter((k) => k.startsWith(M('at'))).sort((a, b) => (D[a] < D[b] ? -1 : 1)).pop(), from = at ? LIST.findIndex((p) => M(`at${p.s + 1}x${p.m}`) === at) : 0;
    const n = LIST.filter(isDone).length, next = LIST.slice(Math.max(0, from)).find((p) => !isDone(p)) || LIST.find((p) => !isDone(p)) || null;
    const when = LIST.map((p) => D[pm(p)] || '').sort().pop() || '';
    return { n, next, when, started: M('go') in D || n > 0, brk: !!(n && next && when && when < ago(13)), week: LIST.filter((p) => D[pm(p)] > ago(7)).length };
  }
  const stDone = (i) => W.st[i].p.length > 0 && LIST.filter((p) => p.s === i).every(isDone);
  const dot = (t) => t + (/[.?!]$/.test(t) ? '' : '.');
  /* you can do it only when the check went well: 80% or more (a check from another device has no result here, so it counts) */
  const stGood = (i) => { const c = LIST.find((p) => p.s === i && p.k === 'check'), r = c && res(c.l); return stDone(i) && (!r || r[0] >= Math.ceil(r[1] * 0.8)); };
  const E = window.WAY_EXAM && W.parts ? window.WAY_EXAM({ W, app, esc, cz, ic, get, put, today, page: (h) => page(h), dialog: (h) => { dlg.innerHTML = h; dlg.showModal(); }, close: () => { if (dlg.open) dlg.close(); }, home: () => { if (location.hash === '#test') route(); else location.hash = '#test'; }, stepDone: (at, i) => stepDone(at, i), typed: (id) => { const p = LIST.find((x) => x.T === id); if (p && !isDone(p)) location.href = stepDone(p.at, 1e9); else location.hash = '#test'; } }) : null;
  /* an exam road: "weak: 2" = the part where the second most points are to gain, by the newest test */
  const partOf = (p) => { const w = E.weak(); return (w[(p.w - 1) % w.length] || [0])[0]; };
  const pn = (i) => W.parts[i].lb || `Part ${i + 1}`, pnC = (i) => W.parts[i].lc || `Část ${i + 1}`, pd = (i) => (W.parts[i].lb ? W.parts[i].lb + ':' : `${i + 1}.`); /* an exam can count its listening parts from 1 again */
  const live = (p) => p.k === 'weak' && !isDone(p) && (state().next || {}).s === p.s; /* which part it will be is known only in the round one is in */
  const title = (p) => (p.T ? E.title(p.T).n : live(p) ? `${pn(partOf(p))}: ${lcf(W.parts[partOf(p)].n)}` : p.k === 'check' ? `Check of ${round.toLowerCase()} ${p.s + 1}` : p.n), titleC = (p) => (p.T ? E.title(p.T).c : live(p) ? `${pnC(partOf(p))}: ${lcf(W.parts[partOf(p)].c)}` : p.k === 'check' ? `Kontrola: ${roundC} ${p.s + 1}` : p.c);
  const kind = (p) => (p.T ? (E.own(p.T) ? `${E.own(p.T).q.reduce((a, n, i) => a + (E.own(p.T).ok || !E.own(p.T).ls[i] ? n : 0), 0)} questions` : W.date && W.date[0] === 'own' ? 'An official sample test' : 'A real past test') : p.k === 'weak' ? (p.u ? p.u[0] : p.w === 1 ? 'Your weakest part' : 'Exam part') : p.wd ? 'New words' : p.k === 'read' ? 'Reading' : p.k === 'listen' ? 'Listening' : p.k === 'check' ? `${p.q} new questions` : p.u ? p.u[0] : 'Grammar');
  const res = (l) => { const a = l.map((k) => RES[k]).filter(Boolean); return a.length === l.length && a.length ? [a.reduce((x, r) => x + r[0], 0), a.reduce((x, r) => x + r[1], 0)] : null; };

  /* ---------- a practice ---------- */
  /* something from before: first a mistake that is due, then the weakest or oldest exercise of this road that was not done today */
  function repeat(skip, n) {
    const own = new Set([...LIST.filter((p) => p.k !== 'check').flatMap((p) => p.l.concat(p.us || [])), ...(W.parts || []).flatMap((p) => p.l), ...Object.keys(SKILL)]), ok = (k) => own.has(k) && !skip.includes(k);
    const due = window.lfMistakes ? window.lfMistakes.due().filter(ok) : [], t = today();
    const old = LIST.filter((p) => p.k !== 'check').flatMap((p) => p.l.concat(p.us || [])).concat((W.parts || []).flatMap((p) => p.l)).filter((k) => D[k] && D[k] < t && ok(k) && !due.includes(k));
    const part = (k) => (RES[k] ? RES[k][0] / RES[k][1] : 1); old.sort((a, b) => part(a) - part(b) || (D[a] < D[b] ? -1 : 1));
    return due.concat(old).slice(0, n || 1);
  }
  /* one minute about the test itself: which part is this, and how do you start? Before an exam part its own question, before grammar and words one of the parts whose lesson is done */
  function warmOf(p) {
    if (!W.warm || p.T || (p.L && !seenLes(p)) || p.k === 'check') return -1;
    const seen = W.parts.map((x, i) => i).filter((i) => M('les-' + W.parts[i].les) in D), own = p.L ? W.parts.findIndex((x) => x.les === p.L) : p.k === 'weak' ? partOf(p) : p.pt ? p.pt - 1 : -1;
    return own >= 0 ? (seen.includes(own) ? own : -1) : seen.length ? seen[(p.s * 7 + p.m) % seen.length] : -1;
  }
  /* the lesson of this part was done already, because the road chose the part after a test: now only the tasks */
  const seenLes = (p) => !isDone(p) && M('les-' + p.L) in D;
  const plan = (p) => { const w = warmOf(p); return [...(w < 0 ? [] : [['w', w]]), ...steps(p)]; };
  function steps(p) {
    if (p.T) return [['t', p.T]];
    if (p.k === 'check') return p.l.map((k) => ['k', k]);
    if (p.L) { const L = W.les[p.L], ex = [...p.l, ...(p.us || [])], old = seenLes(p); return [...repeat(ex).map((k) => ['r', k]), ...(old ? [] : [['m', p.L]]), ...[L.easy, L.exam].filter((k) => k && !(old && D[k])).map((k) => ['l', k]), ...p.l.map((k) => ['l', k]), ...(p.r.length ? [['c']] : []), ...(p.us || []).map((k) => ['u', k])]; }
    if (p.k === 'weak') { const q = W.parts[partOf(p)], L = W.les[q.les], can = L && (L.easy || L.exam), use = (p.us || []).map((k) => ['u', k]), card = p.r.length && use.length ? [['c']] : [], rep = repeat(p.us || [], p.mix).map((k) => ['r', k]);
      if (L && !(M('les-' + q.les) in D)) return [...rep, ['m', q.les], ...[L.easy, L.exam].filter(Boolean).map((k) => ['l', k]), ...(!can && q.l.length ? [['l', q.l[0]]] : []), ...card, ...use]; /* no recording for the lesson yet: a whole set instead */
      const set = q.l.find((k) => !D[k]) || q.l.slice().sort((a, b) => (D[a] < D[b] ? -1 : 1))[0]; return [...rep.filter((x) => x[1] !== set), ...(set ? [['l', set]] : L ? [['m', q.les], ...[L.easy, L.exam].filter(Boolean).map((k) => ['l', k])] : []), ...card, ...use]; }
    return [...repeat(p.l.concat(p.us || [])).map((k) => ['r', k]), ['c'], ...p.l.map((k) => ['l', k]), ...(p.us || []).map((k) => ['u', k])];
  }
  const href = (p, s, i) => (/^[cmtw]$/.test(s[i][0]) ? `road-${W.id}.html?p=${p}&s=${i}` : `e/${s[i][1]}.html?way=${W.id}&p=${p}&s=${i}`);
  function go(at, steps) {
    if (gate(at)) return;
    const s = steps || plan(by[at]), all = get('lf-way', {}) || {};
    mark(M('go')); all[W.id] = { p: at, s, on: today() }; put('lf-way', all);
    const off = get('lf-road-off', {}) || {}; if (off[W.id]) { delete off[W.id]; put('lf-road-off', off); }
    location.href = href(at, s, 0);
  }
  /* ---------- a second road at the same time ---------- */
  const NAMES = { b1: 'B1', maturita: 'maturita', 'a2-key': 'A2 Key', 'b1-preliminary': 'B1 Preliminary', 'b2-first': 'B2 First', 'c1-advanced': 'C1 Advanced' };
  const others = () => { const off = get('lf-road-off', {}) || {}; return Object.keys(days()).map((k) => (k.match(/^road-(.+)-go$/) || [])[1]).filter((k) => k && k !== W.id && !off[k]); };
  const canOffer = () => !!window.lfSync && !window.lfSync.signedIn() && (!window.lfWho || window.lfWho.suggestAccount());
  function gate(at) {
    const o = others(); if (!o.length || M('go') in days() || !canOffer()) return false;
    const n = NAMES[o[0]] || o[0];
    page(`<h1>Two roads at once</h1>${cz('Dvě cesty najednou')}<p class="lead">You are on the ${esc(n)} road already. To keep two roads at the same time you need an account. It is free and we want nothing for it.</p>${cz(`Už jsi na cestě ${n}. Na dvě cesty najednou potřebuješ účet. Je zdarma a nic za něj nechceme.`)}<div id="wacc"></div><div class="rowb"><button class="alt" data-go="swap:${at}">Leave the ${esc(n)} road and start this one</button><button class="link" data-go="today">Back</button></div><p class="small">Nothing is deleted. You can come back to it whenever you want.${cz('Nic se nesmaže. Můžeš se k ní kdykoli vrátit.')}</p>`);
    window.lfSync.mount(document.getElementById('wacc'));
    document.addEventListener('lf-signed-in', (e) => { e.preventDefault(); setTimeout(() => act.go(at), 1500); }, { once: true });
    return true;
  }

  /* ---------- drawing ---------- */
  const page = (h) => { app.className = 'cz-skip one'; app.innerHTML = `<div class="narrow">${h}</div>`; scrollTo(0, 0); };
  const TABS = [['today', 'Today', 'Dnes'], ['practise', 'Practise', 'Procvičovat'], E ? ['test', 'Test', 'Test'] : ['level', 'My level', 'Moje úroveň']];
  const tabs = (on) => `<div class="tabs">${TABS.map((t) => `<a href="#${t[0]}"${t[0] === on ? ' aria-current="page"' : ''}>${t[1]}${cz(t[2])}</a>`).join('')}</div>`;
  const STEP = { r: ['Repeat', 'Zopakuj'], c: ['Learn', 'Nauč se'], u: ['Use it', 'Použij to'], k: ['Check', 'Kontrola'] };
  const planRows = (p) => [...(warmOf(p) < 0 ? [] : [['Warm up', 'One minute about the test', '1 min', 'Minuta o testu: co je to za část a jak začít']]), ...rows(p)];
  const rows = (p) => {
    if (p.T) { const t = E.own(p.T), m = t && (t.ok ? t.m[0] : 0) + t.m[1], n = t && t.q.reduce((a, c, i) => a + (t.ok || !t.ls[i] ? c : 0), 0); return [['Test', t ? `${n} questions${t.ok ? (m ? '' : ', a few from every part') : ', reading and grammar'}` : 'On paper, then you type your points here', m ? m + ' min' : t ? n + ' min' : '110 min', t ? 'Otázky ze všech částí' : 'Na papíře, body pak napíšeš sem']]; }
    if (p.k === 'weak') { const q = W.parts[partOf(p)], r = repeat(p.us || [], p.mix), les = W.les[q.les] && !(M('les-' + q.les) in D); return [...(r.length ? [r.length > 1 ? ['Repeat', `${r.length} exercises you found hard`, r.length * 2 + ' min', 'Cvičení, která ti minule nešla'] : ['Repeat', 'Something from last time', '2 min', 'Něco z minula']] : []), [les ? 'Learn' : 'Do it', les ? `How to do ${lcf(pn(partOf(p)))}` : `One set like in the test`, '8 min', les ? 'Lekce: jak na tuhle část' : 'Jedna sada jako v testu'], ...(p.u ? [['Use it', p.u[0], '4 min', p.u[1]]] : [])]; }
    if (p.L) return [...(repeat(p.l.concat(p.us || [])).length ? [['Repeat', 'Something from last time', '2 min', 'Něco z minula']] : []), ...(seenLes(p) ? [] : [['Learn', 'How to do this part, step by step', '5 min', 'Jak na tuhle část, krok za krokem']]), ...(p.l.length ? [['Do it', 'One set like in the test', '5 min', 'Jedna sada jako v testu']] : []), ...(p.u ? [['Use it', p.u[0], '3 min', p.u[1]]] : [])];
    if (p.k === 'check') return [['Check', `${p.q} new questions from the whole ${round.toLowerCase()}`, '8 min', `${p.q} nových otázek z celé části`]];
    const r = repeat(p.l.concat(p.us || []));
    return [...(r.length ? [['Repeat', 'Something from last time', '2 min', 'Něco z minula']] : []), [p.k === 'gram' ? 'Learn' : 'Do it', p.wd ? `Ten words and ${pl(p.l.length, 'exercise')}` : p.k === 'gram' ? 'The rule and ' + pl(p.l.length, 'exercise') : p.k === 'read' ? 'A short text with questions' : 'A short recording with questions', p.k === 'gram' ? (p.l.length > 2 ? '8 min' : '6 min') : '8 min', p.wd ? `Deset slov a cvičení (${p.l.length})` : p.k === 'gram' ? `Pravidlo a cvičení (${p.l.length})` : p.k === 'read' ? 'Krátký text s otázkami' : 'Krátká nahrávka s otázkami'], ...(p.u ? [['Use it', p.u[0], '3 min', p.u[1]]] : [])];
  };
  const mins = (p) => planRows(p).reduce((a, r) => a + parseInt(r[2], 10), 0);
  function map(i, S) {
    const st = W.st[i], P = LIST.filter((p) => p.s === i), XS = [52, 158, 264, 298, 192, 86, 70, 167, 264, 298, 192, 86], YS = [62, 210, 358, 506], dn = stDone(i), here = S.next && S.next.s === i; const rows = Math.ceil(P.length / 3) || 1, H = [160, 308, 456, 604][rows - 1], d = ['M26 62', 'H308Q332 62 332 86V186Q332 210 308 210', 'H42Q18 210 18 234V334Q18 358 42 358', 'H308Q332 358 332 382V482Q332 506 308 506'].slice(0, rows).join('') + 'H' + XS[Math.max(0, P.length - 1)];
    const hd = `<div class="hd"><small>${round} ${i + 1} of ${last}${dn ? ' · done' : here && S.started ? ' · you are here' : ''}</small><h2>${esc(st.n)}</h2>${cz(st.c)}</div>`, can = `<p class="can"><b>${(dn && stGood(i)) ? 'Now you can' : `After this ${round.toLowerCase()} you can`}</b> ${esc(st.can)}.${cz((dn && stGood(i) ? 'Teď umíš ' : 'Potom umíš ') + st.canC + '.')}</p>`;
    if (!P.length) return [`<section class="road">${hd}<p class="can"><b>Coming soon.</b> ${esc(st.soon[0])}. New words: ${esc(lcf(st.w))}.${cz('Připravujeme: ' + st.soon[1] + '.')}</p>${can}</section>`, () => {}];
    return [`<section class="road">${hd}<div class="map" style="height:${H}px"><svg class="l" viewBox="0 0 350 ${H}" aria-hidden="true"><path d="${d}" class="a"/><path d="${d}" class="b"/><path id="gone" d="${d}" class="c"/></svg>${P.map((p, j) => { const x = XS[j], y = YS[j / 3 | 0], now = S.next && S.next.at === p.at, c = isDone(p) ? 'done' : now ? 'now' : 'lock', say = `Practice ${j + 1}: ${title(p)}${c === 'done' ? ', done' : now ? ', next' : ''}`; return p.k === 'check' ? `<button class="chk ${c}" style="left:${x}px;top:${y}px" data-go="p:${p.at}" aria-label="${esc(say)}">${ic('star')}</button><div class="lb" style="left:${x}px;top:${y + 32}px"><b>${p.T ? 'Test' : 'Check'}</b></div>` : `<button class="pt ${c}" style="left:${x}px;top:${y}px" data-go="p:${p.at}" aria-label="${esc(say)}">${c === 'done' ? ic('ok') : `<b>${j + 1}</b>`}</button><div class="lb ${c}" style="left:${x}px;top:${y + (now ? 37 : 32)}px">${esc(short(p))}<small>${esc(p.k === 'gram' && !p.wd ? kind(p) : '')}</small></div>`; }).join('')}</div>${can}</section>`, () => {
      const g = document.getElementById('gone'), T = g.getTotalLength(); let c = P.findIndex((p) => !isDone(p)), far = c < 0 ? T : 0; if (c > 0) for (let l = 0; l < T; l += 3) { const q = g.getPointAtLength(l); if (Math.abs(q.y - YS[c / 3 | 0]) < 2 && Math.abs(q.x - XS[c]) < 3) { far = l; break; } }
      g.style.strokeDasharray = far + ' 9999'; if (!far) g.style.display = 'none'; }];
  }
  /* under a point there is room for two short lines */
  const short = (p) => (p.k === 'test' ? 'First check' : live(p) ? W.parts[partOf(p)].n : p.k === 'weak' ? 'Exam part' : p.sh || (p.k === 'read' ? 'Reading' : p.k === 'listen' ? 'Listening' : p.n));
  const row = (p, S) => { const dn = isDone(p), nx = S.next && S.next.at === p.at; return `<li class="${dn ? 'ok' : nx ? 'nx' : ''}"><button data-go="p:${p.at}"><i>${dn ? ic('ok') : p.k === 'check' ? ic('star') : p.j + 1}</i><span>${esc(title(p))}${cz(titleC(p))}<small>${esc(kind(p))}</small></span>${nx ? '<em>Next</em>' : ''}</button></li>`; };
  const coming = (S) => `<details class="all2"><summary>See everything that’s coming</summary>${cz('Podívej se na všechno, co tě čeká')}${W.st.map((s, i) => { const P = LIST.filter((p) => p.s === i), dn = stDone(i), here = S.next && S.next.s === i, k = P.filter(isDone).length; return `<details class="stg ${dn ? 'done' : here ? 'now' : ''}"${here ? ' open' : ''}><summary><b>${dn ? ic('ok') : i + 1}</b><span>${esc(s.n)}${cz(s.c)}<small>${dn ? 'Done' : P.length ? `${k} of ${P.length} done` : 'Coming soon'}</small></span></summary><p class="cn">${(dn && stGood(i)) ? 'Now you can' : `After this ${round.toLowerCase()} you can`} ${esc(s.can)}.</p>${P.length ? `<ul>${P.map((p) => row(p, S)).join('')}</ul>` : `<p class="cn">${esc(s.soon[0])}. New words: ${esc(lcf(s.w))}.</p>`}</details>`; }).join('')}</details>`;

  let v = -1;
  const extraDone = () => (X ? X.skills.reduce((a, s) => a + s[3].filter((e) => e[0] in D).length, 0) : Object.keys(D).filter((k) => SKILL[k]).length);
  function drawToday() {
    const S = state(), p = S.next; if (v < 0) v = p ? p.s : open - 1;
    let card;
    if (S.brk) card = `<p class="k">Welcome back</p><h2>Start with 5 easy minutes</h2>${cz('Vítej zpátky. Začni pěti lehkými minutami.')}<p>Nothing is lost. You are still in ${round.toLowerCase()} ${p.s + 1}, practice ${p.j + 1}.</p><button class="go" data-go="warm">Start${cz('Začít')}</button><button class="link wl" data-go="go:${p.at}">Go to the next practice</button>`;
    else if (!p) card = `<p class="k">${open < last ? 'You are ahead of us' : 'You have finished the road'}</p><h2>${open < last ? `${round} ${open + 1} is being written` : 'Everything is done'}</h2>${cz(open < last ? 'Další část právě píšeme.' : 'Všechno máš hotové.')}<p>Until then, practise what you need most.</p><a class="go" href="#practise">Practise</a>`;
    else card = `<p class="k">${S.n ? 'Your next practice' : 'Your first practice'} · about ${mins(p)} minutes</p><h2>${esc(title(p))}</h2>${cz(titleC(p))}<ul class="plan">${planRows(p).map((x) => `<li><b>${x[0]}</b><span>${esc(x[1])}${cz(x[3])}</span><small>${x[2]}</small></li>`).join('')}</ul><button class="go" data-go="go:${p.at}">Start${cz('Začít')}</button><a class="link wl" href="#practise">Do something else today${cz('Dnes něco jiného')}</a>`;
    const PH = W.kind === 'exam' ? 5 : 6, dl = E && E.daysLeft(), pace = dl && dl[0] > 13 ? Math.ceil(ALLP / Math.floor((dl[0] - 6) / 7)) : 0;
    const ex = extraDone(), [m, after] = map(v, S), w7 = exWeek();
    app.className = 'cz-skip';
    app.innerHTML = tabs('today') + `<div class="side"><h1>Your <em>${esc(W.lv)}</em> road</h1>${E && E.daysLeft() && E.daysLeft()[0] >= 0 ? `<p class="sm"><b>${pl(E.daysLeft()[0], 'day')}</b> to the test${cz(`Do testu zbývá dní: ${E.daysLeft()[0]}`)}</p>` : ''}${S.started ? '' : `<p class="lead">${esc(W.lead[0])}</p>${cz(W.lead[1])}`}<section class="next">${card}</section>
<div class="cnt"><div><b>${S.n}</b>${S.n === 1 ? 'practice' : 'practices'} done${cz('hotová procvičování')}<small>${ALLP - S.n} to go</small></div><a href="#practise"><b>${ex}</b>extra ${ex === 1 ? 'exercise' : 'exercises'} done${cz('hotová cvičení navíc')}<small>${W.extra - ex} more to choose from</small></a></div><p class="sm">${S.week || w7 ? `This week: ${pl(S.week, 'practice')} and ${pl(w7, 'extra exercise')}. ` : ''}Only exercises that help you ${W.kind === 'exam' ? 'with this exam' : 'reach ' + esc(W.lv)} count here. You don’t need to do them all.${cz('Počítají se jen cvičení, která ti s cílem pomůžou. Nemusíš udělat všechna.')}</p>
<section class="card whole"><h2 class="wh">The whole way to ${esc(W.lv)}</h2>${cz('Celá cesta')}<div class="way${W.st.length === 7 ? ' s7' : ''}">${W.st.map((x, i) => { const c = stDone(i) ? 'done' : p && p.s === i ? 'now' : ''; return `<button class="${c}${i === v ? ' see' : ''}" data-v="${i}" aria-label="${round} ${i + 1}: ${esc(x.n)}${c === 'done' ? ', done' : c ? ', you are here' : ''}">${c === 'done' ? ic('ok') : i + 1}</button>`; }).join('')}</div><p class="sm">${S.n ? `${S.n} of ${ALLP} short practices done. ${ALLP - S.n} to go, about ${pl(Math.max(1, Math.round((ALLP - S.n) / PH)), 'hour')}.` : `${ALLP} short practices, about ${Math.round(ALLP / PH)} hours. ${pace ? `${pace} a week and you finish before the test.` : `With three a week it takes about ${pl(Math.round(ALLP / 13) || 1, 'month')}.`}`}${cz(S.n ? `Hotovo ${S.n} z ${ALLP} krátkých procvičování.` : `${ALLP} krátkých procvičování, asi ${Math.round(ALLP / PH)} hodin. ${pace ? `Když jich zvládneš ${pace} týdně, stihneš všechno do testu.` : `Při třech týdně asi ${Math.round(ALLP / 13)} ${Math.round(ALLP / 13) < 5 ? 'měsíce' : 'měsíců'}.`}`)}</p>${lengthBox(S)}${coming(S)}</section></div>
<div class="main2">${m}<p class="small">The road only suggests. Everything is always open.${cz('Cesta jen radí. Všechno je pořád otevřené.')}</p></div>`;
    after();
  }
  /* how long a round is: 7 or 10 practices. The first check suggests it, the student decides */
  const LEN = [[2, 7], [1, 10]];
  const lenBtns = () => `<div class="len" role="group" aria-label="Practices in a round">${LEN.map(([v2, n]) => `<button data-go="len:${v2}" aria-pressed="${E.long() === (v2 === 1)}">${n} practices${cz(n + ' procvičování')}</button>`).join('')}</div>`;
  const lengthBox = (S) => (!TWO || !S.next || !E.points('check') ? '' : `<p class="sm"><b>How long is your round?</b>${cz('Jak dlouhé je tvoje kolo?')}</p>${lenBtns()}<p class="sm">Ten is better when you are still under ${W.pass[0]} points: one more grammar topic, ten new words and one more exam part every round.${cz(`Deset je lepší, dokud máš méně než ${W.pass[0]} bodů: v každém kole navíc jedno téma z gramatiky, deset slov a jedna část testu.`)}</p>`);
  const exWeek = () => Object.keys(SKILL).filter((k) => D[k] > ago(7)).length;

  /* ---------- Practise ---------- */
  const load = () => (X ? Promise.resolve(X) : fetch(`ways/${W.id}.json`).then((r) => { if (!r.ok) throw 0; return r.json(); }).then((j) => { X = j; j.skills.forEach((s) => s[3].forEach((e) => { SKILL[e[0]] = s[0]; })); return j; }));
  const DIFF = [['A story', 'Příběh', 'book', 'Reading', /^story-/], ['A listening', 'Poslech', 'ear', 'Listening', /./], ['Common mistakes', 'Časté chyby', 'gram', 'Grammar', /^mistake-/], ['Word Drill', 'Slovíčka', 'words', 'New words', /^drill-/]];
  const pick = (id) => { const d = /^d(\d)$/.exec(id); if (d) { const x = DIFF[d[1]], s = X.skills.find((y) => y[0] === x[3]); return [x[0], x[1], x[2], s ? s[3].filter((e) => x[4].test(e[0])) : []]; } const g = /^g(\d+)$/.exec(id); if (g) return [`Grammar for ${round.toLowerCase()} ${g[1]}`, 'Gramatika k této části', 'gram', X.skills.find((y) => y[0] === 'Grammar')[3].filter((e) => e[2] === +g[1])]; return X.skills[+id]; };
  const parts = () => { const o = {}, add = (n, k) => { const r = RES[k]; if (r && r[2] > ago(28)) { o[n] = o[n] || [0, 0, 0]; o[n][0] += r[0]; o[n][1] += r[1]; o[n][2]++; } }; Object.keys(W.sk).forEach((k) => add(W.sk[k], k)); Object.keys(SKILL).forEach((k) => add(SKILL[k], k)); return o; };
  /* an exam road: the lists are called Part 1, Part 2 ...; here they get their names */
  const partNo = (n) => { const m = W.parts && /^(?:Part|Listening) (\d+)$/.exec(n); return m ? (/^L/.test(n) ? W.parts.findIndex((x) => x.lb === n) : +m[1] - 1) : -1; }, sn = (n) => { const i = partNo(n); return i < 0 ? n : `${n}: ${lcf(W.parts[i].n)}`; }, sc = (s) => { const i = partNo(s[0]); return i < 0 ? s[1] : W.parts[i].c; };
  const pc = (r) => Math.round(r[0] / r[1] * 100);
  const wait = (on) => { app.className = 'cz-skip one'; app.innerHTML = tabs(on) + `<div class="narrow"><p class="lead">Loading…</p></div>`; return load().then(() => true, () => { app.querySelector('.narrow').innerHTML = `<p class="lead">It did not load. Check your internet and try again.</p>${cz('Nenačetlo se to. Zkontroluj internet a zkus to znovu.')}<button class="alt" data-go="again">Try again</button>`; return false; }); };
  async function drawPractise() {
    if (!X && !(await wait('practise')) || location.hash !== '#practise') return;
    const S = state(), P = parts(), seen = X.skills.filter((s) => P[s[0]] && P[s[0]][2] > 1), low = seen.length > 1 ? seen.reduce((a, b) => (pc(P[a[0]]) <= pc(P[b[0]]) ? a : b)) : null, ex = extraDone();
    app.className = 'cz-skip one';
    app.innerHTML = tabs('practise') + `<div class="narrow"><h1>Practise</h1><p class="lead">${W.extra} extra exercises from our site that help you ${W.kind === 'exam' ? 'with this exam' : 'reach ' + esc(W.lv)}, different from the ones in Today. You don’t need to do them all.</p>${cz('Cvičení navíc, která ti s cílem pomůžou, jiná než v záložce Dnes. Nemusíš udělat všechna.')}<p class="tot"><b>${ex} done</b>, ${W.extra - ex} more to choose from</p><span class="meter"><b style="width:${ex / W.extra * 100}%"></b></span><p class="sm">${exWeek()} this week. Exercises you did before you started the road count too.${cz('Počítá se i to, co máš hotové z dřívějška.')}</p>
${W.kind === 'level' ? `<h2 class="wh">Something different</h2>${cz('Něco jiného')}<div class="df">${DIFF.map((x, i) => [x, pick('d' + i)[3], i]).filter((x) => x[1].length).map(([x, l, i]) => `<a href="#list-d${i}">${ic(x[2])}<span><b>${x[0]}</b>${cz(x[1])}<small>${l.filter((e) => e[0] in D).length} of ${l.length} done</small></span></a>`).join('')}</div>` : ''}${low ? `<section class="next"><p class="k">Most to gain</p><h2>${esc(sn(low[0]))}</h2>${cz('Tady získáš nejvíc: ' + lcf(sc(low)))}<p>${pc(P[low[0]])}% right in the last four weeks. Ten minutes here help you most.</p><a class="go" href="#list-${X.skills.indexOf(low)}">Practise it</a></section>` : ''}
<h2 class="wh">One skill at a time</h2>${cz('Jedna dovednost')}${X.skills.map((s, i) => { const r = P[s[0]]; return `<a class="sk ${s === low ? 'low' : ''}" href="#list-${i}">${ic(s[2])}<div><h3>${esc(sn(s[0]))}</h3>${cz(sc(s))}<small class="dn">${s[3].filter((e) => e[0] in D).length} of ${s[3].length} done</small>${r ? `<small>${pc(r)}% right</small><span class="meter"><b style="width:${pc(r)}%"></b></span>` : ''}</div></a>`; }).join('')}<p class="small">Extra exercises count in your results, but your place on the road stays the same. The results are from the last four weeks.${cz('Cvičení navíc se počítají do výsledků, ale na cestě zůstáváš na stejném místě.')}</p></div>`;
  }
  async function drawList(id) {
    if (!X && !(await wait('practise')) || location.hash !== '#list-' + id) return;
    const S = state(), L = pick(id); if (!L) { location.hash = '#practise'; return; }
    const now = S.next ? S.next.s + 1 : 0, dn = L[3].filter((e) => e[0] in D), nw = L[3].filter((e) => !(e[0] in D)).sort((a, b) => (b[2] === now) - (a[2] === now)), cut = !more && nw.length > 10;
    const r1 = (e) => { const d = e[0] in D, r = RES[e[0]]; return `<a class="${d ? 'ok' : ''}" href="e/${e[0]}.html?from=${W.id}"><i>${d ? ic('ok') : ''}</i><span>${esc(e[1])}${cz(e[3])}${r ? `<small>Last result: ${r[0]} of ${r[1]}</small>` : ''}</span><em>${d ? 'Again' : 'Start'}</em></a>`; };
    app.className = 'cz-skip one';
    app.innerHTML = tabs('practise') + `<div class="narrow"><a class="link" href="#practise">← Practise</a><h1>${esc(sn(L[0]))}</h1>${cz(sc(L))}${(W.parts && (W.parts[partNo(L[0])] || {}).les) ? `<a class="rd" href="#lesson-${W.parts[partNo(L[0])].les}">${ic('book')}<span>The lesson: how to do this part${cz('Lekce: jak na tuhle část')}</span></a>` : ''}<p class="tot"><b>${dn.length} done</b>, ${nw.length} more to choose from</p>${nw.length ? `<a class="go" href="e/${nw[0][0]}.html?from=${W.id}">Give me a new one${cz('Dej mi nové')}</a><h2 class="wh">New</h2><section class="card xl">${(cut ? nw.slice(0, 8) : nw).map(r1).join('')}</section>${cut ? `<button class="link" data-go="more">Show all ${nw.length}</button>` : ''}` : `<p>You have done them all. Choose one to do again.</p>${cz('Všechno máš hotové. Něco si můžeš zopakovat.')}`}${dn.length ? `<h2 class="wh">Done</h2><section class="card xl">${dn.map(r1).join('')}</section>` : ''}</div>`;
  }

  /* ---------- My level ---------- */
  async function drawLevel() {
    if (!X) await wait('level'); if (location.hash !== '#level') return;
    const S = state(), P = parts(), names = Object.keys(P), dn = W.st.filter((_, i) => stGood(i)), ch = LIST.filter((p) => p.k === 'check' && isDone(p));
    app.className = 'cz-skip one';
    app.innerHTML = tabs('level') + `<div class="narrow"><h1>My level</h1>${cz('Moje úroveň')}<section class="card"><h2 class="wh">Am I at ${esc(W.lv)} now?</h2>${cz('Jsem už na této úrovni?')}<p>The level test on this site tells you. Do it whenever you want to know, and again later to see the change.</p>${cz('Řekne ti to rozřazovací test na tomto webu. Udělej si ho, kdykoli tě to zajímá.')}<a class="alt" href="level.html">Open the level test</a></section>
<section class="card"><h2 class="wh">What I can do now</h2>${cz('Co už umím')}${dn.length ? dn.map((x) => `<p class="cando">${ic('ok')}<span>I can ${esc(mine(x.can))}.${cz('Umím ' + x.canC + '.')}</span></p>`).join('') : `<p>This list grows with every ${round.toLowerCase()} you finish.</p>${cz('Seznam roste s každou dokončenou částí.')}`}</section>
<section class="card"><h2 class="wh">My results</h2>${cz('Moje výsledky')}${names.length ? names.map((n) => `<div class="it"><div><b>${esc(n)}</b><small>${pc(P[n])}% right, ${pl(P[n][2], 'exercise')}</small><span class="meter"><b style="width:${pc(P[n])}%"></b></span></div></div>`).join('') : `<p>Your results will be here after the first practice.</p>${cz('Výsledky tu budou po prvním procvičování.')}`}${ch.map((p) => { const r = res(p.l); return `<div class="it"><div><b>${title(p)}</b><small>${r ? `${r[0]} of ${r[1]} right` : 'done'}</small></div><button class="alt" data-go="go:${p.at}">Again</button></div>`; }).join('')}${names.length ? `<p class="small">From the last four weeks. Only you see this.${cz('Za poslední čtyři týdny. Vidíš to jen ty.')}</p>` : ''}</section>
${S.started ? `<p class="small"><button class="link" data-go="leave">Leave this road</button></p>` : ''}</div>`;
  }
  const mine = (t) => t.replace(/\byour\b/g, 'my').replace(/\byou (feel|need|can)\b/g, 'I $1');

  /* ---------- the card with the rule, and the end of a practice ---------- */
  const seg = (s, i) => `<div class="seg" role="img" aria-label="Step ${i + 1} of ${s.length}">${s.map((_, j) => `<i class="${j < i ? 'on' : j === i ? 'now' : ''}"></i>`).join('')}</div>`;
  /* the last step that is not an exercise marks the practice as done itself (app.js does it after an exercise). Gives the address of what comes next */
  function stepDone(at, i) {
    const s = ((get('lf-way', {}) || {})[W.id] || {}).s || [], p = by[at]; if (i < s.length - 1) return href(at, s, i + 1);
    mark(pm(p)); return `road-${W.id}.html?p=${at}&end=1`;
  }
  function drawStep(at, i) {
    const pl0 = (get('lf-way', {}) || {})[W.id], x = pl0 && pl0.p === at && pl0.s[i];
    if (x && x[0] === 'm') return drawLesson(x[1], at, i);
    if (x && x[0] === 'w') return drawWarm(x[1], at, i);
    if (x && x[0] === 't') { if (E.own(x[1])) return E.begin(x[1], E.own(x[1]).ok ? '' : 'b', at, i); const t = W.tests.find((y) => y.m[0] + y.m[1]), m = t ? t.m[0] + t.m[1] : 0, rule = [`Keep to the time${m ? `, ${m} minutes` : ''}. Play every recording twice and put your phone away.`, `Dodrž čas${m ? `, ${m} minut` : ''}. Každou nahrávku si pusť dvakrát a telefon odlož.`]; return page(`<section class="card learn"><p class="k">${W.date && W.date[0] === 'own' ? 'An official sample test' : 'A real past test'}</p><h1>${esc(title(by[at]))}</h1>${cz(titleC(by[at]))}<ul class="rules"><li>Open the official page and print the test, or write the answers on paper.${cz('Otevři oficiální stránku a test si vytiskni, nebo piš odpovědi na papír.')}</li><li>${esc(rule[0])}${cz(rule[1])}</li><li>Count your points with the official key and type them here.${cz('Spočítej si body podle oficiálního klíče a napiš je sem.')}</li></ul><div class="rowb"><a class="go" href="${esc(E.title(x[1]).u)}" target="_blank" rel="noopener">Open the official page</a><a class="alt" href="#type-${x[1]}">Type my points</a></div></section><a class="link" href="road-${W.id}.html">Later${cz('Později')}</a>`); }
    return drawCard(at, i);
  }
  /* a lesson about one part of the exam: four screens here, then an easy task and one like in the test */
  function drawLesson(id, at, i) {
    const L = W.les[id], s = at ? (get('lf-way', {}) || {})[W.id].s : null, N = 4 + (at ? 0 : 0), names = [['What the task wants', 'Co po tobě úloha chce', L.want], ['How to do it', 'Jak na to', L.how], ['Let’s do one together', 'Zkusíme jednu společně'], ['Watch out', 'Na co si dát pozor', L.trap]]; let n = 0, k = 0;
    const draw = () => {
      const c = names[n], body = c[2] ? `<ul class="rules">${c[2].map((r) => `<li>${mk(r[0])}${cz(r[1])}</li>`).join('')}</ul>` : `<div class="exs"><p>${mk(L.together)}</p></div><ol class="rules">${L.step.slice(0, k).map((r) => `<li><b>${esc(r[0])}</b><br>${mk(r[1])}${cz(r[2])}</li>`).join('')}</ol>`, more2 = !c[2] && k < L.step.length, lastOne = n === names.length - 1;
      const nx = at ? '' : L.easy || L.exam;
      page(`${s ? seg(s, i) : '<a class="link" href="#test">← My tests</a>'}<section class="card learn"><p class="k">${esc(L.n)} · ${n + 1} of ${N}</p><h1>${c[0]}</h1>${cz(c[1])}${body}<div class="rowb">${n ? '<button class="alt" data-l="b">← Back</button>' : ''}${lastOne && nx ? `<a class="go" href="e/${nx}.html?from=${W.id}">Try an easy one${cz('Zkus lehkou úlohu')}</a>` : `<button class="go" data-l="n">${more2 ? (k ? 'Next step' : 'Show the first step') : lastOne ? (at ? 'Try it' : 'Done') : 'Next'}${cz(more2 ? (k ? 'Další krok' : 'Ukaž první krok') : lastOne ? (at ? 'Vyzkoušet' : 'Hotovo') : 'Dál')}</button>`}</div></section>${s ? `<a class="link" href="road-${W.id}.html">Stop for now${cz('Pro teď končím')}</a>` : ''}`);
      if (lastOne) mark(M('les-' + id));
      app.querySelectorAll('[data-l]').forEach((b) => { b.onclick = () => { if (b.dataset.l === 'b') { n--; k = 0; } else if (more2) k++; else if (!lastOne) { n++; k = 0; } else { if (at) location.href = stepDone(at, i); else location.hash = '#test'; return; } const y = scrollY; draw(); if (more2) scrollTo(0, y); }; });
    };
    draw();
  }
  /* the warm-up: two quick questions about the test, one tap each, with the answer right away */
  function drawWarm(n, at, i) {
    const p = by[at], q = W.warm[n], s = get('lf-way', {})[W.id].s, half = W.tests[0].ls, same = W.parts.map((x, k) => k).filter((k) => half[k] === half[n]), k0 = same.indexOf(n), own = p.pt || p.L || p.k === 'weak';
    const A = { c: own ? `${pn(n)}: how do you start?` : 'How do you start?', cc: own ? `${pnC(n)}: jak začít?` : 'Jak začít?', t: q.d, o: q.s.map((t, k) => [t, k === 0]), y: q.y }, B = { c: 'Which part of the test is this?', cc: 'Která část testu to je?', t: q.d, o: [0, 1, 2].map((k) => same[(k0 + k) % same.length]).sort((a, b) => a - b).map((k) => [[pn(k), pnC(k)], k === n]), y: [`${pn(n)}: ${lcf(W.parts[n].n)}. It is worth ${W.parts[n].pt} points.`, `${pnC(n)}: ${lcf(W.parts[n].c)}. Je za ${W.parts[n].pt} bodů.`] };
    const r = (p.s + p.m) % 3, mix = (o) => o.slice(r).concat(o.slice(0, r)), Q = own ? [A] : [B, A]; A.o = mix(A.o); let j = 0;
    const draw = (hit) => {
      const c = Q[j], ok = hit != null && c.o[hit][1], end = j === Q.length - 1;
      page(`${seg(s, i)}<section class="card learn warm"><p class="k">One minute about the test</p><h1>${esc(c.c)}</h1>${cz(c.cc)}<div class="exs"><p>${esc(c.t[0])}${cz(c.t[1])}</p></div><div class="wq">${c.o.map(([t, good], x) => `<button data-w="${x}" class="${hit == null ? '' : good ? 'ok' : x === hit ? 'no' : ''}"${hit == null ? '' : ' disabled'}>${esc(t[0])}${hit == null ? '' : good ? ' ✓' : x === hit ? ' ✗' : ''}${cz(t[1])}</button>`).join('')}</div>${hit == null ? '' : `<p class="wy" role="status"><b>${ok ? 'Right.' : 'Wrong.'}</b> ${esc(c.y[0])}${cz(c.y[1])}</p><div class="rowb"><button class="go" data-n="1">${end ? 'Start the practice' : 'Next'}${cz(end ? 'Začít procvičovat' : 'Dál')}</button></div>`}</section><a class="link" href="road-${W.id}.html">Stop for now${cz('Pro teď končím')}</a>`);
      app.querySelectorAll('[data-w]').forEach((b) => { b.onclick = () => { draw(+b.dataset.w); const g = app.querySelector('[data-n]'); g.focus({ preventScroll: true }); if (g.getBoundingClientRect().bottom > innerHeight - 70) g.scrollIntoView({ block: 'center' }); }; });
      const g = app.querySelector('[data-n]'); if (g) g.onclick = () => { if (end) location.href = stepDone(at, i); else { j++; draw(); } };
    };
    draw();
  }
  function drawCard(at, i) {
    const p = by[at], pl0 = (get('lf-way', {}) || {})[W.id], s = pl0 && pl0.p === at ? pl0.s : plan(p); if (!pl0 || pl0.p !== at) { const all = get('lf-way', {}) || {}; all[W.id] = { p: at, s, on: today() }; put('lf-way', all); i = s.findIndex((x) => x[0] === 'c'); }
    if (i < 0 || !s[i] || s[i][0] !== 'c') i = s.findIndex((x) => x[0] === 'c');
    if (i < 0) { location.replace(`road-${W.id}.html`); return; }
    page(`${seg(s, i)}<section class="card learn"><p class="k">${p.k === 'gram' ? 'Learn' : p.k === 'read' ? 'Before you read' : 'Before you listen'}</p><h1>${esc(p.n)}</h1>${cz(p.c)}<ul class="rules">${p.r.map((r) => `<li>${mk(r[0])}${cz(r[1].replace(/\*/g, ''))}</li>`).join('')}</ul>${p.x.length ? `<div class="exs">${p.x.map((r) => `<p>${mk(r[0])}${cz(r[1])}</p>`).join('')}</div>` : ''}${p.t ? `<a class="rd" href="${p.t}" target="_blank" rel="noopener">${ic('book')}<span>Read the whole explanation${cz('Přečti si celé vysvětlení')}</span></a>` : ''}<div class="rowb"><a class="go" ${s[i + 1] ? `href="${href(at, s, i + 1)}"` : `href="#" data-go="fin:${at}"`}>${!s[i + 1] ? 'Done' : p.k === 'gram' || p.L ? 'Try it' : p.k === 'read' ? 'Read it' : 'Listen'}${cz(p.k === 'gram' ? 'Vyzkoušet' : p.k === 'read' ? 'Číst' : 'Poslouchat')}</a></div></section><a class="link" href="road-${W.id}.html">Stop for now${cz('Pro teď končím')}</a>`);
  }
  function drawEnd(at) {
    const S = state(), p = by[at]; if (p && p.T && E.points(p.T)) { const pt = E.points(p.T); return page(`<section class="card"><p class="k">Practice finished</p><h1>${E.own(p.T) && p.k === 'test' ? 'About ' : ''}${E.sum(pt)} of ${E.ALL} points</h1><p>${S.next ? 'The road now starts with the parts where you can gain most.' : ''}</p>${S.next ? cz('Cesta teď začne částmi, kde můžeš získat nejvíc.') : ''}${W.parts.map((x, i) => [x, i]).filter(([, i]) => E.weak().slice(0, 3).some((y) => y[0] === i)).map(([x, i]) => `<div class="it"><div><b>${pd(i)} ${esc(x.n)}</b><small>up to ${x.pt - pt[i]} more points</small><span class="meter"><b style="width:${pt[i] / x.pt * 100}%"></b></span></div></div>`).join('')}${TWO && p.T === 'check' && S.next ? `<p><b>${E.long() ? `We suggest 10 practices in every round, because ${W.pass[0]} points are needed to pass.` : 'We suggest 7 practices in every round. You are above the line already.'}</b> You can change it now or any time later.</p>${cz(E.long() ? `Doporučujeme 10 procvičování v každém kole, protože k úspěchu je potřeba ${W.pass[0]} bodů. Kdykoli to můžeš změnit.` : 'Doporučujeme 7 procvičování v každém kole, hranici už máš za sebou. Kdykoli to můžeš změnit.')}${lenBtns()}` : ''}<div id="keep"></div><div class="rowb"><a class="go" href="road-${W.id}.html">Back to my road${cz('Zpět na cestu')}</a>${S.next ? `<button class="alt" data-go="go:${S.next.at}">One more practice</button>` : ''}</div></section>`), keep(); }
    const pl0 = (get('lf-way', {}) || {})[W.id], s = (pl0 && pl0.p === at && pl0.s) || [], did = s.filter((x) => x[1] && !/^[mtw]$/.test(x[0])), wrong = did.reduce((a, x) => a + (RES[x[1]] ? RES[x[1]][1] - RES[x[1]][0] : 0), 0), nx = S.next;
    const warm = at === 'w', check = p && p.k === 'check', r = check && res(p.l), good = r && r[0] >= Math.ceil(r[1] * 0.8), over = check && stDone(p.s);
    const list = `<ul class="done3">${did.map((x) => { const q = RES[x[1]], lb = x[0] === 'l' ? (p.k === 'gram' ? 'Learn' : p.k === 'weak' ? 'Exam part' : kind(p)) : x[0] === 'u' ? p.u[0] : STEP[x[0]][0]; return `<li>${ic('ok')}<span><b>${esc(lb)}:</b> ${esc((W.x[x[1]] || name(x[1])).replace(/^(Check|Lesson): /, ''))}${q ? `<small>${q[0]} of ${q[1]} right</small>` : ''}</span></li>`; }).join('')}</ul>`;
    page(`<section class="card"><p class="k">${warm ? '5 easy minutes' : 'Practice finished'}</p><h1>${check && r ? `${r[0]} of ${r[1]} right` : warm ? 'You are back' : 'Done for today'}</h1>${cz(check && r ? '' : warm ? 'Jsi zpátky.' : 'Pro dnešek hotovo.')}${check ? `<p>${good !== false ? `${round} ${p.s + 1} is done. Now you can ${esc(W.st[p.s].can)}.` : 'You can go on. Or repeat the practices you found hard, and take the check again.'}</p>${cz(good !== false ? `Hotovo. Teď umíš ${W.st[p.s].canC}.` : 'Můžeš jít dál. Nebo si zopakuj, co ti nešlo, a zkus kontrolu znovu.')}${over ? '' : `<p>Some practices of this ${round.toLowerCase()} are still open.</p>`}` : ''}${list}${p && p.T ? `<p>You did the reading and grammar half. The listening half opens here as soon as its recordings are ready.</p>${cz('Čtení a gramatiku máš za sebou. Poslechová část se tu otevře, jakmile budou hotové nahrávky.')}` : check ? '' : `<p>${wrong ? `${wrong} ${wrong === 1 ? 'answer was' : 'answers were'} wrong. You will practise ${wrong === 1 ? 'it' : 'them'} again in a few days.` : 'Everything was right.'}</p>${cz(wrong ? 'Co bylo špatně, se ti za pár dní vrátí.' : 'Všechno bylo správně.')}`}${nx ? `<p class="nxt"><b>Next time:</b> ${esc(dot(title(nx)))}${cz('Příště: ' + dot(titleC(nx)))}</p>` : ''}<div id="keep"></div><div class="rowb"><a class="go" href="road-${W.id}.html">Back to my road${cz('Zpět na cestu')}</a>${nx ? `<button class="alt" data-go="go:${nx.at}">${warm ? 'Go to the next practice' : 'One more practice'}${cz(warm ? 'Na další procvičování' : 'Ještě jedno procvičování')}</button>` : ''}${check && !good ? `<button class="link" data-go="go:${at}">Take the check again</button>` : ''}<a class="link" href="road-${W.id}.html#practise">Do something else${cz('Něco jiného')}</a></div></section>`);
    keep();
  }
  const name = (k) => { if (X) for (const s of X.skills) { const e = s[3].find((y) => y[0] === k); if (e) return e[1]; } return 'an older exercise'; };
  /* "Keep your results": once after a practice, never for a teacher or somebody with an account, and quiet for two weeks after a no */
  function keep() {
    const host = document.getElementById('keep'); if (!host) return;
    const on = () => { if (!canOffer() || Date.now() - (+get('lf-way-keep', 0)) < 14 * 864e5) return; host.className = 'keep'; host.innerHTML = `<b>Keep your road</b>${cz('Nepřijď o svou cestu')}<p>Now it is only in this browser. A free account keeps it on every device. We want nothing for it.</p>${cz('Teď je jen v tomto prohlížeči. S účtem ji najdeš na každém zařízení. Je zdarma a nic za něj nechceme.')}<div id="wacc"></div><button class="link" data-go="nokeep">Not now</button>`; window.lfSync.mount(document.getElementById('wacc')); };
    if (window.lfSync) on(); else document.addEventListener('lfsync-ready', on, { once: true });
  }

  /* ---------- one practice, before it starts ---------- */
  const dlg = document.createElement('dialog'); dlg.className = 'waydlg'; app.after(dlg);
  function peek(at) {
    const p = by[at], dn = isDone(p), r = p.k === 'check' && res(p.l); D = days();
    dlg.innerHTML = `<p class="k">${round} ${p.s + 1} · practice ${p.j + 1}</p><h3>${esc(title(p))}</h3>${cz(titleC(p))}<ul class="done3">${planRows(p).map((x) => `<li><span><b>${x[0]}:</b> ${esc(x[1])}${cz(x[3])}</span><small>${x[2]}</small></li>`).join('')}</ul>${r ? `<p>Last result: ${r[0]} of ${r[1]}</p>` : ''}${p.t ? `<a class="rd" href="${p.t}">${ic('book')}<span>Read the explanation${cz('Přečti si vysvětlení')}</span></a>` : ''}<div class="rowb"><button class="go" data-go="go:${at}">${dn ? 'Do it again' : 'Start'}</button><button class="link" data-go="close">Close</button></div>`;
    dlg.showModal();
  }
  function leave() {
    dlg.innerHTML = `<h3>Leave this road?</h3>${cz('Odejít z této cesty?')}<p>It will not ask you to go on any more. Nothing is deleted, and you can come back whenever you want.</p>${cz('Nic se nesmaže a můžeš se kdykoli vrátit.')}<div class="rowb"><button class="alt" data-go="left">Leave it</button><button class="link" data-go="close">Stay</button></div>`; dlg.showModal();
  }

  const act = {
    fin: (a) => { location.href = stepDone(a, 1e9); },
    test: (a) => { const m = a.match(/^(.+)-([abw])$/); E.begin(m[1], m[2] === 'w' ? '' : m[2]); },
    go: (a) => load().catch(() => {}).then(() => { state(); go(a); }), p: peek, close: () => {}, today: () => route(), again: () => route(),
    more: () => { more = true; route(); more = false; },
    len: (v2) => { const y = scrollY; E.setLong(+v2); route(); scrollTo(0, y); },
    warm: () => load().catch(() => {}).then(() => { state(); const r = repeat([], 2); if (r.length) go('w', r.map((k) => ['r', k])); else act.go(state().next.at); }),
    nokeep: () => { put('lf-way-keep', Date.now()); const k = document.getElementById('keep'); k.className = ''; k.innerHTML = ''; },
    swap: (a) => { const o = get('lf-road-off', {}) || {}; others().forEach((k) => { o[k] = 1; }); put('lf-road-off', o); act.go(a); },
    leave, left: () => { const o = get('lf-road-off', {}) || {}; o[W.id] = 1; put('lf-road-off', o); location.href = 'index.html'; },
  };
  document.addEventListener('click', (e) => {
    if (e.target === dlg) return dlg.close();
    const b = e.target.closest('#way [data-go],#way [data-v],.waydlg [data-go]'); if (!b) return;
    if (b.dataset.v) { v = +b.dataset.v; drawToday(); const r = app.querySelector('.road'); if (r.getBoundingClientRect().top > innerHeight * 0.6) r.scrollIntoView({ block: 'start' }); return; }
    if (dlg.open) dlg.close();
    const [k, a] = b.dataset.go.split(':'); act[k](a);
  });
  function route() {
    if (E) E.stop();
    const q = new URLSearchParams(location.search), p = q.get('p'), h = location.hash.slice(1);
    if (!h && p && (by[p] || p === 'w')) { if (q.get('end')) return load().catch(() => {}).then(() => drawEnd(p)); if (by[p] && q.has('s')) return drawStep(p, +q.get('s')); }
    if (h === 'practise') return drawPractise(); if (h === 'level' && !E) return drawLevel(); if (E && h === 'test') { D = days(); RES = get('lf-res', {}) || {}; return E.tab(tabs('test')); } if (E && /^type-/.test(h)) return E.type(h.slice(5)); if (/^lesson-/.test(h) && W.les && W.les[h.slice(7)]) return drawLesson(h.slice(7)); if (/^list-/.test(h)) return drawList(h.slice(5));
    drawToday(); if (!X) load().then(() => { if (!location.hash || location.hash === '#today') drawToday(); }).catch(() => {});
  }
  addEventListener('hashchange', () => { if (dlg.open) dlg.close(); route(); scrollTo(0, 0); });
  document.addEventListener('lf-progress', () => { if (!dlg.open && !/[?&](s|end)=/.test(location.search)) route(); }); /* another device was further: only the overview is drawn again, never a card or a result being read */
  addEventListener('pageshow', (e) => { if (e.persisted) route(); }); /* the phone's Back button brings the old page: count again */
  route();
})();
