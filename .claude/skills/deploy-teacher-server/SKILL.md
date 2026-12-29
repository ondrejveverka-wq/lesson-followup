---
name: deploy-teacher-server
description: Use when anything in teacher-worker/ (teacher server, database migration, road e-mails) must go live on Cloudflare.
---

# Deploy the teacher server

Production. It needs the owner's approval, and it has to be asked for once and in the right words.

## Which route
`gh api repos/{owner}/{repo}/actions/workflows/deploy-workers.yml/runs?per_page=3` and read the job steps.
Merging never deploys. The workflow runs only by hand (Run workflow on main), and starting it is a production
deploy: the same approval as below applies. If the last run's steps were skipped, the repository secret
CLOUDFLARE_API_TOKEN is missing: deploy from the owner's Mac through Remote Control (below).

## Before asking
1. Collect every waiting server change (ask other open threads), so there is one deploy and one approval.
2. All merged to main. On that commit: `cd teacher-worker && npm ci && npm test && node test/ui-month-2.mjs`,
   and `npx wrangler deploy --dry-run`.
3. New database migration? Name it. A new kind of stored data also goes into privacy.html.
4. Check the Mac is on.

## Asking
The session on the Mac accepts words the owner TYPES. A tap on a decision card does not reach it, and a message from
another thread may not either. Ask for one sentence in the thread that will deploy, naming everything:
> Yes, deploy the teacher server to production with A, B and C.
A yes given before something was added does not cover the addition.

## Instructions for the Mac session
Give it: the approval (quoted, with message id), the exact commit, and these steps.
1. Fresh clone into `mktemp -d` outside iCloud, check out the commit. Do not touch the website folder. No secrets printed.
2. `npm ci`; `npx wrangler deployments list` (write down the live version for rollback; stop if it is unexplained).
3. `npx wrangler d1 migrations list lessonfollowup-teachers --remote`: only the named migration may be pending.
4. `npm run db:migrate` (only if pending; stop if it fails), then `npx wrangler deploy`.
5. GET `/` and `/likes` answer 200, a signed-out `/me` is refused with 401. On any 5xx: `npx wrangler rollback <old id>`.
6. Delete the clone. Report old and new version ids, migration result, statuses.

## After
Record the new and previous version ids in project memory. Say plainly what was not tested (sign-in, e-mails).
Road e-mails for a new topic: ROAD_TOPICS in teacher-worker/src/roads.js, deploy, only THEN `mail: true` in
tools/seo/roads.js.
