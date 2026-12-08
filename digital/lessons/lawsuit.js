/* Are the Apps to Blame? Social Media & the Law (B1–B2). Content from Ondřej's Student Hangout, Teacher's Guide and Answer Key.
   Design: the hangout's blue, rust and cream source box. Video: the BBC News report on YouTube. */
window.LESSONS = window.LESSONS || {};
window.LESSONS["lawsuit"] = {
  title: "Are the Apps to Blame?",
  sub: "Social Media & the Law · a lawsuit debate",
  level: "B1–B2",
  topic: "A real court case · law words · word families · second conditional",
  minutes: "1 class",
  summary: "In March 2026 a Los Angeles jury found Meta and Google liable for a young woman's childhood social media addiction. Read the story, learn the court words, watch the BBC report and argue: who is responsible?",
  cover: "cover.jpg",
  theme: {
    fonts: "https://fonts.googleapis.com/css2?family=Gelasio:ital,wght@0,600;0,700;1,400&display=swap",
    hf: "Gelasio, Georgia, serif", bf: "Arial, Helvetica, sans-serif",
    ink: "#1E1E1E", ink2: "#365FA0", muted: "#6B6355",
    accent: "#365FA0", gold: "#A8532E", warm: "#A8532E",
    page: "#F7F5F1", card: "#FFFFFF", soft: "#F5F1EA", soft2: "#EEF1F7", line: "#DDD3C6",
    th: "#365FA0", thInk: "#FFFFFF",
    hero: "linear-gradient(180deg,#365FA0 0 12px,#FFFFFF 12px)", heroInk: "#365FA0", heroEyebrow: "#A8532E", heroLight: true, bar: "#365FA0"
  },
  bundle: null,
  parts: [
  { label: "The case", blocks: [
    { type: "discuss", title: "1 · Warm-up", intro: "Talk about these questions before you read.",
      teacher: "Activate their own phone habits before the case, so the topic feels personal from the first minute. Tell them up front that this is a real case (verdict March 2026).",
      questions: ["How much time do you think you spend on your phone every day? And how do you feel about that number?", "Do you ever feel like you can't stop scrolling, even when you want to?"] },
    { type: "text", title: "2 · The story · What happened?", instr: "Read the story, then answer the questions below.", cz: "Přečti si příběh a odpověz na otázky.",
      html: "<div class=\"dyk\"><b>Source text</b><p>In March 2026, a Los Angeles jury reached a decision that made headlines around the world. A young American woman had sued two of the biggest technology companies on Earth: Meta (which owns Instagram and Facebook) and Google (which owns YouTube).</p><p>She said that as a child she had become addicted to their apps, and that this addiction had caused her depression, anxiety, and serious body-image problems.</p><p>The jury agreed. It found the companies <b>liable</b>, not just for what appeared on their apps, but for how the apps were <i>designed</i>: infinite scroll, autoplay, likes, and notifications, all built to make stopping very hard. The companies were ordered to pay about $6 million in damages.</p><p>It was the first case of its kind, and more than two hundred similar lawsuits are still waiting to go to court. Some experts compare it to the old lawsuits against tobacco companies, which were once told: \"You knew this was harmful, and you sold it anyway.\"</p></div>" },
    { type: "write", title: "Comprehension", level: "Easy", instr: "Answer these.", cz: "Odpověz na otázky.",
      items: [
        { q: "Who is being sued?", a: ["Meta (Instagram and Facebook) and Google (YouTube)."] },
        { q: "Why did the woman sue them?", a: ["She became addicted to their apps as a child, and the addiction caused her depression, anxiety and body-image problems."] },
        { q: "What did the jury decide?", a: ["It found the companies liable for how the apps were designed and ordered them to pay about $6 million in damages."] },
        { q: "What comparison do some experts make?", a: ["They compare it to the old lawsuits against tobacco companies: you knew it was harmful and you sold it anyway."] }] },
    { type: "discuss", title: "Who is responsible?", intro: "Who is responsible for the girl getting addicted: her parents, the company, or the girl herself? Choose a side and defend it.",
      teacher: "Let the room split into camps and argue it out. Model: \"I think the company is mostly responsible, because infinite scroll and autoplay are deliberately designed to be hard to stop. Parents also have some responsibility, since they control access. The girl has the least, because she was a child when it started.\"",
      questions: ["The parents", "The company", "The girl"] },
    { type: "vocab", title: "Vocabulary · Law & lawsuits", rows: [
      ["lawsuit", "a legal case brought against a person or company", "She filed a lawsuit against the two tech giants.", "žaloba"],
      ["sue", "to take legal action against someone", "The woman decided to sue Meta and Google.", "žalovat"],
      ["trial", "the court process where people try to prove what happened", "The trial took place in Los Angeles.", "soudní proces"],
      ["jury", "a group of people in court who decide the outcome", "The jury decided the companies were responsible.", "porota"],
      ["verdict", "the official decision of a jury or judge", "The verdict surprised the whole tech industry.", "verdikt, rozsudek"],
      ["defendant", "the person or company accused in court", "The defendants were two of the world's biggest companies.", "obžalovaný"],
      ["liable", "legally responsible for something", "The court found Meta and Google liable for the harm.", "právně odpovědný"],
      ["damages", "money paid to someone for harm or loss", "The companies were ordered to pay about $6 million in damages.", "odškodné"],
      ["compensation", "money paid to someone because of harm or loss", "The young woman received compensation for her suffering.", "náhrada, odškodnění"],
      ["addictive", "making you want to keep doing something and unable to stop", "Experts argued the apps were deliberately designed to be addictive.", "návykový"],
      ["responsible", "being the cause of something, or having a duty for it", "Who is really responsible: the companies or the users?", "odpovědný"],
      ["landmark", "an event or case so important it changes what follows", "It was a landmark case that could reshape the law.", "přelomový"]] },
    { type: "story", lines: true, title: "Vocabulary check", level: "Easy", instr: "Complete each sentence with a word from the box.", cz: "Doplň do každé věty slovo z rámečku.",
      box: ["trial", "sue", "damages", "addictive", "responsible", "lawyer", "verdict", "appeal"],
      text: "1. The young woman decided to {1} two of the world's biggest companies.\n2. The {2} took place in Los Angeles and lasted several weeks.\n3. The jury decided the companies were {3} for the harm.\n4. Experts argued that the apps had been designed to be {4}.\n5. In the end, the companies were ordered to pay millions in {5}.\n6. Her {6} told the jury that the companies knew about the risks.\n7. After days of discussion, the jury reached a {7}.\n8. The companies said they would {8} against the decision.",
      answers: { 1: ["sue"], 2: ["trial"], 3: ["responsible"], 4: ["addictive"], 5: ["damages"] , "6": ["lawyer"], "7": ["verdict"], "8": ["appeal"]} }
  ]},
  { label: "Grammar", blocks: [
    { type: "grammar", title: "1 · Word families",
      html: "<p>Many key words in this topic change form. Learn the families:</p><table><tbody><tr><td>responsible → responsibility → irresponsible</td></tr><tr><td>addict → addiction → addictive → addicted</td></tr><tr><td>guilty → guilt</td></tr><tr><td>harm → harmful → harmless → unharmed</td></tr><tr><td>prove → proof → proven</td></tr></tbody></table>" },
    { type: "write", title: "Word transformation", level: "Medium",
      instr: "Change the word in CAPITALS so it fits the sentence.", cz: "Změň slovo ve velkých písmenech, aby se hodilo do věty.",
      example: "The apps are deliberately ___ (ADDICT). → addictive",
      items: [
        { q: "The jury said the companies had a clear ___ to protect children. (RESPONSIBLE)", a: ["responsibility"] },
        { q: "Campaigners argue that infinite scroll is ___ to young users. (HARM)", a: ["harmful"] },
        { q: "At first there was not enough ___ to win the case. (PROVE)", a: ["proof"] },
        { q: "Checking the app every few minutes had become an ___ she could not control. (ADDICT)", a: ["addiction"] },
        { q: "The company showed no sense of ___ for what had happened. (GUILTY)", a: ["guilt"] },
        { q: "Designing a product to trap users is deeply ___. (RESPONSIBLE)", a: ["irresponsible"] }] },
    { type: "grammar", title: "2 · Second conditional",
      html: "<p>Use the second conditional for imaginary situations: <b>If + past simple, … would + verb</b>.</p><p><i>If I were the judge, I would ban infinite scroll for children.</i></p><table><thead><tr><th>Common mistake</th><th>Correction (and why)</th></tr></thead><tbody><tr><td class=\"bad\">She said that she is addicted.</td><td>She said that she <b>was</b> addicted. (tense shifts back in reported speech)</td></tr><tr><td class=\"bad\">The company must to pay.</td><td>The company <b>had to pay</b> / <b>must pay</b>. (no \"to\" after a modal)</td></tr><tr><td class=\"bad\">They are responsible of their design.</td><td>They are responsible <b>for</b> their design.</td></tr><tr><td class=\"bad\">The jury decided her to be guilty.</td><td>The jury <b>found her guilty</b> / ruled that she was guilty.</td></tr><tr><td class=\"bad\">She sued against the company.</td><td>She <b>sued the company</b>. (sue takes no preposition)</td></tr></tbody></table>" },
    { type: "write", title: "Finish the sentences", level: "Medium", instr: "Finish these sentences with your own ideas.", cz: "Dokonči věty vlastními nápady.",
      items: [
        { q: "If I were the judge, I would …", a: ["If I were the judge, I would make the companies change their design."] },
        { q: "If social media didn't exist, people would …", a: ["If social media didn't exist, people would talk to each other more."] },
        { q: "If the companies cared more about wellbeing, they wouldn't …", a: ["If the companies cared more about wellbeing, they wouldn't use infinite scroll."] },
        { q: "If you could change one thing about social media, you would …", a: ["If I could change one thing about social media, I would turn off likes."] }] },
    { type: "write", title: "Fix the mistake", level: "Hard", instr: "Correct each sentence.", cz: "Oprav každou větu.",
      items: [
        { q: "She sued against the company.", a: ["She sued the company."] },
        { q: "They are responsible of their design.", a: ["They are responsible for their design."] },
        { q: "The company must to pay.", a: ["The company must pay.", "The company had to pay."] },
        { q: "The jury decided her to be guilty.", a: ["The jury found her guilty."] },
        { q: "She said that she is addicted.", a: ["She said that she was addicted."] }] }
  ]},
  { label: "Debate", blocks: [
    { type: "discuss", title: "🟢 Starter", teacher: "Run it as a structured debate if you want more structure: opinions split into camps (parents / company / individual). Model answers are in the Answer Key.", questions: [
      "How much time do you spend on your phone each day, and how do you feel about that number? Which app is the hardest for you to put down?",
      "Have you ever tried to use your phone less? What happened? What made it easy or difficult?",
      "Do you think social media can change how people feel about themselves? Have you noticed this in your own life?"] },
    { type: "discuss", title: "🟡 Main", questions: [
      "Who is more responsible for social media addiction: the companies or the users? Why? Does the person's age change your answer?",
      "The woman received about $6 million. Is that fair? Too much? Not enough? If you were on the jury, how would you decide the amount?",
      "Apps use infinite scroll and notifications to keep you online longer. Should that be allowed, or should there be rules? What is the first rule you would make?"] },
    { type: "discuss", title: "🔴 Deeper", questions: [
      "Some people compare this case to old lawsuits against tobacco companies. Is that a fair comparison? Where does the comparison stop working?",
      "Should children under 16 be banned from social media? What are the pros and cons? Who should enforce it: parents, the companies, or governments?"] },
    { type: "video", title: "🎬 Video · BBC News", youtube: "71eVV1pT6VM",
      instr: "A real news report, fast and unscripted. You don't need every word: catch the big picture and each side's argument.", cz: "Skutečná zpráva, rychlá. Nemusíš rozumět každému slovu, jde o celkový obraz a argumenty obou stran.",
      teacher: "Answers: 1 $6 million in total ($3m compensatory, $3m punitive); Meta 70% liable, Google 30%. 2 Check before class whether the plaintiff appears on camera; she has only been identified by her initials. 3 The apps were designed to be addictive, the companies knew and didn't warn users, and it caused her real harm from childhood. 4 Meta: teen mental health is \"profoundly complex\"; Google: the case \"misunderstands YouTube\". Both plan to appeal." },
    { type: "write", title: "Watch and answer", level: "Medium", instr: "Answer the questions about the video.", cz: "Odpověz na otázky k videu.",
      items: [
        { q: "How much money do the companies owe the woman?", a: ["About $6 million in total."] },
        { q: "Can we see the victim herself at any point in the video? What effect does that have on how you react?", a: ["No, I don't think so. It makes her feel less real to me."] },
        { q: "What is the woman's argument: why should she get the money, and why should the companies pay?", a: ["The apps were designed to be addictive, the companies knew it, and it harmed her as a child."] },
        { q: "What is the companies' argument: why do they say they should not have to pay?", a: ["Teen mental health is complex and can't be blamed on one app; YouTube is not really social media."] }] },
    { type: "text", title: "⚖ Why this case matters",
      html: "<ul><li>It is a <b>landmark</b> case: the first time a jury has held these companies responsible for how their apps are designed, not only for their content.</li><li>It could affect more than two hundred similar lawsuits already moving through the courts in the US.</li><li>Experts compare it to earlier lawsuits against tobacco and opioid companies.</li></ul>" },
    { type: "practice", title: "More practice", items: [["lawsuit-match", "Court and addiction words", "Match · B2"], ["lawsuit-quiz", "Court language", "Quiz · B2"], ["lawsuit-gap", "Lawsuit: fill the gap", "Gap fill · B2"], ["debate-quiz", "Debate phrases", "Quiz · B2"], ["debate-wheel", "Debate wheel", "Speaking · B2"]] }
  ]}
  ]
};
