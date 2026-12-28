/* Digital lesson player: loads lessons/<slug>.js (window.LESSONS[slug]) and builds the page in that lesson's own design.
   Student mode: answers and notes are saved in this browser (localStorage) only.
   A teacher link (?t=...) carries the teacher's name and e-mail, so the student can send the result to them. */
(function () {
  "use strict";
  var EMAIL = "onrejveverka@gmail.com";
  var SEND_KEY = "076182cf-8546-4cfe-be8f-e8f8f6f88a89"; /* Web3Forms access key for Ondřej's inbox (public by design) */
  /* Homework link from a follow-up e-mail (?s=<class code>, 7 Dec 2026): the student still decides to send; the name is optional and the code goes with the answers. */
  var CLASS = (new URLSearchParams(location.search).get("s") || "").trim(); if (!/^[a-z0-9]{6}$/.test(CLASS)) CLASS = "";
  var params = new URLSearchParams(location.search);
  var slug = params.get("l") || window.DL_SLUG || ""; /* DL_SLUG: the lesson's own page digital/l/<slug>.html (tools/seo/build.js) */
  try { var ps = document.createElement("script"); ps.src = new URL("../assets/progress.js?v=89a58e44", document.currentScript ? document.currentScript.src : location.href).href; ps.async = true; document.head.append(ps); } catch (e) {}
  if (slug && window.lfUse) window.lfUse("lesson-" + slug, "open"); /* anonymous play count */
  if (!/^[a-z0-9-]+$/.test(slug)) { location.replace("index.html"); return; }
  window.LESSONS = window.LESSONS || {};
  if (window.LESSONS[slug]) start();
  else {
    /* one-line reasons after a mistake, only this lesson's (tools/explain/lessons, built by tools/explain-build.js). async = false keeps it before the lesson file; the lesson works without it. */
    var wy = document.createElement("script");
    wy.src = "lessons/why/" + slug + ".js?v=" + (window.DL_V || 1); wy.async = false;
    document.head.appendChild(wy);
    var sc = document.createElement("script");
    sc.src = "lessons/" + slug + ".js?v=" + (window.DL_V || 1); sc.async = false;
    sc.onload = function () { if (window.LESSONS[slug]) start(); else location.replace("index.html"); };
    sc.onerror = function () { location.replace("index.html"); };
    document.head.appendChild(sc);
  }

  function start() {
  var L = window.LESSONS[slug];
  var root = document.getElementById("lesson");
  /* boards: an exercise that says "look at the board" gets that board inside it (same part, taken from the board text block) */
  L.parts.forEach(function (p) {
    var src = p.blocks.filter(function (x) { return x.type === "text" && x.html && /board/i.test(x.title || ""); });
    if (!src.length) return;
    var html = src.map(function (x) { return x.html; }).join("");
    p.blocks.forEach(function (x) {
      if (src.indexOf(x) > -1 || x.board || x.type === "text") return;
      if (/\bboards?\b/i.test((x.instr || "") + " " + (x.intro || ""))) x.board = html;
    });
  });
  /* reasons go to their block before anything else touches the parts: { place: [English, Czech] } */
  var WHYS = (window.LESSON_WHY || {})[slug] || {};
  L.parts.forEach(function (p, i) { p.blocks.forEach(function (b, j) {
    (WHYS[i + "." + j] || []).forEach(function (w) { b.reasons = b.reasons || {}; [].concat(w[0]).forEach(function (k) { b.reasons[k] = [w[1], w[2]]; }); });
  }); });
  var IMG = "lessons/" + slug + "/";
  function img(src) { return /^(https?:|\.\.\/|\/)/.test(src) ? src : IMG + src; }

  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function plain(s) { var d = document.createElement("div"); d.innerHTML = String(s == null ? "" : s); return d.textContent.replace(/\s+/g, " ").trim(); }
  function norm(s) { return String(s).replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/\s+/g, " ").trim().toLowerCase(); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  /* word boxes: never in the order of the gaps (ref = the answers in gap order) */
  function mixBox(a, ref) {
    if (a.length < 3) return a.slice();
    ref = (ref && ref.length ? ref : a).map(function (w) { return String(w).toLowerCase(); });
    function bad(m) { var n = 0; for (var i = 1; i < m.length; i++) { var p = ref.indexOf(String(m[i - 1]).toLowerCase()), q = ref.indexOf(String(m[i]).toLowerCase()); if (p > -1 && q === p + 1) n++; } if (ref.indexOf(String(m[0]).toLowerCase()) === 0) n++; return n; }
    var best = shuffle(a), bs = bad(best);
    for (var t = 0; t < 60 && bs > 0; t++) { var m = shuffle(a), s = bad(m); if (s < bs) { best = m; bs = s; } }
    return best;
  }
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { return null; } }

  if (!window.DL_ONLY) document.title = L.title + " · Digital lesson · Lesson Follow Up"; /* own exercise pages keep the title the build gave them */

  /* ---------- the lesson's own design (colours and fonts from its PDF) ---------- */
  var TH = L.theme || {};
  var VARS = { ink: "--ink", ink2: "--ink2", muted: "--muted", accent: "--accent", gold: "--gold", warm: "--warm", page: "--page", card: "--card", soft: "--soft", soft2: "--soft2", line: "--line", th: "--th", thInk: "--th-ink", hero: "--hero", heroInk: "--hero-ink", heroEyebrow: "--hero-eyebrow", hf: "--hf" };
  Object.keys(VARS).forEach(function (k) { if (TH[k]) document.body.style.setProperty(VARS[k], TH[k]); });
  if (L.okButtons) document.body.classList.add("okbtns"); /* Check / Show answers / Try again stay green in a lesson whose colour is red */
  /* the lesson's own colours, kept for dark mode (digital/lesson-night.css) */
  document.body.style.setProperty("--t-accent", TH.accent || "#1F3864"); document.body.style.setProperty("--t-gold", TH.gold || "#D9A530");
  if (TH.bf) { document.body.style.setProperty("--bf", TH.bf); document.body.style.fontFamily = TH.bf; }
  if (TH.fonts) { var lk = document.createElement("link"); lk.rel = "stylesheet"; lk.href = TH.fonts; document.head.appendChild(lk); }
  if (TH.bar) { var mt = document.querySelector('meta[name="theme-color"]'); if (mt) mt.content = TH.bar; }

  /* ---------- teacher link ---------- */
  function encodeT(name, mail) {
    var s = btoa(unescape(encodeURIComponent(JSON.stringify({ n: name, e: mail })))).replace(/=+$/, "").replace(/\+/g, "-").replace(/\//g, "_");
    return s.split("").reverse().join("");
  }
  function decodeT(s) {
    try {
      s = s.split("").reverse().join("").replace(/-/g, "+").replace(/_/g, "/");
      var o = JSON.parse(decodeURIComponent(escape(atob(s))));
      if (o && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(o.e)) return { name: String(o.n || "").slice(0, 60), email: o.e };
    } catch (e) {}
    return null;
  }
  var T = params.get("t") ? decodeT(params.get("t")) : null;
  if (T) document.body.classList.add("student");

  /* ---------- saved state (this browser only) ---------- */
  var KEY = "dl-save:" + slug;
  var S;
  try { S = JSON.parse(store(KEY) || "null"); } catch (e) { S = null; }
  if (!S || S.v !== 1) S = { v: 1, name: "", secs: 0, b: {} };
  var saveTimer;
  function save() { clearTimeout(saveTimer); saveTimer = setTimeout(function () { store(KEY, JSON.stringify(S)); }, 150); }
  function stOf(id, b) {
    var s = S.b[id];
    if (!s || s.t !== b.title) s = S.b[id] = { t: b.title };
    return s;
  }
  /* time on task: counts only while the page is visible and the student did something in the last 90 s */
  var lastAct = 0;
  ["pointerdown", "keydown", "input", "scroll"].forEach(function (ev) { document.addEventListener(ev, function () { lastAct = Date.now(); }, { passive: true, capture: true }); });
  setInterval(function () { if (!document.hidden && Date.now() - lastAct < 90000) { S.secs = (S.secs || 0) + 10; save(); } }, 10000);

  /* ---------- score ---------- */
  var tally = {}, miss = {}, titles = {}, ANS = {};
  var scoreEl;
  var restoring = false;
  function report(id, right, total, mistakes, complete) {
    tally[id] = { r: right, t: total };
    if (!restoring && window.lfSync) window.lfSync.tick(); /* a lesson counts for the streak */
    miss[id] = mistakes || [];
    var r = 0, t = 0; Object.keys(tally).forEach(function (k) { r += tally[k].r; t += tally[k].t; });
    scoreEl.innerHTML = "<b>" + r + "</b> / " + t;
    if (!restoring) { scoreEl.parentNode.classList.remove("bump"); void scoreEl.offsetWidth; scoreEl.parentNode.classList.add("bump"); }
    var nav = document.querySelector('.toc a[href="#' + id + '"]'); if (nav) nav.classList.add("done");
    var sec = document.getElementById(id); if (sec && complete !== false) sec.classList.add("checked");
    if (window.__road) window.__road();
    refreshResult();
  }
  function unreport(id) {
    delete tally[id]; delete miss[id];
    var nav = document.querySelector('.toc a[href="#' + id + '"]'); if (nav) nav.classList.remove("done");
    var r = 0, t = 0; Object.keys(tally).forEach(function (k) { r += tally[k].r; t += tally[k].t; });
    scoreEl.innerHTML = "<b>" + r + "</b> / " + t;
    if (window.__road) window.__road();
    refreshResult();
  }
  function follow(text) { return text ? el("p", "follow", "<span aria-hidden=\"true\">?</span> " + esc(text)) : null; }
  function head(b) {
    var h = el("div", "bh");
    h.innerHTML = "<h2>" + esc(b.title) + "</h2>" + (b.level ? '<span class="lvl lvl-' + norm(b.level).split(" ")[0] + '">' + esc(b.level) + "</span>" : "");
    return h;
  }
  function extras(sec, b) {
    if (b.teacher) sec.append(el("p", "tonly tnote", "<b>Teacher:</b> " + b.teacher));
    if (b.key) sec.append(el("div", "tonly tnote key", ic("key") + "<b>Answers (teacher):</b> " + b.key));
  }
  /* explanations: hidden until the student has checked the exercise; always shown in teacher mode */
  function whyBox(sec, b) { if (b.why) sec.append(el("p", "why", "<b>Why?</b> " + b.why)); }
  /* one reason under one question, only after a mistake */
  function reason(b, k) {
    var w = b.reasons && b.reasons[k]; if (!w) return null;
    var p = el("p", "why1", "<b>Why?</b> " + esc(w[0])); p.append(el("small", "cz czs", esc(w[1]))); return p;
  }
  /* exercises with one Check button: the reasons of the wrong places together, a shared reason only once. names = { place: what to call it } */
  function reasonList(b, names) {
    if (!b.reasons) return null;
    var by = {}, order = [];
    Object.keys(names).forEach(function (k) { var w = b.reasons[k]; if (!w) return; if (!by[w[0]]) { by[w[0]] = { w: w, n: [] }; order.push(w[0]); } by[w[0]].n.push(names[k]); });
    if (!order.length) return null;
    var box = el("div", "why1");
    order.forEach(function (t) { var x = by[t], p = el("p", "", "<b>" + esc(x.n.join(", ")) + ":</b> " + esc(x.w[0])); p.append(el("small", "cz czs", esc(x.w[1]))); box.append(p); });
    return box;
  }
  function instr(sec, b) {
    if (b.instr) sec.append(el("p", "instr", b.instr));
    if (b.cz) sec.append(el("p", "instr cz czi", b.cz));
    if (b.example) sec.append(el("p", "ex", "<b>Example:</b> " + b.example));
  }
  /* Czech help (24 Dec 2026): a Czech line under a sentence when practice/cz-tr*.js knows it. Uses the lesson's own .cz class, so the lesson's Czech help switch shows and hides it. */
  function czT(t) { var c = window.CZ_TR && t && window.CZ_TR[String(t).replace(/<[^>]+>/g, "")]; return c || ""; }
  function czP(t) { var c = czT(t); return c ? el("p", "cz czs", esc(c)) : null; }
  function czS(host, t) { var c = czT(t); if (c) host.append(el("small", "cz czs", esc(c))); }
  function toolbar(btns) { var r = el("div", "brow"); btns.forEach(function (x) { if (x) r.append(x); }); return r; }
  function ic(n) { return '<span class="dic dic-' + n + '"></span>'; }
  function button(label, cls, fn) { var b = el("button", "lbtn " + (cls || ""), label); b.type = "button"; b.onclick = fn; return b; }
  /* every exercise: start it again from empty (your notes stay) */
  function again(sec, b, id) { var x = button("↺ Try again", "light again", function () { rebuild(x.closest(".blk") || sec, b, id); }); x.title = "Empty this exercise and do it again"; return x; }
  /* a Show / Hide button: click once to show, click again to hide */
  function showHide(label, onShow, onHide) {
    var on = false, x = button(ic("eye") + "Show " + label, "light", function () { on = !on; x.innerHTML = (on ? ic("eyeoff") + "Hide " : ic("eye") + "Show ") + label; x.setAttribute("aria-pressed", on); (on ? onShow : onHide)(); });
    x.setAttribute("aria-pressed", "false");
    x.off = function () { if (on) { on = false; x.innerHTML = ic("eye") + "Show " + label; x.setAttribute("aria-pressed", "false"); } };
    return x;
  }

  /* ---------- block renderers ---------- */
  var R = {};
  R.text = function (b, sec) { instr(sec, b); sec.append(el("div", "prose", b.html)); };
  R.grammar = function (b, sec) { sec.classList.add("gbox"); sec.append(el("div", "prose", b.html)); };
  R.discuss = function (b, sec) {
    if (b.intro) sec.append(el("p", "", esc(b.intro)));
    var ol = el("ol", "talk"); (b.questions || []).forEach(function (q) { var li = el("li", "", esc(q)); czS(li, q); ol.append(li); }); if (ol.children.length) sec.append(ol);
    if (b.timer) {
      var left = b.timer, iv = null;
      var c = el("div", "counter"), num = el("span", "n", fmt(left));
      function fmt(x) { return Math.floor(x / 60) + ":" + ("0" + (x % 60)).slice(-2); }
      var go = button("▶ Start " + b.timer + " s", "", function () {
        if (iv) { clearInterval(iv); iv = null; go.innerHTML = "▶ Go on"; return; }
        if (left <= 0) left = b.timer;
        go.innerHTML = "❚❚ Pause";
        iv = setInterval(function () { left--; num.textContent = fmt(left); if (left <= 0) { clearInterval(iv); iv = null; num.textContent = "Time!"; go.innerHTML = "▶ Again"; c.classList.add("bump"); } }, 1000);
      });
      c.append(el("span", "dic dic-clock"), num, go, button("Reset", "light", function () { clearInterval(iv); iv = null; left = b.timer; num.textContent = fmt(left); go.innerHTML = "▶ Start " + b.timer + " s"; }));
      sec.append(c);
    }
  };
  /* grid: a table like the PDF's. Filled cells are the cue; empty cells and "Your answer" are for the student. */
  R.grid = function (b, sec, id, st) {
    instr(sec, b);
    st.c = st.c || {};
    var cols = b.cols || ["Level", "Situation", "Linking words", "C1 vocabulary", "Connecting ideas"];
    var wrap = el("div", "tablewrap"), t = el("table", "dgrid");
    t.innerHTML = "<thead><tr>" + cols.map(function (c) { return "<th>" + esc(c) + "</th>"; }).join("") + "<th>" + esc(b.answerCol || "Your answer") + "</th></tr></thead>";
    var tb = el("tbody");
    var fields = [];
    if (b.exRow) {
      var ex = el("tr", "ex");
      ex.innerHTML = b.exRow.map(function (c, i) { return i === 0 ? '<td class="g-lv">' + esc(c) + "</td>" : i === b.exRow.length - 1 ? '<td class="g-mine"><i>' + esc(c) + "</i></td>" : "<td" + (i > 1 ? ' class="g-cue"' : "") + ">" + esc(c) + "</td>"; }).join("");
      tb.append(ex);
    }
    b.rows.forEach(function (r, n) {
      var tr = el("tr");
      r.forEach(function (c, i) {
        var td = el("td");
        if (i === 0) { td.className = "g-lv g-lv-" + norm(c); td.textContent = c; }
        else if (i === 1) { td.className = "g-ctx"; td.textContent = c; }
        else if (c) { td.className = "g-cue"; td.textContent = c; }
        else { td.className = "g-gap"; var inp = el("input"); inp.type = "text"; inp.setAttribute("aria-label", cols[i] + ", row " + (n + 1)); inp.placeholder = "…"; var k = n + "-" + i; inp.value = st.c[k] || ""; inp.addEventListener("input", function () { st.c[k] = inp.value; save(); refreshResult(); }); td.append(inp); }
        td.setAttribute("data-col", cols[i]);
        tr.append(td);
      });
      var mine = el("td", "g-mine"); mine.setAttribute("data-col", b.answerCol || "Your answer");
      var ta = el("textarea"); ta.rows = 2; ta.placeholder = "Say it, or write it here…"; ta.setAttribute("aria-label", "Your answer, row " + (n + 1)); var key = n + "-a"; ta.value = st.c[key] || "";
      ta.addEventListener("input", function () { st.c[key] = ta.value; save(); refreshResult(); });
      mine.append(ta); tr.append(mine); tb.append(tr);
    });
    t.append(tb); wrap.append(t); sec.append(wrap);
    sec.append(toolbar([again(sec, b, id)]));
    ANS[id] = function () {
      var out = [];
      b.rows.forEach(function (r, n) {
        var extra = [];
        r.forEach(function (c, i) { var v = st.c[n + "-" + i]; if (!c && v && v.trim()) extra.push(cols[i] + ": " + v.trim()); });
        var a = st.c[n + "-a"];
        if ((a && a.trim()) || extra.length) out.push((n + 1) + ". " + r[1] + (extra.length ? "\n      [" + extra.join(" · ") + "]" : "") + (a && a.trim() ? "\n      → " + a.trim() : ""));
      });
      return out;
    };
  };
  R.vocab = function (b, sec) {
    instr(sec, b);
    var wrap = el("div", "tablewrap");
    var t = el("table", "vocab");
    /* a column that is empty in every row is left out */
    var has = [1, 2, 3].map(function (k) { return b.rows.some(function (r) { return r[k]; }); });
    t.innerHTML = "<thead><tr><th>Word</th>" + (has[0] ? "<th>Meaning</th>" : "") + (has[1] ? "<th>Example</th>" : "") + (has[2] ? "<th class=\"cz\">Czech</th>" : "") + "</tr></thead>";
    var tb = el("tbody");
    b.rows.forEach(function (r) { tb.append(el("tr", "", "<td><b>" + esc(r[0]) + "</b></td>" + (has[0] ? "<td>" + esc(r[1]) + "</td>" : "") + (has[1] ? "<td><i>" + esc(r[2]) + "</i></td>" : "") + (has[2] ? "<td class=\"cz\">" + esc(r[3]) + "</td>" : ""))); });
    t.append(tb); wrap.append(t); sec.append(wrap);
  };
  R.video = function (b, sec) {
    var f = el("div", "video");
    f.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(b.youtube) + (b.start ? '?start=' + (+b.start) : '') + '" title="' + esc(b.title) + '" loading="lazy" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>';
    sec.append(f); if (b.caption) sec.append(el("p", "cap", esc(b.caption)));
  };
  R.link = function (b, sec) { sec.append(el("p", "", '<a class="lbtn" href="' + esc(b.url) + '" target="_blank" rel="noopener">' + esc(b.text || b.url) + " ↗</a>")); };
  R.practice = function (b, sec) {
    var g = el("div", "pcards");
    b.items.forEach(function (it) { var a = el("a", "pcard", '<span>' + esc(it[2]) + "</span><b>" + esc(it[1]) + '</b><i>Play ›</i>'); a.href = "../practice/play.html?e=" + encodeURIComponent(it[0]); g.append(a); });
    sec.append(g);
  };

  /* the question is shown only if it says something new: "mother · father · sister · money" above the same four buttons was a repeat */
  function shownQ(it) {
    if (!it.q || it.q === "Which one is right?") return false;
    var w = it.q.split(/\s*·\s*/).map(function (x) { return x.trim().toLowerCase(); }).sort().join("|");
    return w !== it.o.map(function (x) { return String(x).trim().toLowerCase(); }).sort().join("|");
  }
  R.choose = function (b, sec, id, st) {
    instr(sec, b);
    st.c = st.c || {};
    var right = 0, done = 0, wrong = {};
    var ol = el("ol", "items");
    function mistakes() { return Object.keys(wrong).sort(function (a, c) { return a - c; }).map(function (k) { return wrong[k]; }); }
    b.items.forEach(function (it, n) {
      var li = el("li", "item");
      if (shownQ(it)) { li.append(el("p", "q", esc(it.q).replace("___", '<span class="blank">___</span>'))); var cq = czP(it.q); if (cq) li.append(cq); }
      var opts = el("div", "opts" + (it.o.some(function (o) { return o.length > 30; }) ? " long" : ""));
      shuffle(it.o.map(function (o, i) { return { o: o, i: i }; })).forEach(function (x) {
        var btn = button(esc(x.o), "opt", function () {
          if (li.classList.contains("answered")) return;
          li.classList.add("answered"); done++;
          var ok = x.i === it.a; if (ok) right++;
          else wrong[n] = (n + 1) + ". " + (shownQ(it) ? it.q.replace("___", "…") + " " : "") + "You: " + x.o + " · Right: " + it.o[it.a];
          st.c[n] = x.i; save();
          btn.classList.add(ok ? "ok" : "bad");
          [].forEach.call(opts.children, function (c) { c.disabled = true; if (+c.dataset.i === it.a) c.classList.add("ok"); });
          var q = li.querySelector(".blank"); if (q) { q.textContent = it.o[it.a]; q.classList.add("filled"); }
          var y = ok ? null : reason(b, n); if (y) li.append(y);
          var f = follow(it.f); if (f) li.append(f);
          report(id, right, b.items.length, mistakes(), done === b.items.length);
        });
        czS(btn, x.o);
        btn.dataset.i = x.i; if (x.i === it.a) btn.classList.add("isright"); opts.append(btn);
      });
      li.append(opts); ol.append(li);
    });
    sec.append(ol);
    sec.append(toolbar([showHide("answers", function () { sec.classList.add("showans"); }, function () { sec.classList.remove("showans"); }), again(sec, b, id)]));
    whyBox(sec, b);
    return function restore() {
      Object.keys(st.c).forEach(function (n) {
        var btn = ol.children[n] && ol.children[n].querySelector('.opt[data-i="' + st.c[n] + '"]');
        if (btn) btn.click();
      });
    };
  };

  R.write = function (b, sec, id, st) {
    instr(sec, b);
    st.v = st.v || {}; st.m = st.m || {};
    var marks = {};
    function update() {
      var r = 0, ms = [];
      Object.keys(marks).forEach(function (k) {
        r += marks[k];
        if (!marks[k]) ms.push((+k + 1) + ". " + plain(b.items[k].q) + " You: " + (st.v[k] || "") + " · Model: " + b.items[k].a[0]);
      });
      report(id, r, b.items.length, ms);
    }
    var ol = el("ol", "items");
    var checks = [];
    ANS[id] = function () { return b.items.map(function (it, n) { return st.v[n] && st.v[n].trim() ? (n + 1) + ". " + plain(it.q) + "\n      → " + st.v[n].trim() : null; }).filter(Boolean); };
    b.items.forEach(function (it, n) {
      var li = el("li", "item");
      li.append(el("p", "q", esc(it.q))); { var cw = czP(it.q); if (cw) li.append(cw); }
      var ta = el("textarea", "ans"); ta.rows = 2; ta.setAttribute("aria-label", "Your answer"); ta.placeholder = "Write your sentence…"; ta.spellcheck = false;
      ta.addEventListener("input", function () { st.v[n] = ta.value; save(); });
      li.append(ta);
      var res = el("div", "res");
      function mark(v, q) {
        marks[n] = v; st.m[n] = v; save();
        ta.classList.toggle("ok", v === 1); ta.classList.toggle("bad", v === 0);
        if (q) q.innerHTML = v ? "✓ Counted as right" : "Counted as a mistake. Say it again with the model.";
        update();
      }
      function doCheck() {
        var v = ta.value.trim();
        res.innerHTML = ""; if (show) show.off();
        var exact = v && it.a.some(function (a) { return norm(a) === norm(v); });
        var models = el("p", "models", "<b>" + (it.a.length > 1 ? "Model answers" : "Model answer") + ":</b> " + it.a.map(esc).join(" <span class=\"or\">or</span> "));
        var q = null, why = !exact && v ? reason(b, n) : null;
        if (exact) { res.append(el("p", "verdict ok", "✓ Correct")); mark(1); }
        else {
          res.append(models);
          if (v) {
            q = el("p", "self", "Compare. Did you get it right? ");
            q.append(button("Yes ✓", "small", function () { mark(1, q); if (why) why.remove(); }));
            q.append(button("Not yet", "small light", function () { mark(0, q); }));
            res.append(q);
          }
          if (why) res.append(why);
        }
        var f = follow(it.f); if (f && !li.querySelector(".follow")) li.append(f);
        sec.classList.add("checked");
        return { exact: exact, q: q };
      }
      var check = button("Check", "", doCheck);
      var show = showHide("answer", function () { res.innerHTML = ""; res.append(el("p", "models", "<b>Answer:</b> " + it.a.map(esc).join(" <span class=\"or\">or</span> "))); }, function () { res.innerHTML = ""; });
      show.classList.add("tonly-inline");
      li.append(toolbar([check, show])); li.append(res);
      ta.addEventListener("keydown", function (e) { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); check.click(); } });
      ol.append(li);
      checks.push({ ta: ta, doCheck: doCheck, mark: mark });
    });
    sec.append(ol);
    sec.append(toolbar([again(sec, b, id)]));
    whyBox(sec, b);
    return function restore() {
      checks.forEach(function (c, n) {
        if (st.v[n]) c.ta.value = st.v[n];
        if (st.m[n] === 0 || st.m[n] === 1) {
          var r = c.doCheck();
          if (!r.exact) c.mark(st.m[n], r.q);
        }
      });
    };
  };

  /* drag-and-drop or tap-to-place, shared by story and sort */
  var picked = null;
  function pick(chip) {
    if (picked) picked.classList.remove("picked");
    picked = picked === chip ? null : chip;
    if (picked) picked.classList.add("picked");
  }
  function dragChip(chip, text) {
    chip.draggable = true;
    chip.addEventListener("dragstart", function (e) { e.dataTransfer.setData("text/plain", text); e.dataTransfer.effectAllowed = "copyMove"; chip.classList.add("dragging"); window.__drag = chip; });
    chip.addEventListener("dragend", function () { chip.classList.remove("dragging"); window.__drag = null; });
  }
  function dropZone(z, onDrop) {
    z.addEventListener("dragover", function (e) { e.preventDefault(); z.classList.add("over"); });
    z.addEventListener("dragleave", function () { z.classList.remove("over"); });
    z.addEventListener("drop", function (e) { e.preventDefault(); z.classList.remove("over"); onDrop(e.dataTransfer.getData("text/plain"), window.__drag); });
  }

  R.story = function (b, sec, id, st) {
    instr(sec, b);
    st.g = st.g || {};
    var box = el("div", "wbox", "");
    box.setAttribute("aria-label", "Word box");
    mixBox(b.box || [], b.answers ? Object.keys(b.answers).sort(function (x, y) { return x - y; }).map(function (k) { return [].concat(b.answers[k])[0]; }) : null).forEach(function (w) { var c = button(esc(w), "chip", function () { pick(c); }); c.dataset.w = w; dragChip(c, w); box.append(c); });
    var wrap = el("div", "swrap"); sec.append(wrap); wrap.append(box); /* the sticky word box stays over the text only, never over the results below */
    var text = el("div", "story" + (b.lines ? " lines" : ""));
    if (b.heading) wrap.append(el("h3", "sh", esc(b.heading)));
    var html = esc(b.text).replace(/\{(\d+)\}/g, function (m, k) { return '<button type="button" class="gap" data-k="' + k + '" aria-label="Gap ' + k + '"><small>' + k + '</small><span class="gv"></span></button>'; });
    text.innerHTML = b.lines ? html.split("\n").map(function (l) { return "<p>" + l + "</p>"; }).join("") : "<p>" + html + "</p>";
    wrap.append(text);
    var gaps = [].slice.call(text.querySelectorAll(".gap"));
    function startOfSentence(g) {
      var prev = g.previousSibling;
      if (!prev) return true;
      if (prev.nodeType !== 3) return false;
      var t = prev.textContent.trim();
      return !t || /[.!?]$/.test(t);
    }
    function setGap(g, w) {
      g.dataset.v = w || "";
      if (w) st.g[g.dataset.k] = w; else delete st.g[g.dataset.k];
      save();
      var shown = w && startOfSentence(g) ? w.charAt(0).toUpperCase() + w.slice(1) : w;
      g.querySelector(".gv").textContent = shown || "";
      g.classList.toggle("full", !!w); g.classList.remove("ok", "bad");
    }
    gaps.forEach(function (g) {
      g.onclick = function () {
        if (picked && box.contains(picked)) { setGap(g, picked.dataset.w); pick(picked); }
        else if (g.dataset.v) setGap(g, "");
        else { var c = box.querySelector(".chip"); if (c) { c.focus(); g.classList.add("hint"); setTimeout(function () { g.classList.remove("hint"); }, 700); } }
      };
      dropZone(g, function (w) { if (w) setGap(g, w); });
    });
    var out = el("div", "res");
    var check = button("Check", "", function () {
      var r = 0, ms = [], bad = {}; out.innerHTML = "";
      gaps.forEach(function (g) {
        var k = g.dataset.k, v = norm(g.dataset.v || ""), ok = v && b.answers[k].some(function (a) { return norm(a) === v; });
        g.classList.toggle("ok", !!ok); g.classList.toggle("bad", !ok); if (ok) r++;
        else if (g.dataset.v) bad[k] = "Gap " + k;
        if (!ok) ms.push("Gap " + k + ". You: " + (g.dataset.v || "(empty)") + " · Right: " + b.answers[k].join(" / "));
      });
      st.ch = 1; save();
      out.append(el("p", "verdict " + (r === gaps.length ? "ok" : ""), r + " of " + gaps.length + " right" + (r === gaps.length ? " ✓" : ". Fix the red ones and check again.")));
      var y = reasonList(b, bad); if (y) out.append(y);
      if (b.follow) Object.keys(b.follow).forEach(function (k) { out.append(follow("After gap " + k + ": " + b.follow[k])); });
      if (st.shown) ms.push("(Show answers was used.)");
      report(id, r, gaps.length, ms);
    });
    var before = null;
    var show = showHide("answers", function () {
      before = {}; Object.keys(st.g).forEach(function (k) { before[k] = st.g[k]; });
      gaps.forEach(function (g) { setGap(g, b.answers[g.dataset.k][0]); g.classList.add("ok"); });
      st.shown = 1; save();
      out.innerHTML = ""; out.append(el("p", "models", "Other correct answers: " + (gaps.map(function (g) { var a = b.answers[g.dataset.k]; return a.length > 1 ? g.dataset.k + " " + a.join(" / ") : null; }).filter(Boolean).join(" · ") || "none")));
      sec.classList.add("checked");
    }, function () {
      /* hide: put back what the student had */
      gaps.forEach(function (g) { setGap(g, (before && before[g.dataset.k]) || ""); });
      out.innerHTML = "";
    });
    sec.append(toolbar([check, show, again(sec, b, id)])); sec.append(out);
    whyBox(sec, b);
    return function restore() {
      var saved = st.g; st.g = {};
      gaps.forEach(function (g) { if (saved[g.dataset.k]) setGap(g, saved[g.dataset.k]); });
      if (st.ch) check.click();
    };
  };

  R.sort = function (b, sec, id, st) {
    instr(sec, b);
    st.p = st.p || {};
    var pool = el("div", "wbox pool");
    var cols = el("div", "cols");
    var zones = b.cols.map(function (c, i) { var z = el("div", "col"); z.dataset.c = i; z.innerHTML = "<h4>" + esc(c) + "</h4><div class=\"zone\"></div>"; cols.append(z); return z; });
    function place(chip, z) {
      (z ? z.querySelector(".zone") : pool).append(chip); chip.classList.remove("ok", "bad"); if (picked === chip) pick(chip);
      if (z) st.p[chip.dataset.i] = +z.dataset.c; else delete st.p[chip.dataset.i];
      save();
    }
    var chips = {};
    shuffle(b.items.map(function (x, i) { return { t: x[0], c: x[1], i: i }; })).forEach(function (x) {
      var c = button(esc(x.t), "chip long", function () {
        if (c.parentNode.classList.contains("zone")) { place(c, null); return; }
        pick(c);
      });
      czS(c, x.t);
      c.dataset.c = x.c; c.dataset.i = x.i; dragChip(c, "i" + x.i); pool.append(c); chips[x.i] = c;
    });
    zones.forEach(function (z) {
      z.onclick = function (e) { if (picked && !e.target.closest(".chip")) place(picked, z); };
      dropZone(z, function (d, chip) { if (chip && sec.contains(chip)) place(chip, z); });
    });
    dropZone(pool, function (d, chip) { if (chip && sec.contains(chip)) place(chip, null); });
    sec.append(pool); sec.append(cols);
    var out = el("div", "res");
    var check = button("Check", "", function () {
      var r = 0, placed = 0, ms = [], bad = {};
      zones.forEach(function (z) { [].forEach.call(z.querySelectorAll(".chip"), function (c) { placed++; var ok = c.dataset.c === z.dataset.c; c.classList.toggle("ok", ok); c.classList.toggle("bad", !ok); if (ok) r++; else bad["c" + c.dataset.c] = b.cols[c.dataset.c]; if (!ok) ms.push(b.items[c.dataset.i][0] + " → belongs in: " + b.cols[c.dataset.c]); }); });
      if (placed < b.items.length) ms.push((b.items.length - placed) + " not placed");
      st.ch = 1; save();
      out.innerHTML = ""; out.append(el("p", "verdict " + (r === b.items.length ? "ok" : ""), r + " of " + b.items.length + " right" + (placed < b.items.length ? " (" + (b.items.length - placed) + " not placed yet)" : "")));
      var y = reasonList(b, bad); if (y) out.append(y);
      report(id, r, b.items.length, ms);
    });
    var key = el("div", "res anskey");
    var show = showHide("answers", function () {
      key.innerHTML = b.cols.map(function (c, i) { return "<p><b>" + esc(c) + ":</b> " + b.items.filter(function (x) { return x[1] === i; }).map(function (x) { return esc(x[0]); }).join(", ") + "</p>"; }).join("");
      st.shown = 1; save();
    }, function () { key.innerHTML = ""; });
    sec.append(toolbar([check, show, again(sec, b, id)]));
    sec.append(out); sec.append(key);
    whyBox(sec, b);
    return function restore() {
      var saved = st.p; st.p = {};
      Object.keys(saved).forEach(function (i) { if (chips[i] && zones[saved[i]]) place(chips[i], zones[saved[i]]); });
      if (st.ch) check.click();
    };
  };

  /* ---------- games and listening ---------- */
  /* flip cards: tap to turn */
  R.cards = function (b, sec) {
    instr(sec, b);
    var g = el("div", "fcards");
    b.cards.forEach(function (c) {
      var x = el("button", "fcard"); x.type = "button";
      x.innerHTML = '<div class="in"><div class="f">' + (c.img ? '<img src="' + esc(img(c.img)) + '" alt="" loading="lazy">' : "") + "<small>" + esc(c.label || "Read this") + "</small><p>" + esc(c.front) + '</p><span class="tap">Tap to turn ↻</span></div><div class="b"><small>' + esc(c.backLabel || "Then ask") + "</small><p>" + esc(c.back) + '</p><span class="tap">Tap to turn back ↻</span></div></div>';
      x.onclick = function () { x.classList.toggle("flip"); };
      g.append(x);
    });
    sec.append(g);
  };

  /* Who am I? clue game: say the clue, type the How often question, then guess */
  R.whoami = function (b, sec, id, st) {
    instr(sec, b);
    st.done = st.done || {};
    var wrap = el("div", "wai");
    var stage = el("div", "wstage");
    var animals = el("div", "animals");
    var total = 0, got = 0, played = 0, ms = [];
    var cur = null, step = 0, guessed = false;
    function q(s) { return norm(s).replace(/[?!.]+$/, "").replace(/\s+/g, " "); }
    function pts() { return Math.max(1, 3 - step); }
    function finish(ok, a) {
      guessed = true; played++; total += 3;
      var p = ok ? pts() : 0; got += p;
      if (!ok) ms.push(cur.name + " (you said " + a + ")");
      st.done[cur.name] = p; save();
      stage.innerHTML = "";
      var big = el("div", "wbig");
      big.innerHTML = (cur.card ? '<img src="' + esc(img(cur.card)) + '" alt="">' : "") + "<div><p class=\"verdict " + (ok ? "ok" : "") + "\">" + (ok ? "✓ Yes! It's the " + esc(cur.name) + ". +" + p + " points" : "It's the " + esc(cur.name) + ".") + "</p>" + (cur.cz ? '<p class="cz">' + esc(cur.cz) + "</p>" : "") + (b.after ? '<p class="follow"><span>?</span> ' + esc(b.after) + "</p>" : "") + "</div>";
      stage.append(big);
      [].forEach.call(animals.children, function (x) { x.disabled = true; if (x.dataset.n === cur.name) x.classList.add("ok"); });
      if (left().length) stage.append(toolbar([button("Next card ›", "", next)]));
      report(id, got, total, ms.slice(), !left().length);
    }
    function left() { return b.animals.filter(function (a) { return !(a.name in st.done); }); }
    function showClue() {
      var c = cur.clues[step];
      var box = el("div", "reveal");
      box.innerHTML = '<p class="clue">Clue ' + (step + 1) + ": <b>" + esc(c.clue) + "</b></p><p class=\"small\">Ask the question first: <i>How often…?</i></p>";
      var inp = el("input"); inp.type = "text"; inp.className = "ans"; inp.placeholder = "How often does it…?"; inp.setAttribute("aria-label", "Your question"); inp.spellcheck = false;
      var res = el("div", "res");
      function ok() {
        res.innerHTML = ""; inp.disabled = true; inp.classList.add("ok");
        res.append(el("p", "clue", "→ <b>" + esc(c.answer) + "</b>"));
        tools.remove();
        var more = step < cur.clues.length - 1;
        res.append(el("p", "pts", "Guess now for " + pts() + " point" + (pts() === 1 ? "" : "s") + (more ? ", or get the next clue." : ".")));
        if (more) res.append(toolbar([button("Next clue", "light", function () { this.parentNode.remove(); step++; showClue(); })]));
      }
      var tools = toolbar([
        button("Ask", "", function () {
          var v = q(inp.value);
          if (c.q.some(function (x) { return v === q(x) || v.indexOf(q(x)) === 0; })) ok();
          else {
            res.innerHTML = "";
            var hint = /\bdoes\b.*\b\w+s\b/.test(v) && !/\bdoes it\b$/.test(v) ? "After <b>does</b>: no -s on the verb." : "Start with <b>How often does it…?</b> (or <i>do</i> for more than one).";
            res.append(el("p", "verdict", "Wrong. " + hint));
            inp.classList.add("bad"); setTimeout(function () { inp.classList.remove("bad"); }, 600);
          }
        }),
        button("Show me", "light", function () { inp.value = c.q[0]; ok(); })
      ]);
      inp.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); tools.firstChild.click(); } });
      box.append(inp); box.append(tools); box.append(res);
      stage.append(box); inp.focus({ preventScroll: true });
    }
    function next() {
      var l = left(); if (!l.length) return;
      cur = l[Math.floor(Math.random() * l.length)]; step = 0; guessed = false;
      stage.innerHTML = "<p class=\"small\">Card " + (b.animals.length - l.length + 1) + " of " + b.animals.length + ". The animal is secret.</p>";
      [].forEach.call(animals.children, function (x) { x.disabled = false; x.classList.remove("ok", "bad"); });
      showClue();
    }
    b.animals.forEach(function (a) {
      var x = button((a.icon ? '<img src="' + esc(img(a.icon)) + '" alt="">' : "") + esc(a.name), "", function () {
        if (!cur || guessed) return;
        if (!stage.querySelector(".clue b") || !stage.querySelector(".ans.ok")) { stage.querySelector(".ans") && stage.querySelector(".ans").focus(); return; }
        if (a.name === cur.name) finish(true, a.name);
        else { x.classList.add("bad"); x.disabled = true; if (step < cur.clues.length - 1) { ms.push(cur.name + ": guessed " + a.name + " first"); var nb = stage.querySelector(".brow .lbtn.light"); if (nb && nb.textContent === "Next clue") nb.click(); } else finish(false, a.name); }
      });
      x.dataset.n = a.name; animals.append(x);
    });
    wrap.append(stage);
    wrap.append(el("p", "small", "<b>Your guess:</b>"));
    wrap.append(animals);
    sec.append(wrap);
    Object.keys(st.done).forEach(function (n) { played++; total += 3; got += st.done[n]; });
    if (left().length) { stage.append(toolbar([button(played ? "Next card ›" : "Take a card", "", next)])); if (played) stage.prepend(el("p", "small", played + " cards played.")); }
    else stage.append(el("p", "verdict ok", "All cards played. " + got + " of " + total + " points."));
    sec.append(toolbar([again(sec, b, id)]));
    return function restore() { if (played) report(id, got, total, [], !left().length); };
  };

  /* True or false? */
  R.truefalse = function (b, sec, id, st) {
    instr(sec, b);
    st.a = st.a || {};
    var r = 0, done = 0, ms = [];
    /* "Does it make sense?" blocks say "Makes sense" / "Doesn't make sense" instead of True / False */
    var sense = !!b.sense || /make sense/i.test(b.title || "");
    var yesL = sense ? "Makes sense" : "True", noL = sense ? "Doesn’t make sense" : "False";
    var g = el("div", "tf");
    var fns = [];
    b.items.forEach(function (it, n) {
      var row = el("div", "tfi");
      row.innerHTML = (it.img ? '<img src="' + esc(img(it.img)) + '" alt="" loading="lazy">' : "<span></span>") + '<div><p class="st">' + esc(it.s) + "</p>" + (czT(it.s) ? '<p class="cz czs">' + esc(czT(it.s)) + "</p>" : "") + "</div>";
      var body = row.lastChild, res = el("div", "res");
      function answer(v) {
        if (row.classList.contains("answered")) return;
        row.classList.add("answered"); done++;
        st.a[n] = v; save();
        var ok = v === it.a; if (ok) r++; else ms.push(it.s + " → " + (it.a ? yesL : noL).toUpperCase());
        [].forEach.call(btns.children, function (x) { x.disabled = true; if ((x.dataset.v === "1") === it.a) x.classList.add("ok"); else if ((x.dataset.v === "1") === v) x.classList.add("bad"); });
        res.append(el("p", "verdict " + (ok ? "ok" : ""), (ok ? "✓ Right! " : "No. ") + "<b>" + (it.a ? yesL : noL) + "</b>" + (it.why ? " · " + esc(it.why) : "")));
        if (it.odd && !it.a) {
          var oddBox = el("div", "oddbox"); oddBox.append(el("p", "small", "Now tap the word that doesn’t belong."));
          var line = el("p", "oddline");
          it.s.split(" ").forEach(function (w, i, arr) {
            var bw = el("button", "oddw", esc(w)); bw.type = "button";
            bw.onclick = function () {
              var hit = w.replace(/[^\w’'-]/g, "").toLowerCase() === it.odd.toLowerCase();
              [].forEach.call(line.children, function (x) { x.disabled = true; });
              bw.classList.add(hit ? "ok" : "bad");
              if (!hit) [].forEach.call(line.children, function (x) { if (x.textContent.replace(/[^\w’'-]/g, "").toLowerCase() === it.odd.toLowerCase()) x.classList.add("ok"); });
              oddBox.append(el("p", "verdict " + (hit ? "ok" : ""), hit ? "✓ Yes, <b>" + esc(it.odd) + "</b> is the odd word." : "No, the odd word is <b>" + esc(it.odd) + "</b>."));
            };
            line.append(bw); if (i < arr.length - 1) line.append(document.createTextNode(" "));
          });
          oddBox.append(line); res.append(oddBox);
        }
        var y = ok || it.why ? null : reason(b, n); if (y) res.append(y);
        var f = follow(it.ask); if (f) res.append(f);
        report(id, r, b.items.length, ms.slice(), done === b.items.length);
      }
      var btns = toolbar([button(yesL, "opt", function () { answer(true); }), button(noL, "opt", function () { answer(false); })]);
      btns.children[0].dataset.v = "1"; btns.children[1].dataset.v = "0";
      btns.children[it.a ? 0 : 1].classList.add("isright");
      body.append(btns); body.append(res);
      g.append(row);
      fns[n] = answer;
    });
    sec.append(g);
    sec.append(toolbar([showHide("answers", function () { sec.classList.add("showans"); }, function () { sec.classList.remove("showans"); }), again(sec, b, id)]));
    return function restore() { Object.keys(st.a).forEach(function (n) { fns[n](st.a[n]); }); };
  };

  /* match with a drop-down */
  R.match = function (b, sec, id, st) {
    instr(sec, b);
    st.s = st.s || {};
    var ol = el("ol", "items match");
    var sels = [];
    b.items.forEach(function (it, n) {
      var li = el("li", "item");
      var sel = el("select"); sel.setAttribute("aria-label", it.q);
      sel.innerHTML = '<option value="">choose…</option>' + b.options.map(function (o, i) { return '<option value="' + i + '">' + esc(o) + "</option>"; }).join("");
      sel.onchange = function () { st.s[n] = sel.value; save(); sel.classList.remove("ok", "bad"); };
      { var lab = el("span", "lab", esc(it.q) + " → "); czS(lab, it.q.replace(/^\d+\.\s*/, "")); li.append(lab); } li.append(sel); li.append(el("span", "mkey", "✓ " + esc(b.options[it.a])));
      ol.append(li); sels.push(sel);
    });
    sec.append(ol);
    var out = el("div", "res");
    var check = button("Check", "", function () {
      var r = 0, ms = [];
      sels.forEach(function (sel, n) { var ok = sel.value !== "" && +sel.value === b.items[n].a; sel.classList.toggle("ok", ok); sel.classList.toggle("bad", !ok); if (ok) r++; else ms.push(b.items[n].q + " · You: " + (sel.value === "" ? "(nothing)" : b.options[+sel.value]) + " · Right: " + b.options[b.items[n].a]); });
      st.ch = 1; save();
      if (st.shown) ms.push("(Show answers was used.)");
      out.innerHTML = ""; out.append(el("p", "verdict " + (r === sels.length ? "ok" : ""), r + " of " + sels.length + " right" + (r === sels.length ? " ✓" : ". Fix the red ones.")));
      report(id, r, sels.length, ms);
    });
    var show = showHide("answers", function () { sec.classList.add("showans"); st.shown = 1; save(); }, function () { sec.classList.remove("showans"); });
    sec.append(toolbar([check, show, again(sec, b, id)])); sec.append(out);
    whyBox(sec, b);
    return function restore() { Object.keys(st.s).forEach(function (n) { if (sels[n]) sels[n].value = st.s[n]; }); if (st.ch) check.click(); };
  };

  /* listening: the browser reads the text aloud (normal or slow); the text stays hidden until "Show the text" */
  R.listen = function (b, sec, id, st, again) {
    sec.classList.add("listen");
    if (!again) instr(sec, b);
    if (b.audio) {
      var au = el("audio"); au.controls = true; au.preload = "none"; au.src = img(b.audio); au.style.width = "100%";
      var pl = el("div", "player");
      var sl = button(ic("turtle") + "Slow", "light", function () { au.playbackRate = au.playbackRate < 1 ? 1 : 0.85; sl.innerHTML = au.playbackRate < 1 ? ic("rabbit") + "Normal speed" : ic("turtle") + "Slow"; });
      var stx = button(ic("doc") + "Show the text", "light", function () { var on = sec.classList.toggle("show"); stx.innerHTML = on ? ic("doc") + "Hide the text" : ic("doc") + "Show the text"; });
      au.addEventListener("ratechange", function () {});
      au.addEventListener("play", function () { sec.classList.add("playing"); });
      au.addEventListener("pause", function () { sec.classList.remove("playing"); });
      pl.append(au, el("span", "bars", "<i></i><i></i><i></i><i></i>"), sl);
      if (b.html || b.text) pl.append(stx);
      sec.append(pl);
      var scr = el("div", "script prose"); scr.innerHTML = b.html || esc(b.text);
      sec.append(scr);
      if (b.after) sec.append(el("p", "small", b.after));
      return;
    }
    /* tts: a recording of b.text made with a natural voice (tools/audio/build_lessons.py). If the file can't load, the browser voice reads it. */
    if (b.tts && !b._ttsFailed) {
      var ta = el("audio"); ta.controls = true; ta.preload = "metadata"; ta.src = img(b.tts); ta.style.width = "100%";
      var tp = el("div", "player");
      var tsl = button(ic("turtle") + "Slow", "light", function () { ta.playbackRate = ta.playbackRate < 1 ? 1 : 0.8; tsl.innerHTML = ta.playbackRate < 1 ? ic("rabbit") + "Normal speed" : ic("turtle") + "Slow"; });
      var tst = button(ic("doc") + "Show the text", "light", function () { var on = sec.classList.toggle("show"); tst.innerHTML = on ? ic("doc") + "Hide the text" : ic("doc") + "Show the text"; });
      ta.addEventListener("play", function () { sec.classList.add("playing"); });
      ta.addEventListener("pause", function () { sec.classList.remove("playing"); });
      ta.addEventListener("ended", function () { sec.classList.remove("playing"); });
      tp.append(ta, el("span", "bars", "<i></i><i></i><i></i><i></i>"), tsl, tst);
      var tsc = el("div", "script prose"); tsc.textContent = b.text;
      var tafter = b.after ? el("p", "small", b.after) : null;
      sec.append(tp, tsc); if (tafter) sec.append(tafter);
      ta.addEventListener("error", function () {
        b._ttsFailed = true; tp.remove(); tsc.remove(); if (tafter) tafter.remove(); sec.classList.remove("playing", "show");
        R.listen(b, sec, id, st, true);
      });
      return;
    }
    var sentences = b.text.match(/[^.!?]+[.!?]+["”]?\s*/g) || [b.text];
    var script = el("div", "script");
    script.innerHTML = sentences.map(function (t, i) { return '<span data-i="' + i + '">' + esc(t) + "</span>"; }).join("");
    var can = "speechSynthesis" in window;
    var player = el("div", "player");
    var bars = el("span", "bars", "<i></i><i></i><i></i><i></i>");
    var playing = false, idx = 0, rate = 0.92;
    function voice() {
      var vs = speechSynthesis.getVoices().filter(function (v) { return /^en[-_]/i.test(v.lang); });
      var pref = ["Samantha", "Google US English", "Microsoft Aria", "Microsoft Jenny", "Daniel", "Karen", "Moira"];
      for (var i = 0; i < pref.length; i++) { var f = vs.filter(function (v) { return v.name.indexOf(pref[i]) > -1; })[0]; if (f) return f; }
      return vs.filter(function (v) { return /en[-_]US/i.test(v.lang); })[0] || vs[0];
    }
    function hl(i) { [].forEach.call(script.children, function (s) { s.classList.toggle("on", +s.dataset.i === i); }); }
    function say() {
      if (!playing) return;
      if (idx >= sentences.length) { stop(); idx = 0; return; }
      var u = new SpeechSynthesisUtterance(sentences[idx]);
      var v = voice(); if (v) u.voice = v; u.lang = (v && v.lang) || "en-US"; u.rate = rate;
      hl(idx);
      u.onend = function () { idx++; say(); };
      speechSynthesis.speak(u);
    }
    function stop() { playing = false; sec.classList.remove("playing"); playBtn.innerHTML = "▶ Listen"; speechSynthesis.cancel(); hl(-1); }
    var playBtn = button("▶ Listen", "", function () {
      if (playing) { stop(); return; }
      playing = true; sec.classList.add("playing"); playBtn.innerHTML = "■ Stop"; speechSynthesis.cancel(); say();
    });
    var slow = button(ic("turtle") + "Slow", "light", function () { rate = rate > 0.8 ? 0.72 : 0.92; slow.innerHTML = rate < 0.8 ? ic("rabbit") + "Normal speed" : ic("turtle") + "Slow"; if (playing) { speechSynthesis.cancel(); playing = true; say(); } });
    var again = button("⟲ From the start", "light", function () { idx = 0; if (playing) { speechSynthesis.cancel(); say(); } });
    var showT = button(ic("doc") + "Show the text", "light", function () { var on = sec.classList.toggle("show"); showT.innerHTML = on ? ic("doc") + "Hide the text" : ic("doc") + "Show the text"; });
    if (can) { player.append(playBtn, bars, slow, again, showT); }
    else { player.append(el("span", "", "This browser can't read aloud. Read the text instead.")); sec.classList.add("show"); }
    sec.append(player); sec.append(script);
    if (b.after) sec.append(el("p", "small", b.after));
    window.addEventListener("pagehide", function () { if (can) speechSynthesis.cancel(); });
  };

  /* question chain: a ladder of starters and a link counter */
  R.chain = function (b, sec, id, st) {
    instr(sec, b);
    if (b.steps) { var ol0 = el("ol", "talk"); b.steps.forEach(function (x) { ol0.append(el("li", "", x)); }); sec.append(ol0); }
    var lad = el("div", "ladder");
    b.ladder.forEach(function (r) { var d = el("div"); d.innerHTML = "<h4>" + esc(r.h) + "</h4><ol start=\"" + (r.start || 1) + "\">" + r.items.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ol>"; lad.append(d); });
    sec.append(lad);
    if (b.example) sec.append(el("p", "ex", b.example));
    var n = 0;
    var c = el("div", "counter");
    var num = el("span", "n", "0");
    var best = el("span", "small", "");
    function show() { num.textContent = n; best.innerHTML = st.best ? "Best chain: <b>" + st.best + "</b>" + (b.goal ? " · try to beat " + b.goal + "!" : "") : (b.goal ? "Try to beat " + b.goal + "!" : ""); }
    c.append(el("span", "", "Links:"), num,
      button("+1 link", "", function () { n++; if (n > (st.best || 0)) { st.best = n; save(); } num.parentNode.classList.remove("bump"); void num.offsetWidth; show(); }),
      button("Chain broke ↺", "light", function () { n = 0; show(); }), best);
    sec.append(c); show();
  };

  /* survey: one question, five people */
  R.survey = function (b, sec, id, st) {
    instr(sec, b);
    if (b.ideas) { var ul = el("ul", ""); b.ideas.forEach(function (x) { ul.append(el("li", "", esc(x))); }); sec.append(ul); }
    st.r = st.r || [];
    var qi = el("input"); qi.className = "ans"; qi.placeholder = "My question: How often…?"; qi.value = st.q || ""; qi.setAttribute("aria-label", "My question");
    qi.oninput = function () { st.q = qi.value; save(); refreshResult(); };
    sec.append(qi);
    var t = el("table", "vocab"); t.innerHTML = "<thead><tr><th>#</th><th>Name</th><th>Answer</th></tr></thead>";
    var tb = el("tbody");
    for (var i = 0; i < (b.rows || 5); i++) (function (i) {
      var tr = el("tr", "", "<td>" + (i + 1) + "</td>");
      [0, 1].forEach(function (k) { var td = el("td"); var inp = el("input"); inp.className = "cell"; inp.value = (st.r[i] || [])[k] || ""; inp.oninput = function () { st.r[i] = st.r[i] || ["", ""]; st.r[i][k] = inp.value; save(); refreshResult(); }; td.append(inp); tr.append(td); });
      tb.append(tr);
    })(i);
    t.append(tb); var tw = el("div", "tablewrap"); tw.append(t); sec.append(tw);
    if (b.report) sec.append(el("p", "ex", b.report));
    sec.append(toolbar([again(sec, b, id)]));
  };

  /* tick list: checkboxes, or a 1..scale rating per row (b.scale) */
  R.tick = function (b, sec, id, st) {
    instr(sec, b);
    st.tk = st.tk || {};
    var ul = el("ul", "ticks");
    b.items.forEach(function (x, i) {
      var li = el("li", "");
      if (b.scale) {
        li.append(el("span", "tl", esc(x)));
        var g = el("span", "scale");
        for (var n = 1; n <= b.scale; n++) (function (n) {
          var bt = button(String(n), "small light" + (st.tk[i] === n ? " on" : ""), function () {
            st.tk[i] = n; save();
            [].forEach.call(g.children, function (c) { c.classList.toggle("on", +c.textContent === n); });
          });
          g.append(bt);
        })(n);
        li.append(g);
      } else {
        var lab = el("label", "");
        var cb = el("input"); cb.type = "checkbox"; cb.checked = !!st.tk[i];
        cb.onchange = function () { st.tk[i] = cb.checked; save(); };
        lab.append(cb, document.createTextNode(" " + x));
        li.append(lab);
      }
      ul.append(li);
    });
    sec.append(ul);
    sec.append(toolbar([again(sec, b, id)]));
  };

  /* my notes: under every block that asks the student to do or say something */
  var NOTES_IN = { discuss: 1, text: 1, choose: 1, write: 1, story: 1, sort: 1, vocab: 1, grammar: 1, video: 1, cards: 1, whoami: 1, truefalse: 1, match: 1, listen: 1, chain: 1 };
  function notes(sec, b, st) {
    if (!NOTES_IN[b.type]) return;
    var speak = b.type === "discuss";
    var d = el("details", "notes");
    if (speak || st.note) d.open = true;
    d.innerHTML = "<summary>✎ " + (speak ? "My answers" : "My notes") + "</summary>";
    var ta = el("textarea", "ans note"); ta.rows = speak ? 4 : 2;
    ta.placeholder = speak ? "Write your answers here, or notes for speaking…" : "Your notes for this part…";
    ta.setAttribute("aria-label", speak ? "My answers" : "My notes");
    ta.value = st.note || "";
    ta.addEventListener("input", function () { st.note = ta.value; save(); refreshResult(); });
    d.append(ta);
    sec.append(d);
  }
  function reportLink(sec, b) {
    var a = el("a", "flag", "Flag bug · Report a problem");
    var subj = "Problem in a digital lesson: " + L.title;
    a.href = "mailto:" + EMAIL + "?subject=" + encodeURIComponent(subj) + "&body=" + encodeURIComponent("Lesson: " + L.title + "\nPart: " + b.title + "\nLink: " + lessonLink() + "\n\nWhat is wrong:\n");
    a.title = "Found a bug or a mistake? Tell Ondřej";
    sec.append(a);
  }

  /* "More like this": asks Ondřej (his inbox) to make a Volume 2 of this exercise */
  function who() { var n = (S.name || "").trim(); if (n) return n; try { return localStorage.getItem("lf-name") || "A student"; } catch (e) { return "A student"; } }
  function sendNote(subject, message) {
    return fetch("https://api.web3forms.com/submit", { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ access_key: "076182cf-8546-4cfe-be8f-e8f8f6f88a89", subject: subject, from_name: "Lesson Follow-up", name: who(), message: message }) })
      .then(function (r) { return r.json(); }).then(function (j) { if (!j.success) throw 0; });
  }
  /* "More like this": ONCE, at the top of the whole lesson. Asks Ondřej (his inbox) for a Volume 2 */
  function moreLikeLesson() {
    var mk = "lf-more-" + slug, row = el("div", "morerow"), btn = button(ic("more") + "More like this (Volume 2)", "light", function () {
      try { if (!(S.name || "").trim() && !localStorage.getItem("lf-name")) { var nm = (prompt("Your surname? (so your teacher knows who wants Volume 2)") || "").trim(); if (nm) localStorage.setItem("lf-name", nm); } } catch (e) {}
      btn.disabled = true; btn.innerHTML = "Asking…";
      sendNote("Volume 2 wanted: " + L.title, "A student liked this lesson and wants more.\nStudent: " + who() + "\nLesson: " + L.title + "\nLink: " + lessonLink() + "\nDate: " + new Date().toLocaleString())
        .then(function () { try { localStorage.setItem(mk, "1"); } catch (e) {} thanks(); })
        .catch(function () { btn.disabled = false; btn.innerHTML = ic("more") + "More like this (Volume 2)"; msg.textContent = "It didn't send. Check your internet and try again."; });
    }), msg = el("span", "small", "");
    function thanks() { btn.hidden = true; msg.textContent = "The team is working on Volume 2 of this lesson, just for you."; }
    try { if (localStorage.getItem(mk)) thanks(); } catch (e) {}
    row.append(btn, msg); return row;
  }
  /* like / dislike on every activity, with public counts (assets/likes.js) */
  function likeBtns(sec, b, id) { if (window.lfLike) { var row = el("div", "likerow"); row.append(window.lfLike("l-" + slug + "-" + id, b.title)); sec.append(row); } }

  var io;
  function rebuild(sec, b, id) {
    var note = S.b[id] && S.b[id].note;
    delete S.b[id]; if (note) S.b[id] = { t: b.title, note: note }; save();
    unreport(id);
    var fresh = build(b, id); sec.replaceWith(fresh);
    if (io) io.observe(fresh);
  }
  function build(b, id) {
    var sec = el("section", "blk t-" + b.type + (b.teacherOnly ? " tonly" : "")); sec.id = id;
    titles[id] = b.title;
    var st = stOf(id, b);
    sec.append(head(b));
    if (b.img) { var bi = el("img", "bimg" + (b.imgBig ? " big" : "")); bi.src = img(b.img); bi.alt = ""; bi.loading = "lazy"; sec.append(bi); }
    extras(sec, b);
    var restore = (R[b.type] || R.text)(b, sec, id, st);
    if (b.board) {
      var bx = el("details", "boardbox"); bx.open = true; bx.innerHTML = "<summary>" + ic("board") + "The board</summary><div class=\"prose\">" + b.board + "</div>";
      var last = [].filter.call(sec.children, function (c) { return /(^| )(instr|ex)( |$)/.test(c.className); }).pop();
      if (last) last.after(bx); else sec.children[0].after(bx);
    }
    notes(sec, b, st);
    if (b.type !== "practice") reportLink(sec, b);
    if (!/^(text|grammar|vocab|discuss|practice)$/.test(b.type)) likeBtns(sec, b, id);
    if (!T) sec.append(shareOne(id));
    if (restore) pending.push(restore);
    return sec;
  }
  var pending = [];

  /* ---------- link to one exercise: the student sees only that exercise ---------- */
  /* the lesson's link, also from its own page digital/l/<slug>.html, which has no ?l= (bug from the 10 Dec test) */
  function lessonLink() { return new URL("lesson.html?l=" + encodeURIComponent(slug), document.baseURI).href; }
  function oneLink(id) {
    return lessonLink() + "&only=" + id;
  }
  function shareOne(id) {
    var w = el("div", "one-share");
    var b = button(ic("link") + "Copy a link to just this exercise", "light small", function () {
      var link = oneLink(id);
      function ok() { b.textContent = "✓ Link copied. Paste it to your student."; setTimeout(function () { b.innerHTML = ic("link") + "Copy a link to just this exercise"; }, 3000); }
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(link).then(ok, function () { prompt("Copy this link:", link); });
      else prompt("Copy this link:", link);
    });
    w.append(b); return w;
  }

  /* ---------- page ---------- */
  var top = el("header", "lhead" + (TH.hero ? " lhero" : "") + (TH.heroLight ? " hlight" : "") + (L.heroImg ? " hasimg" : ""));
  top.innerHTML = '<a class="back" href="index.html">← All digital lessons</a>' +
    '<div class="lt"><img src="' + esc(img(L.cover)) + '" alt="" width="120" height="160"><div><p class="eyebrow">Digital lesson</p><h1>' + esc(L.title) + '</h1><p class="sub">' + esc(L.sub) + '</p><p class="meta"><span>' + esc(L.level) + "</span><span>" + esc(L.topic) + "</span><span>" + esc(L.minutes) + (/\d$/.test(L.minutes) ? " min" : "") + "</span></p></div></div>" +
    '<p class="summary">' + esc(L.summary) + "</p>";
  if (L.heroImg) { var hi0 = el("img", "heroimg"); hi0.src = img(L.heroImg); hi0.alt = ""; top.append(hi0); }
  root.append(top);

  /* name fields stay in step with each other */
  var nameInputs = [];
  function nameField(label) {
    var w = el("label", "namef", "<span>" + label + "</span>");
    var i = el("input"); i.type = "text"; i.autocomplete = "name"; i.maxLength = 60; i.placeholder = "Surname"; i.value = S.name || (function () { try { return localStorage.getItem("lf-name") || ""; } catch (e) { return ""; } })(); if (i.value && !S.name) S.name = i.value;
    i.addEventListener("input", function () { S.name = i.value; save(); try { if (i.value.trim()) localStorage.setItem("lf-name", i.value.trim()); } catch (e) {} nameInputs.forEach(function (o) { if (o !== i) o.value = i.value; }); refreshResult(); });
    nameInputs.push(i); w.append(i); return w;
  }
  if (T) {
    var hi = el("div", "hello");
    hi.innerHTML = "<p><b>Your teacher" + (T.name ? ", " + esc(T.name) + "," : "") + " sent you this lesson.</b> Do the exercises, and at the end write your surname and press <b>Send to my teacher</b>.</p>";
    root.append(hi);
  }

  var bar = el("div", "lbar");
  bar.innerHTML = '<span class="score" title="Your score in this lesson">Score <span class="sv"><b>0</b> / 0</span></span>';
  scoreEl = bar.querySelector(".sv");
  function toggle(label, cls, key, dflt, invert, showState) {
    var saved = store(key);
    var on = saved === null ? dflt : saved === "1";
    var b = button(label, "tg", function () { on = !on; apply(); store(key, on ? "1" : "0"); });
    function apply() { document.body.classList.toggle(cls, invert ? !on : on); b.setAttribute("aria-pressed", on); if (showState) b.innerHTML = label + ": " + (on ? "ON" : "OFF"); }
    apply(); return b;
  }
  if (!T) bar.append(toggle(ic("teacher") + "Teacher notes", "teacher", "dl-teacher", false));
  /* a lesson can start with Czech help OFF (czDefault: false); it then keeps its own setting, so other lessons' choice doesn't turn it on */
  var czOff = L.czDefault === false;
  /* who switched Czech help on or off for the whole site gets the same in a lesson, until they change it here (27 Dec 2026) */
  var czSite = null; try { czSite = localStorage.getItem("lf-cz"); } catch (e) {}
  bar.append(toggle(ic("czech") + "Czech help", "nocz", czOff ? "dl-cz-off" : "dl-cz", czSite === "1" ? true : czSite === "0" ? false : !czOff, true, czOff));
  bar.append(toggle(ic("search") + "Bigger text", "big", "dl-big", false));
  if (T && document.documentElement.requestFullscreen) bar.append(button("⛶ Full screen", "tg", function () { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen().catch(function () {}); }));
  bar.append(button(ic("print") + "Print", "tg", function () { window.print(); }));
  if (L.pdfs && L.pdfs.length) {
    var pdfBox = el("span", "pdfbox"), pdfList = el("span", "pdflist"); pdfList.hidden = true;
    L.pdfs.forEach(function (f) { var a = el("a", "pdfl", "⬇ " + f.label); a.href = "lessons/" + slug + "/" + f.file; a.download = ""; a.target = "_blank"; a.rel = "noopener"; pdfList.append(a); });
    var pdfBtn = button(ic("pdf") + "PDF", "tg", function () { pdfList.hidden = !pdfList.hidden; });
    pdfBtn.title = "Download the finished PDFs of this lesson";
    pdfBox.append(pdfBtn, pdfList); bar.append(pdfBox);
  }
  var wipe = button(ic("erase") + "Erase everything", "tg wipe", function () {
    if (!confirm("Erase everything in this lesson? All answers, notes, the score and the name are deleted. You can't undo this.")) return;
    store(KEY, null); S = { v: 1, name: "", secs: 0, b: {} }; clearTimeout(saveTimer);
    location.reload();
  });
  wipe.title = "Clean the whole lesson: all answers, notes and the score";
  bar.append(wipe);
  var presB = button(ic("present") + "Present", "tg", function () {
    var on = document.body.classList.toggle("present");
    presB.innerHTML = on ? "✕ Stop presenting" : ic("present") + "Present";
    presB.setAttribute("aria-pressed", on);
    if (on) { document.body.classList.remove("teacher"); document.body.classList.add("big"); if (document.documentElement.requestFullscreen && !document.fullscreenElement) document.documentElement.requestFullscreen().catch(function () {}); }
    else { document.body.classList.toggle("big", store("dl-big") === "1"); if (document.fullscreenElement) document.exitFullscreen(); }
  });
  presB.title = "Present: the student version, big and clean, for a projector or a shared screen";
  if (!T) bar.append(presB);
  if (T) bar.append(button(ic("send") + "Send to my teacher", "tg send", function () { document.getElementById("finish").scrollIntoView({ behavior: "smooth" }); }));
  else bar.append(button(ic("share") + "Share with students", "tg", openShare));
  root.append(bar);
  if (!T) root.append(moreLikeLesson());

  var layout = el("div", "llayout");
  var toc = el("nav", "toc"); toc.setAttribute("aria-label", "Lesson steps");
  var main = el("div", "lmain");
  var n = 0, nEx = 0;
  L.parts.forEach(function (p) {
    var ph = el("h2", "part", esc(p.label)); main.append(ph);
    toc.append(el("p", "tp", esc(p.label)));
    p.blocks.forEach(function (b) {
      var id = "b" + (++n);
      if (/^(choose|write|story|sort|whoami|truefalse|match)$/.test(b.type)) nEx++;
      main.append(build(b, id));
      if (!T && !new URLSearchParams(location.search).get("only") && /^(choose|write|story|sort|whoami|truefalse|match|listen)$/.test(b.type)) {
        var sd = el("details", "blksend"); sd.append(el("summary", "", ic("send") + "Send this exercise to your teacher"));
        sd.addEventListener("toggle", function (sdd) { return function () { if (sdd.open && !sdd.querySelector(".sendbox")) sdd.append(sendBox(id)); }; }(sd));
        main.append(sd);
      }
      var a = el("a", "", esc(b.title)); a.href = "#" + id; toc.append(a);
    });
  });

  /* ---------- finish: result, send to teacher, saving note ---------- */
  var fin = el("section", "blk finish"); fin.id = "finish";
  fin.append(el("h2", "", T ? "Finished? Send it to your teacher" : "Your result"));
  fin.append(nameField(T ? "Your surname" : "Your surname (optional)"));
  var pre = el("pre", "result");
  fin.append(pre);
  var copyBtn = button(ic("board") + "Copy my result", "light", function () {
    var txt = resultText();
    function done() { copyBtn.textContent = "✓ Copied"; setTimeout(function () { copyBtn.innerHTML = ic("board") + "Copy my result"; }, 2500); }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(done, function () { selectPre(); });
    else selectPre();
  });
  function selectPre() { var r = document.createRange(); r.selectNodeContents(pre); var s = getSelection(); s.removeAllRanges(); s.addRange(r); copyBtn.textContent = "Press Ctrl+C / Cmd+C"; }
  var mailA, gmailA;
  if (T) {
    mailA = el("a", "lbtn", ic("send") + "Send by e-mail");
    gmailA = el("a", "lbtn light", "Send with Gmail"); gmailA.target = "_blank"; gmailA.rel = "noopener";
    fin.append(toolbar([mailA, gmailA, copyBtn]));
    fin.append(el("p", "small", "This opens your e-mail with the result already written. Nothing is sent until you press Send there. No e-mail on this device? Press <b>Copy my result</b> and paste it into a message to your teacher."));
  } else {
    fin.append(sendBox(null));
    fin.append(toolbar([copyBtn, button(ic("print") + "Print or save as PDF", "light", function () { window.print(); })]));
  }
  var keep = el("p", "keep", "Your answers and notes are saved <b>in this browser on this device only</b>. On another phone or computer you start again. ");
  keep.append(button("Start the lesson again", "small light", function () {
    if (!confirm("Delete all your answers and notes in this lesson?")) return;
    store(KEY, null); S = { v: 1, name: "", secs: 0, b: {} }; clearTimeout(saveTimer);
    location.reload();
  }));
  fin.append(keep);
  var fb = el("a", "back backend", "← Back to all digital lessons"); fb.href = "index.html"; fin.append(fb);
  main.append(fin);

  /* Send straight to Ondřej's inbox (Web3Forms: no login, the key is public by design) */
  function sendBox(only) {
    var w = el("div", "sendbox");
    w.append(el("h3", "", ic("send") + "Send it to Ondřej"));
    if (only) w.append(nameField(CLASS ? "Your surname (optional)" : "Your surname"));
    var msg = el("textarea", "sendmsg"); msg.rows = 2; msg.placeholder = "A message for Ondřej (optional)"; msg.setAttribute("aria-label", "Message");
    var out = el("p", "sendout", "");
    var go = button(ic("send") + "Send", "", function () {
      if (!CLASS && (!S.name || !S.name.trim())) { out.className = "sendout bad"; out.textContent = "Please write your surname first."; var n = w.querySelector(".namef input") || document.querySelector(".namef input"); if (n) n.focus(); return; }
      var txt = resultText(only) + (msg.value.trim() ? "\n\nMessage:\n" + msg.value.trim() : "");
      go.disabled = true; out.className = "sendout"; out.textContent = "Sending…";
      fetch("https://api.web3forms.com/submit", { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ access_key: SEND_KEY, subject: "Answers" + (CLASS ? " [" + CLASS + "]" : "") + ": " + ((S.name || "").trim() || "(no name)") + " · " + (only ? titles[only] + " · " : "") + L.title, from_name: "Lesson Follow-up", name: (S.name || "").trim() || "A student", message: txt }) })
        .then(function (r) { return r.json(); })
        .then(function (j) { if (!j.success) throw new Error(j.message || "error"); out.className = "sendout ok"; out.textContent = "✓ Sent. Ondřej has your answers. Thank you!"; go.innerHTML = ic("send") + "Send again"; go.disabled = false; })
        .catch(function () {
          go.disabled = false; out.className = "sendout bad";
          out.innerHTML = "It didn't send (no internet?). Try again, or <a href=\"mailto:" + EMAIL + "?subject=" + encodeURIComponent("Answers: " + L.title) + "&body=" + encodeURIComponent(txt) + "\">send it by e-mail</a>.";
        });
    });
    w.append(msg, toolbar([go]), out);
    return w;
  }
  function mins() { var m = Math.round((S.secs || 0) / 60); return m < 1 ? "less than a minute" : m + " min"; }
  function resultText(only) {
    var r = 0, t = 0; Object.keys(tally).forEach(function (k) { if (!only || k === only) { r += tally[k].r; t += tally[k].t; } });
    var lines = [];
    lines.push("Lesson: " + L.title + " (digital lesson)");
    lines.push("Student: " + (S.name && S.name.trim() ? S.name.trim() : "(no name)"));
    if (t || !only) lines.push("Score: " + r + " / " + t + (t ? " (" + Math.round(r / t * 100) + " %)" : ""));
    if (!only) lines.push("Exercises done: " + Object.keys(tally).length + " of " + nEx);
    lines.push("Time" + (only ? " in the lesson page" : "") + ": " + mins());
    var ids = Object.keys(titles).sort(function (a, c) { return a.slice(1) - c.slice(1); });
    if (only) ids = ids.filter(function (x) { return x === only; });
    var body = [];
    ids.forEach(function (id) {
      var st = S.b[id], parts = [];
      if (tally[id]) parts.push(titles[id] + ": " + tally[id].r + " / " + tally[id].t);
      if (miss[id] && miss[id].length) miss[id].forEach(function (m) { parts.push("   ✗ " + m); });
      var an = ANS[id] ? ANS[id]() : [];
      if (an.length) { if (!tally[id]) parts.push(titles[id]); an.forEach(function (x) { parts.push("   " + x); }); }
      if (st && st.note && st.note.trim()) parts.push((tally[id] ? "" : titles[id] + "\n") + "   ✎ " + st.note.trim().replace(/\n/g, "\n     "));
      if (parts.length) body.push(parts.join("\n"));
    });
    if (body.length) { lines.push(""); lines.push(body.join("\n")); }
    else { lines.push(""); lines.push("(Nothing done yet.)"); }
    lines.push("");
    if (only) lines.splice(1, 0, "Exercise: " + titles[only] + " (one-exercise link)");
    lines.push("Lesson link: " + lessonLink() + (only ? "&only=" + only : ""));
    if (CLASS) lines.push("Code: " + CLASS);
    return lines.join("\n");
  }
  var rTimer;
  function refreshResult() {
    clearTimeout(rTimer);
    rTimer = setTimeout(function () {
      var txt = resultText();
      pre.textContent = txt;
      if (T) {
        var subj = "My result: " + L.title + (S.name && S.name.trim() ? " · " + S.name.trim() : "");
        var b = "Hello" + (T.name ? " " + T.name : "") + ",\n\nhere is my result from the digital lesson.\n\n" + txt + "\n";
        mailA.href = "mailto:" + encodeURIComponent(T.email).replace("%40", "@") + "?subject=" + encodeURIComponent(subj) + "&body=" + encodeURIComponent(b);
        gmailA.href = "https://mail.google.com/mail/?view=cm&fs=1&to=" + encodeURIComponent(T.email) + "&su=" + encodeURIComponent(subj) + "&body=" + encodeURIComponent(b);
      }
    }, 120);
  }

  if (L.bundle && !T) {
    var subj = "I want this: " + L.bundle.title;
    var body = "Hi Ondřej,\n\nI tried the digital lesson \"" + L.title + "\" and I want the whole \"" + L.bundle.title + "\" bundle. How can I get it?\n\nThank you!\n";
    var end = el("section", "blk bundle");
    end.innerHTML = "<h2>Want the rest?</h2><p>This digital lesson is Part 1 of <b>" + esc(L.bundle.title) + "</b>. The bundle also has:</p><ul>" + L.bundle.more.map(function (m) { return "<li>" + esc(m) + "</li>"; }).join("") + "</ul>";
    end.append(toolbar([
      (function () { var a = el("a", "lbtn", "I want this · Gmail"); a.href = "https://mail.google.com/mail/?view=cm&fs=1&to=" + encodeURIComponent(EMAIL) + "&su=" + encodeURIComponent(subj) + "&body=" + encodeURIComponent(body); a.target = "_blank"; a.rel = "noopener"; return a; })(),
      (function () { var a = el("a", "lbtn light", "Other mail app"); a.href = "mailto:" + EMAIL + "?subject=" + encodeURIComponent(subj) + "&body=" + encodeURIComponent(body); return a; })()
    ]));
    main.append(end);
  }
  toc.append(el("p", "tp", "End"));
  var fa = el("a", "", T ? "Send to my teacher" : "Your result"); fa.href = "#finish"; toc.append(fa);
  /* the road: one dot for each exercise; the line fills as you finish them (computers only, see lesson.css) */
  var road = el("aside", "road"); road.setAttribute("aria-hidden", "true");
  var rtrack = el("div", "rtrack"), rfill = el("div", "rfill"); rtrack.append(rfill); road.append(rtrack);
  var rdots = [].map.call(toc.querySelectorAll("a"), function (a) { var d = el("span", "rdot"); d.title = a.textContent; road.append(d); return [a, d]; });
  window.__road = function () {
    var n = 0, last = -1;
    rdots.forEach(function (x, i) { var on = x[0].classList.contains("done"); x[1].classList.toggle("on", on); if (on) { n++; last = i; } });
    var pct = rdots.length > 1 ? Math.max(0, last) / (rdots.length - 1) * 100 : 0;
    rfill.style.height = (last < 0 ? 0 : pct) + "%";
    road.title = n + " of " + rdots.length + " steps done";
  };
  layout.append(toc); layout.append(main); layout.append(road); root.append(layout); window.__road();

  /* print header: name, date, score */
  var ph = el("p", "printhead"); root.insertBefore(ph, layout);
  window.addEventListener("beforeprint", function () {
    var r = 0, t = 0; Object.keys(tally).forEach(function (k) { r += tally[k].r; t += tally[k].t; });
    ph.textContent = (S.name ? S.name + " · " : "") + new Date().toLocaleDateString() + " · Score " + r + " / " + t;
  });

  /* ---------- share with students (teacher makes a link; nothing leaves the browser) ---------- */
  var dlg;
  function openShare() {
    if (!dlg) {
      dlg = el("dialog", "share");
      dlg.innerHTML = '<form method="dialog" class="sh-in"><button class="x" aria-label="Close">×</button>' +
        "<h2>Share with your students</h2>" +
        "<p>Your students get a link to this lesson. When they finish, they can send their result to your e-mail. They don't see teacher notes.</p>" +
        '<label>Your name, as students know you<input name="n" maxlength="60" placeholder="e.g. Ms Nováková"></label>' +
        '<label>Your e-mail, for the results<input name="e" type="email" placeholder="you@school.cz"></label>' +
        '<p class="err" hidden>Please type a valid e-mail.</p>' +
        '<div class="brow"><button type="button" class="lbtn mk">Make the link</button></div>' +
        '<div class="out" hidden><input class="link" readonly aria-label="Student link"><div class="brow"><button type="button" class="lbtn cp">Copy link</button><a class="lbtn light tryit" target="_blank" rel="noopener">Open it as a student</a></div></div>' +
        '<p class="small">Your e-mail is inside the link in scrambled form, not encrypted. Send the link only to your students. Nothing is stored on our side.</p></form>';
      document.body.append(dlg);
      var f = dlg.querySelector("form"), out = dlg.querySelector(".out"), link = dlg.querySelector(".link"), err = dlg.querySelector(".err");
      var saved = {}; try { saved = JSON.parse(store("dl-teacher-me") || "{}"); } catch (e) {}
      f.n.value = saved.n || ""; f.e.value = saved.e || "";
      f.addEventListener("submit", function (e) { if (e.submitter && e.submitter.classList.contains("x")) return; e.preventDefault(); dlg.querySelector(".mk").click(); });
      dlg.querySelector(".mk").onclick = function () {
        var name = f.n.value.trim(), mail = f.e.value.trim();
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail)) { err.hidden = false; f.e.focus(); return; }
        err.hidden = true;
        store("dl-teacher-me", JSON.stringify({ n: name, e: mail }));
        link.value = lessonLink() + "&t=" + encodeT(name, mail);
        dlg.querySelector(".tryit").href = link.value;
        out.hidden = false; link.select();
      };
      dlg.querySelector(".cp").onclick = function () {
        var b = this; link.select();
        var ok = function () { b.textContent = "✓ Copied"; setTimeout(function () { b.textContent = "Copy link"; }, 2500); };
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(link.value).then(ok, function () { document.execCommand("copy"); ok(); });
        else { document.execCommand("copy"); ok(); }
      };
      dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
    }
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", "");
  }

  /* ---------- restore saved answers ---------- */
  restoring = true;
  pending.forEach(function (fn) { try { fn(); } catch (e) {} });
  restoring = false;
  refreshResult();

  /* ?only=<id> (or the own page digital/e/<slug>-<id>.html, window.DL_ONLY): show just that exercise.
     Nothing else above or around it; the lesson link and the rest live in a closed "About this exercise" fold below (rule 24 Dec 2026). */
  var ONLY = new URLSearchParams(location.search).get("only") || window.DL_ONLY || "";
  var oneBlk = ONLY && document.getElementById(ONLY);
  if (oneBlk && oneBlk.classList.contains("blk")) {
    document.body.classList.add("only1"); oneBlk.classList.add("the1");
    var full = new URL(lessonLink()); 
    var note = el("details", "only1-note");
    note.append(el("summary", "", "About this exercise"));
    note.append(el("p", "", "This exercise is part of the lesson <b>" + esc(L.title) + "</b>" + (L.sub ? " (" + esc(L.sub) + ")" : "") + ". <a href=\"" + esc(full.href) + "\">Open the whole lesson ›</a> · <a href=\"" + esc(new URL("digital/index.html", document.baseURI.replace(/digital\/.*$/, "")).href) + "\">All digital lessons</a> · <a href=\"" + esc(new URL("practice/index.html", document.baseURI.replace(/digital\/.*$/, "")).href) + "\">More exercises</a>"));
    [].forEach.call(document.querySelectorAll(".lbar .tg, .lbar .pdfbox"), function (x) { if (!/Czech/.test(x.textContent)) x.style.display = "none"; });
    document.body.classList.remove("teacher");
    var after = oneBlk;
    if (!T) { var ob = el("section", "blk the1 onesend"); ob.append(sendBox(ONLY)); oneBlk.parentNode.insertBefore(ob, oneBlk.nextSibling); after = ob; }
    after.parentNode.insertBefore(note, after.nextSibling);
  }

  /* highlight the step you are on */
  if ("IntersectionObserver" in window) {
    io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { [].forEach.call(toc.querySelectorAll("a"), function (a) { a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id); }); } }); }, { rootMargin: "-30% 0px -60% 0px" });
    [].forEach.call(main.querySelectorAll(".blk[id]"), function (s) { io.observe(s); });
  }
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && picked) pick(picked); });
  }
})();
