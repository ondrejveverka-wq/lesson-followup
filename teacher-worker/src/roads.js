/* E-mails of the learning road (28 Dec 2026). Who finished the first day of a topic (practice/road.js) can ask for two e-mails:
   one on the day the first two repeat exercises open, one three days later. Two e-mails, then nothing more.

     POST /road/mails {topic, on, email?}  -> {ok, t?}   on = the day of the first e-mail (YYYY-MM-DD). A signed-in student needs no address: the one of the account is used.
     POST /road/move  {t, on}              -> {ok}       the second visit opens later than planned: the next e-mail waits for it
     POST /road/stop  {t, done?}           -> {ok}       done: the topic is finished, no more e-mails about it. Otherwise: no e-mails about any topic, ever, to this address.
   POST /road/stop?t=... is also the one-click "unsubscribe" of mail apps.
   Kept: address, topic, the day and how many were sent; deleted 30 days after the last e-mail. For somebody who said stop, only a fingerprint (hash) of the address.
   ROAD_MAILS in wrangler.toml switches everything off (anything but "1"). */
const DAY = 86400;
/* only these topics, so nobody can put their own words into an e-mail. The key is the name in the page address: topic-<key>.html */
export const ROAD_TOPICS = {
  "past-simple": "Past simple",
  "present-simple": "Present simple",
  "the-verb-be": "The verb be",
  "present-perfect": "Present perfect",
  "past-continuous": "Past continuous",
  "future-forms": "Future forms",
  "modal-verbs": "Modal verbs",
  "conditionals": "Conditionals",
  "passive-voice": "Passive voice",
  "articles": "Articles",
  "prepositions": "Prepositions",
  "comparatives-and-superlatives": "Comparatives and superlatives",
  "much-many-some-any": "Much, many, some, any",
  "linking-words": "Linking words",
  "questions": "Questions",
  "pronouns-and-possessives": "Pronouns and possessives",
  "word-formation": "Word formation",
  "phrasal-verbs": "Phrasal verbs",
  "idioms": "Idioms",
  "question-tags": "Question tags",
  "present-continuous": "Present continuous",
  "reported-speech": "Reported speech",
  "present-perfect-continuous": "Present perfect continuous",
  "polite-questions": "Polite questions",
  "verbs-with-ing-or-to": "Verbs with -ing or to",
  "collocations": "Collocations",
  "inversion-and-cleft-sentences": "Inversion and cleft sentences",
  "make-or-do": "Make or do",
  "past-perfect": "Past perfect",
  "relative-clauses": "Relative clauses",
  "so-such-too-enough": "So, such, too, enough",
  "wishes": "Wishes",
  "there-is-there-are": "There is, there are",
  "have-something-done": "Have something done",
  "used-to": "Used to",
  "say-tell-speak-talk": "Say, tell, speak, talk",
  "false-friends": "False friends",
  "accounting": "Accounting",
  "all-every-whole-each-none": "All, every, whole, each, none",
  "dependent-prepositions": "Dependent prepositions",
  "during-for-while-by-until": "During, for, while, by, until",
  "bored-or-boring": "Bored or boring",
  "future-continuous-and-future-perfect": "Future continuous and future perfect",
  "adjectives-and-adverbs": "Adjectives and adverbs",
  "requests-offers-and-invitations": "Requests, offers and invitations",
  "two-nouns-together": "Two nouns together",
  "clothes": "Clothes",
  "irregular-verbs": "Irregular verbs",
  "be-used-to-get-used-to": "Be used to, get used to",
  "ellipsis-and-substitution": "Ellipsis and substitution",
  "hedging-and-impersonal-passives": "Hedging and impersonal passives",
  "telling-the-time": "Telling the time",
  "spelling-and-numbers": "Spelling and numbers",
  "rooms-things-and-furniture": "Rooms, things and furniture",
  "shopping": "Shopping",
  "countries-nationalities": "Countries & Nationalities",
  "hotel-stay": "Hotel stay",
  "business-english": "Business English",
  "small-talk-start-keep-going-finish": "Small talk: start, keep going, finish",
  "all-english-tenses": "All English tenses",
  "in-on-at-places": "In, on, at: places",
  "phrasal-verbs-on-off": "Phrasal verbs: on, off",
  "phrasal-verbs-up-down": "Phrasal verbs: up, down",
  "short-forms": "Short forms",
  "how-often": "How often?",
  "still-yet-already-even": "Still, yet, already, even",
  "have-and-have-got": "Have and have got",
  "like-as-as-if": "Like, as, as if",
  "past-perfect-continuous": "Past perfect continuous",
  "quite-pretty-rather-fairly": "Quite, pretty, rather, fairly",
  "to-for-so-that": "To, for, so that",
  "would-rather-and-prefer": "Would rather and prefer",
  "advanced-conditionals": "Advanced conditionals",
  "concession-and-contrast": "Concession and contrast",
  "mixed-conditionals": "Mixed conditionals",
  "nominalisation": "Nominalisation",
  "participle-clauses": "Participle clauses",
  "subjunctive-and-reporting-verbs": "Subjunctive and reporting verbs",
  "the-uk-and-british-english": "The UK and British English",
  "family-trees": "Family Trees",
  "cooking-verbs-and-recipes": "Cooking: verbs and recipes",
  "body-parts-injuries": "Body Parts & Injuries",
  "at-the-doctor-and-in-hospital": "At the doctor and in hospital",
  "diplomatic-english": "Diplomatic English",
  "c1-speaking-linking-interaction": "C1 Speaking: Linking & Interaction",
  "must-be-might-be-can-t-be": "Must be, might be, can't be",
  "should-ought-to-had-better": "Should, ought to, had better",
  "would": "Would",
  "unless-as-long-as-in-case": "Unless, as long as, in case",
  "countable-and-uncountable": "Countable and uncountable",
  "both-either-neither": "Both, either, neither",
  "in-on-by-fixed-phrases": "In, on, by: fixed phrases",
  "adjective-order": "Adjective order",
  "short-answers-so-do-i": "Short answers, so do I",
  "singular-and-plural": "Singular and plural",
  "the-with-names": "The with names",
  "word-order": "Word order",
  "worth-doing-afraid-to-do": "Worth doing, afraid to do",
  "phrasal-verbs-in-out": "Phrasal verbs: in, out",
  "phrasal-verbs-away-back": "Phrasal verbs: away, back",
  "spelling-rules": "Spelling rules",
  "american-and-british-grammar": "American and British grammar",
};
const STOP_PAGE = "/stop.html?t=";
const hex = (b) => [...b].map((x) => x.toString(16).padStart(2, "0")).join("");
const sha256 = async (s) => hex(new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s))));
const on = (env) => env.ROAD_MAILS === "1";
/* days are Czech days */
const dayOf = (t) => new Date(t * 1000).toLocaleDateString("sv-SE", { timeZone: "Europe/Prague" });
const plus = (day, n) => new Date(Date.parse(day + "T12:00:00Z") + n * DAY * 1000).toISOString().slice(0, 10);
const goodDay = (d, t) => { const x = String(d || ""), a = dayOf(t); return /^\d{4}-\d{2}-\d{2}$/.test(x) && x >= a && x <= plus(a, 5) ? x : ""; };

