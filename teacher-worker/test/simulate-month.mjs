/* One simulated month of the teacher + student system, against a LOCAL server and LOCAL database.
   Nothing here touches the live site: Google sign-in is faked (a local key), e-mails go to a local "outbox" table, time is moved by the
   test clock (DEV_CLOCK, an X-Dev-Now header), and every tester is invented.
   Run:  node test/simulate-month.mjs   -> prints what happened and writes test/sim-output/{log.json,findings.json}
   Findings are recorded with F(...) when the system does something a real teacher or student would call wrong. */
import { spawn, execFileSync } from "node:child_process";
import { generateKeyPairSync, createSign } from "node:crypto";
import { writeFileSync, rmSync, mkdirSync } from "node:fs";

const PORT = 8791, BASE = `http://127.0.0.1:${PORT}`, ORIGIN = "https://lessonfollowup.com";
const CLIENT = "test-client.apps.googleusercontent.com";
const dir = new URL("..", import.meta.url).pathname;
const outDir = (process.env.SIM_OUT || "/tmp/lf-sim") + "/"; mkdirSync(outDir, { recursive: true });
const wr = (args) => execFileSync("npx", ["wrangler", ...args], { cwd: dir, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });
const sql = (q) => JSON.parse(wr(["d1", "execute", "lessonfollowup-teachers", "--local", "--json", "--command", q]))[0].results;

const { publicKey, privateKey } = generateKeyPairSync("rsa", { modulusLength: 2048 });
const jwk = { ...publicKey.export({ format: "jwk" }), kid: "sim1", alg: "RS256", use: "sig" };
const b64u = (o) => Buffer.from(typeof o === "string" ? o : JSON.stringify(o)).toString("base64url");
let T = Date.UTC(2026, 11, 28, 7, 0, 0); /* Monday 28 Dec 2026, 07:00 UTC: the simulated clock */
function idToken(claims) {
  const h = b64u({ alg: "RS256", kid: "sim1", typ: "JWT" }), t = Math.floor(T / 1000);
  const p = b64u({ iss: "https://accounts.google.com", aud: CLIENT, exp: t + 3600, iat: t, email_verified: true, ...claims });
  return h + "." + p + "." + createSign("RSA-SHA256").update(h + "." + p).sign(privateKey).toString("base64url");
}

rmSync(dir + ".wrangler/state", { recursive: true, force: true });
writeFileSync(dir + ".dev.vars", [
  `DEV_JWKS=${Buffer.from(JSON.stringify({ keys: [jwk] })).toString("base64")}`, "DEV_OUTBOX=1", "DEV_CLOCK=1",
  `GOOGLE_CLIENT_ID=${CLIENT}`, `ALLOWED_ORIGINS=${ORIGIN}`, "ADMIN_EMAILS=owner@example.com", "NOTIFY_EMAIL=owner@example.com", "GAME_READY_MS=0",
  /* production limits are NOT overridden: the point is to see how the real numbers behave */
].join("\n") + "\n");
wr(["d1", "execute", "lessonfollowup-teachers", "--local", "--file=schema.sql"]);
const srv = spawn("npx", ["wrangler", "dev", "--local", "--port", String(PORT), "--ip", "127.0.0.1", "--test-scheduled"], { cwd: dir, stdio: ["ignore", "pipe", "pipe"], detached: true });
let slog = ""; srv.stdout.on("data", (d) => (slog += d)); srv.stderr.on("data", (d) => (slog += d));
const stop = () => { try { process.kill(-srv.pid, "SIGTERM"); } catch {} };
process.on("exit", stop);

async function call(path, { method = "GET", token, body, ip = "1.1.1.1" } = {}) {
  const h = { Origin: ORIGIN, "X-Dev-Now": String(T), "CF-Connecting-IP": ip };
  if (token) h.Authorization = "Bearer " + token;
  if (body) h["Content-Type"] = "application/json";
  let r; for (let i = 0; ; i++) { try { r = await fetch(BASE + path, { method, headers: h, body: body ? JSON.stringify(body) : undefined }); break; } catch (e) { if (i > 2) throw e; await new Promise((x) => setTimeout(x, 300)); } } /* an idle kept-open connection can be closed */
  return { status: r.status, data: await r.json().catch(() => null) };
}
const DAYMS = 86400000;
const setDay = (d, h = 7, m = 0) => { T = Date.UTC(2026, 11, 28 + d, h, m, 0); };
const tick = (sec = 20) => { T += sec * 1000; };
let seed = 42; const rnd = () => ((seed = (seed * 1664525 + 1013904223) % 4294967296) / 4294967296);
const pick = (a) => a[Math.floor(rnd() * a.length)];

/* ---- records ---- */
const testers = []; /* {name, type, role, notes} */
const findings = []; /* {tester, type, area, severity, finding, status} */
const add = (name, type, role) => { const t = { name, type, role, found: [] }; testers.push(t); return t; };
const F = (t, area, severity, finding, status = "found") => { findings.push({ tester: t.name, type: t.type, area, severity, finding, status }); t.found.push(finding); console.log(`  [${severity}] ${t.name}: ${finding}`); };
const events = []; const ev = (s) => events.push(`day ${Math.floor((T - Date.UTC(2026, 11, 28)) / DAYMS)}: ${s}`);

