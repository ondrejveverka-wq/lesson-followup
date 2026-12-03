/* Digital lesson player: reads window.LESSONS[slug] (lessons-data.js) and builds the page.
   Student mode: answers and notes are saved in this browser (localStorage) only.
   A teacher link (?t=...) carries the teacher's name and e-mail, so the student can send the result to them. */
(function () {
  "use strict";
  var EMAIL = "onrejveverka@gmail.com";
  var params = new URLSearchParams(location.search);
  var slug = params.get("l");
  var L = window.LESSONS && window.LESSONS[slug];
  var root = document.getElementById("lesson");
  if (!L) { location.replace("index.html"); return; }

  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function plain(s) { var d = document.createElement("div"); d.innerHTML = String(s == null ? "" : s); return d.textContent.replace(/\s+/g, " ").trim(); }
  function norm(s) { return String(s).replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/\s+/g, " ").trim().toLowerCase(); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { return null; } }

  document.title = L.title + " · Digital lesson · English Coffee Break";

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
  var tally = {}, miss = {}, titles = {};
  var scoreEl;
  var restoring = false;
  function report(id, right, total, mistakes, complete) {
    tally[id] = { r: right, t: total };
    miss[id] = mistakes || [];
    var r = 0, t = 0; Object.keys(tally).forEach(function (k) { r += tally[k].r; t += tally[k].t; });
    scoreEl.innerHTML = "<b>" + r + "</b> / " + t;
    if (!restoring) { scoreEl.parentNode.classList.remove("bump"); void scoreEl.offsetWidth; scoreEl.parentNode.classList.add("bump"); }
    var nav = document.querySelector('.toc a[href="#' + id + '"]'); if (nav) nav.classList.add("done");
    var sec = document.getElementById(id); if (sec && complete !== false) sec.classList.add("checked");
    refreshResult();
  }
  function unreport(id) {
    delete tally[id]; delete miss[id];
    var nav = document.querySelector('.toc a[href="#' + id + '"]'); if (nav) nav.classList.remove("done");
    var r = 0, t = 0; Object.keys(tally).forEach(function (k) { r += tally[k].r; t += tally[k].t; });
    scoreEl.innerHTML = "<b>" + r + "</b> / " + t;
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
  }
  /* explanations: hidden until the student has checked the exercise; always shown in teacher mode */
  function whyBox(sec, b) { if (b.why) sec.append(el("p", "why", "<b>Why?</b> " + b.why)); }
  function instr(sec, b) {
    if (b.instr) sec.append(el("p", "instr", b.instr));
    if (b.cz) sec.append(el("p", "instr cz czi", b.cz));
    if (b.example) sec.append(el("p", "ex", "<b>Example:</b> " + b.example));
  }
  function toolbar(btns) { var r = el("div", "brow"); btns.forEach(function (x) { if (x) r.append(x); }); return r; }
  function button(label, cls, fn) { var b = el("button", "lbtn " + (cls || ""), label); b.type = "button"; b.onclick = fn; return b; }

  /* ---------- block renderers ---------- */
  var R = {};
  R.text = function (b, sec) { sec.append(el("div", "prose", b.html)); };
  R.grammar = function (b, sec) { sec.classList.add("gbox"); sec.append(el("div", "prose", b.html)); };
  R.discuss = function (b, sec) {
    if (b.intro) sec.append(el("p", "", esc(b.intro)));
    var ol = el("ol", "talk"); b.questions.forEach(function (q) { ol.append(el("li", "", esc(q))); }); sec.append(ol);
  };
  R.vocab = function (b, sec) {
    var wrap = el("div", "tablewrap");
    var t = el("table", "vocab");
    t.innerHTML = "<thead><tr><th>Word</th><th>Meaning</th><th>Example</th><th class=\"cz\">Czech</th></tr></thead>";
    var tb = el("tbody");
    b.rows.forEach(function (r) { tb.append(el("tr", "", "<td><b>" + esc(r[0]) + "</b></td><td>" + esc(r[1]) + "</td><td><i>" + esc(r[2]) + "</i></td><td class=\"cz\">" + esc(r[3]) + "</td>")); });
    t.append(tb); wrap.append(t); sec.append(wrap);
  };
  R.video = function (b, sec) {
    var f = el("div", "video");
    f.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(b.youtube) + '" title="' + esc(b.title) + '" loading="lazy" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>';
    sec.append(f); if (b.caption) sec.append(el("p", "cap", esc(b.caption)));
  };
  R.link = function (b, sec) { sec.append(el("p", "", '<a class="lbtn" href="' + esc(b.url) + '" target="_blank" rel="noopener">' + esc(b.text || b.url) + " ↗</a>")); };
  R.practice = function (b, sec) {
    var g = el("div", "pcards");
    b.items.forEach(function (it) { var a = el("a", "pcard", '<span>' + esc(it[2]) + "</span><b>" + esc(it[1]) + '</b><i>Play ›</i>'); a.href = "../practice/play.html?e=" + encodeURIComponent(it[0]); g.append(a); });
    sec.append(g);
  };

  R.choose = function (b, sec, id, st) {
    instr(sec, b);
    st.c = st.c || {};
    var right = 0, done = 0, wrong = {};
    var ol = el("ol", "items");
    function mistakes() { return Object.keys(wrong).sort(function (a, c) { return a - c; }).map(function (k) { return wrong[k]; }); }
    b.items.forEach(function (it, n) {
      var li = el("li", "item");
      if (it.q && it.q !== "Which one is right?") li.append(el("p", "q", esc(it.q).replace("___", '<span class="blank">___</span>')));
      var opts = el("div", "opts" + (it.o.some(function (o) { return o.length > 30; }) ? " long" : ""));
      shuffle(it.o.map(function (o, i) { return { o: o, i: i }; })).forEach(function (x) {
        var btn = button(esc(x.o), "opt", function () {
          if (li.classList.contains("answered")) return;
          li.classList.add("answered"); done++;
          var ok = x.i === it.a; if (ok) right++;
          else wrong[n] = (n + 1) + ". " + (it.q && it.q !== "Which one is right?" ? it.q.replace("___", "…") + " " : "") + "You: " + x.o + " · Right: " + it.o[it.a];
          st.c[n] = x.i; save();
          btn.classList.add(ok ? "ok" : "bad");
          [].forEach.call(opts.children, function (c) { c.disabled = true; if (+c.dataset.i === it.a) c.classList.add("ok"); });
          var q = li.querySelector(".blank"); if (q) { q.textContent = it.o[it.a]; q.classList.add("filled"); }
          var f = follow(it.f); if (f) li.append(f);
          report(id, right, b.items.length, mistakes(), done === b.items.length);
        });
        btn.dataset.i = x.i; opts.append(btn);
      });
      li.append(opts); ol.append(li);
    });
    sec.append(ol);
    sec.append(toolbar([button("Try again", "light", function () { rebuild(sec, b, id); })]));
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
    b.items.forEach(function (it, n) {
      var li = el("li", "item");
      li.append(el("p", "q", esc(it.q)));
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
        res.innerHTML = "";
        var exact = v && it.a.some(function (a) { return norm(a) === norm(v); });
        var models = el("p", "models", "<b>" + (it.a.length > 1 ? "Model answers" : "Model answer") + ":</b> " + it.a.map(esc).join(" <span class=\"or\">or</span> "));
        var q = null;
        if (exact) { res.append(el("p", "verdict ok", "✓ Correct")); mark(1); }
        else {
          res.append(models);
          if (v) {
            q = el("p", "self", "Compare. Did you get it right? ");
            q.append(button("Yes ✓", "small", function () { mark(1, q); }));
            q.append(button("Not yet", "small light", function () { mark(0, q); }));
            res.append(q);
          }
        }
        var f = follow(it.f); if (f && !li.querySelector(".follow")) li.append(f);
        sec.classList.add("checked");
        return { exact: exact, q: q };
      }
      var check = button("Check", "", doCheck);
      var show = button("Show answer", "light tonly-inline", function () { res.innerHTML = ""; res.append(el("p", "models", "<b>Answer:</b> " + it.a.map(esc).join(" <span class=\"or\">or</span> "))); });
      li.append(toolbar([check, show])); li.append(res);
      ta.addEventListener("keydown", function (e) { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); check.click(); } });
      ol.append(li);
      checks.push({ ta: ta, doCheck: doCheck, mark: mark });
    });
    sec.append(ol);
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
    b.box.forEach(function (w) { var c = button(esc(w), "chip", function () { pick(c); }); c.dataset.w = w; dragChip(c, w); box.append(c); });
    sec.append(box);
    var text = el("div", "story" + (b.lines ? " lines" : ""));
    if (b.heading) sec.append(el("h3", "sh", esc(b.heading)));
    var html = esc(b.text).replace(/\{(\d+)\}/g, function (m, k) { return '<button type="button" class="gap" data-k="' + k + '" aria-label="Gap ' + k + '"><small>' + k + '</small><span class="gv"></span></button>'; });
    text.innerHTML = b.lines ? html.split("\n").map(function (l) { return "<p>" + l + "</p>"; }).join("") : "<p>" + html + "</p>";
    sec.append(text);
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
      var r = 0, ms = []; out.innerHTML = "";
      gaps.forEach(function (g) {
        var k = g.dataset.k, v = norm(g.dataset.v || ""), ok = v && b.answers[k].some(function (a) { return norm(a) === v; });
        g.classList.toggle("ok", !!ok); g.classList.toggle("bad", !ok); if (ok) r++;
        else ms.push("Gap " + k + ". You: " + (g.dataset.v || "(empty)") + " · Right: " + b.answers[k].join(" / "));
      });
      st.ch = 1; save();
      out.append(el("p", "verdict " + (r === gaps.length ? "ok" : ""), r + " of " + gaps.length + " right" + (r === gaps.length ? " ✓" : ". Fix the red ones and check again.")));
      if (b.follow) Object.keys(b.follow).forEach(function (k) { out.append(follow("After gap " + k + ": " + b.follow[k])); });
      if (st.shown) ms.push("(Show answers was used.)");
      report(id, r, gaps.length, ms);
    });
    var show = button("Show answers", "light", function () {
      gaps.forEach(function (g) { setGap(g, b.answers[g.dataset.k][0]); g.classList.add("ok"); });
      st.shown = 1; save();
      out.innerHTML = ""; out.append(el("p", "models", "Other correct answers: " + (gaps.map(function (g) { var a = b.answers[g.dataset.k]; return a.length > 1 ? g.dataset.k + " " + a.join(" / ") : null; }).filter(Boolean).join(" · ") || "none")));
      sec.classList.add("checked");
    });
    var clear = button("Clear", "light", function () { gaps.forEach(function (g) { setGap(g, ""); }); out.innerHTML = ""; st.ch = 0; st.shown = 0; save(); unreport(id); });
    sec.append(toolbar([check, show, clear])); sec.append(out);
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
      var r = 0, placed = 0, ms = [];
      zones.forEach(function (z) { [].forEach.call(z.querySelectorAll(".chip"), function (c) { placed++; var ok = c.dataset.c === z.dataset.c; c.classList.toggle("ok", ok); c.classList.toggle("bad", !ok); if (ok) r++; else ms.push(b.items[c.dataset.i][0] + " → belongs in: " + b.cols[c.dataset.c]); }); });
      if (placed < b.items.length) ms.push((b.items.length - placed) + " not placed");
      st.ch = 1; save();
      out.innerHTML = ""; out.append(el("p", "verdict " + (r === b.items.length ? "ok" : ""), r + " of " + b.items.length + " right" + (placed < b.items.length ? " (" + (b.items.length - placed) + " not placed yet)" : "")));
      report(id, r, b.items.length, ms);
    });
    sec.append(toolbar([check, button("Start again", "light", function () { rebuild(sec, b, id); })]));
    sec.append(out);
    whyBox(sec, b);
    return function restore() {
      var saved = st.p; st.p = {};
      Object.keys(saved).forEach(function (i) { if (chips[i] && zones[saved[i]]) place(chips[i], zones[saved[i]]); });
      if (st.ch) check.click();
    };
  };

  /* my notes: under every block that asks the student to do or say something */
  var NOTES_IN = { discuss: 1, text: 1, choose: 1, write: 1, story: 1, sort: 1, vocab: 1, grammar: 1, video: 1 };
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
    var a = el("a", "flag", "⚑ Report a problem");
    var subj = "Problem in a digital lesson: " + L.title;
    a.href = "mailto:" + EMAIL + "?subject=" + encodeURIComponent(subj) + "&body=" + encodeURIComponent("Lesson: " + L.title + "\nPart: " + b.title + "\nLink: " + location.origin + location.pathname + "?l=" + slug + "\n\nWhat is wrong:\n");
    a.title = "Tell Ondřej about a mistake in this part";
    sec.append(a);
  }

  var io;
  function rebuild(sec, b, id) {
    delete S.b[id]; save();
    unreport(id);
    var fresh = build(b, id); sec.replaceWith(fresh);
    if (io) io.observe(fresh);
  }
  function build(b, id) {
    var sec = el("section", "blk t-" + b.type); sec.id = id;
    titles[id] = b.title;
    var st = stOf(id, b);
    sec.append(head(b));
    extras(sec, b);
    var restore = (R[b.type] || R.text)(b, sec, id, st);
    notes(sec, b, st);
    if (b.type !== "practice") reportLink(sec, b);
    if (restore) pending.push(restore);
    return sec;
  }
  var pending = [];

  /* ---------- page ---------- */
  var top = el("header", "lhead");
  top.innerHTML = '<a class="back" href="index.html">‹ Digital lessons</a>' +
    '<div class="lt"><img src="' + esc(L.cover) + '" alt="" width="120" height="160"><div><p class="eyebrow">Digital lesson</p><h1>' + esc(L.title) + '</h1><p class="sub">' + esc(L.sub) + '</p><p class="meta"><span>' + esc(L.level) + "</span><span>" + esc(L.topic) + "</span><span>" + esc(L.minutes) + " min</span></p></div></div>" +
    '<p class="summary">' + esc(L.summary) + "</p>";
  root.append(top);

  /* name fields stay in step with each other */
  var nameInputs = [];
  function nameField(label) {
    var w = el("label", "namef", "<span>" + label + "</span>");
    var i = el("input"); i.type = "text"; i.autocomplete = "name"; i.maxLength = 60; i.placeholder = "First name and surname"; i.value = S.name || "";
    i.addEventListener("input", function () { S.name = i.value; save(); nameInputs.forEach(function (o) { if (o !== i) o.value = i.value; }); refreshResult(); });
    nameInputs.push(i); w.append(i); return w;
  }
  if (T) {
    var hi = el("div", "hello");
    hi.innerHTML = "<p><b>👋 Your teacher" + (T.name ? ", " + esc(T.name) + "," : "") + " sent you this lesson.</b> Write your name, do the exercises, and at the end press <b>Send to my teacher</b>.</p>";
    hi.append(nameField("Your name"));
    root.append(hi);
  }

  var bar = el("div", "lbar");
  bar.innerHTML = '<span class="score" title="Your score in this lesson">Score <span class="sv"><b>0</b> / 0</span></span>';
  scoreEl = bar.querySelector(".sv");
  function toggle(label, cls, key, dflt, invert) {
    var saved = store(key);
    var on = saved === null ? dflt : saved === "1";
    var b = button(label, "tg", function () { on = !on; apply(); store(key, on ? "1" : "0"); });
    function apply() { document.body.classList.toggle(cls, invert ? !on : on); b.setAttribute("aria-pressed", on); }
    apply(); return b;
  }
  if (!T) bar.append(toggle("👩‍🏫 Teacher notes", "teacher", "dl-teacher", false));
  bar.append(toggle("🇨🇿 Czech help", "nocz", "dl-cz", true, true));
  bar.append(toggle("🔍 Big text", "big", "dl-big", false));
  if (document.documentElement.requestFullscreen) bar.append(button("⛶ Full screen", "tg", function () { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen().catch(function () {}); }));
  bar.append(button("🖨 Print", "tg", function () { window.print(); }));
  if (T) bar.append(button("📨 Send to my teacher", "tg send", function () { document.getElementById("finish").scrollIntoView({ behavior: "smooth" }); }));
  else bar.append(button("🔗 Share with students", "tg", openShare));
  root.append(bar);

  var layout = el("div", "llayout");
  var toc = el("nav", "toc"); toc.setAttribute("aria-label", "Lesson steps");
  var main = el("div", "lmain");
  var n = 0, nEx = 0;
  L.parts.forEach(function (p) {
    var ph = el("h2", "part", esc(p.label)); main.append(ph);
    toc.append(el("p", "tp", esc(p.label)));
    p.blocks.forEach(function (b) {
      var id = "b" + (++n);
      if (/^(choose|write|story|sort)$/.test(b.type)) nEx++;
      main.append(build(b, id));
      var a = el("a", "", esc(b.title)); a.href = "#" + id; toc.append(a);
    });
  });

  /* ---------- finish: result, send to teacher, saving note ---------- */
  var fin = el("section", "blk finish"); fin.id = "finish";
  fin.append(el("h2", "", T ? "Finished? Send it to your teacher" : "Your result"));
  if (!T) fin.append(nameField("Your name (optional)"));
  var pre = el("pre", "result");
  fin.append(pre);
  var copyBtn = button("📋 Copy my result", "light", function () {
    var txt = resultText();
    function done() { copyBtn.textContent = "✓ Copied"; setTimeout(function () { copyBtn.textContent = "📋 Copy my result"; }, 2500); }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(done, function () { selectPre(); });
    else selectPre();
  });
  function selectPre() { var r = document.createRange(); r.selectNodeContents(pre); var s = getSelection(); s.removeAllRanges(); s.addRange(r); copyBtn.textContent = "Press Ctrl+C / Cmd+C"; }
  var mailA, gmailA;
  if (T) {
    mailA = el("a", "lbtn", "📨 Send by e-mail");
    gmailA = el("a", "lbtn light", "Send with Gmail"); gmailA.target = "_blank"; gmailA.rel = "noopener";
    fin.append(toolbar([mailA, gmailA, copyBtn]));
    fin.append(el("p", "small", "This opens your e-mail with the result already written. Nothing is sent until you press Send there. No e-mail on this device? Press <b>Copy my result</b> and paste it into a message to your teacher."));
  } else {
    fin.append(toolbar([copyBtn, button("🖨 Print or save as PDF", "light", function () { window.print(); })]));
  }
  var keep = el("p", "keep", "💾 Your answers and notes are saved <b>in this browser on this device only</b>. On another phone or computer you start again. ");
  keep.append(button("Start the lesson again", "small light", function () {
    if (!confirm("Delete all your answers and notes in this lesson?")) return;
    store(KEY, null); S = { v: 1, name: "", secs: 0, b: {} }; clearTimeout(saveTimer);
    location.reload();
  }));
  fin.append(keep);
  main.append(fin);

  function mins() { var m = Math.round((S.secs || 0) / 60); return m < 1 ? "less than a minute" : m + " min"; }
  function resultText() {
    var r = 0, t = 0; Object.keys(tally).forEach(function (k) { r += tally[k].r; t += tally[k].t; });
    var lines = [];
    lines.push("Lesson: " + L.title + " (digital lesson)");
    lines.push("Student: " + (S.name && S.name.trim() ? S.name.trim() : "(no name)"));
    lines.push("Score: " + r + " / " + t + (t ? " (" + Math.round(r / t * 100) + " %)" : ""));
    lines.push("Exercises done: " + Object.keys(tally).length + " of " + nEx);
    lines.push("Time: " + mins());
    var ids = Object.keys(titles).sort(function (a, c) { return a.slice(1) - c.slice(1); });
    var body = [];
    ids.forEach(function (id) {
      var st = S.b[id], parts = [];
      if (tally[id]) parts.push(titles[id] + ": " + tally[id].r + " / " + tally[id].t);
      if (miss[id] && miss[id].length) miss[id].forEach(function (m) { parts.push("   ✗ " + m); });
      if (st && st.note && st.note.trim()) parts.push((tally[id] ? "" : titles[id] + "\n") + "   ✎ " + st.note.trim().replace(/\n/g, "\n     "));
      if (parts.length) body.push(parts.join("\n"));
    });
    if (body.length) { lines.push(""); lines.push(body.join("\n")); }
    else { lines.push(""); lines.push("(Nothing done yet.)"); }
    lines.push("");
    lines.push("Lesson link: " + location.origin + location.pathname + "?l=" + slug);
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
  layout.append(toc); layout.append(main); root.append(layout);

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
        '<p class="small">Your e-mail is inside the link in scrambled form, not encrypted. Send the link only to your students. Nothing is stored on our side: there are no accounts.</p></form>';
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
        link.value = location.origin + location.pathname + "?l=" + encodeURIComponent(slug) + "&t=" + encodeT(name, mail);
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

  /* highlight the step you are on */
  if ("IntersectionObserver" in window) {
    io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { [].forEach.call(toc.querySelectorAll("a"), function (a) { a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id); }); } }); }, { rootMargin: "-30% 0px -60% 0px" });
    [].forEach.call(main.querySelectorAll(".blk[id]"), function (s) { io.observe(s); });
  }
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && picked) pick(picked); });
})();
