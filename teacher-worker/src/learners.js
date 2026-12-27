/* Student accounts (26 Dec 2026). Optional: a student signs in with Google so streak, My words and mistakes follow them to every device.
   Separate from teachers (own tables, own sessions): a student token never works on teacher routes.

     POST   /learner/auth    {credential}        -> {token, learner}
     GET    /learner/me                          -> {learner}
     GET    /learner/data                        -> {data}
     PUT    /learner/data    {data}              -> {ok}   (the browser merges before it sends; the server keeps what it gets)
     DELETE /learner/me                          -> {ok}   deletes the account and its data
     POST   /learner/logout                      -> {ok}
   Only the progress blob is stored (days practised, saved words, mistake slugs). No results, no answers. */
import { verifyGoogleIdToken } from "./google.js";

const DAY = 86400, SESSION_DAYS = 90, MAX_BYTES = 120000;

const hex = (b) => [...b].map((x) => x.toString(16).padStart(2, "0")).join("");
const sha256 = async (s) => hex(new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s))));

/* keeps only the fields we expect, with sane sizes */
export function cleanData(d) {
  d = d && typeof d === "object" ? d : {};
  const str = (s, n) => String(s == null ? "" : s).replace(/[\u0000-\u001F\u007F<>]/g, "").slice(0, n);
  const days = (Array.isArray(d.days) ? d.days : []).filter((x) => /^\d{4}-\d{2}-\d{2}$/.test(x)).slice(-400);
  const words = (Array.isArray(d.words) ? d.words : []).slice(0, 300).map((w) => ({ w: str(w && w.w, 80), d: str(w && w.d, 300), cz: str(w && w.cz, 120), f: str(w && w.f, 80), n: Math.max(0, Math.min(9, Number(w && w.n) | 0)), t: Number(w && w.t) || 0 })).filter((w) => w.w);
  const mistakes = (Array.isArray(d.mistakes) ? d.mistakes : []).filter((x) => /^[a-z0-9-]{1,80}$/.test(x)).slice(0, 30);
  /* which name on a teacher's class list this student is (per class), so a new device does not ask again; and the typed name */
  const who = {}; const src = d.who && typeof d.who === "object" ? d.who : {};
  for (const k of Object.keys(src).slice(0, 40)) { const v = src[k]; if (/^[a-z0-9]{6,16}$/.test(k) && v && /^[a-z0-9]{6,16}$/.test(String(v.sid || ""))) who[k] = { sid: String(v.sid), name: str(v.name, 60) }; }
  const done = (Array.isArray(d.done) ? d.done : []).filter((x) => /^[a-z0-9-]{1,80}\|\d{4}-\d{2}-\d{2}$/.test(x)).slice(-600);
  /* Word Drill progress: word -> [beans 1-4, due day (days since 1970)]; at most 1200 words */
  const drill = {}; const ds = d.drill && typeof d.drill === "object" && !Array.isArray(d.drill) ? d.drill : {};
  for (const k of Object.keys(ds).slice(0, 1200)) { const v = ds[k]; if (/^[a-z0-9' -]{1,40}$/.test(k) && Array.isArray(v)) drill[k] = [Math.max(0, Math.min(4, Number(v[0]) | 0)), Math.max(0, Math.min(99999, Number(v[1]) | 0))]; }
  return { days, words, mistakes, who, drill, name: str(d.name, 60), done, my: /^[a-z0-9]{20}$/.test(String(d.my || "")) ? String(d.my) : "" };
}

/* A second device that saves before it has downloaded must not wipe what the first one saved: the server keeps the union (the browser already merges this way, so nothing is lost that was meant to stay). */
export function mergeData(a, b) {
  const w = new Map(); for (const x of [...a.words, ...b.words]) { const k = String(x.w || "").trim().toLowerCase(); if (!k) continue; const o = w.get(k); if (!o || (x.n || 0) > (o.n || 0)) w.set(k, x); }
  const drill = { ...a.drill }; for (const k of Object.keys(b.drill || {})) { const x = drill[k], y = b.drill[k]; drill[k] = !x || y[0] > x[0] || (y[0] === x[0] && y[1] >= x[1]) ? y : x; }
  return {
    days: [...new Set([...a.days, ...b.days])].sort().slice(-400), words: [...w.values()].slice(0, 300), mistakes: [...new Set([...b.mistakes, ...a.mistakes])].slice(0, 30),
    who: { ...a.who, ...b.who }, drill, name: b.name || a.name, done: [...new Set([...a.done, ...b.done])].slice(-600), my: b.my || a.my,
  };
}

export async function handleLearners(req, env, p, M, h) {
  if (!p.startsWith("/learner/")) return null;
  const { json, fail, body, bump, now } = h;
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
  const me = m ? await env.DB.prepare("SELECT l.* FROM learner_sessions s JOIN learners l ON l.id = s.learner_id WHERE s.token_hash = ?1 AND s.expires_at > ?2").bind(hash, t).first() : null;
  if (!me) return fail(req, env, 401, "Please sign in.");

  if (p === "/learner/me" && M === "GET") return json(req, env, { learner: { name: me.name, email: me.email } });
  if (p === "/learner/me" && M === "DELETE") {
    await env.DB.prepare("DELETE FROM learner_sessions WHERE learner_id = ?1").bind(me.id).run();
    await env.DB.prepare("DELETE FROM learners WHERE id = ?1").bind(me.id).run();
    return json(req, env, { ok: true });
  }
  if (p === "/learner/logout" && M === "POST") { await env.DB.prepare("DELETE FROM learner_sessions WHERE token_hash = ?1").bind(hash).run(); return json(req, env, { ok: true }); }
  if (p === "/learner/data" && M === "GET") { let d = {}; try { d = JSON.parse(me.data || "{}"); } catch { d = {}; } return json(req, env, { data: cleanData(d) }); }
  if (p === "/learner/data" && M === "PUT") {
    if (await bump(env, "ldata:" + me.id + ":" + Math.floor(now() / 60), 120) > 30) return fail(req, env, 429, "Too many saves. Wait a minute.");
    const b = await body(req);
    let old = {}; try { old = cleanData(JSON.parse(me.data || "{}")); } catch { old = {}; }
    const s = JSON.stringify(mergeData(old, cleanData(b.data)));
    if (s.length > MAX_BYTES) return fail(req, env, 413, "Too much data.");
    await env.DB.prepare("UPDATE learners SET data = ?1, data_at = ?2 WHERE id = ?3").bind(s, t, me.id).run();
    return json(req, env, { ok: true });
  }
  return fail(req, env, 404, "Not found");
}

export function forgetOldLearnerSessions(env, t) { return [env.DB.prepare("DELETE FROM learner_sessions WHERE expires_at < ?1").bind(t)]; }