/* ---- people ---- */
async function teacherLogin(t, email, name, sub) {
  const r = await call("/auth/google", { method: "POST", body: { credential: idToken({ sub, email, name }), news: false } });
  t.token = r.data.token; t.email = email; return r;
}
const T1 = add("Jana Nováková", "Teacher (school, 2 classes, Google)", "Class teacher, school mode");
const T2 = add("Petr Dvořák", "Teacher (private tutor, Google)", "Tutor with 4 own students, personal pages");
const T3 = add("Lucie Králová", "Teacher (private + groups, Google)", "Tutor with 2 groups and single students");
const T4 = add("Martin Horák", "Teacher (lazy: one general link, Google)", "One WhatsApp link, students type names");
const T5 = add("Eva Procházková", "Teacher (edge cases, Google)", "Switches links off, deletes class, comes back late, deletes account");
const ATT = add("Ivo Černý", "Student-side attacker (no account)", "Tries to read or change another teacher's data");

const classB = ["Anna Svobodová", "Tomáš Kříž", "Eliška Marešová", "Jan Novák", "Jan Novák", "Kateřina Fialová", "David Pospíšil", "Tereza Vlčková", "Filip Beneš", "Adéla Kučerová"];
const classA = ["Matěj Urban", "Natálie Šimková", "Ondřej Král", "Sára Havlíčková", "Jakub Němec", "Veronika Bartošová", "Lukáš Hájek", "Michaela Sedláčková"];
const studs = []; /* {name, type, role, teacher, cls, did, ip, p (chance to do homework), way} */
const mkS = (name, type, role, o) => { const t = add(name, type, role); Object.assign(t, o, { did: "dev" + Math.floor(rnd() * 1e9).toString(36).padEnd(10, "x") }); studs.push(t); return t; };
const sB = classB.map((n, i) => mkS(n + (i === 4 ? " (second)" : ""), "Student (no account, picks name from class list)", "Class 3.B", { teacher: T1, cls: "B", ip: "81.2.3.4", p: [0.9, 0.8, 0.5, 0.7, 0.6, 0.9, 0.3, 0.8, 0.95, 0.4][i], way: "report", realName: n }));
const sA = classA.map((n, i) => mkS(n, "Student (no account, picks name, sends e-mail too)", "Class 4.A", { teacher: T1, cls: "A", ip: "81.2.3.4", p: [0.9, 0.7, 0.6, 0.85, 0.5, 0.95, 0.3, 0.8][i], way: "both", realName: n }));
const sP = ["Karolína Beranová", "Michal Zeman", "Barbora Dostálová", "Adam Kolář"].map((n, i) => mkS(n, "Student (private, personal page link /my)", "Petr's tutee", { teacher: T2, ip: "90.1.1." + (i + 1), p: [0.9, 0.6, 0.3, 0.8][i], way: "my", realName: n }));
const sG = ["Hana Procházková", "Jiří Soukup", "Markéta Doležalová", "Vojtěch Kopecký"].map((n, i) => mkS(n, "Student (private group, picks name, sends e-mail too)", "Lucie's group", { teacher: T3, ip: "90.2.1." + (i + 1), p: [0.9, 0.7, 0.5, 0.8][i], way: "both", realName: n }));
const sL = [["Honza K.", "honza"], ["Honza K.", "Honza  "], ["Eva N.", "eva n"], ["Dan Tichý", "DAN TICHY"]].map(([real, typed], i) => mkS(real + " (as '" + typed + "')", "Student (types own name, no list)", "Martin's WhatsApp group", { teacher: T4, ip: "90.4.1." + (i + 1), p: 0.8, way: "typed", realName: real, typed }));
const sX = mkS("Karel Rychlý", "Student (spammer of the Send button)", "Hits Send 30 times", { teacher: T4, ip: "90.9.9.9", p: 1, way: "typed", realName: "Karel", typed: "Karel" });
const sAcc = ["Zuzana Horáková", "Marek Veselý", "Lenka Kubátová"].map((n, i) => mkS(n, "Student with Google account (sync)", "Self-learner, 2 devices", { teacher: null, ip: "90.5.1." + (i + 1), realName: n }));
const sY = ["Nela Říhová", "Ben Tran"].map((n, i) => mkS(n, "Student, no teacher (self-learner, copy by e-mail)", "Self-learner", { teacher: null, ip: "90.6.1." + (i + 1), realName: n }));
const sGm = ["Sofie Bílá", "Prokop Malý", "Linda Pešková"].map((n, i) => mkS(n, "Student (Quiz Live race game)", "Class game", { teacher: T1, ip: "81.2.3.4", realName: n }));

