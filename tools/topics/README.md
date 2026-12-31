# One file per topic article

`tools/seo/build.js` reads every `NAME.js` here and puts it into the topic pages. Nothing else has to be edited: the page, the picture on Topics, the "explained" link after an exercise and the worksheet all come from the file.

```js
module.exports = {
  name: 'Used to',            // the topic, also the page name: practice/topic-used-to.html
  cz: 'Dřívější zvyky (used to)',
  grammar: true,              // false for vocabulary: the page is then called "Free English exercises: …"
  section: 'Grammar',         // the group on topics.html ("Tenses", "Grammar", "Words and phrases"); leave out for a theme
  ids: ['used-to-gap'],       // exercises that belong here (4 or more are needed for a page); they win over the rules in TOPICS
  match: /used to/i,          // or a rule for pack and title, as in TOPICS. Not needed when the topic already has a page
  also: ['culture-quiz'],     // exercises that stay in their own topic, but their result card links here
  intro: '…', czIntro: '…',
  chart: ({ czs, tbl }) => `<h2>…</h2>`,   // the explanation. czs(text) = Czech help, tbl(head, rows) = a table
  own: ({ czs, pic }) => `<h2>How I explain it in class</h2>…`,   // Ondrej's own way, only what he really said; pic('name') = a drawing from _pics.js
  steps: [['Nadpis', ['odstavec', 'odstavec']]],   // "Vysvětlení česky"
  faq: [['Question?', 'Answer.', 'Otázka?', 'Odpověď.']],
  mistakes: ['wrong → right'],
  links: ['Past simple'],     // Compare: other topics
  glyph: '<path d="…"/>',     // picture on topics.html, 36 × 36, white lines; use Y in ${} from the function form (Y) => …
  worksheet: { rule: '…', gapHead: '…', gaps: [['She ___ (live) here.', 'A2']], choices: [['I ___ tea.', ['like', 'likes', 'liking'], 'A1']] }, // first option is the correct one
};
```

Facts are checked in two rounds against different sources (a grammar book, then Cambridge, Oxford or the British Council). Own wording only.
After a change: `ONLY=used-to node tools/seo/worksheet.js`, then the three builds in CLAUDE.md.

`chart` also gets `plainTbl`: the same table, but the first column is an example, not a bold label.
## Sources (`_sources.js`)

Every article has one entry in `_sources.js`: a short quote (shown as a quote, footnote 1) and the exact pages the article was compared with. Units of English Grammar in Use are numbers, the page is counted from them. Look the quote up in the book, never write it from memory.

## Articles as plain text (`NAME.txt`)

Topics that are not grammar are written as plain text. `_text.js` turns them into the page; the build stops when a link is wrong or fewer than three exercises are linked. English comes first, Czech after ` ~ ` (in headings and questions after ` || `).

```
topic: Shopping                       the topic exactly as in the exercises
title: From “just looking” to …       the line under the name, also shown in the library
lead: English intro. ~ Český úvod.
ws: The Remember box of the worksheet.
wg: I’m just ___, thanks. | looking | A2     own sentence for the worksheet (any number)
wsskip: word|word                     worksheet items to leave out
see: Hotel stay; Spelling and numbers  Read next (semicolons)
src: Cambridge Dictionary, Oxford Learner’s Dictionaries     where the facts were checked (list in _text.js)

## Heading || Nadpis
A paragraph with **bold** and [[exercise-slug|a link to an exercise]]. ~ Česky.
| Head | Head                         a table, first row is the head
| cell ~ česky | cell
pic: repeat-often                     a drawn picture from _pics.js, after a heading
[[topic:present-simple|text]]         a link to another topic, inside a paragraph
> Waiter: Are you ready to order? ~ Máte vybráno?      a conversation
! wrong → right ~ proč                a typical mistake
? Question? || Answer. ~ Otázka? || Odpověď.
```

`_shelves.js` puts every topic on a shelf of the library (`practice/topics.html`) and draws its picture. Look: `practice/article.css`.
