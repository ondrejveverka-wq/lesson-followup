/* Like / dislike with public counts (17 Dec 2026). window.lfLike(key, title) returns a small row with two pill buttons and a count on each.
   One vote per browser (a random id kept in this browser), stored on the teacher server (teacher-worker, table "likes").
   If the server can't be reached, the buttons still work for you and the counts are simply hidden. */
(function () {
  if (window.lfLike) return;
  var API = "https://lessonfollowup-teachers.onrejveverka.workers.dev";
  var LIVE = /(^|\.)lessonfollowup\.com$/.test(location.hostname);
  var vid = "";
  try { vid = localStorage.getItem("lf-vid"); if (!vid) { vid = (crypto.randomUUID ? crypto.randomUUID() : String(Math.random()).slice(2) + Date.now()).replace(/-/g, ""); localStorage.setItem("lf-vid", vid); } } catch (e) { vid = "x" + String(Math.random()).slice(2); }
  var counts = null, waiting = [];
  if (LIVE) fetch(API + "/likes").then(function (r) { return r.json(); }).then(function (j) { counts = j; waiting.splice(0).forEach(function (f) { f(); }); }).catch(function () {});
  /* Anonymous usage counts: window.lfUse(key, "open" | "done"). Once per browser tab per key (so reloads do not inflate). */
  function lfUseHeaders() { var h = { "Content-Type": "application/json" }; try { var s = JSON.parse(localStorage.getItem("lf-teacher") || "null"); if (s && s.token) h.Authorization = "Bearer " + s.token; } catch (e) {} return h; }
  window.lfUse = function (key, t) {
    /* recently used shelf (25 Dec 2026): the last 24 exercises opened in this browser */
    if (t === "open" && /^ex-/.test(key)) { try { var rc = JSON.parse(localStorage.getItem("lf-recent") || "[]").filter(function (x) { return x !== key; }); rc.unshift(key); localStorage.setItem("lf-recent", JSON.stringify(rc.slice(0, 24))); } catch (e) {} }
    if (!LIVE) return;
    try { var sk = "lf-use-" + t + "-" + key; if (sessionStorage.getItem(sk)) return; sessionStorage.setItem(sk, "1"); } catch (e) {}
    try { fetch(API + "/use", { method: "POST", headers: lfUseHeaders(), body: JSON.stringify({ k: key, t: t }), keepalive: true }).catch(function () {}); } catch (e) {}
  };
  window.lfLike = function (key, title) {
    var k = "lf-like-" + key, cur = "", base = { l: 0, d: 0 };
    try { cur = localStorage.getItem(k) || ""; } catch (e) {}
    var row = document.createElement("span"); row.className = "lfl";
    function mk(v, label) {
      var b = document.createElement("button"); b.type = "button"; b.className = "lfl-b lfl-" + v;
      b.innerHTML = '<span class="lfl-i"></span><span class="lfl-t">' + label + '</span><span class="lfl-n" hidden></span>';
      b.setAttribute("aria-label", (v === "like" ? "I like this: " : "I don't like this: ") + title);
      b.onclick = function (e) {
        e.preventDefault(); e.stopPropagation();
        if (cur === v) return;
        var was = cur; cur = v;
        if (counts) { /* show my own vote straight away */
          var c = counts[key] = counts[key] || { l: 0, d: 0 };
          if (was) c[was === "like" ? "l" : "d"]--; c[v === "like" ? "l" : "d"]++;
        }
        paint();
        try { localStorage.setItem(k, v); } catch (x) {}
        if (LIVE) fetch(API + "/likes", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ k: key, vid: vid, v: v === "like" ? 1 : -1 }) }).catch(function () {});
      };
      return b;
    }
    var up = mk("like", "Like"), dn = mk("dislike", "Dislike");
    function paint() {
      up.setAttribute("aria-pressed", cur === "like"); dn.setAttribute("aria-pressed", cur === "dislike");
      var c = counts && counts[key] || null;
      [[up, c ? c.l : 0], [dn, c ? c.d : 0]].forEach(function (x) { var n = x[0].querySelector(".lfl-n"); n.hidden = !counts; n.textContent = x[1] > 0 ? x[1] : "0"; });
    }
    var use = document.createElement("span"); use.className = "lfl-u"; use.hidden = true;
    function paintUse() {
      var c = counts && counts[key], f = /^ex-/.test(key); /* lessons only count opens: "finished" is not defined for them */
      if (!c) { use.hidden = true; return; }
      use.hidden = false;
      use.textContent = (c.u || 0) + (c.u === 1 ? " play" : " plays") + (f ? " · " + (c.f || 0) + " finished" : "");
    }
    var paintLikes = paint; paint = function () { paintLikes(); paintUse(); };
    paint(); if (LIVE && !counts) waiting.push(paint);
    row.append(up, dn, use);
    row.addEventListener("click", function (e) { e.stopPropagation(); });
    return row;
  };
})();
/* Exercise engine. Each exercise type is one function: (exercise, stage, helpers) */
const $ = (s, r = document) => r.querySelector(s);
const el = (tag, cls, text) => {
  const e = document.createElement(tag);
  if (cls) { e.className = cls; if (/(^| )(czline|howto-cz)( |$)/.test(cls)) e.lang = 'cs'; } /* a screen reader reads it in Czech */
  if (text != null) e.textContent = text;
  return e;
};
const shuffle = (a) => {
  a = a.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = (Math.random() * (i + 1)) | 0;
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
/* Pictures: a text starting with "img:" shows a photo (img/<name>.jpg, or embedded data in the single-file build). */
const picSrc = (name) => (window.IMG && window.IMG[name]) || (name.includes('.') ? `img/${name}` : `img/${name}.jpg`);
const setContent = (node, text, cls) => {
  if (typeof text === 'string' && text.startsWith('img:')) {
    const i = document.createElement('img');
    i.src = picSrc(text.slice(4));
    i.alt = '';
    i.className = cls || 'pic';
    node.textContent = '';
    node.append(i);
  } else node.textContent = text;
};
const norm = (s) => s.trim().toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, ' ');

const TYPES = {
  quiz: 'Multiple choice',
  gap: 'Gap fill',
  match: 'Matching',
  flip: 'Flip cards',
  wheel: 'Spin the wheel',
  sort: 'Sorting',
  order: 'Word order',
  memory: 'Memory',
  speak: 'Speaking',
  circle: 'Choose the right form',
  write: 'Write the sentence',
  dialogue: 'Conversation',
  listen: 'Listening',
  spell: 'Listen and write',
  drill: 'Word Drill',
  story: 'Reading',
  lessonex: 'From a lesson',
  lesson: 'Whole lesson',
};

const CARD_ICON = { quiz: 'quiz', gap: 'gap', match: 'match', flip: 'flip', wheel: 'wheel', sort: 'sort', order: 'order', memory: 'memory', speak: 'speak', circle: 'circle', write: 'write', dialogue: 'speak', listen: 'listen', spell: 'abc', drill: 'flip', story: 'book', lessonex: 'doc', lesson: 'tablet' };
/* Czech help (22 Dec 2026 preview): window.CZ_TR (cz-tr.js) maps an English question/sentence/option to its Czech; shown only when the Czech help switch is on (.czline is hidden otherwise, see brand.css) */
const czLine = (t) => { const c = window.CZ_TR && window.CZ_TR[t]; return c ? el('p', 'czline', c) : null; };
/* Why-explanations (26 Dec 2026): an item's `explain` (own, or from window.EXPLAIN via applyWhy) shown with its Czech line */
const setHint = (p, text, czKey) => { p.textContent = text || ''; const c = czKey && window.CZ_TR && window.CZ_TR[czKey]; if (c) p.append(el('span', 'czline', c)); };
const whyEl = (txt) => { const p = el('p', 'hint'); setHint(p, txt, txt); return p; };
/* 28 Dec 2026: every exercise type gives a reason. Place of a line: number = item, g1 = grammar item of a story, d1 = gap of a conversation, c1 = box of a sorting exercise, * = the whole exercise (matching) */
function applyWhy(slug, ex) {
  const W = window.EXPLAIN && window.EXPLAIN[slug]; if (!W) return;
  window.CZ_TR = window.CZ_TR || {};
  W.forEach(([at, en, cz]) => {
    if (cz) window.CZ_TR[en] = cz;
    [].concat(at).forEach((i) => {
      const k = String(i)[0], n = Number(String(i).slice(1));
      if (k === '*') ex.why = en;
      else if (k === 'd' || k === 'c') (ex.whys = ex.whys || {})[i] = en;
      else { const it = k === 'g' ? ex.grammar && ex.grammar.items[n] : (ex.items || [])[i]; if (it && !it.explain) it.explain = en; }
    });
  });
}
/* the reason under one question of a list (listening, story); it stays when the question is fixed */
const liWhy = (li, it) => { if (it.explain && !li.querySelector('.liwhy')) { const p = whyEl(it.explain); p.classList.add('liwhy'); li.append(p); } };
const czAdd = (card, t) => { const l = czLine(t); if (l) card.append(l); };
const czSub = (b, t) => { const c = window.CZ_TR && window.CZ_TR[t]; if (c) b.append(el('span', 'czline czopt', c)); };
/* 27 Dec 2026: Czech help must not solve the task: no Czech on a pair whose other half is Czech, and only once when both halves have the same Czech */
const isCz = (t) => /[ěščřžýůťďň]/i.test(t) || (/[áíéúó]/i.test(t) && !/caf[ée]|fianc/i.test(t));
const givesAway = (a, b) => isCz(a) || isCz(b) || [[a, b], [b, a]].some(([x, y]) => { const c = window.CZ_TR && window.CZ_TR[x]; return c && norm(c) === norm(String(y)); });
const sameCz = (a, b) => { const T = window.CZ_TR || {}; return !!T[a] && !!T[b] && T[a] === T[b]; };
const tx = (t) => (String(t).startsWith('img:') ? '(picture)' : String(t));
/* 1 Jan 2027: a picture as an answer in a listening, "pic:1f511 a key" (file in img/tw, then its name for results and screen readers) */
const picOpt = (t) => { const m = /^pic:(\S+) (.+)$/.exec(String(t)); return m ? { src: 'img/tw/' + m[1] + '.svg', name: m[2] } : null; };
const optName = (t) => { const p = picOpt(t); return p ? p.name : t; };

/* ---------- MATCHING: tap two tiles that belong together ---------- */
function runMatch(ex, stage, h) {
  /* the first half of each pair stands on the left, what it goes with on the right, so nobody has to work out which is which (1 Jan 2027) */
  const left = shuffle(ex.pairs.map(([a, b], i) => ({ t: a, i, cz: !givesAway(a, b) })));
  const right = shuffle(ex.pairs.map(([a, b], i) => ({ t: b, i, cz: !givesAway(a, b) && !sameCz(a, b) })));
  const cards = left.flatMap((c, n) => [c, right[n]]);
  const grid = el('div', 'grid sides');
  let sel = null, found = 0, tries = 0;
  const missed = new Set(); /* pairs that had a wrong try: they don't count as right (test 10 Dec). Only the pair that was picked first, else one mistake costs two points */
  const why = el('p', 'hint tilewhy'); why.setAttribute('role', 'status');
  /* the reason for a wrong pair: the rule of the exercise, else what the first card goes with (words have no rule, only a meaning) */
  const wrongPair = (t, i) => {
    if (ex.why) { setHint(why, 'Wrong. ' + ex.why, ex.why); return; }
    const other = ex.pairs[i].find((x) => x !== t) || '', pic = (x) => String(x).startsWith('img:');
    why.textContent = pic(other) ? 'Wrong. Look at the pictures again.' : pic(t) ? `Wrong. The picture shows: ${tx(other)}` : `Wrong. "${tx(t)}" goes with "${tx(other)}".`;
  };
  h.progress(0, ex.pairs.length);
  cards.forEach((c) => {
    const b = el('button', 'tile');
    setContent(b, c.t, 'tilepic');
    if (c.cz) czSub(b, c.t);
    if (c.t.startsWith('img:')) b.classList.add('hasimg');
    b.onclick = () => {
      if (b.classList.contains('done')) return;
      if (sel && sel.b === b) { b.classList.remove('sel'); sel = null; return; }
      if (!sel) { sel = { c, b }; b.classList.add('sel'); return; }
      tries++;
      const first = sel;
      sel = null;
      if (first.c.i === c.i) {
        first.b.classList.remove('sel');
        first.b.classList.add('done');
        b.classList.add('done');
        why.textContent = '';
        found++;
        h.progress(found, ex.pairs.length);
        if (found === ex.pairs.length) h.finish(`${found} pairs in ${tries} tries.`, tries <= found + 2, { right: ex.pairs.length - missed.size, total: ex.pairs.length, wrong: tries - found });
      } else {
        missed.add(first.c.i);
        h.miss(`"${tx(first.c.t)}" + "${tx(c.t)}" is not a pair. Right: "${tx(first.c.t)}" = "${tx(ex.pairs[first.c.i].find((x) => x !== first.c.t))}"`);
        wrongPair(first.c.t, first.c.i);
        first.b.classList.remove('sel');
        [first.b, b].forEach((x) => {
          x.classList.add('shake');
          setTimeout(() => x.classList.remove('shake'), 450);
        });
      }
    };
    grid.append(b);
  });
  stage.append(why, grid);
}

/* ---------- STEPS: one sentence at a time, with Back ----------
   Each sentence keeps its last result. Back opens the sentence before; you can do it again.
   A sentence you already did also has "Skip →", so you don't have to do the rest again. */
function steps(items, h, msg, render) {
  const res = [];
  let n = 0;
  const go = (k) => {
    n = k;
    if (n === items.length) {
      const score = res.filter((r) => r && r.ok).length;
      res.forEach((r) => { if (r && r.miss) h.miss(r.miss); });
      h.progress(n, items.length);
      h.finish(msg(score, items.length), score >= items.length * 0.7, { right: score, total: items.length, wrong: items.length - score });
      return;
    }
    h.progress(n, items.length);
    [n + 1, n + 2].forEach((k) => { const nx = items[k]; if (nx && nx.img && typeof nx.img === 'string') { const im = new Image(); im.src = picSrc(nx.img); } });
    render(n, {
      last: n === items.length - 1,
      before: res[n],
      record: (ok, miss) => { res[n] = { ok, miss }; },
      next: () => go(n + 1),
      nav: () => {
        const r = el('div', 'stepnav');
        const back = el('button', 'btn ghost', '← Back');
        back.title = 'Go to the sentence before';
        back.disabled = n === 0;
        back.onclick = () => go(n - 1);
        r.append(back, el('span', 'stepno', `${n + 1} / ${items.length}`));
        r.append(helpBtn(items[n], r));
        if (res[n]) {
          const skip = el('button', 'btn ghost', n === items.length - 1 ? 'Finish →' : 'Skip →');
          skip.title = 'You did this one already. Keep your answer and go on.';
          skip.onclick = () => go(n + 1);
          r.append(skip);
          r.answered = () => skip.replaceWith(el('span', 'stepsp'));
        } else { r.append(el('span', 'stepsp')); r.answered = () => {}; }
        return r;
      },
    });
  };
  go(0);
}
/* Help (22 Dec 2026): the item's own hint, else a nudge made from the answer; in a quiz it also crosses out one wrong option */
function helpBtn(it, nav) {
  const b = el('button', 'btn ghost helpbtn', 'Help'); b.type = 'button';
  b.title = 'A hint for this one';
  if (window.EX_HID) return el('span', 'stepsp'); /* no help in a check */
  let step = 0, out = null;
  b.onclick = () => {
    const card = nav.parentNode; if (!card) return;
    if (!out) { out = el('p', 'hint helpout'); card.insertBefore(out, nav); }
    const ans = [].concat(it.answer != null && typeof it.answer !== 'number' ? it.answer : (it.text ? [] : []))[0];
    const lines = [];
    if (it.hint) lines.push(String(it.hint).replace(/^Hint:\s*/, ''));
    if (typeof ans === 'string' && ans) { const w = ans.trim().split(/\s+/); /* a sentence: its first words help, a count of 34 letters does not (1 Jan 2027) */
      lines.push(w.length > 2 ? `It starts with "${w.slice(0, 2).join(' ')} …" and has ${w.length} words.` : `It starts with "${ans[0]}" and has ${ans.replace(/\s/g, '').length} letters.`); }
    if (it.options && typeof it.answer === 'number') {
      const opts = [...card.querySelectorAll('.opts .opt')].filter((x) => !x.disabled && x.textContent !== it.options[it.answer]);
      if (opts.length > 1 && step === 0) { const x = opts[Math.floor(Math.random() * opts.length)]; x.disabled = true; x.classList.add('crossed'); lines.push('One wrong answer is crossed out.'); }
      else if (!lines.length) lines.push('Read it slowly. Which one sounds natural?');
    }
    if (it.explain && step > 0 && !(it.options && typeof it.answer === 'number')) lines.push(it.explain);
    if (!lines.length) lines.push('Read the sentence slowly and think about who does the action and when.');
    out.textContent = lines[Math.min(step, lines.length - 1)] ? lines.slice(0, step + 1).join(' ') : lines.join(' ');
    step++;
  };
  return b;
}
/* Space / Enter on a focused button or link belongs to that button, not to the page's shortcut (27 Dec 2026) */
const onControl = (e, own) => { const c = e.target.closest && e.target.closest('button,a,summary,select,textarea,input'); return !!c && !(own && own.contains(c)); };
const doneBefore = (card, r) => { if (r) card.append(el('p', 'donebefore', r.ok ? '✓ You did this one right. Do it again, or press Skip.' : 'You did this one before. Try it again, or press Skip.')); };

/* ---------- QUIZ: one question at a time ---------- */
function runQuiz(ex, stage, h) {
  const items = ex.shuffle === false ? ex.items : shuffle(ex.items);
  steps(items, h, (s, t) => `${s} / ${t} correct.`, (n, st) => {
    stage.innerHTML = '';
    const it = items[n];
    const card = el('div', 'card');
    doneBefore(card, st.before);
    if (it.img) card.append(Object.assign(el('img', 'pic'), { src: picSrc(it.img), alt: '' }));
    card.append(el('p', 'q', it.q));
    czAdd(card, it.q);
    const opts = el('div', 'opts');
    const order = shuffle(it.options.map((o, i) => ({ o, i })));
    order.forEach(({ o, i }) => {
      const b = el('button', 'opt', o);
      const oc = window.CZ_TR && window.CZ_TR[o]; if (oc) b.append(el('span', 'czline czopt', oc));
      b.onclick = () => {
        opts.querySelectorAll('button').forEach((x) => (x.disabled = true));
        const right = i === it.answer;
        st.record(right, right ? null : `${tx(it.q)} · You: ${tx(o)} · Right: ${tx(it.options[it.answer])}`);
        b.classList.add(right ? 'ok' : 'bad');
        if (!right) opts.children[order.findIndex((x) => x.i === it.answer)].classList.add('ok');
        if (it.explain) card.insertBefore(whyEl(it.explain), navr);
        const next = el('div', 'row');
        const nb = el('button', 'btn go', st.last ? 'Finish' : 'Next →');
        nb.onclick = st.next;
        next.append(nb);
        card.insertBefore(next, navr);
        navr.answered();
        nb.focus();
      };
      opts.append(b);
    });
    card.append(opts);
    const navr = st.nav();
    card.append(navr);
    stage.append(card);
  });
}

/* ---------- GAP FILL: type the missing word ---------- */
function runGap(ex, stage, h) {
  const items = ex.shuffle === false ? ex.items : shuffle(ex.items);
  steps(items, h, (s, t) => `${s} / ${t} right first time.`, (n, st) => {
    stage.innerHTML = '';
    const it = items[n];
    const answers = [].concat(it.answer);
    const [pre, post = ''] = it.text.split('___');
    const card = el('div', 'card');
    doneBefore(card, st.before);
    if (it.img) card.append(Object.assign(el('img', 'pic'), { src: picSrc(it.img), alt: '' }));
    const q = el('p', 'q');
    const inp = el('input', 'gapin');
    inp.autocomplete = 'off';
    inp.setAttribute('aria-label', 'Missing word');
    inp.autocapitalize = 'off';
    inp.spellcheck = false;
    inp.style.width = Math.max(6, Math.max(...answers.map((a) => a.length)) + 2) + 'ch';
    q.append(pre, inp, post);
    const hint = el('p', 'hint', it.hint ? `Hint: ${it.hint}` : ''); if (it.hint && window.CZ_TR && CZ_TR[it.hint]) hint.append(el('span', 'czline', CZ_TR[it.hint]));
    card.append(q);
    czAdd(card, it.text);
    card.append(hint);
    const row = el('div', 'row');
    const check = el('button', 'btn', 'Check');
    const reveal = el('button', 'btn ghost', 'Show answer');
    reveal.style.display = 'none';
    row.append(check, reveal);
    card.append(row);
    const navr = st.nav();
    card.append(navr);
    let wrong = 0, locked = false;
    const tried = [];
    const done = (ok) => {
      locked = true;
      st.record(ok, tried.length ? `${it.text} · You: ${tried.join(', ')} · Right: ${answers[0]}` : null);
      row.innerHTML = '';
      const nb = el('button', 'btn go', st.last ? 'Finish' : 'Next →');
      nb.onclick = st.next;
      row.append(nb);
      navr.answered();
      nb.focus();
    };
    check.onclick = () => {
      if (locked) return;
      if (!inp.value.trim()) { hint.textContent = (it.hint ? 'Hint: ' + it.hint + ' · ' : '') + 'Type the missing word first.'; inp.focus(); return; }
      if (answers.some((a) => norm(a) === norm(inp.value))) {
        inp.classList.remove('bad'); inp.classList.add('ok'); inp.disabled = true;
        setHint(hint, it.explain || '✓', it.explain);
        done(wrong === 0);
      } else {
        wrong++; tried.push(inp.value.trim());
        inp.classList.remove('bad'); void inp.offsetWidth; inp.classList.add('bad');
        if (wrong >= 2) reveal.style.display = '';
        if (it.explain) setHint(hint, 'Wrong. ' + it.explain, it.explain);
        inp.select();
      }
    };
    reveal.onclick = () => {
      inp.value = answers[0]; inp.disabled = true; inp.classList.add('ok');
      setHint(hint, it.explain || it.hint || '', it.explain || it.hint); /* a hint that is the definition stays */
      done(false);
    };
    inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); if (!locked) check.click(); else row.querySelector('.go') && row.querySelector('.go').click(); } });
    stage.append(card);
    inp.focus();
  });
}

/* ---------- CIRCLE: pick the right form inside the sentence. Text: "I {haven't finished|didn't finish} it." (first = right) ---------- */
function runCircle(ex, stage, h) {
  const items = ex.shuffle === false ? ex.items : shuffle(ex.items);
  steps(items, h, (s, t) => `${s} / ${t} correct.`, (n, st) => {
    stage.innerHTML = '';
    const it = items[n];
    const m = it.text.match(/^([\s\S]*?)\{([^}]*)\}([\s\S]*)$/);
    const opts = m[2].split('|'), right = opts[0];
    const card = el('div', 'card');
    doneBefore(card, st.before);
    if (it.img) card.append(Object.assign(el('img', 'pic'), { src: picSrc(it.img), alt: '' }));
    const q = el('p', 'q circleq');
    const box = el('span', 'circbox');
    let done = false;
    shuffle(opts).forEach((o) => {
      const b = el('button', 'circ', o);
      b.onclick = () => {
        if (done) return;
        done = true;
        const ok = o === right;
        st.record(ok, ok ? null : `${m[1]}[${o}]${m[3]} · Right: ${right}`.replace(/\s+/g, ' ').trim());
        box.querySelectorAll('button').forEach((x) => { x.disabled = true; if (x.textContent === right) x.classList.add('ok'); });
        if (!ok) b.classList.add('bad');
        if (it.explain) card.insertBefore(whyEl(it.explain), navr);
        if (it.ask) card.insertBefore(el('p', 'askq', '' + it.ask), navr);
        const row = el('div', 'row');
        const nb = el('button', 'btn go', st.last ? 'Finish' : 'Next →');
        nb.onclick = st.next;
        row.append(nb);
        card.insertBefore(row, navr);
        navr.answered();
        nb.focus();
      };
      box.append(b);
    });
    q.append(m[1], box, m[3]);
    card.append(q);
    czAdd(card, it.text);
    const navr = st.nav();
    card.append(navr);
    stage.append(card);
  });
}

/* ---------- WRITE: write the whole sentence from a cue (+ she / study three languages) ----------
   Contractions and full forms both count (I've = I have), unless ex.exact. */
