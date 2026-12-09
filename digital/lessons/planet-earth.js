/* Planet Earth, You Are a Crew: past perfect through the Moon missions (B1-B2). Source: RAMPAGE/00 English lesson plans/Past_perfect/Planet_Earth_content.md. The student book has no photos; cover is emoji. Mission clips are links to public videos. */
window.LESSONS = window.LESSONS || {};
(function () {
  function M(n, title, date, quote, note, video, gapQ, gapA, talk, model, teacher) {
    return [
      { type: "text", title: "Mission " + n + " · " + title + " · " + date,
        html: "<p><b>Watch:</b> " + video + "</p><p class=\"reading\"><i>" + quote + "</i></p><p>" + note + "</p>", teacher: teacher },
      gapQ ? { type: "write", title: "Mission " + n + " · Fill in the gap", level: "Medium", instr: "Write the verb in the past perfect (had + past participle).", cz: "Napiš sloveso v předminulém čase.",
        items: [{ q: gapQ, a: gapA }] } : null,
      { type: "discuss", title: "Mission " + n + " · Talk", level: "Medium", intro: "Open question, no right answer.", questions: [talk], teacher: model }
    ].filter(Boolean);
  }
window.LESSONS["planet-earth"] = {
  title: "Planet Earth, You Are a Crew",
  sub: "Past perfect through fifty years of Moon missions.",
  level: "B1-B2", topic: "Grammar + speaking · past perfect", minutes: "90-100",
  summary: "Fifty years of getting to the Moon, and the tense you need to tell the story in the right order. Six mission clips (Apollo 8 to Artemis II), one rule (the anchor), four verbs that always look backwards, a flat text to rewrite, and a 90-second Mission briefing.",
  cover: "cover.jpg", heroImg: "cover.jpg", pdf: null,
  theme: {
    hf: "Georgia, 'Times New Roman', serif", bf: "Inter, system-ui, -apple-system, sans-serif",
    ink: "#141C36", ink2: "#2B3A66", muted: "#65709A",
    accent: "#2E4A9A", gold: "#D9A21E", warm: "#8A6200",
    page: "#F2F4FB", card: "#FFFFFF", soft: "#E9EDF8", soft2: "#FFF3D1", line: "#D3DAEE",
    th: "#2E4A9A", thInk: "#FFFFFF",
    hero: "linear-gradient(160deg,#101B3D 0%,#2E4A9A 60%,#6A86CC 100%)", heroInk: "#FFFFFF", heroEyebrow: "#F6D98A", bar: "#101B3D"
  },
  bundle: null,
  parts: [
  { label: "Part 1 · The hook and the rule", blocks: [
    { type: "choose", title: "Two events, one order", level: "Easy",
      instr: "Read: \"When I arrived, the train had left.\" Which happened first?", cz: "Přečti větu. Co se stalo dřív?",
      teacher: "Don't name the tense. Ask the question, then wait. Answer: the train left first.",
      items: [{ q: "Which happened first?", o: ["I arrived.", "The train left."], a: 1 }] },
    { type: "grammar", title: "The anchor: one rule, only one",
      html: "<p><b>Past perfect = had + past participle:</b> had left · had seen · had done · had trained.</p><p>Used when you are telling a story in the past and need to jump backwards to something earlier.</p><p><b>The one rule:</b> past perfect needs an <b>anchor</b>, a second point in the past to look back from. It cannot stand alone. \"I had done it.\" … before what?</p><p class=\"ex\">The anchor can sit in what the other person just said:<br>A: The meeting started at nine. B: Ah, I had already left by then.</p>",
      teacher: "Park questions about past perfect continuous, reported speech and the third conditional: 'that one's next time'. Don't add the negative and the question form here." }
  ]},
  { label: "Part 2 · Missions 01–02", blocks: []
      .concat(M(1, "Apollo 8", "Dec 1968", "“Oh my God! Look at that picture over there! There's the Earth coming up.” (Bill Anders, seeing Earthrise)", "The first crewed mission to leave Earth orbit and circle the Moon. It was planned as a test flight in low Earth orbit; NASA redesigned it as a lunar mission only months before launch.", "Apollo 8 – 50th Anniversary Montage (youtu.be/1LZ0gPZf7nk)", "Before Apollo 8, no human being ______ the Earth from lunar orbit. (see)", ["had ever seen"], "Think of a success in your own life. What had you done before it that made it possible?", "Don't correct the Talk answers: say 'good, hold that one' and move on. Model: I passed my driving test last year. Before that, I had taken twenty lessons and I had practised every weekend.", "The gap is the floor: everybody succeeds. The Talk question is the stretch."))
      .concat(M(2, "Apollo 11", "Jul 1969", "“Houston, Tranquility Base here. The Eagle has landed.” (Neil Armstrong)", "Armstrong and Aldrin became the first people to walk on the Moon. During the descent the lunar module's computer raised alarms; Armstrong took manual control and landed anyway.", "Apollo 11 – The First Landing, from 0:40 (youtu.be/hzApsIPHRwo?t=40)", "By the time Apollo 11 landed, Apollo 8 ______ that flying to the Moon and back was possible. (already / prove)", ["had already proved", "had already proven"], "Think of something you achieved. What had you had to do before it?", "Model: I finished my degree in June. Before that, I had written a long thesis and I had passed all my exams."))
  },
  { label: "Part 3 · The tool", blocks: [
    { type: "grammar", title: "Here's the tool",
      html: "<p>Those questions were hard. That was the point: you had the idea and not the tool. Here it is.</p><p><b>1 · Four verbs that always look backwards:</b> realised · remembered · found out · discovered. <i>I realised I had forgotten my passport.</i></p><p><b>2 · The relief valve:</b> with <b>before</b> or <b>after</b> the order is already clear, so past simple is fine. <i>Before the launch, they had trained / they trained for two years.</i></p><p><b>3 · Once the anchor is set, don't repeat it.</b> <i>Before the mission, I had trained. I had studied. I had prepared.</i></p><p class=\"ex\"><b>Wrong:</b> Yesterday I had gone to the shop. <b>Right:</b> Yesterday I went to the shop. (no anchor)<br><b>Česky:</b> čeština si vystačí s jedním minulým časem, proto studenti po naučení <i>had</i> přidávají všude.</p>" },
    { type: "discuss", title: "Game: who got there first?", level: "Medium",
      intro: "Your partner claims something. You got there first. Answer every time with I'd already… Example: A: I finished the report this morning. B: I'd already finished mine yesterday.",
      questions: ["\"I finished the report this morning.\"", "\"I booked the tickets yesterday.\"", "\"I learned to drive when I was 25.\"", "\"I watched that series last week.\"", "\"I tried that restaurant on Friday.\"", "\"I read the book before the film came out.\""],
      teacher: "Fast, no writing, no correction unless the form collapses. Notice: the anchor is in the other person's sentence." },
    { type: "discuss", title: "Second attempt: the Apollo 8 question, again", level: "Medium",
      intro: "Now you have the tool.",
      questions: ["Think of a success in your own life. What had you done before it that made it possible?"],
      teacher: "Model: I got the job I wanted. Before the interview, I had researched the company and I had practised every answer." }
  ]},
  { label: "Part 4 · Missions 03–06", blocks: []
      .concat(M(3, "Apollo 12, part 1: struck by lightning", "Nov 1969", "“Try SCE to Aux.” (John Aaron, Mission Control)", "Lightning struck the rocket less than a minute after launch and knocked out all the data. Engineer John Aaron recognised the exact fault pattern from a test he had watched over a year earlier and called out one obscure switch.", "Apollo 12 – The Pinpoint Mission (youtube.com/watch?v=l11sW5KOi_g)", "John Aaron solved it in seconds because he ______ the same failure once before, during a test. (already / see)", ["had already seen"], "When did something you had learned long ago suddenly become useful?", "Model: When I started my new job I used a spreadsheet trick I had learned at university, and it saved the team a whole day."))
      .concat(M(4, "Apollo 12, part 2: a small one for Neil", "Nov 1969", "“Whoopie! Man, that may have been a small one for Neil, but that's a long one for me.” (Pete Conrad)", "Conrad was the shortest man to walk on the Moon. The joke only works because of a sentence someone else had said four months earlier.", "Apollo 12 – Pete Conrad's joke, from 1:29 (youtu.be/l11sW5KOi_g?t=89)", "Conrad could make that joke because Neil Armstrong ______ his own famous line four months earlier. (already / say)", ["had already said"], "Tell your partner about a joke or a comment that only made sense because of something that had happened earlier.", "Model: My friend joked about 'the usual place'. It only made sense because we had been there the week before."))
      .concat(M(5, "Apollo 13", "Apr 1970", "“Okay, Houston, we've had a problem here.” (Jack Swigert, two days into the flight)", "An oxygen tank exploded on the way to the Moon. The crew never landed, but they came home, using the lunar module as a lifeboat.", "Apollo 13 – \"Houston, we've had a problem\", from 0:17 (youtu.be/cjSEDToPLKs?t=17)", "By the time Apollo 13 launched, two crews ______ on the Moon, so a third landing felt almost routine. (already / walk)", ["had already walked"], "A time you had prepared properly and it still went wrong. What happened?", "Model: I had prepared my presentation for weeks, but the projector did not work. I had checked the room the day before, but nobody had told me the cable was missing."))
      .concat(M(6, "Artemis II", "Apr 2026", "“Planet Earth, you are a crew.” (Christina Koch, minutes after splashdown)", "Ten days in space, around the Moon and back: the first crewed lunar flight in more than fifty years. Splashdown in the Pacific.", "Christina Koch's speech on returning from Artemis II (youtube.com/watch?v=WOTj6LOvmUA)", null, null, "More than fifty years passed between the last Moon landing and this flight. What had changed in that time? Also say in one sentence what Apollo had already achieved by the time Artemis II came home.", "Model: By the time Artemis II splashed down, Apollo had already proved that humans could orbit the Moon, land on it, and survive a disaster on the way there. / Phones had become computers, and private companies had started building rockets."))
  },
  { label: "Part 5 · Words and writing", blocks: [
    { type: "vocab", title: "Mission vocabulary",
      teacher: "Nine words came out of the missions; 'brief' is new and the briefing needs it. 'obscure' and 'splashdown' are receptive only at B1.",
      rows: [
        ["crew", "the people who work together to operate a ship, plane or spacecraft", "The crew had trained for two years before they flew.", "posádka"],
        ["launch", "to send something up into space; the moment it goes", "Before the launch, NASA had tested every system twice.", "start, vypustit"],
        ["orbit", "to travel in a curved path around a planet or moon", "No one had orbited the Moon before Apollo 8.", "obíhat"],
        ["prove", "to show that something is true or possible", "Apollo 8 had already proved that the journey was possible.", "dokázat"],
        ["routine", "normal, ordinary, no longer exciting or risky", "By 1970 a Moon landing felt almost routine.", "rutinní"],
        ["brief", "to give someone the facts they need before they act", "She briefed the team on everything that had gone wrong.", "informovat"],
        ["descent", "going down towards a surface", "During the descent, the computer raised an alarm.", "sestup"],
        ["overloaded", "given more work or data than it can handle", "The computer was overloaded with data.", "přetížený"],
        ["obscure", "known to very few people; easy to overlook", "He called out one obscure switch nobody remembered.", "nejasný, málo známý"],
        ["splashdown", "the landing of a spacecraft in the sea", "Minutes after splashdown, she spoke to the world.", "přistání na hladinu"]
      ] },
    { type: "discuss", title: "Use three words", level: "Medium",
      intro: "Say three sentences about your own work or study using launch, routine and brief. Each one must contain a past perfect verb.",
      questions: ["Sentence with launch", "Sentence with routine", "Sentence with brief"],
      teacher: "Model: I had been in a routine job for five years when I decided to launch my own business. / Before I launched it, I had briefed my family on the plan." },
    { type: "write", title: "Rewrite a flat text", level: "Hard",
      instr: "This text is correct English, but flat. Rewrite the underlined sentences with the past perfect where it is needed and no more: (1) Two crews already walked on the Moon. (2) The crew trained for two years. (3) NASA tested every system twice.", cz: "Přepiš věty, kde je potřeba předminulý čas, a ne víc.",
      example: "When Apollo 13 launched in April 1970, the world was not really watching. → The anchor is the launch.",
      items: [
        { q: "Two crews already walked on the Moon, so a third landing seemed routine.", a: ["Two crews had already walked on the Moon, so a third landing seemed routine."] },
        { q: "The crew trained for two years.", a: ["The crew had trained for two years."] },
        { q: "NASA tested every system twice.", a: ["NASA had tested every system twice."] }
      ],
      teacher: "More than one answer is right. The strongest spot is 'two crews had already walked'. The question is not who is correct, but why you chose there." },
    { type: "discuss", title: "Unprepared: your story, one question back", level: "Hard",
      intro: "Tell your partner about a time you were not prepared for something. Two minutes, then swap. If you are listening, you must ask ONE past perfect question back: Had you …? / What had you done before …? / Why hadn't you …?",
      questions: ["Your story (two minutes).", "Your one question back."],
      teacher: "Model story: I walked into the exam and realised I had studied the wrong chapter. Question back: What had you done before the exam to prepare?" }
  ]},
  { label: "Part 6 · Check and briefing", blocks: [
    { type: "choose", title: "Does it need had?", level: "Hard",
      instr: "Some of these need past perfect. In the others the had is doing nothing. Choose.", cz: "Některé věty vyžadují předminulý čas, jiné ne.",
      teacher: "1 → Yesterday I went to the shop (no anchor). 3 → Last summer we visited Croatia. 5 → I watched a film and then I went to bed. 7 → He called me three times this morning. Item 8: 'they trained' is equally correct.",
      items: [
        { q: "Yesterday I had gone to the shop.", o: ["Correct", "Fix it"], a: 1 },
        { q: "When I arrived, the train had already left.", o: ["Correct", "Fix it"], a: 0 },
        { q: "Last summer we had visited Croatia.", o: ["Correct", "Fix it"], a: 1 },
        { q: "She realised she had left her keys at home.", o: ["Correct", "Fix it"], a: 0 },
        { q: "I had watched a film and then I had gone to bed.", o: ["Correct", "Fix it"], a: 1 },
        { q: "By the time the film started, we had eaten dinner.", o: ["Correct", "Fix it"], a: 0 },
        { q: "He had called me three times this morning.", o: ["Correct", "Fix it"], a: 1 },
        { q: "Before the launch, they had trained for two years.", o: ["Correct", "Fix it"], a: 0 }
      ] },
    { type: "discuss", title: "Mission briefing", level: "Hard",
      intro: "Choose one mission from this lesson. You have 60 to 90 seconds. Explain what had already happened before your mission that made it possible. Useful language: \"By the time we launched, [mission] had already …\" · \"No mission before ours had …\" · \"We knew [mission] had succeeded / had failed, so we …\". One rule: use at least one detail from another mission's story.",
      questions: ["Notes for your briefing", "Your briefing (60 to 90 seconds)"],
      teacher: "Protect the briefing: it is the only stage that proves students can use the tense unsupported. Model: Apollo 12. Lightning hit the rocket a minute after launch, but John Aaron had already seen that exact failure in a test, so he knew which switch to try." },
    { type: "choose", title: "Payoff: which line was rewritten?", level: "Hard",
      instr: "Two of these are what was actually said. One was rewritten years later, for a film.", cz: "Dvě věty byly opravdu řečeny. Jedna byla později přepsána pro film.",
      teacher: "Answer: 2 is the film line. Go back to Mission 05 and listen again: the answer is in the first eighteen seconds of the clip.",
      items: [{ q: "Which line was rewritten for the film?", o: ["“Okay, Houston, we've had a problem here.”", "“Houston, we have a problem.”", "“Whoopie! Man, that may have been a small one for Neil…”"], a: 1 }] },
    { type: "choose", title: "Take-home: three sentences", level: "Hard",
      instr: "One is correct as it stands. Which one?", cz: "Jedna věta je správně. Která?",
      items: [
        { q: "Last week I had watched a great film.", o: ["Correct", "Fix it"], a: 1, f: "Last week I watched a great film. (no anchor)" },
        { q: "She realised she left her phone at home.", o: ["Correct", "Fix it"], a: 1, f: "She realised she had left her phone at home. (trigger verb)" },
        { q: "Before the meeting, they had prepared everything.", o: ["Correct", "Fix it"], a: 0 }
      ] }
  ]}
  ]
};
})();