/* ---- exercise bank ---- */
import { readFileSync } from "node:fs";
const cat = JSON.parse(readFileSync(dir + "../practice/catalog.json", "utf8")); /* real exercises of the site, so the local pages can open them */
const EX = cat.filter((x) => x.y === "Multiple choice" || x.y === "Gap fill").slice(0, 8).map((x) => [x.t, x.i]);
const MIST = ["I goed → I went", "He don't → He doesn't", "much → many", "a → the", "since → for", "I am agree → I agree", "informations → information"];
const url = (slug) => ORIGIN + "/practice/play.html?e=" + slug;
const outbox = () => sql("SELECT to_addr, subject, body, at FROM outbox ORDER BY id");

async function giveHomework(teacher, ex, opts = {}) {
  const r = await call("/shares", { method: "POST", token: teacher.token, body: { kind: "exercise", title: ex[0], url: url(ex[1]), label: opts.label, group: opts.group, student: opts.student }, ip: "88.0.0." + (teacher.email.length % 200) });
  if (r.status !== 200) return { err: r };
  return r.data.share;
}

/* a student takes homework: opens the link, picks / types the name, does the exercise, result goes in */
async function doHomework(s, share, o = {}) {
  const h = await call("/h/" + share.code, { ip: s.ip }); if (h.status !== 200) return { skipped: "link " + h.status };
  await call("/h/" + share.code + "/open", { method: "POST", body: { did: s.did }, ip: s.ip });
  tick(60);
  const total = 10, right = Math.max(0, Math.min(10, Math.round(5 + rnd() * 5 - (o.bad ? 3 : 0))));
  const mistakes = Array.from({ length: total - right }, () => pick(MIST));
  const body = { code: share.code, score: { right, total }, mistakes, secs: 120 + Math.floor(rnd() * 300), did: s.did, exTitle: share.title };
  let r;
  if (s.way === "typed") r = await call("/send", { method: "POST", body: { ...body, name: s.typed, note: "" }, ip: s.ip });
  else {
    const list = h.data.students || []; const me = s.sid ? { id: s.sid } : list.find((x) => x.name === s.realName);
    if (!me) return { skipped: "name not on list", right, total };
    s.sid = me.id;
    if (s.way === "report") r = await call("/report", { method: "POST", body: { ...body, sid: me.id }, ip: s.ip });
    else r = await call("/send", { method: "POST", body: { ...body, sid: me.id, name: s.realName }, ip: s.ip });
  }
  return { status: r.status, data: r.data, right, total };
}

