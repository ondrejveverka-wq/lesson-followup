/* Second simulated month (27 Dec 2026), written from scratch without looking at the first one (simulate-month.mjs), to catch what that one missed.
   Difference: the test keeps its OWN record of what every invented student really did, and at the end compares it with what every screen says
   (teacher table, class board, history, student page). Any difference is a hole. After that come the awkward things real people do.
   Local server, local database, fake Google key, e-mails into a local table. Nothing reaches the live site.
   Run:  node test/simulate-month-2.mjs    (exit code 1 when a check fails; report in $SIM_OUT/month2.json, default /tmp/lf-sim2) */
import { spawn, execFileSync } from "node:child_process";
import { generateKeyPairSync, createSign } from "node:crypto";
import { writeFileSync, rmSync, mkdirSync, readFileSync } from "node:fs";

const PORT = Number(process.env.SIM_PORT || 8795), BASE = `http://127.0.0.1:${PORT}`, SITE = "https://lessonfollowup.com";
const CLIENT = "test-client.apps.googleusercontent.com";
const dir = new URL("..", import.meta.url).pathname;
const outDir = (process.env.SIM_OUT || "/tmp/lf-sim2") + "/"; mkdirSync(outDir, { recursive: true });
const state = outDir + "state"; rmSync(state, { recursive: true, force: true });
const wr = (a) => execFileSync("npx", ["wrangler", ...a, "--persist-to", state], { cwd: dir, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });
const sql = (q) => JSON.parse(wr(["d1", "execute", "lessonfollowup-teachers", "--local", "--json", "--command", q]))[0].results;

const { publicKey, privateKey } = generateKeyPairSync("rsa", { modulusLength: 2048 });
const jwk = { ...publicKey.export({ format: "jwk" }), kid: "sim2", alg: "RS256", use: "sig" };
const b64u = (o) => Buffer.from(typeof o === "string" ? o : JSON.stringify(o)).toString("base64url");
const DAY = 86400000, T0 = Date.UTC(2027, 0, 4, 7, 0, 0); /* Monday 4 January 2027 */
let T = T0;
const at = (d, h = 7, m = 0) => { T = T0 + d * DAY + (h - 7) * 3600000 + m * 60000; };
const idToken = (c) => { const h = b64u({ alg: "RS256", kid: "sim2", typ: "JWT" }), t = Math.floor(Date.now() / 1000), p = b64u({ iss: "https://accounts.google.com", aud: CLIENT, exp: t + 36000, iat: t, email_verified: true, ...c }); return h + "." + p + "." + createSign("RSA-SHA256").update(h + "." + p).sign(privateKey).toString("base64url"); };

writeFileSync(dir + ".dev.vars", [`DEV_JWKS=${Buffer.from(JSON.stringify({ keys: [jwk] })).toString("base64")}`, "DEV_OUTBOX=1", "DEV_CLOCK=1", `GOOGLE_CLIENT_ID=${CLIENT}`, `ALLOWED_ORIGINS=${SITE}`, "ADMIN_EMAILS=owner@example.com", "NOTIFY_EMAIL=owner@example.com", "GAME_READY_MS=0"].join("\n") + "\n");
wr(["d1", "execute", "lessonfollowup-teachers", "--local", "--file=schema.sql"]);
const srv = spawn("npx", ["wrangler", "dev", "--local", "--persist-to", state, "--port", String(PORT), "--ip", "127.0.0.1", "--test-scheduled"], { cwd: dir, stdio: ["ignore", "pipe", "pipe"], detached: true });
let slog = ""; srv.stdout.on("data", (d) => (slog += d)); srv.stderr.on("data", (d) => (slog += d));
const stop = () => { try { process.kill(-srv.pid, "SIGTERM"); } catch { /* already gone */ } };
process.on("exit", stop);
let calls = 0;
async function call(path, { method, token, body, ip = "1.1.1.1" } = {}) {
  calls++;
  const h = { Origin: SITE, "X-Dev-Now": String(T), "CF-Connecting-IP": ip }; if (token) h.Authorization = "Bearer " + token; if (body) h["Content-Type"] = "application/json";
  for (let i = 0; ; i++) { try { const r = await fetch(BASE + path, { method: method || (body ? "POST" : "GET"), headers: h, body: body ? JSON.stringify(body) : undefined }); return { status: r.status, data: await r.json().catch(() => null) }; } catch (e) { if (i > 3) throw e; await new Promise((x) => setTimeout(x, 300)); } }
}
let seed = 7; const rnd = () => ((seed = (seed * 1664525 + 1013904223) % 4294967296) / 4294967296); const int = (n) => Math.floor(rnd() * n);

