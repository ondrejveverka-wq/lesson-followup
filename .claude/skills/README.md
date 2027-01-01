# Claude skills for this repo

Any Claude Code session that opens this repo (cloud threads included) picks these up automatically.
The Emil skills are plain instruction files. The ECC plugin (see below) does run hooks.
GitHub Pages ignores this folder, so it never shows on lessonfollowup.com.

## Emil Kowalski's design and animation skills
From https://github.com/emilkowalski/skills (MIT, copied at commit 8191efe).
All skills except `write-swift` and `animate-expo` (iOS/React Native only).
Start with `ask-emil` if unsure which one fits. Useful here: `emil-design-eng`, `review-animations`,
`mobile-native`, `break-ui`, `fix-layout-shift`, `find-animation-opportunities`, `learn-taste`.

## ECC (Everything Claude Code), full plugin
Enabled in `.claude/settings.json` as the `ecc@ecc` plugin from https://github.com/affaan-m/ECC (MIT).
It brings 300+ skills, ~70 agents, ~100 commands and ~30 hooks that run on prompts, edits and session start/stop.
Its skills are namespaced, e.g. `/ecc:seo`. To turn it off, set `"ecc@ecc": false` in `.claude/settings.json`.

## This site's own jobs (29 Dec 2026)
`ship-site-change` (check, merge, confirm live), `add-site-content` (exercises, articles, roads, recordings),
`deploy-teacher-server` (production server and database), `test-as-users` (whole-site testing).

## Updating
Emil skills: re-copy the folders from the upstream repo. ECC updates itself as a plugin.
Licences are in `_licenses/`.

## Blog
`blog-post`: how to write a blog article (his ideas first, Rank Math checklist, human voice). Added 23 Dec 2026.

## Five more sets (1 Jan 2027)
Plain instruction files, no scripts and no hooks. Each was read in full before adding and is pinned to that
version. Do not pull a newer one without reading it again.

| Skills | From | Commit | Licence |
|---|---|---|---|
| `web-quality-audit`, `performance`, `core-web-vitals`, `accessibility`, `seo`, `best-practices` | addyosmani/web-quality-skills | afa8da9 | MIT |
| `workers-best-practices`, `wrangler` | cloudflare/skills | 632f781 | Apache-2.0 |
| `ai-seo`, `seo-audit`, `launch` | coreyhaines31/marketingskills | 47035bb | MIT |
| `humanizer` | blader/humanizer | 4440bf2 | MIT |
| `email-best-practices` | resend/resend-skills | f3a860e | MIT |

Changed or left out on purpose:
- Scripts and test folders are left out (`analyze.sh`, `check-ai-crawlers.mjs`, `evals/`), and the lines pointing at them are removed.
- The Cloudflare "Skill feedback" steps are removed: they post public GitHub issues.
- `humanizer` must never touch grammar or topic articles, explanations or exercises (added to its description).
- `wrangler` advises moving to Cloudflare's newer `cf` tool. Do not migrate `teacher-worker/` unless Ondrej asks.
- Some skills suggest `npx` or `npm install` tools. Install nothing and make no new account or key without asking.
- Vendor tools named in the marketing skills are adverts, not recommendations.
