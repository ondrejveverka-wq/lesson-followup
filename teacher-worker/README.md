# Teacher accounts (lessonfollowup.com)

A small server (a Cloudflare Worker with a D1 database). Teachers sign in with Google on
`teacher.html`, press **Share as homework** on any exercise (or make a playlist), and every
student who finishes and presses **Send** e-mails the result straight to that teacher.
Students never sign up. Results are not stored, only counted.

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
After pulling a newer version that changes the tables, run the matching file once:
`npx wrangler d1 execute lessonfollowup-teachers --remote --file=migrations/002-stats.sql` (adds opens and average score), then `npx wrangler deploy`.

## Your private counts
Signed in with an address in `ADMIN_EMAILS`, teacher.html also shows every teacher: links made,
students who opened them, and results sent. Repeat use (the same teacher sharing again and again) is the signal.
A button there copies the e-mail addresses of teachers who ticked "news". You also get an e-mail
(to `NOTIFY_EMAIL`) when a new teacher signs in for the first time.

## Test locally
`npm test` starts the server on this computer with a fake Google key and a local database,
and checks 26 things (sign-in, forged tokens, sharing, sending, limits, switch off, delete).
No e-mails are sent: they go to a local `outbox` table.