/* ---------- records ---------- */
const people = [], checks = [];
const person = (name, type, role, o = {}) => { const p = { name, type, role, ...o }; people.push(p); return p; };
/* who = the tester who would notice; sev = how bad it is when it fails; what = the thing that must be true */
const check = (id, who, sev, what, ok, saw = "") => { checks.push({ id, who: who.name, sev, what, ok: !!ok, saw: String(saw).slice(0, 300) }); console.log((ok ? "  ok   " : "  HOLE ") + id + " [" + sev + "] " + what + (ok || !saw ? "" : "  -> saw: " + String(saw).slice(0, 200))); };

/* ---------- people ---------- */
const teacher = (name, role, mode) => person(name, "Teacher", role, { mode, email: name.toLowerCase().normalize("NFD").replace(/[^a-z ]/g, "").replace(" ", ".") + "@demo.test" });
const radka = teacher("Radka Malá", "Private tutor with 40 students, gives 1 to 3 exercises to each every week", "private");
const pavel = teacher("Pavel Šťastný", "School teacher, classes 6.A and 6.B on one school Wi-Fi", "school");
const ivana = teacher("Ivana Dušková", "Private tutor with groups, result e-mails switched off", "private");
const tomas = teacher("Tomáš Bureš", "Posts one open link to a big Facebook group, no student list", "private");
const simona = teacher("Simona Vávrová", "Tidies up: merges, renames, moves, deletes", "private");
const karel = teacher("Karel Moravec", "Tries his own homework links before sending them", "private");
const teachers = [radka, pavel, ivana, tomas, simona, karel];
const pupil = (name, type, role, o) => person(name, type, role, { did: ("d" + (seed + people.length * 7919).toString(36) + "xxxxxxxxxxxx").slice(0, 16), ip: "90.0.0." + people.length, p: 0.55 + rnd() * 0.45, ...o });
const NAMED = "Student (picks name from list)", PAGE = "Student (own private page)", TYPED = "Student (types own name)", ACC = "Student (Google account)";
const rs = ["Alena Bílá", "Bohdan Čech", "Cyril Doubek", "Dita Erbanová", "Emil Fojtík", "Gita Hrubá"].map((n) => pupil(n, PAGE, "Radka's student", { t: radka }));
const ps = ["Šárka Žižková", "Řehoř Ďásek", "Jan Novák", "Jan Novák", "Lada Malá", "Milan Tůma", "Nikol Ježková", "Oto Písař"].map((n, i) => pupil(n + (i === 3 ? " (2)" : ""), NAMED, "Class 6.A", { t: pavel, cls: "6.A", ip: "81.1.1.1" }));
const pb = ["Petra Quisová", "Radim Slaný", "Tána Ulrichová", "Jan Novák"].map((n) => pupil(n, NAMED, "Class 6.B", { t: pavel, cls: "6.B", ip: "81.1.1.1" }));
const is = ["Viktor Wolf", "Xenie Zachová", "Aleš Brož", "Běla Coufalová"].map((n, i) => pupil(n, NAMED, i < 2 ? "Group Mondays" : "Group Fridays", { t: ivana, cls: i < 2 ? "Mondays" : "Fridays" }));
const ts = [["Šimon Říha", "šimon říha"], ["Šimon Říha", "ŠIMON ŘÍHA"], ["Žaneta Čápová", "Zaneta Capova"]];
const typers = [pupil("Šimon Říha", TYPED, "Types his name differently every time", { t: tomas }), pupil("Žaneta Čápová", TYPED, "Types her name without háčky on the phone", { t: tomas })];
const ss = ["Denisa Eliášová", "Filip Gott", "Helena Ivanová"].map((n) => pupil(n, NAMED, "Simona's student", { t: simona }));
const accs = ["Igor Jonák", "Klára Lišková", "Matouš Nový"].map((n) => pupil(n, ACC, "Practises alone, phone and laptop"));
const visitor = pupil("Olga Pokorná", "Student (no account)", "Shares a tablet with a classmate", { t: karel });