const log = {};
try {
  for (let i = 0; ; i++) { try { await fetch(BASE + "/"); break; } catch { if (i > 80) throw new Error("server did not start\n" + slog); await new Promise((r) => setTimeout(r, 500)); } }
  console.log("server up; simulated clock starts Mon 28 Dec 2026");

  /* ===== DAY 0: sign-ups and set-up ===== */
  setDay(0);
  for (const [t, e, n, sub] of [[T1, "jana.novakova@zs-demo.test", "Jana Nováková", "g1"], [T2, "petr.dvorak@demo.test", "Petr Dvořák", "g2"], [T3, "lucie.kralova@demo.test", "Lucie Králová", "g3"], [T4, "martin.horak@demo.test", "Martin Horák", "g4"], [T5, "eva.prochazkova@demo.test", "Eva Procházková", "g5"]]) { await teacherLogin(t, e, n, sub); tick(120); }
  await call("/me", { method: "POST", token: T1.token, body: { mode: "school" } });
  for (const t of [T2, T3, T4, T5]) await call("/me", { method: "POST", token: t.token, body: { mode: "private" } });
  /* T1: two classes, names pasted in */
  const gB = (await call("/groups", { method: "POST", token: T1.token, body: { name: "3.B" } })).data.group.id;
  const gA = (await call("/groups", { method: "POST", token: T1.token, body: { name: "4.A" } })).data.group.id;
  let r = await call("/students", { method: "POST", token: T1.token, body: { group: gB, names: classB.join("\n") } });
  if (r.data.added !== classB.length) F(T1, "Class list", "medium", `Pasting a class of ${classB.length} names (two pupils are really both called "Jan Novák") added only ${r.data.added}: the second "Jan Novák" is silently dropped as a duplicate, so one real child can never be picked or see their own result.`);
  await call("/students", { method: "POST", token: T1.token, body: { group: gA, names: classA.join("\n") } });
  /* T2: four private students with personal pages */
  for (const s of sP) { const x = await call("/students", { method: "POST", token: T2.token, body: { name: s.realName } }); s.sid = x.data.id; const l = await call("/students/" + s.sid + "/link", { method: "POST", token: T2.token, body: {} }); s.token = l.data.token; }
  /* T3: two groups, plus 4 students */
  const gT = (await call("/groups", { method: "POST", token: T3.token, body: { name: "Adults Tue" } })).data.group.id;
  const gW = (await call("/groups", { method: "POST", token: T3.token, body: { name: "Teens Wed" } })).data.group.id;
  await call("/students", { method: "POST", token: T3.token, body: { group: gT, names: sG.slice(0, 2).map((s) => s.realName).join("\n") } });
  await call("/students", { method: "POST", token: T3.token, body: { group: gW, names: sG.slice(2).map((s) => s.realName).join("\n") } });
  /* T4: no list, one link for everybody (made on Monday) */
  const t4link = await giveHomework(T4, EX[0], { label: "WhatsApp group" });

  /* ===== 30 days ===== */
  const homework = []; /* {share, teacher, group, day} */
  let burst = null, joinedAt = 0, deletedB = null, joinedLate = null, movedS = null, rageDone = false;
  const classLinkCodes = { A: [], B: [] };
  for (let d = 0; d < 30; d++) {
    const dow = (d % 7); /* 0 Mon … 6 Sun */
    setDay(d, 7);
    ev("day starts");
    /* --- teachers give homework --- */
    if (dow === 0 || dow === 3) {
      for (const [cls, gid] of [["B", gB], ["A", gA]]) {
        const sh = await giveHomework(T1, EX[(d + (cls === "A" ? 3 : 0)) % EX.length], { group: gid, label: cls === "B" ? "3.B" : "4.A" }); tick(30);
        if (sh.err) { F(T1, "Give homework", "medium", `Could not give homework on day ${d}: ${sh.err.status} ${JSON.stringify(sh.err.data)}`); continue; }
        homework.push({ sh, teacher: T1, cls, day: d }); classLinkCodes[cls].push(sh);
      }
    }
    if (dow === 1) { for (const s of sP) { const sh = await giveHomework(T2, EX[(d + s.realName.length) % EX.length], { student: s.sid }); tick(15); if (!sh.err) homework.push({ sh, teacher: T2, student: s, day: d }); } }
    if (dow === 2) {
      const sh = await giveHomework(T3, EX[(d + 1) % EX.length], { group: gT }); tick(15); homework.push({ sh, teacher: T3, group: "T", day: d });
      const sh2 = await giveHomework(T3, EX[(d + 2) % EX.length], { group: gW }); tick(15); homework.push({ sh: sh2, teacher: T3, group: "W", day: d });
    }
    if (dow === 4) { const sh = await giveHomework(T4, EX[(d + 4) % EX.length], { label: "WhatsApp group" }); tick(15); homework.push({ sh, teacher: T4, day: d }); }

    /* --- students do it (some in class together, some at home) --- */
    for (const hw of homework.filter((x) => x.day === d || (x.day === d - 1) || (x.day === d - 2 && rnd() < 0.5))) {
      const who = studs.filter((s) => s.teacher === hw.teacher && (hw.cls ? s.cls === hw.cls : hw.student ? s === hw.student : hw.group ? true : true));
      if (hw.group) { /* groups of T3: only the matching students */ }
      for (const s of who) {
        if (hw.group === "T" && !sG.slice(0, 2).includes(s)) continue;
        if (hw.group === "W" && !sG.slice(2).includes(s)) continue;
        if (s === sX) continue;
        s.done = s.done || new Set(); if (s.done.has(hw.sh.code)) continue;
        if (rnd() > (s.p ?? 0.7)) continue;
        if (hw.day === d && hw.cls === "A" && dow === 3) { /* 4.A does it in class, all at the same minute from the school address */ setDay(d, 9, 0); }
        else { setDay(d, 15 + Math.floor(rnd() * 6), Math.floor(rnd() * 60)); }
        const res = await doHomework(s, hw.sh, { bad: s.p < 0.5 });
        s.log = s.log || []; s.log.push({ d, code: hw.sh.code, res });
        if (res.status === 200) s.done.add(hw.sh.code);
        if (res.status && res.status !== 200) { s.fails = s.fails || []; s.fails.push({ d, status: res.status, err: res.data && res.data.error }); }
      }
    }

    /* --- teachers glance at the dashboard on Mondays (keeps them signed in); Martin never does --- */
    if (dow === 0) for (const t of [T1, T2, T3, T5]) { setDay(d, 8); await call("/overview", { token: t.token }); }
    /* --- scripted events --- */
    setDay(d, 17);
    if (d === 1) { /* T4's link: students type names */ }
    if (d === 3) { /* the class-6: a spammer */
      let n429 = 0, n200 = 0; for (let i = 0; i < 30; i++) { const x = await call("/send", { method: "POST", body: { code: t4link.code, name: "Karel", did: sX.did, score: { right: 3, total: 10 }, mistakes: [] }, ip: sX.ip }); if (x.status === 429) n429++; if (x.status === 200) n200++; }
      ev(`spammer: ${n200} sends accepted, ${n429} refused`);
      const mails = (await outbox()).filter((m) => m.to_addr === T4.email); ev(`Martin got ${mails.length} e-mails so far`);
      sX.spam = { n200, n429, mails: mails.length };
    }
    if (d === 8) { /* new pupil joins 3.B */
      await call("/students", { method: "POST", token: T1.token, body: { group: gB, names: "Nový Žák" } }); joinedLate = d; joinedAt = Math.floor(T / 1000); ev("Nový Žák added to 3.B");
    }
    if (d === 9) { /* the day after Nový Žák joined 3.B: is he shown as late for homework given before he came? */
      const o9 = (await call("/overview?code=none", { token: T1.token })).data; const nz = o9.students.find((x) => x.name === "Nový Žák");
      const old = o9.cols.filter((c) => c.group === gB && c.created < joinedAt && nz.cells[c.code] && nz.cells[c.code].assigned);
      ev(`Nový Žák on day 9: ${old.length} homeworks given before he joined are counted as his`);
      if (old.length) F(T1, "Dashboard", "medium", `A pupil added to 3.B the day before shows as "assigned, not done" for ${old.length} homeworks that were given BEFORE they joined the class (who got a homework is decided from today's class list, not from when it was given).`);
    }
    if (d === 21) { /* the classroom burst: the whole of 3.B and 4.A press Send in the same minute from the one school address */
      const hwB = classLinkCodes.B[classLinkCodes.B.length - 1], hwA = classLinkCodes.A[classLinkCodes.A.length - 1]; let n = 0, bad = 0, first = null;
      setDay(d, 10, 0);
      for (const [cls, sh] of [["B", hwB], ["A", hwA]]) for (const s of studs.filter((x) => x.cls === cls)) {
        const list = (await call("/h/" + sh.code, { ip: s.ip })).data.students; const me = list.find((x) => x.id === s.sid) || list.find((x) => x.name === s.realName); if (!me) continue;
        const x = await call("/send", { method: "POST", body: { code: sh.code, sid: me.id, name: s.realName, did: s.did, score: { right: 8, total: 10 }, mistakes: [], exTitle: sh.title }, ip: s.ip }); n++;
        if (x.status !== 200) { bad++; first = first || x.data.error; }
      }
      ev(`classroom burst: ${n} pupils on one address pressed Send together, ${bad} refused ${first || ""}`);
      if (bad) F(sA[0], "Send limits", "high", `${bad} of ${n} pupils (two classes on one school address) were refused with "${first}" when they pressed Send in the same minute.`);
      burst = { n, bad };
    }
    if (d === 10) { /* T1: pupil moves 4.A -> 3.B */
      const list = (await call("/students?group=" + gA, { token: T1.token })).data.students; movedS = list.find((x) => x.name === "Lukáš Hájek");
      await call("/students/" + movedS.id, { method: "POST", token: T1.token, body: { group: gB } }); ev("Lukáš Hájek moved from 4.A to 3.B");
      const h11 = (await call("/students/" + movedS.id + "/results", { token: T1.token })).data;
      const overdueNew = h11.given.filter((g) => classLinkCodes.B.find((c) => c.code === g.code) && g.created_at < Math.floor(T / 1000) - 86400 && !h11.results.find((r) => r.code === g.code));
      const lostOld = classLinkCodes.A.filter((c) => c.created < Math.floor(T / 1000) - 3600).filter((c) => !h11.given.find((g) => g.code === c.code)).length;
      ev(`moved pupil: ${overdueNew.length} older 3.B homeworks now count against him, ${lostOld} old 4.A homeworks vanished from his history`);
      if (overdueNew.length) F(T1, "Dashboard", "medium", `A pupil who moved from 4.A to 3.B is suddenly shown as owing ${overdueNew.length} older 3.B homeworks that were given before he arrived.`);
      if (lostOld) F(T1, "Student history", "low", `After the move, ${lostOld} homeworks he was given in 4.A disappear from his history pop-up (only his results stay), so the teacher cannot see what he was given before.`);
    }
    if (d === 12) { /* T3 merges duplicate typed names + deletes a student */ }
    if (d === 14) { await call("/shares/" + t4link.code, { method: "POST", token: T4.token, body: { active: false } }); ev("T4 switches the first WhatsApp link off"); }
    if (d === 20) { await call("/me", { method: "POST", token: T3.token, body: { emailResults: false } }); ev("Lucie switches result e-mails off"); }
  }

  setDay(30, 8);
  /* ===== END-OF-MONTH CHECKS ===== */
  console.log("\n=== month finished; now the teachers look at their dashboards ===");
  const ob = await outbox();
  ev(`total e-mails in the outbox: ${ob.length}`);

  /* -- T1: dashboard of the school teacher -- */
  const ov = (await call("/overview", { token: T1.token })).data;
  const byName = new Map(ov.students.map((x) => [x.name, x]));
  const late = byName.get("Nový Žák");
  const ovAll = (await call("/overview?code=none", { token: T1.token })).data;
  /* class link banner for a student without account */
  const cls = (await call("/class/" + gB + "/homework")).data; ev(`class banner for 3.B shows ${cls.items.length} items`);

  /* per-student: how did each behave */
  for (const s of studs.filter((x) => x.fails && x.fails.length)) ev(`fails for ${s.name}: ${JSON.stringify(s.fails.slice(0, 2))}`);
  for (const s of sB.concat(sA)) { if (s.log && s.log.some((l) => l.res && l.res.skipped)) F(s, "Name picker", "medium", `Could not find own name on the class list ("${s.realName}" ${s.log.find((l) => l.res.skipped).res.skipped}), so the result was lost for this pupil.`); }

  /* -- T4: the lazy teacher with typed names -- */
  const t4st = (await call("/students", { token: T4.token })).data.students;
  ev(`T4 students created from typed names: ${t4st.map((x) => x.name).join(" | ")}`);
  const honza = t4st.filter((x) => /^honza/i.test(x.name));
  if (honza.length === 1) F(sL[0], "Typed names", "low", `Two different pupils both typed "Honza" on a general link: the server can only go by the typed name, so both become ONE student ("${honza[0].name}") and one child's result overwrites the other's. Not fixable without a class list: a class or personal link avoids it.`, "noted");
  const typedDup = t4st.filter((x) => /^eva/i.test(x.name)).length + t4st.filter((x) => /^dan/i.test(x.name)).length;
  if (t4st.some((x) => /\s{2,}|^\s|\s$/.test(x.name))) F(sL[1], "Typed names", "low", "A typed name with extra spaces is stored as typed.");
  const eva = t4st.filter((x) => x.name.toLowerCase().replace(/\./g, "") === "eva n");
  ev(`T4 unique typed: ${t4st.length}`);
  const ovT4 = (await call("/overview", { token: T4.token })).data;
  const unassigned = ovT4.cols.filter((c) => !c.group && !c.student).length;
  const rowsWithStatusNotAssigned = ovT4.students.filter((s) => Object.values(s.cells).some((c) => c.status && !c.assigned)).length;
  if (rowsWithStatusNotAssigned) F(T4, "Dashboard", "medium", `For a general link (no class, no student) the table has no "assigned" notion: ${rowsWithStatusNotAssigned} students have results but their cells say "not assigned", and nobody can ever show as "not done" - the teacher cannot see who did NOT do the homework unless they put every student into a class first.`);
  const m4 = ob.filter((m) => m.to_addr === T4.email).length;
  const spam = sX.spam; if (spam && spam.mails > 3) F(sX, "Spam control", "medium", `One pupil pressing Send 30 times gave Martin ${spam.mails} separate e-mails within minutes (the limit only slowed it down: 5 a minute). His dashboard shows one student, but his inbox is flooded.`);
  /* switched-off link */
  const off = await call("/report", { method: "POST", body: { code: t4link.code, sid: "x", score: { right: 1, total: 2 } } }); ev(`report on switched-off link: ${off.status} ${JSON.stringify(off.data)}`);
  const offH = await call("/h/" + t4link.code); if (offH.data && offH.data.active === false) ev("student page of a switched-off link says active:false (page tells student?)");

  /* -- T2: personal pages -- */
  for (const s of sP) {
    const my = await call("/my/" + s.token, { ip: s.ip });
    const given = my.data ? my.data.items.length : 0, done = my.data ? my.data.items.filter((x) => x.done).length : 0;
    ev(`${s.name}: my page ${my.status}: ${given} homeworks, ${done} done; sim did ${(s.done || new Set()).size}`);
    if (my.data && done !== (s.done || new Set()).size) F(s, "Student page /my", "medium", `Personal page shows ${done} done but the pupil finished ${(s.done || new Set()).size}. `);
  }
  const t0 = sP[0].token; const reset = await call("/students/" + sP[0].sid + "/link", { method: "POST", token: T2.token, body: { reset: true } });
  const oldTok = await call("/my/" + t0); const newTok = await call("/my/" + reset.data.token);
  if (oldTok.status === 404 && newTok.status === 200) ev("token reset works: old link dead, new link works");
  /* personal homework opened by another pupil: anyone with a personal link can post a result as that pupil? */
  const pHw = homework.find((h) => h.student === sP[1]);
  const imp = await call("/report", { method: "POST", body: { code: pHw.sh.code, sid: sP[2].sid, score: { right: 10, total: 10 }, did: "zzzzzzzzzzzzzz" }, ip: "5.5.5.5" });
  ev(`result for another tutee on a personal link: ${imp.status} ${JSON.stringify(imp.data)}`);
  if (imp.status === 200) F(ATT, "Personal homework", "medium", `A personal homework link made for one tutee accepted a result for a DIFFERENT tutee of the same teacher (/report only checks the student belongs to the teacher, not that the link was given to them) - a tutee can mark another tutee as done or overwrite their result.`);

  /* -- T3: groups, merge, delete student, e-mail switch -- */
  const t3ob = ob.filter((m) => m.to_addr === T3.email); const lastMailDay = t3ob.length ? Math.max(...t3ob.map((m) => Math.floor((m.at * 1000 - Date.UTC(2026, 11, 28)) / DAYMS))) : -1;
  ev(`Lucie's e-mails: ${t3ob.length}, last on day ${lastMailDay}`);
  if (lastMailDay >= 20) F(T3, "E-mail switch", "medium", "Results kept arriving by e-mail after she switched result e-mails off.");
  const g3 = (await call("/students?group=" + gT, { token: T3.token })).data.students; const victim = g3[0];
  const histBefore = (await call("/students/" + victim.id + "/results", { token: T3.token })).data.results.length;
  await call("/students/" + victim.id, { method: "DELETE", token: T3.token });
  const afterDel = await call("/report", { method: "POST", body: { code: homework.find((h) => h.group === "T").sh.code, sid: victim.id, score: { right: 5, total: 10 } } });
  ev(`student deleted (had ${histBefore} results); later result for that student: ${afterDel.status} "${afterDel.data && afterDel.data.error}"`);
  if (afterDel.status === 400) F(sG[0], "Deleted student", "low", `If the teacher removes a pupil from the list while the pupil still has the page open, finishing the homework fails with "${afterDel.data.error}" and the pupil sees an error, though they did the work (message is not friendly; no way to retry as another name without reloading).`);

  /* -- T5: edge cases -- */
  const gE = (await call("/groups", { method: "POST", token: T5.token, body: { name: "Evening B1" } })).data.group.id;
  await call("/students", { method: "POST", token: T5.token, body: { group: gE, names: "Pavel Janda\nIrena Bílková" } });
  const e1 = await giveHomework(T5, EX[2], { group: gE });
  const pj = (await call("/h/" + e1.code)).data.students[0];
  await call("/report", { method: "POST", body: { code: e1.code, sid: pj.id, score: { right: 7, total: 10 }, did: "pavel0000000000" } });
  await call("/groups/" + gE, { method: "DELETE", token: T5.token });
  const e1h = await call("/h/" + e1.code); const afterGroupDel = await call("/report", { method: "POST", body: { code: e1.code, sid: pj.id, score: { right: 9, total: 10 } } });
  ev(`after class deleted: link page ${e1h.status} students=${e1h.data && e1h.data.students}, report ${afterGroupDel.status}`);
  const shareAfter = (await call("/shares", { token: T5.token })).data.shares.find((x) => x.code === e1.code);
  if (shareAfter && shareAfter.active && !shareAfter.group) F(T5, "Delete class", "medium", `Deleting a class keeps its homework links active and turns them into general links: a pupil who still opens it gets no class list (types a name instead) and any later result silently creates a brand-new student in the teacher's private list. The teacher is not warned how many links will be affected.`);

  /* -- ATTACKER: cross-teacher -- */
  const t1sid = (await call("/students?group=" + gB, { token: T1.token })).data.students[0].id;
  const tries = [
    ["read results of another teacher's student", await call("/students/" + t1sid + "/results", { token: T5.token })],
    ["delete another teacher's student", await call("/students/" + t1sid, { method: "DELETE", token: T5.token })],
    ["merge into another teacher's student", await call("/students/" + t1sid + "/merge", { method: "POST", token: T5.token, body: { into: t1sid } })],
    ["give homework to another teacher's class", await call("/shares", { method: "POST", token: T5.token, body: { title: "x", url: url("x"), group: gB } })],
    ["read another teacher's board", await call("/board?code=" + classLinkCodes.B[0].code, { token: T5.token })],
    ["switch another teacher's link off", await call("/shares/" + classLinkCodes.B[0].code, { method: "POST", token: T5.token, body: { active: false } })],
    ["use a student token on teacher routes", await call("/shares", { token: "a".repeat(64) })],
    ["report a result as a student of ANOTHER teacher", await call("/report", { method: "POST", body: { code: e1.code, sid: t1sid, score: { right: 10, total: 10 } } })],
  ];
  for (const [what, x] of tries) { ev(`attack "${what}": ${x.status}`); if (x.status === 200 && !/report a result|delete another/.test(what)) F(ATT, "Security", "high", `Cross-teacher access worked: ${what}.`); }
  ev(`victim student still exists after the foreign delete: ${sql("SELECT COUNT(*) AS n FROM students WHERE id = '" + t1sid + "'")[0].n === 1}`);
  if (sql("SELECT COUNT(*) AS n FROM students WHERE id = '" + t1sid + "'")[0].n !== 1) F(ATT, "Security", "high", "Another teacher deleted a student that is not theirs.");
  const xs = await call("/students", { method: "POST", token: T5.token, body: { name: '<img src=x onerror=alert(1)>' } });
  const stored = sql("SELECT name FROM students WHERE name LIKE '<img%'"); ev(`XSS-looking name stored raw: ${stored.length}`);

  /* -- STUDENT ACCOUNTS (Google sync) -- */
  for (const s of sAcc) {
    const cred = idToken({ sub: "L" + s.realName.length + s.realName[0], email: s.realName.toLowerCase().replace(/\W/g, "") + "@demo.test", name: s.realName });
    const a = await call("/learner/auth", { method: "POST", body: { credential: cred }, ip: s.ip }); s.ltoken = a.data.token;
    const phone = { days: ["2026-12-28", "2026-12-29"], words: [{ w: "borrow", d: "to take", cz: "půjčit si", f: "a", n: 1 }], mistakes: ["past-simple-regular"], who: {}, done: ["past-simple-regular|2026-12-28"], name: s.realName.split(" ")[0] };
    await call("/learner/data", { method: "PUT", token: s.ltoken, body: { data: phone }, ip: s.ip });
    /* laptop that knows nothing signs in, adds a day, saves WITHOUT first downloading (stale write) */
    const laptop = { days: ["2026-12-30"], words: [], mistakes: [], who: {}, done: [], name: "" };
    await call("/learner/data", { method: "PUT", token: s.ltoken, body: { data: laptop }, ip: s.ip });
    const back = (await call("/learner/data", { token: s.ltoken, ip: s.ip })).data.data;
    ev(`${s.name}: after stale save from second device the server has days=${back.days.length} words=${back.words.length}`);
    if (back.words.length === 0 || back.days.length < 3) { if (s === sAcc[0]) F(s, "Student account sync", "medium", `Server keeps whatever it is sent (last write wins): a second device that saves before downloading wipes the phone's saved words, mistakes and streak days on the server. Safe only if the browser always downloads and merges first, so the server should merge (union days/words/mistakes) instead of trusting every client.`); }
  }
  const delA = await call("/learner/me", { method: "DELETE", token: sAcc[2].ltoken }); const afterDelA = await call("/learner/me", { token: sAcc[2].ltoken });
  ev(`student account deleted ${delA.status}, then /me ${afterDelA.status}`);
  /* copy by e-mail */
  for (const s of sY) { const c = await call("/copy", { method: "POST", body: { email: s.realName.split(" ")[0].toLowerCase() + "@demo.test", title: "Past simple", score: { right: 8, total: 10 }, mistakes: [MIST[0]] }, ip: s.ip }); ev(`${s.name} e-mails a copy: ${c.status}`); }

  /* -- QUIZ LIVE race game -- */
  const g = await call("/games", { method: "POST", token: T1.token, body: { ex: "past-simple-regular", title: "Past simple quiz", secs: 10, mode: "race", qs: [{ q: "I ___ yesterday", options: ["walk", "walked"] }, { q: "He ___ pizza", options: ["eat", "ate", "eated"] }], key: [1, 1] } });
  if (g.status === 200) {
    const code = g.data.code; const pids = [];
    for (const s of sGm) { const j = await call("/games/" + code + "/join", { method: "POST", body: { name: s.realName }, ip: s.ip }); pids.push(j.data && j.data.pid); }
    ev(`game ${code}: ${pids.filter(Boolean).length}/${sGm.length} joined`);
    await call("/games/" + code + "/host", { method: "POST", token: T1.token, body: { action: "start" } });
    for (const [i, pid] of pids.entries()) { await call("/games/" + code + "/answer", { method: "POST", body: { pid, q: 0, choice: i === 2 ? 0 : 1 }, ip: sGm[i].ip }); await call("/games/" + code + "/answer", { method: "POST", body: { pid, q: 1, choice: 1 }, ip: sGm[i].ip }); }
    const st = await call("/games/" + code + "?pid=" + pids[0], { token: T1.token }); ev(`game state ${st.status} players=${st.data && st.data.players}`);
  } else ev("game create failed " + JSON.stringify(g.data));

  /* ===== hand over to the browser check (UI=1): a real browser opens the local site against this very database ===== */
  if (process.env.UI) {
    setDay(30, 9);
    const seed = { base: BASE, t1: T1.token, t1email: T1.email, gB, ex: EX[0][1], classBlink: classLinkCodes.B[classLinkCodes.B.length - 1].code, classAlink: classLinkCodes.A[classLinkCodes.A.length - 1].code,
      my: sP[1].token, studentB: sB[0].realName, t3: T3.token, t4: T4.token, xss: true };
    await call("/students", { method: "POST", token: T1.token, body: { group: gB, names: '<b>Bold</b> "Q" & Zoë <script>alert(1)</script>' } });
    writeFileSync(outDir + "seed.json", JSON.stringify(seed));
    try { execFileSync("node", [dir + "test/ui-month.mjs", outDir + "seed.json"], { stdio: "inherit", env: { ...process.env, SIM_NOW: String(T) } }); } catch (e) { console.log("UI check failed to run:", String(e.message).slice(0, 300)); }
  }

  /* ===== two months on: sessions expire, old results are forgotten ===== */
  setDay(41, 8);
  const exp = await call("/shares", { token: T4.token }); ev(`T4 comes back on day 41 (never signed in again since day 0): ${exp.status}`);
  if (exp.status === 401) F(T4, "Sign-in", "low", "A teacher who did not open the dashboard for 30 days is signed out, and the dashboard shows only \"Please sign in again\" - fine, but nothing tells them their links and students are still safe. (Result data from the first weeks is gone after 90 days.)", "noted");
  setDay(95, 8);
  await call("/"); await fetch(BASE + "/cdn-cgi/handler/scheduled", { headers: { "X-Dev-Now": String(T) } }).catch(() => {});
  const left = sql("SELECT COUNT(*) AS n FROM results")[0].n; ev(`results left after the 90-day clean-up: ${left}`);
  const stillStudents = sql("SELECT COUNT(*) AS n FROM students")[0].n; ev(`students still on lists: ${stillStudents}`);

  log.events = events;
} catch (e) { console.error("SIM ERROR", e, slog.replace(/\[wrangler:info\][^\n]*\n/g, "").slice(-1500)); log.error = String(e && e.stack); }

writeFileSync(outDir + "log.json", JSON.stringify({ events, testers: testers.map(({ name, type, role, found }) => ({ name, type, role, found })), findings }, null, 1));
console.log("\n--- EVENTS ---\n" + events.join("\n"));
console.log(`\n${findings.length} findings recorded`);
stop(); setTimeout(() => process.exit(0), 500);
