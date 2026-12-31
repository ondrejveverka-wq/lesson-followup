/* lessonfollowup.com teacher accounts (Cloudflare Worker + D1).

   Teacher side (needs "Authorization: Bearer <token>" after sign-in):
     POST   /auth/google      {credential, news?}  -> {token, teacher}   Google ID token from "Sign in with Google"
     GET    /me                                    -> {teacher, admin}
     POST   /me               {news}               -> {teacher}           consent to occasional news e-mails
     DELETE /me                                    -> {ok}                deletes the account and all its shares
     POST   /logout                                -> {ok}
     POST   /shares           {kind, title, url, label} -> {share}        a homework link (?h=<code>)
     GET    /shares                                -> {shares}
     POST   /shares/<code>    {active}             -> {share}             switch a link off or on
     GET    /admin/visits                          -> visit numbers from GoatCounter (only ADMIN_EMAILS)
     GET    /admin/stats                           -> per-teacher counts (only for ADMIN_EMAILS)

   Student side (no account):
     GET    /h/<code>                              -> {active, teacher, title}
     POST   /h/<code>/open                         -> {ok}             counts that a student opened the link (client sends once per device per day)
     POST   /send             {code, name, subject, message, score?} -> {ok}  e-mails the result to that teacher only

   Results are not stored. Limits stop the send button being used for spam. */
import { verifyGoogleIdToken } from "./google.js";
import { handleGames, forgetOldGames } from "./games.js";
import { handleLearners, forgetOldLearnerSessions } from "./learners.js";
import { handleRoads, sendRoadMails, forgetRoadMails } from "./roads.js";
import { visits } from "./visits.js";

let LIKES = { at: 0, out: null }; /* /likes totals, remembered for 30 s */
const DAY = 86400;
const SESSION_DAYS = 30;
const CODE_RE = /^[a-z0-9]{8}$/;
const DID_RE = /^[a-z0-9]{12,40}$/;
/* Test-only clock: when DEV_CLOCK=1 (never set in production) the test harness can move time forward with an X-Dev-Now header (ms),
   so a whole month of homework can be simulated in a minute. */
let clockOffset = 0;
const nowMs = () => Date.now() + clockOffset;
const now = () => Math.floor(nowMs() / 1000);
const today = () => new Date(nowMs()).toISOString().slice(0, 10);
const minute = () => Math.floor(nowMs() / 60000);

/* ---------- small helpers ---------- */
function origins(env) { return String(env.ALLOWED_ORIGINS || "").split(",").map((s) => s.trim()).filter(Boolean); }
function cors(req, env) {
  const o = req.headers.get("Origin") || "";
  const h = { "Access-Control-Allow-Methods": "GET,POST,PUT,DELETE,OPTIONS", "Access-Control-Allow-Headers": "Content-Type,Authorization", "Access-Control-Max-Age": "86400", Vary: "Origin" };
  if (origins(env).includes(o)) h["Access-Control-Allow-Origin"] = o;
  return h;
}
function json(req, env, data, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff", "Referrer-Policy": "no-referrer", ...cors(req, env) } });
}
const fail = (req, env, status, error) => json(req, env, { error }, status);
const BODY_MAX = 200000; /* nothing the site sends is bigger than the 120 KB student data */
async function body(req) {
  if (Number(req.headers.get("Content-Length") || 0) > BODY_MAX) return {};
  try { const t = await req.text(); if (t.length > BODY_MAX) return {}; const b = JSON.parse(t); return b && typeof b === "object" ? b : {}; } catch { return {}; }
}
const clean = (s, max) => String(s == null ? "" : s).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim().slice(0, max);
const oneLine = (s, max) => clean(s, max).replace(/[\r\n]+/g, " ");

function randomCode(len = 8) {
  const abc = "abcdefghijkmnpqrstuvwxyz23456789"; /* no l, o, 0, 1: easy to read aloud */
  const b = crypto.getRandomValues(new Uint8Array(len));
  return [...b].map((x) => abc[x % abc.length]).join("");
}
function randomToken() { return [...crypto.getRandomValues(new Uint8Array(32))].map((x) => x.toString(16).padStart(2, "0")).join(""); }
async function sha256(s) { const d = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)); return [...new Uint8Array(d)].map((x) => x.toString(16).padStart(2, "0")).join(""); }

/* counter += 1 and return the new value; the row lives until exp */
async function bump(env, k, ttl) {
  const r = await env.DB.prepare("INSERT INTO counters (k, n, exp) VALUES (?1, 1, ?2) ON CONFLICT(k) DO UPDATE SET n = n + 1 RETURNING n")
    .bind(k, now() + ttl).first();
  return r ? r.n : 1;
}
const cap = (env, name, dflt) => { const v = parseInt(env[name], 10); return Number.isFinite(v) && v > 0 ? v : dflt; };

/* ---------- students, groups and results (dashboard) ---------- */
const newId = () => randomCode(10);
/* a homework given to a class counts for a pupil only if they were in that class when it was given (a day of grace: names are often typed in just after).
   students.group_at (migration 014) = when they joined their class; empty = always (older rows). */
const inGroupAt = (x, share) => !x.group_at || x.group_at <= share.created_at + DAY;
const markJoined = (env, id) => env.DB.prepare("UPDATE students SET group_at = ?2 WHERE id = ?1").bind(id, now()).run().catch(() => {}); /* migration 014 not run yet: ignored */
const MISTAKE_MAX = 60;
/* optional student e-mail (kept only for the teacher, never shown to students): "" = none, null = not valid */
function cleanEmail(v) { const e = String(v == null ? "" : v).trim().toLowerCase(); if (!e) return ""; return EMAIL_RE.test(e) && e.length <= 254 ? e : null; }
function cleanMistakes(a) { return (Array.isArray(a) ? a : []).slice(0, MISTAKE_MAX).map((x) => oneLine(x, 160)).filter(Boolean); }
/* names are compared without capitals and, second, without accents: "Šárka", "ŠÁRKA" and "Sarka" (typed on a phone) are one person. SQLite's LOWER() knows only a-z, so it is done here. */
const low = (x) => String(x || "").normalize("NFC").toLowerCase().replace(/\s+/g, " ").trim();
/* Czech alphabet order (Č after C, Š after S); the database would put Řehoř and Šárka after Z */
const csOrder = new Intl.Collator("cs", { sensitivity: "base", numeric: true });
const byName = (list) => (list || []).sort((a, b) => csOrder.compare(a.name, b.name));
const plain = (x) => low(x).normalize("NFD").replace(/[\u0300-\u036f]/g, "");
/* works out which of the teacher's students a result belongs to: a picked id, else the typed name (or added as a new student) */
async function findStudent(env, teacherId, groupId, sid, name) {
  if (sid) return await env.DB.prepare("SELECT id, name FROM students WHERE id = ?1 AND teacher_id = ?2").bind(String(sid), teacherId).first();
  const n = oneLine(name, 60);
  if (!n) return null;
  const all = ((await env.DB.prepare("SELECT id, name, nick, group_id FROM students WHERE teacher_id = ?1").bind(teacherId).all()).results) || [];
  const here = all.filter((x) => (x.group_id || null) === (groupId || null)), other = all.filter((x) => (x.group_id || null) !== (groupId || null));
  const exact = (l) => l.find((x) => low(x.name) === low(n)) || l.find((x) => x.nick && low(x.nick) === low(n));
  const loose = (l) => { const h = l.filter((x) => plain(x.name) === plain(n) || (x.nick && plain(x.nick) === plain(n))); return h.length === 1 ? h[0] : null; }; /* only when it can be one person */
  /* somebody of that name in ANOTHER class: only for an open link, or when a full name was typed ("Eliška" in 6.B is not "Eliška" in 6.A) */
  const hit = exact(here) || loose(here) || (!groupId || /\s\S{2,}/.test(n) ? loose(other) || (groupId ? null : exact(other)) : null);
  if (hit) return { id: hit.id, name: hit.name };
  if (all.length >= 1500) return null;
  const id = newId();
  await env.DB.prepare("INSERT INTO students (id, teacher_id, group_id, name, created_at) VALUES (?1, ?2, ?3, ?4, ?5)").bind(id, teacherId, groupId || null, n, now()).run();
  if (groupId) await markJoined(env, id);
  return { id, name: n };
}
/* the site owner's student with exactly this name (one person only), never a new one */
async function ownerTeachers(env) {
  const mails = String(env.ADMIN_EMAILS || "").toLowerCase().split(",").map((s) => s.trim()).filter(Boolean);
  return (((await env.DB.prepare("SELECT id FROM teachers WHERE email IN (SELECT value FROM json_each(?1))").bind(JSON.stringify(mails)).all()).results) || []).map((x) => x.id);
}
async function ownerStudent(env, name) {
  const all = ((await env.DB.prepare("SELECT id, name FROM students WHERE teacher_id IN (SELECT value FROM json_each(?1))").bind(JSON.stringify(await ownerTeachers(env))).all()).results) || [];
  const hit = all.filter((x) => plain(x.name) === plain(name));
  return hit.length === 1 ? hit[0].id : null;
}
/* a group typed by name: found ignoring capitals, or made (max 100) */
async function groupByName(env, teacherId, name) {
  const n = oneLine(name, 60);
  if (!n) return null;
  const g = await env.DB.prepare("SELECT id, name FROM groups WHERE teacher_id = ?1").bind(teacherId).all().then((r) => (r.results || []).find((x) => low(x.name) === low(n)));
  if (g) return g.id;
  const c = await env.DB.prepare("SELECT COUNT(*) AS c FROM groups WHERE teacher_id = ?1").bind(teacherId).first();
  if (c && c.c >= 100) return null;
  const id = newId();
  await env.DB.prepare("INSERT INTO groups (id, teacher_id, name, created_at) VALUES (?1, ?2, ?3, ?4)").bind(id, teacherId, n, now()).run();
  return id;
}
/* ---------- homework with several exercises (a playlist link) ----------
   It is done when every exercise in it is done, and its score is the sum. results.parts keeps one entry per exercise. */
const PARTS_MAX = 15;
function shareExercises(share) {
  if (!share || share.kind !== "playlist") return null;
  try { const ids = [...new Set((new URL(share.url).searchParams.get("p") || "").split(",").map((x) => { try { return decodeURIComponent(x); } catch { return x; } }).filter(Boolean))]; return ids.length ? ids : null; } catch { return null; }
}
function readParts(j) { try { const o = JSON.parse(j || "{}"); return o && typeof o === "object" ? o : {}; } catch { return {}; } }
/* what one results row means for its homework: {right, total, have, need, all}. total 0 = done, but the exercise has no score (speaking, wheel). */
function progressOf(share, row) {
  if (!row) return null;
  const ids = shareExercises(share), parts = readParts(row.parts), keys = Object.keys(parts);
  if (!ids || !keys.length) return { right: row.right_n, total: row.total, have: 1, need: 1, all: true }; /* one exercise, or an old playlist result from before parts were kept */
  const mine = keys.filter((k) => ids.includes(k)), need = Math.min(ids.length, PARTS_MAX), have = Math.min(mine.length, need);
  return { right: mine.reduce((a, k) => a + (parts[k].r || 0), 0), total: mine.reduce((a, k) => a + (parts[k].n || 0), 0), have, need, all: have >= need };
}
/* results are deleted after RESULT_DAYS, so homework older than that must not turn into "not done" */
const oldest = (env) => now() - cap(env, "RESULT_DAYS", 90) * DAY;

