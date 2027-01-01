/* Student accounts (26 Dec 2026). Optional: a student signs in with Google so streak, My words and mistakes follow them to every device.
   Separate from teachers (own tables, own sessions): a student token never works on teacher routes.

     POST   /learner/auth    {credential}        -> {token, learner}
     GET    /learner/me                          -> {learner}
     GET    /learner/data                        -> {data}
     PUT    /learner/data    {data}              -> {ok}   (the browser merges before it sends; the server keeps what it gets)
     DELETE /learner/me                          -> {ok}   deletes the account and its data
     POST   /learner/logout                      -> {ok}
   A signed-in teacher's token also works on /learner/data only: their own practice is kept under the same Google id, without the student parts.
   Only the progress blob is stored (days practised, saved words, mistake slugs, level). Since the big roads (1 Jan 2027) also numbers: the newest result of each exercise and the points of whole tests. Never answers. */
import { verifyGoogleIdToken } from "./google.js";

const DAY = 86400, SESSION_DAYS = 90, MAX_BYTES = 250000, RES_MAX = 600, EXAMS_MAX = 80;

const hex = (b) => [...b].map((x) => x.toString(16).padStart(2, "0")).join("");
const sha256 = async (s) => hex(new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s))));

/* u = when it last changed (unix seconds) */
const stampBy = (max) => (v) => { const n = Math.floor(Number(v) || 0); return n > 0 ? Math.min(n, max) : 0; };
const GONE_MAX = 400;
/* the newest 600 finished exercises and, next to them, the newest 600 marks of the roads (practice/road.js, practice/way.js): a big road alone has over 100. The same in assets/progress.js. */
const trimDone = (d) => { const road = (x) => x.startsWith("road-"); return [...d.filter(road).slice(-600), ...d.filter((x) => !road(x)).slice(-600)]; };
/* results: exercise -> [right, all, day (days since 1970)], the newest one of each exercise */
const cleanRes = (d, today) => { const o = {}; if (!d || typeof d !== "object" || Array.isArray(d)) return o; for (const k of Object.keys(d).slice(0, 2000)) { const v = d[k]; if (!/^[a-z0-9-]{1,80}$/.test(k) || !Array.isArray(v)) continue; const [r, t, day] = v.map((x) => Math.floor(Number(x))); if (r >= 0 && t > 0 && t <= 500 && r <= t && day > 0 && day <= today + 1) o[k] = [r, t, day]; } return newestRes(o); };
function newestRes(o) { const k = Object.keys(o); if (k.length <= RES_MAX) return o; const n = {}; k.sort((a, b) => o[b][2] - o[a][2]).slice(0, RES_MAX).forEach((x) => (n[x] = o[x])); return n; }
/* whole tests and the exam date: "road|test" -> [when changed, points, points ...]; only numbers. [when] alone = taken away on purpose. */
const cleanExams = (d, stamp) => { const o = {}; if (!d || typeof d !== "object" || Array.isArray(d)) return o; for (const k of Object.keys(d).slice(0, 400)) { const v = d[k]; if (!/^[a-z0-9-]{1,30}\|[a-z0-9-]{1,40}$/.test(k) || !Array.isArray(v) || !stamp(v[0])) continue; o[k] = [stamp(v[0]), ...v.slice(1, 25).map((x) => Math.max(0, Math.min(99999, Math.floor(Number(x)) || 0)))]; } return newestExams(o); };
function newestExams(o) { const k = Object.keys(o); if (k.length <= EXAMS_MAX) return o; const n = {}; k.sort((a, b) => o[b][0] - o[a][0]).slice(0, EXAMS_MAX).forEach((x) => (n[x] = o[x])); return n; }
const later = (a, b, at) => { const o = { ...(a || {}) }; for (const k of Object.keys(b || {})) if (!o[k] || b[k][at] >= o[k][at]) o[k] = b[k]; return o; };

