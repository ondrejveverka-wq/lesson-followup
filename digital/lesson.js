/* Digital lesson player: reads window.LESSONS[slug] (lessons-data.js) and builds the page. */
(function () {
  "use strict";
  var EMAIL = "onrejveverka@gmail.com";
  var slug = new URLSearchParams(location.search).get("l");
  var L = window.LESSONS && window.LESSONS[slug];
  var root = document.getElementById("lesson");
  if (!L) { location.replace("index.html"); return; }

  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function norm(s) { return String(s).replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/\s+/g, " ").trim().toLowerCase(); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }

  document.title = L.title + " · Digital lesson · English Coffee Break";

  /* ---------- score ---------- */
  var tally = {};
  var scoreEl;
  function report(id, right, total) {
    tally[id] = { r: right, t: total };
    var r = 0, t = 0; Object.keys(tally).forEach(function (k) { r += tally[k].r; t += tally[k].t; });
    scoreEl.innerHTML = "<b>" + r + "</b> / " + t;
    scoreEl.parentNode.classList.remove("bump"); void scoreEl.offsetWidth; scoreEl.parentNode.classList.add("bump");
    var nav = document.querySelector('.toc a[href="#' + id + '"]'); if (nav) nav.classList.add("done");
  }
  function follow(text) { return text ? el("p", "follow", "<span aria-hidden=\"true\">?</span> " + esc(text)) : null; }
  function head(b, n) {
    var h = el("div", "bh");
    h.innerHTML = "<h2>" + esc(b.title) + "</h2>" + (b.level ? '<span class="lvl lvl-' + norm(b.level).split(" ")[0] + '">' + esc(b.level) + "</span>" : "");
    return h;
  }
  function extras(sec, b) {
    if (b.teacher) sec.append(el("p", "tonly tnote", "<b>Teacher:</b> " + b.teacher));
  }
  function whyBox(sec, b) { if (b.why) sec.append(el("p", "tonly why", "<b>Why:</b> " + b.why)); }
  function instr(sec, b) {
    if (b.instr) sec.append(el("p", "instr", b.instr));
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
    sec.append(toolbar([button("Hide Czech", "light", function () { var on = sec.classList.toggle("nocz"); this.textContent = on ? "Show Czech" : "Hide Czech"; })]));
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

  R.choose = function (b, sec, id) {
    instr(sec, b);
    var right = 0, done = 0;
    var ol = el("ol", "items");
    b.items.forEach(function (it) {
      var li = el("li", "item");
      if (it.q && it.q !== "Which one is right?") li.append(el("p", "q", esc(it.q).replace("___", '<span class="blank">___</span>')));
      var opts = el("div", "opts" + (it.o.some(function (o) { return o.length > 30; }) ? " long" : ""));
      shuffle(it.o.map(function (o, i) { return { o: o, i: i }; })).forEach(function (x) {
        var btn = button(esc(x.o), "opt", function () {
          if (li.classList.contains("answered")) return;
          li.classList.add("answered"); done++;
          var ok = x.i === it.a; if (ok) right++;
          btn.classList.add(ok ? "ok" : "bad");
          [].forEach.call(opts.children, function (c) { c.disabled = true; if (+c.dataset.i === it.a) c.classList.add("ok"); });
          var q = li.querySelector(".blank"); if (q) { q.textContent = it.o[it.a]; q.classList.add("filled"); }
          var f = follow(it.f); if (f) li.append(f);
          report(id, right, b.items.length);
        });
        btn.dataset.i = x.i; opts.append(btn);
      });
      li.append(opts); ol.append(li);
    });
    sec.append(ol);
    sec.append(toolbar([button("Try again", "light", function () { rebuild(sec, b, id); })]));
    whyBox(sec, b);
  };

  R.write = function (b, sec, id) {
    instr(sec, b);
    var marks = {};
    function update() { var r = 0; Object.keys(marks).forEach(function (k) { r += marks[k]; }); report(id, r, b.items.length); }
    var ol = el("ol", "items");
    b.items.forEach(function (it, n) {
      var li = el("li", "item");
      li.append(el("p", "q", esc(it.q)));
      var ta = el("textarea", "ans"); ta.rows = 2; ta.setAttribute("aria-label", "Your answer"); ta.placeholder = "Write your sentence…"; ta.spellcheck = false;
      li.append(ta);
      var res = el("div", "res");
      var check = button("Check", "", function () {
        var v = ta.value.trim();
        res.innerHTML = "";
        var exact = v && it.a.some(function (a) { return norm(a) === norm(v); });
        var models = el("p", "models", "<b>" + (it.a.length > 1 ? "Model answers" : "Model answer") + ":</b> " + it.a.map(esc).join(" <span class=\"or\">or</span> "));
        if (exact) { marks[n] = 1; ta.classList.add("ok"); res.append(el("p", "verdict ok", "✓ Correct")); update(); }
        else {
          res.append(models);
          if (v) {
            var q = el("p", "self", "Compare. Did you get it right? ");
            q.append(button("Yes ✓", "small", function () { marks[n] = 1; ta.classList.add("ok"); ta.classList.remove("bad"); q.innerHTML = "✓ Counted as right"; update(); }));
            q.append(button("Not yet", "small light", function () { marks[n] = 0; ta.classList.add("bad"); ta.classList.remove("ok"); q.innerHTML = "Counted as a mistake. Say it again with the model."; update(); }));
            res.append(q);
          }
        }
        var f = follow(it.f); if (f && !li.querySelector(".follow")) li.append(f);
      });
      var show = button("Show answer", "light tonly-inline", function () { res.innerHTML = ""; res.append(el("p", "models", "<b>Answer:</b> " + it.a.map(esc).join(" <span class=\"or\">or</span> "))); });
      li.append(toolbar([check, show])); li.append(res);
      ta.addEventListener("keydown", function (e) { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); check.click(); } });
      ol.append(li);
    });
    sec.append(ol);
    whyBox(sec, b);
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

  R.story = function (b, sec, id) {
    instr(sec, b);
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
      var r = 0; out.innerHTML = "";
      gaps.forEach(function (g) {
        var k = g.dataset.k, v = norm(g.dataset.v || ""), ok = v && b.answers[k].some(function (a) { return norm(a) === v; });
        g.classList.toggle("ok", !!ok); g.classList.toggle("bad", !ok); if (ok) r++;
      });
      out.append(el("p", "verdict " + (r === gaps.length ? "ok" : ""), r + " of " + gaps.length + " right" + (r === gaps.length ? " ✓" : ". Fix the red ones and check again.")));
      if (b.follow) Object.keys(b.follow).forEach(function (k) { out.append(follow("After gap " + k + ": " + b.follow[k])); });
      report(id, r, gaps.length);
    });
    var show = button("Show answers", "light", function () { gaps.forEach(function (g) { setGap(g, b.answers[g.dataset.k][0]); g.classList.add("ok"); }); out.innerHTML = ""; out.append(el("p", "models", "Other correct answers: " + gaps.map(function (g) { var a = b.answers[g.dataset.k]; return a.length > 1 ? g.dataset.k + " " + a.join(" / ") : null; }).filter(Boolean).join(" · ") || "none")); });
    var clear = button("Clear", "light", function () { gaps.forEach(function (g) { setGap(g, ""); }); out.innerHTML = ""; });
    sec.append(toolbar([check, show, clear])); sec.append(out);
    whyBox(sec, b);
  };

  R.sort = function (b, sec, id) {
    instr(sec, b);
    var pool = el("div", "wbox pool");
    var cols = el("div", "cols");
    var zones = b.cols.map(function (c, i) { var z = el("div", "col"); z.dataset.c = i; z.innerHTML = "<h4>" + esc(c) + "</h4><div class=\"zone\"></div>"; cols.append(z); return z; });
    function place(chip, z) { (z ? z.querySelector(".zone") : pool).append(chip); chip.classList.remove("ok", "bad"); if (picked === chip) pick(chip); }
    shuffle(b.items.map(function (x, i) { return { t: x[0], c: x[1], i: i }; })).forEach(function (x) {
      var c = button(esc(x.t), "chip long", function () {
        if (c.parentNode.classList.contains("zone")) { place(c, null); return; }
        pick(c);
      });
      c.dataset.c = x.c; c.dataset.i = x.i; dragChip(c, "i" + x.i); pool.append(c);
    });
    zones.forEach(function (z) {
      z.onclick = function (e) { if (picked && !e.target.closest(".chip")) place(picked, z); };
      dropZone(z, function (d, chip) { if (chip && sec.contains(chip)) place(chip, z); });
    });
    dropZone(pool, function (d, chip) { if (chip && sec.contains(chip)) place(chip, null); });
    sec.append(pool); sec.append(cols);
    var out = el("div", "res");
    sec.append(toolbar([button("Check", "", function () {
      var r = 0, placed = 0;
      zones.forEach(function (z) { [].forEach.call(z.querySelectorAll(".chip"), function (c) { placed++; var ok = c.dataset.c === z.dataset.c; c.classList.toggle("ok", ok); c.classList.toggle("bad", !ok); if (ok) r++; }); });
      out.innerHTML = ""; out.append(el("p", "verdict " + (r === b.items.length ? "ok" : ""), r + " of " + b.items.length + " right" + (placed < b.items.length ? " (" + (b.items.length - placed) + " not placed yet)" : "")));
      report(id, r, b.items.length);
    }), button("Start again", "light", function () { rebuild(sec, b, id); })]));
    sec.append(out);
    whyBox(sec, b);
  };

  function rebuild(sec, b, id) {
    var fresh = build(b, id); sec.replaceWith(fresh); delete tally[id];
  }
  function build(b, id) {
    var sec = el("section", "blk t-" + b.type); sec.id = id;
    sec.append(head(b));
    extras(sec, b);
    (R[b.type] || R.text)(b, sec, id);
    return sec;
  }

  /* ---------- page ---------- */
  var top = el("header", "lhead");
  top.innerHTML = '<a class="back" href="index.html">‹ Digital lessons</a>' +
    '<div class="lt"><img src="' + esc(L.cover) + '" alt="" width="120" height="160"><div><p class="eyebrow">Digital lesson</p><h1>' + esc(L.title) + '</h1><p class="sub">' + esc(L.sub) + '</p><p class="meta"><span>' + esc(L.level) + "</span><span>" + esc(L.topic) + "</span><span>" + esc(L.minutes) + " min</span></p></div></div>" +
    '<p class="summary">' + esc(L.summary) + "</p>";
  root.append(top);

  var bar = el("div", "lbar");
  bar.innerHTML = '<span class="score" title="Your score in this lesson">Score <span class="sv"><b>0</b> / 0</span></span>';
  scoreEl = bar.querySelector(".sv");
  function toggle(label, cls, key) {
    var b = button(label, "tg", function () { var on = document.body.classList.toggle(cls); b.setAttribute("aria-pressed", on); store(key, on ? "1" : "0"); });
    var on = store(key) === "1"; if (on) document.body.classList.add(cls); b.setAttribute("aria-pressed", on); return b;
  }
  bar.append(toggle("👩‍🏫 Teacher notes", "teacher", "dl-teacher"));
  bar.append(toggle("🔍 Big text", "big", "dl-big"));
  if (document.documentElement.requestFullscreen) bar.append(button("⛶ Full screen", "tg", function () { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen().catch(function () {}); }));
  bar.append(button("🖨 Print", "tg", function () { window.print(); }));
  root.append(bar);

  var layout = el("div", "llayout");
  var toc = el("nav", "toc"); toc.setAttribute("aria-label", "Lesson steps");
  var main = el("div", "lmain");
  var n = 0;
  L.parts.forEach(function (p) {
    var ph = el("h2", "part", esc(p.label)); main.append(ph);
    toc.append(el("p", "tp", esc(p.label)));
    p.blocks.forEach(function (b) {
      var id = "b" + (++n);
      main.append(build(b, id));
      var a = el("a", "", esc(b.title)); a.href = "#" + id; toc.append(a);
    });
  });
  if (L.bundle) {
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
  layout.append(toc); layout.append(main); root.append(layout);

  /* highlight the step you are on */
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { [].forEach.call(toc.querySelectorAll("a"), function (a) { a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id); }); } }); }, { rootMargin: "-30% 0px -60% 0px" });
    [].forEach.call(main.querySelectorAll(".blk[id]"), function (s) { io.observe(s); });
  }
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && picked) pick(picked); });
})();
