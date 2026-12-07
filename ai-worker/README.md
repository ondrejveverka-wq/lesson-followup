# Instant AI activities (lessonfollowup.com)

A tiny server (a Cloudflare Worker). The page `practice/create.html` sends the request to it; it asks Claude for one exercise (10–15 items) and the student can play it at once. The same request (plus the AI draft) still goes to Ondřej's inbox, and the morning run builds the checked version.

It is OFF until you do the steps below (`window.LF_AI_URL = ''` in `practice/create.html`).

## Cost and safety
- Uses the Anthropic API (pay per use), NOT the Claude subscription.
- About 5–10 US cents per activity with `claude-opus-5-5` (estimate; check the Console after the first few).
- Limits in `wrangler.toml`: 30 activities per day for everyone together, 3 per visitor per day.
- Set a monthly spend limit in the Anthropic Console too (e.g. $10). Then the most it can ever cost is that.
- Only lessonfollowup.com can call it. The secret key lives only in Cloudflare, never on the site.

## One-time setup (Ondřej does these; about 15 minutes)
1. Anthropic Console account → add billing → set a monthly spend limit → create an API key.
2. Free Cloudflare account.
3. In this folder:
   ```
   npm install
   npx wrangler login
   npx wrangler kv namespace create LIMITS     # paste the id into wrangler.toml
   npx wrangler secret put ANTHROPIC_API_KEY   # paste the key when asked
   npx wrangler deploy                         # prints the address, e.g. https://lessonfollowup-ai.<you>.workers.dev
   ```
4. Put that address into `practice/create.html`: `window.LF_AI_URL = 'https://…workers.dev';` and push.

## Test locally
`npm test` checks the converter. For a full run without a key, see the mock server idea in LOG.md (TEST_BASE_URL in `.dev.vars`).