/* keeps only the fields we expect, with sane sizes */
export function cleanData(d, now = 4102444800) { /* now: nothing may come from the future, or a phone with a wrong clock would win for ever */
  const stamp = stampBy(now);
  d = d && typeof d === "object" ? d : {};
  const str = (s, n) => String(s == null ? "" : s).replace(/[\u0000-\u001F\u007F<>]/g, "").slice(0, n);
  const days = (Array.isArray(d.days) ? d.days : []).filter((x) => /^\d{4}-\d{2}-\d{2}$/.test(x)).slice(-400);
  const words = (Array.isArray(d.words) ? d.words : []).slice(0, 300).map((w) => ({ w: str(w && w.w, 80), d: str(w && w.d, 300), cz: str(w && w.cz, 120), f: str(w && w.f, 80), n: Math.max(0, Math.min(9, Number(w && w.n) | 0)), t: Number(w && w.t) || 0, ...(stamp(w && w.u) ? { u: stamp(w.u) } : {}) })).filter((w) => w.w);
  const mistakes = (Array.isArray(d.mistakes) ? d.mistakes : []).filter((x) => /^[a-z0-9-]{1,80}$/.test(x)).slice(0, 30);
  /* which name on a teacher's class list this student is (per class), so a new device does not ask again; and the typed name */
  const who = {}; const src = d.who && typeof d.who === "object" ? d.who : {};
  for (const k of Object.keys(src).slice(0, 40)) { const v = src[k]; if (/^[a-z0-9]{6,16}$/.test(k) && v && /^[a-z0-9]{6,16}$/.test(String(v.sid || ""))) who[k] = { sid: String(v.sid), name: str(v.name, 60) }; }
  const done = trimDone((Array.isArray(d.done) ? d.done : []).filter((x) => /^[a-z0-9-]{1,80}\|\d{4}-\d{2}-\d{2}$/.test(x)));
  /* Word Drill progress: word -> [beans 1-4, due day (days since 1970)]; at most 1200 words */
  const drill = {}; const ds = d.drill && typeof d.drill === "object" && !Array.isArray(d.drill) ? d.drill : {};
  for (const k of Object.keys(ds).slice(0, 1200)) { const v = ds[k]; if (/^[a-z0-9' -]{1,40}$/.test(k) && Array.isArray(v)) drill[k] = [Math.max(0, Math.min(4, Number(v[0]) | 0)), Math.max(0, Math.min(99999, Number(v[1]) | 0)), ...(stamp(v[2]) ? [stamp(v[2])] : [])]; }
  /* what the student removed on purpose: "w:word" or "m:exercise" -> [when, 0 = removed / 1 = added again]. Without it a removed word comes back from the other device. */
  const gone = {}; const gs = d.gone && typeof d.gone === "object" && !Array.isArray(d.gone) ? d.gone : {};
  for (const k of Object.keys(gs)) { const v = gs[k]; if (/^[wm]:.{1,80}$/.test(k) && !/[<>]/.test(k) && Array.isArray(v) && stamp(v[0])) gone[k] = [stamp(v[0]), v[1] ? 1 : 0]; }
  return { days, words, mistakes, who, drill, gone: newestGone(gone), name: str(d.name, 60), done, my: /^[a-z0-9]{20}$/.test(String(d.my || "")) ? String(d.my) : "",
    /* the level from the level test: [level, when] */
    level: Array.isArray(d.level) && /^(A1|A2|B1|B2|C1)$/.test(d.level[0]) && stamp(d.level[1]) ? [d.level[0], stamp(d.level[1])] : null,
    res: cleanRes(d.res, Math.floor(now / DAY)), exams: cleanExams(d.exams, stamp) };
}

function newestGone(g) { const k = Object.keys(g); if (k.length <= GONE_MAX) return g; const o = {}; k.sort((a, b) => g[b][0] - g[a][0]).slice(0, GONE_MAX).forEach((x) => (o[x] = g[x])); return o; }

/* A second device that saves before it has downloaded must not wipe what the first one saved, so the server puts both together (the browser does the same in assets/progress.js, keep them alike).
   For one word the LATER change wins (also when it went down: "Again"); without a time (older data) the higher step wins. What was removed on purpose stays removed. */
export function mergeData(a, b) {
  const gone = { ...(a.gone || {}) }; for (const k of Object.keys(b.gone || {})) if (!gone[k] || b.gone[k][0] >= gone[k][0]) gone[k] = b.gone[k];
  const kept = (k) => !gone[k] || gone[k][1] === 1;
  const w = new Map(); for (const x of [...a.words, ...b.words]) { const k = String(x.w || "").trim().toLowerCase(); if (!k || !kept("w:" + k)) continue; const o = w.get(k); if (!o || ((x.u || 0) !== (o.u || 0) ? (x.u || 0) > (o.u || 0) : (x.n || 0) > (o.n || 0))) w.set(k, x); }
  const drill = { ...a.drill }; for (const k of Object.keys(b.drill || {})) { const x = drill[k], y = b.drill[k]; drill[k] = !x || ((x[2] || 0) !== (y[2] || 0) ? (y[2] || 0) > (x[2] || 0) : y[0] > x[0] || (y[0] === x[0] && y[1] >= x[1])) ? y : x; }
  return {
    days: [...new Set([...a.days, ...b.days])].sort().slice(-400), words: [...w.values()].slice(0, 300), mistakes: [...new Set([...b.mistakes, ...a.mistakes])].filter((x) => kept("m:" + x)).slice(0, 30),
    who: { ...a.who, ...b.who }, drill, gone: newestGone(gone), name: b.name || a.name, done: trimDone([...new Set([...a.done, ...b.done])]), my: b.my || a.my,
    level: !a.level ? b.level || null : !b.level ? a.level : b.level[1] >= a.level[1] ? b.level : a.level,
    res: newestRes(later(a.res, b.res, 2)), exams: newestExams(later(a.exams, b.exams, 0)),
  };
}

export async function handleLearners(req, env, p, M, h) {
  if (!p.startsWith("/learner/")) return null;
  const { json, fail, body, bump, now, signedIn } = h;
  const t = now();

  if (p === "/learner/auth" && M === "POST") {
    const b = await body(req);
    if (await bump(env, "llogin:" + (req.headers.get("CF-Connecting-IP") || "?") + ":" + Math.floor(now() / 60), 120) > 10) return fail(req, env, 429, "Too many tries. Wait a minute.");
    let g; try { g = await verifyGoogleIdToken(b.credential, env); } catch (e) { return fail(req, env, 401, "Google sign-in did not work: " + e.message); }
    await env.DB.prepare("INSERT INTO learners (id, email, name, created_at, last_login_at) VALUES (?1, ?2, ?3, ?4, ?4) ON CONFLICT(id) DO UPDATE SET email = ?2, name = ?3, last_login_at = ?4")
      .bind(g.id, g.email, String(g.name || "").slice(0, 80), t).run();
    const token = hex(crypto.getRandomValues(new Uint8Array(32)));
    await env.DB.prepare("INSERT INTO learner_sessions (token_hash, learner_id, expires_at) VALUES (?1, ?2, ?3)").bind(await sha256(token), g.id, t + SESSION_DAYS * DAY).run();
    return json(req, env, { token, learner: { name: String(g.name || "").slice(0, 80), email: g.email } });
  }

  const m = (req.headers.get("Authorization") || "").match(/^Bearer ([a-f0-9]{64})$/);
  const hash = m ? await sha256(m[1]) : "";
  let me = m ? await env.DB.prepare("SELECT l.*, s.expires_at AS session_expires FROM learner_sessions s JOIN learners l ON l.id = s.learner_id WHERE s.token_hash = ?1 AND s.expires_at > ?2").bind(hash, t).first() : null;
  /* a teacher's own practice (29 Dec 2026): the row is made at the first save */
  let teacher = null;
  if (!me && m && p === "/learner/data" && (teacher = await signedIn(req, env))) {
    me = (await env.DB.prepare("SELECT * FROM learners WHERE id = ?1").bind(teacher.id).first()) || { id: teacher.id, data: "{}" };
  }
  if (!me) return fail(req, env, 401, "Please sign in.");
  /* whoever keeps practising stays signed in: a session more than half used is renewed */
  if (!teacher && me.session_expires < t + (SESSION_DAYS / 2) * DAY) await env.DB.prepare("UPDATE learner_sessions SET expires_at = ?1 WHERE token_hash = ?2").bind(t + SESSION_DAYS * DAY, hash).run();

  if (p === "/learner/me" && M === "GET") return json(req, env, { learner: { name: me.name, email: me.email } });
  if (p === "/learner/me" && M === "DELETE") {
    await env.DB.prepare("DELETE FROM learner_sessions WHERE learner_id = ?1").bind(me.id).run();
    await env.DB.prepare("DELETE FROM road_mails WHERE email = ?1").bind(String(me.email).toLowerCase()).run();
    await env.DB.prepare("DELETE FROM learners WHERE id = ?1").bind(me.id).run();
    return json(req, env, { ok: true });
  }
  if (p === "/learner/logout" && M === "POST") { await env.DB.prepare("DELETE FROM learner_sessions WHERE token_hash = ?1").bind(hash).run(); return json(req, env, { ok: true }); }
  if (p === "/learner/data" && M === "GET") { let d = {}; try { d = JSON.parse(me.data || "{}"); } catch { d = {}; } return json(req, env, { data: cleanData(d) }); }
  if (p === "/learner/data" && M === "PUT") {
    if (await bump(env, "ldata:" + me.id + ":" + Math.floor(now() / 60), 120) > 30) return fail(req, env, 429, "Too many saves. Wait a minute.");
    const b = await body(req);
    let old = {}; try { old = cleanData(JSON.parse(me.data || "{}")); } catch { old = {}; }
    const add = cleanData(b.data, t);
    if (teacher) { add.who = {}; add.my = ""; add.name = ""; }
    const s = JSON.stringify(mergeData(old, add));
    if (s.length > MAX_BYTES) return fail(req, env, 413, "Too much data.");
    if (teacher) await env.DB.prepare("INSERT OR IGNORE INTO learners (id, email, name, created_at, last_login_at) VALUES (?1, ?2, ?3, ?4, ?4)").bind(teacher.id, teacher.email, teacher.name || "", t).run();
    await env.DB.prepare("UPDATE learners SET data = ?1, data_at = ?2 WHERE id = ?3").bind(s, t, me.id).run();
    return json(req, env, { ok: true });
  }
  return fail(req, env, 404, "Not found");
}

export function forgetOldLearnerSessions(env, t) { return [env.DB.prepare("DELETE FROM learner_sessions WHERE expires_at < ?1").bind(t)]; }