export async function handleRoads(req, env, p, M, h) {
  if (!p.startsWith("/road/") || M !== "POST") return null;
  const { json, fail, body, bump, now, EMAIL_RE } = h, t = now(), ip = req.headers.get("CF-Connecting-IP") || "?";
  if (await bump(env, "road:" + ip + ":" + Math.floor(t / 60), 120) > 20) return fail(req, env, 429, "Too many tries. Wait a minute.");

  if (p === "/road/mails") {
    if (!on(env)) return fail(req, env, 404, "These e-mails are switched off.");
    const b = await body(req), topic = String(b.topic || ""), day = goodDay(b.on, t);
    if (!Object.hasOwn(ROAD_TOPICS, topic) || !day) return fail(req, env, 400, "Something went wrong. Open the page again.");
    const m = (req.headers.get("Authorization") || "").match(/^Bearer ([a-f0-9]{64})$/);
    const me = m ? await env.DB.prepare("SELECT l.email FROM learner_sessions s JOIN learners l ON l.id = s.learner_id WHERE s.token_hash = ?1 AND s.expires_at > ?2").bind(await sha256(m[1]), t).first() : null;
    const email = String(b.email || (me && me.email) || "").trim().toLowerCase(), own = !!me && email === String(me.email).toLowerCase();
    if (!EMAIL_RE.test(email) || email.length > 254) return fail(req, env, 400, "Please type a full e-mail address.");
    if (await bump(env, "roadd:" + ip + ":" + dayOf(t), 2 * DAY) > 60 || await bump(env, "roadto:" + (await sha256(email)) + ":" + dayOf(t), 2 * DAY) > 3) return fail(req, env, 429, "Too many tries today. Try again tomorrow.");
    const hash = await sha256(email);
    if (await env.DB.prepare("SELECT 1 FROM road_stops WHERE hash = ?1").bind(hash).first()) {
      if (!own) return fail(req, env, 400, "This address has stopped these e-mails. Log in with it to get them again.");
      await env.DB.prepare("DELETE FROM road_stops WHERE hash = ?1").bind(hash).run();
    }
    const old = await env.DB.prepare("SELECT step FROM road_mails WHERE email = ?1 AND topic = ?2").bind(email, topic).first();
    if (old && old.step < 2) return json(req, env, { ok: true }); /* already on the list. No token: whoever typed the address may be somebody else */
    const id = hex(crypto.getRandomValues(new Uint8Array(16)));
    await env.DB.prepare("INSERT INTO road_mails (id, email, topic, day, created_at) VALUES (?1, ?2, ?3, ?4, ?5) ON CONFLICT(email, topic) DO UPDATE SET id = ?1, day = ?4, step = 0, fails = 0, created_at = ?5").bind(id, email, topic, day, t).run();
    return json(req, env, { ok: true, t: id });
  }

  if (p === "/road/move" || p === "/road/stop") {
    const b = await body(req), id = String(b.t || new URL(req.url).searchParams.get("t") || "");
    const row = /^[a-f0-9]{32}$/.test(id) ? await env.DB.prepare("SELECT * FROM road_mails WHERE id = ?1").bind(id).first() : null;
    if (p === "/road/move") {
      const day = goodDay(b.on, t);
      if (row && day && row.step === 1 && day > row.day) await env.DB.prepare("UPDATE road_mails SET day = ?1 WHERE id = ?2").bind(day, id).run();
      return json(req, env, { ok: true });
    }
    if (!row) return json(req, env, { ok: true }); /* already stopped, or forgotten */
    if (b.done) await env.DB.prepare("UPDATE road_mails SET step = 2 WHERE id = ?1").bind(id).run();
    else await env.DB.batch([env.DB.prepare("INSERT OR IGNORE INTO road_stops (hash, at) VALUES (?1, ?2)").bind(await sha256(row.email), t), env.DB.prepare("DELETE FROM road_mails WHERE email = ?1").bind(row.email)]);
    return json(req, env, { ok: true });
  }
  return fail(req, env, 404, "Not found");
}

