/* Who Is Mr. Fox? (A1–A2): present simple with he / she. Content from Ondřej's Student and Teacher Book (Oct 2026 design).
   Design: the PDF's navy, gold and pale blue boxes. Audio: Mrs. Lopez's statement (lopez.m4a, from "listening for fox.mp3"). */
window.LESSONS = window.LESSONS || {};
window.LESSONS["mr-fox"] = {
  title: "Who Is Mr. Fox?",
  sub: "A strange new neighbour, three witnesses, one question",
  level: "A1–A2",
  topic: "Detective lesson · present simple with he / she",
  minutes: "60–80",
  summary: "A strange new neighbour on Elm Street. Three witnesses each know one part of his life. Ask questions, collect clues and find out who Mr. Fox really is: he works · he doesn't work · does he work?",
  cover: "../assets/thumbs/mr-fox.jpg",
  theme: {
    fonts: "https://fonts.googleapis.com/css2?family=Gelasio:ital,wght@0,600;0,700;1,400&display=swap",
    hf: "Gelasio, Georgia, serif", bf: "Arial, Helvetica, sans-serif",
    ink: "#1F2A44", ink2: "#26365E", muted: "#6A6250",
    accent: "#26365E", gold: "#B8963E", warm: "#8A6D1E",
    page: "#F7F7F4", card: "#FFFFFF", soft: "#EEF1F7", soft2: "#FBF0CE", line: "#DCDCD6",
    th: "#EEF1F7", thInk: "#26365E",
    hero: "linear-gradient(180deg,#26365E 0 12px,#B8963E 12px 15px,#FFFFFF 15px)", heroInk: "#26365E", heroEyebrow: "#6A6250", heroLight: true, bar: "#26365E"
  },
  bundle: null,
  parts: [
  { label: "The case", blocks: [
    { type: "text", title: "Before you start",
      html: "<p>You'll practise exactly one thing today: the present simple with <b>he</b> and <b>she</b>. No other grammar. That's deliberate: you'll say it fifty times, and by the end it will sound right.</p>",
      teacher: "Three red lines. 1 Witnesses answer from memory: never read the card aloud. 2 Don't reveal his job before stage 4. 3 During stages 4 and 6, note errors, don't interrupt. Correct them in stage 7. Correct does in questions, doesn't + base form, and the -s in positives." },
    { type: "write", title: "1 · The intern's report", level: "Easy",
      instr: "The detective agency has a new intern. His report has five mistakes. Correct them.", cz: "Detektivní kancelář má nového praktikanta. Jeho zpráva má pět chyb. Oprav je.",
      teacher: "Tell the frame: a sloppy new intern. Students correct as a team, two minutes. They find only three: point to sentence 4, \"Two mistakes in one sentence.\" They correct 5 to What time gets he up?: write does on the board and wait.",
      items: [
        { q: "She don't like coffee.", a: ["She doesn't like coffee."] },
        { q: "He live in a small flat.", a: ["He lives in a small flat."] },
        { q: "Does she has a car?", a: ["Does she have a car?"] },
        { q: "Mr. Fox don't talks to anyone.", a: ["Mr. Fox doesn't talk to anyone.", "Mr Fox doesn't talk to anyone."] },
        { q: "What time he gets up?", a: ["What time does he get up?"] }],
      why: "<b>Watch out:</b> he / she / it takes <b>-s</b>: <i>he lives</i>. But after <b>doesn't</b> and <b>does</b>, the -s disappears: <i>he doesn't live · does he live?</i> In Czech the verb changes for every person. In English only he / she / it does, so it's easy to forget." },
    { type: "grammar", title: "Watch out · the -s",
      html: "<table><thead><tr><th>+</th><th>–</th><th>?</th></tr></thead><tbody><tr><td>He <b>lives</b> alone.</td><td>He <b>doesn't live</b> alone.</td><td><b>Does</b> he <b>live</b> alone?</td></tr><tr><td>She <b>works</b> at night.</td><td>She <b>doesn't work</b> at night.</td><td><b>Does</b> she <b>work</b> at night?</td></tr><tr><td>He <b>has</b> a car.</td><td>He <b>doesn't have</b> a car.</td><td><b>Does</b> he <b>have</b> a car?</td></tr></tbody></table><p class=\"ex\">After <b>doesn't</b> and <b>does</b>, the -s goes away. <i>He doesn't <s>lives</s> live.</i></p>" },
    { type: "text", title: "2 · Read the story",
      html: "<div class=\"dyk\"><b>Elm Street</b>There is a new neighbour on Elm Street. His name is Mr. Fox. He moved in three months ago, but nobody knows much about him. He doesn't talk to the neighbours. He comes home very late at night. During the day, he sleeps.<br><br>Three people on Elm Street each know a little about Mr. Fox. You are the detectives. Your job: ask questions, collect clues, and find out who Mr. Fox really is.</div>",
      teacher: "Ask: Where does Mr. Fox live? (On Elm Street.) Does he talk to his neighbours? (No, he doesn't.) What do you think his job is? Collect guesses on the board and confirm nothing. A student says He don't talk: point at the Watch out box." },
    { type: "write", title: "Questions about the story", instr: "Answer in a short sentence.", cz: "Odpověz krátkou větou.",
      items: [
        { q: "Where does Mr. Fox live?", a: ["On Elm Street.", "He lives on Elm Street."] },
        { q: "Does he talk to his neighbours?", a: ["No, he doesn't."] },
        { q: "What do you think his job is?", a: ["I think he is a doctor.", "I think he's a musician."], f: "Keep your guess. You will see in part 4." }] },
    { type: "text", title: "3 · The witness interview",
      instr: "Each witness knows one part of Mr. Fox's life. Open only your own file. Read it, close it, and answer from memory. Not your area? Say: \"I don't know. That's not my area.\"",
      cz: "Každý svědek ví o panu Foxovi jen jednu věc. Otevři jen svou složku, přečti si ji, zavři ji a odpovídej zpaměti. Když to nevíš, řekni: „I don't know. That's not my area.“",
      teacher: "Hand one card to each student; nobody shows it. Round 1: one student is on the stand and starts \"I know about Mr. Fox's …\". The other two ask from the question bank and take notes. Rotate. A round drags: use a timer. A witness reads aloud: \"From memory.\" 1 student: you read two cards. 2 students: split 2 / 1. Fix: does in questions, doesn't + base form. Let go: articles and prepositions.",
      html: "<details class=\"wfile\"><summary><b>Witness A</b> · Daily routine</summary><p><i>Start: \"I know about Mr. Fox's daily routine. You can ask me about this.\"</i></p><ul><li>He gets up very early, around 5 a.m.</li><li>He doesn't eat breakfast at home.</li><li>He drinks black coffee every morning. He never drinks tea.</li><li>He doesn't drive a car. He walks everywhere.</li><li>He goes to the gym every day before 7 a.m.</li><li>He goes to bed very late, usually around 3 a.m.</li><li>He cooks his own food. He often makes soup.</li></ul></details><details class=\"wfile\"><summary><b>Witness B</b> · Job and money</summary><p><i>Start: \"I know about Mr. Fox's job and money. You can ask me about this.\"</i></p><ul><li>He doesn't have a normal 9-to-5 job.</li><li>He works at night, three times a week.</li><li>He doesn't talk about his job with anyone.</li><li>He doesn't have a credit card. He always pays in cash.</li><li>He works for himself. He doesn't have a boss.</li><li>He sometimes gets letters with no return address.</li><li>He doesn't spend money on clothes. He always wears the same black jacket.</li></ul></details><details class=\"wfile\"><summary><b>Witness C</b> · Personality and hobbies</summary><p><i>Start: \"I know about Mr. Fox's personality and hobbies. You can ask me about this.\"</i></p><ul><li>He doesn't have any pets.</li><li>He plays the saxophone very late at night.</li><li>He loves jazz music but doesn't like loud parties.</li><li>He collects old vinyl records.</li><li>He reads a lot, mostly biographies of musicians.</li><li>He doesn't use a smartphone. He has an old flip phone.</li><li>He goes for a walk every evening at exactly 9 o'clock.</li></ul></details>" },
    { type: "match", title: "Question bank · what did the witnesses say?", level: "Easy",
      instr: "Ask the questions. Then match each question with the answer.", cz: "Ptej se. Pak spoj každou otázku s odpovědí.",
      options: ["No, he doesn't. He walks everywhere.", "I don't know. That's not my area.", "Around 5 a.m. / around 3 a.m.", "Not a normal 9-to-5 job. He works at night.", "No, he doesn't.", "Yes, jazz. He plays the saxophone.", "No. He always pays in cash.", "No. He has an old flip phone.", "Black coffee every morning. Never tea.", "Yes, he often makes soup."],
      items: [
        { q: "Does he have a car?", a: 0 }, { q: "Does he live alone?", a: 1 }, { q: "What time does he get up / go to bed?", a: 2 }, { q: "Does he have a job? What does he do?", a: 3 }, { q: "Does he have any pets?", a: 4 },
        { q: "Does he like music?", a: 5 }, { q: "Does he have a credit card?", a: 6 }, { q: "Does he use a smartphone?", a: 7 }, { q: "Does he drink coffee or tea?", a: 8 }, { q: "Does he cook at home?", a: 9 }],
      why: "Does he live alone? It's not on any card. You'll find out in the listening." },
    { type: "write", title: "4 · What do we know?", level: "Medium",
      instr: "Write four sentences about Mr. Fox. At least two must be negative (He doesn't …). Then write your guess: what is his job?", cz: "Napiš čtyři věty o panu Foxovi. Aspoň dvě musí být záporné (He doesn't …). Pak napiš, co si myslíš, že dělá.",
      teacher: "Students write, read them to each other and compare. Note errors for stage 7. Someone guesses \"criminal\": accept it with a reason. The reveal: he works at night, plays the saxophone, pays cash, doesn't talk about his job and collects vinyl: he is a jazz musician who plays in a night club. Accept any logical deduction.",
      items: [
        { q: "Sentence 1", a: ["Mr. Fox doesn't have a normal job. He works at night."] },
        { q: "Sentence 2", a: ["He doesn't drive a car. He walks everywhere."] },
        { q: "Sentence 3", a: ["He drinks coffee every morning, but he doesn't drink tea."] },
        { q: "Sentence 4", a: ["He doesn't have any pets and he doesn't use a smartphone."] },
        { q: "I think Mr. Fox's job is …", a: ["I think he is a jazz musician. He plays in a night club."] }] }
  ]},
  { label: "The witness statement", blocks: [
    { type: "listen", title: "5 · Listening · Mrs. Lopez", audio: "lopez.m4a",
      instr: "Listen to Mrs. Lopez, Mr. Fox's other neighbour. Listen twice. Don't show the text until you finish the gaps.", cz: "Poslouchej paní Lopez, další sousedku pana Foxe. Poslouchej dvakrát. Text si zobraz až po doplnění mezer.",
      teacher: "Most students miss one sentence: replay only that sentence. Audio won't play: read the text aloud at a slightly slow pace. Fix: doesn't vs -s. Let go: spelling.",
      html: "<p>\"Hi, I'm Mrs. Lopez. I live next to Mr. Fox. He's a strange man! He doesn't talk to people very much, and he doesn't go to work in the morning like everyone else. He sleeps in the day and he goes out at night. He doesn't have a car, so he walks everywhere. Every night, around eleven o'clock, he plays music: beautiful music, like jazz. He doesn't make noise during the day, only at night. He doesn't have any children or pets. He lives alone. Sometimes he buys old records at the market. He doesn't smile a lot, but he always says 'Good evening' to me. I don't know his job, but I think he's a musician.\"</p>" },
    { type: "story", lines: true, title: "Write the missing verbs", level: "Medium",
      instr: "Put the verb you hear in each gap: positive or negative (he walks / he doesn't walk). Tap a word, then tap a gap.", cz: "Dej do každé mezery sloveso, které slyšíš: kladné, nebo záporné.",
      box: ["talks", "doesn't talk", "goes", "doesn't go", "sleeps", "goes", "has", "doesn't have", "walks", "plays", "makes", "doesn't make", "doesn't have", "lives", "smiles", "doesn't smile"],
      text: "1. Mr. Fox {1} to people very much, and he {2} to work in the morning like everyone else.\n2. He {3} in the day and he {4} out at night.\n3. He {5} a car, so he {6} everywhere.\n4. Every night, around eleven o'clock, he {7} music: beautiful music, like jazz.\n5. He {8} noise during the day, only at night.\n6. He {9} any children or pets. He {10} alone.\n7. He {11} a lot, but he always says 'Good evening' to me.",
      answers: { 1: ["doesn't talk", "does not talk"], 2: ["doesn't go", "does not go"], 3: ["sleeps"], 4: ["goes"], 5: ["doesn't have", "does not have"], 6: ["walks"], 7: ["plays"], 8: ["doesn't make", "does not make"], 9: ["doesn't have", "does not have"], 10: ["lives"], 11: ["doesn't smile", "does not smile"] } },
    { type: "write", title: "Answer in full sentences", level: "Easy", instr: "Use short answers and one more sentence.", cz: "Použij krátkou odpověď a ještě jednu větu.",
      items: [
        { q: "Does Mr. Fox go to work in the morning?", a: ["No, he doesn't. He sleeps in the day and goes out at night."] },
        { q: "Does he have a car?", a: ["No, he doesn't. He walks everywhere."] },
        { q: "Does he have children or pets?", a: ["No, he doesn't. He lives alone."] },
        { q: "Does he smile a lot?", a: ["No, he doesn't, but he always says \"Good evening\"."] }] },
    { type: "write", title: "6 · Two truths, one lie",
      instr: "Think of someone not in the room: a friend, a family member or a famous person. Write three sentences: two true, one lie. At least one must be negative. Read them out. The others ask questions and guess the lie.",
      cz: "Mysli na někoho, kdo tu není. Napiš tři věty: dvě pravdivé, jednu lež. Aspoň jedna musí být záporná. Ostatní se ptají a hádají lež.",
      teacher: "Model first: \"My person: she wears glasses. She doesn't drink coffee. She is a professional boxer. Which is the lie?\" Others ask two or three follow-up questions each before guessing. Note errors, don't interrupt. Can't think of a person: a footballer, a singer.",
      items: [
        { q: "Sentence 1", a: ["She wears glasses."] },
        { q: "Sentence 2", a: ["She doesn't drink coffee."] },
        { q: "Sentence 3", a: ["She is a professional boxer."] }] },
    { type: "write", title: "7 · Case closed? Not yet.", level: "Hard",
      instr: "Mr. Fox's fans know him by a different name. Unscramble the 14 letters: <b>F X M A R T I C A N T O F S</b>. Hint: he is a character in a famous book by Roald Dahl.", cz: "Fanoušci znají pana Foxe pod jiným jménem. Přeházej 14 písmen. Nápověda: je to postava ze slavné knihy Roalda Dahla.",
      teacher: "Nobody knows the book: give the first word. Then write three or four anonymous errors from your notes on the board; students correct them together. Listen for: He work at night → works · He doesn't works → doesn't work · What time he gets up? → What time does he get up? · Is he have a car? → Does he have a car?",
      items: [{ q: "His other name:", a: ["Fantastic Mr Fox", "Fantastic Mr. Fox"] }] },
    { type: "write", title: "Correct the errors", level: "Medium", instr: "These are sentences from today's lesson. What's wrong?", cz: "Tyto věty zazněly dnes. Co je špatně?",
      items: [
        { q: "He work at night.", a: ["He works at night."] },
        { q: "He doesn't works on Monday.", a: ["He doesn't work on Monday."] },
        { q: "What time he gets up?", a: ["What time does he get up?"] },
        { q: "Is he have a car?", a: ["Does he have a car?"] }] },
    { type: "discuss", title: "Fast finishers · Wanted: the perfect suspect",
      intro: "Describe a criminal using only negative sentences. Your partner draws the suspect from your description. Example: The suspect doesn't have brown hair. He doesn't wear glasses. He doesn't drive a car.",
      questions: [] },
    { type: "discuss", title: "Deep-dive discussion", questions: [
      "Do you like meeting new neighbours? Why / why not?",
      "Have you ever judged someone wrongly before you knew them?",
      "Is it OK to gossip a little about people you don't know well?"] },
    { type: "practice", title: "More practice", items: [["fox-third-person", "Present simple: he / she / it", "Gap fill · A2"], ["fox-questions-order", "Interview questions", "Order · A2"], ["fox-error-quiz", "Which sentence is correct?", "Quiz · A2"]] }
  ]}
  ]
};
