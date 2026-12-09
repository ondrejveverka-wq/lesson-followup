/* Paired Comparisons (A2-C1). Design: navy and gold, like its PDF.
   Source: RAMPAGE/00 English lesson plans/City_vs_Countryside/Paired-Comparisons_Student-Book.pdf (Dec 2026).
   Pictures: each topic's two photos from the Student Book, joined side by side (pair-N.jpg). Images only, no PDFs. */
window.LESSONS = window.LESSONS || {};
(function () {
  function D(n, title, level, intro, qs, teacher) {
    return { type: "discuss", title: title, level: level, img: "pair-" + n + ".jpg", imgBig: true, intro: intro, questions: qs, teacher: teacher };
  }
window.LESSONS["city-vs-countryside"] = {
  title: "Paired Comparisons: City vs. countryside",
  sub: "13 pairs of pictures. Say which you prefer, and why.",
  level: "A2-C1", topic: "Speaking + grammar · comparing", minutes: "15 per topic",
  summary: "Thirteen pairs of photos, from city vs. countryside to rules vs. freedom. Look, choose, and build your own sentences. Part 1 (A2-B1): prepositions and comparatives. Part 2 (B1-B2): first and second conditional. Part 3 (B2-C1): whereas and hedging (it depends on…). Pick two or three topics per lesson.",
  cover: "cover.jpg", heroImg: "cover.jpg", pdf: null,
  theme: {
    hf: "Georgia, 'Times New Roman', serif", bf: "Inter, system-ui, -apple-system, sans-serif",
    ink: "#1B2A4A", ink2: "#2E3F66", muted: "#667494",
    accent: "#1F3864", gold: "#C09000", warm: "#8A6200",
    page: "#F4F6FB", card: "#FFFFFF", soft: "#EEF2FA", soft2: "#FFF3CF", line: "#D6DDEC",
    th: "#1F3864", thInk: "#FFFFFF",
    hero: "linear-gradient(160deg,#16294D 0%,#1F3864 60%,#3A5A94 100%)", heroInk: "#FFFFFF", heroEyebrow: "#F2D27A", bar: "#16294D"
  },
  bundle: null,
  parts: [
  { label: "Part 1 · A2-B1", blocks: [
    { type: "text", title: "How it works",
      html: "<ol><li>Look at the two pictures. Which do you prefer? Say it before you read anything.</li><li>Read the grammar box.</li><li>Use the starters to build your own sentences. A starter that ends in … is yours to finish.</li><li>Talk: which one would you really choose, and why?</li></ol>",
      teacher: "Ask first, teach second: students say what they prefer before they see the language. Pick 2-3 topics for your level. With a mixed group, open with an A2-B1 topic." },
    D(1, "Topic 1 · City vs. countryside", "Easy",
      "Look at the pictures. Which do you prefer? Then use the starters.",
      ["The city is bigger than the countryside.", "The countryside is more … than the city.", "I prefer the city because …", "Where do you live: in the city or in the countryside?"],
      "Sample ending: I prefer the city because there is always something to do and public transport makes it easy to get around."),
    { type: "grammar", title: "Prepositions: in, at, by, on",
      html: "<p>Short words, big difference:</p><ul><li>We live <b>in</b> the city / <b>in</b> the countryside / <b>in</b> the mountains.</li><li>We stay <b>at</b> the beach. The cottage is <b>by</b> the sea / <b>by</b> the lake.</li><li>I go <b>by</b> bus / <b>by</b> car / <b>by</b> bike. I travel <b>on</b> the train / <b>on</b> the tram. I go <b>on</b> foot.</li></ul><p class=\"ex\"><b>Česky:</b> <i>in</i> = v, <i>at</i> = na/u, <i>by</i> = autobusem/autem/kolem, <i>on foot</i> = pěšky. Pozor: v angličtině je <i>on the train</i>, ne <i>in the train</i>.</p>" },
    { type: "choose", title: "Exercise 1 · Choose the preposition", level: "Easy",
      instr: "Choose the word that fits.", cz: "Vyber slovo, které se hodí.",
      example: "I live ___ the city. → <b>in</b>",
      items: [
        { q: "It is quiet ___ the countryside.", o: ["in", "on", "by"], a: 0 },
        { q: "I go to work ___ bus.", o: ["on", "by", "in"], a: 1 },
        { q: "We stay ___ the beach for a week.", o: ["at", "by", "on"], a: 0 },
        { q: "I travel to Brno ___ the train.", o: ["by", "in", "on"], a: 2 },
        { q: "They hike ___ the mountains every summer.", o: ["in", "at", "by"], a: 0 },
        { q: "Our cottage is ___ the lake.", o: ["on", "by", "at"], a: 1 },
        { q: "It is only ten minutes ___ foot.", o: ["by", "in", "on"], a: 2 },
        { q: "My sister goes to school ___ bike.", o: ["by", "on", "in"], a: 0 },
        { q: "There is a lot to do ___ the city.", o: ["in", "on", "at"], a: 0 },
        { q: "We arrived ___ the station at noon.", o: ["in", "at", "by"], a: 1 }
      ] },
    D(2, "Topic 2 · Bus vs. car", "Easy",
      "Which do you use more? Build sentences with the starters.",
      ["The bus is cheaper than the car.", "Driving is faster than taking the bus.", "The train is more comfortable than the car.", "How do you get to work or school?"]),
    D(3, "Topic 3 · Beach vs. mountains", "Easy",
      "Where would you spend your holiday?",
      ["The beach is more relaxing than the mountains.", "The mountains are more active than the beach.", "I'd rather go to … because …", "Where did you spend your last holiday?"]),
    { type: "grammar", title: "Comparatives",
      html: "<p><b>One syllable:</b> add -er (fast → faster).<br><b>Two or more syllables:</b> use <i>more</i> (organised → more organised).<br><b>Structure:</b> [A] is [comparative] <b>than</b> [B].</p><p class=\"ex\"><b>Česky:</b> krátké slovo + <i>-er</i>, dlouhé slovo = <i>more</i> + slovo. Vždycky <i>than</i> (než).</p>" },
    { type: "write", title: "Exercise 2 · Make comparisons", level: "Medium",
      instr: "Write a sentence with the comparative and than. Say it first.", cz: "Napiš větu s druhým stupněm a than. Nejdřív ji řekni.",
      example: "bus / cheap / car → The bus is cheaper than the car.",
      items: [
        { q: "the train / comfortable / the bus", a: ["The train is more comfortable than the bus."] },
        { q: "the beach / hot / the mountains", a: ["The beach is hotter than the mountains."] },
        { q: "digital notes / easy to search / paper notes", a: ["Digital notes are easier to search than paper notes."] },
        { q: "the city / noisy / the countryside", a: ["The city is noisier than the countryside."] },
        { q: "a car / fast / a bike", a: ["A car is faster than a bike."] },
        { q: "the countryside / quiet / the city", a: ["The countryside is quieter than the city."] },
        { q: "paper notes / good for memory / typing", a: ["Paper notes are better for memory than typing."] },
        { q: "a bike / healthy / a car", a: ["A bike is healthier than a car."] }
      ] },
    D(4, "Topic 4 · Digital vs. paper notes", "Medium",
      "Which do you use? Why?",
      ["Digital notes are easier to search than paper notes.", "Paper notes are better for memory than typing.", "Digital notes are more organised than a paper notebook.", "How do you take notes in lessons?"])
  ]},
  { label: "Part 2 · B1-B2", blocks: [
    { type: "grammar", title: "Second conditional: imagining",
      html: "<p><b>If</b> + past simple, <b>would</b> + verb.</p><p class=\"ex\">If I worked from home, I would save two hours every day.<br>If I went to the office, I would see my colleagues more.</p><p>It is about things that are not true now, or not likely.</p>" },
    D(5, "Topic 5 · Working at home vs. the office", "Medium",
      "Which would you choose?",
      ["If I worked from home, I would save time on commuting.", "If I went to the office, I would feel more connected.", "Working from home is better for me because I would …", "Where do you work or study best?"],
      "Sample ending: Working from home is better for me because I would save time on commuting and feel more relaxed."),
    { type: "story", title: "Exercise 3 · Second conditional", level: "Medium",
      instr: "Fill the gaps with the words from the box, then say each sentence.", cz: "Doplň mezery slovy z rámečku a pak každou větu řekni nahlas.",
      box: ["worked", "would save", "had", "would travel", "cooked", "would spend", "went", "would see"], lines: true,
      text: "Example: If I lived by the sea, I would swim every day.\nIf I {1} from home, I {2} two hours every day.\nIf I {3} more free time, I {4} more.\nIf I {5} at home more, I {6} less money.\nIf we {7} to the office, we {8} our colleagues more.",
      answers: { 1: ["worked"], 2: ["would save"], 3: ["had"], 4: ["would travel"], 5: ["cooked"], 6: ["would spend"], 7: ["went"], 8: ["would see"] } },
    D(6, "Topic 6 · Cooking vs. eating out", "Medium",
      "Cook or eat out?",
      ["Cooking at home is cheaper than eating out.", "Eating out is more convenient than cooking after work.", "If I had more time, I would …", "If we ate out every day, it would get expensive quickly."]),
    D(7, "Topic 7 · Travelling by plane vs. train", "Medium",
      "How do you like to travel?",
      ["Flying is faster than taking the train.", "The train is more scenic than the plane.", "If I had a free week, I would go by … because …", "If I took the train, I would see more of the countryside."]),
    D(8, "Topic 8 · A job vs. your own business", "Medium",
      "Which one is for you?",
      ["A stable job is more secure than running a business.", "Running a business is more exciting than a nine-to-five.", "If I started a business, it would be …", "If I ran my own business, I would have more freedom."]),
    D(9, "Topic 9 · Tracked vs. random exercise", "Medium",
      "Do you track your exercise?",
      ["Tracking is more motivating than doing it randomly.", "Random exercise is more relaxing than a strict plan.", "If I had a coach, I would …", "If I tracked my exercise, I would be more motivated."]),
    { type: "grammar", title: "First conditional: real and likely",
      html: "<p><b>If</b> + present simple, <b>will</b> + verb.</p><p class=\"ex\">If you freelance, you will have more flexibility.<br>If you work nine-to-five, you will have more stability.</p><p>It is about real, likely results. Compare: <i>If I won a lot of money, I would buy a farm</i> (imagined) and <i>If it rains, we will stay at home</i> (real).</p>" },
    { type: "choose", title: "Exercise 4 · First or second conditional?", level: "Hard",
      instr: "Choose the correct ending. Think: real and likely, or imagined?", cz: "Vyber správný konec. Je to reálné a pravděpodobné, nebo jen představa?",
      example: "If it rains tomorrow, we ___ at home. → <b>will stay</b> (real and likely)",
      items: [
        { q: "If I lived in a big city, I ___ more concerts.", o: ["will go to", "would go to"], a: 1 },
        { q: "If you freelance, you ___ more flexibility.", o: ["will have", "would have"], a: 0 },
        { q: "If I ran my own business, I ___ more freedom.", o: ["will have", "would have"], a: 1 },
        { q: "If the train is late, I ___ you.", o: ["will call", "would call"], a: 0 },
        { q: "If I had a coach, I ___ more motivated.", o: ["will be", "would be"], a: 1 },
        { q: "If we ate out every day, it ___ expensive.", o: ["will get", "would get"], a: 1 },
        { q: "If you work nine-to-five, you ___ more stability.", o: ["will have", "would have"], a: 0 },
        { q: "If I flew, I ___ three hours earlier.", o: ["will arrive", "would arrive"], a: 1 }
      ] },
    D(10, "Topic 10 · Freelance vs. nine-to-five", "Medium",
      "Which life sounds better?",
      ["Freelancing is more flexible than a nine-to-five.", "A nine-to-five is more stable than freelancing.", "If I go freelance one day, I will …", "If you work nine-to-five, you will have more stability."])
  ]},
  { label: "Part 3 · B2-C1", blocks: [
    { type: "grammar", title: "Whereas, and first vs. second conditional",
      html: "<p><b>Whereas</b> compares two things in one sentence: <i>Whereas planned travel is safer, spontaneous travel is more exciting.</i></p><p><b>Real:</b> If you share your data, companies will personalise your experience.<br><b>Imagined:</b> If you stopped sharing data, many apps would stop working.</p>" },
    D(11, "Topic 11 · Planned vs. spontaneous travel", "Hard",
      "Do you plan every detail?",
      ["Planned travel is more secure than spontaneous travel.", "Spontaneous travel is more exciting than planned travel.", "Whereas planning saves money, being spontaneous …", "If I planned everything, I would feel less stressed."]),
    D(12, "Topic 12 · Sharing data vs. protecting privacy", "Hard",
      "Where is the line?",
      ["If you share your data, companies will …", "Whereas data sharing makes apps smarter, it also …", "If nobody shared data, the internet would …"],
      "Sample endings: … show you more relevant ads and recommendations. / … puts your personal information at risk."),
    { type: "grammar", title: "Hedging: saying \"it depends\"",
      html: "<p>When there is no simple answer, soften your opinion:</p><p class=\"ex\">It depends on the child, the family and the culture.<br>To a certain extent, rules help children feel safe.</p>" },
    D(13, "Topic 13 · Rules vs. freedom in parenting", "Hard",
      "The hardest topic. Hedge your opinion.",
      ["It depends on whether you believe …", "Whereas strict parenting creates structure, total freedom …", "To a certain extent, I think …"],
      "Sample ending: Whereas strict parenting creates structure, total freedom can leave children without clear boundaries. Works well as a closing debate."),
    { type: "discuss", title: "Your sentences", level: "Hard",
      intro: "Pick three topics. For each, say one sentence with a starter and one sentence of your own. Write them in your notes.",
      questions: ["Topic 1: a starter sentence, then your own", "Topic 2: a starter sentence, then your own", "Topic 3: a starter sentence, then your own"] }
  ]}
  ]
};
})();
