/* Visit numbers for the site owner's teacher page (31 Dec 2026). Reads GoatCounter's API with a
   read-only key kept as the Worker secret GOATCOUNTER_TOKEN (never in the repository or the site).
   One answer holds all four views (today, last 7 days, last 30 days, all) and is kept for 10 minutes. */
const SITE = "https://lessonfollowup.goatcounter.com";
const SINCE = "2026-12-09"; /* the day counting started */
const KEEP = 10 * 60 * 1000;
const MAX_PAGES = 15; /* 100 paths each */
let kept = null;

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const isoDay = (ms) => new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Prague", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date(ms));
const shift = (day, n) => new Date(Date.parse(day + "T12:00:00Z") + n * 86400000).toISOString().slice(0, 10);

async function get(env, path, params) {
  const url = (env.GOATCOUNTER_URL || SITE) + "/api/v0/" + path + "?" + new URLSearchParams(params);
  const gap = Number(env.GOATCOUNTER_GAP_MS ?? 300); /* the API allows 4 requests a second */
  for (let i = 0; ; i++) {
    await sleep(gap);
    const r = await fetch(url, { headers: { Authorization: "Bearer " + String(env.GOATCOUNTER_TOKEN).trim(), "Content-Type": "application/json" } });
    if (r.ok) return r.json();
    if (r.status === 429 && i < 3) { await sleep(1200); continue; }
    const said = (await r.text().catch(() => "")).replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim().slice(0, 120);
    throw Object.assign(new Error("GoatCounter answered " + r.status + " for " + path + (said ? ": " + said : "")), { status: r.status });
  }
}

/* one exercise has two addresses (/practice/play.html?e=x and /practice/e/x.html): count them as one */
const keyOf = (path) => {
  const m = /^\/practice\/(?:play\.html\?e=([\w-]+)|e\/([\w-]+)\.html)/.exec(path);
  return m ? "/practice/e/" + (m[1] || m[2]) + ".html" : path.replace(/\/index\.html$/, "/");
};

async function read(env, today) {
  const from = SINCE; /* "all" needs every day */
  const end = shift(today, 1) + "T00:00:00Z";
  const paths = [];
  let more = true;
  for (let i = 0; more && i < MAX_PAGES; i++) {
    const q = { start: from + "T00:00:00Z", end, limit: "100", group: "day" };
    if (paths.length) q.exclude_paths = paths.map((p) => p.path_id).join(",");
    const r = await get(env, "stats/hits", q);
    paths.push(...(r.hits || []));
    more = !!r.more && (r.hits || []).length > 0;
  }
  const byDay = paths.map((p) => ({
    key: keyOf(p.path || ""), path: p.path || "", title: p.title || "", done: (p.path || "").startsWith("done/"),
    days: new Map((p.stats || []).map((s) => [s.day, s.daily || 0])),
    hours: ((p.stats || []).find((s) => s.day === today) || {}).hourly || [],
  }));
  const view = async (n) => {
    const days = [...Array(n)].map((_, i) => shift(today, i - n + 1));
    const sum = (rows, list) => list.map((d) => rows.reduce((a, r) => a + (r.days.get(d) || 0), 0));
    const pages = byDay.filter((r) => !r.done), done = byDay.filter((r) => r.done);
    const top = (rows) => {
      const m = new Map();
      for (const r of rows) {
        const c = days.reduce((a, d) => a + (r.days.get(d) || 0), 0);
        if (!c) continue;
        const x = m.get(r.key) || { path: r.key, title: r.title, n: 0 };
        x.n += c; m.set(r.key, x);
      }
      return [...m.values()].sort((a, b) => b.n - a.n).slice(0, 8);
    };
    const prev = days.map((d) => shift(d, -n));
    const whole = prev[0] >= SINCE; /* no comparison with days before counting started */
    const q = { start: (days[0] < SINCE ? SINCE : days[0]) + "T00:00:00Z", end };
    /* the two small lists must never take the whole page down */
    const extra = (path, params) => get(env, path, params).catch((e) => { console.log("visits", e.message); return {}; });
    const refs = await extra("stats/toprefs", { ...q, limit: "8" });
    const sizes = await extra("stats/sizes", q);
    const small = (r) => (r.stats || []).map((s) => ({ name: s.name || "", n: s.count || 0 }));
    const total = (a) => a.reduce((x, y) => x + y, 0);
    /* today is drawn hour by hour */
    const hours = (rows) => [...Array(24)].map((_, h) => rows.reduce((a, r) => a + (r.hours[h] || 0), 0));
    return {
      ...(n === 1 ? { hours: { visits: hours(pages), finished: hours(done) } } : {}),
      days, visits: sum(pages, days), finished: sum(done, days),
      before: whole ? { visits: total(sum(pages, prev)), finished: total(sum(done, prev)) } : null,
      pages: top(pages), exercises: top(done), refs: small(refs), sizes: small(sizes),
    };
  };
  const every = Math.round((Date.parse(today) - Date.parse(SINCE)) / 86400000) + 1;
  return { at: Date.now(), since: SINCE, today: await view(1), week: await view(7), month: await view(30), all: await view(every) };
}

/* returns [status, body] */
export async function visits(env) {
  if (!env.GOATCOUNTER_TOKEN) return [200, { setup: true }];
  const today = isoDay(Date.now());
  if (kept && kept.day === today && Date.now() - kept.data.at < KEEP) return [200, kept.data];
  try {
    const data = await read(env, today);
    kept = { day: today, data };
    return [200, data];
  } catch (e) {
    console.log("visits failed", e.message);
    return [502, { error: e.status === 401 || e.status === 403 ? "The stats key was not accepted. Make a new one with Read statistics ticked." : "The visit counter did not answer. Try again in a minute. (" + e.message + ")" }];
  }
}
