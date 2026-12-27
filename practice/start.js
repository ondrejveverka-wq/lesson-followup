/* Starts the exercise player once every script above it has loaded (27 Dec 2026). A file of its own, not an inline call, so that all scripts can load
   at the same time (defer): our security tag (CSP) stops Chrome from looking ahead, and without defer it fetched ~60 files one after another. */
(function () { var a = document.getElementById('app'); if (window.EX_SLUG && a) a.innerHTML = ''; startPlayer(); })();