const cat = JSON.parse(readFileSync(dir + "../practice/catalog.json", "utf8"));
const scored = cat.filter((x) => !/Spin the wheel|Speaking/.test(x.y)), talk = cat.filter((x) => /Spin the wheel|Speaking/.test(x.y));
const one = (x) => ({ kind: "exercise", title: x.t, url: SITE + "/practice/play.html?e=" + x.i, exs: [x] });
const many = (xs) => ({ kind: "playlist", title: "Playlist: " + xs.map((x) => x.t).join(" + ").slice(0, 100), url: SITE + "/practice/playlist.html?p=" + xs.map((x) => x.i).join(",") + "&t=Homework", exs: xs });
const pickEx = () => scored[int(scored.length)];
const give = async (t, hw, to) => { const { exs, ...b } = hw; const r = await call("/shares", { token: t.token, body: { ...b, ...to } }); if (r.status !== 200) throw new Error("share " + r.status + JSON.stringify(r.data)); return { ...r.data.share, exs, t, given: T, to }; };

/* what the browser does when a student finishes ONE exercise of a homework link. truth = what really happened. */
const truth = new Map(); /* code|sid -> {parts:{ex:{r,n}}, tries, exs} */
async function finish(s, sh, x, { send = false, note = "", lose = false } = {}) {
  const isTalk = /Spin the wheel|Speaking/.test(x.y), total = 8, right = 3 + int(6);
  const score = isTalk ? undefined : { right, total }, mistakes = isTalk ? [] : Array.from({ length: total - right }, (_, i) => "wrong " + i + " → right " + i);
  const b = { code: sh.code, sid: s.sid, did: s.did, score, done: true, mistakes, secs: 60 + int(200), ex: sh.exs.length > 1 ? x.i : undefined, exTitle: sh.exs.length > 1 ? x.t : undefined };
  const r = await call("/report", { body: b, ip: s.ip });
  if (send) await call("/send", { body: { ...b, name: s.name, note, saved: r.status === 200 }, ip: s.ip });
  const k = sh.code + "|" + s.sid, o = truth.get(k) || { parts: {}, tries: 0, s, sh }; o.parts[x.i] = isTalk ? { r: 0, n: 0 } : { r: right, n: total }; o.tries++; truth.set(k, o);
  return r;
}
const sums = (o) => Object.values(o.parts).reduce((a, p) => ({ r: a.r + p.r, n: a.n + p.n }), { r: 0, n: 0 });

