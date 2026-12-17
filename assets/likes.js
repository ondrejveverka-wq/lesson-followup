/* Like / dislike (17 Dec 2026). window.lfLike(key, title) returns a small row with two buttons.
   The vote is remembered in this browser; Ondrej gets a short note (same form as the other notes). */
(function () {
  if (window.lfLike) return;
  function who() { try { return localStorage.getItem("lf-name") || "A student"; } catch (e) { return "A student"; } }
  window.lfLike = function (key, title) {
    var k = "lf-like-" + key, cur = "";
    try { cur = localStorage.getItem(k) || ""; } catch (e) {}
    var row = document.createElement("span"); row.className = "lfl";
    function mk(v, label) {
      var b = document.createElement("button"); b.type = "button"; b.className = "lfl-b lfl-" + v;
      b.innerHTML = '<span class="lfl-i"></span><span class="lfl-t">' + label + "</span>";
      b.setAttribute("aria-label", v === "like" ? "I like this: " + title : "I don't like this: " + title);
      b.onclick = function (e) {
        e.preventDefault(); e.stopPropagation();
        if (cur === v) return; cur = v; paint();
        try { localStorage.setItem(k, v); } catch (x) {}
        try {
          fetch("https://api.web3forms.com/submit", { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({ access_key: "076182cf-8546-4cfe-be8f-e8f8f6f88a89", subject: (v === "like" ? "Liked: " : "Disliked: ") + title, from_name: "Lesson Follow-up", name: who(),
              message: "Student: " + who() + "\nItem: " + title + "\nVote: " + v + "\nPage: " + location.href + "\nDate: " + new Date().toLocaleString() }) }).catch(function () {});
        } catch (x) {}
      };
      return b;
    }
    var up = mk("like", "Like"), dn = mk("dislike", "Dislike");
    function paint() { up.setAttribute("aria-pressed", cur === "like"); dn.setAttribute("aria-pressed", cur === "dislike"); }
    paint(); row.append(up, dn);
    row.addEventListener("click", function (e) { e.stopPropagation(); });
    return row;
  };
})();
