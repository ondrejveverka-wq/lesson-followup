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
