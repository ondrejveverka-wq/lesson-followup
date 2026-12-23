# Rules for working on this site (lessonfollowup.com)

- Generated pages (practice/e, digital/l, hubs, sitemap, llms.txt, blog/) come from `node tools/seo/build.js` then `node tools/blog/build.js`. Never edit them by hand.
- Exercise and lesson pages show only the exercise. After the first answer, "How to play" and the example fold away (class `started` on `.playstage`). Anything else on the page (breadcrumb, SEO text, links) lives in the closed "About this exercise" fold below. This is done in shared code (practice/app.js, assets/plain.css), so new exercises follow it. Do not add new text above or around an exercise.
- On phones the Next / Finish button must be visible right after answering, above the browser's bottom bar (app.js scrolls it into view). Check every exercise type at 390 px width.
- Topic pages: Czech name, rule, chart, 3 or more exercise links in the text, free PDF worksheet with a "Download for free" button, grammar checked against a reference book (never copy it), links to related topics and blog articles.
- Cards in 2 columns on phones. Banners are slim and fancy (gradient). No emoji, use the own icon set (assets/icons).
- Czech help on every page. Bump `?v=` of changed assets and the service worker cache name in sw.js.
