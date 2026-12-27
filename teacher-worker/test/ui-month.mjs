/* Browser check of the simulated month: a real (headless) browser opens the LOCAL copy of the site (python http.server of the repo) and talks to the LOCAL
   test server that holds the simulated month. Nothing leaves this computer: web3forms and GoatCounter are stubbed, the live Worker address is routed to the local one.
   Used by simulate-month.mjs (UI=1). Writes screenshots and ui-report.json next to the seed file. */
import { createRequire } from "node:module";
const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH || "playwright");
import { spawn } from "node:child_process";
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";

const seed = JSON.parse(readFileSync(process.argv[2], "utf8"));
const shotDir = process.env.SHOTS || process.argv[2].replace(/seed\.json$/, "shots/"); mkdirSync(shotDir, { recursive: true });
const root = new URL("../../", import.meta.url).pathname;
const web = spawn("python3", ["-m", "http.server", "8093", "--bind", "127.0.0.1"], { cwd: root, stdio: "ignore" });
await new Promise((r) => setTimeout(r, 1500));
const SITE = "http://127.0.0.1:8093";
const report = [];
const note = (who, sev, text) => { report.push({ who, sev, text }); console.log(`  [UI ${sev}] ${who}: ${text}`); };

const browser = await chromium.launch();
const sizes = { phone: { width: 390, height: 844, isMobile: true, hasTouch: true, deviceScaleFactor: 1 }, tablet: { width: 820, height: 1180, deviceScaleFactor: 1 }, desktop: { width: 1280, height: 900, deviceScaleFactor: 1 } };

async function open(size, setup) {
  const v = sizes[size];
  const ctx = await browser.newContext({ viewport: { width: v.width, height: v.height }, isMobile: !!v.isMobile, hasTouch: !!v.hasTouch, deviceScaleFactor: v.deviceScaleFactor, serviceWorkers: "block", locale: "en-GB" });
  await ctx.route(/workers\.dev/, async (route) => {
    const u = new URL(route.request().url()); const h = { ...route.request().headers() }; delete h.host; h["x-dev-now"] = process.env.SIM_NOW || ""; h["cf-connecting-ip"] = "203.0.113.7";
    try { const r = await fetch(seed.base + u.pathname + u.search, { method: route.request().method(), headers: h, body: route.request().postDataBuffer() || undefined });
      await route.fulfill({ status: r.status, headers: { "content-type": "application/json", "access-control-allow-origin": "*" }, body: Buffer.from(await r.arrayBuffer()) }); }
    catch (e) { await route.abort(); }
  });
  await ctx.route(/web3forms|goatcounter|accounts\.google|gstatic|googleapis/, (r) => r.fulfill({ status: 204, body: "" }));
  const page = await ctx.newPage(); const errors = []; const dialogs = [];
  page.on("pageerror", (e) => errors.push(String(e).slice(0, 160))); page.on("dialog", (d) => { dialogs.push(d.message()); d.dismiss(); });
  if (setup) await ctx.addInitScript(setup);
  return { ctx, page, errors, dialogs };
}
const overflow = (page) => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);

for (const size of ["phone", "tablet", "desktop"]) {
  /* ---- Jana, the school teacher: dashboard with a month of data and a hostile pupil name ---- */
  let t = await open(size, `localStorage.setItem('lf-teacher', JSON.stringify({ token: '${seed.t1}', teacher: { email: '${seed.t1email}', name: 'Jana Nováková', mode: 'school' } }))`);
  await t.page.goto(SITE + "/teacher.html", { waitUntil: "networkidle" }); await t.page.waitForTimeout(1500);
  const txt = await t.page.evaluate(() => document.body.innerText);
  if (!/Anna Svobodov/.test(txt) && !/3\.B/.test(txt)) note("Jana Nováková (teacher)", "high", `[${size}] dashboard does not show her classes/students (page text starts: ${txt.slice(0, 120).replace(/\n/g, " ")})`);
  if (t.dialogs.length) note("Jana Nováková (teacher)", "high", `[${size}] a pupil name containing a script ran code in the teacher page: ${t.dialogs.join(",")}`);
  const hasBold = await t.page.evaluate(() => !!document.querySelector("#classapp b, #classapp script") && /<b>Bold<\/b>/.test(document.getElementById("classapp").innerHTML));
  if (hasBold) note("Jana Nováková (teacher)", "high", `[${size}] a pupil name with HTML is rendered as HTML in the dashboard`);
  const ov = await overflow(t.page); if (ov > 2) note("Jana Nováková (teacher)", "medium", `[${size}] dashboard is ${ov}px wider than the screen (sideways scrolling)`);
  await t.page.screenshot({ path: `${shotDir}teacher-${size}.png` });
  if (t.errors.length) note("Jana Nováková (teacher)", "medium", `[${size}] page errors: ${t.errors.slice(0, 2).join(" | ")}`);
  await t.ctx.close();

  /* ---- a pupil of 3.B opens the class homework link ---- */
  let s = await open(size);
  await s.page.goto(`${SITE}/practice/play.html?e=${seed.ex}&h=${seed.classBlink}`, { waitUntil: "networkidle" }); await s.page.waitForTimeout(1500);
  const sTxt = await s.page.evaluate(() => document.body.innerText);
  const picker = /Who are you|who are you|Pick your name|your name/i.test(sTxt);
  if (!picker) note("Anna Svobodová (pupil, no account)", "high", `[${size}] opening the class homework link does not ask who the pupil is (text: ${sTxt.slice(0, 140).replace(/\n/g, " ")})`);
  const hasPupil = /Svobodov/.test(sTxt); if (!hasPupil) note("Anna Svobodová (pupil, no account)", "medium", `[${size}] the class list with the pupil's name is not shown on the homework page`);
  const ov2 = await overflow(s.page); if (ov2 > 2) note("Anna Svobodová (pupil, no account)", "medium", `[${size}] homework page is ${ov2}px wider than the screen`);
  if (s.dialogs.length) note("Anna Svobodová (pupil, no account)", "high", `[${size}] a script in a pupil name ran on the pupil page`);
  await s.page.screenshot({ path: `${shotDir}pupil-picker-${size}.png` });
  if (s.errors.length) note("Anna Svobodová (pupil, no account)", "medium", `[${size}] page errors: ${s.errors.slice(0, 2).join(" | ")}`);
  await s.ctx.close();

  /* ---- a private tutee's personal page ---- */
  let m = await open(size, `localStorage.setItem('lf-my', '${seed.my}')`);
  await m.page.goto(SITE + "/practice/account.html", { waitUntil: "networkidle" }); await m.page.waitForTimeout(1500);
  const mTxt = await m.page.evaluate(() => document.body.innerText);
  if (!/homework/i.test(mTxt)) note("Michal Zeman (tutee)", "medium", `[${size}] "My progress" does not mention homework although the tutee has a personal page link saved (text: ${mTxt.slice(0, 100).replace(/\n/g, " ")})`);
  const ov3 = await overflow(m.page); if (ov3 > 2) note("Michal Zeman (tutee)", "medium", `[${size}] My progress is ${ov3}px wider than the screen`);
  await m.page.screenshot({ path: `${shotDir}tutee-${size}.png` });
  await m.ctx.close();
}
await browser.close(); web.kill();
writeFileSync(process.argv[2].replace(/seed\.json$/, "ui-report.json"), JSON.stringify(report, null, 1));
console.log(`UI check done: ${report.length} notes; screenshots in ${shotDir}`);
