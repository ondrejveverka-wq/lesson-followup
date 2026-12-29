---
name: test-as-users
description: Use when asked to test or audit the whole site, simulate teachers and students, or find what is broken or confusing.
---

# Test the site as real people would

## Scope first
Say which of these it is, and whether fixing is included (a "test only" run fixes nothing until the report is in).
- Teacher and student month (server logic): `cd teacher-worker && node test/simulate-month-2.mjs && node test/ui-month-2.mjs`
- Every exercise kind: `node tools/smoke.js --shots=/tmp/shots`; content: `node tools/check-site.js`
- User experience: one tester per point of view (Google visitor, new student and parent, returning solo learner,
  Czech beginner, first-time teacher, tutor or school, slow phone, accessibility). Subagents only if the owner asks.

Read the last report first (project files and memory) so old findings are not reported as new.

## Harness
Serve the repo locally and answer lessonfollowup.com from it (ui-month-2.mjs shows how). Route the server with a regex
`/workers\.dev/` and set `serviceWorkers: 'block'`; `page.clock` for dates. Stub web3forms and GoatCounter, set
`navigator.webdriver=false`. Never send a real e-mail. Use names with Czech letters: that has found real holes.

## The check that finds most
Keep your own record of what each invented person did and compare it with what every screen says
(teacher table, class board, history, student page). Any difference is a finding.

## Report
Severity, how to reproduce, screenshot, fixed or waiting for a decision. Lead with what waits for the owner.
List what could not be tested (real iPhone, Google sign-in, live e-mail, listening to audio).