/* o.done = finished an exercise that has no score. o.saved = this same try was already saved by itself (/report): pressing Send must not count it twice. */
async function saveResult(env, share, o) {
  let sid = o.sid;
  if (share.student_id) { /* a link made for one student: whatever name is typed, it is theirs; it never adds somebody new */
    if (sid && String(sid) !== share.student_id) { const x = await findStudent(env, share.teacher_id, null, sid); return x ? { wrongPerson: true } : null; }
    sid = share.student_id;
  }
  const st = await findStudent(env, share.teacher_id, share.group_id, sid, o.name);
  if (!st) return null;
  const score = goodScore(o.score);
  if (!score && !o.done) return st;
  const right = score ? score.right : 0, total = score ? score.total : 0;
  if (o.saved && (await env.DB.prepare("SELECT 1 AS x FROM results WHERE code = ?1 AND student_id = ?2").bind(share.code, st.id).first())) return { ...st, again: true };
  const secs = Math.max(0, Math.min(86400, Math.round(Number(o.secs) || 0)));
  await env.DB.prepare("INSERT INTO results (code, student_id, right_n, total, wrong, mistakes, secs, attempts, first_at, at) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, 1, ?8, ?8) " +
    "ON CONFLICT(code, student_id) DO UPDATE SET right_n = ?3, total = ?4, wrong = ?5, mistakes = ?6, secs = ?7, attempts = attempts + 1, at = ?8")
    .bind(share.code, st.id, right, total, total - right, JSON.stringify(cleanMistakes(o.mistakes)), secs, now()).run();
  /* playlist link: also keep one result per exercise (migration 010), so the teacher sees the mistakes of every exercise, not only the last */
  const ex = String(o.ex || "");
  if (/^[a-z0-9-]{1,80}$/.test(ex)) {
    try {
      const row = await env.DB.prepare("SELECT parts FROM results WHERE code = ?1 AND student_id = ?2").bind(share.code, st.id).first();
      const parts = readParts(row && row.parts);
      parts[ex] = { t: oneLine(o.exTitle, 120) || ex, r: right, n: total, m: cleanMistakes(o.mistakes), s: secs, at: now() };
      const keys = Object.keys(parts); if (keys.length > PARTS_MAX) { keys.sort((a, b) => parts[a].at - parts[b].at); for (const k of keys.slice(0, keys.length - PARTS_MAX)) delete parts[k]; }
      await env.DB.prepare("UPDATE results SET parts = ?3 WHERE code = ?1 AND student_id = ?2").bind(share.code, st.id, JSON.stringify(parts)).run();
    } catch (e) { /* migration 010 not run yet: the latest exercise is still saved above */ }
  }
  return st;
}
/* one more result on a link: the counter, and the average when it has a score */
const countSend = (env, code, sc) => env.DB.prepare("UPDATE shares SET sends = sends + 1, last_send_at = ?2, score_n = score_n + ?3, score_sum = score_sum + ?4 WHERE code = ?1").bind(code, now(), sc ? 1 : 0, sc ? sc.right / sc.total : 0).run();

function publicTeacher(t) { return t && { email: t.email, name: t.name, news: !!t.news_ok, since: t.created_at, mode: t.mode || null, emailResults: t.results_email === 0 ? false : true }; } /* mode: "private" (own students) | "school" (classes) | null = not chosen yet */
function publicShare(s) {
  return s && {
    code: s.code, group: s.group_id || null, student: s.student_id || null, kind: s.kind, title: s.title, url: s.url, label: s.label, created: s.created_at, active: !!s.active,
    sends: s.sends, lastSend: s.last_send_at, opens: s.opens || 0, lastOpen: s.last_open_at || null,
    avgScore: s.score_n ? Math.round((100 * s.score_sum) / s.score_n) : null, /* percent, from the numbers students sent; no names or answers */
  };
}
const safeArr = (a) => (Array.isArray(a) ? a : []);
function safeList(j) { try { const a = JSON.parse(j || "[]"); return Array.isArray(a) ? a : []; } catch { return []; } }
const firstName = (n) => clean(n, 60).split(/\s+/)[0] || "";

async function signedIn(req, env) {
  const m = (req.headers.get("Authorization") || "").match(/^Bearer ([a-f0-9]{64})$/);
  if (!m) return null;
  const hash = await sha256(m[1]);
  const row = await env.DB.prepare("SELECT t.*, s.expires_at AS session_expires FROM sessions s JOIN teachers t ON t.id = s.teacher_id WHERE s.token_hash = ?1 AND s.expires_at > ?2")
    .bind(hash, now()).first();
  if (!row) return null;
  /* stay signed in: every visit that finds the session more than half used renews it to a full 30 days */
  if (row.session_expires < now() + (SESSION_DAYS / 2) * DAY) {
    await env.DB.prepare("UPDATE sessions SET expires_at = ?1 WHERE token_hash = ?2").bind(now() + SESSION_DAYS * DAY, hash).run();
  }
  return row;
}
const isAdmin = (env, t) => !!t && String(env.ADMIN_EMAILS || "").toLowerCase().split(",").map((s) => s.trim()).includes(t.email);

function urlAllowed(env, u) {
  try { const x = new URL(u); return origins(env).includes(x.origin) && /^https?:$/.test(x.protocol); } catch { return false; }
}

/* ---------- e-mail ---------- */
async function sendMail(env, to, subject, text, headers) {
  if (env.DEV_OUTBOX === "1") {
    await env.DB.prepare("INSERT INTO outbox (to_addr, subject, body, at) VALUES (?1, ?2, ?3, ?4)").bind(to, subject, text, now()).run();
    return;
  }
  if (!env.RESEND_API_KEY) throw new Error("E-mail is not set up yet");
  const payload = { from: env.MAIL_FROM || "Lesson Follow Up <results@lessonfollowup.com>", to: [to], subject, text };
  if (env.REPLY_TO) payload.reply_to = env.REPLY_TO;
  if (headers) payload.headers = headers;
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST", headers: { Authorization: "Bearer " + env.RESEND_API_KEY, "Content-Type": "application/json" }, body: JSON.stringify(payload),
  });
  if (!r.ok) throw new Error("E-mail service said " + r.status + ": " + (await r.text()).slice(0, 200));
}

/* Result e-mails are built HERE from a fixed template (names, numbers, mistakes), never from text the browser wrote, and links are removed
   from anything a person typed. So nobody can use the send buttons to mail their own message from our address (phishing, spam). */
const noLinks = (s) => String(s || "").replace(/(https?:\/\/|www\.)\S+/gi, "[link removed]").replace(/\b[a-z0-9-]+(\.[a-z0-9-]+)*\.(com|cz|org|net|io|ru|info|biz|xyz|top|shop|site|online)\b(\/\S*)?/gi, "[link removed]");
const EMAIL_RE = /^[^\s@,;<>]{1,64}@[^\s@,;<>]{1,190}\.[^\s@,;<>]{2,}$/;
const mmss = (n) => { n = Math.max(0, Math.round(Number(n) || 0)); return n >= 60 ? Math.floor(n / 60) + " min " + (n % 60) + " s" : n + " s"; };
function resultLines(env, o) {
  const L = [];
  if (o.name) L.push("Name: " + noLinks(oneLine(o.name, 60)));
  L.push("Exercise: " + noLinks(oneLine(o.title, 150) || "Exercise"));
  if (o.score) { L.push("Score: " + o.score.right + " / " + o.score.total); L.push("Mistakes: " + (o.score.total - o.score.right)); }
  if (o.secs > 0) L.push("Time: " + mmss(o.secs));
  L.push("Date: " + new Date(nowMs()).toLocaleString("sv-SE", { timeZone: "Europe/Prague" }).slice(0, 16) + " (Prague time)");
  if (o.link && urlAllowed(env, o.link)) L.push("Exercise link: " + o.link);
  const ms = cleanMistakes(o.mistakes).map((m) => noLinks(m));
  let t = L.join("\n");
  if (ms.length) t += "\n\nMistakes:\n" + ms.map((m, i) => (i + 1) + ". " + m).join("\n");
  const note = noLinks(clean(o.note, 1500)).trim();
  if (note) t += "\n\n" + (o.noteLabel || "Message") + ":\n" + note;
  return t;
}
const goodScore = (sc) => { const r = sc && Number(sc.right), t = sc && Number(sc.total); return Number.isFinite(r) && Number.isFinite(t) && t >= 1 && t <= 1000 && r >= 0 && r <= t ? { right: r, total: t } : null; };

/* optional copy of a result for the student: fixed wrapper and fixed text, hard limits per address, device and day */
async function sendCopy(env, req, to, o) {
  const addr = String(to || "").trim().toLowerCase();
  if (!EMAIL_RE.test(addr) || addr.length > 254) return { ok: false, error: "Please type a full e-mail address." };
  if (await bump(env, "cpto:" + addr + ":" + today(), 2 * DAY) > cap(env, "COPIES_PER_ADDRESS_DAY", 3)) return { ok: false, error: "That address has already had a few copies today." };
  if (await bump(env, "cpall:" + today(), 2 * DAY) > cap(env, "COPIES_DAILY_CAP", 30)) return { ok: false, error: "Too many copies were sent today. Try again tomorrow." };
  const text = "Here is your result from lessonfollowup.com, as you asked.\n\n" + resultLines(env, { ...o, note: "" }) +
    "\n\n----\nSomeone typed your address on lessonfollowup.com to get this copy. If it was not you, ignore this e-mail; nothing else will be sent.";
  try { await sendMail(env, addr, "Your result: " + (oneLine(o.title, 100) || "exercise") + (o.score ? " " + o.score.right + "/" + o.score.total : ""), text); } catch (e) { console.log("copy failed", e.message); return { ok: false, error: "The copy didn't send. Try again in a moment." }; }
  return { ok: true };
}

