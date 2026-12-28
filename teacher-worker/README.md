# Teacher accounts (lessonfollowup.com)

A small server (a Cloudflare Worker with a D1 database). Teachers sign in with Google on
`teacher.html`, press **Share as homework** on any exercise (or make a playlist), and every
student who finishes and presses **Send** e-mails the result straight to that teacher.
Students never sign up. Teachers choose **private** (own students) or **school** (classes) and see a morning view
of who did the homework. Results (score, time, mistakes) are kept 90 days (`RESULT_DAYS`), then deleted by the daily cron.

It is OFF until the two values in `assets/teacher.js` are filled in. While it is off, the site
works exactly as before.

## Cost and safety
- Cloudflare Workers + D1 free plan: 100,000 requests a day, 5 GB database. Enough for many teachers.
- Resend free plan: 3,000 e-mails a month, 100 a day. `DAILY_CAP = 100` in `wrangler.toml` matches it.
  If teachers outgrow it, Resend Pro is 20 USD a month; then raise `DAILY_CAP`.
- A homework link only ever e-mails the teacher who made it. Limits per link (60 a day), per device
  (5 a minute, 40 a day) and in total stop the Send button being used for spam.
- Google sign-in asks only for name and e-mail. No Google password or key is stored.
- The e-mail key lives only in Cloudflare, never on the site.

## One-time setup (about 30 minutes)

**1. Google sign-in button (Google Cloud Console)**
1. console.cloud.google.com → pick or create a project → APIs & Services → OAuth consent screen
   (External; app name "Lesson Follow-up"; your e-mail; publish it. Name + e-mail scopes need no review).
2. Credentials → Create credentials → OAuth client ID → **Web application**.
3. Authorized JavaScript origins: `https://lessonfollowup.com` (no redirect URIs needed).
4. Copy the **Client ID** (ends with `.apps.googleusercontent.com`).

**2. E-mail sending (Resend)**
1. resend.com → free account → Domains → Add `lessonfollowup.com`.
2. Add the DNS records it shows (at the place that runs the lessonfollowup.com DNS), wait for "Verified".
3. API Keys → create one with "Sending access".

**3. The server (Cloudflare)** — in this folder:
```
npm install
npx wrangler login
npx wrangler d1 create lessonfollowup-teachers     # prints database_id: paste it into wrangler.toml
npm run db:init                                     # makes the tables
npx wrangler secret put RESEND_API_KEY              # paste the Resend key
# put the Google Client ID into wrangler.toml (GOOGLE_CLIENT_ID)
npx wrangler deploy                                 # prints the address, e.g. https://lessonfollowup-teachers.<you>.workers.dev
```

**4. Switch it on** — in `assets/teacher.js`:
```
api: 'https://lessonfollowup-teachers.<you>.workers.dev',
googleClientId: '1234-abc.apps.googleusercontent.com',
```
Push, then do the loop yourself: sign in on lessonfollowup.com/teacher.html, share an exercise,
open the link on your phone, finish it, press Send, and check the e-mail.

## Updating a live database
Every change to the tables is a numbered file in `migrations/`, and the same change goes into `schema.sql` (a new database starts from that one; add the file name to the list at its end).
`npm run db:migrate` runs the files the live database has not had yet, in order, and remembers them. Then `npx wrangler deploy`.
The live database got files 002 to 013 by hand, so tell it that once, before the first `db:migrate`:
`npx wrangler d1 execute lessonfollowup-teachers --remote --file=migrations-already-run.sql`.
`npm test` checks that a new and an updated database end up the same.

## Dashboard (classes, students, results)
Migrations `005-analytics.sql` (exact counts for the owner), `006-dashboard.sql` (mode, classes, students, results) and `007-private.sql` (nickname, note, links for one student).
Teacher side: `GET/POST /groups`, `GET/POST /students`, `POST /students/<id>/merge`, `GET /students/<id>/results`, `GET /board?code=` (school), `GET /overview?code=` (private mode: the big table).
Student side: `GET /h/<code>` returns the class list (ids and names only), `POST /report` saves a picked student's result without e-mail,
`POST /send` also saves it (typed names are matched ignoring capitals or added). UI: `assets/teacher-class.js`; picker: `assets/teacher.js`.

## Your private counts
Signed in with an address in `ADMIN_EMAILS`, teacher.html also shows every teacher: links made,
students who opened them, and results sent. Repeat use (the same teacher sharing again and again) is the signal.
A button there copies the e-mail addresses of teachers who ticked "news". You also get an e-mail
(to `NOTIFY_EMAIL`) when a new teacher signs in for the first time.

## Test locally
`npm test` starts the server on this computer with a fake Google key and a local database,
and checks the main paths (sign-in, forged tokens, sharing, sending, limits, switch off, delete).
No e-mails are sent: they go to a local `outbox` table.

## The two e-mails of a learning road
`src/roads.js`, migration `016-road-mails.sql`, second cron (06:30 UTC). A learner who finished the first day of a topic (`practice/road.js`) can ask for two e-mails. `ROAD_MAILS = "0"` in `wrangler.toml` switches them off.
A topic with a road (`tools/seo/roads.js`) needs its name in `ROAD_TOPICS` too, then a deploy. Test: `node test/roads.mjs`.
