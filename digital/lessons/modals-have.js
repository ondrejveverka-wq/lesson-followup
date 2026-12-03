/* Modal verbs + have (B1–B2): should have, shouldn't have, must have, can't have, might / could have + V3. Content from Ondřej's worksheet, Answer Key and Teacher's Guide.
   Design: the worksheet's clean Notion look: Inter, black on white, beige level chips, the three broken-window photos. */
window.LESSONS = window.LESSONS || {};
window.LESSONS["modals-have"] = {
  title: "Modal verbs + have",
  sub: "should have · must have · can't have · might have",
  level: "B1–B2",
  topic: "Grammar · regret and guessing about the past",
  minutes: "45–60",
  summary: "One broken shop window, three captions: must have, can't have, might have. Then the cheat sheet with Czech meanings, ten gaps, twelve rewrites and six situation cards to talk about.",
  cover: "must.jpg",
  heroImg: "must.jpg",
  theme: {
    fonts: "https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800&display=swap",
    hf: "Inter, Arial, sans-serif", bf: "Inter, Arial, sans-serif",
    ink: "#191919", ink2: "#37352F", muted: "#787774",
    accent: "#191919", gold: "#E9D9B8", warm: "#9F6B53",
    page: "#FFFFFF", card: "#FFFFFF", soft: "#F7F6F3", soft2: "#F4EEE2", line: "#E9E9E7",
    th: "#F7F6F3", thInk: "#37352F",
    hero: "#FFFFFF", heroInk: "#191919", heroEyebrow: "#787774", heroLight: true, bar: "#FFFFFF"
  },
  bundle: null,
  parts: [
  { label: "Meaning first", blocks: [
    { type: "text", title: "One window, three captions",
      instr: "Look at the three pictures. The window is the same. What does the man see or know in each picture?", cz: "Podívej se na tři obrázky. Okno je pořád stejné. Co muž v každém obrázku vidí nebo ví?",
      teacher: "All three photos show the same broken window; only the caption changes. Ask: Why \"must have\" here? Elicit that the evidence changes the speaker's certainty, not the facts. Concept check: which caption means sure it happened? Sure it didn't? Not sure at all?",
      html: "<p><img src=\"lessons/modals-have/must.jpg\" alt=\"He must have broken the window.\" style=\"width:100%;max-width:600px;border-radius:8px\"></p><p><img src=\"lessons/modals-have/cant.jpg\" alt=\"He can't have broken the window.\" style=\"width:100%;max-width:600px;border-radius:8px\"></p><p><img src=\"lessons/modals-have/might.jpg\" alt=\"He might have broken the window.\" style=\"width:100%;max-width:600px;border-radius:8px\"></p>" },
    { type: "choose", title: "How sure is the speaker?", level: "Easy", instr: "Choose the caption.", cz: "Vyber popisek.",
      items: [
        { q: "The speaker is sure it happened.", o: ["He must have broken the window.", "He can't have broken the window.", "He might have broken the window."], a: 0 },
        { q: "The speaker is sure it did NOT happen.", o: ["He must have broken the window.", "He can't have broken the window.", "He might have broken the window."], a: 1 },
        { q: "The speaker is not sure at all.", o: ["He must have broken the window.", "He can't have broken the window.", "He might have broken the window."], a: 2 }] },
    { type: "grammar", title: "Rychlý \"cheat sheet\" (aby to dávalo smysl v hlavě)",
      teacher: "Go through the five lines together. Ask for one real-life example for each form before moving on, even a rough one. Don't over-explain.",
      html: "<table><thead><tr><th>Form</th><th>Česky</th><th>Example</th></tr></thead><tbody><tr><td><b>should have + V3</b></td><td>měl(a) jsi udělat (lítost, rada zpětně)</td><td><i>We should have left earlier.</i></td></tr><tr><td><b>shouldn't have + V3</b></td><td>neměl(a) jsi udělat (výčitka)</td><td><i>I shouldn't have eaten so much cake.</i></td></tr><tr><td><b>must have + V3</b></td><td>určitě se stalo (silná dedukce)</td><td><i>She must have studied a lot.</i></td></tr><tr><td><b>can't have + V3</b></td><td>určitě se nestalo (silná negace)</td><td><i>They can't have finished in one day.</i></td></tr><tr><td><b>might / could have + V3</b></td><td>možná se stalo / byla šance, ale nevíme</td><td><i>I might have seen him at the gym.</i></td></tr></tbody></table><p class=\"ex\">⚠ <b>should have + V3</b>, not <s>should have eat</s>: <i>should have eaten</i>.</p>" }
  ]},
  { label: "Practice", blocks: [
    { type: "write", title: "1) Doplň správné spojení (1 možnost)", level: "Medium",
      instr: "Vyber: <b>should have / shouldn't have / must have / can't have / could have / might have</b> + sloveso v 3. tvaru.",
      cz: "Napiš modální sloveso + have + třetí tvar slovesa v závorce.",
      teacher: "Do the first item together, then individual work and pair-check. Watch for should have + infinitive (\"should have eat\").",
      items: [
        { q: "I feel terrible. I ___ (eat) so much cake.", a: ["shouldn't have eaten"] },
        { q: "He isn't answering. He ___ (fall) asleep.", a: ["must have fallen", "might have fallen"] },
        { q: "She left an hour ago. She ___ (arrive) by now.", a: ["must have arrived"] },
        { q: "That's impossible. They ___ (finish) the project in one day.", a: ["can't have finished"] },
        { q: "I'm not sure, but I ___ (see) him at the gym yesterday.", a: ["might have seen", "could have seen"] },
        { q: "You look exhausted. You ___ (sleep) badly.", a: ["must have slept"] },
        { q: "We missed the train. We ___ (leave) earlier.", a: ["should have left"] },
        { q: "She got an A. She ___ (study) a lot.", a: ["must have studied"] },
        { q: "He says he paid, but I don't believe him. He ___ (pay).", a: ["can't have paid"] },
        { q: "I didn't call you. I ___ (forget), sorry.", a: ["must have forgotten"] }] },
    { type: "grammar", title: "The cue tells you the modal",
      teacher: "Point this out before Exercise 2: this mapping is the core takeaway of the whole worksheet.",
      html: "<table><thead><tr><th>The sentence says…</th><th>Use</th></tr></thead><tbody><tr><td>I regret… · It was a mistake to… · It was wrong to…</td><td><b>shouldn't have</b> (or <b>should have</b>)</td></tr><tr><td>I'm sure…</td><td><b>must have</b></td></tr><tr><td>It's impossible that… · There's no way…</td><td><b>can't have</b></td></tr><tr><td>Maybe… · I'm not sure, but…</td><td><b>might have / could have</b></td></tr><tr><td>He had the chance, but he didn't.</td><td><b>could have</b></td></tr></tbody></table>" },
    { type: "write", title: "2) Přepiš věty na \"modal + have + V3\"", level: "Hard",
      instr: "Přepiš větu podle nápovědy ve větě.", cz: "Nápověda (I regret, I'm sure, impossible, maybe…) ti řekne, které modální sloveso použít.",
      items: [
        { q: "I regret saying that. → I …", a: ["I shouldn't have said that."] },
        { q: "It was a bad idea to buy it. I regret it now. → I …", a: ["I shouldn't have bought it."] },
        { q: "I'm sure he took my keys. I remember putting them here. → He …", a: ["He must have taken my keys."] },
        { q: "It's impossible that they finished in 10 minutes. → They …", a: ["They can't have finished in 10 minutes."] },
        { q: "Maybe she misunderstood you. I'm not sure. → She …", a: ["She might have misunderstood you.", "She could have misunderstood you."] },
        { q: "I'm sure she studied a lot. She got 100%. → She …", a: ["She must have studied a lot."] },
        { q: "There's no way he knew about the surprise. We hid it well. → He …", a: ["He can't have known about the surprise."] },
        { q: "I feel awful. It was wrong to lie to her. → I …", a: ["I shouldn't have lied to her."] },
        { q: "I didn't sleep enough, that's why I'm so tired. → I …", a: ["I should have slept more.", "I should have gone to bed earlier."] },
        { q: "I'm not sure, but I think I saw him at the supermarket. → I …", a: ["I might have seen him at the supermarket.", "I could have seen him at the supermarket."] },
        { q: "It was a mistake to share that secret. Now everyone knows. → I …", a: ["I shouldn't have shared that secret."] },
        { q: "He had the chance to call you, but he didn't. → He …", a: ["He could have called you."] }] }
  ]},
  { label: "Speaking", blocks: [
    { type: "discuss", title: "3) Situation cards",
      intro: "Mluvení, 2–3 věty ke každé kartě. Použijte vždy 2 různé modály v minulosti. Example: Someone must have taken my phone. I shouldn't have left it on the table.",
      teacher: "Pairs or small groups. Insist on the two-modal rule, otherwise students recycle only should have. Models: 1 I should have written it in my calendar. She must have felt really disappointed. 2 He might have missed it in his inbox. Still, he should have checked. 3 The coach shouldn't have substituted our best player. We could have won. 4 They might not have seen the seat numbers. But they should have checked their ticket. 5 Someone must have taken it by mistake. I shouldn't have left it on the table. 6 She can't have been lazy. She might have been ill.",
      questions: ["You forgot your friend's birthday.", "Your colleague didn't reply to an important email.", "Your team lost a match after a bad decision.", "Someone took your seat in a cinema.", "Your phone disappeared at a party.", "A student failed an exam but usually studies hard."] },
    { type: "write", title: "Your turn · write two cards", level: "Medium", instr: "Choose two cards. Write 2–3 sentences for each, with two different modals.", cz: "Vyber dvě karty. Ke každé napiš 2–3 věty se dvěma různými modály.",
      items: [
        { q: "Card:", a: ["Someone must have taken my phone by mistake. I shouldn't have left it on the table."] },
        { q: "Card:", a: ["I can't believe I forgot. I should have written it in my calendar. She must have felt really disappointed."] }] },
    { type: "discuss", title: "Extension", intro: "Tell a real story about something you regret. Use shouldn't have and could have. Or find a new photo and write your own caption trio: must have, can't have, might have.", questions: [] },
    { type: "practice", title: "More practice", items: [["modal-past-quiz", "must have, can't have, might have…", "Quiz · B2"], ["modal-past-sort", "Guess or regret?", "Sort · B2"], ["modal-past-order", "Modals in the past: build it", "Order · B2"], ["modal-past-gap", "Modals in the past: fill the gap", "Gap fill · B2"]] }
  ]}
  ]
};
