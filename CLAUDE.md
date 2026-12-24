# Rules for working on this site (lessonfollowup.com)

- Generated pages (practice/e, digital/l, hubs, sitemap, llms.txt, blog/) come from `node tools/seo/build.js` then `node tools/blog/build.js`. Never edit them by hand.
- Exercise and lesson pages show only the exercise. After the first answer, "How to play" and the example fold away (class `started` on `.playstage`). Anything else on the page (breadcrumb, SEO text, links) lives in the closed "About this exercise" fold below. This is done in shared code (practice/app.js, assets/plain.css), so new exercises follow it. Do not add new text above or around an exercise.
- On phones the Next / Finish button must be visible right after answering, above the browser's bottom bar (app.js scrolls it into view). Check every exercise type at 390 px width.
- Topic pages: Czech name, rule, chart, 3 or more exercise links in the text, free PDF worksheet with a "Download for free" button, grammar checked against a reference book (never copy it), links to related topics and blog articles.
- Cards in 2 columns on phones. Banners are slim and fancy (gradient). No emoji, use the own icon set (assets/icons).
- Czech help on every page. Bump `?v=` of changed assets and the service worker cache name in sw.js.
- Students use the site mostly on phones, teachers on computers: every change must be right at 390 px (iPhone), 820 px (tablet) and 1280 px (computer). Check all three with screenshots before merging; a phone-only change must not disturb the desktop layout.
- Answer choices look neutral until the student answers (no pre-coloured "right" button, no green/red before the tap).
- Nothing floats over text, the menu or the Next button on phones (round buttons, QR, cookie bar scroll away or sit in free space). Words never break letter by letter (no `overflow-wrap:anywhere` on text, shorten or resize instead).
- Long text pages (lessons, topics, blog) are broken into visual cards or sections, not one wall of text. Lists of cards (exercises, lessons, topics) are two per row on phones.
- Tap targets at least 36 px, text at least 12 px, form fields 16 px (so iPhone does not zoom).
- Testing: serve the repo locally (`python3 -m http.server`), use Playwright with an iPhone viewport, stub web3forms and GoatCounter so no real e-mail is sent. Never send real e-mails from tests.
- No emoji anywhere (text, buttons, titles, share texts, exercise content, lessons, blog, generated pages): they feel cheap. Use the own icon set in `assets/icons` (draw a new SVG there when missing; the exercise picture icons in `practice/img/tw` are all drawn by us (list in REDRAWN.txt, flags included), draw new ones the same flat way). `node tools/check-emoji.js` fails on any emoji and runs at the end of `node tools/seo/build.js`. Plain typographic marks (→ ✓ ✗ ★) are fine.
