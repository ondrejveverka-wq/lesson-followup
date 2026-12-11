# Claude skills for this repo

Any Claude Code session that opens this repo (cloud threads included) picks these up automatically.
They are plain instruction files. Nothing here runs on its own: no hooks, no settings, no installs.
GitHub Pages ignores this folder, so it never shows on lessonfollowup.com.

## Emil Kowalski's design and animation skills
From https://github.com/emilkowalski/skills (MIT, copied at commit 8191efe).
All skills except `write-swift` and `animate-expo` (iOS/React Native only).
Start with `ask-emil` if unsure which one fits. Useful here: `emil-design-eng`, `review-animations`,
`mobile-native`, `break-ui`, `fix-layout-shift`, `find-animation-opportunities`, `learn-taste`.

## ECC (Everything Claude Code), a hand-picked subset
From https://github.com/affaan-m/ECC (MIT, copied at commit 4adeee6). Prefixed `ecc-` so names don't clash.
Only the skills that fit a static site plus the coming teacher logins:
`ecc-seo`, `ecc-accessibility`, `ecc-frontend-a11y`, `ecc-design-system`, `ecc-frontend-design-direction`,
`ecc-e2e-testing`, `ecc-verification-loop`, `ecc-security-review`, `ecc-api-design`.
The full ECC plugin (300+ skills, ~70 agents, ~30 hooks that run on every prompt and tool call) is NOT installed.

## Updating
Re-copy the skill folders from the upstream repos. Keep the `ecc-` prefix and the `name:` line in each SKILL.md matching its folder.
Licences are in `_licenses/`.
