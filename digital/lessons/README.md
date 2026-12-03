# Digital lessons

One file per lesson: `<slug>.js`, pictures in `<slug>/`. The player is `../lesson.js`; the list is `../catalog.js`.
Open a lesson at `digital/lesson.html?l=<slug>`.

Fixed format: title, sub, level, topic, minutes, summary, cover, heroImg (optional), theme (the colours and fonts of the lesson's PDF), bundle (or null), parts: [{label, blocks: [...]}].

Block types:
- text {html} · grammar {html} · vocab {rows: [[word, meaning, example, czech]]} · discuss {intro, questions, timer}
- choose {items: [{q: "... ___ ...", o: [...], a, f}]} · write {items: [{q, a: [models], f}]} · story {box, text: "... {1} ...", answers, follow, lines}
- sort {cols, items: [[text, col]]} · match {options, items: [{q, a}]}
- cards {cards: [{label, img, front, back}]} (flip cards) · whoami {animals: [{name, cz, icon, card, clues: [{clue, q: [accepted questions], answer}]}]}
- truefalse {items: [{s, a: true|false, why, ask, img}]} · listen {text} (read aloud by the browser) · chain {steps, ladder, goal} · survey {ideas, rows, report}
- video {youtube} · link {url, text} · practice {items: [[exercise id, title, kind]]}

Any block can have: title, level, instr, cz (Czech instruction), example, img, teacher (teacher mode only), why (shown after checking).
