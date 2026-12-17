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
    paint(); if (LIVE && !counts) waiting.push(paint);
    row.append(up, dn);
    row.addEventListener("click", function (e) { e.stopPropagation(); });
    return row;
  };
})();
