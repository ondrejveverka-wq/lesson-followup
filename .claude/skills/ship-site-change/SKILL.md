---
name: ship-site-change
description: Use when a change to lessonfollowup.com (fix, design, text, content) is ready to check, merge and confirm live, or when a PR conflicts with main.
---

# Ship a change to the site

CLAUDE.md holds the rules. This is the order to run them in.

## 1. Before editing
`git fetch origin main` and start the branch from it. Main moves every few minutes when several threads work.

## 2. Build and check
```bash
node tools/explain-build.js          # only if exercises or reasons changed
node tools/seo/build.js && node tools/blog/build.js && node tools/stamp.js
node tools/check-site.js
node tools/smoke.js --shots=/tmp/shots
node tools/streak-test.mjs           # only if streak, progress or accounts changed
(cd teacher-worker && npm ci && npm test)   # only if teacher-worker/ changed
```
Then screenshot the changed page at 390, 820 and 1280 px and look at the pictures. For a bug from a screenshot or
recording, reproduce it at that size and state (signed in as teacher, level filter, dark mode, Czech help) before fixing.
Stub web3forms and GoatCounter so nothing is sent.

## 3. Conflicts with main
Generated files (practice/e, digital/l, hubs, sitemap.xml, llms.txt, blog/): take main's copy, then rebuild.
Many `?v=` conflicts: set every `?v=...` to `?v=0` in base, ours and theirs, `git merge-file`, then run the three builds.

## 4. PR and merge
Open the PR, wait for "Site checks", squash merge:
`gh api -X PUT repos/{owner}/{repo}/pulls/N/merge -f merge_method=squash`
"Base branch was modified": merge main in again and retry. Never reset the branch before the merge call has succeeded
(that once closed a PR by accident). Who may merge without asking is in project memory; follow what it says today.

## 5. Confirm it is live
After the merge the "SEO pages" action rebuilds and commits; a page can be "not found" for a few minutes.
The container cannot reach lessonfollowup.com: use the Firecrawl scrape tool with `maxAge: 0, waitFor: 2500`.
Say what was not checked (real iPhone, real sign-in).
A change in teacher-worker/ is not live yet: see the `deploy-teacher-server` skill.
