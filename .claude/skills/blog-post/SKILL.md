---
name: blog-post
description: Write a new article for the Lesson Follow Up blog (blog/src), the way article 1 (English level test) was made. Always starts from Ondrej's own ideas, follows his Rank Math checklist, reads as written by a human.
---

# Writing a blog article for Lesson Follow Up

The blog exists to bring people to lessonfollowup.com through Google, Google Images and AI search (ChatGPT, Perplexity and similar), and to help students. Main readers are students; teachers who land on a page should understand at once that the site helps them too. Article 1 (`blog/src/english-level-test.md` and `.cs.md`) is the model. Open it before you start.

## The three rules (Ondrej, 23 Dec 2026, in his words and meaning)

1. **Always his ideas and his descriptions.** The content comes from Ondrej. Even if he says "write it yourself", do not just write. First tell him what you think about the topic (angle, why people search it, what you would cover), ask for his own ideas, stories and descriptions, and then build the article on what he says. Back his broad ideas up with real sources and quotations (Cambridge, Council of Europe, Cambridge Dictionary and similar), but his experience is the article. Example: for level A1 to C1 he gave the hotel story (someone was in his booked room in Vienna) and described each level through it; the official CEFR wording was added as a quotation.
2. **Always use the Rank Math checklist from his screenshots** (below, and in `rank-math-screenshots/`). Every article must pass it, without keyword stuffing.
3. **Make it read like a human wrote it.** See "Human voice" below.
4. **Always correct him when he is wrong (23 Dec, 16:52).** If something Ondrej says is incorrect or ungrammatical, you must tell him plainly and say what is right, even if it is awkward. Example he gave: if he says the past perfect is always used with the future, correct him. Do not write the wrong claim into the article. List the corrections in your reply to him ("you said X, but Y, so I wrote Y"). Also mention places where his idea is right but too narrow (present perfect article: "no time given" does not cover situations that continue up to now, for/since, so that case was added).

## Rank Math checklist (screenshots of his school blog, skolakoala.cz, score 86/100)

The checklist is the spec. Czech labels as shown, with the meaning:

Basic SEO
- Focus keyword used in the SEO title (Czech example: "Anglická abeceda: 26 písmen s výslovností a hláskováním").
- Focus keyword used inside the SEO meta description.
- Focus keyword used in the URL (the URL had 54 characters: keep it short, under about 55).
- Focus keyword appears in the first 10% of the content.
- Focus keyword found in the content.
- Content has 955 words ("good work"): aim for roughly 950 or more, no padding. Article 1 is about 1,300 including FAQ.

Additional
- Focus keyword found in subheadings.
- Focus keyword found in an image alt attribute.
- Keyword density 2.41%: the main keyword and its combinations appeared 23 times. Count variants (e.g. "english level test", "level test", "english level"). Aim for roughly 1 to 2.5%, never forced.
- Short URL.
- Links to external sources, and at least one external link with the dofollow parameter (a normal link is dofollow; do not add nofollow to the good sources).
- Links to other pages on your own site (internal links).
- "You haven't used this focus keyword yet": every article gets its own keyword, never reuse one from another article.

Title readability
- Focus keyword at the start of the SEO title.
- A number in the SEO title (e.g. "26 písmen", "5 Minutes").

Content readability
- A table of contents.
- Short paragraphs.
- Images and/or video.

Also in his screenshot: Rank Math keyword box shows one main keyword plus related variants (for example "anglická abeceda", "anglická abeceda s výslovností", "anglická abeceda pro začátečníky"). Plan variants too. His school article also opens with a hook question, has a tip box with internal links, a bulleted list with pronunciation, and a picture.

`node tools/blog/build.js` prints a mini version of this checklist for every article that has a `keyword:` header ("all 14 checks pass" or what is MISSING). Run it and fix every MISSING before showing the draft.

## Steps

1. **Ask first (rule 1).** Message Ondrej: what you think about the topic, which search phrase it targets (check real search volume, see below), and ask for his ideas, stories, examples and the way he explains it. Wait for his answer. If he already gave ideas in the thread, use them and repeat them back briefly.
2. **Choose the keyword.** One focus keyword per article, from real search demand (the project's 123-topic research found: english level test ~90,500 a month, then conditionals, present perfect exercises, passive voice, in/on/at). Make sure no other article uses it (`keyword:` header).
3. **Research sources and quotes.** Find official or well-known sources (Cambridge English, Council of Europe, Cambridge Dictionary, British Council). Quote exact wording from the page itself and link to it. Check every link opens (the cloud sandbox cannot reach some sites directly, use the Firecrawl scrape tool). Never invent a quotation.
4. **Write `blog/src/<keyword-slug>.md`.** The file name is the URL, so use the keyword (`english-level-test`). Header lines: `title` (keyword first, with a number), `keyword`, `desc` (contains the keyword, about 155 characters), `level`, `date`, `image`, `imagealt` (contains the keyword), `lead` (keyword in the first lines), `tryit` (1 to 3 exercises that already exist on the site, `Label | ../practice/e/<slug>.html | short note`), `faq` (3 to 5 real questions, `question || answer`). Body markdown: `##` headings (put the keyword or a variant in some), `- ` lists, `> ` quote with its source, `::: czech ... :::` for a Czech-speaker trap, `![alt](img/file.png)` pictures. A contents list is added automatically.
5. **Pictures.** Add 1 to 2 cards in `tools/blog/images.js`, run `node tools/blog/images.js`. File names and alt text say what the picture shows (Google Images reads them). Look at each picture (text fits, brand colours, no clutter).
6. **Czech version.** Write `blog/src/<same-slug>.cs.md` (same structure: title, desc, lead, tryit, faq, body). The page gets a "Czech help" switch (English default, choice saved in `lf-cz`). Translate the whole article, quote translations marked "volný překlad".
7. **Build and check.** `node tools/blog/build.js`, fix every MISSING item. Look at desktop and phone screenshots with Playwright.
8. **Preview, never publish.** Publish a private preview (artifact) for Ondrej. Commit to the draft PR branch. Do not merge and do not make it live until he says so in his own words.
9. **After approval** he merges; the SEO Action rebuilds sitemap and llms.txt (the blog build runs there too).

## Human voice

- Write in Ondrej's voice: first person where it is his story ("Last week I was in Vienna..."), plain words, a teacher talking to one student. Keep his phrases and examples as he said them, lightly cleaned.
- Open with a concrete situation or question, not a definition.
- Mix short and long sentences. Contractions are fine. Specific examples beat general claims.
- Avoid the AI tells: "In today's fast-paced world", "dive into", "unlock", "ultimate guide", "it's important to note", "In conclusion", "Whether you're... or...", triple lists everywhere, em-dash chains, "delve", "navigate the world of", empty superlatives, a summary that repeats the article.
- No keyword stuffing: if a sentence reads oddly because of the keyword, rewrite the sentence.
- Do not claim experience he did not tell you. Mark made-up example sentences to him so he can swap in his own.
- Brand: Lesson Follow Up, paper #FBF5E6, navy #0E1A33, yellow #F5C842, Gelasio headings, DM Sans text (see the brand guidelines).

## Gotchas

- Never merge or publish; draft PR only. Nothing is sent to anyone.
- Links: root-relative paths do not work in the preview; the build uses `../` paths for the live site.
- `blog/*.html` is generated: change `blog/src/*.md` and run the build.
- Articles `do-vs-make`, `formal-email-in-english`, `czech-mistakes-in-english` are drafts and do not yet pass the checklist.