/* ---------- routes ---------- */
async function route(req, env) {
  const url = new URL(req.url);
  const p = url.pathname.replace(/\/+$/, "") || "/";
  const M = req.method;

  if (p === "/" && M === "GET") return json(req, env, { ok: true, service: "lessonfollowup teachers" });

  /* likes and dislikes on exercises and lessons (public counts, one vote per browser id) */
  if (p === "/likes" && M === "GET") {
    /* the totals are kept in this worker's memory for 30 seconds: every page asks for them, and they would otherwise read the whole table each time */
    if (LIKES.out && nowMs() - LIKES.at < 30000) { const res = json(req, env, LIKES.out); res.headers.set("Cache-Control", "public, max-age=30"); return res; }
    const r = await env.DB.prepare("SELECT k, SUM(v = 1) AS l, SUM(v = -1) AS d FROM likes GROUP BY k").all();
    const out = {}; for (const x of r.results || []) out[x.k] = { l: x.l || 0, d: x.d || 0, u: 0, f: 0 };
    try { /* u = opened, f = finished (table "usage"; skipped quietly if the migration has not been run yet) */
      const u = await env.DB.prepare("SELECT k, opens, done FROM usage").all();
      for (const x of u.results || []) { const o = out[x.k] = out[x.k] || { l: 0, d: 0, u: 0, f: 0 }; o.u = x.opens || 0; o.f = x.done || 0; }
    } catch (e) { /* no usage table yet */ }
    LIKES = { at: nowMs(), out };
    const res = json(req, env, out); res.headers.set("Cache-Control", "public, max-age=30"); return res;
  }
  if (p === "/likes" && M === "POST") {
    const b = await body(req);
    const k = oneLine(b.k, 120), vid = oneLine(b.vid, 40), v = b.v === 1 ? 1 : b.v === -1 ? -1 : 0;
    if (!/^[a-z0-9._-]+$/i.test(k) || vid.length < 8 || !v) return fail(req, env, 400, "Bad vote");
    if (await bump(env, "like:" + (req.headers.get("CF-Connecting-IP") || "?") + ":" + minute(), 120) > 30) return fail(req, env, 429, "Too many votes. Wait a minute.");
    if (await bump(env, "liked:" + (req.headers.get("CF-Connecting-IP") || "?") + ":" + today(), 2 * DAY) > cap(env, "VOTES_PER_ADDRESS_DAY", 300)) return fail(req, env, 429, "Too many votes from this network today.");
    await env.DB.prepare("INSERT INTO likes (k, vid, v, at) VALUES (?1, ?2, ?3, ?4) ON CONFLICT(k, vid) DO UPDATE SET v = ?3, at = ?4").bind(k, vid, v, now()).run();
    return json(req, env, { ok: true });
  }

  /* anonymous usage counts: an exercise or lesson was opened or finished. Nothing about the person is stored. */
  if (p === "/use" && M === "POST") {
    const b = await body(req);
    const k = oneLine(b.k, 120), t = b.t === "done" ? "done" : b.t === "open" ? "opens" : "";
    if (!/^[a-z0-9._-]+$/i.test(k) || !t) return fail(req, env, 400, "Bad count");
    if (await bump(env, "use:" + (req.headers.get("CF-Connecting-IP") || "?") + ":" + minute(), 120) > 60) return fail(req, env, 429, "Too many. Wait a minute.");
    const up = await env.DB.prepare("UPDATE usage SET " + t + " = " + t + " + 1 WHERE k = ?1").bind(k).run();
    if (!up.meta || up.meta.changes !== 1) {
      /* a name never seen before: a new exercise, or somebody sending invented names. A few hundred new names a day is plenty; without this limit the list that every page downloads could be filled with rubbish. */
      if (await bump(env, "usenew:" + today(), 2 * DAY) > cap(env, "NEW_NAMES_PER_DAY", 400)) return json(req, env, { ok: true });
      await env.DB.prepare("INSERT INTO usage (k, opens, done) VALUES (?1, ?2, ?3) ON CONFLICT(k) DO UPDATE SET " + t + " = " + t + " + 1").bind(k, t === "opens" ? 1 : 0, t === "done" ? 1 : 0).run();
    }
    /* when a signed-in teacher is the one practising, count it for them too (only the owner sees this) */
    if (req.headers.get("Authorization")) {
      const tc = await signedIn(req, env);
      if (tc) try { await env.DB.prepare("INSERT INTO teacher_use (teacher_id, day, opens, done) VALUES (?1, ?2, ?3, ?4) ON CONFLICT(teacher_id, day) DO UPDATE SET " + t + " = " + t + " + 1").bind(tc.id, today(), t === "opens" ? 1 : 0, t === "done" ? 1 : 0).run(); } catch (e) { /* migration 005 not run yet */ }
    }
    return json(req, env, { ok: true });
  }

  /* sign in */
  if (p === "/auth/google" && M === "POST") {
    const b = await body(req);
    if (await bump(env, "login:" + (req.headers.get("CF-Connecting-IP") || "?") + ":" + minute(), 120) > 10) return fail(req, env, 429, "Too many tries. Wait a minute.");
    let g;
    try { g = await verifyGoogleIdToken(b.credential, env); } catch (e) { return fail(req, env, 401, "Google sign-in did not work: " + e.message); }
    const t = now();
    const existed = await env.DB.prepare("SELECT id FROM teachers WHERE id = ?1").bind(g.id).first();
    await env.DB.prepare(
      "INSERT INTO teachers (id, email, name, created_at, last_login_at, news_ok, news_ok_at) VALUES (?1, ?2, ?3, ?4, ?4, ?5, ?6) " +
      "ON CONFLICT(id) DO UPDATE SET email = ?2, name = ?3, last_login_at = ?4")
      .bind(g.id, g.email, clean(g.name, 80), t, b.news ? 1 : 0, b.news ? t : null).run();
    const token = randomToken();
    await env.DB.prepare("INSERT INTO sessions (token_hash, teacher_id, expires_at) VALUES (?1, ?2, ?3)").bind(await sha256(token), g.id, t + SESSION_DAYS * DAY).run();
    const teacher = await env.DB.prepare("SELECT * FROM teachers WHERE id = ?1").bind(g.id).first();
    /* the owner gets an e-mail when a NEW teacher signs up (best effort: a failure never blocks the sign-in) */
    if (!existed) {
      const owner = String(env.NOTIFY_EMAIL || env.ADMIN_EMAILS || "").split(",")[0].trim();
      if (owner) {
        try {
          await sendMail(env, owner, "New teacher on lessonfollowup.com: " + (oneLine(g.name, 60) || g.email),
            "A teacher just signed in for the first time.\n\nName: " + oneLine(g.name, 80) + "\nE-mail: " + g.email +
            "\nWants news e-mails: " + (b.news ? "yes" : "no") + "\n\nAll teachers: " + (origins(env)[0] || "https://lessonfollowup.com") + "/teacher.html");
        } catch (e) { console.log("owner notice failed", e.message); }
      }
    }
    return json(req, env, { token, teacher: publicTeacher(teacher), admin: isAdmin(env, teacher) });
  }

  /* student side */
  let m = p.match(/^\/h\/([a-z0-9]+)$/);
  if (m && M === "GET") {
    if (!CODE_RE.test(m[1])) return fail(req, env, 404, "Unknown link");
    const s = await env.DB.prepare("SELECT s.active, s.title, s.group_id, s.student_id, s.teacher_id, t.name FROM shares s JOIN teachers t ON t.id = s.teacher_id WHERE s.code = ?1").bind(m[1]).first();
    if (!s) return fail(req, env, 404, "Unknown link");
    /* a class link also gives the class list (names only), so the student can pick theirs */
    let students = null, group = null;
    if (s.group_id && s.active) {
      try {
        const g = await env.DB.prepare("SELECT name FROM groups WHERE id = ?1").bind(s.group_id).first();
        group = { id: s.group_id, name: g ? g.name : "" };
        students = byName((await env.DB.prepare("SELECT id, name FROM students WHERE group_id = ?1 LIMIT 1600").bind(s.group_id).all()).results);
      } catch (e) { /* tables not there yet */ }
    }
    let student = null;
    if (s.student_id && s.active) { try { const x = await env.DB.prepare("SELECT id, name FROM students WHERE id = ?1").bind(s.student_id).first(); if (x) student = { id: x.id, name: x.name }; } catch (e) { /* tables not there yet */ } }
    /* the teacher who made the link is only trying it out: the page then saves nothing under a student's name */
    let mine = false;
    if (req.headers.get("Authorization")) { const me = await signedIn(req, env); mine = !!me && me.id === s.teacher_id; }
    return json(req, env, { active: !!s.active, teacher: firstName(s.name), title: s.title, group, students, student, ...(mine ? { mine } : {}) });
  }

  /* homework given to a whole class (no names, no results): the browser remembers the class id after the student picked their name, so the Homework banner works without an account */
  m = p.match(/^\/class\/([a-z0-9]{10})\/homework$/);
  if (m && M === "GET") {
    const ip = req.headers.get("CF-Connecting-IP") || "?";
    if (await bump(env, "clsp:" + ip + ":" + minute(), 120) > cap(env, "CLASS_PER_ADDRESS_MINUTE", 120)) return fail(req, env, 429, "Too many requests. Wait a minute.");
    let g, sh;
    try {
      g = await env.DB.prepare("SELECT g.id, g.name, t.name AS t_name FROM groups g JOIN teachers t ON t.id = g.teacher_id WHERE g.id = ?1").bind(m[1]).first();
      if (!g) return fail(req, env, 404, "Class not found.");
      sh = ((await env.DB.prepare("SELECT code, title, url, created_at FROM shares WHERE group_id = ?1 AND student_id IS NULL AND active = 1 AND created_at > ?2 ORDER BY created_at DESC LIMIT 20").bind(m[1], now() - 45 * DAY).all()).results) || [];
    } catch (e) { return fail(req, env, 404, "Class not found."); }
    /* ?sid= the name this browser picked: leaves out homework given before that student joined the class */
    const sid = String(url.searchParams.get("sid") || "");
    if (/^[a-z0-9]{10}$/.test(sid)) try { const x = await env.DB.prepare("SELECT group_at FROM students WHERE id = ?1 AND group_id = ?2").bind(sid, g.id).first(); if (x) sh = sh.filter((q) => inGroupAt(x, q)); } catch (e) { /* migration 014 not run yet */ }
    return json(req, env, { teacher: firstName(g.t_name), group: { id: g.id, name: g.name }, items: sh.map((x) => ({ code: x.code, title: x.title, url: x.url, given: x.created_at })) });
  }

  /* a student's own page: only their homework (given to them or to their group) and what they have done. The long random token in the link is the only key; no account. */
  m = p.match(/^\/my\/([a-z0-9]{20})$/);
  if (m && M === "GET") {
    const ip = req.headers.get("CF-Connecting-IP") || "?";
    if (await bump(env, "myp:" + ip + ":" + minute(), 120) > cap(env, "MY_PER_ADDRESS_MINUTE", 60)) return fail(req, env, 429, "Too many requests. Wait a minute.");
    let st;
    const mySql = "SELECT s.id, s.name, s.group_id, s.teacher_id#G, t.name AS t_name FROM students s JOIN teachers t ON t.id = s.teacher_id WHERE s.token = ?1";
    try { st = await env.DB.prepare(mySql.replace("#G", ", s.group_at")).bind(m[1]).first(); }
    catch (e) { try { st = await env.DB.prepare(mySql.replace("#G", "")).bind(m[1]).first(); } catch (e2) { return fail(req, env, 404, "This link is not valid."); } } /* migration 012 / 014 not run yet */
    if (!st) return fail(req, env, 404, "This link is not valid.");
    const g = st.group_id ? await env.DB.prepare("SELECT id, name FROM groups WHERE id = ?1").bind(st.group_id).first() : null;
    const rr = ((await env.DB.prepare("SELECT * FROM results WHERE student_id = ?1").bind(st.id).all()).results) || [];
    const done = new Map(rr.map((x) => [x.code, x]));
    /* what was given to them (or to their class after they joined) plus anything they did, e.g. in their old class */
    const sh = ((await env.DB.prepare("SELECT code, kind, title, url, created_at, student_id, group_id FROM shares WHERE teacher_id = ?1 AND active = 1 AND (student_id = ?2 OR (student_id IS NULL AND group_id = ?3) OR code IN (SELECT code FROM results WHERE student_id = ?2)) ORDER BY created_at DESC LIMIT 80").bind(st.teacher_id, st.id, st.group_id || "-").all()).results || [])
      .filter((x) => done.has(x.code) || (x.created_at >= oldest(env) && (x.student_id || inGroupAt(st, x)))).slice(0, 60);
    return json(req, env, { teacher: firstName(st.t_name), student: { id: st.id, name: st.name }, group: g ? { id: g.id, name: g.name } : null,
      items: sh.map((x) => { const d = done.get(x.code), q = progressOf(x, d); return { code: x.code, title: x.title, url: x.url, given: x.created_at, done: q && q.all ? { right: q.right, total: q.total, at: d.at } : null, ...(q && !q.all ? { part: { have: q.have, need: q.need } } : {}) }; }) });
  }

  m = p.match(/^\/h\/([a-z0-9]{8})\/open$/);
  if (m && M === "POST") {
    const ip = req.headers.get("CF-Connecting-IP") || "?";
    /* a device id (random, made by the student's browser) makes "opened" count each student once, however often they return.
       A whole class shares one school IP, so with an id the per-address limit is high (200 a day); without one it stays 5. */
    const ob = await body(req), did = DID_RE.test(String(ob.did || "")) ? String(ob.did) : "";
    if (await bump(env, "open:" + ip + ":" + m[1] + ":" + today(), 2 * DAY) > (did ? cap(env, "OPENS_WITH_ID_PER_LINK_DAY", 200) : cap(env, "OPENS_PER_DEVICE_PER_LINK_DAY", 5))) return json(req, env, { ok: true }); /* quietly ignored */
    if (did) {
      try {
        const ins = await env.DB.prepare("INSERT OR IGNORE INTO link_devices (code, did, opened_at) SELECT ?1, ?2, ?3 WHERE EXISTS (SELECT 1 FROM shares WHERE code = ?1 AND active = 1)").bind(m[1], did, now()).run();
        if (!ins.meta || ins.meta.changes !== 1) return json(req, env, { ok: true }); /* this device opened it before */
      } catch (e) { /* migration 005 not run yet: fall back to counting every open */ }
    }
    await env.DB.prepare("UPDATE shares SET opens = opens + 1, last_open_at = ?2 WHERE code = ?1 AND active = 1").bind(m[1], now()).run();
    return json(req, env, { ok: true });
  }

  /* a student who picked their name from the class list: the result goes to the dashboard by itself (no e-mail) */
  if (p === "/report" && M === "POST") {
    const b = await body(req);
    const code = String(b.code || "");
    if (!CODE_RE.test(code) || !b.sid) return fail(req, env, 400, "Not valid.");
    const ip = req.headers.get("CF-Connecting-IP") || "?";
    if (await bump(env, "repm:" + ip + ":" + minute(), 120) > cap(env, "REPORTS_PER_ADDRESS_MINUTE", 120)) return fail(req, env, 429, "Too many. Wait a minute.");
    const s = await env.DB.prepare("SELECT * FROM shares WHERE code = ?1").bind(code).first();
    if (!s) return fail(req, env, 404, "This homework link is not valid.");
    if (!s.active) return fail(req, env, 410, "Your teacher has switched this homework link off.");
    if (await bump(env, "repd:" + code + ":" + today(), 2 * DAY) > cap(env, "REPORTS_PER_LINK_DAY", 1000)) return fail(req, env, 429, "Too many results on this link today.");
    const sc = goodScore(b.score);
    const st = await saveResult(env, s, { sid: b.sid, score: sc, done: b.done === true, mistakes: b.mistakes, secs: b.secs, ex: b.ex, exTitle: b.exTitle });
    if (st && st.wrongPerson) return fail(req, env, 400, "This homework was given to someone else. Open your own link.");
    if (!st) return fail(req, env, 400, "Your teacher has removed this name from the list. Ask them to add you again, or type your name and send it by e-mail.");
    if (sc || b.done === true) await countSend(env, code, sc);
    /* an automatic result counts as "sent" in Analytics, same as pressing Send */
    if (DID_RE.test(String(b.did || ""))) try {
      await env.DB.prepare("INSERT INTO link_devices (code, did, opened_at, sent) VALUES (?1, ?2, ?3, 1) ON CONFLICT(code, did) DO UPDATE SET sent = 1").bind(code, String(b.did), now()).run();
    } catch (e) { /* migration 005 not run yet */ }
    return json(req, env, { ok: true, name: st.name, saved: true });
  }

  /* An exercise finished WITHOUT a homework link, so that the teacher sees everything a student did (29 Dec 2026).
     items: [{ex, day, sids: [ids this browser knows], my: token of the personal page}] or {ex, day, name} when a student pressed "Send my score to Ondřej" and the browser does not know who they are.
     A typed name always gets the same answer, so nobody can use it to find out which names are on a list.
     Only for the site owner's own students until PRACTICE_ALL = "1" (wrangler.toml): the privacy page promises other teachers an e-mail before a change like this. */
  if (p === "/practice" && M === "POST") {
    const ip = req.headers.get("CF-Connecting-IP") || "?";
    if (await bump(env, "prac:" + ip + ":" + minute(), 120) > cap(env, "PRACTICE_PER_ADDRESS_MINUTE", 120)) return fail(req, env, 429, "Too many. Wait a minute.");
    const b = await body(req), t = now(), iso = (x) => new Date(x * 1000).toISOString().slice(0, 10);
    const items = (Array.isArray(b.items) ? b.items : []).slice(0, 50).filter((x) => x && /^[a-z0-9-]{1,80}$/.test(String(x.ex || "")) && /^\d{4}-\d{2}-\d{2}$/.test(String(x.day || "")) && x.day <= iso(t + DAY) && x.day >= iso(t - 60 * DAY) && Number.isFinite(Date.parse(x.day)));
    if (!items.length) return fail(req, env, 400, "Not valid.");
    const who = new Map(), rows = [];
    for (const x of items) {
      const sids = (Array.isArray(x.sids) ? x.sids : []).map(String).filter((s) => /^[a-z0-9]{10}$/.test(s)).slice(0, 5);
      const my = /^[a-z0-9]{20}$/.test(String(x.my || "")) ? String(x.my) : "";
      const name = !sids.length && !my ? oneLine(x.name, 60) : "";
      const k = JSON.stringify([sids, my, name]);
      if (!who.has(k)) {
        const ids = new Set(sids);
        if (my) { const s = await env.DB.prepare("SELECT id FROM students WHERE token = ?1").bind(my).first(); if (s) ids.add(s.id); }
        if (name) { const s = await ownerStudent(env, name); if (s) ids.add(s); }
        who.set(k, [...ids]);
      }
      for (const id of who.get(k)) rows.push([id, x.ex, x.day, Math.min(t, Date.parse(x.day + "T12:00:00Z") / 1000)]);
    }
    /* only for a student who exists, and at most 100 a day for one student */
    const mine = await ownerTeachers(env), open = String(env.PRACTICE_ALL || "") === "1" ? 1 : 0;
    const known = rows.length ? new Set((((await env.DB.prepare("SELECT id FROM students WHERE id IN (SELECT value FROM json_each(?1)) AND (?2 = 1 OR teacher_id IN (SELECT value FROM json_each(?3)))").bind(JSON.stringify([...new Set(rows.map((r) => r[0]))]), open, JSON.stringify(mine)).all()).results) || []).map((x) => x.id)) : new Set();
    const good = rows.filter((r) => known.has(r[0]));
    if (good.length) await env.DB.batch(good.slice(0, 250).map((r) => env.DB.prepare("INSERT OR IGNORE INTO practice (student_id, ex, day, at) SELECT ?1, ?2, ?3, ?4 WHERE (SELECT COUNT(*) FROM practice WHERE student_id = ?1 AND day = ?3) < 100").bind(...r)));
    return json(req, env, { ok: true, ...(items.some((x) => !x.name) ? { counted: good.length > 0 } : {}) }); /* counted: the student page then says that the teacher sees it */
  }

  if (p === "/send" && M === "POST") {
    const b = await body(req);
    const code = String(b.code || "");
    if (!CODE_RE.test(code)) return fail(req, env, 400, "This homework link is not valid.");
    const sc = goodScore(b.score);
    /* the text a student typed (or, from an old page, the whole old message): links removed, shown under "Message" */
    const note = noLinks(clean("note" in b ? b.note : b.message, "note" in b ? 600 : 1500)).trim();
    if (!note && !sc && b.done !== true) return fail(req, env, 400, "Nothing to send.");
    const ip = req.headers.get("CF-Connecting-IP") || "?";
    /* A whole class shares one school address, so the small limits count each DEVICE (the random id the browser sends); the address only gets a high ceiling.
       Without an id (old page, a script) the small limits stay on the address, as before. */
    const sdid = DID_RE.test(String(b.did || "")) ? String(b.did) : "";
    const lim = sdid ? "d:" + sdid : ip;
    if (await bump(env, "ipm:" + lim + ":" + minute(), 120) > cap(env, "PER_DEVICE_PER_MINUTE", 5)) return fail(req, env, 429, "Too many sends. Wait a minute and try again.");
    if (await bump(env, "ipd:" + lim + ":" + today(), 2 * DAY) > cap(env, "PER_DEVICE_PER_DAY", 40)) return fail(req, env, 429, "Too many sends from this device today.");
    if (sdid) {
      if (await bump(env, "ipam:" + ip + ":" + minute(), 120) > cap(env, "PER_ADDRESS_MINUTE", 120)) return fail(req, env, 429, "Too many sends from this network. Wait a minute and try again.");
      if (await bump(env, "ipad:" + ip + ":" + today(), 2 * DAY) > cap(env, "PER_ADDRESS_DAY", 800)) return fail(req, env, 429, "Too many sends from this network today.");
    }
    const s = await env.DB.prepare("SELECT s.*, t.email AS t_email, t.name AS t_name FROM shares s JOIN teachers t ON t.id = s.teacher_id WHERE s.code = ?1").bind(code).first();
    if (!s) return fail(req, env, 404, "This homework link is not valid.");
    if (!s.active) return fail(req, env, 410, "Your teacher has switched this homework link off.");
    /* a popular link: over PER_LINK_PER_DAY only the e-mails stop, the results are still saved; the hard stop is far higher */
    const onLink = await bump(env, "code:" + code + ":" + today(), 2 * DAY);
    if (onLink > cap(env, "SAVES_PER_LINK_DAY", 400)) return fail(req, env, 429, "This homework link has had too many results today. Try again tomorrow.");

    const name = noLinks(oneLine(b.name, 60)) || "A student";
    const named = !!(b.sid || s.student_id || (b.name && oneLine(b.name, 60)));
    /* the teacher can switch result e-mails off (migration 009): the result is then only on the dashboard */
    let mailOn = true;
    if (named) { try { const tr = await env.DB.prepare("SELECT results_email FROM teachers WHERE id = ?1").bind(s.teacher_id).first(); if (tr && tr.results_email === 0) mailOn = false; } catch (e) { /* migration 009 not run yet */ } }

    /* 1. save the result on the dashboard FIRST, so it is never lost when the e-mail cannot go out */
    let saved = false, savedId = "", again = false;
    try { if (named) { const sr = await saveResult(env, s, { sid: b.sid, name: b.name, score: sc, done: b.done === true, saved: b.saved === true, mistakes: b.mistakes, secs: b.secs, ex: b.ex, exTitle: b.exTitle }); saved = !!sr && !sr.wrongPerson; savedId = saved ? sr.id : ""; again = !!(sr && sr.again); } } catch (e) { console.log("save result failed", e.message); }

    /* 2. e-mail the teacher. Each teacher has their own daily e-mail budget, so one busy link or class cannot use up everybody's share of the free e-mail limit.
          Over budget or a mail problem is not an error for the student when the result is on the dashboard. */
    /* result e-mails switched off means "the dashboard is enough". So a message the student wrote, or a result the dashboard could not take, still goes out. */
    const wrote = "note" in b && !!note; /* an older page sends the whole result as "message": that is not a message from the student */
    if (!mailOn && (wrote || !saved)) mailOn = true;
    let mailed = false;
    if (mailOn && onLink <= cap(env, "PER_LINK_PER_DAY", 60)) {
      /* the same student sending the same homework again and again does not fill the teacher's inbox: 3 e-mails a day, the dashboard keeps the latest */
      const times = savedId ? await bump(env, "rmail:" + code + ":" + savedId + ":" + today(), 2 * DAY) : 0;
      const mine = times > cap(env, "MAILS_PER_STUDENT_LINK_DAY", 3) ? 1e9 : await bump(env, "tmail:" + s.teacher_id + ":" + today(), 2 * DAY);
      if (mine <= cap(env, "TEACHER_MAILS_PER_DAY", 40) && (await bump(env, "all:" + today(), 2 * DAY)) <= cap(env, "DAILY_CAP", 100)) {
        const label = s.label ? " (" + s.label + ")" : "";
        const site = origins(env)[0] || "https://lessonfollowup.com";
        const subject = "Homework result: " + oneLine(s.title, 90) + (sc ? " " + sc.right + "/" + sc.total : "") + " · " + name;
        const text = "Homework: " + s.title + label + "\n" + resultLines(env, { name, title: b.exTitle || b.title || s.title, score: sc, secs: Number(b.secs) || 0, mistakes: b.mistakes, note, noteLabel: "Message from the student", link: String(b.link || "") }) +
          "\n\n----\nYou get this e-mail because you shared this homework on lessonfollowup.com. The student typed the name above; it is not checked." +
          "\nSee your links or switch this one off: " + site + "/teacher.html";
        try { await sendMail(env, s.t_email, subject, text); mailed = true; } catch (e) { console.log("send failed", e.message); }
      }
    }
    if (!saved && !mailed) return fail(req, env, 502, "It didn't send. Try again in a moment."); /* the result is nowhere: the student must try again */

    if (!again) await countSend(env, code, sc); /* the same try, already counted when it saved itself */
    if (DID_RE.test(String(b.did || ""))) try {
      await env.DB.prepare("INSERT INTO link_devices (code, did, opened_at, sent) VALUES (?1, ?2, ?3, 1) ON CONFLICT(code, did) DO UPDATE SET sent = 1").bind(code, String(b.did), now()).run();
    } catch (e) { /* migration 005 not run yet */ }
    let copied = false, copyError = "";
    if (b.copyTo) { const c = await sendCopy(env, req, b.copyTo, { name: b.name, title: b.exTitle || b.title || s.title, score: sc, secs: Number(b.secs) || 0, mistakes: b.mistakes, link: String(b.link || "") }); copied = c.ok; copyError = c.ok ? "" : c.error; }
    return json(req, env, { ok: true, teacher: firstName(s.t_name), copied, copyError, mailed, saved, ...(wrote && !mailed ? { noteLost: true } : {}) });
  }

  /* a visitor with no homework link asks for a copy of their own result */
  if (p === "/copy" && M === "POST") {
    const b = await body(req);
    const sc = goodScore(b.score), title = noLinks(oneLine(b.title, 150));
    if (!sc || !title) return fail(req, env, 400, "Nothing to send.");
    const ip = req.headers.get("CF-Connecting-IP") || "?";
    if (await bump(env, "cpm:" + ip + ":" + minute(), 120) > cap(env, "COPIES_PER_DEVICE_MINUTE", 3)) return fail(req, env, 429, "Too many tries. Wait a minute.");
    if (await bump(env, "cpd:" + ip + ":" + today(), 2 * DAY) > cap(env, "COPIES_PER_DEVICE_DAY", 6)) return fail(req, env, 429, "Too many copies from this device today.");
    const c = await sendCopy(env, req, b.email, { name: b.name, title, score: sc, secs: Number(b.secs) || 0, mistakes: b.mistakes, link: String(b.link || "") });
    return c.ok ? json(req, env, { ok: true }) : fail(req, env, 400, c.error);
  }

  /* Quiz Live (class game): students need no sign-in, the teacher does (checked inside) */
  { const lr = await handleLearners(req, env, p, M, { json, fail, body, bump, now, signedIn }); if (lr) return lr; }
  { const rr = await handleRoads(req, env, p, M, { json, fail, body, bump, now, EMAIL_RE }); if (rr) return rr; }
  { const gr = await handleGames(req, env, p, M, { json, fail, body, bump, signedIn, now, cap }); if (gr) return gr; }

  /* everything below needs a signed-in teacher */
  const me = await signedIn(req, env);
  if (!me) return fail(req, env, 401, "Please sign in again.");

  if (p === "/me" && M === "GET") return json(req, env, { teacher: publicTeacher(me), admin: isAdmin(env, me) });
  if (p === "/me" && M === "POST") {
    const b = await body(req);
    let mode = me.mode || null;
    if (b.mode === "private" || b.mode === "school") { mode = b.mode; await env.DB.prepare("UPDATE teachers SET mode = ?2 WHERE id = ?1").bind(me.id, mode).run(); }
    let news = me.news_ok ? 1 : 0;
    if ("news" in b) { news = b.news ? 1 : 0; await env.DB.prepare("UPDATE teachers SET news_ok = ?2, news_ok_at = ?3 WHERE id = ?1").bind(me.id, news, now()).run(); }
    let re = me.results_email === 0 ? 0 : 1;
    if ("emailResults" in b) {
      re = b.emailResults ? 1 : 0;
      try { await env.DB.prepare("UPDATE teachers SET results_email = ?2 WHERE id = ?1").bind(me.id, re).run(); }
      catch (e) { return fail(req, env, 503, "This setting is not ready yet. Try again later."); }
    }
    return json(req, env, { teacher: publicTeacher({ ...me, news_ok: news, mode, results_email: re }) });
  }
  if (p === "/me" && M === "DELETE") {
    await env.DB.batch([
      env.DB.prepare("DELETE FROM results WHERE code IN (SELECT code FROM shares WHERE teacher_id = ?1)").bind(me.id),
      env.DB.prepare("DELETE FROM practice WHERE student_id IN (SELECT id FROM students WHERE teacher_id = ?1)").bind(me.id),
      env.DB.prepare("DELETE FROM students WHERE teacher_id = ?1").bind(me.id),
      env.DB.prepare("DELETE FROM groups WHERE teacher_id = ?1").bind(me.id),
      env.DB.prepare("DELETE FROM link_devices WHERE code IN (SELECT code FROM shares WHERE teacher_id = ?1)").bind(me.id),
      env.DB.prepare("DELETE FROM teacher_use WHERE teacher_id = ?1").bind(me.id),
      env.DB.prepare("DELETE FROM shares WHERE teacher_id = ?1").bind(me.id),
      env.DB.prepare("DELETE FROM sessions WHERE teacher_id = ?1").bind(me.id),
      env.DB.prepare("DELETE FROM learners WHERE id = ?1 AND NOT EXISTS (SELECT 1 FROM learner_sessions WHERE learner_id = ?1)").bind(me.id), /* the teacher's own practice; a separate student account stays */
      env.DB.prepare("DELETE FROM teachers WHERE id = ?1").bind(me.id),
    ]);
    return json(req, env, { ok: true });
  }
  if (p === "/logout" && M === "POST") {
    const tok = (req.headers.get("Authorization") || "").slice(7);
    await env.DB.prepare("DELETE FROM sessions WHERE token_hash = ?1").bind(await sha256(tok)).run();
    return json(req, env, { ok: true });
  }

  if (p === "/shares" && M === "GET") {
    const r = await env.DB.prepare("SELECT * FROM shares WHERE teacher_id = ?1 ORDER BY created_at DESC LIMIT 1000").bind(me.id).all();
    return json(req, env, { shares: (r.results || []).map(publicShare) });
  }
  if (p === "/shares" && M === "POST") {
    const b = await body(req);
    const link = clean(b.url, 2000);
    if (!urlAllowed(env, link)) return fail(req, env, 400, "Only lessonfollowup.com pages can be shared.");
    if (await bump(env, "share:" + me.id + ":" + today(), 2 * DAY) > cap(env, "SHARES_PER_DAY", 200)) return fail(req, env, 429, "That's a lot of links for one day. Try again tomorrow.");
    const kind = b.kind === "playlist" ? "playlist" : "exercise";
    const title = oneLine(b.title, 150) || "Homework";
    const label = oneLine(b.label, 60);
    let gid = null;
    if (b.group) { const g = await env.DB.prepare("SELECT id FROM groups WHERE id = ?1 AND teacher_id = ?2").bind(String(b.group), me.id).first(); if (!g) return fail(req, env, 400, "That class does not exist."); gid = g.id; }
    let sidT = null;
    if (b.student) { const x = await env.DB.prepare("SELECT id, group_id FROM students WHERE id = ?1 AND teacher_id = ?2").bind(String(b.student), me.id).first(); if (!x) return fail(req, env, 400, "That student does not exist."); sidT = x.id; gid = null; }
    for (let i = 0; i < 5; i++) {
      const code = randomCode();
      const r = await env.DB.prepare("INSERT OR IGNORE INTO shares (code, teacher_id, kind, title, url, label, created_at, group_id, student_id) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9)")
        .bind(code, me.id, kind, title, link, label, now(), gid, sidT).run();
      if (r.meta && r.meta.changes === 1) {
        const s = await env.DB.prepare("SELECT * FROM shares WHERE code = ?1").bind(code).first();
        return json(req, env, { share: publicShare(s) });
      }
    }
    return fail(req, env, 500, "Could not make a link. Try again.");
  }
  m = p.match(/^\/shares\/([a-z0-9]{8})$/);
  if (m && M === "POST") {
    const b = await body(req);
    if ("group" in b || "student" in b) {
      let gid = null, sidT = null;
      if (b.student) { const x = await env.DB.prepare("SELECT id FROM students WHERE id = ?1 AND teacher_id = ?2").bind(String(b.student), me.id).first(); if (!x) return fail(req, env, 400, "That student does not exist."); sidT = x.id; }
      else if (b.group) { const g = await env.DB.prepare("SELECT id FROM groups WHERE id = ?1 AND teacher_id = ?2").bind(String(b.group), me.id).first(); if (!g) return fail(req, env, 400, "That class does not exist."); gid = g.id; }
      const r2 = await env.DB.prepare("UPDATE shares SET group_id = ?3, student_id = ?4 WHERE code = ?1 AND teacher_id = ?2").bind(m[1], me.id, gid, sidT).run();
      if (!r2.meta || r2.meta.changes !== 1) return fail(req, env, 404, "Link not found.");
    }
    if ("active" in b) {
      const r = await env.DB.prepare("UPDATE shares SET active = ?3 WHERE code = ?1 AND teacher_id = ?2").bind(m[1], me.id, b.active ? 1 : 0).run();
      if (!r.meta || r.meta.changes !== 1) return fail(req, env, 404, "Link not found.");
    }
    return json(req, env, { share: publicShare(await env.DB.prepare("SELECT * FROM shares WHERE code = ?1").bind(m[1]).first()) });
  }

  /* ---- classes / groups ---- */
  if (p === "/groups" && M === "GET") {
    const r = await env.DB.prepare("SELECT g.id, g.name, (SELECT COUNT(*) FROM students x WHERE x.group_id = g.id) AS n FROM groups g WHERE g.teacher_id = ?1 ORDER BY g.name COLLATE NOCASE").bind(me.id).all();
    return json(req, env, { groups: r.results || [] });
  }
  if (p === "/groups" && M === "POST") {
    const b = await body(req), name = oneLine(b.name, 60);
    if (!name) return fail(req, env, 400, "Give the class a name.");
    const c = await env.DB.prepare("SELECT COUNT(*) AS c FROM groups WHERE teacher_id = ?1").bind(me.id).first();
    if (c && c.c >= 100) return fail(req, env, 400, "That is a lot of classes (100).");
    const id = newId();
    await env.DB.prepare("INSERT INTO groups (id, teacher_id, name, created_at) VALUES (?1, ?2, ?3, ?4)").bind(id, me.id, name, now()).run();
    return json(req, env, { group: { id, name, n: 0 } });
  }
  m = p.match(/^\/groups\/([a-z0-9]{10})$/);
  if (m && M === "POST") {
    const b = await body(req), name = oneLine(b.name, 60);
    if (b.remove === true) { /* only the group goes: its students stay, without a group, and its homework links are switched off */
      const g = await env.DB.prepare("SELECT id FROM groups WHERE id = ?1 AND teacher_id = ?2").bind(m[1], me.id).first();
      if (!g) return fail(req, env, 404, "Class not found.");
      await env.DB.batch([
        env.DB.prepare("UPDATE students SET group_id = NULL WHERE group_id = ?1").bind(g.id),
        env.DB.prepare("UPDATE shares SET group_id = NULL, active = 0 WHERE group_id = ?1").bind(g.id),
        env.DB.prepare("DELETE FROM groups WHERE id = ?1").bind(g.id),
      ]);
      return json(req, env, { ok: true });
    }
    if (!name) return fail(req, env, 400, "Give the class a name.");
    const r = await env.DB.prepare("UPDATE groups SET name = ?3 WHERE id = ?1 AND teacher_id = ?2").bind(m[1], me.id, name).run();
    if (!r.meta || r.meta.changes !== 1) return fail(req, env, 404, "Class not found.");
    return json(req, env, { ok: true });
  }
  if (m && M === "DELETE") {
    const g = await env.DB.prepare("SELECT id FROM groups WHERE id = ?1 AND teacher_id = ?2").bind(m[1], me.id).first();
    if (!g) return fail(req, env, 404, "Class not found.");
    await env.DB.batch([
      env.DB.prepare("UPDATE shares SET student_id = NULL, active = 0 WHERE student_id IN (SELECT id FROM students WHERE group_id = ?1)").bind(g.id), /* links made for one of its students */
      env.DB.prepare("DELETE FROM results WHERE student_id IN (SELECT id FROM students WHERE group_id = ?1)").bind(g.id),
      env.DB.prepare("DELETE FROM practice WHERE student_id IN (SELECT id FROM students WHERE group_id = ?1)").bind(g.id),
      env.DB.prepare("DELETE FROM students WHERE group_id = ?1").bind(g.id),
      env.DB.prepare("UPDATE shares SET group_id = NULL, active = 0 WHERE group_id = ?1").bind(g.id), /* its links are switched off, not turned into open links */
      env.DB.prepare("DELETE FROM groups WHERE id = ?1").bind(g.id),
    ]);
    return json(req, env, { ok: true });
  }

  /* ---- students ---- */
  if (p === "/students" && M === "GET") {
    const g = url.searchParams.get("group");
    const q = g === "none" ? " AND s.group_id IS NULL" : g ? " AND s.group_id = ?2" : "";
    const st = env.DB.prepare("SELECT s.id, s.name, s.nick, s.note, s.group_id, (SELECT COUNT(*) FROM results r WHERE r.student_id = s.id) AS done, (SELECT MAX(at) FROM results r WHERE r.student_id = s.id) AS last_at " +
      "FROM students s WHERE s.teacher_id = ?1" + q + " ORDER BY s.name COLLATE NOCASE LIMIT 1600");
    const r = await (g && g !== "none" ? st.bind(me.id, g) : st.bind(me.id)).all();
    return json(req, env, { students: byName(r.results) });
  }
  if (p === "/students" && M === "POST") {
    const b = await body(req);
    let gid = null;
    if (b.group) { const g = await env.DB.prepare("SELECT id FROM groups WHERE id = ?1 AND teacher_id = ?2").bind(String(b.group), me.id).first(); if (!g) return fail(req, env, 400, "That class does not exist."); gid = g.id; }
    if (!b.group && b.groupName) gid = await groupByName(env, me.id, b.groupName);
    const nick = oneLine(b.nick, 60), note = clean(b.note, 500);
    /* two pupils with the same name (it happens in every class) are both kept: the second becomes "Jan Novák (2)".
       A pasted list (b.names) may be last month's list plus one new name: whoever is already in that class is left as they are. */
    const seen = new Map(), numbered = (n, c) => (c > 1 ? oneLine(n, 54) + " (" + c + ")" : n);
    const typed = String(b.names || b.name || "").split(/[\r\n;]+/).map((x) => oneLine(x, 60)).filter(Boolean);
    if (typed.length > 600) return fail(req, env, 400, "That is " + typed.length + " names. Please add at most 600 at a time.");
    const have = new Set((((await env.DB.prepare("SELECT name FROM students WHERE teacher_id = ?1 AND group_id IS ?2").bind(me.id, gid).all()).results) || []).map((x) => low(x.name)));
    let names = typed.map((n) => { const k = low(n), c = (seen.get(k) || 0) + 1; seen.set(k, c); return numbered(n, c); }), already = 0;
    if (b.names) { const fresh = names.filter((n) => !have.has(low(n))); already = names.length - fresh.length; names = fresh; if (!names.length && already) return json(req, env, { added: 0, already }); }
    else names = names.map((n) => { let c = 1; while (have.has(low(numbered(n, c)))) c++; return numbered(n, c); });
    if (!names.length) return fail(req, env, 400, "Type at least one name.");
    const c = await env.DB.prepare("SELECT COUNT(*) AS c FROM students WHERE teacher_id = ?1").bind(me.id).first();
    if ((c ? c.c : 0) + names.length > 1500) return fail(req, env, 400, "That is too many students (1500 in total).");
    const email = names.length === 1 ? cleanEmail(b.email) : "";
    if (email === null) return fail(req, env, 400, "That e-mail address does not look right.");
    /* one statement for the whole list, however long (the database allows only so many per request) */
    const rows = names.map((n) => ({ id: newId(), n })), t = now(), single = names.length === 1;
    const ids = rows.map((x) => x.id);
    try {
      await env.DB.prepare("INSERT INTO students (id, teacher_id, group_id, name, created_at, nick, note" + (email ? ", email" : "") + ") SELECT json_extract(value, '$.id'), ?2, ?3, json_extract(value, '$.n'), ?4, ?5, ?6" + (email ? ", ?7" : "") + " FROM json_each(?1)")
        .bind(JSON.stringify(rows), me.id, gid, t, single ? nick : "", single ? note : "", ...(email ? [email] : [])).run();
    } catch (e) { if (!email) throw e; return fail(req, env, 503, "E-mail addresses are not ready yet. Try again in a few minutes."); } /* migration 011 */
    if (gid) await env.DB.prepare("UPDATE students SET group_at = ?3 WHERE group_id = ?1 AND created_at = ?2 AND group_at IS NULL").bind(gid, t, t).run().catch(() => {}); /* migration 014 not run yet: ignored */
    return json(req, env, { added: names.length, already, id: names.length === 1 ? ids[0] : undefined });
  }
  m = p.match(/^\/students\/([a-z0-9]{10})\/link$/);
  if (m && M === "POST") {
    const b = await body(req);
    const cur = await env.DB.prepare("SELECT id FROM students WHERE id = ?1 AND teacher_id = ?2").bind(m[1], me.id).first();
    if (!cur) return fail(req, env, 404, "Student not found.");
    try {
      let row = await env.DB.prepare("SELECT token FROM students WHERE id = ?1").bind(m[1]).first();
      let token = row && row.token;
      if (!token || b.reset) { token = randomCode(20); await env.DB.prepare("UPDATE students SET token = ?3 WHERE id = ?1 AND teacher_id = ?2").bind(m[1], me.id, token).run(); }
      return json(req, env, { token });
    } catch (e) { return fail(req, env, 503, "Student pages are not ready yet. Try again in a few minutes."); } /* migration 012 */
  }
  m = p.match(/^\/students\/([a-z0-9]{10})$/);
  if (m && M === "POST") {
    const b = await body(req);
    const cur = await env.DB.prepare("SELECT * FROM students WHERE id = ?1 AND teacher_id = ?2").bind(m[1], me.id).first();
    if (!cur) return fail(req, env, 404, "Student not found.");
    let gid = cur.group_id;
    if ("group" in b) { gid = null; if (b.group) { const g = await env.DB.prepare("SELECT id FROM groups WHERE id = ?1 AND teacher_id = ?2").bind(String(b.group), me.id).first(); if (!g) return fail(req, env, 400, "That class does not exist."); gid = g.id; } }
    if ("groupName" in b) gid = b.groupName ? await groupByName(env, me.id, b.groupName) : null;
    const name = "name" in b ? oneLine(b.name, 60) || cur.name : cur.name;
    const nick = "nick" in b ? oneLine(b.nick, 60) : (cur.nick || ""), note = "note" in b ? clean(b.note, 500) : (cur.note || "");
    await env.DB.prepare("UPDATE students SET name = ?3, group_id = ?4, nick = ?5, note = ?6 WHERE id = ?1 AND teacher_id = ?2").bind(m[1], me.id, name, gid, nick, note).run();
    if (gid !== cur.group_id) await markJoined(env, m[1]); /* moved to another class: only that class's homework from now on */
    if ("email" in b) {
      const email = cleanEmail(b.email);
      if (email === null) return fail(req, env, 400, "That e-mail address does not look right.");
      try { await env.DB.prepare("UPDATE students SET email = ?3 WHERE id = ?1 AND teacher_id = ?2").bind(m[1], me.id, email).run(); } catch (e) { return fail(req, env, 503, "E-mail addresses are not ready yet. Try again in a few minutes."); } /* migration 011 */
    }
    return json(req, env, { ok: true });
  }
  if (m && M === "DELETE") {
    await env.DB.batch([
      env.DB.prepare("DELETE FROM results WHERE student_id = ?1 AND student_id IN (SELECT id FROM students WHERE teacher_id = ?2)").bind(m[1], me.id),
      env.DB.prepare("UPDATE shares SET student_id = NULL, active = 0 WHERE student_id = ?1 AND teacher_id = ?2").bind(m[1], me.id), /* links made only for them are switched off, not turned into open links */
      env.DB.prepare("DELETE FROM practice WHERE student_id = ?1 AND student_id IN (SELECT id FROM students WHERE teacher_id = ?2)").bind(m[1], me.id),
      env.DB.prepare("DELETE FROM students WHERE id = ?1 AND teacher_id = ?2").bind(m[1], me.id),
    ]);
    return json(req, env, { ok: true });
  }
  /* merge: all results of one student move to another (for "Honza" and "Jan"), then the first is removed */
  m = p.match(/^\/students\/([a-z0-9]{10})\/merge$/);
  if (m && M === "POST") {
    const b = await body(req), to = String(b.into || "");
    const a = await env.DB.prepare("SELECT * FROM students WHERE id = ?1 AND teacher_id = ?2").bind(m[1], me.id).first();
    const z = await env.DB.prepare("SELECT * FROM students WHERE id = ?1 AND teacher_id = ?2").bind(to, me.id).first();
    if (!a || !z || a.id === z.id) return fail(req, env, 400, "Pick two different students.");
    /* what only the removed entry has is kept: class, nickname, e-mail, private page. Two notes are put together. */
    const keep = [];
    for (const k of ["group_id", "nick", "email", "token"]) if (a[k] && !z[k]) keep.push([k, a[k]]);
    if (a.group_id && !z.group_id && a.group_at) keep.push(["group_at", a.group_at]);
    if (a.note && a.note !== z.note) keep.push(["note", z.note ? (z.note + "\n" + a.note).slice(0, 500) : a.note]);
    await env.DB.batch([
      /* both did the same homework: the newer result stays */
      env.DB.prepare("DELETE FROM results WHERE student_id = ?2 AND EXISTS (SELECT 1 FROM results r WHERE r.code = results.code AND r.student_id = ?1 AND r.at > results.at)").bind(a.id, z.id),
      env.DB.prepare("DELETE FROM results WHERE student_id = ?1 AND code IN (SELECT code FROM results WHERE student_id = ?2)").bind(a.id, z.id),
      env.DB.prepare("UPDATE results SET student_id = ?2 WHERE student_id = ?1").bind(a.id, z.id),
      env.DB.prepare("UPDATE OR IGNORE practice SET student_id = ?2 WHERE student_id = ?1").bind(a.id, z.id),
      env.DB.prepare("DELETE FROM practice WHERE student_id = ?1").bind(a.id),
      env.DB.prepare("UPDATE shares SET student_id = ?2 WHERE student_id = ?1 AND teacher_id = ?3").bind(a.id, z.id, me.id), /* links they already have keep working */
      env.DB.prepare("DELETE FROM students WHERE id = ?1").bind(a.id),
      ...keep.map(([k, v]) => env.DB.prepare("UPDATE students SET " + k + " = ?2 WHERE id = ?1").bind(z.id, v)),
    ]);
    return json(req, env, { ok: true });
  }
  m = p.match(/^\/students\/([a-z0-9]{10})\/results$/);
  if (m && M === "GET") {
    let st; try { st = await env.DB.prepare("SELECT id, name, group_id, group_at FROM students WHERE id = ?1 AND teacher_id = ?2").bind(m[1], me.id).first(); } catch (e) { st = await env.DB.prepare("SELECT id, name, group_id FROM students WHERE id = ?1 AND teacher_id = ?2").bind(m[1], me.id).first(); }
    if (!st) return fail(req, env, 404, "Student not found.");
    const q1 = "SELECT r.code, s.kind, s.title, s.label, s.url, r.right_n, r.total, r.wrong, r.mistakes, r.secs, r.attempts, r.at#P FROM results r JOIN shares s ON s.code = r.code WHERE r.student_id = ?1 AND s.teacher_id = ?2 ORDER BY r.at DESC LIMIT 200";
    let r; try { r = await env.DB.prepare(q1.replace("#P", ", r.parts")).bind(st.id, me.id).all(); } catch (e) { r = await env.DB.prepare(q1.replace("#P", "")).bind(st.id, me.id).all(); } /* parts = migration 010 */
    const gv0 = await env.DB.prepare("SELECT code, title, url, created_at, student_id, group_id, active FROM shares WHERE teacher_id = ?1 AND (student_id = ?2 OR (student_id IS NULL AND group_id = ?3) OR code IN (SELECT code FROM results WHERE student_id = ?2)) ORDER BY created_at DESC LIMIT 120").bind(me.id, st.id, st.group_id || "-").all();
    const didCodes = new Set(((await env.DB.prepare("SELECT code FROM results WHERE student_id = ?1").bind(st.id).all()).results || []).map((x) => x.code));
    const gv = { results: (gv0.results || []).filter((x) => didCodes.has(x.code) || (x.active && x.created_at >= oldest(env) && (x.student_id || inGroupAt(st, x)))).slice(0, 100) };
    let own = []; try { own = ((await env.DB.prepare("SELECT ex, day FROM practice WHERE student_id = ?1 ORDER BY day DESC, at DESC, ex LIMIT 500").bind(st.id).all()).results) || []; } catch (e) { /* migration 017 not run yet */ }
    return json(req, env, { student: st, own, given: gv.results || [], results: (r.results || []).map((x) => { const o = readParts(x.parts), q = progressOf(x, x); const parts = Object.keys(o).length ? Object.keys(o).map((k) => ({ ex: k, ...o[k] })).sort((a, b) => a.at - b.at) : null; const { parts: _p, ...rest } = x; return { ...rest, right_n: q.right, total: q.total, wrong: q.total - q.right, have: q.have, need: q.need, mistakes: safeList(x.mistakes), parts }; }) });
  }

  /* ---- private mode: one big table. Every student with note and group, and for one homework link who got it, who did it, who did not ---- */
  if (p === "/overview" && M === "GET") {
    const shs = ((await env.DB.prepare("SELECT * FROM shares WHERE teacher_id = ?1 ORDER BY created_at DESC LIMIT 500").bind(me.id).all()).results) || [];
    const code = String(url.searchParams.get("code") || "");
    const sh = code === "none" ? null : (shs.find((x) => x.code === code) || shs[0] || null);
    const sq = "SELECT s.id, s.name, s.nick, s.note#E, s.group_id, (SELECT COUNT(*) FROM results r WHERE r.student_id = s.id) AS done, (SELECT MAX(at) FROM results r WHERE r.student_id = s.id) AS last_at FROM students s WHERE s.teacher_id = ?1 ORDER BY s.name COLLATE NOCASE LIMIT 1600";
    let studs; /* email = migration 011, group_at = migration 014 */
    try { studs = ((await env.DB.prepare(sq.replace("#E", ", s.email, s.group_at")).bind(me.id).all()).results) || []; }
    catch (e) { try { studs = ((await env.DB.prepare(sq.replace("#E", ", s.email")).bind(me.id).all()).results) || []; } catch (e2) { studs = ((await env.DB.prepare(sq.replace("#E", "")).bind(me.id).all()).results) || []; } }
    byName(studs);
    const groups = byName((await env.DB.prepare("SELECT g.id, g.name, (SELECT COUNT(*) FROM students x WHERE x.group_id = g.id) AS n FROM groups g WHERE g.teacher_id = ?1").bind(me.id).all()).results);
    let res = new Map(), missed = [];
    if (sh) {
      const rr = ((await env.DB.prepare("SELECT * FROM results WHERE code = ?1").bind(sh.code).all()).results) || [];
      res = new Map(rr.map((x) => [x.student_id, x]));
      const cnt = new Map();
      for (const x of rr) for (const q of safeList(x.mistakes)) cnt.set(q, (cnt.get(q) || 0) + 1);
      missed = [...cnt.entries()].sort((a, b) => b[1] - a[1]).slice(0, 8).map(([q, n]) => ({ q, n }));
    }
    /* the newest 5 homeworks become columns: for each student, were they given it and did they do it */
    const weekAgo = now() - 7 * DAY;
    const cols = shs.filter((x, i) => i < 5 || x.created_at >= weekAgo); /* newest 5, plus everything from the last 7 days (the table shows "homework for this week"): 40 students with 3 exercises each is 120 links */
    const cres = new Map();
    if (cols.length) {
      const rr = ((await env.DB.prepare("SELECT * FROM results WHERE code IN (SELECT value FROM json_each(?1))").bind(JSON.stringify(cols.map((c) => c.code))).all()).results) || [];
      for (const x of rr) cres.set(x.code + "|" + x.student_id, x);
    }
    const given = (c, x) => !!c.active && (c.student_id ? c.student_id === x.id : c.group_id ? c.group_id === x.group_id && inGroupAt(x, c) : false);
    const stat = (c, r) => { const q = progressOf(c, r); return { right: q.right, total: q.total, at: r.at, have: q.have, need: q.need }; };
    /* owes = homework of the last 90 days (results are kept that long) this student has not finished, so the filter "Homework not done" also finds older ones */
    const kept = shs.filter((c) => c.active && c.created_at >= now() - 90 * DAY && (c.student_id || c.group_id)), fin = new Set(), byG = new Map(), byS = new Map();
    for (const c of kept) { const m2 = c.student_id ? byS : byG, k = c.student_id || c.group_id; if (!m2.has(k)) m2.set(k, []); m2.get(k).push(c); }
    if (kept.length) {
      const byCode = new Map(kept.map((c) => [c.code, c]));
      const rr = ((await env.DB.prepare("SELECT * FROM results WHERE code IN (SELECT value FROM json_each(?1))").bind(JSON.stringify(kept.map((c) => c.code))).all()).results) || [];
      for (const x of rr) if (progressOf(byCode.get(x.code), x).all) fin.add(x.code + "|" + x.student_id);
    }
    const owes = (x) => (byS.get(x.id) || []).concat(byG.get(x.group_id) || []).filter((c) => given(c, x) && !fin.has(c.code + "|" + x.id)).length;
    /* every exercise a student finished in the last 90 days: ex = all, exWeek = the last 7 days, own = without a homework link. A playlist counts each exercise in it. */
    const count = new Map(), add = (id, at, own, n = 1) => { const c = count.get(id) || { ex: 0, exWeek: 0, own: 0, last: 0 }; c.ex += n; if (at >= weekAgo) c.exWeek += n; if (own) c.own += n; c.last = Math.max(c.last, at); count.set(id, c); };
    for (const x of ((await env.DB.prepare("SELECT r.* FROM results r JOIN students s ON s.id = r.student_id WHERE s.teacher_id = ?1").bind(me.id).all()).results) || []) { const q = Object.values(readParts(x.parts)); if (q.length) q.forEach((k) => add(x.student_id, k.at || x.at, false)); else add(x.student_id, x.at, false); }
    try {
      for (const x of ((await env.DB.prepare("SELECT p.student_id, COUNT(*) AS n, SUM(p.at >= ?2) AS w, MAX(p.at) AS last FROM practice p JOIN students s ON s.id = p.student_id WHERE s.teacher_id = ?1 GROUP BY p.student_id").bind(me.id, weekAgo).all()).results) || []) { add(x.student_id, 0, true, x.n); const c = count.get(x.student_id); c.exWeek += x.w || 0; c.last = Math.max(c.last, x.last || 0); }
    } catch (e) { /* migration 017 not run yet */ }
    const rows = studs.map((x) => {
      const r = res.get(x.id), c = count.get(x.id) || { ex: 0, exWeek: 0, own: 0, last: 0 };
      const assigned = !!sh && given(sh, x);
      const cells = {};
      for (const c of cols) { const q = cres.get(c.code + "|" + x.id), g = given(c, x); if (q || g) cells[c.code] = { assigned: g, status: q ? stat(c, q) : null }; } /* only what this student has something to do with */
      return { ...x, assigned, done: x.done, ex: c.ex, exWeek: c.exWeek, own: c.own, last_at: c.last || x.last_at, owes: owes(x), cells, status: r ? { ...stat(sh, r), secs: r.secs, attempts: r.attempts, mistakes: safeList(r.mistakes) } : null };
    });
    return json(req, env, { students: rows, groups, shares: shs.map((x) => publicShare(x)), cols: cols.map((x) => publicShare(x)), share: sh ? publicShare(sh) : null, missed });
  }

  /* ---- the morning view: one homework link, who did it, who did not, what was missed ---- */
  if (p === "/board" && M === "GET") {
    const code = String(url.searchParams.get("code") || "");
    const sh = await env.DB.prepare("SELECT * FROM shares WHERE code = ?1 AND teacher_id = ?2").bind(code, me.id).first();
    if (!sh) return fail(req, env, 404, "Link not found.");
    const res = ((await env.DB.prepare("SELECT * FROM results WHERE code = ?1").bind(code).all()).results) || [];
    const by = new Map(res.map((x) => [x.student_id, x]));
    let ppl;
    if (sh.group_id) ppl = (((await env.DB.prepare("SELECT * FROM students WHERE group_id = ?1 AND teacher_id = ?2 ORDER BY name COLLATE NOCASE").bind(sh.group_id, me.id).all()).results) || []).filter((x) => by.has(x.id) || inGroupAt(x, sh)); /* not somebody who joined later */
    else if (sh.student_id) ppl = ((await env.DB.prepare("SELECT id, name FROM students WHERE id = ?1 AND teacher_id = ?2").bind(sh.student_id, me.id).all()).results) || [];
    else ppl = [];
    const seen = new Set(ppl.map((x) => x.id));
    const extra = res.filter((x) => !seen.has(x.student_id)).map((x) => x.student_id);
    if (extra.length) {
      const q = ((await env.DB.prepare("SELECT id, name FROM students WHERE teacher_id = ?1 AND id IN (SELECT value FROM json_each(?2)) ORDER BY name COLLATE NOCASE").bind(me.id, JSON.stringify(extra)).all()).results) || [];
      ppl = ppl.concat(q.map((x) => ({ ...x, outside: !!sh.group_id })));
    }
    const missed = new Map();
    const rows = ppl.map((x) => {
      const r = by.get(x.id), q = progressOf(sh, r);
      /* every mistake counts, also from the earlier exercises of a playlist */
      const all = r ? Object.values(readParts(r.parts)).flatMap((k) => safeArr(k.m)) : [], mist = r ? (all.length ? all : safeList(r.mistakes)) : [];
      for (const w of new Set(mist)) missed.set(w, (missed.get(w) || 0) + 1);
      return { id: x.id, name: x.name, outside: !!x.outside, done: !!q && q.all, started: !!q && !q.all, have: q ? q.have : 0, need: q ? q.need : (shareExercises(sh) || [1]).length, right: q ? q.right : null, total: q ? q.total : null, wrong: q ? q.total - q.right : null, secs: r ? r.secs : null, attempts: r ? r.attempts : 0, at: r ? r.at : null, mistakes: mist };
    });
    const top = [...missed.entries()].sort((a, b) => b[1] - a[1]).slice(0, 10).map(([q, n]) => ({ q, n }));
    return json(req, env, { share: publicShare(sh), group: sh.group_id || null, rows, done: rows.filter((r) => r.done).length, total: rows.length, missed: top, ...(sh.created_at < oldest(env) ? { old: true } : {}) });
  }

  if (p === "/admin/visits" && M === "GET") {
    if (!isAdmin(env, me)) return fail(req, env, 403, "Only for the site owner.");
    const [status, data] = await visits(env);
    return json(req, env, data, status);
  }

  if (p === "/admin/stats" && M === "GET") {
    if (!isAdmin(env, me)) return fail(req, env, 403, "Only for the site owner.");
    const r = await env.DB.prepare(
      "SELECT t.email, t.name, t.created_at, t.last_login_at, t.news_ok, COUNT(s.code) AS shares, COALESCE(SUM(s.sends), 0) AS sends, COALESCE(SUM(s.opens), 0) AS opens, " +
      "COUNT(DISTINCT CASE WHEN s.sends > 0 THEN s.code END) AS shares_used, MAX(s.created_at) AS last_share " +
      "FROM teachers t LEFT JOIN shares s ON s.teacher_id = t.id GROUP BY t.id ORDER BY last_share DESC NULLS LAST, t.created_at DESC").all();
    const teachers = r.results || [];
    /* accurate extras (migration 005): students who opened and who sent, per teacher; the teacher's own practice */
    try {
      const byT = {};
      const d = await env.DB.prepare("SELECT t.email, COUNT(l.did) AS students_opened, COALESCE(SUM(l.sent), 0) AS students_sent FROM teachers t JOIN shares s ON s.teacher_id = t.id JOIN link_devices l ON l.code = s.code GROUP BY t.id").all();
      for (const x of d.results || []) byT[x.email] = x;
      const week = new Date(nowMs() - 6 * DAY * 1000).toISOString().slice(0, 10);
      const u = await env.DB.prepare("SELECT t.email, COALESCE(SUM(u.opens), 0) AS own_opens, COALESCE(SUM(u.done), 0) AS own_done, COALESCE(SUM(CASE WHEN u.day >= ?1 THEN u.opens ELSE 0 END), 0) AS own_opens_7d, MAX(u.day) AS own_last FROM teachers t JOIN teacher_use u ON u.teacher_id = t.id GROUP BY t.id").bind(week).all();
      for (const x of u.results || []) byT[x.email] = Object.assign(byT[x.email] || {}, x);
      for (const t of teachers) Object.assign(t, { students_opened: 0, students_sent: 0, own_opens: 0, own_done: 0, own_opens_7d: 0, own_last: null }, byT[t.email] || {});
    } catch (e) { /* migration 005 not run yet */ }
    return json(req, env, { teachers, tracked: teachers.length > 0 && "students_opened" in teachers[0] });
  }

  return fail(req, env, 404, "Not found");
}

