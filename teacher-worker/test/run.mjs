/* Full local test of the teacher server: starts it with a local database and a fake
   Google key, signs in, makes a homework link, sends results as a student, checks limits.
   No internet, no real e-mails (they go to the local "outbox" table).
   Run:  npm test */
import { spawn, execFileSync } from "node:child_process";
import { generateKeyPairSync, createSign } from "node:crypto";
import { writeFileSync, rmSync } from "node:fs";
import assert from "node:assert/strict";
import { createServer } from "node:http";

const PORT = 8788, BASE = `http://127.0.0.1:${PORT}`, ORIGIN = "http://localhost:8000";
const CLIENT = "test-client.apps.googleusercontent.com";
const dir = new URL("..", import.meta.url).pathname;
const wr = (args) => execFileSync("npx", ["wrangler", ...args], { cwd: dir, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });

/* fake Google key + tokens */
const { publicKey, privateKey } = generateKeyPairSync("rsa", { modulusLength: 2048 });
const jwk = { ...publicKey.export({ format: "jwk" }), kid: "test1", alg: "RS256", use: "sig" };
const b64u = (o) => Buffer.from(typeof o === "string" ? o : JSON.stringify(o)).toString("base64url");
function idToken(claims) {
  const h = b64u({ alg: "RS256", kid: "test1", typ: "JWT" });
  const t = Math.floor(Date.now() / 1000);
  const p = b64u({ iss: "https://accounts.google.com", aud: CLIENT, exp: t + 3600, iat: t, email_verified: true, ...claims });
  const s = createSign("RSA-SHA256").update(h + "." + p).sign(privateKey).toString("base64url");
  return h + "." + p + "." + s;
}

/* a fake GoatCounter: two pages of paths, referrers and screen sizes */
const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Prague" }).format(new Date());
const hit = (id, path, n) => ({ path_id: id, path, title: path, count: n, stats: [{ day: today, daily: n }] });
const gc = createServer((req, res) => {
  const u = new URL(req.url, "http://x");
  if (req.headers.authorization !== "Bearer test-key") { res.writeHead(401); return res.end(); }
  const body = u.pathname.endsWith("/stats/hits")
    ? (u.searchParams.get("exclude_paths") ? { hits: [hit(3, "done/time-quiz", 2)], more: false } : { hits: [hit(1, "/practice/e/time-quiz.html", 4), hit(2, "/practice/play.html?e=time-quiz", 1)], more: true })
    : { stats: [{ name: u.pathname.endsWith("sizes") ? "Phones" : "Google", count: 3 }] };
  res.writeHead(200, { "Content-Type": "application/json" }); res.end(JSON.stringify(body));
}).listen(PORT + 10, "127.0.0.1");
gc.unref();

rmSync(dir + ".wrangler/state", { recursive: true, force: true });
writeFileSync(dir + ".dev.vars", [
  `DEV_JWKS=${Buffer.from(JSON.stringify({ keys: [jwk] })).toString("base64")}`,
  "DEV_OUTBOX=1",
  `GOOGLE_CLIENT_ID=${CLIENT}`,
  `ALLOWED_ORIGINS=${ORIGIN},https://lessonfollowup.com`,
  "ADMIN_EMAILS=owner@example.com",
  "GAME_READY_MS=0",
  "GOATCOUNTER_TOKEN=test-key",
  `GOATCOUNTER_URL=http://127.0.0.1:${PORT + 10}`,
  "GOATCOUNTER_GAP_MS=0",
  "NOTIFY_EMAIL=owner@example.com",
  "PER_LINK_PER_DAY=4", "SAVES_PER_LINK_DAY=4",
  "PER_DEVICE_PER_MINUTE=50",
  "COPIES_PER_DEVICE_MINUTE=50",
].join("\n") + "\n");
wr(["d1", "execute", "lessonfollowup-teachers", "--local", "--file=schema.sql"]);

const srv = spawn("npx", ["wrangler", "dev", "--local", "--port", String(PORT), "--ip", "127.0.0.1"], { cwd: dir, stdio: ["ignore", "pipe", "pipe"], detached: true });
let log = ""; srv.stdout.on("data", (d) => (log += d)); srv.stderr.on("data", (d) => (log += d));
const stop = () => { try { process.kill(-srv.pid, "SIGTERM"); } catch {} }; /* the whole group, so the local server does not keep running */
process.on("exit", stop);

async function call(path, { method = "GET", token, body, origin = ORIGIN, ip } = {}) {
  const h = { Origin: origin }; if (ip) h["CF-Connecting-IP"] = ip; /* sign-ins are limited per minute and address */
  if (token) h.Authorization = "Bearer " + token;
  if (body) h["Content-Type"] = "application/json";
  const r = await fetch(BASE + path, { method, headers: h, body: body ? JSON.stringify(body) : undefined });
  return { status: r.status, cors: r.headers.get("access-control-allow-origin"), data: await r.json().catch(() => null) };
}
const outbox = () => JSON.parse(wr(["d1", "execute", "lessonfollowup-teachers", "--local", "--json", "--command", "SELECT to_addr, subject, body FROM outbox ORDER BY id"]))[0].results;

let passed = 0;
const ok = (name) => { passed++; console.log("  ✓ " + name); };