function letter(site, r) {
  const name = ROAD_TOPICS[r.topic], first = r.step === 0;
  const link = `${site}/practice/topic-${r.topic}.html?road=${first ? 3 : 4}&m=${r.id}`;
  return { subject: first ? `${name}: two short exercises for today` : `${name}: the last two exercises`,
    text: `Hello,\n\n${first ? `a few days ago you started the topic "${name}" on Lesson Follow Up. Two short exercises are ready for you. They help you remember it.` : `two more short exercises are ready for you. After them the topic "${name}" is completed.`}\n\n${link}\n\n` +
      `Dobrý den,\n\n${first ? `před pár dny jste na Lesson Follow Up začali téma „${name}“. Čekají na vás dvě krátká cvičení, díky kterým si to líp zapamatujete.` : `čekají na vás další dvě krátká cvičení. Po nich máte téma „${name}“ hotové.`} Odkaz je nahoře.\n\nOndřej Veverka\nlessonfollowup.com\n\n----\n` +
      `You get this e-mail because you asked for it on the page. ${first ? "One more comes in three days, then nothing else." : "This is the last one."}\nStop these e-mails / Zrušit tyto e-maily: ${site}${STOP_PAGE}${r.id}` };
}

/* every morning (cron in wrangler.toml) */
export async function sendRoadMails(env, h) {
  if (!on(env)) return 0;
  const t = h.now(), today = dayOf(t), site = h.origins(env)[0], max = h.cap(env, "ROAD_MAILS_PER_DAY", 40);
  const rows = (await env.DB.prepare("SELECT * FROM road_mails WHERE step < 2 AND fails < 3 AND day <= ?1 ORDER BY day, created_at LIMIT ?2").bind(today, max).all()).results || [];
  let n = 0;
  for (const r of rows) {
    /* first take the row, then send: two runs at once never send the same e-mail twice */
    const took = await env.DB.prepare("UPDATE road_mails SET step = step + 1, day = ?1, sent_at = ?2 WHERE id = ?3 AND step = ?4").bind(plus(today, 3), t, r.id, r.step).run();
    if (!took.meta.changes) continue;
    const L = letter(site, r), stop = h.self(env) ? { "List-Unsubscribe": `<${h.self(env)}/road/stop?t=${r.id}>`, "List-Unsubscribe-Post": "List-Unsubscribe=One-Click" } : undefined;
    try { await h.sendMail(env, r.email, L.subject, L.text, stop); n++; }
    catch (e) { console.log("road mail failed", e.message); await env.DB.prepare("UPDATE road_mails SET step = ?1, day = ?2, fails = fails + 1 WHERE id = ?3").bind(r.step, plus(today, 1), r.id).run(); }
  }
  return n;
}
/* 30 days after the last e-mail (or when it could not be sent) the address is forgotten */
export function forgetRoadMails(env, t) { return [env.DB.prepare("DELETE FROM road_mails WHERE (step >= 2 OR fails >= 3) AND MAX(created_at, sent_at) < ?1").bind(t - 30 * DAY)]; }
