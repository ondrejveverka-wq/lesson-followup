/* The two e-mails of a learning road (src/roads.js), with a moved clock and a local database. No real e-mails: they go to the local "outbox" table.
   Run:  node test/roads.mjs  (part of npm test) */
import { spawn, execFileSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createRequire } from "node:module";
import { ROAD_TOPICS } from "../src/roads.js";
import assert from "node:assert/strict";
const dir = new URL("..", import.meta.url).pathname, box = mkdtempSync(join(tmpdir(), "lf-road-")), PORT = 8791, BASE = "http://127.0.0.1:" + PORT, SITE = "https://lessonfollowup.com";
const wr = (...a) => execFileSync("npx", ["wrangler", ...a], { cwd: dir, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });
const sql = (q) => JSON.parse(wr("d1", "execute", "lessonfollowup-teachers", "--local", "--persist-to", box, "--json", "--command", q))[0].results;
writeFileSync(dir + ".dev.vars", ["DEV_OUTBOX=1", "DEV_CLOCK=1", "ALLOWED_ORIGINS=" + SITE].join("\n") + "\n");
wr("d1", "execute", "lessonfollowup-teachers", "--local", "--persist-to", box, "--file=schema.sql");
const srv = spawn("npx", ["wrangler", "dev", "--local", "--persist-to", box, "--port", String(PORT), "--ip", "127.0.0.1", "--test-scheduled"], { cwd: dir, stdio: ["ignore", "pipe", "pipe"], detached: true });
let log = ""; srv.stdout.on("data", (d) => (log += d)); srv.stderr.on("data", (d) => (log += d));
process.on("exit", () => { try { process.kill(-srv.pid, "SIGTERM"); } catch { /* gone */ } rmSync(box, { recursive: true, force: true }); });
let T = Date.parse("2026-12-28T18:00:00Z"), n = 0;
const ok = (x) => { n++; console.log("  ✓ " + x); };
const post = async (p, body, h = {}) => { const r = await fetch(BASE + p, { method: "POST", headers: { Origin: SITE, "Content-Type": "application/json", "X-Dev-Now": String(T), ...h }, body: JSON.stringify(body) }); return { status: r.status, data: await r.json() }; };
const at = (d) => { T = Date.parse(d); };
/* a request first: it moves the server's clock */
const cron = async (c = "30 6 * * *") => { await fetch(BASE + "/", { headers: { "X-Dev-Now": String(T) } }); const r = await fetch(BASE + "/cdn-cgi/handler/scheduled?cron=" + encodeURIComponent(c)); assert.equal(r.status, 200, await r.text()); };
const mails = (to) => sql("SELECT * FROM outbox WHERE to_addr = '" + to + "' ORDER BY id");
try {
  for (let i = 0; ; i++) { try { await fetch(BASE + "/"); break; } catch { if (i > 60) throw new Error("server did not start"); await new Promise((r) => setTimeout(r, 500)); } }
  let r = await post("/road/mails", { topic: "buy-now", on: "2026-12-30", email: "a@example.com" }); assert.equal(r.status, 400);
  { const src = createRequire(import.meta.url)("../../tools/seo/roads.js"), slug = (x) => x.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    for (const [name, road] of Object.entries(src)) if (road.mail) assert.equal(ROAD_TOPICS[slug(name)], name, name + " offers e-mails on the page, but the server does not know it"); }
  ok("the server knows every topic whose road offers e-mails");
  r = await post("/road/mails", { topic: "past-simple", on: "2027-06-30", email: "a@example.com" }); assert.equal(r.status, 400);
  r = await post("/road/mails", { topic: "past-simple", on: "2026-12-30", email: "not an address" }); assert.equal(r.status, 400); ok("only our topics, a near day and a real address");
  r = await post("/road/mails", { topic: "past-simple", on: "2026-12-30", email: "Eva@Example.com" }); assert.equal(r.status, 200); const eva = r.data.t; assert.match(eva, /^[a-f0-9]{32}$/);
  r = await post("/road/mails", { topic: "past-simple", on: "2026-12-30", email: "eva@example.com" }); assert.equal(r.status, 200); assert.equal(r.data.t, undefined); ok("asking twice is one list entry, and gives no code to a stranger");
  r = await post("/road/mails", { topic: "past-simple", on: "2026-12-30", email: "jan@example.com" }); const jan = r.data.t;
  r = await post("/road/mails", { topic: "past-simple", on: "2026-12-30", email: "ada@example.com" }); const ada = r.data.t;
  await cron(); at("2026-12-29T06:30:00Z"); await cron(); assert.equal(sql("SELECT COUNT(*) AS n FROM outbox")[0].n, 0); ok("nothing is sent before the day");
  at("2026-12-30T06:30:00Z"); await cron("17 3 * * *"); assert.equal(mails("eva@example.com").length, 0); await cron(); await cron();
  let m = mails("eva@example.com"); assert.equal(m.length, 1); assert.ok(m[0].body.includes(SITE + "/practice/topic-past-simple.html?road=3&m=" + eva)); assert.ok(m[0].body.includes(SITE + "/stop.html?t=" + eva)); assert.ok(!/google\.com/.test(m[0].body)); ok("the first e-mail comes once, on the day, with plain links and a way to stop");
  console.log("\n----- " + m[0].subject + "\n" + m[0].body + "\n-----\n");
  await fetch(BASE + "/road/stop?t=" + jan, { method: "POST", headers: { "X-Dev-Now": String(T), "Content-Type": "application/x-www-form-urlencoded" }, body: "List-Unsubscribe=One-Click" });
  await post("/road/stop", { t: ada, done: 1 }); await post("/road/move", { t: eva, on: "2027-01-03" });
  at("2027-01-02T06:30:00Z"); await cron(); assert.equal(mails("eva@example.com").length, 1);
  at("2027-01-03T06:30:00Z"); await cron(); m = mails("eva@example.com"); assert.equal(m.length, 2); assert.match(m[1].body, /road=4/); assert.match(m[1].body, /This is the last one/); ok("the second e-mail waits until the last part opens");
  assert.equal(mails("jan@example.com").length, 1); assert.equal(mails("ada@example.com").length, 1); ok("no more e-mails after stop (also the one click of a mail app) or after the topic is finished");
  assert.equal(sql("SELECT COUNT(*) AS n FROM road_mails WHERE email = 'jan@example.com'")[0].n, 0);
  r = await post("/road/mails", { topic: "past-simple", on: "2027-01-05", email: "jan@example.com" }); assert.equal(r.status, 400); assert.match(r.data.error, /has stopped/); ok("a stopped address cannot be signed up again by somebody else");
  at("2027-01-10T06:30:00Z"); await cron(); assert.equal(mails("eva@example.com").length, 2); ok("two e-mails, then nothing more");
  at("2027-02-05T03:17:00Z"); await cron("17 3 * * *"); assert.equal(sql("SELECT COUNT(*) AS n FROM road_mails")[0].n, 0); ok("addresses are deleted 30 days after the last e-mail");
  console.log(`\n${n} road checks passed`); process.exit(0);
} catch (e) { console.error("\nFAILED:", e.stack, "\n" + log.slice(-2000)); process.exit(1); }
