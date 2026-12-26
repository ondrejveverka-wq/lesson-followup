/* Quiz Live: a class game. The teacher opens a room (5-digit code), students scan a QR, type a name and answer
   the same questions together. The teacher's screen shows the question and the leaderboard.

     POST /games                {ex, title, secs, mode?, qs:[{q,options}], key:[n]}  (teacher) -> {code}
                                mode "live" (default): everyone answers the same question together; "race": each student goes at their own pace
     GET  /games/<code>?pid=    -> state (anyone; the teacher with a sign-in also gets the full player list)
     POST /games/<code>/join    {name, pid?}            -> {pid}
     POST /games/<code>/answer  {pid, q, choice}        -> {ok}
     POST /games/<code>/leave   {pid}                   -> {ok}   the student left the page during a question: points off
     POST /games/<code>/host    {action: start|reveal|next|end}   (the teacher who made the room)
     POST /games/<code>/kick    {pid}                   (the teacher)
   Rooms, names and answers are deleted after 24 hours. Answers are checked here, so the key never reaches a student's phone
   before the answer is revealed. */

const LEAVE_PENALTY = 200; /* points off each question in which a student left the page */
const MAX_PLAYERS = 80;
const MAX_Q = 20;
const readyMs = (env) => { const v = parseInt(env.GAME_READY_MS, 10); return Number.isFinite(v) && v >= 0 ? v : 3000; }; /* "3, 2, 1" before each question */

const clean = (s, max) => String(s == null ? "" : s).replace(/[\u0000-\u001F\u007F<>]/g, "").replace(/\s+/g, " ").trim().slice(0, max);
const total = (p) => Math.max(0, p.score - p.penalty);
const rankOf = (a, b) => total(b) - total(a) || b.correct - a.correct || a.ms - b.ms || a.joined_at - b.joined_at;
const rid = (n) => [...crypto.getRandomValues(new Uint8Array(n))].map((x) => "abcdefghjkmnpqrstuvwxyz23456789"[x % 31]).join("");

/* Phones and the board poll the state every 2 to 3 seconds. To keep the database quiet, the room row, the player list and the answer count
   are remembered for a moment in this worker's memory (a student's OWN row and answer are always read fresh, so nobody sees a stale "not answered").
   Any change made through this worker forgets the copy at once; another copy of the worker can be at most SNAP_MS behind. */
const SNAP = new Map();
const SNAP_MS = 800;
const forgetSnap = (code) => SNAP.delete(code);

