# Security

Found a problem? E-mail onrejveverka@gmail.com. Please don't post it publicly first.

## How the site is protected (short)
- No secrets in this repository. The e-mail key (RESEND_API_KEY) and AI key (ANTHROPIC_API_KEY) live only in Cloudflare (`wrangler secret put`). The Google client ID and Web3Forms key are public by design.
- Every HTML page carries a Content-Security-Policy (`node tools/security/add-csp.js` rewrites it everywhere). If you add a new outside service, add its address there.
- Teacher sign-in: Google ID token checked on the server; session tokens are stored hashed in D1 and expire after 30 days.
- Student sends: rate limited per device, per link and per day; results are e-mailed, not stored.
- Deploys: `.github/workflows/deploy-workers.yml` deploys the teacher server from GitHub, so no laptop is needed.

## If the Mac is lost
See `SECURITY-CHECKLIST.md`.