let fatal = null;
try {
  for (let i = 0; ; i++) { try { await fetch(BASE + "/"); break; } catch { if (i > 80) throw new Error("server did not start\n" + slog); await new Promise((r) => setTimeout(r, 400)); } }
  /* ===== first day ===== */
  at(0);
  for (const [i, t] of teachers.entries()) { const r = await call("/auth/google", { body: { credential: idToken({ sub: "t" + i, email: t.email, name: t.name }) }, ip: "70.0.0." + i }); t.token = r.data.token; await call("/me", { token: t.token, body: { mode: t.mode } }); }
  await call("/me", { token: ivana.token, body: { emailResults: false } });
  for (const s of rs) { s.sid = (await call("/students", { token: radka.token, body: { name: s.name, note: "goal: B1 exam" } })).data.id; s.page = (await call("/students/" + s.sid + "/link", { token: radka.token, body: {} })).data.token; }
  const crowd = Array.from({ length: 34 }, (_, i) => "Student " + String(i + 1).padStart(2, "0"));
  await call("/students", { token: radka.token, body: { names: crowd.join("\n") } });
  const G = {}; for (const [t, n] of [[pavel, "6.A"], [pavel, "6.B"], [ivana, "Mondays"], [ivana, "Fridays"], [simona, "Evening"]]) G[n] = (await call("/groups", { token: t.token, body: { name: n } })).data.group.id;
  const listA = ps.map((s) => s.name.replace(" (2)", "")); await call("/students", { token: pavel.token, body: { group: G["6.A"], names: listA.join("\n") } });
  await call("/students", { token: pavel.token, body: { group: G["6.B"], names: pb.map((s) => s.name).join("\n") } });
  await call("/students", { token: ivana.token, body: { group: G.Mondays, names: is.slice(0, 2).map((s) => s.name).join("\n") } });
  await call("/students", { token: ivana.token, body: { group: G.Fridays, names: is.slice(2).map((s) => s.name).join("\n") } });
  await call("/students", { token: simona.token, body: { group: G.Evening, names: ss.map((s) => s.name).join("\n") } });
  /* each student finds their own name in the list the homework link shows */
  const openAs = async (s, sh) => { const h = await call("/h/" + sh.code, { ip: s.ip }); await call("/h/" + sh.code + "/open", { body: { did: s.did }, ip: s.ip }); if (!s.sid) { const me = (h.data.students || []).find((x) => x.name === s.name); if (me) s.sid = me.id; } return h; };

  /* ===== the month ===== */
  const hw = [];
  const crowdIds = (await call("/students", { token: radka.token })).data.students.filter((x) => /^Student/.test(x.name)).map((x) => x.id);
  for (let d = 0; d < 30; d++) {
    const w = d % 7;
    if (w === 0) { at(d, 8); /* Radka: everyone gets their own homework, 1 to 3 exercises */
      for (const [i, s] of rs.entries()) { const n = 1 + (i + Math.floor(d / 7)) % 3, xs = Array.from({ length: n }, pickEx); if (i === 5) xs[0] = talk[int(talk.length)]; T += 60000; hw.push(await give(radka, n > 1 ? many(xs) : one(xs[0]), { student: s.sid })); hw.at(-1).who = [s]; }
      for (const id of crowdIds) { T += 20000; await give(radka, one(pickEx()), { student: id }); await give(radka, one(pickEx()), { student: id }); } }
    if (w === 1 || w === 3) { at(d, 9); for (const [n, g] of [["6.A", ps], ["6.B", pb]]) { hw.push(await give(pavel, w === 1 ? one(pickEx()) : many([pickEx(), pickEx()]), { group: G[n] })); hw.at(-1).who = g; } }
    if (w === 2) { at(d, 9); hw.push(await give(ivana, many([pickEx(), talk[int(talk.length)], pickEx()]), { group: G.Mondays })); hw.at(-1).who = is.slice(0, 2); hw.push(await give(ivana, one(talk[int(talk.length)]), { group: G.Fridays })); hw.at(-1).who = is.slice(2); }
    if (w === 4) { at(d, 9); hw.push(await give(simona, one(pickEx()), { group: G.Evening })); hw.at(-1).who = ss; }
    /* evenings: students open the link, do all / a part / nothing, some try again, some also press Send */
    for (const h of hw.filter((x) => T - x.given < 3 * DAY)) for (const s of h.who) {
      if ((s.seen = s.seen || {})[h.code] > 1 || rnd() > s.p * 0.6) continue; s.seen[h.code] = (s.seen[h.code] || 0) + 1;
      at(d, 15 + int(6), int(60)); await openAs(s, h); const todo = rnd() < 0.7 ? h.exs : h.exs.slice(0, 1);
      for (const x of todo) { T += 240000; const r = await finish(s, h, x, { send: rnd() < 0.3 }); if (r.status !== 200) s.err = r.status + " " + (r.data && r.data.error); }
    }
  }

  /* ===== the record against every screen ===== */
  at(30, 8); for (const [i, t] of teachers.entries()) t.token = (await call("/auth/google", { body: { credential: idToken({ sub: "t" + i, email: t.email, name: t.name }) }, ip: "70.0.2." + i })).data.token; /* somebody who never opened the page for 30 days signs in again */
  console.log("month finished: " + hw.length + " homeworks followed, " + truth.size + " done or started, " + calls + " requests");
  const boards = new Map(); const mism = { missing: [], score: [], part: [], tries: [], ghost: [] };
  for (const h of hw) { const b = (await call("/board?code=" + h.code, { token: h.t.token })).data; boards.set(h.code, b);
    for (const s of h.who) { const row = b.rows.find((r) => r.id === s.sid), o = truth.get(h.code + "|" + s.sid);
      if (!o) { if (row && row.done) mism.ghost.push(s.name); continue; }
      if (!row || !(row.done || row.started)) { mism.missing.push(s.name + ": " + Object.keys(o.parts).join("+")); continue; }
      const q = sums(o), need = new Set(h.exs.map((x) => x.i)).size, have = Object.keys(o.parts).length;
      if (row.right !== q.r || row.total !== q.n) mism.score.push(`${s.name}: did ${q.r}/${q.n}, teacher sees ${row.right}/${row.total}`);
      if (row.done !== (have >= need)) mism.part.push(`${s.name} finished ${have} of ${need}, teacher sees ${row.done ? "done" : "not done"}`);
      const tries = Math.ceil(o.tries / have); if (have === 1 && row.attempts !== o.tries) mism.tries.push(`${s.name}: ${o.tries} real, ${row.attempts} shown (${tries})`); } }
  const talkMiss = mism.missing.filter((m) => talk.some((x) => m.includes(x.i)));
  check("A1", is[2], "high", "Speaking and wheel homework (no score) shows as done for the teacher when the student did it", !talkMiss.length, talkMiss.length + " finished but shown as not done, e.g. " + talkMiss[0]);
  check("A2", ps[0], "high", "Every other finished homework reaches the teacher", mism.missing.length === talkMiss.length, mism.missing.filter((m) => !talkMiss.includes(m)).slice(0, 3));
  check("A3", radka, "high", "A homework of 2 or 3 exercises counts as done only when all of them are done", !mism.part.length, mism.part.length + " wrong, e.g. " + mism.part[0]);
  check("A4", rs[1], "medium", "The score of a homework with several exercises is the sum of them, not just the last one", !mism.score.length, mism.score.length + " wrong, e.g. " + mism.score[0]);
  check("A5", ps[4], "medium", "Finishing once and then pressing Send counts as one try, not two", !mism.tries.length, mism.tries.length + " wrong, e.g. " + mism.tries[0]);
  check("A6", pavel, "high", "Nobody is shown as done who did not do it", !mism.ghost.length, mism.ghost[0]);
  const errs = people.filter((s) => s.err); check("A7", ps[6], "medium", "No student saw an error during the month", !errs.length, errs.map((s) => s.name + " " + s.err).slice(0, 2));
  /* the private table and each student's own page agree with the board */
  let pageBad = [], histBad = [];
  for (const s of rs) { const pg = (await call("/my/" + s.page, { ip: s.ip })).data.items, hist = (await call("/students/" + s.sid + "/results", { token: radka.token })).data;
    for (const h of hw.filter((x) => x.who.includes(s))) { const o = truth.get(h.code + "|" + s.sid), it = pg.find((x) => x.code === h.code), all = o && Object.keys(o.parts).length >= new Set(h.exs.map((x) => x.i)).size; if (!it || !!it.done !== !!all) pageBad.push(s.name + ": " + (it ? (it.done ? "page says done, it is not" : "page says to do, it is done") : "missing")); if (!hist.given.some((g) => g.code === h.code)) histBad.push(h.title); } }
  check("A8", rs[0], "high", "The student's own page says 'to do' until all exercises are done", !pageBad.length, pageBad.length + " wrong, e.g. " + pageBad[0]);
  check("A9", radka, "medium", "History lists every homework given", !histBad.length, histBad.length);
  { const ov = (await call("/overview", { token: radka.token })).data; const since = Math.floor(T / 1000) - 7 * 86400; const nothing = ov.students.filter((x) => !ov.cols.some((c) => c.created >= since && x.cells[c.code] && x.cells[c.code].assigned));
    check("A10", radka, "high", "With 40 students and homework for each every week, nobody is shown as 'nothing this week' by mistake", !nothing.length, nothing.length + " of " + ov.students.length + " students shown with no homework although they got some 1 or 2 days ago"); }
  { const h = await give(pavel, one(pickEx()), { group: G["6.A"] }); await call("/report", { body: { code: h.code, sid: ps[0].sid, did: ps[0].did, score: { right: 6, total: 8 }, done: true }, ip: ps[0].ip }); const l = (await call("/board?code=" + h.code, { token: pavel.token })).data; check("A11", pavel, "low", "The class average counts results that arrived by themselves (without pressing Send)", l.share.avgScore === 75, "average: " + l.share.avgScore); }

  /* ===== awkward things: students ===== */
  { const h = await give(radka, one(pickEx()), { student: rs[0].sid }); const before = (await call("/students", { token: radka.token })).data.students.length;
    const r = await call("/send", { body: { code: h.code, name: "Alenka B", did: rs[0].did, score: { right: 6, total: 8 }, mistakes: [] }, ip: rs[0].ip }); const st = (await call("/students", { token: radka.token })).data.students;
    check("B1", rs[0], "medium", "Typing a nickname on a personal link does not add a stranger to the teacher's list", st.length === before, st.length - before + " extra student(s)"); check("B2", rs[0], "high", "...and the result still belongs to the right student", r.data.saved === true, JSON.stringify(r.data)); }
  { const h = await give(tomas, one(pickEx()), {}); for (const n of ["Šimon Říha", "šimon říha", "ŠIMON ŘÍHA"]) await call("/send", { body: { code: h.code, name: n, did: typers[0].did, score: { right: 5, total: 8 } }, ip: typers[0].ip });
    for (const n of ["Žaneta Čápová", "Zaneta Capova"]) await call("/send", { body: { code: h.code, name: n, did: typers[1].did, score: { right: 5, total: 8 } }, ip: typers[1].ip });
    const n = (await call("/students", { token: tomas.token })).data.students.map((x) => x.name); check("B3", typers[0], "medium", "Šimon Říha, šimon říha and ŠIMON ŘÍHA are one student", n.filter((x) => /imon/i.test(x)).length === 1, n.join(", ")); check("B4", typers[1], "medium", "A Czech name typed without háčky and čárky finds the same student", n.filter((x) => /aneta/i.test(x)).length === 1, n.join(", ")); }
  { const h = await give(pavel, one(pickEx()), { group: G["6.B"] }); await call("/send", { body: { code: h.code, name: "Lada", did: "newkid0000000001", score: { right: 2, total: 8 } }, ip: "81.1.1.1" }); await call("/students", { token: pavel.token, body: { group: G["6.A"], name: "Eliška" } });
    await call("/send", { body: { code: h.code, name: "Eliška", did: "newkid0000000002", score: { right: 1, total: 8 } }, ip: "81.1.1.1" }); const b = (await call("/board?code=" + h.code, { token: pavel.token })).data; const e = b.rows.find((x) => x.name === "Eliška");
    check("B5", pb[0], "medium", "Eliška who types her name on the 6.B link is not mixed up with Eliška from 6.A", e && !e.outside, JSON.stringify(e)); }
  { const h = await give(ivana, one(pickEx()), { group: G.Mondays }); const m0 = sql("SELECT COUNT(*) AS n FROM outbox WHERE to_addr = '" + ivana.email + "'")[0].n; const r = await call("/send", { body: { code: h.code, sid: is[0].sid, name: is[0].name, did: is[0].did, score: { right: 6, total: 8 }, note: "I will miss the lesson on Monday" }, ip: is[0].ip });
    const box = sql("SELECT body FROM outbox WHERE to_addr = '" + ivana.email + "'"); check("B6", is[0], "high", "A message a student writes to the teacher arrives even when result e-mails are off", box.length > m0 && /miss the lesson/.test(box.at(-1).body), "student was told '" + (r.data.ok ? "Sent" : "error") + "', teacher got " + (box.length - m0) + " e-mails");
    const r2 = await call("/send", { body: { code: h.code, sid: "zzzzzzzzzz", name: "Viktor", did: is[0].did, score: { right: 6, total: 8 } }, ip: is[0].ip }); const box2 = sql("SELECT body FROM outbox WHERE to_addr = '" + ivana.email + "'");
    check("B7", is[1], "high", "A result that could not be saved is never answered with 'Sent'", r2.status !== 200 || r2.data.saved || box2.length > box.length, JSON.stringify(r2.data)); }
  { const h = await give(tomas, one(pickEx()), {}); let bad = 0, first = ""; for (let i = 0; i < 130; i++) { T += 8000; const r = await call("/send", { body: { code: h.code, name: "Fan " + i, did: "fan" + String(i).padStart(11, "0"), score: { right: 5, total: 8 } }, ip: "77.0." + (i >> 8) + "." + (i & 255) }); if (r.status !== 200) { bad++; first = first || r.data.error; } }
    check("B8", tomas, "high", "130 people can hand in on one popular link in a day", !bad, bad + " refused: " + first); const b = await call("/board?code=" + h.code, { token: tomas.token }); check("B9", tomas, "high", "The results of a link with more than 100 students open", b.status === 200 && b.data.done >= 100, b.status + " " + JSON.stringify(b.data).slice(0, 80)); }

  /* ===== awkward things: teachers ===== */
  { await call("/students", { token: pavel.token, body: { group: G["6.A"], names: listA.concat("Úplně Nový").join("\n") } }); const n = (await call("/students?group=" + G["6.A"], { token: pavel.token })).data.students.map((x) => x.name);
    check("C1", pavel, "high", "Pasting the class list again with one new pupil adds only the new one", n.filter((x) => x === "Lada Malá").length === 1 && n.includes("Úplně Nový") && n.filter((x) => x.startsWith("Jan Novák")).length === 2, n.length + " pupils now, Lada Malá is there " + n.filter((x) => x.startsWith("Lada")).length + "x"); }
  { const big = Array.from({ length: 340 }, (_, i) => "Žák " + i).join("\n"); const g = (await call("/groups", { token: pavel.token, body: { name: "Whole school" } })).data.group.id; const r = await call("/students", { token: pavel.token, body: { group: g, names: big } }); const n = (await call("/students?group=" + g, { token: pavel.token })).data.students.length;
    check("C2", pavel, "medium", "Pasting 340 names adds all of them or says clearly that it did not", n === 340 || r.status !== 200, r.status + ", added " + n + " of 340, nothing said"); await call("/groups/" + g, { method: "DELETE", token: pavel.token }); }
  { /* Simona: 'Filip G.' and 'Filip Gott' are the same person; the second has personal homework and a private page */
    const f = ss[1], alt = (await call("/students", { token: simona.token, body: { name: "Filip G.", email: "filip@demo.test", note: "allergic to phrasal verbs" } })).data.id; const pg = (await call("/students/" + alt + "/link", { token: simona.token, body: {} })).data.token;
    const h1 = await give(simona, one(pickEx()), { student: alt }), h2 = await give(simona, one(pickEx()), { student: alt }); await call("/report", { body: { code: h1.code, sid: alt, did: f.did, score: { right: 7, total: 8 }, done: true } });
    await call("/students/" + alt + "/merge", { token: simona.token, body: { into: f.sid } });
    const x = await call("/h/" + h2.code); const r = await call("/report", { body: { code: h2.code, sid: x.data.student ? x.data.student.id : f.sid, did: f.did, score: { right: 7, total: 8 }, done: true } }); check("C3", simona, "high", "After merging two entries of one student, the personal links they already have still work", r.status === 200, r.status + " " + (r.data && r.data.error));
    const p = await call("/my/" + pg); check("C4", f, "medium", "...and so does their private page", p.status === 200 && p.data.items.some((i) => i.code === h1.code && i.done), p.status + " " + JSON.stringify(p.data).slice(0, 90));
    const st = (await call("/overview", { token: simona.token })).data.students.find((s) => s.id === f.sid); check("C5", simona, "low", "...and the e-mail and note are not thrown away", st.email === "filip@demo.test" && /allergic/.test(st.note), JSON.stringify({ email: st.email, note: st.note })); }
  { const a = (await call("/students", { token: simona.token, body: { name: "Pokus Smazat" } })).data.id, h = await give(simona, one(pickEx()), { student: a }); await call("/students/" + a, { method: "DELETE", token: simona.token }); const x = (await call("/h/" + h.code)).data; await call("/send", { body: { code: h.code, name: "Pokus", did: "deleted000000001", score: { right: 1, total: 8 } } });
    const n = (await call("/students", { token: simona.token })).data.students.some((s) => /^Pokus/.test(s.name)); check("C6", simona, "medium", "Deleting a student switches off the links made only for them, so they do not come back", !x.active && !n, "link still open: " + x.active + ", student is back on the list: " + n); }
  { const h = await give(karel, one(pickEx()), {}); const x = await call("/h/" + h.code, { token: karel.token }), y = await call("/h/" + h.code, { token: radka.token }), z = await call("/h/" + h.code); check("C7", karel, "medium", "A teacher opening their own link is recognised, so trying it does not mark a student as done", x.data.mine === true && !y.data.mine && !z.data.mine, JSON.stringify([x.data.mine, y.data.mine, z.data.mine])); }
  { const g = (await call("/groups", { token: simona.token, body: { name: "Tpyo" } })).data.group.id, s = (await call("/students", { token: simona.token, body: { name: "Kept Student", groupName: "Tpyo" } })).data.id; await call("/groups/" + g, { token: simona.token, body: { remove: true } }); const l = (await call("/students", { token: simona.token })).data.students.find((x) => x.id === s);
    check("C8", simona, "medium", "A group can be removed without deleting the students in it", l && !l.group_id, l ? "group still set" : "student was deleted too"); }
  { const h = await give(pavel, one(pickEx()), { group: G["6.B"] }); await call("/students", { token: pavel.token, body: { group: G["6.B"], names: "Pozdní Žák" } }); const b = (await call("/board?code=" + h.code, { token: pavel.token })).data; check("C9", pavel, "low", "A name added right after giving the homework is on that homework's list", b.rows.some((r) => r.name === "Pozdní Žák"));
    at(33, 8); await call("/students", { token: pavel.token, body: { group: G["6.B"], names: "Únorový Žák" } }); const b2 = (await call("/board?code=" + h.code, { token: pavel.token })).data; check("C10", pavel, "medium", "In a class table, a pupil who came three days later is not shown as 'not yet' for the old homework", !b2.rows.some((r) => r.name === "Únorový Žák"), "listed as not done"); }

  /* ===== student accounts on two devices ===== */
  for (const [i, s] of accs.entries()) { s.tok = (await call("/learner/auth", { body: { credential: idToken({ sub: "l" + i, email: "l" + i + "@demo.test", name: s.name }) }, ip: s.ip })).data.token; }
  const put = (s, data) => call("/learner/data", { method: "PUT", token: s.tok, body: { data }, ip: s.ip }), get = async (s) => (await call("/learner/data", { token: s.tok, ip: s.ip })).data.data;
  const now = () => Math.floor(T / 1000), W = (w, n, t, u) => ({ w, d: "", cz: "", f: "", n, t, u }), D = Math.floor(T / DAY);
  await put(accs[0], { days: ["2027-01-05"], words: [W("borrow", 3, T, now() - 90), W("lend", 1, T, now() - 90)], mistakes: ["past-simple-regular"], drill: { truck: [3, D + 7, now() - 90] } }); T += 60000;
  await put(accs[0], { days: ["2027-01-05"], words: [W("borrow", 0, T + DAY, now())], mistakes: [], drill: { truck: [2, D + 3, now()] }, gone: { "w:lend": [now(), 0], "m:past-simple-regular": [now(), 0] } });
  let g0 = await get(accs[0]); check("D1", accs[0], "medium", "A word removed from My words stays removed", !g0.words.some((w) => w.w === "lend"), g0.words.map((w) => w.w)); check("D2", accs[0], "medium", "An exercise repeated without a mistake leaves the Mistakes list for good", !g0.mistakes.length, g0.mistakes); check("D3", accs[0], "medium", "A word marked 'Again' comes back tomorrow, not in three weeks", g0.words.find((w) => w.w === "borrow").n === 0, "step " + g0.words.find((w) => w.w === "borrow").n); check("D4", accs[0], "low", "A drilled word that was wrong goes one bean down", g0.drill.truck[0] === 2, g0.drill.truck);
  T += 60000; await put(accs[0], { days: [], words: [W("lend", 0, T, now())], mistakes: ["past-simple-regular"], gone: { "w:lend": [now(), 1], "m:past-simple-regular": [now(), 1] } }); g0 = await get(accs[0]); check("D5", accs[0], "medium", "A removed word can be saved again", g0.words.some((w) => w.w === "lend") && g0.mistakes.length === 1);
  await put(accs[1], { days: ["2027-01-05", "2027-01-06"], words: [W("hello", 1, T, now())], mistakes: [] }); await put(accs[1], { days: ["2027-01-07"], words: [], mistakes: [] }); g0 = await get(accs[1]); check("D6", accs[1], "high", "A second device saving first does not wipe the first one (fixed after the first run)", g0.days.length === 3 && g0.words.length === 1);
  for (let d = 34; d < 34 + 130; d += 13) { at(d); await call("/learner/me", { token: accs[2].tok }); } check("D7", accs[2], "low", "A student who practises all the time is not signed out after 90 days", (await call("/learner/me", { token: accs[2].tok })).status === 200);

  /* ===== spring: the results of January are deleted after 90 days ===== */
  at(100, 8); for (const t of teachers) { const r = await call("/auth/google", { body: { credential: idToken({ sub: "t" + teachers.indexOf(t), email: t.email, name: t.name }) }, ip: "70.0.1." + teachers.indexOf(t) }); t.token = r.data.token; }
  await fetch(BASE + "/cdn-cgi/handler/scheduled").catch(() => {});
  { const old = hw.find((h) => h.who[0] === rs[0] && h.given < T - 91 * DAY && (truth.get(h.code + "|" + rs[0].sid) || 0)) || hw[0]; const s = old.who[0]; const pg = (await call("/my/" + s.page)).data.items, hist = (await call("/students/" + s.sid + "/results", { token: radka.token })).data;
    check("E1", rs[0], "high", "Homework done in January is not shown as 'to do' in April, when the old results are deleted", !pg.some((x) => !x.done && x.given < T / 1000 - 90 * 86400), pg.filter((x) => !x.done && x.given < T / 1000 - 90 * 86400).length + " old homeworks are back as 'Not done yet'"); check("E2", radka, "high", "...and the teacher's history and Remind message do not say so either", !hist.given.some((x) => x.created_at < T / 1000 - 90 * 86400 && !hist.results.some((r) => r.code === x.code)), hist.given.length + " old ones listed as not done"); }
  if (process.env.SEED) writeFileSync(outDir + "seed.json", JSON.stringify({ base: BASE, now: T, radka: radka.token, page: rs[0].page }));
} catch (e) { fatal = e; console.error("SIM ERROR", e, slog.slice(-1500)); }

const holes = checks.filter((c) => !c.ok);
writeFileSync(outDir + "month2.json", JSON.stringify({ people: people.map(({ name, type, role }) => ({ name, type, role })), checks, requests: calls }, null, 1));
console.log(`\n${checks.length - holes.length} of ${checks.length} checks hold, ${holes.length} holes; ${people.length} people, ${calls} requests`);
stop(); setTimeout(() => process.exit(fatal || holes.length ? 1 : 0), 300);