const expand = (t) => t.replace(/\bcan't\b/g, 'cannot').replace(/\bwon't\b/g, 'will not').replace(/\bshan't\b/g, 'shall not')
  .replace(/n't\b/g, ' not').replace(/'m\b/g, ' am').replace(/'re\b/g, ' are').replace(/'ve\b/g, ' have').replace(/'ll\b/g, ' will').replace(/\bcannot\b/g, 'can not');
const sentNorm = (t, exact) => {
  let x = String(t).toLowerCase().replace(/[’‘]/g, "'").replace(/[“”]/g, '"').replace(/[.!?,;:]+/g, ' ').replace(/\s+/g, ' ').trim();
  return exact ? x : expand(x).replace(/\s+/g, ' ');
};
function runWrite(ex, stage, h) {
  const items = ex.shuffle === false ? ex.items : shuffle(ex.items);
  const SIGN = { '+': ['', 'positive', 'pos'], '-': ['', 'negative', 'neg'], '?': ['', 'question', 'que'] };
  steps(items, h, (s, t) => `${s} / ${t} right first time.`, (n, st) => {
    stage.innerHTML = '';
    const it = items[n];
    const answers = [].concat(it.answer);
    const card = el('div', 'card');
    doneBefore(card, st.before);
    if (it.img) card.append(Object.assign(el('img', 'pic'), { src: picSrc(it.img), alt: '' }));
    const cue = el('p', 'q cue');
    if (it.sign && SIGN[it.sign]) { const b = el('span', 'sign ' + SIGN[it.sign][2], SIGN[it.sign][0]); b.title = SIGN[it.sign][1]; cue.append(b, ' '); }
    cue.append(it.prompt);
    card.append(cue);
    czAdd(card, it.prompt);
    const inp = el('input', 'writein');
    Object.assign(inp, { autocomplete: 'off', autocapitalize: 'sentences', spellcheck: false, placeholder: it.start ? it.start + ' …' : 'Write the whole sentence…' });
    if (it.start) inp.value = it.start + ' ';
    const hint = el('p', 'hint', it.hint ? `Hint: ${it.hint}` : ''); if (it.hint && window.CZ_TR && CZ_TR[it.hint]) hint.append(el('span', 'czline', CZ_TR[it.hint]));
    card.append(inp, hint);
    const row = el('div', 'row');
    const check = el('button', 'btn', 'Check');
    const reveal = el('button', 'btn ghost', 'Show answer');
    reveal.style.display = 'none';
    row.append(check, reveal);
    card.append(row);
    const navr = st.nav();
    card.append(navr);
    let wrong = 0, locked = false;
    const tried = [];
    const done = (ok) => {
      locked = true;
      if (it.ask) card.insertBefore(el('p', 'askq', '' + it.ask), row);
      st.record(ok, tried.length ? `${it.sign ? it.sign + ' ' : ''}${it.prompt} · You: ${tried.join(' / ')} · Right: ${answers[0]}` : null);
      row.innerHTML = '';
      const nb = el('button', 'btn go', st.last ? 'Finish' : 'Next →');
      nb.onclick = st.next;
      row.append(nb);
      navr.answered();
      nb.focus();
    };
    check.onclick = () => {
      if (locked || !inp.value.trim() || inp.value.trim() === (it.start || '')) return;
      const v = sentNorm(inp.value, ex.exact);
      if (answers.some((a) => sentNorm(a, ex.exact) === v)) {
        inp.classList.remove('bad'); inp.classList.add('ok'); inp.disabled = true;
        const shownOther = sentNorm(answers[0], true) !== sentNorm(inp.value, true);
        setHint(hint, (it.explain ? it.explain + ' ' : '') + (shownOther ? `✓ Also right: ${answers[0]}` : '✓'), it.explain);
        done(wrong === 0);
      } else {
        wrong++; tried.push(inp.value.trim());
        inp.classList.remove('bad'); void inp.offsetWidth; inp.classList.add('bad');
        if (wrong >= 2) reveal.style.display = '';
        if (it.explain) setHint(hint, 'Wrong. ' + it.explain, it.explain); else if (wrong === 1 && it.hint == null) hint.textContent = 'Wrong. Check the verb form and the word order.';
      }
    };
    reveal.onclick = () => {
      inp.value = answers[0]; inp.disabled = true; inp.classList.add('ok');
      setHint(hint, it.explain || '', it.explain);
      done(false);
    };
    inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); if (!locked) check.click(); else row.querySelector('.go') && row.querySelector('.go').click(); } });
    stage.append(card);
    inp.focus();
    inp.setSelectionRange(inp.value.length, inp.value.length);
  });
}

/* ---------- DIALOGUE: a conversation with several gaps. lines: [['A', 'Where {were} you last night? (be)'], …]
   {a|b} = all of these are right. One screen; Check marks every gap. ---------- */
function runDialogue(ex, stage, h) {
  const card = el('div', 'card dlg');
  const gaps = [];
  ex.lines.forEach(([who, text]) => {
    const line = el('div', 'dline');
    line.append(el('span', (String(who).length > 2 ? 'who who-long who-' : 'who who-') + String(who).toLowerCase().replace(/[^a-z]/g, ''), who));
    const p = el('p', 'dtext');
    text.split(/(\{[^}]*\})/).forEach((part) => {
      const m = part.match(/^\{([^}]*)\}$/);
      if (!m) { if (part) p.append(part); return; }
      const ans = m[1].split('|');
      const inp = el('input', 'gapin dgap');
      Object.assign(inp, { autocomplete: 'off', autocapitalize: 'off', spellcheck: false });
      inp.style.width = Math.max(5, Math.max(...ans.map((a) => a.length)) + 2) + 'ch';
      inp.setAttribute('aria-label', `Gap ${gaps.length + 1}`);
      const g = { inp, ans, bad: 0, line: `${who}: ${text.replace(/\{[^}]*\}/g, '___')}`, box: p, why: ex.whys && ex.whys['d' + gaps.length] };
      inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); const nx = gaps[gaps.indexOf(g) + 1]; if (nx && !nx.inp.disabled) nx.inp.focus(); else check.click(); } });
      inp.addEventListener('input', () => inp.classList.remove('bad'));
      gaps.push(g);
      p.append(inp);
    });
    if (window.lfTap) window.lfTap.words(p, ex);
    { const c = window.CZ_TR && window.CZ_TR[text]; if (c) p.append(el('span', 'czline czdl', c)); }
    line.append(p);
    card.append(line);
  });
  const out = el('p', 'hint', '');
  const row = el('div', 'row');
  const check = el('button', 'btn', 'Check');
  const reveal = el('button', 'btn ghost', 'Show answers');
  reveal.style.display = 'none';
  row.append(check, reveal);
  card.append(out, row);
  if (window.lfTap) row.before(window.lfTap.hint());
  stage.append(card);
  h.progress(0, gaps.length);
  let tries = 0;
  const finish = () => {
    if (ex.ask && !card.querySelector('.askq')) card.insertBefore(el('p', 'askq', '' + ex.ask), row);
    gaps.forEach((g) => { if (g.bad) h.miss(`${g.line} · You: ${g.tried.join(' / ')} · Right: ${g.ans[0]}`); });
    const score = gaps.filter((g) => !g.bad).length;
    row.innerHTML = '';
    const nb = el('button', 'btn go', 'Finish');
    nb.onclick = () => { h.progress(gaps.length, gaps.length); h.finish(`${score} / ${gaps.length} right first time.`, score >= gaps.length * 0.7, { right: score, total: gaps.length, wrong: gaps.length - score }); };
    row.append(nb);
    nb.focus();
  };
  check.onclick = () => {
    tries++;
    let right = 0;
    gaps.forEach((g) => {
      if (g.inp.disabled) { right++; return; }
      const v = g.inp.value.trim();
      if (g.ans.some((a) => sentNorm(a) === sentNorm(v) && v)) { g.inp.classList.add('ok'); g.inp.disabled = true; right++; }
      else if (v) { g.bad++; (g.tried = g.tried || []).push(v); g.inp.classList.remove('bad'); void g.inp.offsetWidth; g.inp.classList.add('bad'); if (g.why && !g.shown) { g.shown = true; const w = whyEl(g.why); w.classList.add('liwhy'); g.box.after(w); } }
    });
    h.progress(right, gaps.length);
    if (right === gaps.length) { out.textContent = '✓ All right!'; finish(); return; }
    const empty = gaps.filter((g) => !g.inp.disabled && !g.inp.value.trim()).length;
    out.textContent = `${right} of ${gaps.length} right.` + (empty ? ` ${empty} still empty.` : ' Fix the red ones and check again.');
    if (tries >= 2) reveal.style.display = '';
    const first = gaps.find((g) => !g.inp.disabled); if (first) first.inp.focus();
  };
  reveal.onclick = () => {
    gaps.forEach((g) => { if (!g.inp.disabled) { if (!g.bad) { g.bad = 1; g.tried = [g.inp.value.trim() || '(empty)']; } g.inp.value = g.ans[0]; g.inp.disabled = true; g.inp.classList.remove('bad'); g.inp.classList.add('ok'); } });
    out.textContent = 'Here are the answers. Read the conversation out loud.';
    finish();
  };
  gaps[0] && gaps[0].inp.focus();
}

/* ---------- LISTEN: before you listen → listen and answer → check → then the text and the important words ---------- */
function runListen(ex, stage, h) {
  const card = el('div', 'card lis');
  if (ex.before) card.append(el('p', 'askq before', 'Before you listen: ' + ex.before));
  const au = el('audio');
  au.controls = true; au.preload = 'metadata'; au.src = ex.audio;
  const pl = el('div', 'lplayer');
  const back = el('button', 'btn ghost ic ic-back5', '5 s');
  back.onclick = () => { au.currentTime = Math.max(0, au.currentTime - 5); };
  const slow = el('button', 'btn ghost ic ic-turtle', 'Slower');
  slow.onclick = () => { const s = au.playbackRate < 1; au.playbackRate = s ? 1 : 0.85; slow.textContent = s ? 'Slower' : 'Normal speed'; slow.className = 'btn ghost ic ' + (s ? 'ic-turtle' : 'ic-rabbit'); };
  pl.append(au, back, slow);
  const missing = el('p', 'hint', '');
  /* 27 Dec 2026: say when the recording is loading, and offer another try when the connection dropped (it used to say "coming soon") */
  const retry = el('button', 'btn ghost', 'Try again'); retry.type = 'button'; retry.hidden = true;
  retry.onclick = () => { retry.hidden = true; missing.textContent = 'Loading the recording…'; au.load(); const p = au.play(); if (p) p.catch(() => {}); };
  au.addEventListener('error', () => { missing.textContent = 'The recording did not load. Check your internet and try again, or read the text below.'; retry.hidden = false; });
  au.addEventListener('waiting', () => { missing.textContent = 'Loading the recording…'; });
  ['playing', 'canplay', 'pause'].forEach((t) => au.addEventListener(t, () => { if (retry.hidden) missing.textContent = ''; }));
  card.append(pl, missing, retry);
  card.append(el('p', 'meta', 'Listen and answer. You can listen as many times as you like.'));
  /* vocabulary bank (open it before you listen) + a hidden "match the word to its definition" task */
  if (ex.words && ex.words.length) {
    const vb = el('details', 'lbank');
    vb.append(el('summary', '', 'Vocabulary bank: words that help you understand'));
    const vt = el('table', '');
    ex.words.forEach(([w, d, e, cz]) => {
      const tr = el('tr', ''); const a = el('td', ''); a.append(el('b', '', w)); tr.append(a);
      const b = el('td', ''); b.append(d); if (e) b.append(el('i', 'lex', e)); tr.append(b);
      if (cz) tr.append(el('td', 'lcz', cz));
      if (window.lfTap) { const td = el('td', 'lfw-td'); td.append(window.lfTap.button(w, d, cz, ex.title, e)); tr.append(td); }
      vt.append(tr);
    });
    vb.append(vt);
    const mbtn = el('button', 'btn ghost', 'Match the words to their meanings');
    mbtn.type = 'button';
    const mbox = el('div', 'lmatch'); mbox.hidden = true;
    mbtn.onclick = () => { mbox.hidden = !mbox.hidden; mbtn.textContent = mbox.hidden ? 'Match the words to their meanings' : 'Hide the matching task'; };
    const names = ex.words.map((x) => x[0]);
    const order = shuffle(ex.words.map((x, i) => i));
    const sels = [];
    mbox.append(el('p', 'meta', 'Choose the word that matches each meaning.'));
    order.forEach((i, k) => {
      const r = el('div', 'lmrow');
      r.append(el('span', 'lmdef', (k + 1) + '. ' + ex.words[i][1]));
      const sel = el('select', 'fsel'); sel.append(new Option('…', ''));
      shuffle(names.slice()).forEach((nme) => sel.append(new Option(nme, nme)));
      sel.onchange = () => { r.classList.remove('ok', 'bad'); };
      sels.push([sel, i, r]); r.append(sel); mbox.append(r);
    });
    const mout = el('p', 'hint', '');
    const mcheck = el('button', 'btn', 'Check');
    mcheck.type = 'button';
    mcheck.onclick = () => {
      let right = 0;
      sels.forEach(([sel, i, r]) => { const ok = sel.value === ex.words[i][0]; if (ok) right++; r.classList.toggle('ok', ok); r.classList.toggle('bad', !!sel.value && !ok); });
      mout.textContent = right === sels.length ? '✓ All right! Now listen again with these words in mind.' : `${right} of ${sels.length} right. Fix the red ones.`;
    };
    mbox.append(mout, mcheck);
    vb.append(mbtn, mbox);
    card.append(vb);
  }
  const qs = el('ol', ex.items.every((it) => /^\d+[.)]\s/.test(it.q)) ? 'lqs nonum' : 'lqs');
  const picks = [];
  ex.items.forEach((it, n) => {
    const li = el('li', 'lq');
    li.append(el('p', 'lqq', it.q));
    czAdd(li, it.q);
    /* 31 Dec 2026, exam listenings: a short typed answer, and True / False always in that order */
    if (it.type === 'text') {
      const inp = el('input', 'writein lin'); inp.type = 'text'; inp.autocomplete = 'off'; inp.autocapitalize = 'off'; inp.spellcheck = false; inp.setAttribute('aria-label', it.q); inp.placeholder = 'Your answer';
      inp.oninput = () => { inp.classList.remove('bad'); picks[n] = inp.value.trim() ? { o: inp.value.trim() } : null; };
      inp.onkeydown = (e) => { if (e.key === 'Enter') { e.preventDefault(); check.click(); } };
      li.append(inp); qs.append(li); return;
    }
    if (it.options.length > 4) { /* matching: one list for all the speakers, in the order of the paper */
      if (String(ex.items[n - 1] && ex.items[n - 1].options) !== String(it.options)) { /* the whole list above its first speaker: a closed select cuts long sentences on a phone */
        const all = el('ul', 'lchoices'); it.options.forEach((o, i) => all.append(el('li', '', String.fromCharCode(65 + i) + '. ' + o))); li.prepend(all);
      }
      const sel = el('select', 'fsel lsel'); sel.setAttribute('aria-label', it.q); sel.append(new Option('Choose…', ''));
      it.options.forEach((o, i) => sel.append(new Option(String.fromCharCode(65 + i) + '. ' + o, i)));
      sel.onchange = () => { sel.classList.remove('bad'); picks[n] = sel.value === '' ? null : { i: +sel.value, o: it.options[+sel.value] }; };
      li.append(sel); qs.append(li); return;
    }
    const opts = el('div', 'lopts');
    const list = it.options.map((o, i) => ({ o, i }));
    (list.every((x) => /^(True|False)$/.test(x.o)) ? list.sort((x, y) => y.o.localeCompare(x.o)) : shuffle(list)).forEach(({ o, i }) => {
      const pc = picOpt(o), b = el('button', pc ? 'lopt lpic' : 'lopt', pc ? null : o);
      if (pc) { const im = el('img'); im.src = pc.src; im.alt = pc.name; im.width = im.height = 64; b.append(im); opts.classList.add('lpics'); } else czSub(b, o);
      b.onclick = () => { if (li.classList.contains('done')) return; opts.querySelectorAll('.lopt').forEach((x) => x.classList.remove('sel', 'bad')); b.classList.add('sel'); picks[n] = { i, o }; };
      b.dataset.i = i;
      opts.append(b);
    });
    li.append(opts);
    qs.append(li);
  });
  card.append(qs);
  const out = el('p', 'hint', '');
  const row = el('div', 'row');
  const check = el('button', 'btn', 'Check');
  row.append(check);
  card.append(out, row);
  /* print: the text, the questions and the words on paper, no answers marked */
  const pbtn = el('button', 'btn ghost', 'Print the text and questions');
  pbtn.type = 'button';
  pbtn.onclick = () => {
    const old = document.querySelector('.lprintdoc'); if (old) old.remove();
    const d = el('div', 'lprintdoc');
    d.append(el('h1', '', ex.title), el('p', 'meta', `${ex.level || ''} · Listening · ${location.href.split('#')[0]}`));
    if (ex.before) d.append(el('p', '', 'Before you listen: ' + ex.before));
    d.append(el('h2', '', 'Questions'));
    const ol = el('ol', '');
    ex.items.forEach((it) => { const li = el('li', ''); li.append(el('b', '', it.q)); const u = el('ul', ''); (it.options || ['……………………………']).forEach((o) => { const pc = picOpt(o), x = el('li', '', (it.options ? '☐ ' : '') + (pc ? '' : o)); if (pc) { const im = el('img'); im.src = pc.src; im.alt = pc.name; im.width = im.height = 48; x.append(im); } u.append(x); }); li.append(u); ol.append(li); });
    d.append(ol);
    if (ex.words && ex.words.length) {
      d.append(el('h2', '', 'Vocabulary'));
      const t = el('table', '');
      ex.words.forEach(([w, df, e, cz]) => { const tr = el('tr', ''); const a = el('td', ''); a.append(el('b', '', w)); const b = el('td', '', df + (e ? ' · ' + e : '')); tr.append(a, b); if (cz) tr.append(el('td', '', cz)); t.append(tr); });
      d.append(t);
    }
    d.append(el('h2', '', 'Text'));
    ex.lines.forEach(([who, t]) => { const p = el('p', 'tl'); p.append(el('b', '', who + ': '), t); d.append(p); });
    if (ex.ask) d.append(el('p', '', 'Speaking: ' + ex.ask));
    d.append(el('h2', '', 'My notes'), el('div', 'lnotes', ''));
    document.body.append(d);
    document.body.classList.add('printing-listen');
    const done = () => { document.body.classList.remove('printing-listen'); d.remove(); window.removeEventListener('afterprint', done); };
    window.addEventListener('afterprint', done);
    window.print();
  };
  pl.append(pbtn);
  /* after checking: the text and the words */
  const tbtn = el('button', 'btn ghost', 'Show the text');
  const tbox = el('div', 'ltext');
  tbox.hidden = true;
  if (window.lfTap) tbox.append(window.lfTap.hint());
  ex.lines.forEach(([who, t]) => { const p = el('p', 'tl'); p.append(el('b', '', who + ': '), t); if (window.lfTap) window.lfTap.words(p, ex); tbox.append(p); });
  tbtn.onclick = () => { tbox.hidden = !tbox.hidden; tbtn.textContent = tbox.hidden ? 'Show the text' : 'Hide the text'; };
  const extra = el('div', 'lextra');
  extra.hidden = true;
  extra.append(el('div', 'row', null));
  extra.firstChild.append(tbtn);
  extra.append(tbox);
  if (ex.words && ex.words.length) {
    const wb = el('div', 'lwords');
    wb.append(el('p', 'rulehd', 'Important words'));
    const t = el('table', '');
    ex.words.forEach(([w, d, e, cz]) => {
      const tr = el('tr', '');
      const a = el('td', ''); a.append(el('b', '', w)); tr.append(a);
      const b = el('td', ''); b.append(d); if (e) b.append(el('i', 'lex', e)); tr.append(b);
      if (cz) tr.append(el('td', 'lcz', cz));
      if (window.lfTap) { const td = el('td', 'lfw-td'); td.append(window.lfTap.button(w, d, cz, ex.title, e)); tr.append(td); }
      t.append(tr);
    });
    wb.append(t);
    extra.append(wb);
  }
  if (ex.ask) extra.append(el('p', 'askq', '' + ex.ask));
  extra.append(listenAgain(ex, au));
  card.append(extra);
  stage.append(card);
  h.progress(0, ex.items.length);
  let checks = 0;
  const firstWrong = new Set();
  check.onclick = () => {
    const open = ex.items.map((_, n) => n).filter((n) => !qs.children[n].classList.contains('done'));
    const unanswered = open.filter((n) => !picks[n]);
    if (unanswered.length === open.length) { out.textContent = 'Listen and choose your answers first.'; return; }
    checks++;
    let right = ex.items.length - open.length;
    open.forEach((n) => {
      const li = qs.children[n], it = ex.items[n], p = picks[n];
      if (!p) return;
      if (it.type === 'text') {
        const inp = li.querySelector('.lin'), bare = (x) => norm(x).replace(/[.,!?]/g, '').trim();
        if (it.answer.some((a) => bare(a) === bare(p.o))) { li.classList.add('done'); inp.classList.add('ok'); inp.disabled = true; right++; }
        else { inp.classList.add('bad'); liWhy(li, it); if (!firstWrong.has(n)) { firstWrong.add(n); h.miss(`${it.q} · You: ${p.o} · Right: ${it.answer[0]}`); } picks[n] = null; }
        return;
      }
      const sel = li.querySelector('.lsel');
      if (sel) {
        if (p.i === it.answer) { li.classList.add('done'); sel.classList.add('ok'); sel.disabled = true; right++; }
        else { sel.classList.add('bad'); liWhy(li, it); if (!firstWrong.has(n)) { firstWrong.add(n); h.miss(`${it.q} · You: ${p.o} · Right: ${it.options[it.answer]}`); } picks[n] = null; }
        return;
      }
      const btn = li.querySelector('.lopt.sel');
      if (p.i === it.answer) { li.classList.add('done'); btn.classList.add('ok'); li.querySelectorAll('.lopt').forEach((x) => (x.disabled = true)); right++; }
      else { btn.classList.remove('sel'); btn.classList.add('bad'); liWhy(li, it); if (!firstWrong.has(n)) { firstWrong.add(n); h.miss(`${it.q} · You: ${optName(p.o)} · Right: ${optName(it.options[it.answer])}`); } picks[n] = null; }
    });
    h.progress(right, ex.items.length);
    extra.hidden = false;
    const left = ex.items.length - right;
    if (!left) { out.textContent = '✓ All right! Now read the text and look at the important words.'; finish(); return; }
    out.textContent = `${right} of ${ex.items.length} right. Listen again and try the others.`;
    if (checks >= 2 && !row.querySelector('.reveal')) {
      const rv = el('button', 'btn ghost reveal', 'Show answers');
      rv.onclick = () => {
        ex.items.forEach((it, n) => { const li = qs.children[n]; if (li.classList.contains('done')) return; if (!firstWrong.has(n)) { firstWrong.add(n); h.miss(`${it.q} · (no answer) · Right: ${it.type === 'text' ? it.answer[0] : it.options[it.answer]}`); } li.classList.add('done'); liWhy(li, it); const sel = li.querySelector('.lsel'); if (sel) { sel.value = String(it.answer); sel.disabled = true; sel.classList.remove('bad'); sel.classList.add('ok'); } const inp = li.querySelector('.lin'); if (inp) { inp.value = it.answer[0]; inp.disabled = true; inp.classList.remove('bad'); inp.classList.add('ok'); } li.querySelectorAll('.lopt').forEach((x) => { x.disabled = true; x.classList.remove('sel'); if (+x.dataset.i === it.answer) x.classList.add('ok'); }); });
        out.textContent = 'Here are the answers. Read the text and listen once more.';
        tbox.hidden = false; tbtn.textContent = 'Hide the text';
        finish();
      };
      row.append(rv);
    }
  };
  const finish = () => {
    row.innerHTML = '';
    const score = ex.items.length - firstWrong.size;
    const nb = el('button', 'btn go', 'Finish');
    nb.onclick = () => { au.pause(); h.finish(`${score} / ${ex.items.length} right first time.`, score >= ex.items.length * 0.7, { right: score, total: ex.items.length, wrong: firstWrong.size }); };
    row.append(nb);
  };
}


