# Ondrej's own security list

Do these yourself, in this order. Nothing here can be done by Claude, because it needs your logins.

## Once, today (about 20 minutes)
1. **Turn on 2-step login with an authenticator app or passkey** for: GitHub, Cloudflare, Google (onrejveverka@gmail.com), Resend, GoatCounter, Web3Forms, and your domain registrar. Google and GitHub first: they control everything else.
2. **Save the recovery codes** from each one on paper or in a password manager that is NOT only on the Mac (1Password / Bitwarden / iCloud Keychain with a recovery contact).
3. **Cloudflare**: My Profile > API Tokens. Delete any old token you do not recognise. Create one token from the "Edit Cloudflare Workers" template, add the permission Account > D1 > Edit to it, and save it in GitHub > repo Settings > Secrets and variables > Actions as `CLOUDFLARE_API_TOKEN`. Before the first run, once: `npx wrangler d1 execute lessonfollowup-teachers --remote --file=migrations-already-run.sql` in teacher-worker. After that the teacher server and its database changes go live from GitHub on their own.
4. **GitHub**: Settings > Branches: protect `main` (require a pull request). Settings > Code security: turn on secret scanning and push protection.
5. **Delete the leftover copy** of the worker in your Kinball Cloudflare account (a59f95a5...).

## If you lose the Mac (do this the same day, from any other computer or phone)
1. Google account > Security > "Your devices" > sign the Mac out. Change the Google password.
2. GitHub > Settings > Sessions and SSH/GPG keys: revoke the Mac's sessions and keys. Settings > Applications: revoke "GitHub CLI" / wrangler tokens.
3. Cloudflare > My Profile > API Tokens: roll or delete all tokens. Also revoke the "wrangler" OAuth login under Authorized applications.
4. Rotate the two secret keys (they were typed into the Mac at some point): in Resend create a new API key, delete the old one; in Anthropic console do the same for the AI key. Put the new ones in with `npx wrangler secret put RESEND_API_KEY` (from the GitHub deploy or any computer).
5. Teachers' sign-ins: they stay valid up to 30 days. To force everyone out, run in Cloudflare > D1 > lessonfollowup-teachers > Console: `DELETE FROM sessions;`
6. Turn on Find My / remote erase for the Mac now, and FileVault (disk encryption) if it is not on. Then a lost Mac is just a locked box.

## What is NOT only on the Mac any more
- The website code: on GitHub.
- The teacher database: on Cloudflare D1. It can go back in time by 7 days on the free plan, 30 days on the paid one (`wrangler d1 time-travel restore`).
- The secret keys: inside Cloudflare, not in any file.
- Your own folder RAMPAGE/website is in iCloud, so it is copied too. Check iCloud is on.

## Every few months
- Look at Cloudflare > Workers > lessonfollowup-teachers > Metrics for strange spikes.
- Merge the monthly Dependabot update PRs.