export async function handleGames(req, env, p, M, h) {
  if (p !== "/games" && !p.startsWith("/games/")) return null;
  const { json, fail, body, bump, signedIn, now, cap } = h;
  const parts = p.split("/").filter(Boolean); /* ["games", code?, action?] */
  const code = parts[1];
  const act = parts[2];

  /* ---- teacher opens a room ---- */
  if (!code && M === "POST") {
    const me = await signedIn(req, env);
    if (!me) return fail(req, env, 401, "Please sign in again.");
    if (await bump(env, "gm:" + me.id + ":" + new Date().toISOString().slice(0, 10), 2 * 86400) > cap(env, "GAMES_PER_DAY", 40)) return fail(req, env, 429, "That is a lot of games for one day.");
    const b = await body(req);
    const pic = (v) => (/^img\/(tw\/)?[A-Za-z0-9._-]{1,80}\.(jpg|jpeg|png|svg|webp)$/.test(String(v || "")) ? String(v) : "");
    const qs = Array.isArray(b.qs) ? b.qs.slice(0, MAX_Q).map((x) => ({ q: clean(x && x.q, 300), img: pic(x && x.img), options: Array.isArray(x && x.options) ? x.options.slice(0, 4).map((o) => clean(o, 120)) : [] })) : [];
    const key = Array.isArray(b.key) ? b.key.slice(0, MAX_Q).map((k) => parseInt(k, 10)) : [];
    if (qs.length < 2 || qs.length !== key.length || qs.some((x, i) => !x.q || x.options.length < 2 || x.options.some((o) => !o) || !(key[i] >= 0 && key[i] < x.options.length))) return fail(req, env, 400, "Those questions can't be used for a game.");
    const secs = Math.min(60, Math.max(8, parseInt(b.secs, 10) || 20));
    let c = "";
    for (let i = 0; i < 12 && !c; i++) {
      const t = String(10000 + (crypto.getRandomValues(new Uint32Array(1))[0] % 90000));
      if (!(await env.DB.prepare("SELECT 1 AS x FROM games WHERE code = ?1").bind(t).first())) c = t;
    }
    if (!c) return fail(req, env, 503, "Try again in a moment.");
    await env.DB.prepare("INSERT INTO games (code, teacher_id, ex_id, title, n, secs, qs, key, created_at, icon, mode) VALUES (?1,?2,?3,?4,?5,?6,?7,?8,?9,?10,?11)")
      .bind(c, me.id, clean(b.ex, 120), clean(b.title, 120), qs.length, secs, JSON.stringify(qs), JSON.stringify(key), now(), pic(b.icon), b.mode === "race" ? "race" : "live").run();
    return json(req, env, { code: c });
  }
  if (!/^\d{5}$/.test(code || "")) return fail(req, env, 404, "No game with that code.");
  const isState = !act && M === "GET";
  let snap = isState ? SNAP.get(code) : null;
  if (snap && Date.now() - snap.at > SNAP_MS) snap = null;
  if (!isState) forgetSnap(code); /* every write below changes the room */
  const g = snap ? snap.g : await env.DB.prepare("SELECT * FROM games WHERE code = ?1").bind(code).first();
  if (!g || g.created_at < now() - 86400) return fail(req, env, 404, "No game with that code. Check the number on the board.");
  const qs = JSON.parse(g.qs), key = JSON.parse(g.key);
  const race = g.mode === "race";

  /* ---- state (polled every 2 seconds by the phones and the board) ---- */
  if (!act && M === "GET") {
    const pid = clean(new URL(req.url).searchParams.get("pid"), 20);
    let host = false;
    if ((req.headers.get("Authorization") || "").startsWith("Bearer ")) { const me = await signedIn(req, env); host = !!me && me.id === g.teacher_id; }
    const cur = !race && g.qi >= 0 && g.qi < g.n ? g.qi : -1;
    let players, answers;
    if (snap) { players = snap.players; answers = snap.answers; }
    else {
      players = (await env.DB.prepare("SELECT pid, name, score, correct, ms, leaves, penalty, lq, joined_at, pq, pstart FROM gplayers WHERE code = ?1").bind(code).all()).results || [];
      players.sort(rankOf);
      answers = cur >= 0 ? (await env.DB.prepare("SELECT pid, choice, ok, pts FROM ganswers WHERE code = ?1 AND q = ?2").bind(code, cur).all()).results || [] : [];
      if (SNAP.size > 300) SNAP.clear();
      SNAP.set(code, { at: Date.now(), g, players, answers });
    }
    /* a student's own answer is always read fresh; the teacher's board reads all answers fresh too (one board, so it costs little) */
    if (host && cur >= 0 && snap) answers = (await env.DB.prepare("SELECT pid, choice, ok, pts FROM ganswers WHERE code = ?1 AND q = ?2").bind(code, cur).all()).results || [];
    let mine = null;
    if (pid && !host && snap) {
      mine = await env.DB.prepare("SELECT pid, name, score, correct, ms, leaves, penalty, lq, joined_at, pq, pstart FROM gplayers WHERE code = ?1 AND pid = ?2").bind(code, pid).first();
      if (cur >= 0 && mine) { const a = await env.DB.prepare("SELECT pid, choice, ok, pts FROM ganswers WHERE code = ?1 AND q = ?2 AND pid = ?3").bind(code, cur, pid).first(); answers = answers.filter((x) => x.pid !== pid); if (a) answers = answers.concat([a]); }
    }
    const answered = new Set(answers.map((a) => a.pid));
    const reveal = g.state === "reveal" || g.state === "end";
    const row = (x, i) => ({ rank: i + 1, name: x.name, total: total(x), correct: x.correct, leaves: x.leaves, penalty: x.penalty, ...(race ? { at: Math.min(x.pq, g.n) } : {}), ...(host ? { pid: x.pid, answered: answered.has(x.pid), left: race ? x.lq === x.pq && x.pq < g.n : x.lq === cur && cur >= 0 } : {}) });
    const out = {
      code, title: g.title, icon: g.icon || "", mode: g.mode, n: g.n, secs: g.secs, state: g.state, qi: g.qi, players: players.length, serverNow: Date.now(),
      answered: answered.size, ...(race ? { finished: players.filter((x) => x.pq >= g.n).length } : {}),
      top: (host || g.state === "end" ? players : players.slice(0, 5)).map(row),
      penaltyPoints: LEAVE_PENALTY,
    };
    if (cur >= 0 && (g.state === "q" || reveal)) {
      out.q = { q: qs[cur].q, img: qs[cur].img || "", options: qs[cur].options };
      out.left = g.state === "q" ? Math.max(0, g.qstart + g.secs * 1000 - Date.now()) : 0;
      out.startsIn = g.state === "q" ? Math.max(0, g.qstart - Date.now()) : 0;
    }
    if (reveal && cur >= 0) {
      out.correct = key[cur];
      out.counts = qs[cur].options.map((_, i) => answers.filter((a) => a.choice === i).length);
    }
    if (pid) {
      const i = players.findIndex((x) => x.pid === pid);
      if (i >= 0) {
        const m = mine || players[i], a = answers.find((x) => x.pid === pid);
        out.me = { name: m.name, rank: i + 1, total: total(m), leaves: m.leaves, penalty: m.penalty, leftNow: cur >= 0 && m.lq === cur, answered: !!a, choice: a ? a.choice : null, ok: a ? !!a.ok : null, pts: a ? a.pts : 0 };
        if (race) {
          /* own pace: this student's own question, own clock */
          const done = m.pq >= g.n;
          Object.assign(out.me, { qi: Math.min(m.pq, g.n), done, leftNow: !done && m.lq === m.pq, answered: false, correct: m.correct });
          if (g.state === "q" && !done && m.pstart > 0) {
            out.me.q = { q: qs[m.pq].q, img: qs[m.pq].img || "", options: qs[m.pq].options };
            out.me.left = Math.max(0, m.pstart + g.secs * 1000 - Date.now());
            out.me.startsIn = Math.max(0, m.pstart - Date.now());
          }
        }
      } else out.me = null; /* kicked or never joined */
    }
    return json(req, env, out);
  }

  /* ---- students ---- */
  if (act === "join" && M === "POST") {
    const b = await body(req);
    let name = clean(b.name, 24);
    if (!name) return fail(req, env, 400, "Please type your name or a nickname.");
    const ip = req.headers.get("CF-Connecting-IP") || "?";
    if (await bump(env, "gj:" + ip + ":" + Math.floor(Date.now() / 600000), 1200) > cap(env, "JOINS_PER_IP_10MIN", 120)) return fail(req, env, 429, "Too many tries. Wait a minute.");
    const mine = clean(b.pid, 20);
    if (mine) { const ex = await env.DB.prepare("SELECT name FROM gplayers WHERE code = ?1 AND pid = ?2").bind(code, mine).first(); if (ex) return json(req, env, { pid: mine, name: ex.name }); }
    const names = ((await env.DB.prepare("SELECT name FROM gplayers WHERE code = ?1").bind(code).all()).results || []).map((x) => x.name.toLowerCase());
    if (names.length >= MAX_PLAYERS) return fail(req, env, 409, "This game is full.");
    if (g.state === "end") return fail(req, env, 409, "This game is over.");
    let k = 1, base = name;
    while (names.includes(name.toLowerCase())) name = base.slice(0, 21) + " " + ++k; /* two Janas: Jana, Jana 2 */
    const pid = rid(12);
    const ps = race && g.state === "q" ? Date.now() + readyMs(env) : 0; /* a late joiner in a race starts from question 1 now */
    await env.DB.prepare("INSERT INTO gplayers (code, pid, name, joined_at, pstart) VALUES (?1,?2,?3,?4,?5)").bind(code, pid, name, now(), ps).run();
    return json(req, env, { pid, name });
  }
  if (act === "answer" && M === "POST") {
    const b = await body(req);
    const pid = clean(b.pid, 20), q = parseInt(b.q, 10), choice = parseInt(b.choice, 10);
    if (race) {
      if (g.state !== "q") return fail(req, env, 409, "The race is over.");
      const m = await env.DB.prepare("SELECT pq, pstart FROM gplayers WHERE code = ?1 AND pid = ?2").bind(code, pid).first();
      if (!m) return fail(req, env, 404, "You are not in this game.");
      if (m.pq >= g.n || q !== m.pq) return fail(req, env, 409, "That question is already done.");
      const ms = Date.now() - m.pstart;
      if (m.pstart <= 0 || ms < 0) return fail(req, env, 409, "Get ready…");
      const skip = choice === -1; /* the phone sends -1 when the time ran out */
      if (skip && ms < g.secs * 1000 - 1500) return fail(req, env, 409, "There is still time.");
      if (!skip && ms > g.secs * 1000 + 1500) return fail(req, env, 409, "Time is up.");
      if (!skip && !(choice >= 0 && choice < qs[q].options.length)) return fail(req, env, 400, "Bad answer.");
      const used = Math.min(ms, g.secs * 1000);
      const okk = !skip && choice === key[q] ? 1 : 0;
      const pts = okk ? Math.round(500 + 500 * Math.max(0, 1 - ms / (g.secs * 1000))) : 0;
      const ins = await env.DB.prepare("INSERT OR IGNORE INTO ganswers (code, pid, q, choice, ok, pts, ms) VALUES (?1,?2,?3,?4,?5,?6,?7)").bind(code, pid, q, choice, okk, pts, used).run();
      if (ins.meta && ins.meta.changes) await env.DB.prepare("UPDATE gplayers SET score = score + ?3, correct = correct + ?4, ms = ms + ?5, pq = pq + 1, pstart = ?6 WHERE code = ?1 AND pid = ?2").bind(code, pid, pts, okk, used, Date.now() + 1500).run();
      return json(req, env, { ok: true, right: !!okk, correct: key[q], pts, done: q + 1 >= g.n });
    }
    if (g.state !== "q" || q !== g.qi) return fail(req, env, 409, "Too late for that question.");
    const ms = Date.now() - g.qstart;
    if (ms < 0) return fail(req, env, 409, "Get ready…");
    if (ms > g.secs * 1000 + 1500) return fail(req, env, 409, "Time is up.");
    if (!(choice >= 0 && choice < qs[q].options.length)) return fail(req, env, 400, "Bad answer.");
    if (!(await env.DB.prepare("SELECT 1 AS x FROM gplayers WHERE code = ?1 AND pid = ?2").bind(code, pid).first())) return fail(req, env, 404, "You are not in this game.");
    const okk = choice === key[q] ? 1 : 0;
    const pts = okk ? Math.round(500 + 500 * Math.max(0, 1 - ms / (g.secs * 1000))) : 0;
    const ins = await env.DB.prepare("INSERT OR IGNORE INTO ganswers (code, pid, q, choice, ok, pts, ms) VALUES (?1,?2,?3,?4,?5,?6,?7)").bind(code, pid, q, choice, okk, pts, Math.max(0, ms)).run();
    if (ins.meta && ins.meta.changes) await env.DB.prepare("UPDATE gplayers SET score = score + ?3, correct = correct + ?4, ms = ms + ?5 WHERE code = ?1 AND pid = ?2").bind(code, pid, pts, okk, Math.max(0, ms)).run();
    return json(req, env, { ok: true });
  }
  if (act === "leave" && M === "POST") {
    const b = await body(req);
    const pid = clean(b.pid, 20);
    if (g.state !== "q") return json(req, env, { ok: true, counted: false });
    if (race) {
      const r2 = await env.DB.prepare("UPDATE gplayers SET lq = pq, leaves = leaves + 1, penalty = penalty + ?3 WHERE code = ?1 AND pid = ?2 AND pq < ?4 AND pstart > 0 AND lq != pq").bind(code, pid, LEAVE_PENALTY, g.n).run();
      return json(req, env, { ok: true, counted: !!(r2.meta && r2.meta.changes) });
    }
    /* once per question, however often the phone flickers */
    const r = await env.DB.prepare("UPDATE gplayers SET lq = ?3, leaves = leaves + 1, penalty = penalty + ?4 WHERE code = ?1 AND pid = ?2 AND lq != ?3").bind(code, pid, g.qi, LEAVE_PENALTY).run();
    return json(req, env, { ok: true, counted: !!(r.meta && r.meta.changes) });
  }

  /* ---- the teacher who made the room ---- */
  const me = await signedIn(req, env);
  if (!me || me.id !== g.teacher_id) return fail(req, env, 401, "Only the teacher who opened this game can do that.");
  if (act === "kick" && M === "POST") {
    const b = await body(req); const pid = clean(b.pid, 20);
    await env.DB.batch([env.DB.prepare("DELETE FROM gplayers WHERE code = ?1 AND pid = ?2").bind(code, pid), env.DB.prepare("DELETE FROM ganswers WHERE code = ?1 AND pid = ?2").bind(code, pid)]);
    return json(req, env, { ok: true });
  }
  if (act === "host" && M === "POST") {
    const b = await body(req);
    const a = b.action;
    if (a === "start" && g.state === "lobby") {
      const t0 = Date.now() + readyMs(env);
      await env.DB.prepare("UPDATE games SET state = 'q', qi = 0, qstart = ?2 WHERE code = ?1").bind(code, t0).run();
      if (race) await env.DB.prepare("UPDATE gplayers SET pstart = ?2 WHERE code = ?1").bind(code, t0).run();
    } else if (race && a !== "end") {
      return fail(req, env, 409, "A race has no steps: just finish it when you like.");
    } else if (a === "reveal" && g.state === "q") {
      await env.DB.prepare("UPDATE games SET state = 'reveal' WHERE code = ?1").bind(code).run();
    } else if (a === "next" && (g.state === "reveal" || g.state === "q")) {
      if (g.qi + 1 >= g.n) await env.DB.prepare("UPDATE games SET state = 'end' WHERE code = ?1").bind(code).run();
      else await env.DB.prepare("UPDATE games SET state = 'q', qi = qi + 1, qstart = ?2 WHERE code = ?1").bind(code, Date.now() + readyMs(env)).run();
    } else if (a === "end") {
      await env.DB.prepare("UPDATE games SET state = 'end' WHERE code = ?1").bind(code).run();
    } else return fail(req, env, 409, "That doesn't fit the game right now.");
    return json(req, env, { ok: true });
  }
  return fail(req, env, 404, "Not found.");
}

export function forgetOldGames(env, now) {
  const old = now - 86400;
  return [
    env.DB.prepare("DELETE FROM ganswers WHERE code IN (SELECT code FROM games WHERE created_at < ?1)").bind(old),
    env.DB.prepare("DELETE FROM gplayers WHERE code IN (SELECT code FROM games WHERE created_at < ?1)").bind(old),
    env.DB.prepare("DELETE FROM games WHERE created_at < ?1").bind(old),
  ];
}
