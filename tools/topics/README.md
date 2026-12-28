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