try {
  for (let i = 0; ; i++) { try { await fetch(BASE + "/"); break; } catch { if (i > 60) throw new Error("server did not start\n" + log); await new Promise((r) => setTimeout(r, 500)); } }

  let r = await call("/auth/google", { method: "POST", body: { credential: idToken({ sub: "111", email: "Jana@Example.com", name: "Jana Nováková" }), news: true } });
  assert.equal(r.status, 200, JSON.stringify(r.data)); assert.equal(r.cors, ORIGIN);
  const tok = r.data.token; assert.match(tok, /^[a-f0-9]{64}$/); assert.equal(r.data.teacher.email, "jana@example.com"); assert.equal(r.data.teacher.news, true); assert.equal(r.data.admin, false);
  ok("teacher signs in with Google (e-mail lower-cased, news consent saved)");

  r = await call("/auth/google", { method: "POST", body: { credential: idToken({ sub: "111", email: "x@y.z", aud: "someone-else" }) } });
  assert.equal(r.status, 401); ok("token made for another app is refused");
  const bad = idToken({ sub: "111", email: "a@b.c" }).replace(/\.[^.]+$/, ".AAAA");
  r = await call("/auth/google", { method: "POST", body: { credential: bad } }); assert.equal(r.status, 401); ok("forged signature is refused");
  r = await call("/auth/google", { method: "POST", body: { credential: idToken({ sub: "111", email: "a@b.c", exp: 1000 }) } }); assert.equal(r.status, 401); ok("expired token is refused");
  r = await call("/auth/google", { method: "POST", body: { credential: idToken({ sub: "111", email: "a@b.c", email_verified: false }) } }); assert.equal(r.status, 401); ok("unverified e-mail is refused");

  r = await call("/me", { token: tok }); assert.equal(r.status, 200); assert.equal(r.data.teacher.name, "Jana Nováková"); ok("/me knows the teacher");
  r = await call("/me"); assert.equal(r.status, 401); ok("/me without sign-in is refused");
  r = await call("/me", { method: "POST", token: tok, body: { news: false } }); assert.equal(r.data.teacher.news, false); ok("teacher can untick news");

  r = await call("/shares", { method: "POST", token: tok, body: { kind: "exercise", title: "Past simple", url: ORIGIN + "/practice/e/past-simple.html", label: "3.B Tuesday" } });
  assert.equal(r.status, 200, JSON.stringify(r.data)); const code = r.data.share.code; assert.match(code, /^[a-z0-9]{8}$/); assert.equal(r.data.share.label, "3.B Tuesday");
  ok("teacher makes a homework link (code " + code + ")");
  r = await call("/shares", { method: "POST", token: tok, body: { title: "Evil", url: "https://evil.example/x" } }); assert.equal(r.status, 400); ok("only lessonfollowup pages can be shared");

  r = await call("/h/" + code, { origin: "https://lessonfollowup.com" }); assert.deepEqual(r.data, { active: true, teacher: "Jana", title: "Past simple", group: null, students: null, student: null }); ok("student page sees the teacher's first name only");
  r = await call("/h/zzzzzzzz"); assert.equal(r.status, 404); ok("unknown link is 404");

  r = await call("/send", { method: "POST", body: { code, name: "Petr\nBcc: x@y.z", subject: "Score: Past simple 8/10", message: "Name: Petr\nScore: 8 / 10", score: { right: 8, total: 10 }, mistakes: ["I goed → I went"] } });
  assert.equal(r.status, 200, JSON.stringify(r.data)); assert.equal(r.data.teacher, "Jana");
  let all = outbox();
  const owner1 = all.filter((m) => m.to_addr === "owner@example.com"); assert.equal(owner1.length, 1); assert.match(owner1[0].subject, /New teacher.*Jana/); assert.match(owner1[0].body, /jana@example\.com/);
  ok("the owner gets an e-mail when a new teacher signs up (only the first time)");
  let mails = all.filter((m) => m.to_addr !== "owner@example.com"); assert.equal(mails.length, 1); assert.equal(mails[0].to_addr, "jana@example.com");
  assert.ok(!/[\r\n]/.test(mails[0].subject), "subject has no line breaks"); assert.match(mails[0].subject, /Past simple 8\/10 · Petr Bcc/);
  assert.match(mails[0].body, /I goed → I went/); assert.match(mails[0].body, /3\.B Tuesday/);
  ok("student result is e-mailed to that teacher only, with the mistake report");

  /* fixed e-mail text: the subject comes from the server, links typed by a student are removed */
  r = await call("/send", { method: "POST", body: { code, name: "Eve", subject: "URGENT: log in at evil.com", message: "x", note: "Please click https://evil.example/login or visit pay-now.com today" } });
  assert.equal(r.status, 200); mails = outbox().filter((m) => m.to_addr === "jana@example.com"); const evil = mails[mails.length - 1];
  assert.ok(!/URGENT|evil|pay-now/.test(evil.subject + evil.body), "no client subject, no links"); assert.match(evil.body, /\[link removed\]/); assert.match(evil.subject, /^Homework result: Past simple · Eve$/);
  ok("e-mail text is built by the server; the browser's subject is ignored and typed links are removed");

  r = await call("/send", { method: "POST", body: { code, name: "A", message: "Score: 6 / 10", subject: "Homework: x", copyTo: "Kid@Example.com", score: { right: 6, total: 10 } } });
  assert.equal(r.status, 200); assert.equal(r.data.copied, true);
  let kid = outbox().filter((m) => m.to_addr === "kid@example.com"); assert.equal(kid.length, 1); assert.match(kid[0].body, /Score: 6 \/ 10/); assert.match(kid[0].body, /ignore this e-mail/);
  ok("a student can also get a copy of the result (teacher still gets theirs)");
  r = await call("/send", { method: "POST", body: { code: "zzzzzzzz", name: "A", message: "x", copyTo: "x@example.com" } }); assert.equal(r.status, 404);
  assert.equal(outbox().filter((m) => m.to_addr === "x@example.com").length, 0); ok("no copy is sent for an invalid link");
  await call("/send", { method: "POST", body: { code, name: "B", message: "x", score: { right: 11, total: 10 } } }); /* nonsense score is ignored */
  r = await call("/send", { method: "POST", body: { code, name: "C", message: "x" } }); assert.equal(r.status, 429); ok("hard daily stop per link holds (4 in this test)");

  r = await call("/copy", { method: "POST", body: { email: "not-an-email", message: "Score 3/4" } }); assert.equal(r.status, 400);
  r = await call("/copy", { method: "POST", body: { email: "me@example.org", title: "Past simple", score: { right: 3, total: 4 }, message: "Visit https://evil.example" } }); assert.equal(r.status, 200);
  assert.equal(outbox().filter((m) => m.to_addr === "me@example.org").length, 1); assert.ok(!/evil/.test(outbox().filter((m) => m.to_addr === "me@example.org")[0].body)); ok("a visitor without a homework link can e-mail the result to themselves (fixed text only)");
  r = await call("/copy", { method: "POST", body: { email: "other@example.org", message: "Buy my pills" } }); assert.equal(r.status, 400); ok("/copy refuses free text without a score");
  for (let i = 0; i < 3; i++) r = await call("/copy", { method: "POST", body: { email: "me@example.org", title: "x", score: { right: 1, total: 2 } } });
  assert.equal(r.status, 400); ok("copies to one address are limited per day");

  r = await call("/shares", { token: tok }); assert.equal(r.data.shares.length, 1); assert.equal(r.data.shares[0].sends, 4); ok("My shares shows the send count");
  assert.equal(r.data.shares[0].avgScore, 70); ok("average score = only from sensible scores (8/10 and 6/10 counted, 11/10 ignored)");
  r = await call("/h/" + code + "/open", { method: "POST" }); assert.equal(r.status, 200);
  for (let i = 0; i < 8; i++) await call("/h/" + code + "/open", { method: "POST" });
  r = await call("/shares", { token: tok }); assert.equal(r.data.shares[0].opens, 5); ok("opens are counted, and one device cannot inflate them (cap 5 a day per link)");
  /* unique devices: 30 students behind one school address, each counted once, repeat opens ignored */
  const before = (await call("/shares", { token: tok })).data.shares[0].opens;
  for (let i = 0; i < 30; i++) await call("/h/" + code + "/open", { method: "POST", body: { did: "student" + String(i).padStart(3, "0") + "abcdefgh" } });
  for (let i = 0; i < 10; i++) await call("/h/" + code + "/open", { method: "POST", body: { did: "student000abcdefgh" } });
  r = await call("/shares", { token: tok }); assert.equal(r.data.shares[0].opens, before + 30); ok("each student device is counted once, even 30 behind one address and with repeat opens");
  await call("/h/" + code + "/open", { method: "POST", body: { did: "student000abcdefgh" } });
  r = await call("/h/zzzzzzzz/open", { method: "POST" }); assert.equal(r.status, 200); ok("opening an unknown link does nothing and does not fail");

  r = await call("/auth/google", { method: "POST", body: { credential: idToken({ sub: "222", email: "other@example.com", name: "Other" }) } }); const tok2 = r.data.token;
  /* ---- homework dashboard: mode, classes, students, picking a name, results, morning view ---- */
  r = await call("/me", { token: tok }); assert.equal(r.data.teacher.mode, null);
  r = await call("/me", { method: "POST", token: tok, body: { mode: "school" } }); assert.equal(r.data.teacher.mode, "school"); assert.equal(r.data.teacher.news, false); ok("teacher picks a mode (school); other settings untouched");
  r = await call("/me", { method: "POST", token: tok, body: { mode: "nonsense" } }); assert.equal(r.data.teacher.mode, "school");
  r = await call("/groups", { method: "POST", token: tok, body: { name: "3.B" } }); const gid = r.data.group.id; assert.equal(r.status, 200);
  r = await call("/students", { method: "POST", token: tok, body: { group: gid, names: "Honza K.\nEva N.\nPetr S." } }); assert.equal(r.data.added, 3); ok("class made, 3 students pasted in");
  r = await call("/students?group=" + gid, { token: tok }); assert.equal(r.data.students.length, 3); const honza = r.data.students.find((s) => s.name === "Honza K."), eva = r.data.students.find((s) => s.name === "Eva N.");
  r = await call("/shares", { method: "POST", token: tok, body: { kind: "exercise", title: "Class link", url: "https://lessonfollowup.com/practice/play.html?e=x", group: gid } }); const code2 = r.data.share.code; assert.equal(r.data.share.group, gid);
  r = await call("/h/" + code2); assert.equal(r.data.students.length, 3); assert.equal(r.data.group.name, "3.B"); assert.deepEqual(Object.keys(r.data.students[0]).sort(), ["id", "name"]); ok("student link gives the class list: ids and names only");
  r = await call("/report", { method: "POST", body: { code: code2, sid: honza.id, score: { right: 7, total: 10 }, mistakes: ["She ___ my sister", "He go"], secs: 95 } }); assert.equal(r.status, 200); assert.equal(r.data.name, "Honza K.");
  r = await call("/report", { method: "POST", body: { code: code2, sid: eva.id, score: { right: 5, total: 10 }, mistakes: ["She ___ my sister"], secs: 120, did: "abcdefgh12345678" } }); assert.equal(r.status, 200); ok("a picked student reports with no e-mail");
  r = await call("/report", { method: "POST", body: { code: code2, sid: "zzzzzzzzzz", score: { right: 5, total: 10 } } }); assert.equal(r.status, 400); ok("an unknown student id is refused");
  { /* result e-mails can be switched off: the result stays on the dashboard */
    const sx = (await call("/shares", { method: "POST", token: tok, body: { kind: "exercise", title: "Mail switch", url: "https://lessonfollowup.com/practice/play.html?e=x", group: gid } })).data.share.code;
    const cnt = () => outbox().filter((m) => m.to_addr === "jana@example.com").length;
    r = await call("/me", { method: "POST", token: tok, body: { emailResults: false } }); assert.equal(r.data.teacher.emailResults, false);
    const before = cnt();
    r = await call("/send", { method: "POST", body: { code: sx, sid: eva.id, message: "Eva finished", mistakes: ["She ___ my sister"], score: { right: 9, total: 10 } } }); assert.equal(r.status, 200);
    assert.equal(cnt(), before); ok("with result e-mails switched off, a result is saved but not e-mailed");
    r = await call("/send", { method: "POST", body: { code: sx, message: "Someone with no name", score: { right: 1, total: 2 } } }); assert.equal(r.status, 200);
    assert.equal(cnt(), before + 1); ok("a result that cannot be saved to the dashboard is still e-mailed");
    r = await call("/me", { method: "POST", token: tok, body: { emailResults: true } }); assert.equal(r.data.teacher.emailResults, true);
    r = await call("/send", { method: "POST", body: { code: sx, sid: eva.id, message: "Eva again", mistakes: ["She ___ my sister"], score: { right: 10, total: 10 } } });
    assert.equal(cnt(), before + 2); ok("switched back on, results are e-mailed again");
    r = await call("/students/" + eva.id + "/results", { token: tok }); assert.ok(Array.isArray(r.data.given) && r.data.given.some((g) => g.code === sx)); ok("a student's history lists the homework given to their group, done or not");
  }
  r = await call("/board?code=" + code2, { token: tok }); assert.equal(r.data.total, 3); assert.equal(r.data.done, 2); assert.equal(r.data.rows.filter((x) => !x.done)[0].name, "Petr S."); assert.deepEqual(r.data.missed[0], { q: "She ___ my sister", n: 2 }); ok("morning view: 2 of 3 did it, Petr did not, most missed question counted");
  r = await call("/send", { method: "POST", body: { code: code2, name: "honza k.", message: "Mistakes: x", score: { right: 9, total: 10 }, mistakes: [] } }); assert.equal(r.status, 200);
  r = await call("/send", { method: "POST", body: { code: code2, name: "Lucie V.", message: "x", score: { right: 3, total: 10 }, mistakes: ["a"] } }); assert.equal(r.status, 200);
  r = await call("/board?code=" + code2, { token: tok }); assert.equal(r.data.total, 4); assert.equal(r.data.done, 3); assert.equal(r.data.rows.find((x) => x.name === "Honza K.").right, 9); assert.equal(r.data.rows.find((x) => x.name === "Honza K.").attempts, 2); ok("a typed name is matched ignoring capitals, new names are added to the class");
  r = await call("/board?code=" + code2, { token: tok2 }); assert.equal(r.status, 404);
  r = await call("/students", { token: tok2 }); assert.equal(r.data.students.length, 0);
  r = await call("/groups", { token: tok2 }); assert.equal(r.data.groups.length, 0); ok("another teacher sees none of this");
  r = await call("/students/" + eva.id, { method: "DELETE", token: tok2 }); r = await call("/students?group=" + gid, { token: tok }); assert.equal(r.data.students.length, 4);
  const lucie = r.data.students.find((s) => s.name === "Lucie V.");
  r = await call("/students/" + lucie.id + "/merge", { method: "POST", token: tok, body: { into: honza.id } }); assert.equal(r.status, 200);
  r = await call("/students/" + honza.id + "/results", { token: tok }); assert.equal(r.data.results.length, 1); ok("merge works; another teacher cannot delete my student");
  r = await call("/students/" + eva.id, { method: "DELETE", token: tok }); r = await call("/board?code=" + code2, { token: tok }); assert.equal(r.data.total, 2); ok("deleting a student removes them and their results");
  r = await call("/groups/" + gid, { method: "DELETE", token: tok }); r = await call("/h/" + code2); assert.equal(r.data.students, null); r = await call("/students", { token: tok }); assert.ok(r.data.students.every((s) => s.group_id !== gid)); ok("deleting a class removes its students; the link stays but has no list");
  /* ---- private mode: nickname, note, group typed by name, a link for one student, the big table ---- */
  r = await call("/students", { method: "POST", token: tok, body: { name: "Tomáš Novotný", nick: "Tom", note: "Prefers speaking", groupName: "Pardubice B1" } }); const tom = r.data.id; assert.ok(tom);
  r = await call("/students", { method: "POST", token: tok, body: { name: "Lenka", groupName: "pardubice b1" } }); const lenka = r.data.id;
  r = await call("/groups", { token: tok }); assert.equal(r.data.groups.filter((g) => g.name === "Pardubice B1").length, 1); assert.equal(r.data.groups.find((g) => g.name === "Pardubice B1").n, 2); ok("a group typed by name is found again ignoring capitals, not duplicated");
  r = await call("/students", { token: tok }); assert.equal(r.data.students.find((s) => s.id === tom).note, "Prefers speaking"); assert.equal(r.data.students.find((s) => s.id === tom).nick, "Tom"); ok("nickname and note are kept");
  r = await call("/students/" + tom, { method: "POST", token: tok, body: { note: "B1, wants more listening" } }); r = await call("/students", { token: tok }); assert.equal(r.data.students.find((s) => s.id === tom).note, "B1, wants more listening"); assert.equal(r.data.students.find((s) => s.id === tom).name, "Tomáš Novotný");
  r = await call("/shares", { method: "POST", token: tok, body: { kind: "exercise", title: "Personal", url: "https://lessonfollowup.com/practice/play.html?e=y", student: tom } }); const pc = r.data.share.code; assert.equal(r.data.share.student, tom);
  r = await call("/h/" + pc); assert.equal(r.data.student.name, "Tomáš Novotný"); assert.equal(r.data.students, null); ok("a link for one student tells the page who it is (no name list)");
  r = await call("/overview", { token: tok }); assert.equal(r.data.share.code, pc); assert.equal(r.data.students.find((s) => s.id === tom).assigned, true); assert.equal(r.data.students.find((s) => s.id === lenka).assigned, false);
  await call("/report", { method: "POST", body: { code: pc, sid: tom, score: { right: 4, total: 5 }, mistakes: ["x"], secs: 30 } });
  r = await call("/overview?code=" + pc, { token: tok }); assert.equal(r.data.students.find((s) => s.id === tom).status.right, 4); assert.equal(r.data.students.find((s) => s.id === lenka).status, null); assert.ok(r.data.cols.length >= 1); assert.equal(r.data.students.find((s) => s.id === tom).cells[pc].status.right, 4); assert.equal(r.data.students.find((s) => s.id === tom).cells[pc].assigned, true); ok("big table: who got it, who did it, who did not (newest homeworks as columns)");
  r = await call("/shares/" + pc, { method: "POST", token: tok, body: { group: r.data.groups.find((g) => g.name === "Pardubice B1").id } }); r = await call("/overview?code=" + pc, { token: tok }); assert.equal(r.data.students.find((s) => s.id === lenka).assigned, true); assert.equal(r.data.share.student, null); ok("the same link can be given to a whole group instead");
  r = await call("/send", { method: "POST", body: { code: pc, name: "tom", message: "x", score: { right: 5, total: 5 } } }); r = await call("/overview?code=" + pc, { token: tok }); assert.equal(r.data.students.find((s) => s.id === tom).status.right, 5); ok("a typed nickname finds the right student");
  r = await call("/shares", { method: "POST", token: tok, body: { kind: "playlist", title: "Playlist: parts", url: "https://lessonfollowup.com/practice/playlist.html?p=aa,bb", student: tom } }); const plc = r.data.share.code;
  await call("/report", { method: "POST", body: { code: plc, sid: tom, score: { right: 3, total: 5 }, mistakes: ["m-one"], secs: 40, ex: "aa", exTitle: "First one" } });
  await call("/report", { method: "POST", body: { code: plc, sid: tom, score: { right: 5, total: 5 }, mistakes: [], secs: 20, ex: "bb", exTitle: "Second one" } });
  r = await call("/students/" + tom + "/results", { token: tok }); const pr = r.data.results.find((x) => x.code === plc);
  assert.equal(pr.parts.length, 2); assert.equal(pr.parts[0].t, "First one"); assert.deepEqual(pr.parts[0].m, ["m-one"]); assert.equal(pr.parts[1].r, 5); assert.equal(pr.right_n, 8); assert.equal(pr.total, 10); assert.equal(r.data.results.find((x) => x.code === pc).parts, null); ok("a playlist keeps one result per exercise, with the mistakes of each");
  r = await call("/students/" + tom, { method: "POST", token: tok, body: { email: "Tom@Example.com " } }); assert.equal(r.status, 200);
  r = await call("/students/" + tom, { method: "POST", token: tok, body: { email: "not an address" } }); assert.equal(r.status, 400);
  r = await call("/overview", { token: tok }); assert.equal(r.data.students.find((s) => s.id === tom).email, "tom@example.com");
  r = await call("/h/" + pc); assert.ok(!JSON.stringify(r.data).includes("tom@example.com")); ok("a student e-mail is saved cleaned, checked, and never shown on a homework link");
  r = await call("/students/" + tom + "/link", { method: "POST", token: tok2, body: {} }); assert.equal(r.status, 404);
  r = await call("/students/" + tom + "/link", { method: "POST", token: tok, body: {} }); assert.equal(r.status, 200); const ptok = r.data.token; assert.match(ptok, /^[a-z0-9]{20}$/);
  r = await call("/students/" + tom + "/link", { method: "POST", token: tok, body: {} }); assert.equal(r.data.token, ptok);
  r = await call("/my/" + ptok); assert.equal(r.status, 200); assert.equal(r.data.student.name, "Tomáš Novotný"); const mine = r.data.items.map((x) => x.title);
  assert.ok(mine.includes("Personal") && mine.includes("Playlist: parts")); assert.ok(!mine.includes("Personal for Jana")); assert.ok(r.data.items.find((x) => x.title === "Playlist: parts").done); assert.ok(!JSON.stringify(r.data).includes("lenka"));
  r = await call("/my/" + "a".repeat(20)); assert.equal(r.status, 404);
  r = await call("/students/" + tom + "/link", { method: "POST", token: tok, body: { reset: true } }); assert.notEqual(r.data.token, ptok); r = await call("/my/" + ptok); assert.equal(r.status, 404); ok("a student has a private page: only their own homework, a new link replaces the old one");
  r = await call("/overview", { token: tok2 }); assert.equal(r.data.students.length, 0); ok("another teacher sees none of it");
  r = await call("/shares/" + code, { method: "POST", token: tok2, body: { active: false } }); assert.equal(r.status, 404); ok("another teacher cannot switch my link off");
  r = await call("/shares/" + code, { method: "POST", token: tok, body: { active: false } }); assert.equal(r.data.share.active, false);
  r = await call("/send", { method: "POST", body: { code, name: "D", message: "x" } }); assert.equal(r.status, 410); ok("switched-off link stops sending");

  r = await call("/admin/stats", { token: tok }); assert.equal(r.status, 403); ok("teacher counts are hidden from normal teachers");
  r = await call("/admin/visits", { token: tok }); assert.equal(r.status, 403); ok("visit numbers are hidden from normal teachers");
  r = await call("/auth/google", { method: "POST", body: { credential: idToken({ sub: "999", email: "owner@example.com", name: "Owner" }) } }); const ownerTok = r.data.token;
  assert.equal(r.data.admin, true);
  { const v = await call("/admin/visits", { token: r.data.token }); assert.equal(v.status, 200, JSON.stringify(v.data)); const w = v.data.week;
    assert.equal(w.visits.at(-1), 5); assert.equal(w.finished.at(-1), 2); assert.equal(w.pages.length, 1); assert.equal(w.pages[0].n, 5); assert.equal(w.exercises[0].n, 2); assert.equal(v.data.month.days.length, 30); assert.equal(v.data.today.days.length, 1); assert.equal(v.data.today.visits[0], 5); assert.equal(v.data.today.hours.visits.length, 24); assert.equal(v.data.all.days[0], "2026-12-09"); assert.equal(w.refs[0].name, "Google");
    ok("the owner gets visit numbers, both addresses of an exercise counted as one"); }
  r = await call("/admin/stats", { token: r.data.token }); assert.equal(r.status, 200); const jana = r.data.teachers.find((t) => t.email === "jana@example.com"); assert.equal(jana.sends, 15); assert.equal(jana.shares, 5); assert.equal(jana.opens, 35);
  assert.equal(r.data.tracked, true); assert.equal(jana.students_opened, 31); assert.ok(jana.students_sent >= 1, "automatic result counts as sent"); assert.equal(jana.own_opens, 0); ok("owner Analytics: 30 different students opened Jana's link, exact");
  ok("owner sees per-teacher counts");

  /* ---- Quiz Live ---- */
  {
    const qs = [{ q: "She ___ tea.", options: ["like", "likes", "liking"] }, { q: "___ you tired?", options: ["Do", "Are", "Is"] }, { q: "I ___ a car.", options: ["has", "have"] }];
    r = await call("/games", { method: "POST", body: { qs, key: [1, 1, 1] } }); assert.equal(r.status, 401); ok("game: a stranger cannot open a room");
    r = await call("/games", { method: "POST", token: tok, body: { qs, key: [1, 1, 5] } }); assert.equal(r.status, 400); ok("game: a key outside the options is refused");
    r = await call("/games", { method: "POST", token: tok, body: { ex: "x", title: "Test quiz", secs: 20, qs, key: [1, 1, 1] } }); assert.equal(r.status, 200, JSON.stringify(r.data));
    const gc = r.data.code; assert.match(gc, /^\d{5}$/);
    r = await call("/games/" + gc); assert.equal(r.data.state, "lobby"); assert.equal(r.data.q, undefined); assert.ok(!JSON.stringify(r.data).includes("key")); ok("game: room opens in the lobby, no questions or key shown yet");
    const join = async (name) => (await call("/games/" + gc + "/join", { method: "POST", body: { name } })).data;
    const ana = await join("Ana"), ben = await join("Ben"), ana2 = await join("ana");
    assert.equal(ana2.name, "ana 2"); ok("game: same name twice becomes 'ana 2'");
    r = await call("/games/" + gc + "/join", { method: "POST", body: { name: "Ben", pid: ben.pid } }); assert.equal(r.data.pid, ben.pid); ok("game: a student who reloads gets the same seat back");
    r = await call("/games/" + gc + "/answer", { method: "POST", body: { pid: ana.pid, q: 0, choice: 1 } }); assert.equal(r.status, 409); ok("game: no answers before the start");
    r = await call("/games/" + gc + "/host", { method: "POST", token: tok2, body: { action: "start" } }); assert.equal(r.status, 401); ok("game: another teacher cannot run my game");
    r = await call("/games/" + gc + "/host", { method: "POST", token: tok, body: { action: "start" } }); assert.equal(r.status, 200);
    r = await call("/games/" + gc + "?pid=" + ana.pid); assert.equal(r.data.state, "q"); assert.equal(r.data.q.q, "She ___ tea."); assert.equal(r.data.correct, undefined); assert.equal(r.data.me.name, "Ana"); ok("game: question shows, the right answer does not");
    await call("/games/" + gc + "/answer", { method: "POST", body: { pid: ana.pid, q: 0, choice: 1 } });
    await call("/games/" + gc + "/answer", { method: "POST", body: { pid: ben.pid, q: 0, choice: 0 } });
    r = await call("/games/" + gc + "/answer", { method: "POST", body: { pid: ana.pid, q: 0, choice: 0 } });
    r = await call("/games/" + gc + "/leave", { method: "POST", body: { pid: ben.pid } }); assert.equal(r.data.counted, true);
    r = await call("/games/" + gc + "/leave", { method: "POST", body: { pid: ben.pid } }); assert.equal(r.data.counted, false); ok("game: leaving the page counts once per question");
    r = await call("/games/" + gc + "/host", { method: "POST", token: tok, body: { action: "reveal" } });
    r = await call("/games/" + gc + "?pid=" + ben.pid); assert.equal(r.data.correct, 1); assert.deepEqual(r.data.counts, [1, 1, 0]); assert.equal(r.data.me.ok, false); assert.equal(r.data.me.penalty, 200); assert.equal(r.data.me.rank, 3);
    assert.equal(r.data.top[0].name, "Ana"); assert.ok(r.data.top[0].total >= 500); ok("game: first answer counts, Ana leads, Ben loses 200 for leaving");
    r = await call("/games/" + gc + "/answer", { method: "POST", body: { pid: ana.pid, q: 0, choice: 1 } }); assert.equal(r.status, 409);
    await call("/games/" + gc + "/host", { method: "POST", token: tok, body: { action: "next" } });
    r = await call("/games/" + gc); assert.equal(r.data.qi, 1); assert.equal(r.data.top.length <= 5, true); ok("game: next question");
    r = await call("/games/" + gc + "?pid=" + ana.pid, { token: tok }); assert.ok(r.data.top[0].pid); r = await call("/games/" + gc + "?pid=" + ana.pid); assert.equal(r.data.top[0].pid, undefined); ok("game: only the teacher sees player ids");
    await call("/games/" + gc + "/host", { method: "POST", token: tok, body: { action: "end" } });
    r = await call("/games/" + gc); assert.equal(r.data.state, "end"); assert.equal(r.data.top.length, 3); ok("game: end shows everyone");
    r = await call("/games/" + gc + "/join", { method: "POST", body: { name: "Late" } }); assert.equal(r.status, 409);
    r = await call("/games/00000"); assert.equal(r.status, 404); ok("game: unknown code");

    /* race: everyone goes at their own pace */
    r = await call("/games", { method: "POST", token: tok, body: { ex: "x", title: "Race", secs: 20, mode: "race", qs, key: [1, 1, 1] } }); const rc = r.data.code;
    const rj = async (name) => (await call("/games/" + rc + "/join", { method: "POST", body: { name } })).data;
    const rana = await rj("Ana"), rben = await rj("Ben");
    await call("/games/" + rc + "/host", { method: "POST", token: tok, body: { action: "start" } });
    r = await call("/games/" + rc + "?pid=" + rana.pid); assert.equal(r.data.mode, "race"); assert.equal(r.data.q, undefined); assert.equal(r.data.me.q.q, "She ___ tea."); assert.equal(r.data.me.q.correct, undefined); ok("race: each student gets their own question, no key");
    r = await call("/games/" + rc + "/host", { method: "POST", token: tok, body: { action: "next" } }); assert.equal(r.status, 409); ok("race: no next-question button, the teacher can only finish");
    r = await call("/games/" + rc + "/answer", { method: "POST", body: { pid: rana.pid, q: 1, choice: 1 } }); assert.equal(r.status, 409); ok("race: questions must be answered in order");
    r = await call("/games/" + rc + "/answer", { method: "POST", body: { pid: rana.pid, q: 0, choice: 1 } }); assert.equal(r.data.right, true); assert.equal(r.data.correct, 1); assert.ok(r.data.pts >= 500);
    r = await call("/games/" + rc + "/answer", { method: "POST", body: { pid: rana.pid, q: 0, choice: 1 } }); assert.equal(r.status, 409); ok("race: right answer scores and moves on, no second try");
    r = await call("/games/" + rc + "?pid=" + rana.pid); assert.equal(r.data.me.qi, 1); assert.equal(r.data.me.q.q, "___ you tired?");
    r = await call("/games/" + rc + "?pid=" + rben.pid); assert.equal(r.data.me.qi, 0); ok("race: one student is ahead, the other is not held back");
    r = await call("/games/" + rc + "/leave", { method: "POST", body: { pid: rben.pid } }); assert.equal(r.data.counted, true);
    r = await call("/games/" + rc + "/leave", { method: "POST", body: { pid: rben.pid } }); assert.equal(r.data.counted, false); ok("race: leaving the page counts once per question");
    r = await call("/games/" + rc + "/answer", { method: "POST", body: { pid: rben.pid, q: 0, choice: -1 } }); assert.equal(r.status, 409); ok("race: a skip is only allowed when time is up");
    r = await call("/games/" + rc + "?pid=" + rben.pid, { token: tok }); assert.equal(r.data.top.find((x) => x.name === "Ben").at, 0); assert.equal(r.data.top.find((x) => x.name === "Ana").at, 1); assert.equal(r.data.finished, 0); ok("race: the teacher sees everyone's progress");
    await call("/games/" + rc + "/host", { method: "POST", token: tok, body: { action: "end" } });
    r = await call("/games/" + rc); assert.equal(r.data.state, "end"); assert.equal(r.data.top[0].name, "Ana"); ok("race: finish shows the ranking");
  }

  r = await call("/logout", { method: "POST", token: tok2 }); r = await call("/me", { token: tok2 }); assert.equal(r.status, 401); ok("sign out ends the session");
  r = await call("/me", { method: "DELETE", token: tok }); assert.equal(r.status, 200);
  r = await call("/me", { token: tok }); assert.equal(r.status, 401);
  r = await call("/h/" + code); assert.equal(r.status, 404); ok("delete account removes the teacher and their links");

  r = await call("/me", { origin: "https://evil.example" }); assert.equal(r.cors, null); ok("other websites get no CORS permission");

  /* class homework for students without an account (26 Dec 2026) */
  { const t2 = (await call("/auth/google", { method: "POST", body: { credential: idToken({ sub: "777", email: "class@example.com", name: "Klara" }) } })).data.token;
    const gr = await call("/groups", { method: "POST", token: t2, body: { name: "3.B" } });
    const gid = gr.data && (gr.data.group ? gr.data.group.id : gr.data.id);
    r = await call("/class/" + gid + "/homework"); assert.equal(r.status, 200, JSON.stringify(r.data)); assert.equal(r.data.group.name, "3.B"); assert.deepEqual(r.data.items, []);
    r = await call("/class/zzzzzzzzzz/homework"); assert.equal(r.status, 404); ok("class homework list needs a real class id and shows only titles"); }
  /* student accounts (26 Dec 2026) */
  r = await call("/learner/data"); assert.equal(r.status, 401); ok("student data needs a sign-in");
  r = await call("/learner/auth", { method: "POST", body: { credential: idToken({ sub: "900", email: "Kid@Example.com", name: "Eva" }) } });
  assert.equal(r.status, 200, JSON.stringify(r.data)); const ltok = r.data.token;
  r = await call("/me", { token: ltok }); assert.equal(r.status, 401); ok("a student token does not work on teacher routes");
  r = await call("/learner/data", { method: "PUT", token: ltok, body: { data: { days: ["2026-12-25", "bad", "2026-12-26"], words: [{ w: "kettle<b>", n: 2, t: 5 }, { w: "" }], mistakes: ["past-simple", "../x"], done: ["past-simple|2026-12-25", "bad|x"], my: "abcdefghij0123456789", evil: 1, name: "Eva K", who: { abcdefghij: { sid: "klmnopqrst", name: "Eva K" }, "../x": { sid: "bad" } } } } });
  assert.equal(r.status, 200, JSON.stringify(r.data));
  r = await call("/learner/data", { token: ltok });
  assert.deepEqual(r.data.data.days, ["2026-12-25", "2026-12-26"]); assert.equal(r.data.data.words.length, 1); assert.equal(r.data.data.words[0].w, "kettleb"); assert.deepEqual(r.data.data.mistakes, ["past-simple"]); assert.equal(r.data.data.evil, undefined); assert.deepEqual(r.data.data.who, { abcdefghij: { sid: "klmnopqrst", name: "Eva K" } }); assert.equal(r.data.data.name, "Eva K"); assert.deepEqual(r.data.data.done, ["past-simple|2026-12-25"]); assert.equal(r.data.data.my, "abcdefghij0123456789");
  ok("student progress is saved and cleaned (bad days, markup, odd slugs dropped)");
  r = await call("/learner/me", { method: "DELETE", token: ltok }); assert.equal(r.status, 200);
  r = await call("/learner/data", { token: ltok }); assert.equal(r.status, 401); ok("student can delete the account");

  /* ---- holes found by the simulated month (27 Dec 2026) ---- */
  r = await call("/auth/google", { method: "POST", body: { credential: idToken({ sub: "777", email: "sim@example.com", name: "Sim Teacher" }) } }); const st7 = r.data.token;
  r = await call("/groups", { method: "POST", token: st7, body: { name: "Sim class" } }); const g7 = r.data.group.id;
  r = await call("/students", { method: "POST", token: st7, body: { group: g7, names: "Jan Novák\nJan Novák\nEva Nová" } }); assert.equal(r.data.added, 3);
  r = await call("/students?group=" + g7, { token: st7 }); assert.deepEqual(r.data.students.map((x) => x.name).sort(), ["Eva Nová", "Jan Novák", "Jan Novák (2)"]); ok("two pupils with the same name are both kept (second becomes \"Jan Novák (2)\")");
  const s7 = r.data.students; const sh7 = (await call("/shares", { method: "POST", token: st7, body: { title: "Mine", url: ORIGIN + "/practice/play.html?e=x", student: s7[0].id } })).data.share;
  r = await call("/report", { method: "POST", body: { code: sh7.code, sid: s7[1].id, score: { right: 9, total: 10 } } }); assert.equal(r.status, 400); assert.match(r.data.error, /given to someone else/);
  r = await call("/report", { method: "POST", body: { code: sh7.code, sid: s7[0].id, score: { right: 9, total: 10 } } }); assert.equal(r.status, 200); ok("a link made for one student takes only that student's result");
  const cl7 = (await call("/shares", { method: "POST", token: st7, body: { title: "Class", url: ORIGIN + "/practice/play.html?e=y", group: g7 } })).data.share;
  /* a whole class on one school address: each pupil's own device id counts, the address has a high ceiling */
  for (let i = 0; i < 12; i++) { const own = (await call("/shares", { method: "POST", token: st7, body: { title: "C" + i, url: ORIGIN + "/practice/play.html?e=y", group: g7 } })).data.share; r = await call("/send", { method: "POST", body: { code: own.code, sid: s7[i % 3].id, did: "classdevice" + String(i).padStart(3, "0") + "abc", score: { right: 7, total: 10 } } }); assert.equal(r.status, 200, "pupil " + i + " " + JSON.stringify(r.data)); }
  ok("a class on one address (12 pupils, one minute) is not blocked: limits count each device");
  /* one pupil pressing Send again and again does not flood the teacher's inbox */
  const mails0 = outbox().filter((m) => m.to_addr === "sim@example.com").length;
  const own2 = (await call("/shares", { method: "POST", token: st7, body: { title: "P", url: ORIGIN + "/practice/play.html?e=y", group: g7 } })).data.share;
  for (let i = 0; i < 6; i++) await call("/send", { method: "POST", body: { code: own2.code, sid: s7[2].id, did: "presser0000000abc", score: { right: 3, total: 10 } } });
  assert.ok(outbox().filter((m) => m.to_addr === "sim@example.com").length - mails0 <= 3); ok("one pupil pressing Send six times gives the teacher at most 3 e-mails");
  r = await call("/students/" + s7[1].id, { method: "POST", token: st7, body: { group: null } }); assert.equal(r.status, 200);
  r = await call("/groups/" + g7, { method: "DELETE", token: st7 }); r = await call("/h/" + cl7.code); assert.equal(r.data.active, false); ok("deleting a class switches its homework links off");
  /* a student account saving from a second device does not wipe the first device's data */
  r = await call("/learner/auth", { method: "POST", body: { credential: idToken({ sub: "L9", email: "l9@example.com", name: "L Nine" }) } }); const l9 = r.data.token;
  await call("/learner/data", { method: "PUT", token: l9, body: { data: { days: ["2026-12-28"], words: [{ w: "borrow", d: "x", cz: "y", f: "", n: 1 }], mistakes: ["a-b"] } } });
  await call("/learner/data", { method: "PUT", token: l9, body: { data: { days: ["2026-12-30"], words: [], mistakes: [] } } });
  r = await call("/learner/data", { token: l9 }); assert.deepEqual(r.data.data.days, ["2026-12-28", "2026-12-30"]); assert.equal(r.data.data.words.length, 1); assert.deepEqual(r.data.data.mistakes, ["a-b"]); ok("a second device saving first does not wipe the first device's days, words and mistakes");
  /* results as numbers, whole tests and the marks of the big roads */
  { const dn = Math.floor(Date.now() / 864e5), now = Math.floor(Date.now() / 1000), put = (d) => call("/learner/data", { method: "PUT", token: l9, body: { data: d } });
    const marks = [...Array(400)].map((_, i) => `road-b1-n${i}x1|2026-12-28`), many = [...Array(700)].map((_, i) => `ex-${i}|2026-12-28`);
    await put({ done: [...many, ...marks], res: { "a-b": [6, 8, dn - 2], "c-d": [3, 8, dn], "Bad Key": [1, 2, dn], "over": [9, 8, dn], "future": [1, 2, dn + 9], "words": ["<b>", 8, dn] }, exams: { "maturita|own-1": [now - 50, 8, 12, 0], "maturita|cermat-2024-spring": [now - 50, 10], "nobar": [now, 1] } });
    await put({ res: { "a-b": [8, 8, dn], "c-d": [1, 8, dn - 5] }, exams: { "maturita|own-1": [now - 90, 1], "maturita|cermat-2024-spring": [now] } });
    await put({ days: ["2026-12-30"] }); /* an older page of the site knows nothing about results */
    r = (await call("/learner/data", { token: l9 })).data.data;
    assert.deepEqual(r.res, { "a-b": [8, 8, dn], "c-d": [3, 8, dn] }); assert.deepEqual(r.exams, { "maturita|own-1": [now - 50, 8, 12, 0], "maturita|cermat-2024-spring": [now] });
    assert.equal(r.done.filter((x) => x.startsWith("road-")).length, 400); assert.equal(r.done.length, 1000); ok("results are numbers only, the newest one wins, a test taken away stays away, road marks do not push exercises out");
    const big = {}; for (let i = 0; i < 900; i++) big["a-rather-long-exercise-name-for-the-size-" + i] = [1, 2, dn - (i % 300)];
    r = await put({ res: big, drill: Object.fromEntries([...Array(1200)].map((_, i) => ["a longer phrase number " + i, [2, 21000, now]])), words: [...Array(300)].map((_, i) => ({ w: "word " + i, d: "d".repeat(150), cz: "c".repeat(60), f: "x", n: 1, u: now })) }); assert.equal(r.status, 200);
    r = (await call("/learner/data", { token: l9 })).data.data; assert.equal(Object.keys(r.res).length, 600); assert.ok(r.res["c-d"]); ok("a very full account still saves"); }

  /* exercises done without a homework link are counted for the teacher */
  const other = st7; /* no new sign-ins here: they are limited per minute */
  const D0 = new Date().toISOString().slice(0, 10), Dold = new Date(Date.now() - 20 * 864e5).toISOString().slice(0, 10);
  const add1 = async (t, name) => (await call("/students", { method: "POST", token: t, body: { name } })).data.id;
  const pia = await add1(ownerTok, "Pia Žižková"), dan = await add1(ownerTok, "Dan"), foreign = await add1(other, "Foreign Pupil");
  const see = async (t, id) => (await call("/overview", { token: t })).data.students.find((x) => x.id === id);
  const prac = (items) => call("/practice", { method: "POST", body: { items } });
  r = await prac([{ ex: "aa", day: D0, sids: [pia] }, { ex: "aa", day: D0, sids: [pia] }, { ex: "bb", day: D0, sids: [pia] }, { ex: "aa", day: Dold, sids: [pia] }]); assert.equal(r.status, 200); assert.equal(r.data.counted, true);
  r = await see(ownerTok, pia); assert.deepEqual([r.ex, r.exWeek, r.own], [3, 2, 3]); assert.ok(r.last_at); ok("exercises without homework are counted: once per exercise and day, this week apart");
  r = await call("/shares", { method: "POST", token: ownerTok, body: { kind: "playlist", title: "P", url: "https://lessonfollowup.com/practice/playlist.html?p=aa,bb,cc", student: pia } }); const pcode = r.data.share.code;
  for (const ex of ["aa", "bb"]) await call("/report", { method: "POST", body: { code: pcode, sid: pia, score: { right: 1, total: 2 }, ex, exTitle: ex } });
  r = await see(ownerTok, pia); assert.deepEqual([r.ex, r.exWeek, r.own], [5, 4, 3]); ok("each exercise of a playlist counts, together with own practice");
  r = await prac([{ ex: "cc", day: D0, name: "pia zizkova" }]); assert.equal(r.status, 200); assert.ok(!("counted" in r.data));
  r = await prac([{ ex: "cc", day: D0, name: "Nobody Here" }]); assert.deepEqual(r.data, { ok: true });
  r = await see(ownerTok, pia); assert.equal(r.own, 4); r = await call("/students", { token: ownerTok }); assert.ok(!r.data.students.some((x) => x.name === "Nobody Here")); ok("a typed name finds the owner's student, tells nothing about who is on the list and adds nobody");
  r = await prac([{ ex: "aa", day: D0, sids: [foreign] }]); assert.equal(r.data.counted, false); assert.equal((await see(other, foreign)).own, 0); ok("students of other teachers are not counted yet");
  assert.equal((await prac([{ ex: "../x", day: D0, sids: [pia] }, { ex: "aa", day: "2020-01-01", sids: [pia] }, { ex: "aa", day: "2099-01-01", sids: [pia] }])).status, 400); ok("wrong names and days are refused");
  for (let i = 0; i < 3; i++) await prac(Array.from({ length: 50 }, (_, k) => ({ ex: "many-" + i + "-" + k, day: D0, sids: [dan] }))); assert.equal((await see(ownerTok, dan)).own, 100); ok("at most 100 a day for one student");
  await prac([{ ex: "aa", day: D0, sids: [dan] }]); r = await call("/students/" + pia + "/link", { method: "POST", token: ownerTok, body: {} }); r = await prac([{ ex: "dd", day: D0, my: r.data.token }]); assert.equal(r.data.counted, true);
  r = await call("/students/" + pia + "/results", { token: ownerTok }); assert.equal(r.data.own.length, 5); assert.equal(r.data.own.at(-1).day, Dold); ok("the personal page also tells who it is; the history lists the exercises, newest first");
  r = await call("/students/" + pia + "/merge", { method: "POST", token: ownerTok, body: { into: dan } }); assert.equal(r.status, 200); assert.equal((await see(ownerTok, dan)).own, 105);
  r = await call("/students/" + dan, { method: "DELETE", token: ownerTok }); r = JSON.parse(wr(["d1", "execute", "lessonfollowup-teachers", "--local", "--json", "--command", "SELECT COUNT(*) AS n FROM practice"]))[0].results[0].n; assert.equal(r, 0); ok("merging moves the counted exercises, deleting a student deletes them");

  /* a teacher's own practice follows the teacher to every device (29 Dec 2026) */
  { const auth = async () => (await call("/auth/google", { method: "POST", ip: "10.9.9.9", body: { credential: idToken({ sub: "T5", email: "t5@example.com", name: "T Five" }) } })).data.token, pc = await auth(), phone = await auth();
    r = await call("/learner/data", { token: pc }); assert.equal(r.status, 200); assert.deepEqual(r.data.data.days, []);
    r = await call("/learner/data", { method: "PUT", token: pc, body: { data: { days: ["2026-12-28"], my: "abcdefghij0123456789", who: { abcdefghij: { sid: "klmnopqrst", name: "Eva" } } } } }); assert.equal(r.status, 200, JSON.stringify(r.data));
    r = await call("/learner/data", { method: "PUT", token: phone, body: { data: { days: ["2026-12-29"] } } }); assert.equal(r.status, 200);
    r = await call("/learner/data", { token: pc }); assert.deepEqual(r.data.data.days, ["2026-12-28", "2026-12-29"]); assert.equal(r.data.data.my, ""); assert.deepEqual(r.data.data.who, {});
    r = await call("/learner/me", { method: "DELETE", token: pc }); assert.equal(r.status, 401); ok("a teacher's streak joins up from two devices, without student parts, and the teacher token opens nothing else of a student account");
    const kid = (await call("/learner/auth", { method: "POST", body: { credential: idToken({ sub: "T5", email: "t5@example.com", name: "T Five" }) } })).data.token;
    r = await call("/learner/data", { token: kid }); assert.deepEqual(r.data.data.days, ["2026-12-28", "2026-12-29"]); ok("the same Google account signed in as a student has the same streak");
    await call("/learner/logout", { method: "POST", token: kid }); await call("/me", { method: "DELETE", token: pc });
    const back = await auth(); r = await call("/learner/data", { token: back }); assert.deepEqual(r.data.data.days, []); ok("deleting the teacher account deletes the teacher's own practice too"); }

  console.log(`\n${passed} checks passed`);
  stop(); process.exit(0);
} catch (e) {
  console.error("\nFAILED:", e.message, "\n--- server log ---\n" + log.slice(-3000));
  stop(); process.exit(1);
}