/* ---------- LISTEN AGAIN: tasks for the 2nd and 3rd listening, built from the text of the listening itself ---------- */
function listenAgain(ex, au) {
  const wrap = el('div', 'lagain');
  const lines = ex.lines || [];
  const norm = (t) => t.toLowerCase().replace(/[^a-z0-9' ]/g, '').trim();
  const spread = (arr, n) => { if (arr.length <= n) return arr.slice(); const out = []; for (let k = 0; k < n; k++) out.push(arr[Math.round(k * (arr.length - 1) / (n - 1))]); return out; };
  const task = (icon, title, intro) => { const d = el('details', 'lagtask'); d.append(el('summary', '', title)); d.append(el('p', 'meta', intro)); wrap.append(d); return d; };
  wrap.append(el('p', 'rulehd', 'Listen again: more to do'));
  /* 2nd listening: fill the gaps */
  const vocab = (ex.words || []).map((w) => norm(w[0]));
  const cand = [];
  lines.forEach(([who, t], n) => {
    if (t.length < 28) return;
    const ws = t.match(/[A-Za-z][A-Za-z']+/g) || [];
    const inV = ws.filter((w) => vocab.includes(norm(w)));
    const long = ws.filter((w) => w.length >= 6).sort((a, b) => b.length - a.length);
    const pick = inV[0] || long[0];
    if (pick) cand.push({ n, who, t, pick });
  });
  const gaps = spread(cand, 8);
  if (gaps.length >= 4) {
    const d = task('', '2nd listening: fill the gaps', 'Listen a second time. Type the missing word in each sentence.');
    const rows = [];
    gaps.forEach((g, k) => {
      const i = g.t.indexOf(g.pick);
      const r = el('p', 'lgap');
      const inp = el('input'); Object.assign(inp, { type: 'text', autocomplete: 'off', spellcheck: false }); inp.style.width = Math.max(5, g.pick.length + 2) + 'ch';
      r.append((k + 1) + '. ' + g.t.slice(0, i), inp, g.t.slice(i + g.pick.length));
      rows.push([inp, g.pick, r]); d.append(r);
    });
    const out = el('p', 'hint', ''); const row = el('div', 'row');
    const ck = el('button', 'btn', 'Check'); ck.type = 'button';
    ck.onclick = () => { let ok = 0; rows.forEach(([inp, a, r]) => { const good = norm(inp.value) === norm(a); if (good) ok++; r.classList.toggle('ok', good); r.classList.toggle('bad', !!inp.value && !good); }); out.textContent = ok === rows.length ? '✓ All right!' : ok + ' of ' + rows.length + ' right. Listen again and fix the red ones.'; };
    const sh = el('button', 'btn ghost', 'Show answers'); sh.type = 'button';
    sh.onclick = () => { rows.forEach(([inp, a, r]) => { inp.value = a; r.classList.add('ok'); r.classList.remove('bad'); }); out.textContent = 'Here are the words.'; };
    row.append(ck, sh); d.append(out, row);
  }
  /* 3rd listening: who said it */
  const spk = [...new Set(lines.map((l) => l[0]))];
  if (spk.length >= 2 && spk.length <= 4) {
    const qs = spread(lines.filter(([w, t]) => t.length >= 30 && t.length <= 130), 6);
    if (qs.length >= 4) {
      const d = task('', '3rd listening: who said it?', 'Listen a third time. Who says each sentence?');
      qs.forEach(([who, t]) => {
        const r = el('div', 'lwho'); r.append(el('p', 'lqq', '“' + t + '”'));
        const o = el('div', 'lopts');
        spk.forEach((nm) => { const b = el('button', 'lopt', nm); b.type = 'button'; b.onclick = () => { if (r.classList.contains('done')) return; if (nm === who) { b.classList.add('ok'); r.classList.add('done'); o.querySelectorAll('.lopt').forEach((x) => (x.disabled = true)); } else { b.classList.add('bad'); b.disabled = true; } }; o.append(b); });
        r.append(o); d.append(r);
      });
    }
  }
  /* 3rd listening: put the story in order */
  const ord = spread(lines.map((l, n) => ({ n, t: l[1] })).filter((x) => x.t.length >= 28 && x.t.length <= 140), 5);
  if (ord.length === 5) {
    const d = task('', '3rd listening: put it in order', 'Listen a third time. Number the five sentences 1 to 5 in the order you hear them.');
    const sels = [];
    shuffle(ord.slice()).forEach((x) => {
      const r = el('div', 'lmrow'); const sel = el('select', 'fsel'); sel.append(new Option('…', ''));
      for (let k = 1; k <= 5; k++) sel.append(new Option(String(k), String(k)));
      sel.onchange = () => r.classList.remove('ok', 'bad');
      r.append(sel, el('span', 'lmdef', ' ' + x.t)); sels.push([sel, x, r]); d.append(r);
    });
    const out = el('p', 'hint', ''); const ck = el('button', 'btn', 'Check'); ck.type = 'button';
    ck.onclick = () => { let ok = 0; sels.forEach(([sel, x, r]) => { const good = Number(sel.value) === ord.indexOf(ord.find((o) => o.n === x.n)) + 1; if (good) ok++; r.classList.toggle('ok', good); r.classList.toggle('bad', !!sel.value && !good); }); out.textContent = ok === 5 ? '✓ All right!' : ok + ' of 5 right. Listen again.'; };
    d.append(out, ck);
  }
  /* 3rd listening: retell it */
  const kw = (ex.words || []).slice(0, 6).map((w) => w[0]);
  const d4 = task('', 'After the 3rd listening: say it in your own words', 'Close the text. Tell the story or the main ideas to your teacher or a partner in 5 sentences' + (kw.length ? ', using these words: ' + kw.join(' · ') : '') + '.');
  d4.append(el('p', 'meta', 'Then: Which part surprised you? Would you do the same?'));
  return wrap;
}

/* ---------- FLIP CARDS: front/back study ---------- */
function runFlip(ex, stage, h) {
  /* Flip cards: see the front, guess, flip (tap the card or the button), then say if you knew it.
     The last card ends with the result card (fixed 9 Dec 2026: before this, the cards looped for ever). */
  let cards = ex.cards.slice();
  let n = 0;
  let known = {};
  const wrap = el('div', 'flipwrap');
  const flip = el('div', 'flip');
  const front = el('div', 'face front');
  const back = el('div', 'face back');
  flip.append(front, back);
  flip.setAttribute('role', 'button');
  flip.tabIndex = 0;
  flip.title = 'Tap to flip the card';
  wrap.append(flip);
  const tip = el('p', 'fliptip', 'Say the word, then tap the card to check.');
  const show = el('button', 'btn go flipshow', 'Show the word');
  const yes = el('button', 'btn go', '✓ I knew it');
  const no = el('button', 'btn ghost', '✗ Not yet');
  const judge = el('div', 'row flipjudge');
  judge.append(no, yes);
  const nav = el('div', 'nav');
  const prev = el('button', 'btn ghost', '← Back');
  const shuf = el('button', 'btn ghost', 'Shuffle');
  const nextb = el('button', 'btn', 'Next →');
  const count = el('span', 'stepno');
  nav.append(prev, shuf, count, nextb);
  const finish = () => {
    const ids = Object.keys(known);
    const right = ids.filter((k) => known[k]).length;
    cards.forEach((c, i) => { if (known[c[1]] === false) h.miss(`${String(c[0]).startsWith('img:') ? '(picture)' : c[0]} → ${c[1]}`); });
    h.progress(cards.length, cards.length);
    h.finish(`You knew ${right} of ${cards.length} cards.`, right >= cards.length * 0.7, { right, total: cards.length, wrong: cards.length - right });
  };
  const state = () => {
    const on = flip.classList.contains('on');
    show.hidden = on;
    judge.hidden = !on;
    front.setAttribute('aria-hidden', on ? 'true' : 'false'); back.setAttribute('aria-hidden', on ? 'false' : 'true'); /* a screen reader must not read the answer early */
    show.textContent = 'Show the word';
    nextb.textContent = n === cards.length - 1 ? 'Finish ✓' : 'Next →';
  };
  const paint = () => {
    flip.classList.remove('on');
    const [a, b, note] = cards[n];
    setTimeout(() => {
      setContent(front, a, 'facepic');
      { const c = window.CZ_TR && window.CZ_TR[a]; if (c && !givesAway(a, b)) front.append(el('span', 'czline czflip', c)); }
      setContent(back, b, 'facepic');
      czSub(back, b);
      front.classList.toggle('hasimg', a.startsWith('img:'));
      if (note) back.append(el('small', '', note));
    }, 120);
    count.textContent = `${n + 1} / ${cards.length}`;
    prev.disabled = n === 0;
    h.progress(n, cards.length);
    state();
  };
  const go = (k) => { if (k >= cards.length) return finish(); n = Math.max(0, k); paint(); };
  const toggle = () => { flip.classList.toggle('on'); state(); };
  flip.onclick = toggle;
  show.onclick = toggle;
  yes.onclick = () => { known[cards[n][1]] = true; go(n + 1); };
  no.onclick = () => { known[cards[n][1]] = false; go(n + 1); };
  prev.onclick = () => go(n - 1);
  nextb.onclick = () => go(n + 1);
  shuf.onclick = () => { cards = shuffle(cards); known = {}; go(0); };
  document.addEventListener('keydown', (e) => {
    if (e.target.tagName === 'INPUT' || document.querySelector('.fin')) return;
    if (e.key === 'ArrowRight') nextb.click();
    if (e.key === 'ArrowLeft' && !prev.disabled) prev.click();
    if ((e.key === ' ' || e.key === 'Enter') && !onControl(e, flip)) { e.preventDefault(); toggle(); }
  });
  stage.append(wrap, tip, show, judge, nav);
  paint();
}

/* ---------- SPEAK: say it out loud, then reveal a possible answer ---------- */
function runSpeak(ex, stage, h) {
  let items = ex.prompts.map((p) => (Array.isArray(p) ? { q: p[0], a: p[1], help: p[2] } : p));
  let n = 0;
  const card = el('div', 'card speak');
  const q = el('p', 'q');
  const spic = el('img', 'pic speakpic');
  spic.alt = '';
  spic.hidden = true;
  const help = el('div', 'speakhelp');
  const ans = el('div', 'speakans');
  const reveal = el('button', 'btn go', 'Show a possible answer');
  const hint = el('button', 'btn ghost', 'Need ideas?');
  const btns = el('div', 'nav');
  btns.append(hint, reveal);
  const qcz = el('p', 'czline');
  card.append(el('p', 'speaktip', 'Say your answer out loud first. Then compare.'), spic, q, qcz, help, ans, btns);
  const nav = el('div', 'nav');
  const prev = el('button', 'btn ghost', '← Back');
  const shuf = el('button', 'btn ghost', 'Shuffle');
  const nextb = el('button', 'btn', 'Next →');
  nav.append(prev, shuf, nextb);
  const paint = () => {
    const it = items[n];
    spic.hidden = !it.img;
    if (it.img) spic.src = picSrc(it.img);
    q.textContent = it.q;
    { const c = window.CZ_TR && window.CZ_TR[it.q]; qcz.textContent = c || ''; qcz.hidden = !c; }
    ans.textContent = ''; ans.hidden = true; help.textContent = ''; help.hidden = true;
    hint.hidden = !it.help; reveal.textContent = 'Show a possible answer'; hint.textContent = 'Need ideas?';
    nextb.textContent = n === items.length - 1 ? 'Finish ✓' : 'Next →';
    h.progress(n, items.length);
  };
  /* click once to show, click again to hide */
  reveal.onclick = () => { const on = ans.hidden; ans.textContent = items[n].a; ans.hidden = !on; reveal.textContent = on ? 'Hide the answer' : 'Show a possible answer'; };
  hint.onclick = () => { const on = help.hidden; help.textContent = items[n].help; help.hidden = !on; hint.textContent = on ? 'Hide ideas' : 'Need ideas?'; };
  prev.onclick = () => { n = (n - 1 + items.length) % items.length; paint(); };
  nextb.onclick = () => { if (n === items.length - 1) { h.progress(items.length, items.length); h.finish(`You talked about ${items.length} questions. Well done!`, true); return; } n += 1; paint(); };
  shuf.onclick = () => { items = shuffle(items); n = 0; paint(); };
  document.addEventListener('keydown', (e) => {
    if (e.target.tagName === 'INPUT') return;
    if (e.key === 'ArrowRight') nextb.click();
    if (e.key === 'ArrowLeft') prev.click();
    if (e.key === ' ' && !onControl(e)) { e.preventDefault(); reveal.click(); }
  });
  stage.append(card, nav);
  paint();
}

/* ---------- WHEEL: spin for a random prompt (great on the classroom screen) ---------- */
function runWheel(ex, stage, h) {
  const all = ex.items.slice();
  let items = all.slice();
  const colors = ['#1F3864', '#FFD966', '#2B5EA6', '#1F5FD6', '#8A6200', '#7A3E6B'];
  const wrap = el('div', 'wheelwrap');
  const cv = el('canvas', 'wheel');
  cv.width = cv.height = 920;
  wrap.append(el('div', 'pointer'), cv);
  const draw = () => {
    const c = cv.getContext('2d'), R = cv.width / 2, n = items.length, seg = (2 * Math.PI) / n;
    c.clearRect(0, 0, cv.width, cv.height);
    items.forEach((t, i) => {
      c.beginPath();
      c.moveTo(R, R);
      c.arc(R, R, R - 6, -Math.PI / 2 + i * seg, -Math.PI / 2 + (i + 1) * seg);
      c.closePath();
      c.fillStyle = colors[i % colors.length];
      c.fill();
      c.strokeStyle = '#fff';
      c.lineWidth = 6;
      c.stroke();
      c.save();
      c.translate(R, R);
      c.rotate(-Math.PI / 2 + (i + 0.5) * seg);
      c.fillStyle = colors[i % colors.length] === '#FFD966' ? '#1B2A47' : '#fff';
      c.font = `800 ${n > 10 ? 34 : 44}px Nunito, system-ui, sans-serif`;
      c.textAlign = 'right';
      c.textBaseline = 'middle';
      c.fillText(t.length > 26 ? t.slice(0, 25) + '…' : t, R - 40, 0, R - 120);
      c.restore();
    });
  };
  const result = el('div', 'result', 'Spin the wheel!');
  const rescz = el('p', 'czline czwheel');
  const row = el('div', 'row center');
  const spin = el('button', 'btn go big', 'SPIN');
  const label = el('label', 'check');
  const remove = el('input');
  remove.type = 'checkbox';
  label.append(remove, ' Remove each pick');
  row.append(spin, label);
  let rot = 0, spinning = false, pending = null;
  const picked = () => all.length - items.length + (pending != null ? 1 : 0);
  spin.onclick = () => {
    if (spinning) return;
    if (pending != null) {
      items.splice(pending, 1);
      pending = null;
      cv.style.transition = 'none';
      rot = 0;
      cv.style.transform = 'rotate(0deg)';
      draw();
      void cv.offsetWidth;
    }
    if (!items.length) return;
    spinning = true;
    spin.disabled = true;
    result.textContent = '…'; rescz.textContent = '';
    rot += 1440 + Math.random() * 360;
    cv.style.transition = 'transform 4.2s cubic-bezier(.12,.6,.1,1)';
    cv.style.transform = `rotate(${rot}deg)`;
    setTimeout(() => {
      const seg = 360 / items.length;
      const idx = Math.floor((((360 - (rot % 360)) % 360)) / seg) % items.length;
      result.textContent = items[idx];
      { const c = window.CZ_TR && window.CZ_TR[items[idx]]; rescz.textContent = c || ''; }
      if (remove.checked) pending = idx;
      h.progress(picked(), all.length);
      spinning = false;
      spin.disabled = false;
      if (remove.checked && items.length - (pending != null ? 1 : 0) === 0) {
        /* every item was picked: one "Finish" press shows the result card like other exercises (test 10 Dec) */
        spin.textContent = 'FINISH ✓';
        spin.onclick = () => { spin.disabled = true; spin.textContent = 'ALL DONE'; h.finish(`You talked about all ${all.length}. Well done!`, true); };
      }
    }, 4300);
  };
  remove.onchange = () => {
    if (!remove.checked && pending != null) pending = null;
  };
  /* 27 Dec 2026: a wheel has no end, so as homework it could never be finished: after three spins the student can say so */
  if (h.homework) {
    let spins = 0;
    const fin = el('button', 'btn ghost', "I'm done"); fin.type = 'button'; fin.hidden = true;
    fin.onclick = () => h.finish('Well done for speaking!', true);
    spin.addEventListener('click', () => { spins++; if (spins >= 3) fin.hidden = false; });
    row.append(fin);
  }
  draw();
  h.progress(0, all.length);
  stage.append(wrap, result, rescz, row);
}

/* ---------- SORT: drag a word into the right box, or tap the word, then the box ---------- */
function runSort(ex, stage, h) {
  const all = ex.categories.flatMap((c, ci) => c.items.map((t) => ({ t, ci })));
  const total = all.length;
  let placed = 0, mistakes = 0, sel = null;
  const missed = new Set(); /* words that went into a wrong box first: not right (test 10 Dec) */
  h.progress(0, total);
  const pool = el('div', 'pool');
  const why = el('p', 'hint tilewhy'); why.setAttribute('role', 'status');
  const buckets = el('div', 'buckets');
  const shakeEl = (x) => {
    x.classList.add('shake');
    setTimeout(() => x.classList.remove('shake'), 450);
  };
  ex.categories.forEach((cat, ci) => {
    const b = el('div', 'bucket');
    b.style.setProperty('--c', ['#8A6200', '#1F5FD6', '#2B5EA6', '#9A7400'][ci % 4]);
    /* the box name is a real button, so the task works with a keyboard and a screen reader too */
    const hd = el('h3'), hb = el('button', 'bkt', cat.name); hb.type = 'button'; hb.setAttribute('aria-label', 'Put the word in: ' + cat.name);
    hd.append(hb); b.append(hd);
    const list = el('div', 'blist');
    b.append(list);
    b.onclick = () => {
      if (!sel) return;
      const keys = document.activeElement === hb;
      sel.b.setAttribute('aria-pressed', 'false');
      if (keys) setTimeout(() => { const nx = pool.querySelector('.chip:not(.placed)'); if (nx) nx.focus(); }, 0);
      if (sel.c.ci === ci) {
        list.append(sel.b);
        sel.b.classList.remove('sel');
        sel.b.classList.add('placed', 'ok');
        why.textContent = '';
        sel = null;
        placed++;
        h.progress(placed, total);
        if (placed === total) h.finish(`${total} sorted, ${mistakes} mistake${mistakes === 1 ? '' : 's'}.`, mistakes <= 2, { right: total - missed.size, total, wrong: mistakes });
      } else {
        mistakes++;
        { const w = ex.whys && ex.whys['c' + ci]; if (w) setHint(why, `Wrong. ${cat.name}: ${w}`, w); else why.textContent = `Wrong. "${tx(sel.c.t)}" does not go in "${cat.name}".`; } /* the rule of the box that was tapped: it does not give the right box away */
        missed.add(sel.c);
        h.miss(`"${tx(sel.c.t)}" put in "${cat.name}" · Right: "${ex.categories[sel.c.ci].name}"`);
        shakeEl(b);
        const wb = sel.b;
        wb.classList.remove('sel');
        wb.classList.add('bad');
        setTimeout(() => wb.classList.remove('bad'), 900);
        sel = null;
      }
    };
    buckets.append(b);
  });
  shuffle(all).forEach((c) => {
    const b = el('button', 'chip');
    setContent(b, c.t, 'chippic');
    czSub(b, c.t);
    if (c.t.startsWith('img:')) b.classList.add('hasimg');
    b._c = c;
    b.onclick = () => {
      if (b.classList.contains('placed') || b.dataset.nodrag) return;
      if (sel) { sel.b.classList.remove('sel'); sel.b.setAttribute('aria-pressed', 'false'); }
      if (sel && sel.b === b) { sel = null; return; }
      sel = { c, b };
      b.classList.add('sel'); b.setAttribute('aria-pressed', 'true');
    };
    b.setAttribute('aria-pressed', 'false');
    pool.append(b);
  });
  /* 26 Dec 2026: on phones the boxes come first, so a word and its box are on screen together */
  if (window.matchMedia && matchMedia('(max-width:560px)').matches) stage.append(buckets, why, pool); else stage.append(pool, why, buckets);
  /* drag and drop (mouse and touch); tapping still works */
  let drag = null;
  const overBucket = (x, y) => { const t = document.elementFromPoint(x, y); return t && t.closest ? t.closest('.bucket') : null; };
  const lit = (bk) => buckets.querySelectorAll('.bucket').forEach((k) => k.classList.toggle('dragover', k === bk));
  pool.addEventListener('pointerdown', (e) => {
    const b = e.target.closest('.chip');
    if (!b || b.classList.contains('placed') || e.button > 0) return;
    drag = { b, x: e.clientX, y: e.clientY, on: false, id: e.pointerId };
  });
  window.addEventListener('pointermove', (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    if (!drag.on) {
      if (Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 6) return;
      drag.on = true;
      const r = drag.b.getBoundingClientRect();
      drag.dx = drag.x - r.left; drag.dy = drag.y - r.top;
      drag.ghost = drag.b.cloneNode(true);
      drag.ghost.className = 'chip dragghost';
      Object.assign(drag.ghost.style, { width: r.width + 'px', height: r.height + 'px' });
      document.body.append(drag.ghost);
      drag.b.classList.add('dragging');
      if (sel) sel.b.classList.remove('sel');
      sel = null;
    }
    e.preventDefault();
    drag.ghost.style.transform = `translate(${e.clientX - drag.dx}px, ${e.clientY - drag.dy}px) rotate(-2deg)`;
    lit(overBucket(e.clientX, e.clientY));
    /* scroll the page when the finger is near the top or bottom edge */
    const edge = 70;
    if (e.clientY > innerHeight - edge) scrollBy(0, 14); else if (e.clientY < edge + 60) scrollBy(0, -14);
  }, { passive: false });
  const end = (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const d = drag; drag = null;
    if (!d.on) return;
    d.ghost.remove();
    d.b.classList.remove('dragging');
    lit(null);
    const bk = e.type === 'pointerup' ? overBucket(e.clientX, e.clientY) : null;
    d.b.dataset.nodrag = '1'; setTimeout(() => delete d.b.dataset.nodrag, 0);
    if (bk) { sel = { c: d.b._c, b: d.b }; bk.onclick(); }
  };
  window.addEventListener('pointerup', end);
  window.addEventListener('pointercancel', end);
}

/* ---------- WORD ORDER: build the sentence ---------- */
function runOrder(ex, stage, h) {
  const items = ex.shuffle === false ? ex.items : shuffle(ex.items);
  const shakeOnce = (x) => { x.classList.remove('shake'); void x.offsetWidth; x.classList.add('shake'); };
  steps(items, h, (s, t) => `${s} / ${t} right first time.`, (n, st) => {
    stage.innerHTML = '';
    const it = items[n];
    const words = it.text.split(/\s+/);
    let mixed;
    do { mixed = shuffle(words.map((w, i) => ({ w, i }))); }
    while (words.length > 1 && mixed.every((m, i) => m.i === i));
    const card = el('div', 'card');
    doneBefore(card, st.before);
    if (it.img) card.append(Object.assign(el('img', 'pic'), { src: picSrc(it.img), alt: '' }));
    card.append(el('p', it.hint ? 'hint czline' : 'hint', it.hint || 'Put the words in the right order.'));
    if (!it.hint) czAdd(card, it.text);
    const ans = el('div', 'slots answer');
    const pool = el('div', 'slots');
    mixed.forEach((m) => {
      const b = el('button', 'word', m.w);
      b.onclick = () => (b.parentNode === pool ? ans : pool).append(b);
      pool.append(b);
    });
    const row = el('div', 'row');
    const check = el('button', 'btn', 'Check');
    const reveal = el('button', 'btn ghost', 'Show answer');
    reveal.style.display = 'none';
    row.append(check, reveal);
    const navr = st.nav();
    const why = el('p', 'hint tilewhy');
    card.append(ans, pool, why, row, navr);
    let wrong = 0;
    const tried = [];
    const done = (ok) => {
      st.record(ok, tried.length ? `You: ${tried[0]} · Right: ${it.text}` : null);
      row.innerHTML = '';
      const nb = el('button', 'btn go', st.last ? 'Finish' : 'Next →');
      nb.onclick = st.next;
      row.append(nb);
      navr.answered();
      nb.focus();
    };
    check.onclick = () => {
      const got = [...ans.children].map((x) => x.textContent).join(' ');
      /* other correct orders (it.alt) count too; compared without punctuation, because a word carries its own comma or full stop */
      const bare = (x) => norm(x).replace(/[.,;:!?]/g, '').replace(/\s+/g, ' ');
      if (norm(got) === norm(it.text) || (it.alt || []).some((a) => bare(a) === bare(got))) {
        ans.classList.add('ok');
        card.querySelectorAll('.word').forEach((x) => (x.disabled = true));
        ans.querySelectorAll('.word').forEach((x) => x.classList.add('ok')); /* the words turn green (his wish 12 Dec) */
        done(wrong === 0);
      } else {
        wrong++; tried.push(got || '(empty)');
        shakeOnce(ans);
        if (it.explain) setHint(why, 'Wrong. ' + it.explain, it.explain);
        if (wrong >= 2) reveal.style.display = '';
      }
    };
    reveal.onclick = () => {
      [...pool.children, ...ans.children].forEach((x) => x.remove());
      words.forEach((w) => { const b = el('button', 'word ok', w); b.disabled = true; ans.append(b); });
      ans.classList.add('ok');
      if (it.explain) setHint(why, it.explain, it.explain);
      done(false);
    };
    stage.append(card);
  });
}

/* ---------- MEMORY: turn two cards, find the pairs ---------- */
function runMemory(ex, stage, h) {
  const cards = shuffle(ex.pairs.flatMap(([a, b], i) => [{ t: a, i, cz: !givesAway(a, b) }, { t: b, i, cz: !givesAway(a, b) && !sameCz(a, b) }]));
  const grid = el('div', 'grid mem');
  let open = [], found = 0, tries = 0, lock = false;
  h.progress(0, ex.pairs.length);
  cards.forEach((c, no) => {
    const b = el('button', 'tile memcard', '?'), down = 'Card ' + (no + 1) + ', face down'; b.setAttribute('aria-label', down); b._down = down;
    b.onclick = () => {
      if (lock || b.classList.contains('up') || b.classList.contains('done')) return;
      setContent(b, c.t, 'tilepic'); b.removeAttribute('aria-label');
      if (c.cz) czSub(b, c.t);
      b.classList.toggle('hasimg', c.t.startsWith('img:'));
      b.classList.add('up');
      open.push({ c, b });
      if (open.length < 2) return;
      tries++;
      const [x, y] = open;
      open = [];
      if (x.c.i === y.c.i) {
        [x.b, y.b].forEach((e) => { e.classList.remove('up'); e.classList.add('done'); });
        found++;
        h.progress(found, ex.pairs.length);
        if (found === ex.pairs.length) h.finish(`${found} pairs in ${tries} tries.`, tries <= found * 2, { right: Math.max(0, found - Math.max(0, tries - found * 2)), total: ex.pairs.length, wrong: tries - found }); /* memory: one wrong try per pair is part of the game; more costs points (test 10 Dec) */
      } else {
        lock = true;
        setTimeout(() => {
          [x.b, y.b].forEach((e) => { e.classList.remove('up', 'hasimg'); e.textContent = '?'; e.setAttribute('aria-label', e._down); });
          lock = false;
        }, 1000);
      }
    };
    grid.append(b);
  });
  stage.append(grid);
}

/* ---------- LISTEN AND WRITE (spelling and numbers): the browser reads letters, numbers and codes aloud, the student types them.
   Every round is new (made at random from ex.gen), so a beginner can play as many rounds as they need. Added 10 Dec 2026.
   gen.kind: letters | numbers | codes | calls | names (see practice/exercises-spelling.js) ---------- */
const SPEAK = (() => {
  const can = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
  const good = /natural|neural|premium|enhanced|google uk english|google us english|daniel|serena|kate|arthur|martha|samantha|karen|moira|libby|sonia|ryan|thomas|maisie|aria|jenny|guy/i;
  let list = [], idx = -1, keep = [];
  const load = () => {
    if (!can) return;
    const all = speechSynthesis.getVoices().filter((v) => /^en[-_]/i.test(v.lang));
    const score = (v) => (/en[-_]GB/i.test(v.lang) ? 4 : /en[-_](US|IE|AU)/i.test(v.lang) ? 2 : 0) + (good.test(v.name) ? 5 : 0) + (v.localService ? 0 : 1) - (/compact|novelty|whisper|bad news|good news|kathy|bells|boing|bubbles|cellos|jester|organ|trinoids|zarvox|albert|bahh|fred|junior|ralph|superstar|wobble|grandma|grandpa|eddy|flo|reed|rocko|sandy|shelley/i.test(v.name) ? 20 : 0);
    list = all.filter((v) => score(v) > -5).sort((a, b) => score(b) - score(a));
    let saved = null; try { saved = localStorage.getItem('lf-voice'); } catch (e) {}
    const k = list.findIndex((v) => v.name === saved);
    idx = k >= 0 ? k : list.length ? 0 : -1;
  };
  if (can) { load(); speechSynthesis.addEventListener && speechSynthesis.addEventListener('voiceschanged', load); }
  return {
    can,
    voice: () => list[idx] || null,
    count: () => list.length,
    next: () => { if (!list.length) load(); if (!list.length) return null; idx = (idx + 1) % list.length; try { localStorage.setItem('lf-voice', list[idx].name); } catch (e) {} return list[idx]; },
    stop: () => { if (can) speechSynthesis.cancel(); keep = []; },
    /* parts: strings, read one after the other with a short pause between them */
    say: (parts, rate, done) => {
      if (!can) return;
      if (!list.length) load();
      speechSynthesis.cancel();
      keep = [];
      const v = list[idx];
      parts.forEach((t, n) => {
        const u = new SpeechSynthesisUtterance(t);
        if (v) u.voice = v;
        u.lang = (v && v.lang) || 'en-GB';
        u.rate = rate;
        if (n === parts.length - 1) u.onend = u.onerror = () => done && done();
        keep.push(u); /* keep a reference, or Chrome can forget the utterance and never call onend */
        speechSynthesis.speak(u);
      });
      if (speechSynthesis.paused) speechSynthesis.resume();
    },
  };
})();
/* REC: recorded natural voices (practice/spell-audio.js, made by tools/audio/build_spell.py, 12 Dec 2026).
   One <audio> element plays the clips one after the other (one element, so phones allow it after the first tap).
   If a file can't play, fail() is called and the browser voice (SPEAK) reads it instead. */
const REC = (() => {
  const M = window.SPELL_AUDIO || null;
  const au = M && typeof Audio !== 'undefined' ? new Audio() : null;
  const ok = !!(M && au && au.canPlayType && au.canPlayType('audio/mpeg'));
  let token = 0, timer = 0, vi = 0;
  if (ok) { let sv = null; try { sv = localStorage.getItem('lf-rec-voice'); } catch (e) {} const k = M.voices.findIndex((v) => v.id === sv); if (k >= 0) vi = k; }
  const stop = () => { token++; clearTimeout(timer); if (au) { au.onended = au.onerror = null; au.pause(); } };
  return {
    ok,
    base: M ? M.base : '',
    items: (slug) => (ok && slug && M.items[slug]) || null,
    voice: () => (ok ? M.voices[vi] : null),
    next: () => { if (!ok) return null; vi = (vi + 1) % M.voices.length; try { localStorage.setItem('lf-rec-voice', M.voices[vi].id); } catch (e) {} return M.voices[vi]; },
    preload: (seq) => seq.forEach((x) => { const a = new Audio(); a.preload = 'auto'; a.src = x.src; }),
    stop,
    /* seq: [{ src, gap (ms of silence after it) }] */
    play: (seq, rate, done, fail) => {
      stop();
      const my = token;
      let i = 0;
      const bad = () => { if (my !== token) return; stop(); if (fail) fail(); };
      const next = () => {
        if (my !== token) return;
        if (i >= seq.length) { if (done) done(); return; }
        const x = seq[i++];
        au.onended = () => { if (my === token) timer = setTimeout(next, x.gap || 0); };
        au.onerror = bad;
        au.src = x.src;
        au.playbackRate = rate || 1;
        const pr = au.play();
        if (pr && pr.catch) pr.catch((e) => { if (!e || e.name !== 'AbortError') bad(); });
      };
      next();
    },
  };
})();
const stopVoices = () => { SPEAK.stop(); REC.stop(); };
window.addEventListener('pagehide', stopVoices);

const SPELL_ABC = 'ABCDEFGHJKLMNPRSTUVWXYZ'; /* letters for codes: no I and O (they look like 1 and 0) */
const rnd = (n) => (Math.random() * n) | 0;
const pickOne = (a) => a[rnd(a.length)];
/* a code from a pattern: L = letter, # = digit 0-9, N = digit 1-9, D = number 10-99, anything else stays (a space) */
function spellCode(pat, abc) {
  return pat.replace(/[L#ND]/g, (c) => (c === 'L' ? pickOne(abc || SPELL_ABC) : c === '#' ? String(rnd(10)) : c === 'N' ? String(1 + rnd(9)) : String(10 + rnd(90))));
}
/* how a code is read aloud. mode 'num': digits together as a number (H12 = "H, 12"); 'digits': one by one (H12 = "H, 1 2") */
function spellSay(code, mode, slow) {
  const runs = code.match(/[A-Z]+|[0-9]+/g) || [];
  const sep = slow ? '. ' : ', ';
  return runs.map((r) => (/[A-Z]/.test(r) ? r.split('').join(sep) : mode === 'digits' || r.length > 3 ? r.split('').join(slow ? ', ' : ' ') : String(Number(r)) === r ? r : r.split('').join(' '))).join(sep);
}
const spellNorm = (s) => String(s).toUpperCase().replace(/[^A-Z0-9]/g, '');
const NUMWORD = ['zero', 'one', 'two', 'three', 'four', 'five', 'six'];

/* one round of items: { answers: [...], parts: (slow) => [...strings to read], script: 'what was said' } */
function spellRound(g, rounds) {
  const out = [];
  const bag = (pool) => { let b = []; return () => { if (!b.length) b = shuffle(pool.slice()); return b.pop(); }; };
  const per = (n) => (g.per ? g.per[Math.min(n, g.per.length - 1)] : 1);
  if (g.kind === 'letters') {
    const take = bag(g.pool.split(''));
    for (let n = 0; n < rounds; n++) {
      const k = per(n), ls = [];
      while (ls.length < k) { const l = take(); if (!ls.includes(l)) ls.push(l); }
      const code = ls.join('');
      out.push({ answers: [code], parts: (slow) => [ls.join(slow ? '. ' : ', ')], script: ls.join(', '), show: [ls.join(' ')], clips: ls.map((l) => l.toLowerCase()), gap: [300, 900] });
    }
  } else if (g.kind === 'numbers') {
    const take = bag(g.pool);
    for (let n = 0; n < rounds; n++) {
      const k = per(n), ns = [];
      while (ns.length < k) { const x = take(); if (!ns.includes(x)) ns.push(x); }
      out.push({ answers: ns.map(String), parts: () => [ns.join('. ') + '.'], script: ns.join(', '), show: ns.map(String), clips: ns.map(String), gap: [550, 1300] });
    }
  } else if (g.kind === 'names') {
    const take = bag(g.names), fr = bag(g.frames);
    for (let n = 0; n < rounds; n++) {
      const nm = take(), f = fr(), up = nm.toUpperCase();
      const [a, b = ''] = f.split('{name}');
      out.push({
        answers: [up],
        parts: (slow) => [a + nm + b, up.split('').join(slow ? '. ' : ', ') + '.'],
        script: (a + nm + b + ' ' + up.split('').join('-') + '.').trim(), show: [nm],
      });
    }
  } else { /* codes and calls: a sentence with one or more codes in it */
    const fr = bag(g.frames);
    for (let n = 0; n < rounds; n++) {
      const f = fr();
      const k = (f.match(/\{code\}/g) || []).length || 1;
      const codes = [];
      while (codes.length < k) { const c = spellCode(pickOne(g.patterns), g.abc); if (!codes.includes(c)) codes.push(c); }
      const bits = f.split('{code}');
      out.push({
        answers: codes.map(spellNorm),
        parts: (slow) => { const p = []; bits.forEach((t, i) => { if (/[A-Za-z0-9]/.test(t)) p.push(t.trim().replace(/^[,.]\s*/, '')); if (i < codes.length) p.push(spellSay(codes[i], g.say, slow) + '.'); }); return p; },
        script: bits.map((t, i) => t + (i < codes.length ? codes[i] : '')).join('').replace(/\s+/g, ' ').trim(), show: codes,
        situation: g.situation ? g.situation : null,
      });
    }
  }
  return out;
}

/* a round from the recorded sentences: the next n of the list (it goes round, so every round is different), in random order */
function spellRecRound(g, slug, rec, n) {
  let o = 0;
  try { o = Number(localStorage.getItem('lf-rec-' + slug)) || 0; } catch (e) {}
  const pick = [];
  for (let i = 0; i < Math.min(n, rec.length); i++) pick.push(rec[(o + i) % rec.length]);
  try { localStorage.setItem('lf-rec-' + slug, String((o + pick.length) % rec.length)); } catch (e) {}
  return shuffle(pick).map((r) => ({
    answers: r.a, show: r.s, script: r.t, situation: g.situation || null,
    rec: (slow) => REC.base + slug + '/' + r.f + (slow ? 's' : '') + '.mp3',
    /* the browser voice, only if the file can't play */
    parts: (slow) => {
      let t = r.t;
      if (g.kind === 'names') { t = t.replace(/\s+[A-Z](-[A-Z])+\.$/, ''); return [t, r.a[0].split('').join(slow ? '. ' : ', ') + '.']; }
      r.s.forEach((c) => { t = t.replace(c, spellSay(c, g.say, slow)); });
      return [t];
    },
  }));
}

/* Listen and write (28 Dec 2026): the reason comes from the first wrong letter or number itself */
const LETTER_WHY = {
  A: ['A sounds like "ay" in play.', 'A se čte „ej“.'], B: ['B sounds like "bee", with the voice on. P has no voice.', 'B se čte „bí“, zněle. P je neznělé.'], C: ['C sounds like "see".', 'C se čte „sí“.'],
  D: ['D sounds like "dee", with the voice on. T has no voice.', 'D se čte „dí“, zněle. T je neznělé.'], E: ['E sounds like "ee" in see. The letter I sounds like "eye".', 'E se čte „í“. Písmeno I se čte „aj“.'], F: ['F starts with a vowel: "eff". The same in S: "ess".', 'F se čte „ef“, S se čte „es“.'],
  G: ['G sounds like "jee". J sounds like "jay".', 'G se čte „dží“, J se čte „džej“.'], H: ['H sounds like "aitch".', 'H se čte „ejč“.'], I: ['I sounds like "eye". The letter E sounds like "ee".', 'I se čte „aj“. Písmeno E se čte „í“.'],
  J: ['J sounds like "jay" and rhymes with K. G sounds like "jee".', 'J se čte „džej“, G se čte „dží“.'], K: ['K sounds like "kay". Q sounds like "cue".', 'K se čte „kej“, Q se čte „kjú“.'], L: ['L sounds like "ell".', 'L se čte „el“.'],
  M: ['M sounds like "em": the lips close. In N they stay open.', 'M: rty se zavřou. U N zůstanou otevřené.'], N: ['N sounds like "en": the lips stay open. In M they close.', 'N: rty zůstanou otevřené. U M se zavřou.'], O: ['O sounds like "oh".', 'O se čte „ou“.'],
  P: ['P sounds like "pee", with no voice. B has the voice on.', 'P se čte „pí“, nezněle. B je znělé.'], Q: ['Q sounds like "cue". K sounds like "kay".', 'Q se čte „kjú“, K se čte „kej“.'], R: ['R sounds like "ar" in car.', 'R se čte „ár“.'],
  S: ['S starts with a vowel: "ess". C sounds like "see".', 'S se čte „es“, C se čte „sí“.'], T: ['T sounds like "tee", with no voice. D has the voice on.', 'T se čte „tí“, nezněle. D je znělé.'], U: ['U sounds like "you".', 'U se čte „jú“.'],
  V: ['V sounds like "vee", with one sound. W is long: "double you".', 'V se čte „ví“, W se čte „dablju“.'], W: ['W sounds like "double you". V sounds like "vee".', 'W se čte „dablju“, V se čte „ví“.'], X: ['X sounds like "ex".', 'X se čte „eks“.'],
  Y: ['Y sounds like "why". I sounds like "eye".', 'Y se čte „vaj“, I se čte „aj“.'], Z: ['Z is "zed" in Britain and "zee" in America.', 'Z se čte britsky „zed“, americky „zí“.'],
};
function spellWhy(got, want) {
  const g = got.join(''), w = want.join('');
  let i = 0; while (i < w.length && g[i] === w[i]) i++;
  if (/^\d+$/.test(w)) {
    const bad = want.map((x, n) => [got[n] || '', x]).find(([a, b]) => a !== b) || ['', ''], a = +bad[0], b = +bad[1];
    if (b >= 13 && b <= 19) return ['The end is long and strong: -TEEN. So it is 13 to 19.', 'Konec je dlouhý a přízvučný: -TEEN. Je to tedy 13 až 19.'];
    if (b >= 30 && b < 100 && b % 10 === 0) return ['The end is short: -ty. The first part is strong, so it is 30, 40, 50…', 'Konec je krátký: -ty. Přízvuk je na začátku, takže 30, 40, 50…'];
    if (b > 20 && b < 100 && a === (b % 10) * 10 + Math.floor(b / 10)) return ['English says the tens first: twenty-one is 21.', 'Angličtina říká nejdřív desítky: twenty-one je 21.'];
    if (bad[1].length > 3) return ['Long numbers are read one by one. "Oh" is 0 and "double five" is 55.', 'Dlouhá čísla se čtou po jedné číslici. „Oh“ je 0 a „double five“ je 55.'];
    if (b > 20 && b < 100) return ['Listen for two parts: first the tens (twenty, thirty), then the last number.', 'Poslouchej dvě části: nejdřív desítky (twenty, thirty), pak jednotky.'];
    return ['Listen to the start and the end of the word: three and thirteen start the same.', 'Poslouchej začátek i konec slova: three a thirteen začínají podobně.'];
  }
  if (/[0-9]/.test(w[i] || '')) return ['Listen to each number again. Try it slower.', 'Poslechni si znovu každé číslo. Zkus to pomaleji.'];
  return LETTER_WHY[w[i]] || null;
}
function runSpell(ex, stage, h) {
  const g = ex.gen;
  const slug = Object.keys(window.EXERCISES || {}).find((k) => window.EXERCISES[k] === ex);
  const rec = REC.items(slug);
  const items = rec ? spellRecRound(g, slug, rec, ex.rounds || 10) : spellRound(g, ex.rounds || 10);
  const canHear = REC.ok || SPEAK.can;
  items.forEach((it) => { if (!it.hint) it.hint = 'Listen again, slower. Write one part at a time.'; });
  let slow = false, fromClick = false;
  steps(items, h, (s, t) => `${s} / ${t} right first time. Press Start again for a new round.`, (n, st) => {
    stage.innerHTML = '';
    stopVoices();
    const it = items[n];
    const useRec = REC.ok && !!(it.rec || it.clips);
    const card = el('div', 'card spl');
    doneBefore(card, st.before);
    if (g.situation) card.append(el('p', 'splsit', g.situation));
    const pl = el('div', 'splplayer');
    const play = el('button', 'btn go splplay');
    play.type = 'button';
    play.innerHTML = '<span class="splico" aria-hidden="true"></span><span>Listen</span>';
    const slowb = el('button', 'btn ghost ic ' + (slow ? 'ic-rabbit' : 'ic-turtle'), slow ? 'Normal speed' : 'Slower');
    slowb.type = 'button';
    const voiceb = el('button', 'btn ghost splvoice', 'Change voice');
    voiceb.type = 'button';
    const vname = el('span', 'splvname', '');
    let recFailed = false;
    const showV = () => {
      if (useRec && !recFailed) { const r = REC.voice(); vname.textContent = it.clips && r ? 'Voice: ' + r.name + ' (' + r.accent + ')' : ''; return; }
      const v = SPEAK.voice(); vname.textContent = v ? 'Voice: ' + v.name.replace(/\s*\(.*\)$/, '').replace(/^(Microsoft|Google)\s+/, '') : '';
    };
    const seq = () => (it.rec ? [{ src: it.rec(slow) }] : it.clips.map((c) => ({ src: REC.base + REC.voice().id + '/' + c + '.mp3', gap: it.gap[slow ? 1 : 0] })));
    const browserSay = () => { SPEAK.say(it.parts(slow), slow ? 0.62 : 0.88, () => play.classList.remove('on')); setTimeout(showV, 50); };
    const speak = () => {
      play.classList.add('on');
      if (useRec && !recFailed) REC.play(seq(), slow && it.clips ? 0.9 : 1, () => play.classList.remove('on'), () => { recFailed = true; voiceb.style.display = ''; showV(); browserSay(); });
      else browserSay();
      const f = ins.find((x) => !x.disabled); if (f && !('ontouchstart' in window)) f.focus();
    };
    play.onclick = speak;
    slowb.onclick = () => { slow = !slow; slowb.textContent = slow ? 'Normal speed' : 'Slower'; slowb.className = 'btn ghost ic ' + (slow ? 'ic-rabbit' : 'ic-turtle'); speak(); };
    voiceb.onclick = () => { if (useRec && !recFailed) REC.next(); else SPEAK.next(); showV(); speak(); };
    if (useRec && it.rec) voiceb.style.display = 'none'; /* recorded sentences: each call has its own speaker */
    if (useRec) REC.preload(seq());
    play.addEventListener('click', () => setTimeout(() => checkV(), 300));
    pl.append(play, slowb, voiceb);
    card.append(pl, vname);
    if (!canHear) card.append(el('p', 'hint', 'This browser cannot read aloud. Open the page in Chrome, Safari or Edge, or ask your teacher to read it: press "Show what it says".'));
    const list = el('div', 'splins');
    const ins = [], marks = [];
    it.answers.forEach((a, i) => {
      const r = el('div', 'splrow');
      if (it.answers.length > 1) r.append(el('span', 'splno', (i + 1) + '.'));
      const inp = el('input', 'gapin splin');
      Object.assign(inp, { type: 'text', autocomplete: 'off', spellcheck: false, autocapitalize: 'characters', inputMode: /^[0-9]+$/.test(a) ? 'numeric' : 'text' });
      inp.setAttribute('autocorrect', 'off');
      inp.setAttribute('aria-label', it.answers.length > 1 ? 'Answer ' + (i + 1) : 'Your answer');
      inp.style.width = Math.max(5, a.length + 3) + 'ch';
      const mk = el('span', 'spldiff');
      r.append(inp, mk); list.append(r); ins.push(inp); marks.push(mk);
    });
    card.append(list);
    const hint = el('p', 'hint', '');
    const script = el('p', 'splscript', '');
    script.hidden = true;
    const row = el('div', 'row');
    const check = el('button', 'btn', 'Check');
    const reveal = el('button', 'btn ghost', 'Show answer');
    reveal.style.display = 'none';
    const said = el('button', 'btn ghost', 'Show what it says');
    said.style.display = canHear ? 'none' : '';
    said.onclick = () => { script.hidden = false; script.textContent = it.script; said.style.display = 'none'; };
    row.append(check, reveal, said);
    card.append(hint, script, row);
    /* the browser can speak but has no English voice (some phones): say so and offer the text (test 10 Dec) */
    const noV = el('p', 'hint', 'No English voice found on this device, so it may read in another voice or not at all. If you hear nothing, press "Show what it says" or ask your teacher to read it.');
    noV.hidden = true; vname.after(noV);
    const checkV = () => { if (useRec && !recFailed) { noV.hidden = true; return; } if (!SPEAK.can || SPEAK.count()) { noV.hidden = true; voiceb.style.display = ''; return; } noV.hidden = false; voiceb.style.display = 'none'; if (!script.hidden) return; said.style.display = ''; };
    setTimeout(checkV, 1500);
    const navr = st.nav();
    card.append(navr);
    let wrong = 0, locked = false;
    const tried = [];
    const done = (ok) => {
      locked = true;
      ins.forEach((x) => (x.disabled = true));
      st.record(ok, tried.length ? `${it.answers.join(' ')} · You: ${tried.join(' / ')}` : null);
      script.hidden = false;
      script.innerHTML = '';
      script.append(el('b', '', 'You heard: '), document.createTextNode(it.script));
      row.innerHTML = '';
      const nb = el('button', 'btn go', st.last ? 'Finish' : 'Next →');
      nb.onclick = () => { stopVoices(); fromClick = true; st.next(); };
      row.append(nb);
      navr.answered();
      nb.focus();
    };
    /* letters right in the right place = green, wrong = red (only when the length is the same) */
    const showDiff = (mk, got, want) => {
      mk.innerHTML = '';
      if (got.length !== want.length) { mk.textContent = got.length < want.length ? 'Something is missing.' : 'Too many.'; return; }
      got.split('').forEach((c, i) => mk.append(el('i', c === want[i] ? 'y' : 'n', c)));
    };
    check.onclick = () => {
      if (locked) return;
      if (ins.every((x) => !x.value.trim())) { hint.textContent = 'Press Listen, then write what you hear.'; return; }
      let all = true, empty = 0;
      const typed = [];
      ins.forEach((inp, i) => {
        if (inp.disabled) return;
        const got = spellNorm(inp.value), want = it.answers[i];
        typed.push(inp.value.trim() || '–');
        if (got === want) { inp.classList.remove('bad'); inp.classList.add('ok'); inp.disabled = true; marks[i].innerHTML = ''; }
        else if (!got) { all = false; empty++; inp.classList.remove('bad'); marks[i].innerHTML = ''; }
        else { all = false; inp.classList.remove('bad'); void inp.offsetWidth; inp.classList.add('bad'); showDiff(marks[i], got, want); }
      });
      if (all) { hint.textContent = wrong ? '✓ Now it is right.' : '✓ Right!'; done(wrong === 0); return; }
      if (empty && !ins.some((x) => x.classList.contains('bad'))) { hint.textContent = 'Write something in every box.'; const e1 = ins.find((x) => !x.disabled && !x.value.trim()); if (e1) e1.focus(); return; }
      wrong++; tried.push(typed.join(', '));
      hint.textContent = wrong === 1 ? 'Not yet. Listen again and fix the red one.' : 'Listen again, slower. Or show the answer.';
      if (!empty) { const w = spellWhy(ins.map((x) => spellNorm(x.value)), it.answers); if (w) { hint.textContent = 'Not yet. ' + w[0]; hint.append(el('span', 'czline', w[1])); } }
      if (wrong >= 2) reveal.style.display = '';
      const first = ins.find((x) => !x.disabled); if (first) first.select();
    };
    reveal.onclick = () => {
      ins.forEach((inp, i) => { if (!inp.disabled) { inp.value = it.show && it.show.length === it.answers.length ? it.show[i] : it.answers[i]; inp.classList.remove('bad'); inp.classList.add('ok'); marks[i].innerHTML = ''; } });
      hint.textContent = 'Listen once more and read it.';
      done(false);
    };
    ins.forEach((inp, i) => inp.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter') return;
      e.preventDefault();
      if (locked) { const go = row.querySelector('.go'); if (go) go.click(); return; }
      const nx = ins.slice(i + 1).find((x) => !x.disabled && !x.value.trim());
      if (nx) nx.focus(); else check.click();
    }));
    stage.append(card);
    showV();
    if (fromClick && canHear) speak(); /* the next item plays by itself after a tap on Next */
  });
}

/* Word Drill as a normal exercise (25 Dec 2026): the engine is practice/drill.js (window.lfDrill), the words sit in ex.words */
function runDrill(ex, stage, h) {
  if (!window.lfDrill) { stage.append(el('p', 'meta', 'The Word Drill could not load. Reload the page.')); return; }
  const host = el('div', 'dlhost'); stage.append(host);
  h.progress(0, 10);
  window.lfDrill.mount(host, { words: ex.words, set: ex.set, level: ex.level, onFinish: (r) => h.finish(`${r.right} of ${r.total} words with no mistake.`, r.right >= r.total * 0.7, r) });
}

const RUNNERS = {
  match: runMatch, quiz: runQuiz, gap: runGap, flip: runFlip, circle: runCircle, write: runWrite, dialogue: runDialogue, listen: runListen,
  wheel: runWheel, sort: runSort, order: runOrder, memory: runMemory, speak: runSpeak, spell: runSpell, drill: runDrill,
};

/* ---------- confetti ---------- */
function confetti() {
  const bits = ['#F5C842', '#2F7D4F', '#C4521F', '#3B6FD4', '#E58FA7'];
  for (let i = 0; i < 40; i++) {
    const c = el('span', 'confetti'); c.style.background = bits[i % bits.length]; if (i % 3 === 0) c.style.borderRadius = '50%';
    c.style.left = Math.random() * 100 + 'vw';
    c.style.animationDuration = 2 + Math.random() * 2 + 's';
    c.style.animationDelay = Math.random() * 0.6 + 's';
    document.body.append(c);
    setTimeout(() => c.remove(), 5000);
  }
}


/* ---------- HOW TO PLAY: one short line per exercise type, Czech behind the flag (10 Dec 2026, a student did not know what to do) ---------- */
const HOWTO = {
  quiz: ['Read the question and tap the answer you think is right. You see at once if it is correct.', 'Přečti si otázku a klepni na odpověď, která je podle tebe správná. Hned uvidíš, jestli je to dobře.'],
  gap: ['Type the missing word in the gap and press Check.', 'Napiš chybějící slovo do mezery a stiskni Check (Zkontrolovat).'],
  circle: ['In each sentence, tap the right one of the two forms.', 'V každé větě klepni na ten správný ze dvou tvarů.'],
  write: ['Write the whole sentence from the words you see, then press Check.', 'Napiš celou větu ze slov, která vidíš, a stiskni Check (Zkontrolovat).'],
  dialogue: ['Read the conversation and type the missing words in the gaps.', 'Přečti si rozhovor a doplň do mezer chybějící slova.'],
  listen: ['Press play and listen, then answer the questions. You can listen again.', 'Pusť si nahrávku, poslouchej a odpověz na otázky. Můžeš si ji pustit znovu.'],
  flip: ['Look at the word and try to remember what it means. Tap the card to turn it over, then say if you knew it.', 'Podívej se na slovo a zkus si vybavit, co znamená. Klepnutím kartu otočíš, pak řekni, jestli jsi ho znal(a).'],
  speak: ['Read the question and answer it out loud, alone or with a partner. Then compare with a possible answer.', 'Přečti si otázku a odpověz nahlas, sám/sama nebo ve dvojici. Pak si to porovnej s možnou odpovědí.'],
  wheel: ['Spin the wheel and talk about what it stops on, alone or with a partner.', 'Roztoč kolo a mluv o tom, na čem se zastaví, sám/sama nebo ve dvojici.'],
  sort: ['Drag each word into the right box, or tap the word and then the box.', 'Přetáhni každé slovo do správného rámečku, nebo klepni na slovo a pak na rámeček.'],
  order: ['Tap the words in the right order to build the sentence.', 'Klepej na slova ve správném pořadí, aby vznikla věta.'],
  drill: ['Ten words a round. Pick the translation, pick the right spelling, then write the word. A wrong answer sends the word back.', 'Deset slov v kole. Vyber překlad, vyber správný pravopis a pak slovo napiš. Když odpovíš špatně, slovo se vrátí.'],
  spell: ['Press Listen. Write the letters or numbers you hear, then press Check. You can listen again, slower, or with another voice.', 'Stiskni Listen (Poslouchej). Napiš písmena nebo čísla, která slyšíš, a stiskni Check (Zkontrolovat). Můžeš si to pustit znovu, pomaleji nebo jiným hlasem.'],
  memory: ['Turn over two cards at a time and find the pairs that belong together.', 'Otáčej vždy dvě karty a najdi dvojice, které k sobě patří.'],
  story: ['Read the story. Tap any word you don’t know: you get the meaning in English. At the end, answer the questions and tell your teacher what you think.', 'Přečti si příběh. Klepni na slovo, které neznáš: uvidíš jeho význam v angličtině. Na konci odpověz na otázky a napiš učiteli, co si o příběhu myslíš.'],
  exam: ['Read the text and answer the questions under it. Tap a word you don’t know. Press Check my answers, then Finish.', 'Přečti si text a odpověz na otázky pod ním. Klepni na slovo, které neznáš. Stiskni Check my answers (Zkontrolovat) a potom Finish (Dokončit).'],
  match: ['Tap a tile, then tap the tile that goes with it. Find all the pairs.', 'Klepni na kartičku a pak na tu, která k ní patří. Najdi všechny dvojice.'],
};
function howtoLine(ex) {
  const h = HOWTO[ex.exam ? 'exam' : ex.type];
  if (!h) return null;
  const box = el('div', 'howto');
  const en = el('p', 'howto-en');
  en.append(el('b', '', 'How to play: '), document.createTextNode(h[0]));
  const flag = el('button', 'howto-flag');
  flag.append(Object.assign(el('img'), { src: '../assets/icons/czech.svg', alt: '', width: 22, height: 22 }));
  flag.type = 'button';
  flag.title = 'Česky';
  flag.setAttribute('aria-label', 'Show this in Czech');
  flag.setAttribute('aria-expanded', 'false');
  const cz = el('p', 'howto-cz', h[1]);
  cz.lang = 'cs';
  flag.onclick = () => { const on = box.classList.toggle('cz'); flag.setAttribute('aria-expanded', String(on)); };
  en.prepend(flag);
  box.append(en, cz);
  return box;
}

/* ---------- player page ---------- */
/* one step of a playlist: the exercise's own (light) page; an exercise made in this browser (ai-…) has none and opens in play.html */
const lfStepUrl = (id, pl) => (/^ai-/.test(id) ? 'play.html?e=' + encodeURIComponent(id) + '&pl=' : 'e/' + encodeURIComponent(id) + '.html?pl=') + encodeURIComponent(pl);
function startPlayer() {
  const slug = new URLSearchParams(location.search).get('e') || window.EX_SLUG; /* EX_SLUG: the exercise's own page practice/e/<slug>.html (tools/seo/build.js) */
  if (slug && !/^ai-/.test(slug) && window.lfUse) window.lfUse('ex-' + slug, 'open'); /* anonymous play count */
  if (/^ai-[a-z0-9]+$/.test(slug || '') && window.EXERCISES && !window.EXERCISES[slug]) {
    try { const d = JSON.parse(localStorage.getItem('lf-' + slug) || 'null'); if (d && RUNNERS[d.type]) window.EXERCISES[slug] = d; } catch (e) {}
  }
  let ex = window.EXERCISES && window.EXERCISES[slug];
  if (ex) applyWhy(slug, ex);
  const root = $('#app');
  if (!ex) {
    if (window.lfLost) { root.append(el('h1', '', 'The exercise did not load'), el('p', 'meta', 'Your connection may be weak. Try again.')); return; } /* the message at the top (assets/theme.js) has the button */
    root.append(el('h1', '', 'This exercise is not here'), el('p', 'meta', 'The address may be old or not complete. If your teacher sent it, ask them to send it again.'));
    const r = el('div', 'row');
    [['btn go', 'Find an exercise', 'index.html#browse'], ['btn ghost', 'Topics', 'topics.html']].forEach(([c, t, u]) => { const a = el('a', c, t); a.href = u; r.append(a); });
    root.append(r);
    return;
  }
  document.title = ex.title;
  /* 27 Dec 2026: "All exercises" returns to the same place in the list when the student came from there, not to the top of the home page */
  const toList = (e) => { let r = null; try { r = document.referrer && new URL(document.referrer); } catch (x) {} if (r && r.origin === location.origin && /\/practice\/(index\.html)?$/.test(r.pathname) && history.length > 1) { e.preventDefault(); history.back(); } };
  const top = el('div', 'top');
  const plq = new URLSearchParams(location.search).get('pl');
  const back = el('a', 'btn ghost backbtn'); back.innerHTML = '← <span class="lbl">' + (plq ? 'Playlist' : 'All exercises') + '</span>';
  back.href = plq ? 'playlist.html?' + plq : 'index.html#browse';
  if (!plq) back.onclick = toList;
  /* a big road (practice/way.js): ?way=b1&p=1.4&s=2 = step 3 of practice 4 in stage 1, the plan is in lf-way. ?from=b1 = an extra exercise opened from the road's Practise tab */
  const WY = (() => {
    const q = new URLSearchParams(location.search), id = q.get('way') || q.get('from') || ''; if (!/^[a-z0-9-]{2,20}$/.test(id) || plq) return null;
    const home = 'road-' + id + '.html'; if (!q.get('way')) return { id, home: home + '#practise' };
    let pl = null; try { pl = (JSON.parse(localStorage.getItem('lf-way') || '{}') || {})[id]; } catch (e) { /* no storage */ }
    const i = +q.get('s'), on = !!(pl && pl.p === q.get('p') && Array.isArray(pl.s) && pl.s[i] && pl.s[i][1] === slug);
    return { id, home, p: on ? pl.p : '', s: on ? pl.s : [], i };
  })();
  if (WY) { back.innerHTML = '← <span class="lbl">My road</span>'; back.href = WY.home; back.onclick = null; back.title = 'Back to my road'; }
  back.title = plq ? 'Back to the playlist' : 'Back to all exercises';
  const title = el('h1', 'title', ex.title);
  if (ex.icon && !(/tw\/1f1[e-f]/.test(ex.icon) && !/countr|nationalit|capital|flag|europe|world|czech|brit|engl|ameri|usa|fran|german|ital|spanish|spain|japan|polish|slovak|travel|abroad/i.test(ex.title))) title.prepend(Object.assign(el('img', 'hero-ic'), { src: picSrc(ex.icon), alt: '' }));
  const fs = el('button', 'btn ghost', '⛶');
  fs.title = 'Full screen';
  fs.onclick = () => (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen());
  const pres = el('button', 'btn ghost presbtn ic ic-present', 'Present');
  pres.title = 'Present: big and clean, for a projector or a shared screen';
  pres.onclick = () => {
    const on = document.body.classList.toggle('present');
    pres.textContent = on ? '✕ Stop presenting' : 'Present';
    ps.scrollIntoView({ block: 'start' });
    if (on && document.documentElement.requestFullscreen && !document.fullscreenElement) document.documentElement.requestFullscreen().catch(() => {});
    if (!on && document.fullscreenElement) document.exitFullscreen();
  };
  const redo = el('button', 'btn ghost ic ic-restart'); redo.innerHTML = '<span class="lbl">Start again</span>';
  redo.title = 'Start this exercise again from the beginning';
  redo.onclick = () => location.reload();
  const qrb = el('button', 'btn ghost qrbtn ic ic-qr'); qrb.innerHTML = '<span class="lbl">Show </span>QR';
  qrb.title = 'Show a QR code of this exercise, so a class can scan it and play on their phones';
  qrb.onclick = () => window.lfShowQR && window.lfShowQR();
  const czb = window.lfCzButton ? window.lfCzButton() : el('span');
  /* teacher accounts (assets/teacher.js): "Share as homework" makes a ?h= link whose results go to the teacher's e-mail */
  const TCH = window.lfTeacher && window.lfTeacher.on ? window.lfTeacher : null;
  const hwCode = TCH ? TCH.hwCode() : '';
  let shb = el('span');
  if (TCH && TCH.signedIn() && !hwCode && !window.EX_HID && !ex.ai && !ex.mine && !/^ai-/.test(slug)) {
    shb = el('button', 'btn ghost sharebtn'); shb.innerHTML = '<span class="lbl">Share as homework</span><span class="shs">Homework</span>'; shb.setAttribute('aria-label', 'Share as homework');
    shb.title = 'Make a homework link and QR code. Students\' results come to your e-mail.';
    shb.onclick = () => TCH.shareDialog({ kind: 'exercise', title: ex.title + (ex.level ? ' (' + ex.level + ')' : ''), url: new URL('e/' + encodeURIComponent(slug) + '.html', document.baseURI).href });
  }
  /* 22 Dec 2026 (focus layout): the pills (back, Czech help, start again, share, QR, present, like) sit ABOVE the exercise; the page opens scrolled to the exercise, so scrolling up shows them and scrolling down shows the footer */
  /* 25 Dec 2026: B1 and higher get "I don't know the words": opens the Word Drill with the words of this exercise */
  let dkb = el('span');
  const vocabType = ['match', 'flip', 'memory'].includes(ex.type), hard = /^(B1|B2|C1|C2)/.test(ex.level || '');
  if ((hard || vocabType) && !['spell', 'speak', 'wheel', 'drill'].includes(ex.type) && !hwCode && !window.EX_HID && !ex.ai && !ex.mine) {
    const lab = vocabType ? 'Drill these words' : 'I don\'t know the words';
    dkb = el('button', 'btn ghost ic ic-unsure'); dkb.innerHTML = '<span class="lbl">' + lab + '</span>'; dkb.setAttribute('aria-label', lab);
    dkb.onclick = () => { location.href = new URL('drill.html?e=' + encodeURIComponent(slug), document.baseURI).href; };
    dkb.title = 'Practise the words of this exercise first, in a short Word Drill';
  }
  top.append(back, el('span', 'spacer'), czb, dkb, redo, shb, qrb, pres);
  if (window.lfLike) top.append(window.lfLike('ex-' + slug, ex.title));
  const bar = el('div', 'bar');
  const fill = el('i');
  bar.append(fill);
  const stage = el('div');
  const ps = el('div', 'playstage'); /* the exercise itself: fills the screen and sits in the middle */
  root.append(top, ps);
  ps.append(title);
  /* 23 Dec 2026: once the first answer is given, How to play and the example fold away; a new Next / Finish button is scrolled into view above the phone's bottom bar */
  ps.addEventListener('click', (ev) => { if (ev.target.closest && (ev.target.closest('.card') || (ev.target.closest('button') && stage.contains(ev.target))) && !ev.target.closest('.top')) { if (!ps.classList.contains('started') && window.lfProgress) window.lfProgress.opened(slug); /* only an exercise somebody began is "not finished" */ ps.classList.add('started'); } });
  /* 27 Dec 2026: tell screen readers the result. Right and wrong were only shown by colour; this hidden live region says "Correct" or "Wrong" once per answer (all types add the class ok or bad; a wrong tap also reveals the right one, so any bad means "Wrong") */
  const live = el('p'); live.setAttribute('role', 'status'); live.setAttribute('aria-live', 'polite');
  live.style.cssText = 'position:absolute;width:1px;height:1px;margin:-1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap';
  ps.append(live);
  let liveT = 0, liveOk = 0, liveBad = 0, liveRight = '';
  if (ex.type !== 'drill') new MutationObserver((list) => { /* Word Drill announces its answers itself */
    for (const m of list) {
      if (m.target === live || m.type !== 'attributes') continue;
      const was = (m.oldValue || '').split(/\s+/), now = m.target.classList;
      if (now.contains('ok') && !was.includes('ok')) liveOk++;
      if (now.contains('bad') && !was.includes('bad')) liveBad++;
      if (now.contains('ok') && !was.includes('ok') && m.target.matches('.opt,.circ')) { const c = m.target.cloneNode(true); c.querySelectorAll('.czline,.lfz').forEach((x) => x.remove()); liveRight = c.textContent.trim(); }
    }
    if (!liveOk && !liveBad) return;
    clearTimeout(liveT);
    liveT = setTimeout(() => { const w = [...stage.querySelectorAll('.card .hint')].find((x) => x.offsetParent && x.textContent.trim()), c = w && w.cloneNode(true); if (c) c.querySelectorAll('.czline,.lfz').forEach((x) => x.remove());
      live.textContent = (liveBad ? 'Wrong.' + (liveRight ? ' The right answer is: ' + liveRight + '.' : '') : 'Correct.') + (c ? ' ' + c.textContent.trim().replace(/^Wrong\. /, '') : ''); liveOk = liveBad = 0; liveRight = ''; }, 200);
  }).observe(ps, { attributes: true, attributeFilter: ['class'], attributeOldValue: true, subtree: true });
  /* 27 Dec 2026: only after the student has done something (long exercises used to open at their bottom), and "Check" / "Next page" never push the start of the exercise off the screen */
  /* after Next the new question gets the focus, so a screen reader reads it and the keyboard does not start from the top */
  ps.addEventListener('click', (ev) => { if (ev.target.closest && ev.target.closest('.btn.go,.stepnav .btn')) setTimeout(() => { const q = stage.querySelector('.card .q'); if (q && (document.activeElement === document.body || !document.activeElement)) { q.tabIndex = -1; q.focus({ preventScroll: true }); } }, 0); });
  let lastNext = null, acted = false;
  ['pointerdown', 'click', 'keydown'].forEach((t) => ps.addEventListener(t, () => { acted = true; }, true));
  new MutationObserver(() => {
    if (!acted) return;
    const nb = [...ps.querySelectorAll('button')].find((x) => /^(Next|Finish|Check)\b/.test(x.textContent.trim()) && x.offsetParent);
    if (!nb || nb === lastNext) return; lastNext = nb;
    requestAnimationFrame(() => { const r = nb.getBoundingClientRect(), lim = window.innerHeight - 110; if (r.bottom <= lim) return; const early = /^(Check|Next page)/.test(nb.textContent.trim()), room = stage.getBoundingClientRect().top - 12; const by = early ? Math.min(r.bottom - lim, room) : r.bottom - lim; if (by > 0) window.scrollBy({ top: by, behavior: 'auto' }); });
  }).observe(ps, { childList: true, subtree: true });
  /* topic photo banner, only when the exercise has no photos of its own */
  const ownPics = /"img:|"img"\s*:/.test(JSON.stringify([ex.items, ex.pairs, ex.cards, ex.prompts, ex.categories]));
  const bph = !ownPics && window.lfPhoto && window.lfPhoto(ex, false);
  if (bph) {
    const fig = el('figure', 'exbanner');
    fig.append(Object.assign(el('img'), { src: bph.src, alt: bph.alt, decoding: 'async', width: 1200, height: 600 }));
    ps.append(fig);
  }
  if (ex.ai) ps.append(el('p', 'rule-en', 'A first draft made by AI, just for you. Your teacher will check it.'));
  const how = howtoLine(ex);
  if (how) ps.append(how);
  if (ex.instructions) {
    /* 24 Dec 2026: leave out sentences the "How to play" box already says, and keyboard tips on a phone */
    const W = (t) => new Set(String(t).toLowerCase().replace(/[^a-z\s]/g, ' ').split(/\s+/).filter((w) => w.length > 3));
    const hw = how && HOWTO[ex.exam ? 'exam' : ex.type] ? W(HOWTO[ex.exam ? 'exam' : ex.type][0]) : new Set();
    const touch = window.matchMedia && matchMedia('(pointer:coarse)').matches;
    const keep = ex.instructions.split(/(?<=[.!?])\s+/).filter((sn) => {
      if (touch && /press space|arrow keys|keyboard/i.test(sn)) return false;
      const w = W(sn); if (!w.size || !hw.size) return true;
      let c = 0; w.forEach((x) => { if (hw.has(x)) c++; });
      return c / w.size < 0.6;
    });
    if (keep.length) ps.append(el('p', 'meta', keep.join(' ')));
  }
  if (hwCode) TCH.opened(hwCode);
  /* a homework link that lost its end in a message: say so, and never offer the score to somebody else */
  let hwBad = !!(TCH && TCH.hwBroken && TCH.hwBroken());
  const badNote = () => { hwBad = true; const n = hwNote || el('p', 'meta hwnote'); n.classList.add('hwbad'); n.textContent = 'This homework link is not complete, so your teacher will not get the result. Ask your teacher to send it again.'; if (!hwNote) ps.append(n); };
  /* class link: the student picks their name from the teacher's list (remembered in this browser); hwWho = {sid, name} or null */
  let hwWho = null;
  const whoOf = (c) => (TCH && TCH.who ? TCH.who(c) : Promise.resolve(null)); /* an older cached teacher.js has no class list: then students just type their name */
  const hwNote = hwCode ? el('p', 'meta hwnote', 'Homework from your teacher. When you finish, write your name and press Send: your result is shared with your teacher.') : null;
  if (hwBad) badNote();
  if (hwCode) {
    ps.append(hwNote);
    TCH.shareInfo(hwCode).catch((e) => { if (e.status === 404) badNote(); });
    /* wait for the class list for a moment, so "Who are you?" does not drop over an exercise that has already begun */
    if (TCH.who) { stage.classList.add('hwwait'); stage.inert = true; const go = () => { stage.classList.remove('hwwait'); stage.inert = false; }; whoOf(hwCode).then(go); setTimeout(go, 4000); }
    whoOf(hwCode).then((w) => {
      hwWho = w;
      if (hwBad) return;
      if (w && w.mine) {
        hwNote.textContent = 'This is your own homework link. You are only trying it out: nothing is saved.';
      } else if (w && w.sid && w.personal) {
        hwNote.textContent = 'Homework from your teacher for ' + w.name + '. When you finish, your result is shared with your teacher.';
      } else if (w && w.sid) {
        hwNote.textContent = 'Homework from your teacher. You are ' + w.name + '. When you finish, your result is shared with your teacher. ';
        const nm = el('a', '', 'Not you?'); nm.href = '#'; nm.onclick = (e) => { e.preventDefault(); TCH.notMe(hwCode).then((w2) => { hwWho = w2; hwNote.textContent = w2 && w2.name ? 'Homework from your teacher. You are ' + w2.name + '.' : 'Homework from your teacher.'; }); };
        hwNote.append(nm);
      } else if (w && w.name) {
        hwNote.textContent = 'Homework from your teacher. You are ' + w.name + '. When you finish, your result is shared with your teacher.';
      }
      try { const d = (JSON.parse(localStorage.getItem('lf-hwdone') || '{}') || {})[hwCode]; if (d && !plq && !(w && w.mine)) hwNote.append(el('span', 'hwagain', '✓ You did this on ' + new Date(d.at).toLocaleDateString('en-GB', { day: 'numeric', month: 'long' }) + (d.t ? ' (' + d.r + '/' + d.t + ')' : '') + '. You can do it again.')); } catch (e) { /* no storage */ }
    });
  }
  ps.append(bar, stage);

  /* ticks of a playlist; the same exercises given again as a new homework start unticked */
  const plKey = (ids) => 'lf-pl-' + ids.join(',') + (hwCode ? '|' + hwCode : '');
  const playlistDone = () => { try { const ids = (new URLSearchParams(plq).get('p') || '').split(',').map(decodeURIComponent).filter((id) => window.EXERCISES[id]); const d = JSON.parse(localStorage.getItem(plKey(ids)) || '{}'); return ids.every((id) => d[id]); } catch (e) { return false; } };
  const missed = [];
  /* Homework link from a follow-up e-mail (?s=<class code>): the Send box adds the class code; the student decides to send (7 Dec 2026). */
  const sTok = ((new URLSearchParams(location.search).get('s')) || '').trim();
  const autoCode = /^[a-z0-9]{6}$/.test(sTok) ? sTok : '';
  let autoSent = false;
  const helpers = {
    homework: !!hwCode,
    miss: (t) => { missed.push(t); },
    progress: (n, total) => (fill.style.width = (total ? (n / total) * 100 : 0) + '%'),
    finish: (msg, great, sc) => {
      if (great) confetti();
      if (window.lfProgress) window.lfProgress.done(slug, sc);
      if (!hwCode && !window.EX_HID && window.lfSync && window.lfSync.practised) window.lfSync.practised(slug); /* homework goes to the teacher by itself below */
      if (window.lfUse) window.lfUse('ex-' + slug, 'done');
      if (window.lfStat) window.lfStat('done/' + slug, 'Finished: ' + ex.title); /* private stats: who finished, not just opened (assets/stats.js) */
      const secs = Math.round((Date.now() - started) / 1000);
      const time = `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}`;
      let offer = () => {}, savedNote = null, hwEnd = null, autoSaved = false, saving = Promise.resolve();
      if (hwCode) {
        /* picked from the class list: the result reaches the teacher's dashboard by itself (no e-mail, nothing to press). An exercise without a score (speaking, wheel) is reported as done. */
        savedNote = el('p', 'meta hwsaved', ''); savedNote.setAttribute('role', 'status');
        window.addEventListener('lf-sent', () => { savedNote.textContent = '✓ Your result is saved for your teacher.'; savedNote.classList.remove('wait'); });
        saving = whoOf(hwCode).then((w) => {
          if (w && w.mine) { savedNote.textContent = 'You are trying your own homework link. Nothing was saved.'; return null; }
          /* the "Your homework" banner: a playlist is done when every exercise in it is done */
          if (window.lfSync && window.lfSync.hwDone && (!plq || playlistDone())) window.lfSync.hwDone(hwCode, sc && !plq ? { right: sc.right, total: sc.total } : null);
          if (!(w && (w.sid || w.name) && TCH.report)) { savedNote.textContent = 'Not sent yet. Write your name and press Send.'; savedNote.classList.add('wait'); return null; }
          savedNote.textContent = 'Saving your result for your teacher…';
          /* a typed name (not on the class list) used to be lost unless the student pressed Send */
          if (!w.sid) return TCH.send({ code: hwCode, name: w.name, title: ex.title + (ex.level ? ' (' + ex.level + ')' : ''), note: '', link: location.href.split('#')[0], done: true, score: sc ? { right: sc.right, total: sc.total } : undefined, mistakes: missed.slice(0, 60), secs, ex: plq ? slug : undefined, exTitle: plq ? ex.title : undefined })
            .then(() => { autoSaved = true; savedNote.textContent = '✓ Your result is saved for your teacher.'; }).catch(() => { savedNote.textContent = 'It did not save. Press Send below.'; savedNote.classList.add('wait'); });
          return TCH.report({ code: hwCode, sid: w.sid, score: sc ? { right: sc.right, total: sc.total } : undefined, done: true, mistakes: missed.slice(0, 60), secs, ex: plq ? slug : undefined, exTitle: plq ? ex.title : undefined })
            .then(() => { autoSaved = true; savedNote.textContent = '✓ Your result is saved for your teacher.'; }).catch((e) => { savedNote.textContent = (e && e.message) || 'It did not save. Press Send below.'; });
        });
      }
      const o = el('div', 'fin');
      const box = el('div', 'box');
      box.append(Object.assign(el('img', 'bigicon'), { src: '../assets/icons/' + (great ? 'cup' : 'like') + '.svg', alt: '', width: 64, height: 64 }), el('h2', '', great ? 'Great job!' : 'Nice try!'));
      if (sc) {
        const st = el('div', 'stats');
        const stat = (v, l) => { const d = el('div', 'stat'); d.append(el('b', '', v), el('span', '', l)); return d; };
        st.append(stat(`${sc.right}/${sc.total}`, 'score'), stat(String(sc.wrong), sc.wrong === 1 ? 'mistake' : 'mistakes'), stat(time, 'time'));
        box.append(st);
      }
      if (!sc) box.append(el('p', '', msg));
      if (savedNote) box.append(savedNote); /* "did my teacher get it?" is the first thing a student wants to know */
      if (sc && sc.box) box.append(sc.box); /* story: words you didn't know + practice (story.js) */
      const rep = () => (sc && sc.report ? '\n\n' + sc.report() : '');
      if (ex.rule) {
        const r = el('div', 'rulebox');
        r.append(el('p', 'rulehd', 'The rule'));
        [].concat(ex.rule.en || []).forEach((t) => r.append(el('p', 'rule-en', t)));
        [].concat(ex.rule.cz || []).forEach((t) => r.append(el('p', 'rule-cz', t)));
        box.append(r);
      }
      /* 28 Dec 2026: point to the page that explains this topic (EX_TOPIC from tools/seo/build.js). A new tab, so the result and the Send box stay open */
      if (window.EX_TOPIC && !(sc && sc.wrong === 0)) {
        const T = window.EX_TOPIC, a = el('a', 'topiclink', ''), b = el('span', '');
        b.append(el('b', '', T.n), el('small', '', T.t), el('small', 'czline', T.c));
        a.append(Object.assign(el('img'), { src: '../assets/icons/book.svg', alt: '', width: 28, height: 28 }), b, el('span', 'tlarrow', '→'));
        a.href = T.u; a.target = '_blank'; a.rel = 'noopener';
        box.append(a);
      }
      if (ex.ai && ex.ask) box.append(el('p', 'askq', '' + ex.ask));
      const row = el('div', 'row');
      const again = el('button', 'btn ghost', '↺ Try again');
      again.onclick = () => location.reload();
      const all = el('a', 'btn ghost backbtn', '← All exercises');
      all.href = 'index.html#browse'; all.onclick = toList;
      /* one main action: the next exercise. It stays in the topic, easiest first, and skips what was finished before (28 Dec 2026: it used to go in circles).
         A page made by tools/seo/build.js brings its own list: EX_NEXT = { n: the topic in order, r: similar ones for when the topic is finished, t: topic, l: levels, v: other volumes of this one }.
         play.html has every exercise and makes the list here: same level, most alike first. Never a wheel or a whole lesson. */
      const NX = window.EX_NEXT, has = (k) => (NX ? NX.v.includes(k) : !!window.EXERCISES[k]);
      const likeThis = () => {
        const EX = window.EXERCISES, isLvl = (t) => /^[abc][12](\/[abc][12])?$/i.test(String(t).trim()), myTags = new Set((ex.tags || []).filter((t) => !isLvl(t)).map((t) => String(t).toLowerCase()));
        const canFinish = (e) => e.type !== 'wheel' && e.type !== 'lesson' && (e.type !== 'lessonex' || FIN_LESSON_KINDS.test(e.kind));
        const pool = Object.keys(EX).filter((k) => k !== slug && !/^ai-/.test(k) && canFinish(EX[k])), sameLevel = pool.filter((k) => EX[k].level === ex.level);
        const score = (e) => (e.tags || []).filter((t) => !isLvl(t) && myTags.has(String(t).toLowerCase())).length * 3 + (ex.pack && e.pack === ex.pack ? 4 : 0) + (ex.area && e.area === ex.area ? 2 : 0) + (e.type !== ex.type ? 1 : 0);
        return (sameLevel.length ? sameLevel : pool).map((k) => [k, score(EX[k])]).sort((a, b) => b[1] - a[1]).map((x) => x[0]);
      };
      /* finished before: slug -> the last day (lf-done, written in lfProgress.done just above) */
      const doneOn = {}; try { (JSON.parse(localStorage.getItem('lf-done') || '[]') || []).forEach((x) => { const [k, d] = String(x).split('|'); if (!(doneOn[k] > d)) doneOn[k] = d || ''; }); } catch (e) { /* no storage */ }
      const inTopic = NX ? NX.n : [], alike = NX ? NX.r : likeThis(), every = inTopic.concat(alike), fresh = (l) => l.find((k) => !(k in doneOn));
      const topicNext = fresh(inTopic), longAgo = () => every.slice().sort((a, b) => (doneOn[a] < doneOn[b] ? -1 : doneOn[a] > doneOn[b] ? 1 : 0))[0];
      /* a browser that keeps nothing cannot say what is finished: then any of the list, so two exercises do not send you back and forth */
      const nextId = slug in doneOn ? topicNext || fresh(alike) || longAgo() : every[Math.floor(Math.random() * every.length)];
      const topicOver = !!(NX && NX.t && slug in doneOn && !topicNext);
      const nextB = el('a', 'btn go finnext', 'Next exercise →');
      nextB.href = 'e/' + encodeURIComponent(nextId) + '.html';
      const row2 = el('div', 'row finlinks');
      row.append(nextB);
      row2.append(again, all);
      /* a next volume that exists (slug-2, slug-3) and is not finished yet comes first as the next exercise */
      {
        const vm = slug.match(/^(.+)-(\d+)$/);
        const isVol = !!(vm && has(vm[1]) && +vm[2] >= 2);
        const v2 = (isVol ? vm[1] : slug) + '-' + (isVol ? +vm[2] + 1 : 2);
        if (has(v2) && !(v2 in doneOn)) nextB.href = 'e/' + encodeURIComponent(v2) + '.html';
      }
      const pl = new URLSearchParams(location.search).get('pl');
      if (pl) {
        const ids = (new URLSearchParams(pl).get('p') || '').split(',').map(decodeURIComponent).filter((id) => NX || window.EXERCISES[id]); /* same list as playlist.js, so the done-ticks share one key */
        const i = ids.indexOf(slug);
        /* tick this step as done when it is finished, not when it is opened (test 10 Dec) */
        if (i > -1) try { const k = plKey(ids); const d = JSON.parse(localStorage.getItem(k) || '{}'); d[slug] = 1; localStorage.setItem(k, JSON.stringify(d)); } catch (e) {}
        all.textContent = '← Back to the playlist'; all.href = 'playlist.html?' + pl; all.onclick = null;
        if (i > -1 && i < ids.length - 1) {
          nextB.remove();
          const nx = el('a', 'btn go', 'Next in your playlist →');
          nx.href = lfStepUrl(ids[i + 1], pl);
          row.append(nx);
        }
      }
      /* the topic is finished: say so, and what the button opens now */
      if (topicOver && !hwCode && !plq && nextB.parentNode) {
        const over = el('p', 'hwend topicend', `You have finished ${NX.t}${NX.l ? ' (' + NX.l + ')' : ''}. Next comes something similar, or choose a new topic.`);
        const tp = el('a', 'btn ghost', 'New topic'); tp.href = 'topics.html';
        box.append(over); row2.prepend(tp);
      }
      /* 28 Dec 2026, his rule: who came from a topic page (?path=1) is always pointed back to it. EX_PATH = { t: topic, f: its page, k: the exercises of its path, e: the page explains the topic } from tools/seo/build.js.
         Homework and playlists keep their own way. */
      /* The learning road (?road=1 to 4, practice/road.js): the same end screen, but the four, three or two exercises of that part of the road, and always the way back to it. EX_ROAD comes from tools/seo/roads.js.
         since = the day a later part opened: an exercise finished before that day does not count as repeated. */
      const qs = new URLSearchParams(location.search), RD = window.EX_ROAD, RN = RD && RD.g[+qs.get('road') - 1] ? +qs.get('road') : 0, since = /^\d{4}-\d\d-\d\d$/.test(qs.get('since') || '') ? qs.get('since') : '';
      const PA = RN ? { t: RD.t, f: RD.f, k: RD.g[RN - 1], e: RN === 1 && !(`road-${RD.s}-read` in doneOn) ? 1 : 0 } : window.EX_PATH;
      let pathSay = null;
      if (PA && !hwCode && !autoCode && !plq && (RN || qs.get('path'))) {
        const at = PA.k.indexOf(slug), stored = slug in doneOn, isDone = (k) => (stored ? k in doneOn && !(doneOn[k] < since) : PA.k.indexOf(k) <= at);
        const left = PA.k.filter((k) => !isDone(k)), len = PA.k.length, over = at > -1 && !left.length, wrong = !!(sc && sc.wrong > 0);
        const to = at > -1 && left.length ? left[0] : nextId, go = el('a', 'btn finnext', 'Next exercise →');
        go.href = 'e/' + encodeURIComponent(to) + '.html' + (RN && PA.k.includes(to) ? `?road=${RN}` + (RN === 1 ? '&path=1' : '') + (since ? '&since=' + since : '') : PA.k.includes(to) || inTopic.includes(to) ? '?path=1' : '');
        const back = el('a', 'btn', !PA.e ? (RN ? 'Back to the road' + (over ? ' →' : '') : 'Back to the topic') : over ? 'Read the explanation →' : 'See the explanation'); back.href = PA.f + (PA.e ? '#explain' : RN ? '#road' : '');
        const backFirst = (!!PA.e && (over || wrong)) || (!!RN && over);
        back.classList.add(backFirst ? 'go' : 'ghost'); go.classList.add(backFirst ? 'ghost' : 'go');
        pathSay = el('div', 'pathsay');
        if (at > -1) { const dots = el('div', 'pathdots'); PA.k.forEach((k) => dots.append(el('i', isDone(k) ? 'on' : ''))); pathSay.append(dots, el('b', '', over ? `You did all ${['', 'one', 'two', 'three', 'four'][len]} exercises.` : `${len - left.length} of ${len} done`)); }
        if (PA.e) { pathSay.append(el('p', '', over ? 'Now read the explanation. It will help. I promise.' : wrong ? 'Do you want to see the explanation, or do the next one?' : 'Do the next one, or look at the explanation.')); box.querySelectorAll('.topiclink,.topicend').forEach((x) => x.remove()); }
        row.classList.add('pathrow'); row.replaceChildren(...(over && (PA.e || RN) ? [back] : backFirst ? [back, go] : [go, back]));
        if (over && PA.e && !RN) row2.prepend(go);
        if (RN) box.querySelectorAll('.topicend').forEach((x) => x.remove());
        all.remove();
      }
      if (WY && !hwCode && !autoCode) {
        box.querySelectorAll('.topicend').forEach((x) => x.remove()); all.remove();
        const w = new URLSearchParams({ way: WY.id, p: WY.p || '' }), go = el('a', 'btn go finnext'), nx = WY.p ? WY.s[WY.i + 1] : null;
        if (!WY.p) { go.textContent = WY.home.includes('#') ? 'Back to Practise →' : 'Back to my road →'; go.href = WY.home; row.replaceChildren(...(WY.home.includes('#') ? [go, nextB] : [go])); nextB.className = 'btn ghost finnext'; }
        else {
          pathSay = el('div', 'pathsay'); const dots = el('div', 'pathdots'); WY.s.forEach((x, i) => dots.append(el('i', i <= WY.i ? 'on' : ''))); pathSay.append(dots, el('b', '', `${WY.i + 1} of ${WY.s.length} steps done`));
          if (nx) { go.textContent = { c: 'Next: the rule →', m: 'Next: the lesson →' }[nx[0]] || 'Next step →'; go.href = /^[cmt]$/.test(nx[0]) ? `${WY.home}?p=${WY.p}&s=${WY.i + 1}` : `e/${nx[1]}.html?${w}&s=${WY.i + 1}`; }
          else {
            go.textContent = 'Finish →'; go.href = `${WY.home}?p=${WY.p}&end=1`;
            const m = /^(\d+)\.(\d+)$/.exec(WY.p); /* "5 easy minutes" (p = w) move nobody forward */
            if (m) try { const k = `road-${WY.id}-n${m[1]}x${m[2]}`, d = JSON.parse(localStorage.getItem('lf-done') || '[]') || []; if (!d.some((x) => String(x).split('|')[0] === k)) { const t = new Date(); d.push(k + '|' + t.getFullYear() + '-' + String(t.getMonth() + 1).padStart(2, '0') + '-' + String(t.getDate()).padStart(2, '0')); localStorage.setItem('lf-done', JSON.stringify(d)); if (window.lfSync) window.lfSync.changed(); } } catch (e) { /* no storage */ }
          }
          row.classList.add('pathrow'); row.replaceChildren(go);
        }
      }
      /* 27 Dec 2026: homework has an end. The last (or only) exercise says so, and an exercise from outside the homework is only a quiet offer */
      if (hwCode && nextB.parentNode) {
        const all3 = !plq || playlistDone();
        hwEnd = el('p', 'hwend', all3 ? 'Your homework is finished. You can close this page.' : 'There is still something left in this homework.'); box.append(hwEnd);
        nextB.textContent = 'Practise something else →'; nextB.className = 'btn ghost finnext';
        let my = ''; try { my = localStorage.getItem('lf-my') || ''; } catch (e) {}
        let main = null;
        if (!all3) { all.textContent = 'Back to the homework →'; all.className = 'btn go'; main = all; nextB.hidden = true; }
        else if (/^[a-z0-9]{20}$/.test(my) && hwWho && hwWho.personal) { main = el('a', 'btn go', 'My homework →'); main.href = '../homework.html?t=' + my; }
        if (main) row.prepend(main);
      }
      if (window.lfLike) box.append(window.lfLike('ex-' + slug, ex.title)); /* Like / Dislike also on the finish screen (22 Dec 2026) */
      box.append(row, row2);
      /* 29 Dec 2026: the free account pop-up (account-pop.js), in place of the small log-in box. From the second finished exercise, when they go on; in a homework only when all of it is done and saved.
         Never for somebody signed in (student or teacher); after it was shown it stays away for two weeks. */
      try {
        const late = Date.now() - (+localStorage.getItem('lf-acct-pop') || 0) > 14 * 864e5, count = (JSON.parse(localStorage.getItem('lf-done') || '[]') || []).filter((x) => !/^road-/.test(x)).length;
        const whole = !plq || playlistDone();
        if (late && whole && !WY && window.lfWho && window.lfWho.suggestAccount() && (hwCode || count >= 2)) {
          const js = el('script'); js.src = 'account-pop.js?v=e37aa35d'; document.head.append(js);
          const may = () => window.lfAccountPop && window.lfSync && (!hwCode || autoSaved) && (!autoCode || autoSent);
          let shown = false;
          row.addEventListener('click', (e) => {
            const a = e.target.closest('a[href]');
            if (!a || shown || a.target === '_blank' || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || !may()) return;
            e.preventDefault(); shown = true; window.lfAccountPop(() => { location.href = a.href; });
          });
          /* a finished homework often ends here, without another tap: first they read that it is saved, then the pop-up opens (not while they write a message) */
          offer = () => setTimeout(() => { if (shown || !may() || /^(INPUT|TEXTAREA)$/.test((document.activeElement || {}).tagName || '')) return; shown = true; window.lfAccountPop(); }, 3000);
          if (hwCode) saving.then(offer);
        }
      } catch (e) { /* no storage: nothing to offer */ }
      if ((sc || hwCode) && !(WY && WY.p)) { /* between two steps of a road there is nothing to send */
        const mlist = () => (missed.length ? '\n\nMistakes:\n' + missed.slice(0, 60).map((m, i) => `${i + 1}. ${m}`).join('\n') + (missed.length > 60 ? `\n… and ${missed.length - 60} more` : '') : (sc && sc.wrong && ex.type === 'memory' ? '\n\n(Memory game: wrong tries are not listed.)' : ''));
        const scoreText = (name) => [`Name: ${name || '(no name)'}`, `Exercise: ${ex.title}${ex.level ? ' (' + ex.level + ')' : ''}`, `Score: ${sc.right} / ${sc.total}`, `Mistakes: ${sc.wrong}`, `Time: ${time}`, `Date: ${new Date().toLocaleString()}`, `Exercise link: ${location.href.split('#')[0]}`, `Code: ${autoCode}`].join('\n') + mlist() + rep();
        const post = (subject, name, message) => fetch('https://api.web3forms.com/submit', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ access_key: '076182cf-8546-4cfe-be8f-e8f8f6f88a89', subject, from_name: 'Lesson Follow-up', name: name || 'A student', message }) }).then((r) => r.json()).then((j) => { if (!j.success) throw 0; });
        if (hwCode) {
          /* a teacher's homework link (?h=): the result goes to that teacher's e-mail through the teacher server, never to Ondřej */
          let saved = ''; try { saved = localStorage.getItem('lf-name') || ''; } catch (e) {}
          const hw = el('div', 'send sendme hwsend');
          const hd = el('p', 'sendhd', 'Send your result to your teacher');
          hw.append(hd);
          TCH.shareInfo(hwCode).then((j) => { if (j.mine) { [hd, hn, hmore, ho, hr].forEach((n) => n.remove()); return; } const to = j.teacher ? ', ' + j.teacher : ''; hd.textContent = 'Send your result to your teacher' + to; saving.then(() => { if (autoSaved) { hd.hidden = true; hms.textContent = 'Write a message to your teacher' + to + ' (optional)'; hn.hidden = true; hmore.append(hr); } }); if (!j.active) { ho.textContent = 'Your teacher has switched this homework link off, so it cannot send.'; hb.disabled = true; } }).catch(() => {});
          const hn = el('input'); Object.assign(hn, { type: 'text', placeholder: 'Your name', autocomplete: 'name', maxLength: 60 }); hn.value = (hwWho && hwWho.name) || saved;
          const hm = el('input'); Object.assign(hm, { type: 'text', placeholder: 'A message for your teacher', maxLength: 500 });
          const he = el('input'); Object.assign(he, { type: 'email', placeholder: 'Your e-mail, for a copy', autocomplete: 'email', maxLength: 120 });
          const ho = el('p', 'senderr', '');
          const hb = el('button', 'btn go', 'Send');
          let hSent = false;
          hb.onclick = () => {
            if (hSent) return;
            const name = hn.value.trim();
            if (!name) { ho.textContent = 'Please write your name first, so your teacher knows who you are.'; hn.focus(); return; }
            const mine = he.value.trim();
            if (mine && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(mine)) { ho.textContent = 'Please type a full e-mail address, or leave it empty.'; he.focus(); return; }
            try { localStorage.setItem('lf-name', name); } catch (e) {}
            hSent = true; hb.disabled = true; ho.textContent = 'Sending…';
            /* first let the automatic save finish, so one try is never counted twice (saved) */
            saving.then(() => TCH.send({ code: hwCode, name, title: ex.title + (ex.level ? ' (' + ex.level + ')' : ''), note: hm.value.trim(), link: location.href.split('#')[0], done: true, saved: autoSaved, score: sc ? { right: sc.right, total: sc.total } : undefined, mistakes: missed.slice(0, 60), secs, ex: plq ? slug : undefined, exTitle: plq ? ex.title : undefined, sid: (hwWho && hwWho.sid && (autoSaved || hwWho.name === name)) ? hwWho.sid : undefined, copyTo: mine || undefined }))
              .then((j) => { if (j.noteLost) { hSent = false; hb.disabled = false; ho.textContent = 'Your result is saved, but your message could not be sent today. Please tell your teacher yourself.'; return; } ho.textContent = '✓ Sent to ' + (j.teacher || 'your teacher') + (mine ? (j.copied ? ' and to you' : ' (your copy did not send: ' + (j.copyError || 'try again') + ')') : '') + '. Thank you!'; if (savedNote) { savedNote.textContent = ho.textContent; savedNote.classList.remove('wait'); hw.hidden = true; if (hwEnd) hwEnd.hidden = false; } autoSaved = true; offer(); hb.textContent = '✓ Sent'; })
              .catch((e) => { hSent = false; hb.disabled = false; ho.textContent = e.message || "It didn't send. Check your internet and try again."; });
          };
          const hr = el('div', 'row'); hr.append(hb);
          const hmore = el('details', 'hwmore'), hms = el('summary', '', 'Add a message or get a copy (optional)'); hmore.append(hms, hm, he);
          hw.append(hn, hmore, ho, hr);
          box.append(hw);
          /* the name is still missing: that is the one thing left to do, so it stands right under the score and nothing says "finished" yet */
          saving.then(() => { if (autoSaved || !savedNote || !savedNote.classList.contains('wait')) return; savedNote.after(hw); hw.classList.add('need'); if (hwEnd) hwEnd.hidden = true; });
        } else if (autoCode) {
          /* homework link: the student decides; one press sends score, mistakes and the class code. The name is optional. */
          const subj = `Score [${autoCode}]: ${ex.title} ${sc.right}/${sc.total}`;
          let saved = ''; try { saved = localStorage.getItem('lf-name') || ''; } catch (e) {}
          const am = el('div', 'send sendme');
          am.append(el('p', 'sendhd', 'Send your result to Ondřej'));
          const an = el('input'); Object.assign(an, { type: 'text', placeholder: 'Your surname (optional)', autocomplete: 'name' }); an.value = saved;
          const ao = el('p', 'senderr', '');
          const ab = el('button', 'btn go', 'Send');
          ab.onclick = () => {
            if (autoSent) return;
            const name = an.value.trim();
            if (name) try { localStorage.setItem('lf-name', name); } catch (e) {}
            autoSent = true; ab.disabled = true; ao.textContent = 'Sending…';
            post(subj, name, scoreText(name)).then(() => { if (name && window.lfSync && window.lfSync.practised) window.lfSync.practised(slug, name); ao.textContent = '✓ Sent. Thank you!'; ab.textContent = '✓ Sent'; })
              .catch(() => { autoSent = false; ab.disabled = false; ao.textContent = "It didn't send. Check your internet and try again."; });
          };
          const ar = el('div', 'row'); ar.append(ab);
          am.append(an, ao, ar);
          box.append(am);
        } else if (!hwBad) {
        /* one click: straight to Ondřej's inbox (Web3Forms, no login; the key is public by design) */
        const me = el('details', 'send sendme');
        me.append(el('summary', '', ex.type === 'story' && !ex.exam ? 'Send my answers and words to Ondřej' : 'Send my score to Ondřej'));
        if (ex.type === 'story' && !ex.exam) me.open = true; /* the opinion text is written for the teacher, so the send box is open */
        const mn = el('input'); Object.assign(mn, { type: 'text', placeholder: 'Your surname', autocomplete: 'name' });
        try { mn.value = localStorage.getItem('lf-name') || ''; } catch (e) {}
        const mm = el('input'); Object.assign(mm, { type: 'text', placeholder: 'A message (optional)' });
        const mo = el('p', 'senderr', '');
        const mb = el('button', 'btn go', 'Send');
        mb.onclick = () => {
          const name = mn.value.trim();
          if (!name) { mo.textContent = 'Please write your surname first.'; mn.focus(); return; }
          try { localStorage.setItem('lf-name', name); } catch (e) {}
          const txt = [`Name: ${name}`, `Exercise: ${ex.title}${ex.level ? ' (' + ex.level + ')' : ''}`, `Score: ${sc.right} / ${sc.total}`, `Mistakes: ${sc.wrong}`, `Time: ${time}`, `Date: ${new Date().toLocaleString()}`, `Exercise link: ${location.href.split('#')[0]}`].join('\n') + mlist() + rep() + (mm.value.trim() ? '\n\nMessage:\n' + mm.value.trim() : '');
          mb.disabled = true; mo.textContent = 'Sending…';
          fetch('https://api.web3forms.com/submit', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify({ access_key: '076182cf-8546-4cfe-be8f-e8f8f6f88a89', subject: `Score: ${name} · ${ex.title} ${sc.right}/${sc.total}`, from_name: 'Lesson Follow-up', name, message: txt }) })
            .then((r) => r.json()).then((j) => { if (!j.success) throw 0; if (window.lfSync && window.lfSync.practised) window.lfSync.practised(slug, name); mo.textContent = '✓ Sent. Thank you!'; mb.disabled = false; mb.textContent = 'Send again'; })
            .catch(() => { mb.disabled = false; mo.textContent = "It didn't send. Check your internet and try again."; });
        };
        const r1 = el('div', 'row'); r1.append(mb);
        me.append(mn, mm, mo, r1);
        box.append(me);
        }
        if (!hwCode && window.lfTeacher && window.lfTeacher.on) {
          /* any visitor: a copy of their own result to their own e-mail */
          const cp = el('details', 'send');
          cp.append(el('summary', '', 'Send the result to my e-mail'));
          const cn = el('input'); Object.assign(cn, { type: 'text', placeholder: 'Your name (optional)', autocomplete: 'name', maxLength: 60 });
          try { cn.value = localStorage.getItem('lf-name') || ''; } catch (e) {}
          const ce = el('input'); Object.assign(ce, { type: 'email', placeholder: 'Your e-mail', autocomplete: 'email', maxLength: 120 });
          const co = el('p', 'senderr', '');
          const cb = el('button', 'btn go', 'Send to me');
          cb.onclick = () => {
            const v = ce.value.trim();
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) { co.textContent = 'Please type a full e-mail address.'; ce.focus(); return; }
            const nmv = cn.value.trim();
            const txt = [`Name: ${nmv || '(no name)'}`, `Exercise: ${ex.title}${ex.level ? ' (' + ex.level + ')' : ''}`, `Score: ${sc.right} / ${sc.total}`, `Mistakes: ${sc.wrong}`, `Time: ${time}`, `Date: ${new Date().toLocaleString()}`, `Exercise link: ${location.href.split('#')[0]}`].join('\n') + mlist() + rep();
            cb.disabled = true; co.textContent = 'Sending…';
            window.lfTeacher.copy({ email: v, name: nmv, title: ex.title + (ex.level ? ' (' + ex.level + ')' : ''), score: { right: sc.right, total: sc.total }, mistakes: missed.slice(0, 60), secs, link: location.href.split('#')[0] })
              .then(() => { co.textContent = '✓ Sent to ' + v + '. Check your inbox (and spam).'; cb.textContent = '✓ Sent'; })
              .catch((e) => { cb.disabled = false; co.textContent = e.message || "It didn't send. Try again."; });
          };
          const cr = el('div', 'row'); cr.append(cb);
          cp.append(cn, ce, co, cr);
          box.append(cp);
        }
        if (sc && !hwCode && !hwBad) {
        const send = el('details', 'send');
        send.append(el('summary', '', 'Send it to another teacher'));
        const nm = el('input'); Object.assign(nm, { type: 'text', placeholder: 'Your surname', autocomplete: 'name' });
        const to = el('input'); Object.assign(to, { type: 'email', placeholder: "Your teacher's e-mail", autocomplete: 'email' });
        const err = el('p', 'senderr', '');
        const body = () => [
          `Name: ${nm.value.trim() || '(no name)'}`,
          `Exercise: ${ex.title}${ex.level ? ' (' + ex.level + ')' : ''}`,
          `Score: ${sc.right} / ${sc.total}`,
          `Mistakes: ${sc.wrong}`,
          `Time: ${time}`,
          `Date: ${new Date().toLocaleString()}`,
          `Exercise link: ${location.href.split('#')[0]}`,
        ].join('\n') + mlist() + rep();
        const subj = () => `My score: ${ex.title} ${sc.right}/${sc.total}`;
        const ok = () => {
          const v = to.value.trim();
          if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) { err.textContent = 'Please type a full e-mail address.'; to.focus(); return null; }
          err.textContent = ''; return v;
        };
        const gm = el('button', 'btn', 'Send with Gmail');
        gm.onclick = () => { const v = ok(); if (v) window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(v)}&su=${encodeURIComponent(subj())}&body=${encodeURIComponent(body())}`, '_blank', 'noopener'); };
        const ma = el('button', 'btn ghost', 'Other mail app');
        ma.onclick = () => { const v = ok(); if (v) location.href = `mailto:${encodeURIComponent(v)}?subject=${encodeURIComponent(subj())}&body=${encodeURIComponent(body())}`; };
        const r2 = el('div', 'row'); r2.append(gm, ma);
        send.append(nm, to, err, r2);
        box.append(send);
        }
      }
      if (window.lfStamp) window.lfStamp(box, great, sc);
      { const scard = box.querySelector('.stampcard'), st = box.querySelector('.stats'); if (scard) (st || box.querySelector('h2')).after(scard); }
      if (pathSay) (box.querySelector('.stats') || box.querySelector('h2')).after(pathSay, row); /* the way on is on the first screen of a phone, also under a long rule */
      const x = el('button', 'finx', '×'); x.type = 'button'; x.setAttribute('aria-label', 'Close');
      box.prepend(x);
      o.append(box);
      document.body.append(o);
      /* a real dialog: the keyboard and the screen reader start at the result, and the page behind is asleep while it is open */
      const h2 = box.querySelector('h2'); h2.id = 'fin-h'; h2.tabIndex = -1;
      box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-labelledby', 'fin-h');
      let asleep = [];
      const sleep = () => { asleep = [...document.body.children].filter((x) => x !== o && !x.inert && !/^(SCRIPT|STYLE)$/.test(x.tagName) && !x.matches('.lfok')); asleep.forEach((x) => { x.inert = true; }); h2.focus({ preventScroll: true }); };
      const wake = () => { asleep.forEach((x) => { x.inert = false; }); asleep = []; };
      sleep();
      /* click outside the box (or press Escape) closes it; a small button brings the result back */
      const reopen = el('button', 'btn ghost reopen', 'Show my result');
      reopen.type = 'button';
      const closeFin = () => {
        o.remove(); wake(); document.removeEventListener('keydown', onKey); if (!document.querySelector('.reopen')) document.body.append(reopen); reopen.focus({ preventScroll: true });
        /* never leave an empty page behind the result: if the exercise area is empty, show a small end card */
        if (stage.offsetHeight < 60 && !stage.querySelector('.endcard')) {
          const ec = el('div', 'card endcard');
          ec.append(el('h2', '', 'Finished'));
          if (sc) ec.append(el('p', 'q', `${sc.right} / ${sc.total} right`));
          const r = el('div', 'row');
          const sh = el('button', 'btn go', 'Show my result'); sh.type = 'button'; sh.onclick = () => reopen.click();
          const ag = el('button', 'btn ghost', 'Try again'); ag.type = 'button'; ag.onclick = () => location.reload();
          r.append(sh, ag); ec.append(r); stage.append(ec); reopen.style.display = 'none';
        }
      };
      const onKey = (e) => { if (e.key === 'Escape') closeFin(); };
      o.addEventListener('click', (e) => { if (e.target === o) closeFin(); });
      x.onclick = closeFin;
      document.addEventListener('keydown', onKey);
      reopen.onclick = () => { reopen.remove(); reopen.style.display = ''; document.body.append(o); sleep(); document.addEventListener('keydown', onKey); };
    },
  };
  const started = Date.now();
  const vb = ex.exam ? null : vocabBox(ex);
  if (vb) ps.insertBefore(vb, bar);
  if (!ex.exam && !bph && !(ex.items || []).some((i) => i.img)) {
    const ics = (ex.icons && ex.icons.length ? ex.icons : [ex.icon]).filter(Boolean);
    if (ics.length) { const strip = el('div', 'iconstrip'); ics.forEach((f) => strip.append(Object.assign(el('img'), { src: picSrc(f), alt: '' }))); ps.insertBefore(strip, bar); }
  }
  const exb = workedExample(ex);
  if (exb) { ps.insertBefore(exb.box, bar); ex = exb.ex; }
  RUNNERS[ex.type](ex, stage, helpers);
  /* focus layout: open scrolled to the exercise (header + pills are just above), unless the person already scrolled */
  try { history.scrollRestoration = 'manual'; } catch (e) {}
  const teacherBar = shb.classList && shb.classList.contains('sharebtn'); /* a signed-in teacher came for "Share as homework": the page opens at the top, where the button is */
  const toStage = () => { if (!location.hash && !teacherBar) window.scrollTo(0, ps.getBoundingClientRect().top + window.scrollY); };
  toStage();
  window.addEventListener('load', () => { if (window.scrollY < 40 || Math.abs(window.scrollY - (ps.getBoundingClientRect().top + window.scrollY)) < 120) toStage(); }, { once: true });
  /* present mode: only the exercise stays; a small round button (and Esc) brings the rest back */
  const exit = el('button', 'presexit', '✕'); exit.type = 'button'; exit.title = 'Stop presenting (Esc)'; exit.setAttribute('aria-label', 'Stop presenting');
  exit.onclick = () => pres.click();
  document.body.append(exit);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && document.body.classList.contains('present')) pres.click(); });
}

/* ---------- VOCABULARY BOX: hidden at first, opened with "Show words". No Czech from B2 up. ---------- */
function vocabBox(ex) {
  const rows = window.VOCAB && window.VOCAB[ex.pack];
  if (!rows || !rows.length) return null;
  const cz = !/^(B2|C1|C2)/.test(ex.level || '');
  const wrap = el('div', 'vocabbox');
  const btn = el('button', 'btn ghost vbtn', 'Show words');
  btn.setAttribute('aria-expanded', 'false');
  const tbl = el('div', 'vtable');
  tbl.hidden = true;
  rows.forEach((r) => {
    const d = el('div', 'vrow');
    d.append(el('b', 'vw', r[0]), el('span', 'vm', r[1]), el('i', 'vx', r[2]));
    if (cz && r[3]) d.append(el('span', 'vc', r[3]));
    if (window.lfTap) d.append(window.lfTap.button(r[0], r[1], cz ? r[3] : '', ex.title, r[2]));
    tbl.append(d);
  });
  btn.onclick = () => { tbl.hidden = !tbl.hidden; btn.textContent = tbl.hidden ? 'Show words' : 'Hide words'; btn.setAttribute('aria-expanded', String(!tbl.hidden)); };
  wrap.append(btn, tbl);
  return wrap;
}

/* ---------- WORKED EXAMPLE: the first item is shown done (greyed), so the student sees how it works ---------- */
function workedExample(ex) {
  if (!['quiz', 'gap', 'circle', 'write', 'order'].includes(ex.type) || ex.example === false || ex.shuffle === false) return null;
  if (!ex.items || ex.items.length < 4) return null;
  const it = ex.items[0];
  const box = el('div', 'workex');
  box.append(el('p', 'workhd', 'Example'));
  if (it.img) box.append(Object.assign(el('img', 'workpic'), { src: picSrc(it.img), alt: '' }));
  const p = el('p', 'worktx');
  const put = (pre, ans, post) => { p.append(pre || ''); p.append(el('b', 'workans', ans)); p.append(post || ''); };
  if (ex.type === 'quiz') {
    const a = it.options[it.answer];
    if (/_{2,}/.test(it.q)) { const [x, y] = it.q.split(/_{2,}/); put(x, a, y); } else { p.append(it.q + ' '); put('→ ', a, ''); }
  } else if (ex.type === 'gap') {
    const [x, y = ''] = it.text.split('___'); put(x, [].concat(it.answer)[0], y);
  } else if (ex.type === 'circle') {
    const m = it.text.match(/^([\s\S]*?)\{([^}]*)\}([\s\S]*)$/); if (!m) return null; put(m[1], m[2].split('|')[0], m[3]);
  } else if (ex.type === 'write') {
    p.append((it.sign ? it.sign + ' ' : '') + it.prompt + ' '); put('→ ', [].concat(it.answer)[0], '');
  } else if (ex.type === 'order') {
    const w = it.text.split(/\s+/); p.append(w.slice().reverse().join(' / ') + ' '); put('→ ', it.text, '');
  }
  box.append(p);
  return { box, ex: Object.assign({}, ex, { items: ex.items.slice(1) }) };
}

/* ---------- index page ---------- */
/* Topic tags: read from the title, topic, description and instructions, plus the exercise's own tags. */
const TAG_RULES = [
  ['be', /\bverb (to )?be\b|\bam ?\/ ?is ?\/ ?are\b|\bam, is, are\b|\bwas ?\/ ?were\b|\bwas or were\b|\bi'?m not\b/],
  ['do / does', /\bdo ?\/ ?does\b|\bdo or does\b|\bdon'?t\b|\bdoesn'?t\b/],
  ['present simple', /present simple|\bhe \/ she \/ it\b|adverbs of frequency|how often/],
  ['present continuous', /present continuous|-ing now/],
  ['present perfect', /present perfect|\bjust, already, yet\b|\bfor and since\b|have you ever/],
  ['past simple', /past simple|irregular|\bwas ?\/ ?were\b|\bdid\b/],
  ['past continuous', /past continuous|narrative tense/],
  ['past perfect', /past perfect|had \+ past participle|narrative tense/],
  ['future', /\bfuture\b|\bwill\b|going to|be about to/],
  ['conditionals', /conditional|\bif\b|\bwish\b|unless|had i known|should you/],
  ['passive', /passive|have something done|get something done|it is said/],
  ['reported speech', /reported|backshift/],
  ['modal verbs', /modal|\bmust\b|\bmight\b|can'?t|\bshould\b|have to|mustn'?t|needn'?t|\bcould\b/],
  ['questions', /question|whose|\bwh-/],
  ['articles', /articles?\b|\ba ?\/ ?an\b|\bthe\b and|\bthe\b or/],
  ['prepositions', /preposition|\bin, on, at\b|\bat ?\/ ?on ?\/ ?in\b/],
  ['phrasal verbs', /phrasal/],
  ['idioms', /idiom/],
  ['collocations', /collocation|make or do|make \/ do/],
  ['word formation', /word formation|prefix|suffix|compound/],
  ['linking words', /linking|conjunction|although|discourse|albeit|contrast|connect/],
  ['comparatives', /compar|superlative|the more/],
  ['-ing or to', /-ing or to|gerund|infinitive|verb \+ -ing/],
  ['relative clauses', /relative|\bwho, which\b/],
  ['quantifiers', /countable|much, many|quantif|\bboth\b|\bneither\b|some, any/],
  ['pronouns', /pronoun|possessive|myself/],
  ['adjectives & adverbs', /adjective|adverb/],
  ['word order', /word order|inversion|cleft|build it/],
  ['formal / informal', /formal|register|e-?mail/],
  ['speaking', /speak|discuss|debate|conversation/],
  ['pronunciation', /pronunc|homophone|rhyme|sound/],
  ['travel', /travel|hotel|holiday|airport|directions|in town/],
  ['work', /\bwork\b|\bjobs?\b|office|career|business/],
  ['food', /\bfood\b|drink|restaurant|cooking/],
  ['home', /\bhome\b|rooms|furniture|\bflat\b/],
  ['health', /health|medic|body|doctor|injur/],
  ['people', /describing people|personality|appearance|relationship|family/],
  ['crime & law', /crime|\blaw\b|court|lawsuit|police/],
  ['environment', /environment|climate|planet/],
  ['news & media', /\bnews\b|media|headline/],
  ['money & shopping', /money|price|shop/],
  ['numbers & time', /number|\btime\b|dates?\b|days|months|clock/],
  ['feelings', /feeling|emotion|fear/],
  ['Czech mistakes', /czech|false friend|přechodník/],
];
const BIZ_RE = /business|office|meeting|negotiat|e-?mail|career|company|client|logistic|dispatch|with the boss/;
function tagsOf(ex) {
  const t = String([ex.title, ex.pack, ex.description, ex.instructions, ex.topic].join(' ')).toLowerCase();
  const out = (ex.tags || []).slice();
  TAG_RULES.forEach(([name, re]) => { if (re.test(t)) out.push(name); });
  if (BIZ_RE.test(String([ex.title, ex.pack, ex.topic].join(' ')).toLowerCase())) out.push('business');
  return [...new Set(out)];
}
/* search words that mean the same thing */
const SEARCH_SAME = {
  be: ['be', 'am', 'is', 'are', 'was', 'were', "i'm", "isn't", "aren't"], do: ['do', 'does', 'did', "don't", "doesn't", "didn't"],
  have: ['have', 'has', 'had'], business: ['business', 'work', 'office', 'meeting', 'email', 'e-mail'], email: ['email', 'e-mail'],
  phrasal: ['phrasal'], tense: ['tense', 'present', 'past', 'future'], vocabulary: ['vocabulary', 'vocab', 'words'], vocab: ['vocabulary', 'vocab', 'words'],
};
const SEARCH_SKIP = new Set(['vs', 'vs.', 'versus', 'v', 'or', 'and', 'x', 'compare', 'compared', 'comparing', 'difference', 'between', 'exercise', 'exercises', '/', '-', '+']);
/* Older packs, sorted for the topic menu (new packs carry their own area). */
const GRAMMAR_PACKS = ['Short Answers', 'Present Perfect', 'Modals in the Past', 'Comparing Adjectives', 'Past, Present, Future', 'Conditionals (0, 1, 2, 3)', 'Reported speech', 'Passive voice', 'Past simple and past continuous', 'Future: will and going to', 'Articles', 'Much, many, some, any', 'Adverbs of frequency', 'Gerund or infinitive', 'Possessives and pronouns', 'Wish, if only, had better', 'Questions and question words', 'GET: change of state', 'Future continuous & future perfect', 'Present perfect continuous', 'Present tenses for the future', 'Reflexive pronouns: myself, yourself', 'If alternatives: unless, in case…', 'Participle clauses (přechodníky)', 'Modal verbs: can, might, should, would', 'Conjunctions: and, but, so, because', 'This, that, these, those', 'Linking words', 'Prepositions', 'He / She / It', 'Word formation'];
const VOCAB_PACKS = ['Countries & Nationalities', 'Describe the Job', 'Body Parts & Injuries', 'Phrasal verbs', 'Everyday phrasal verbs', 'Rooms, things and furniture', 'Telling the time', 'Shopping', 'Homophones and rhymes', 'Names & Spelling', 'Picture Practice', 'Wedding', 'Travel situations', 'Hotel stay', 'The UK and British English', 'Describing a home'];
/* parts of digital lessons that are scored on their own: they have their own page digital/e/ and count as exercises (24 Dec 2026) */
const FIN_LESSON_KINDS = /^(Choose|Write|Story gaps|Sorting|Matching|True or false|Who am I\?)$/;
function startIndex() {
  const list = $('#list');
  const filters = $('#filters');
  const entries = Object.entries(window.EXERCISES).concat((window.DIGITAL || []).map((d) => ['dl:' + d.slug, {
    type: 'lesson', level: (String(d.level).match(/[ABC][12]/) || [''])[0], lvl: d.level, title: d.title,
    description: d.sub + '. ' + d.summary, topic: d.topic, color: d.color, cover: d.cover ? (/^(https?:|\/)/.test(d.cover) ? d.cover : '../digital/' + d.cover) : '', href: '../digital/lesson.html?l=' + encodeURIComponent(d.slug),
  }])).concat((window.LESSON_ACTIVITIES || []).map((a) => {
    const d = (window.DIGITAL || []).find((x) => x.slug === a.l);
    return ['la:' + a.l + ':' + a.id, {
      type: 'lessonex', kind: a.k, level: a.lv, title: a.t, description: a.d, words: a.w, area: 'other',
      pack: d ? d.title : a.l, from: d ? d.title : a.l, color: d && d.color,
      href: FIN_LESSON_KINDS.test(a.k) ? '../digital/e/' + a.l + '-' + a.id + '.html' : '../digital/lesson.html?l=' + encodeURIComponent(a.l) + '&only=' + a.id,
    }];
  }));
  let level = 'all', biz = 'all', type = 'all', pack = 'all', skill = 'all', shelf = 'all', query = '', limit = 20;
  /* four main choices (25 Dec 2026): vocabulary, listening, grammar, reading; the finer filters fold behind "More filters" */
  const isListen = (ex) => ex.type === 'listen' || ex.type === 'spell' || (ex.type === 'lessonex' && /listen/i.test(ex.kind || ''));
  const areaOfEx = (ex) => ex.area || (GRAMMAR_PACKS.includes(ex.pack) ? 'grammar' : VOCAB_PACKS.includes(ex.pack) ? 'vocab' : 'other');
  const SKILLS = { vocab: (ex) => !isListen(ex) && ex.type !== 'story' && areaOfEx(ex) === 'vocab', listen: isListen, grammar: (ex) => !isListen(ex) && ex.type !== 'story' && areaOfEx(ex) === 'grammar', read: (ex) => ex.type === 'story' };
  const PRINTABLE = { quiz: 1, gap: 1, match: 1, order: 1, sort: 1 };
  let mistakeSet = new Set(); try { mistakeSet = new Set(JSON.parse(localStorage.getItem('lf-mistakes') || '[]')); } catch (e) {}
  const fold = (t) => String(t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’‘']/g, '');
  entries.forEach(([slug, ex]) => { ex._tags = tagsOf(ex); ex._slug = slug; });
  /* three layers to search: name and tags (best), description, then the sentences inside */
  const hay = new Map(entries.map(([slug, ex]) => [slug, [
    fold([ex.title, ex.pack, ex._tags.join(' '), ex.topic, ex.from].join(' · ')),
    fold([ex.description, ex.instructions, TYPES[ex.type], ex.kind, ex.type === 'drill' ? 'missing letters add letters complete the word spelling listen and write type translate flashcards vocabulary drill' : '', ex.words, ex.level].join(' · ')),
    fold([JSON.stringify(ex.prompts || ''), JSON.stringify(ex.items || ex.pairs || ex.cards || ex.categories || '').replace(/img:[^"]*/g, '')].join(' ')),
  ]]));
  const esc = (w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  /* 1-2 letter words (be, do, at…) must be whole words, so "be" doesn't find "because"; 3 letters match the start of a word, so "hos" finds hospital while typing */
  const finder = (w) => { const vs = (SEARCH_SAME[w] || [w]).map(fold); return vs.map((v) => (v.length <= 2 || (v.length === 3 && SEARCH_SAME[w]) ? new RegExp(`(^|[^a-z])${esc(v)}($|[^a-z])`) : v.length === 3 && !SEARCH_SAME[w] ? new RegExp(`(^|[^a-z])${esc(v)}`) : { test: (s) => s.includes(v) })); };
  /* a tag that says exactly what you typed ("be vs do", "phrasal verbs") wins */
  const tagWords = (t) => fold(t).split(/[\s\/,;+&]+/).filter((w) => w && !SEARCH_SKIP.has(w)).sort().join(' ');
  const scoreOf = (slug, ex, words, raw, any) => {
    if (!words.length) return 1;
    const [a, b, c] = hay.get(slug);
    let sc = 0, all = true;
    words.forEach((f) => { const hit = (s) => f.some((r) => r.test(s)); const p = hit(a) ? 10 : hit(b) ? 3 : hit(c) ? 1 : 0; if (!p) all = false; sc += p; });
    if (raw && ex._tags.some((t) => tagWords(t) === raw)) sc += 50;
    if (raw && fold(ex.pack || '').includes(fold(query))) sc += 20;
    return all || any ? sc : 0;
  };

  /* shelf: what you starred (Like) and what you opened lately, both from this browser */
  const likeKey = (slug, ex) => (ex.type === 'lesson' ? 'lesson-' : 'ex-') + slug;
  const starred = () => { const o = new Set(); entries.forEach(([slug, ex]) => { try { if (localStorage.getItem('lf-like-' + likeKey(slug, ex)) === 'like') o.add(slug); } catch (e) {} }); return o; };
  const recents = () => { try { return JSON.parse(localStorage.getItem('lf-recent') || '[]').map((k) => String(k).replace(/^ex-/, '')); } catch (e) { return []; } };
  /* smarter search: Czech words, level words ("beginner"), and typos */
  const CZQ = { 'trpny rod': 'passive', 'maturita': 'exam', 'maturitni': 'exam', 'slovosled': 'word order', 'tazaci dovetky': 'question tags', 'neprima rec': 'reported speech', 'minuly cas': 'past simple', 'minuly': 'past', 'pritomny': 'present', 'budouci': 'future', 'predpritomny': 'present perfect', 'predminuly': 'past perfect', 'clen': 'articles', 'cleny': 'articles', 'podminkove': 'conditionals', 'podminka': 'conditionals', 'trpny': 'passive', 'predlozky': 'prepositions', 'predlozka': 'prepositions', 'nepravidelna': 'irregular', 'frazova': 'phrasal', 'frazove': 'phrasal', 'slovesa': 'verbs', 'sloveso': 'verbs', 'slovicka': 'vocabulary', 'slovni zasoba': 'vocabulary', 'gramatika': 'grammar', 'poslech': 'listening', 'cteni': 'story', 'psani': 'write', 'mluveni': 'speaking', 'chybejici pismena': 'missing letters', 'doplnit': 'gap', 'doplnovacka': 'gap', 'spojovani': 'matching', 'razeni': 'order', 'obchodni': 'business', 'prace': 'work', 'cestovani': 'travel', 'jidlo': 'food', 'rodina': 'family', 'nakupovani': 'shopping', 'zdravi': 'health', 'nemocnice': 'hospital', 'ucetnictvi': 'accounting', 'pocasi': 'weather', 'barvy': 'colours', 'cisla': 'numbers', 'cas': 'time', 'otazky': 'questions', 'zaporne': 'negative', 'modalni': 'modal', 'porovnavani': 'comparatives', 'vztazne': 'relative', 'nepima rec': 'reported speech', 'zakladni': 'a1', 'zacatecnik': 'a1', 'pokrocily': 'c1' };
  const LVW = { beginner: 'A1', elementary: 'A2', 'pre-intermediate': 'A2', preintermediate: 'A2', intermediate: 'B1', 'upper-intermediate': 'B2', upperintermediate: 'B2', advanced: 'C1', zacatecnik: 'A1', pokrocily: 'C1' };
  const czx = (q) => { let t = ' ' + fold(q) + ' '; let hit = false; Object.keys(CZQ).sort((a, b) => b.length - a.length).forEach((k) => { if (t.includes(' ' + k + ' ') || (k.length > 5 && t.includes(' ' + k))) { t = t.replace(new RegExp(' ' + esc(k) + '[a-z]* '), ' ' + CZQ[k] + ' '); hit = true; } }); return hit ? t.trim() : q; };
  let vocabSet = null;
  const dl = (a, b) => { const m = a.length, n = b.length, d = []; for (let i = 0; i <= m; i++) { d[i] = [i]; } for (let j = 1; j <= n; j++) d[0][j] = j; for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) { d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1); } return d[m][n]; };
  const fixTypo = (w) => { if (w.length < 4) return w; if (!vocabSet) { vocabSet = new Set(); [...hay.values()].forEach((h) => h[0].split(/[^a-z]+/).forEach((x) => x.length > 3 && vocabSet.add(x))); } if (vocabSet.has(w)) return w; let best = w, bd = w.length > 6 ? 3 : 2; vocabSet.forEach((v) => { if (Math.abs(v.length - w.length) < 2) { const d = dl(w, v); if (d < bd) { bd = d; best = v; } } }); return best; };
  const busy = (ex) => ex._tags.includes('business');
  /* back from an exercise: the same number of cards and the same place in the list (27 Dec 2026) */
  const keepList = () => { try { sessionStorage.setItem('lf-list', JSON.stringify({ q: location.search, n: limit, y: Math.round(scrollY) })); } catch (e) {} };
  window.addEventListener('pagehide', keepList);
  const render = (more) => {
    if (!more) limit = 20;
    list.innerHTML = '';
    document.querySelectorAll('.morewrap').forEach((m) => m.remove());
    let plain = czx(query).split(/[\s\/,;+&]+/).filter((w) => w && !SEARCH_SKIP.has(w));
    /* level words: "beginner", "b1" narrow the level instead of being searched as text */
    let qLevel = null; plain = plain.filter((w) => { const l = /^[abc][12]$/.test(w) ? w.toUpperCase() : LVW[w]; if (l) { qLevel = l; return false; } return true; });
    const stars = shelf === 'star' ? starred() : null, rec = shelf === 'recent' ? recents() : null;
    let words = plain.map(finder), raw = plain.slice().sort().join(' ');
    const pass = (ex, skip) => (type === 'all' || ex.type === type || (type === 'listen' && (ex.type === 'spell' || (ex.type === 'lessonex' && /listen/i.test(ex.kind || ''))))) && (skip === 'level' || ((level === 'all' || ex.level === level) && (!qLevel || ex.level === qLevel))) && (!stars || stars.has(ex._slug)) && (!rec || rec.includes(ex._slug)) && (biz === 'all' || (biz === 'biz' ? busy(ex) : !busy(ex))) && (pack === 'all' || ex.pack === pack) && (skip === 'skill' || skill === 'all' || SKILLS[skill](ex));
    const pool = entries.filter(([, ex]) => pass(ex));
    /* a typo is mended first (27 Dec 2026), so the numbers on the big choices count what the list below really shows */
    let fixed = '';
    if (plain.length && !entries.some(([slug, ex]) => scoreOf(slug, ex, words, raw, false) > 0)) {
      const mended = plain.map((w) => fixTypo(w));
      if (mended.join(' ') !== plain.join(' ')) { const w2 = mended.map(finder), r2 = mended.slice().sort().join(' '); if (entries.some(([slug, ex]) => scoreOf(slug, ex, w2, r2, false) > 0)) { words = w2; raw = r2; fixed = mended.join(' '); } }
    }
    /* 25 Dec 2026: numbers on the big choices follow the search and the other filters, so you see where the exercises are before you tap */
    const hits = (skip) => entries.filter(([slug, ex]) => pass(ex, skip) && scoreOf(slug, ex, words, raw, false) > 0);
    if (window.lfCounts) window.lfCounts(hits('skill'), hits('level'));
    if (window.lfChips) window.lfChips(plain);
    const rank = (any) => pool.map(([slug, ex], i) => [slug, ex, scoreOf(slug, ex, words, raw, any), i]).filter((x) => x[2] > 0).sort((x, y) => y[2] - x[2] || x[3] - y[3]);
    let shown = rank(false), near = false;
    if (rec) shown.sort((x, y) => rec.indexOf(x[0]) - rec.indexOf(y[0]));
    if (!shown.length && words.length > 1) { shown = rank(true).slice(0, 40); near = shown.length > 0; }
    if (fixed) list.append(el('p', 'sub near', 'Showing results for \u201C' + fixed + '\u201D.'));
    if (near) list.append(el('p', 'sub near', 'Nothing has all of those words. These come closest:'));
    shown.slice(0, limit).forEach(([slug, ex]) => {
        const a = el('a', 'ex' + (ex.type === 'lesson' ? ' t-lessoncard' : ex.type === 'lessonex' ? ' t-lessonex' : ''));
        a.href = ex.href || (/^ai-/.test(slug) ? `play.html?e=${encodeURIComponent(slug)}` : `e/${encodeURIComponent(slug)}.html`);
        if (ex.color) a.style.setProperty('--c', ex.color);
        /* 22 Dec 2026 card: own type icon on a tile, one quiet kind-and-level line, Like/Dislike + plays below */
        const ic = el('span', 'ex-ic'); ic.setAttribute('aria-hidden', 'true');
        ic.append(Object.assign(el('img'), { src: '../assets/icons/' + (CARD_ICON[ex.type] || 'doc') + '.svg', alt: '', width: 32, height: 32, loading: 'lazy' }));
        if (window.lfArt) { const art = el('div', 'ex-art t-' + ex.type); art.setAttribute('aria-hidden', 'true'); art.innerHTML = window.lfArt(ex.type, ex.kind); a.prepend(art); a.classList.add('hasart'); }
        const body = el('div', 'ex-b');
        const lvl = ex.level ? (ex.lvl || ex.level) : '';
        body.append(el('p', 'ex-k', (ex.type === 'lessonex' ? 'From a lesson · ' + ex.kind : TYPES[ex.type]) + (lvl ? ' · ' + lvl : '')), el('h2', '', ex.title), el('p', 'ex-d', ex.description || ''));
        if (ex.type === 'drill') {
          /* what you will do, shown as small icon pills (his ask 25 Dec: understand at a glance) */
          const ts = el('div', 'tasks'); ts.setAttribute('aria-label', 'Tasks inside');
          [['quiz', 'Pick'], ['gap', 'Missing letters'], ['listen', 'Listen'], ['write', 'Type']].forEach(([i, t]) => { const c = el('span', 'task'); c.append(Object.assign(el('img'), { src: '../assets/icons/' + i + '.svg', alt: '', width: 16, height: 16, loading: 'lazy' })); if (i === 'gap') { c.append(el('span', 'pre', 'Missing '), 'letters'); c.setAttribute('aria-label', 'Missing letters'); } else c.append(t); ts.append(c); });
          body.append(ts);
        } else if (ex.from) body.append(el('p', 'packtag', 'In the lesson: ' + ex.from));
        else if (ex.pack) body.append(el('p', 'packtag', ex.pack));
        if (ex.topic) body.append(el('p', 'packtag', 'Whole digital lesson · ' + ex.topic));
        const tg = [ex.area === 'grammar' ? 'grammar' : ex.area === 'vocab' ? 'vocabulary' : null].concat(ex._tags).filter(Boolean);
        if (tg.length) {
          const tw = el('div', 'tags');
          [...new Set(tg)].slice(0, 3).forEach((t) => {
            const b = el('button', 'tag' + (t === 'business' ? ' biz' : ''), (t === 'business' ? 'business' : t));
            b.type = 'button';
            b.title = 'Show all exercises about ' + t;
            b.onclick = (e) => { e.preventDefault(); e.stopPropagation(); search.value = t; query = fold(t); filters.classList.add('searching'); render(); search.scrollIntoView({ block: 'center', behavior: 'smooth' }); };
            tw.append(b);
          });
          body.append(tw);
        }
        if (mistakeSet.has(slug)) body.append(el('p', 'packtag tag-review', 'To review: you had a mistake here last time'));
        /* Like / Dislike, plays and finished counts stay on every card (his ask 22 Dec 2026): he compares exercises at a level by these */
        if (window.lfLike) {
          const lr = window.lfLike((ex.type === 'lesson' ? 'lesson-' : 'ex-') + slug, ex.title);
          if (PRINTABLE[ex.type] && !ex.href && !/^ai-/.test(slug) && !/img:/.test(JSON.stringify(ex.items || ex.pairs || ex.categories || ''))) {
            const pb = el('button', 'lfl-b lfl-print'); pb.type = 'button';
            pb.innerHTML = '<span class="lfl-i"></span><span class="lfl-t">Print</span>';
            pb.setAttribute('aria-label', 'Print a worksheet: ' + ex.title);
            pb.onclick = (e) => { e.preventDefault(); e.stopPropagation(); location.href = 'print.html?e=' + encodeURIComponent(slug); };
            lr.insertBefore(pb, lr.querySelector('.lfl-u'));
          }
          a.append(ic, body, lr); /* row under icon + text, full card width, so the three pills fit on one line */
        } else a.append(ic, body);
        list.append(a);
      });
    if (!shown.length) {
      const no = el('div', 'nores');
      no.append(el('p', 'sub', shelf === 'star' && !starred().size ? 'Nothing starred yet. Tap Like on an exercise and it waits for you here.' : shelf === 'recent' && !recents().length ? 'Nothing here yet. Exercises you open will show up here.' : 'No exercise matches. Try another word, or clear the filters.'));
      const go = el('p', 'nores-l');
      [['all.html', 'All topics'], ['level.html', 'Find your level']].forEach(([h, t]) => { const a = el('a', 'btn ghost', t); a.href = h; go.append(a); });
      no.append(go); list.append(no);
    }
    if (shown.length > limit) {
      const left = shown.length - limit;
      const mw = el('div', 'morewrap');
      const mb = el('button', 'btn moreb', `Show ${Math.min(20, left)} more`);
      mb.type = 'button';
      mb.onclick = () => { const y = scrollY; limit += 20; render(true); scrollTo(0, y); keepList(); };
      mw.append(el('p', 'morec', `You've seen ${limit} of ${shown.length}`), mb);
      list.after(mw);
    }
    const nl = shown.filter(([, e]) => e.type === 'lesson').length;
    /* "exercises" = ones you can finish: not wheels (talk prompts) and not speaking/word-list parts inside lessons (24 Dec 2026); if the filter shows only those, count them */
    const nfin = shown.filter(([, e]) => e.type !== 'lesson' && e.type !== 'wheel' && (e.type !== 'lessonex' || FIN_LESSON_KINDS.test(e.kind))).length, ne = nfin || shown.length - nl;
    count.textContent = [ne || !nl ? `${ne} ${ne === 1 ? 'exercise' : 'exercises'}` : '', nl ? `${nl} ${nl === 1 ? 'lesson' : 'lessons'}` : ''].filter(Boolean).join(' · ');
  };
  const srow = el('div', 'searchrow');
  const search = el('input', 'search');
  Object.assign(search, { type: 'search', placeholder: 'Search: be vs do, past simple, phrasal verbs, business…', autocomplete: 'off' });
  search.setAttribute('aria-label', 'Search the exercises');
  const count = el('span', 'count');
  search.oninput = () => { query = fold(search.value.trim()); filters.classList.toggle('searching', !!query); render(); };
  srow.append(search, count);
  filters.append(srow);
  const group = (label, values, names, set, allName) => {
    const row = el('div', 'frow');
    row.append(el('span', 'flabel', label));
    const btns = el('div', 'fbtns');
    row.append(btns);
    ['all', ...values].forEach((v) => {
      const b = el('button', 'fbtn' + (v === 'all' ? ' on' : ''), v === 'all' ? (allName || 'All') : names[v] || v);
      b.onclick = () => {
        set(v);
        row.querySelectorAll('.fbtn').forEach((x) => x.classList.toggle('on', x === b));
        render();
      };
      btns.append(b);
    });
    filters.append(row);
  };
  const levels = [...new Set(entries.map(([, e]) => e.level).filter(Boolean))].sort();
  const types = Object.keys(TYPES).filter((t) => entries.some(([, e]) => e.type === t)).sort((a, b) => TYPES[a].localeCompare(TYPES[b])); /* A to Z, his ask 10 Dec */
  let autoLv = false; /* the level came from the level test, the visitor did not tap it here */
  group('Level', levels, {}, (v) => { level = v; autoLv = false; });
  { const qp = new URLSearchParams(location.search); let ql = qp.get('level'); /* from the level test: index.html?level=B1 */
    /* 26 Dec 2026: a student who took the level test opens the list at that level; "All" is one tap away. Not when a link already chose something. */
    if (!ql && !qp.get('q') && !qp.get('skill') && !qp.get('pack')) { try { ql = localStorage.getItem('lf-level') || ''; } catch (e) { ql = ''; } autoLv = !!ql; }
    if (autoLv && qp.get('shelf')) { ql = ''; autoLv = false; }
    if (ql && levels.includes(ql)) { level = ql; const fr = filters.querySelector('.frow'); if (fr) fr.querySelectorAll('.fbtn').forEach((x) => x.classList.toggle('on', x.textContent === ql)); } }
  /* Business is its own switch, so it combines with a level (A1 + Business) */
  if (entries.some(([, e]) => busy(e))) group('English', ['everyday', 'biz'], { everyday: 'Everyday', biz: 'Business' }, (v) => (biz = v), 'Both');
  group('Type', types, TYPES, (v) => (type = v));
  const packs = [...new Set(entries.map(([, e]) => e.pack).filter(Boolean))].sort((a, b) => a.localeCompare(b));
  if (packs.length) {
    const row = el('div', 'frow');
    row.append(el('span', 'flabel', 'Lesson / topic'));
    const sel = el('select', 'fsel');
    sel.append(new Option('All lessons and topics', 'all'));
    const areaOf = (p) => { const e = entries.find(([, x]) => x.pack === p)[1]; return e.area || (GRAMMAR_PACKS.includes(p) ? 'grammar' : VOCAB_PACKS.includes(p) ? 'vocab' : 'other'); };
    [['grammar', 'Grammar'], ['vocab', 'Vocabulary'], ['other', 'From lessons, speaking and more']].forEach(([k, label]) => {
      const og = document.createElement('optgroup');
      og.label = label;
      packs.filter((p) => areaOf(p) === k).forEach((p) => og.append(new Option(p, p)));
      if (og.children.length) sel.append(og);
    });
    sel.onchange = () => { pack = sel.value; render(); };
    row.append(sel);
    filters.append(row);
  }
  /* 25 Dec 2026: four big choices always visible, the other filters fold behind one "More filters" button on every screen */
  { const allRows = [...filters.querySelectorAll('.frow')]; const lvRow = allRows[0]; lvRow.classList.add('lvrow'); lvRow.setAttribute('role', 'group'); lvRow.setAttribute('aria-label', 'Level'); const rows = allRows.slice(1); const wrap = el('div', 'fwrap'); rows.forEach((r) => wrap.append(r)); filters.append(wrap);
    const sk = el('div', 'skills'); sk.setAttribute('role', 'group'); sk.setAttribute('aria-label', 'What do you want to practise?');
    [['all', 'All'], ['vocab', 'Vocabulary'], ['listen', 'Listening'], ['grammar', 'Grammar'], ['read', 'Reading']].forEach(([k, label]) => {
      const b = el('button', 'sk' + (k === 'all' ? ' on' : ''), label); b.type = 'button';
      b.onclick = () => { skill = k; sk.querySelectorAll('.sk').forEach((x) => x.classList.toggle('on', x === b)); render(); };
      sk.append(b);
    });
    const tg = el('button', 'ftoggle', 'More filters'); tg.type = 'button'; tg.setAttribute('aria-expanded', 'false'); srow.after(sk); sk.after(lvRow); lvRow.after(tg);
    const upd = () => { const n = rows.filter((r) => { const on = r.querySelector('.fbtn.on'); const sl = r.querySelector('select'); return sl ? sl.value !== 'all' : on && on !== r.querySelector('.fbtn'); }).length; tg.textContent = 'More filters' + (n ? ' (' + n + ')' : ''); };
    tg.onclick = () => { const o = filters.classList.toggle('fopen'); tg.setAttribute('aria-expanded', o); };
    filters.addEventListener('click', upd); filters.addEventListener('change', upd); upd();
    /* my shelf: stars (Like) and recent, one compact row */
    const sh = el('div', 'shelf'); sh.setAttribute('role', 'group'); sh.setAttribute('aria-label', 'My shelf');
    const shB = {};
    [['star', 'Starred', 'like'], ['recent', 'Recent', 'clock']].forEach(([k, label, ic]) => {
      const b = el('button', 'shb'); b.type = 'button'; b.append(Object.assign(el('img'), { src: '../assets/icons/' + ic + '.svg', alt: '', width: 18, height: 18 }), el('span', 'shl', label), el('span', 'shn', '0'));
      b.onclick = () => { shelf = shelf === k ? 'all' : k; if (shelf !== 'all' && autoLv) { autoLv = false; reset.level(); upd(); } refreshShelf(); render(); };
      shB[k] = b; sh.append(b);
    });
    const refreshShelf = () => { const n = { star: starred().size, recent: recents().filter((x) => entries.some(([s]) => s === x)).length }; Object.keys(shB).forEach((k) => { shB[k].querySelector('.shn').textContent = n[k]; shB[k].classList.toggle('on', shelf === k); shB[k].classList.toggle('zero', !n[k] && shelf !== k); shB[k].setAttribute('aria-pressed', shelf === k); }); };
    lvRow.after(sh); tg.before(sh); refreshShelf();
    window.addEventListener('pageshow', refreshShelf);
    const skBtn = {}; [...sk.children].forEach((b, i) => { skBtn[['all', 'vocab', 'listen', 'grammar', 'read'][i]] = b; });
    const names = { all: 'All', vocab: 'Vocabulary', listen: 'Listening', grammar: 'Grammar', read: 'Reading' };
    window.lfCounts = (bySkill, byLevel) => {
      const fin = bySkill.filter(([, ex]) => ex.type !== 'lesson' && ex.type !== 'wheel' && (ex.type !== 'lessonex' || FIN_LESSON_KINDS.test(ex.kind))); /* same count as the line under the search: only exercises you can finish (26 Dec 2026) */
      Object.keys(skBtn).forEach((k) => { const n = k === 'all' ? fin.length : fin.filter(([, ex]) => SKILLS[k](ex)).length; skBtn[k].textContent = names[k] + ' ' + n; skBtn[k].classList.toggle('zero', !n && k !== skill); });
      [...lvRow.querySelectorAll('.fbtn')].slice(1).forEach((b) => { const n = byLevel.filter(([, ex]) => ex.level === b.textContent).length; b.classList.toggle('zero', !n && level !== b.textContent); b.title = n + ' ' + (n === 1 ? 'exercise' : 'exercises'); });
    };
    /* what is switched on, each one removable, plus one Clear all */
    const chips = el('div', 'achips'); chips.setAttribute('aria-label', 'Active filters'); sk.before(chips);
    const setBtn = (row, label) => row.querySelectorAll('.fbtn').forEach((x) => x.classList.toggle('on', x.textContent === label));
    const reset = {
      query: () => { search.value = ''; query = ''; filters.classList.remove('searching'); },
      skill: () => { skill = 'all'; sk.querySelectorAll('.sk').forEach((x) => x.classList.toggle('on', x === skBtn.all)); },
      level: () => { level = 'all'; setBtn(lvRow, 'All'); },
      biz: () => { biz = 'all'; setBtn(rows.find((r) => /English/.test(r.textContent)) || lvRow, 'Both'); },
      type: () => { type = 'all'; setBtn(rows.find((r) => /^Type/.test(r.textContent)) || lvRow, 'All'); },
      shelf: () => { shelf = 'all'; refreshShelf(); },
      pack: () => { pack = 'all'; const sl = filters.querySelector('select.fsel'); if (sl) sl.value = 'all'; },
    };
    window.lfChips = () => {
      chips.innerHTML = '';
      const on = [];
      if (query) on.push(['query', '\u201C' + search.value.trim() + '\u201D']);
      if (shelf !== 'all') on.push(['shelf', shelf === 'star' ? 'Starred' : 'Recent']);
      if (skill !== 'all') on.push(['skill', names[skill]]);
      if (level !== 'all') on.push(['level', level]);
      if (biz !== 'all') on.push(['biz', biz === 'biz' ? 'Business' : 'Everyday']);
      if (type !== 'all') on.push(['type', TYPES[type] || type]);
      if (pack !== 'all') on.push(['pack', pack]);
      chips.hidden = !on.length;
      on.forEach(([k, label]) => { const b = el('button', 'achip', label); b.type = 'button'; b.setAttribute('aria-label', 'Remove filter: ' + label); b.onclick = () => { reset[k](); upd(); render(); }; chips.append(b); });
      if (on.length > 1) { const c = el('button', 'achip clear', 'Clear all'); c.type = 'button'; c.onclick = () => { Object.values(reset).forEach((f) => f()); upd(); render(); }; chips.append(c); }
      try { const u = new URLSearchParams(); if (query) u.set('q', search.value.trim()); if (skill !== 'all') u.set('skill', skill); if (shelf !== 'all') u.set('shelf', shelf); if (level !== 'all') u.set('level', level); history.replaceState(null, '', location.pathname + (u.toString() ? '?' + u : '') + location.hash); } catch (e) {}
    };
    /* "Jump to": while you type, the topics whose name fits, with how many exercises each has */
    const jump = el('div', 'jumpto'); jump.hidden = true; srow.after(jump);
    const packN = {}; entries.forEach(([, ex]) => { if (ex.pack) packN[ex.pack] = (packN[ex.pack] || 0) + 1; });
    search.addEventListener('input', () => {
      jump.innerHTML = ''; const q = fold(search.value.trim());
      const hit = q.length < 2 ? [] : Object.keys(packN).filter((p) => fold(p).includes(q) && p !== pack).sort((a, b) => packN[b] - packN[a]).slice(0, 6);
      jump.hidden = !hit.length; if (!hit.length) return;
      jump.append(el('span', 'jt-l', 'Jump to a topic:'));
      hit.forEach((p) => { const b = el('button', 'jt', p + ' \u00B7 ' + packN[p]); b.type = 'button'; b.onclick = () => { pack = p; const sl = filters.querySelector('select.fsel'); if (sl) sl.value = p; reset.query(); jump.hidden = true; upd(); render(); }; jump.append(b); });
    });
  }
  /* come back to the same search: ?q=, ?skill=, ?level= (the level test already uses ?level=) */
  { const u = new URLSearchParams(location.search), q0 = u.get('q'), s0 = u.get('skill');
    if (s0 && SKILLS[s0]) { skill = s0; const i = ['all', 'vocab', 'listen', 'grammar', 'read'].indexOf(s0); const bs = filters.querySelectorAll('.sk'); bs.forEach((x, j) => x.classList.toggle('on', j === i)); }
    if (u.get('shelf') === 'star' || u.get('shelf') === 'recent') { shelf = u.get('shelf'); }
    if (q0) { search.value = q0; query = fold(q0.trim()); } }
  let back = null; try { const nav = performance.getEntriesByType('navigation')[0]; back = nav && nav.type === 'back_forward' ? JSON.parse(sessionStorage.getItem('lf-list') || 'null') : null; } catch (e) {}
  if (back && back.q === location.search && back.n > 0) { limit = back.n; render(true); if (back.y) requestAnimationFrame(() => scrollTo(0, back.y)); } else render();
  filters.classList.toggle('searching', !!query);
  const credit = el('p', 'credit');
  credit.append('Photos: ');
  const ua = el('a', '', 'Unsplash');
  ua.href = 'https://unsplash.com/license';
  ua.target = '_blank';
  ua.rel = 'noopener';
  credit.append(ua, ' (free under the Unsplash License) and ');
  const pa = el('a', '', 'Pixabay');
  pa.href = 'https://pixabay.com';
  pa.target = '_blank';
  pa.rel = 'noopener';
  credit.append(pa, ' (free to use under the Pixabay Content License). Icons: drawn by Lesson Follow Up.');
  list.after(credit);
}