export default {
  async fetch(req, env) {
    if (env.DEV_CLOCK === "1") { const v = Number(req.headers.get("X-Dev-Now")); if (Number.isFinite(v) && v > 0) clockOffset = v - Date.now(); }
    if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: cors(req, env) });
    try { return await route(req, env); }
    catch (e) { console.log("error", e && e.stack); return fail(req, env, 500, "Something went wrong. Try again."); }
  },
  /* once a day: forget old rate-limit counters and expired sign-ins */
  async scheduled(ev, env) {
    if (ev.cron === env.ROAD_CRON) { await sendRoadMails(env, { now, cap, origins, sendMail, self: (e) => e.SELF_URL || "" }); return; } /* in the morning: the e-mails of the learning roads */
    await env.DB.batch([
      env.DB.prepare("DELETE FROM counters WHERE exp < ?1").bind(now()),
      env.DB.prepare("DELETE FROM sessions WHERE expires_at < ?1").bind(now()),
      ...forgetOldGames(env, now()),
      ...forgetOldLearnerSessions(env, now()),
      ...forgetRoadMails(env, now()),
      /* students' results are kept 90 days, then forgotten (the names stay on the teacher's list until they delete them) */
      env.DB.prepare("DELETE FROM results WHERE at < ?1").bind(now() - cap(env, "RESULT_DAYS", 90) * DAY),
      env.DB.prepare("DELETE FROM practice WHERE at < ?1").bind(now() - cap(env, "RESULT_DAYS", 90) * DAY),
    ]);
  },
};
