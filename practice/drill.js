/* Word Drill (24 Dec 2026): short rounds that drill words until they stick. Words come from the match exercises already on the site
   (English word, simple English meaning, Czech from CZ_TR) plus "My words". Each word goes up three steps in a round:
   English -> pick the Czech, Czech -> pick the English, Czech -> type the English. A wrong answer sends the word one step back.
   A word that goes through a round without a mistake climbs a bean level (1, 3, 7, 21 days); 4 beans = learned. All saved in this browser (lf-drill). */
(function () {
  function boot(root, opts) {
  opts = opts || {};
  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  function ls(k, d) { try { var v = JSON.parse(localStorage.getItem(k) || 'null'); return v == null ? d : v; } catch (e) { return d; } }
  function put(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  var EX = window.EXERCISES || {}, CZ = window.CZ_TR || {};
  var INT = [0, 1, 3, 7, 21], ROUND = 10, MAXB = 4, LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1'];
  function key(w) { return String(w || '').trim().toLowerCase(); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  /* ---- the word bank ---- */
  var bank = [], seen = {};
  function good(w) { return w && w.length >= 3 && w.length <= 28 && !/[.?!:;]$/.test(w) && w.split(' ').length <= 4 && !/^img:/.test(w); }
  Object.keys(EX).forEach(function (slug) {
    var x = EX[slug]; if (x.type !== 'match' || !x.pairs) return;
    var set = x.pack || x.title.replace(/^Meanings: /, '').split(' · ')[0];
    x.pairs.forEach(function (p) {
      var w = p[0], k = key(w), cz = CZ[w]; if (!good(w) || !cz || seen[k] || /^\s*$/.test(cz) || cz === w) return;
      seen[k] = 1; var bw = { w: w, k: k, cz: cz, d: p[1], set: set, src: set, lv: x.level || '' }; bw.set = window.lfDrillTopic ? window.lfDrillTopic(bw) : set; bank.push(bw);
    });
  });
  (window.DRILL_EXTRA || []).forEach(function (t) { t[2].forEach(function (p) { var k = key(p[0]); if (seen[k]) return; seen[k] = 1; bank.push({ w: p[0], k: k, cz: p[1], d: p[2] || '', set: t[0], src: t[0], lv: t[1] }); }); });
  function mine() {
    var a = (window.lfWords && window.lfWords.all()) || [];
    return a.filter(function (x) { return x.w && (x.cz || CZ[x.w]); }).map(function (x) { return { w: x.w, k: key(x.w), cz: x.cz || CZ[x.w], d: x.d || '', set: 'My words', lv: '' }; });
  }
  var prog = ls('lf-drill', {});
  function lvl(k) { return (prog[k] && prog[k].n) || 0; }
  function due(k) { return !prog[k] || prog[k].t <= Date.now(); }
  function save() { put('lf-drill', prog); if (window.lfSync && window.lfSync.changed) window.lfSync.changed(); }

  /* ---- start screen ---- */
  var homeShown = false;
  var query = '';
  function fold(t) { return String(t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }
  /* forgiving match: part of a word, or one typo in a longer word */
  function like(hay, t) {
    if (hay.indexOf(t) > -1) return true;
    if (t.length < 4) return false;
    return hay.split(/[^a-z0-9]+/).some(function (w) {
      if (Math.abs(w.length - t.length) > 1 || w.length < 3) return false;
      var i = 0, j = 0, d = 0;
      while (i < w.length && j < t.length) { if (w[i] === t[j]) { i++; j++; continue; } if (++d > 1) return false; if (w.length > t.length) i++; else if (w.length < t.length) j++; else { i++; j++; } }
      return d + (w.length - i) + (t.length - j) <= 1;
    });
  }
  function name(n) { return window.lfDrillName ? window.lfDrillName(n) : n; }
  var level = ls('lf-drill-level', null), state = null;
  if (level == null) { level = ''; try { var tested = localStorage.getItem('lf-level') || ''; if (LEVELS.indexOf(tested) > -1) level = tested; } catch (e) {} } /* the level test chose a level: start with its words */
  var qs = new URLSearchParams(location.search), fromEx = qs.get('e') && EX[qs.get('e')] ? qs.get('e') : '';
  /* words of one exercise: bank words that appear in its text, plus the rest of its own set */
  function exWords(slug) {
    var x = EX[slug], txt = JSON.stringify(x).toLowerCase(), set = x.pack || '', out = [];
    bank.forEach(function (b) {
      if (b.w.length < 4 && b.src !== set) return;
      var re = new RegExp('(^|[^a-z])' + b.k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '([^a-z]|$)');
      if (re.test(txt) || (set && b.src === set)) out.push(b);
    });
    return out;
  }
  function pool(set) { return bank.filter(function (b) { return (!level || b.lv === level) && (!set || b.set === set); }); }
  function beans(n, big) { var s = el('span', 'dl-beans' + (big ? ' big' : '')); for (var i = 0; i < MAXB; i++) s.append(el('i', i < n ? 'on' : '')); s.setAttribute('aria-label', n + ' of ' + MAXB + ' beans'); return s; }
  function setStats(words) { var l = 0, d = 0; words.forEach(function (w) { if (lvl(w.k) >= MAXB) l++; if (lvl(w.k) > 0 && due(w.k)) d++; }); return { learned: l, due: d }; }

  /* while a round runs the page shows only the round (menu, tabs, footer, QR hidden by CSS html.dl-focus) */
  function focus(on) {
    if (opts.words) return;
    var root = document.documentElement, was = root.classList.contains('dl-focus');
    root.classList.toggle('dl-focus', !!on);
    /* jump to the top only around a round; just opening the drill (the tab on Practice) must not move the page */
    if (on || was) try { window.scrollTo(0, 0); } catch (e) {}
  }
  function exHome() {
    focus(false);
    var x = EX[fromEx], ws = exWords(fromEx); state = null; root.innerHTML = '';
    var back = el('a', 'btn ghost backbtn', '\u2190 Back to the exercise'); back.href = 'e/' + encodeURIComponent(fromEx) + '.html'; root.append(back);
    root.append(el('p', 'sub', 'Words from "' + x.title + '"' + (ws.length ? ' (' + ws.length + ')' : '')));
    if (ws.length < 5) { root.append(el('p', '', 'This exercise has too few words with a Czech translation for a drill. You can drill words from other sets.')); var a = el('a', 'btn go', 'Open Word Drill'); a.href = 'drill.html'; root.append(a); return; }
    var go = el('button', 'btn go dl-go', 'Start a round'); go.type = 'button'; go.onclick = function () { start(ws); }; root.append(go);
    var ul = el('ul', 'dl-list'); ws.slice(0, 40).forEach(function (b) { var li = el('li'), d = el('div'); d.append(el('b', '', b.w), el('small', '', b.cz)); li.append(d, beans(lvl(b.k))); ul.append(li); }); root.append(ul);
  }
  function home() {
    if (fromEx && !state && !homeShown) { homeShown = true; return exHome(); }
    focus(false); state = null; root.innerHTML = '';
    var all = pool(), st = setStats(all);
    var hero = el('div', 'dl-hero'), ht = el('div', 'dl-hero-t');
    ht.append(el('b', '', 'Learn words that stick'), el('p', '', 'Rounds of 10 words. Every word is checked three ways, and comes back until you know it.'));
    var stp = el('ol', 'dl-steps'); ['Pick or listen', 'Spell it right', 'Write it'].forEach(function (x) { stp.append(el('li', '', x)); }); ht.append(stp);
    var chips = el('div', 'dl-chips'); chips.setAttribute('role', 'group'); chips.setAttribute('aria-label', 'Level');
    [''].concat(LEVELS).forEach(function (l) {
      var b = el('button', 'dl-chip' + (l === level ? ' on' : ''), l || 'All levels'); b.type = 'button'; b.setAttribute('aria-pressed', l === level);
      b.onclick = function () { level = l; put('lf-drill-level', l); home(); }; chips.append(b);
    });
    var main = el('div', 'dl-main');
    var t = el('div'); t.append(el('b', '', 'Today\u2019s round'), el('small', '', st.due ? st.due + ' to repeat \u00b7 ' + (all.length - st.learned) + ' still to learn' : all.length + ' words \u00b7 ' + st.learned + ' learned'));
    var go = el('button', 'btn go dl-go', 'Start a round'); go.type = 'button'; go.onclick = function () { start(all); };
    if (all.length < 5) { go.disabled = true; t.append(el('small', '', 'Not enough words at this level yet.')); }
    main.append(t, go); hero.append(ht, chips, main); root.append(hero);
    var my = mine();
    var sets = {}; pool().forEach(function (b) { (sets[b.set] = sets[b.set] || []).push(b); });
    var names = Object.keys(sets).filter(function (n) { return sets[n].length >= 5; }).sort(function (a, b) { return sets[b].length - sets[a].length; });
    if (my.length >= 5 && !level) { sets['My words'] = my; names.unshift('My words'); }
    root.append(el('h2', 'dl-h', 'Or drill one set'));
    var srow = el('div', 'dl-search'), sin = el('input'); sin.type = 'search'; sin.placeholder = 'Search a set or a word: hotel, jídlo, spacius…'; sin.autocomplete = 'off'; sin.setAttribute('aria-label', 'Search the word sets'); sin.value = query; srow.append(sin); root.append(srow);
    var found = el('div', 'dl-found'), grid = el('div', 'dl-grid'), none = el('p', 'sub');
    root.append(found, grid, none);
    function paint() {
      grid.innerHTML = ''; found.innerHTML = ''; none.textContent = '';
      var q = fold(sin.value.trim()), shown = names, hits = [];
      query = sin.value;
      if (q) {
        var qs = q.split(/\s+/).filter(Boolean);
        var wordHits = pool().concat(my).filter(function (b) { return qs.every(function (t) { return like(b.k, t) || like(fold(b.cz), t); }); });
        shown = names.filter(function (n) { var nf = fold(n + ' ' + name(n)); return qs.every(function (t) { return like(nf, t); }) || sets[n].some(function (b) { return wordHits.indexOf(b) > -1; }); });
        hits = wordHits;
      }
      if (q && hits.length >= 5) { var fb = el('button', 'btn go dl-foundgo', 'Drill the ' + hits.length + ' words matching \u201C' + sin.value.trim() + '\u201D'); fb.type = 'button'; fb.onclick = function () { start(hits); }; found.append(fb); }
      shown.forEach(function (n, ix) {
        var w = sets[n], s = setStats(w), best = w.length ? Math.round(w.reduce(function (a, x) { return a + Math.min(lvl(x.k), MAXB); }, 0) / w.length) : 0;
        var c = el('button', 'dl-set'); c.type = 'button';
        var band = el('span', 'dl-band c' + (n.length + ix) % 5); band.append(el('i', '', 'Aa'), el('em', '', String(w.length))); band.setAttribute('aria-hidden', 'true');
        var bd = el('span', 'dl-body'); bd.append(el('b', '', name(n)), el('small', '', w.length + ' words' + (s.learned ? ' \u00b7 ' + s.learned + ' learned' : '')), beans(best)); c.append(band, bd);
        c.onclick = function () { start(w); }; grid.append(c);
      });
      if (!shown.length) none.textContent = q ? 'Nothing found. Try another word, in English or Czech.' : 'No sets at this level yet. Try another level.';
    }
    sin.oninput = paint; paint();
    return;
  }

  /* ---- a round ---- */
  function start(words) {
    var dueW = shuffle(words.filter(function (w) { return lvl(w.k) > 0 && due(w.k); })), fresh = shuffle(words.filter(function (w) { return !lvl(w.k); })), rest = shuffle(words.filter(function (w) { return lvl(w.k) > 0 && !due(w.k) && lvl(w.k) < MAXB; }));
    var pick = dueW.concat(fresh, rest).slice(0, ROUND);
    if (pick.length < 5) pick = shuffle(words).slice(0, ROUND);
    focus(true);
    state = { items: pick.map(function (w) { return { w: w, step: 0, miss: false }; }), queue: [], pool: words, n: 0, wrong: 0, total: pick.length };
    state.queue = shuffle(state.items.slice());
    next();
  }
  function options(item, field) {
    var n = item.w[field].split(' ').length, len = item.w[field].length;
    var base = bank.filter(function (b) { return b.k !== item.w.k && b[field] !== item.w[field]; });
    var near = base.filter(function (b) { var m = b[field].split(' ').length; return m === n && Math.abs(b[field].length - len) <= Math.max(4, len * 0.5) && (b.lv === item.w.lv || !item.w.lv); });
    var far = base.filter(function (b) { return b[field].split(' ').length === n; });
    var seenT = {}, out = [];
    shuffle(near).concat(shuffle(far), shuffle(base)).forEach(function (o) { if (out.length < 3 && !seenT[o[field].toLowerCase()]) { seenT[o[field].toLowerCase()] = 1; out.push(o); } });
    return shuffle(out.concat([item.w]));
  }
  function bar() {
    var done = state.items.filter(function (i) { return i.step >= 3; }).length, b = el('div', 'dl-bar'), f = el('i'); f.style.width = Math.round(100 * (state.items.reduce(function (a, i) { return a + Math.min(i.step, 3); }, 0)) / (3 * state.total)) + '%';
    b.append(f); b.setAttribute('role', 'progressbar'); b.setAttribute('aria-valuenow', done); b.setAttribute('aria-valuemax', state.total); b.setAttribute('aria-label', done + ' of ' + state.total + ' words done');
    var top = el('div', 'dl-top'); top.append(b);
    if (!opts.words) { var q = el('a', 'dl-quit', 'Stop'); q.href = '#'; q.onclick = function (e) { e.preventDefault(); home(); }; top.append(q); }
    return top;
  }
  function advance(item, ok, tap) {
    if (ok) item.step++; else { item.miss = true; state.wrong++; item.step = Math.max(0, item.step - 1); }
    if (item.step < 3) { var pos = ok ? 3 + Math.floor(Math.random() * 3) : 2 + Math.floor(Math.random() * 2); state.queue.splice(Math.min(pos, state.queue.length), 0, item); }
    else { var p = prog[item.w.k] || { n: 0, t: 0 }; p.n = item.miss ? Math.max(1, (p.n || 1) - 1) : Math.min((p.n || 0) + 1, MAXB); p.t = Date.now() + INT[p.n] * 864e5; p.u = Math.floor(Date.now() / 1000); prog[item.w.k] = p; save(); }
  }
  /* ---- exercise types (variants) ----
     step 0 (recognise): en>cz pick | listen>cz pick
     step 1 (recall):    cz>en pick | spelling pick (which spelling is right)
     step 2 (produce):   cz>en type | missing letters | listen and write */
  var CAN_SPEAK = true;
  /* recorded voice (practice/audio/words/<slug>.mp3, made with tools/audio/build_words.py); the browser voice only if the recording is missing */
  var VOICE = null;
  function wslug(w) { return String(w).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  function speakBrowser(t) { try { speechSynthesis.cancel(); var u = new SpeechSynthesisUtterance(t); u.lang = 'en-GB'; u.rate = 0.85; speechSynthesis.speak(u); } catch (e) {} }
  function speak(t) {
    try {
      if (VOICE) VOICE.pause(); VOICE = new Audio(new URL('audio/words/' + wslug(t) + '.mp3', document.baseURI.replace(/\/e\/[^\/]*$/, '/')).href);
      VOICE.onerror = function () { speakBrowser(t); };
      var pr = VOICE.play(); if (pr && pr.catch) pr.catch(function () { if (VOICE && VOICE.error) speakBrowser(t); });
    } catch (e) { speakBrowser(t); }
  }
  var VARS = [['pick-cz', 'pick-cz'].concat(CAN_SPEAK ? ['listen-cz'] : []), ['pick-en', 'spell-pick'], ['type'].concat(['gaps', 'gaps'], CAN_SPEAK ? ['listen-type'] : [])];
  function misspell(w) {
    var out = {}, L = w.split(''), tries = 0, v = 'aeiou';
    function add(x) { if (x && x !== w && x.toLowerCase() !== w.toLowerCase()) out[x] = 1; }
    while (Object.keys(out).length < 6 && tries++ < 40) {
      var c = L.slice(), i = Math.floor(Math.random() * c.length), m = Math.floor(Math.random() * 4);
      if (m === 0 && i < c.length - 1 && c[i] !== c[i + 1] && /[a-z]/i.test(c[i] + c[i + 1])) { var t = c[i]; c[i] = c[i + 1]; c[i + 1] = t; }
      else if (m === 1 && /[a-z]/i.test(c[i])) c.splice(i, 0, c[i]);
      else if (m === 2 && c.length > 4 && /[a-z]/i.test(c[i])) c.splice(i, 1);
      else if (m === 3 && v.indexOf(c[i].toLowerCase()) > -1) c[i] = v.charAt(Math.floor(Math.random() * 5));
      else continue;
      add(c.join(''));
    }
    return shuffle(Object.keys(out)).slice(0, 3);
  }
  function gapsOf(w) {
    var idx = [], out = w.split('');
    out.forEach(function (c, i) { if (/[a-z]/i.test(c) && i > 0) idx.push(i); });
    shuffle(idx).slice(0, Math.max(1, Math.round(idx.length * 0.45))).forEach(function (i) { out[i] = '_'; });
    return out.map(function (c) { return c === ' ' ? '  ' : c; }).join(' ');
  }
  var norm = function (s) { return key(s).replace(/[’']/g, "'").replace(/^(to|a|an|the)\s+/, '').replace(/\s+/g, ' '); };

  function next() {
    root.innerHTML = '';
    if (!state.queue.length) return finish();
    var item = state.queue.shift(), w = item.w, st = item.step, box = el('div', 'dl-q');
    var kinds = VARS[st], kind = kinds[Math.floor(Math.random() * kinds.length)];
    root.append(bar(), box);
    var labels = { 'pick-cz': 'Pick the Czech', 'listen-cz': 'Listen, pick the Czech', 'pick-en': 'Pick the English', 'spell-pick': 'Which spelling is right?', type: 'Type the English', gaps: 'Fill in the missing letters', 'listen-type': 'Listen and write' };
    box.append(el('p', 'dl-step', labels[kind]));
    var prompt = el('div', 'dl-prompt'), pb;
    if (kind === 'pick-cz') { pb = el('b', '', w.w); pb.lang = 'en'; prompt.append(pb); }
    else if (kind === 'listen-cz' || kind === 'listen-type') {
      var sp = el('button', 'dl-speak', 'Play the word'); sp.type = 'button'; sp.onclick = function () { speak(w.w); }; prompt.append(sp);
      setTimeout(function () { speak(w.w); }, 250);
    } else { pb = el('b', '', w.cz); pb.lang = 'cs'; prompt.append(pb); }
    if (kind === 'gaps') { var g = el('p', 'dl-gaps', gapsOf(w.w)); g.lang = 'en'; prompt.append(g); }
    if (kind === 'type' && w.d) prompt.append(el('small', '', w.d));
    box.append(prompt);
    var fb = el('div', 'dl-fb'); fb.setAttribute('aria-live', 'polite');
    var cont = el('button', 'btn go dl-next', 'Continue'); cont.type = 'button'; cont.hidden = true;
    function reveal(ok, answerText) {
      fb.textContent = ok ? 'Right.' : 'Wrong. The answer is "' + answerText + '".' + (kind === 'listen-cz' ? ' You heard: ' + w.w + '.' : ''); fb.className = 'dl-fb ' + (ok ? 'ok' : 'no');
      advance(item, ok);
      if (ok) setTimeout(function () { if (state && !cont.hidden) cont.click(); }, 650);
      cont.hidden = false; cont.onclick = function () { cont.onclick = null; next(); };
      try { cont.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (e) {}
    }
    if (kind === 'pick-cz' || kind === 'listen-cz' || kind === 'pick-en' || kind === 'spell-pick') {
      var opts, label, correct;
      if (kind === 'spell-pick') { correct = w.w; opts = shuffle(misspell(w.w).concat([w.w])).map(function (t) { return { k: t === w.w ? w.k : 'x' + t, t: t }; }); }
      else { var field = (kind === 'pick-en') ? 'w' : 'cz'; correct = w[field]; opts = options(item, field).map(function (o) { return { k: o.k, t: o[field] }; }); }
      var list = el('div', 'dl-opts'), locked = false, lang = (kind === 'pick-en' || kind === 'spell-pick') ? 'en' : 'cs';
      opts.forEach(function (o, i) {
        var b = el('button', 'dl-opt'); b.type = 'button'; b.lang = lang; b.append(el('span', 'dl-k', String(i + 1)), el('span', 'dl-t', o.t));
        b.onclick = function () {
          if (locked) return; locked = true; var ok = o.k === w.k;
          b.classList.add(ok ? 'ok' : 'no'); if (!ok) [].forEach.call(list.children, function (c, j) { if (opts[j].k === w.k) c.classList.add('ok'); });
          [].forEach.call(list.children, function (c) { c.disabled = true; }); reveal(ok, correct);
        };
        list.append(b);
      });
      box.append(list, fb, cont);
      state.key = function (e) { var n = +e.key; if (n >= 1 && n <= opts.length && !locked) list.children[n - 1].click(); else if (e.key === 'Enter' && !cont.hidden) cont.click(); };
    } else {
      var f = el('form', 'dl-type'), inp = el('input'), sb = el('button', 'btn go', 'Check'); inp.type = 'text'; inp.autocomplete = 'off'; inp.autocapitalize = 'off'; inp.spellcheck = false; inp.setAttribute('aria-label', 'English word'); inp.placeholder = kind === 'gaps' ? 'The whole word' : w.w.charAt(0) + '…'; inp.lang = 'en'; sb.type = 'submit';
      f.onsubmit = function (e) {
        e.preventDefault(); if (inp.disabled) return;
        var ok = norm(inp.value) === norm(w.w); inp.disabled = true; sb.hidden = true; inp.classList.add(ok ? 'ok' : 'no'); reveal(ok, w.w);
      };
      f.append(inp, sb); box.append(f, fb, cont); state.key = function (e) { if (e.key === 'Enter' && !cont.hidden) { e.preventDefault(); cont.click(); } };
      if (kind !== 'listen-type') setTimeout(function () { try { inp.focus({ preventScroll: true }); } catch (e) {} }, 50);
    }
  }
  document.addEventListener('keydown', function (e) { if (state && state.key && !/INPUT/.test((e.target || {}).tagName || '')) state.key(e); });

  function finish() {
    var s = state, clean = s.items.filter(function (i) { return !i.miss; }).length; state = null; root.innerHTML = '';
    if (opts.onFinish) { opts.onFinish({ right: clean, total: s.total, wrong: s.total - clean }); return; }
    if (window.lfProgress) window.lfProgress.done('drill', { total: s.total, wrong: 0 });
    var box = el('div', 'dl-end'); box.append(el('h2', '', clean === s.total ? 'Clean round.' : 'Round done.'), el('p', 'sub', clean + ' of ' + s.total + ' words with no mistake. ' + (s.total - clean ? 'The others come back sooner.' : 'They come back later and later.')));
    var ul = el('ul', 'dl-list'); s.items.forEach(function (i) { var li = el('li'), d = el('div'); d.append(el('b', '', i.w.w), el('small', '', i.w.cz)); li.append(d, beans(lvl(i.w.k))); ul.append(li); });
    var again = el('button', 'btn go', 'Another round'); again.type = 'button'; again.onclick = function () { start(s.pool); };
    var back = el('button', 'rvbtn', 'All sets'); back.type = 'button'; back.onclick = function () { if (fromEx) { homeShown = false; } home(); };
    var row = el('div', 'dl-endrow'); row.append(again, back); box.append(ul, row); root.append(box);
  }
  if (opts.words) start(opts.words.map(function (x) { return { w: x[0], k: key(x[0]), cz: x[1], d: x[2] || '', set: opts.set || '', lv: opts.level || '' }; })); else home();
  }
  window.lfDrill = { mount: boot };
  var r0 = document.getElementById('dlapp'); if (r0) boot(r0, {});
})();
