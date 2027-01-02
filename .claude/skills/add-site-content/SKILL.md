---
name: add-site-content
description: Use when adding or rewriting exercises, listenings, stories, grammar or topic articles, worksheets or a learning road on lessonfollowup.com.
---

# Add content to the site

Do the whole chain. Missing one link is what causes a second round.

## Facts first
Two rounds against different sources: a grammar book, then Cambridge, Oxford or the British Council. Sources disagree
or cannot be opened: leave the claim out or say so. No "more common" / "more formal" without a source. Own wording only:
never copy or commit a book's sentences. The one exception: a short quote shown as a quote, with a footnote (book, unit, page),
in tools/topics/_sources.js, copied from the book itself, never from memory. Every article needs an entry there with the exact pages you opened. A quiz "wrong" option must be really wrong.

## Where each thing lives
| What | Edit | Then |
|---|---|---|
| Exercises, conversations | tools/roads/*-exercises.txt (format at top of tools/roads/build.js) | `node tools/roads/build.js` |
| Listenings | tools/roads/*-listenings.txt | recording, see below |
| Topic article | tools/topics/NAME.js (grammar) or NAME.txt (other), format in tools/topics/README.md | worksheet |
| What the grammar tells you | tools/topics/_tells.txt (article) and tools/roads/46-tell-exercises.txt (exercise) | linked by itself |
| Reasons after a mistake | tools/explain/*.txt, `slug\|place\|English\|Czech` | `node tools/explain-build.js --missing` |
| Level labels | tools/seo/levels.js, TOPIC_BAND in build.js | one level or two neighbours |
| Worksheet | own `wg:` lines or gap items | `ONLY=page-slug node tools/seo/worksheet.js`, then LOOK at the PNG |
| Learning road | tools/seo/roads.js | build fails with the reason if it is wrong |

## Order
1. Exercises (a topic page needs 4 or more; new ones can change the topic's first four, so build before filling roads.js).
2. Article, with 3 or more exercise links and Czech.
3. Reasons. Print each question and answer next to its reason: wrong item numbers are the usual mistake.
4. Road: four first exercises come by themselves, then 3 (one a listening), 2, 2. An exercise is on one road only.
5. Worksheet, then `node tools/explain-build.js` and the checks in the `ship-site-change` skill.
6. A new exercises-*.js file must be loaded by play.html, playlist.html and live.html, and new data types go into
   `ownData` in tools/seo/build.js.

## Recordings
Google AI Studio only (skill natural-dialogue-audio-gemini), never tools/audio/build_roads.py (Kokoro) for the site.
Write lines for two speakers: AI Studio does two per run. The file is practice/audio/<exercise-slug>.mp3.
Check each file against its script before publishing; a quoted reason must match the words said.
The free daily limit can stop a big batch: record in the order that matters most and keep what saved.

## Do not
No emoji. No "Not quite" (say "Wrong."). No text around an exercise. Do not run digital/build-activities.js as it is
(it would add hundreds of unfinishable activities); after lesson level changes run tools/lift/lift.js.
