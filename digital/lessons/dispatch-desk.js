/* Dispatch Desk · Volume 1 · Is the truck ready? (A1, English for logistics). Content from Ondřej's Volume 1 content file (Student Book, Teacher Book).
   Design: the book's charcoal header, safety-orange hazard stripe and bold serif titles. No audio exists for Volume 1, so the browser voice reads the report and the dictation. */
window.LESSONS = window.LESSONS || {};
(function () {
  function tbl(head, rows) {
    return "<table><thead><tr>" + head.map(function (h) { return "<th>" + h + "</th>"; }).join("") + "</tr></thead><tbody>" +
      rows.map(function (r) { return "<tr>" + r.map(function (c) { return "<td>" + c + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table>";
  }
  var BOARD1 = tbl(["Item", "Where", "Status"], [
    ["Truck 1", "at the warehouse", "on time"], ["Parcel 24", "in the truck", "ready"], ["Invoice 305", "in the office", "not ready"],
    ["Tom (driver)", "here", "ready"], ["Mr Novák (client)", "in a meeting", "late"], ["Ms Hart (manager)", "in the office", "on time"]]);
  var BOARD3 = tbl(["Item", "Supplier", "Status"], [
    ["Order 4471", "Fastmove", "delivered"], ["Order 4472", "Zeta Cargo", "late"], ["Order 4475", "Greenline Supply", "ready"],
    ["Shipment 88", "Blueway Transport", "damaged"], ["Pallet 12", "Northstar Freight", "ready"]]);
  var WEEK = tbl(["Day", "Time", "Item", "Where", "Status"], [
    ["Monday", "7:00", "Truck 4", "at the warehouse", "on time"], ["Monday", "9:30", "Container 12", "at the port", "delayed"],
    ["Tuesday", "8:00", "Train 2", "at the rail terminal", "loaded"], ["Wednesday", "10:00", "Pallets 5 and 6", "at customs", "not ready"],
    ["Thursday", "14:00", "Truck 9", "on the road", "in transit"], ["Friday", "6:30", "Tomáš (forklift driver)", "at Gate 3", "ready"],
    ["Friday", "11:00", "Ms Black (customs officer)", "at customs", "late"]]);
  var CZ13 = ["kamion", "balík", "sklad", "kancelář", "schůzka", "faktura", "řidič", "klient", "vedoucí", "dispečer", "připravený", "pozdě", "včas"];
  var PAIRS = [["B", "P", 1], ["G", "J", 1], ["V", "W", 1], ["E", "I", 1], ["C", "K", 1], ["K", "Q", 1], ["E", "I", 0], ["H", "A", 0], ["J", "H", 0], ["G", "H", 0]];

window.LESSONS["dispatch-desk"] = {
  title: "Is the truck ready?",
  sub: "Dispatch Desk · Volume 1 · verb be at the dispatch desk, then spelling on the phone",
  level: "A1",
  topic: "English for logistics · am / is / are · spelling and numbers",
  minutes: "3 × 60",
  summary: "You are the dispatcher at a Toyota logistics desk. Talk about trucks, parcels and people with am / is / are, spell company names and order numbers on the phone, and run Dispatch Week 1.",
  cover: "cover.jpg",
  heroImg: "cover.jpg",
  theme: {
    fonts: "https://fonts.googleapis.com/css2?family=Gelasio:ital,wght@0,600;0,700;1,400&display=swap",
    hf: "Gelasio, Georgia, serif", bf: "Arial, Helvetica, sans-serif",
    ink: "#25262B", ink2: "#25262B", muted: "#6B665E",
    accent: "#B34A1B", gold: "#D9622B", warm: "#B34A1B",
    page: "#F7F6F2", card: "#FFFFFF", soft: "#F7F6F2", soft2: "#FBE7DC", line: "#DEDAD2",
    th: "#25262B", thInk: "#FFFFFF",
    hero: "linear-gradient(180deg,#25262B 0,#25262B calc(100% - 10px),transparent calc(100% - 10px)),repeating-linear-gradient(-45deg,#D9622B 0 10px,#25262B 10px 20px)", heroInk: "#FFFFFF", heroEyebrow: "#F0A070", bar: "#25262B"
  },
  bundle: null,
  parts: [
  { label: "Lesson 1 · Is the truck ready?", blocks: [
    { type: "vocab", title: "1.1 The words · Board words", instr: "Read the words with your teacher. Stress: WARE-house · IN-voice · dis-PATCH-er · MAN-a-ger.", cz: "Přečti slova s učitelem. Pak je zakryj a přiřaď.",
      teacher: "13 work words. If it flops, ask \"Good or bad?\" for late / on time / ready, then match only the easy six first.",
      rows: [
        ["truck", "a big car for things", "Truck 1 is at the warehouse.", "kamion"],
        ["parcel", "a small box you send", "Parcel 24 is in the truck.", "balík"],
        ["warehouse", "a big building for things", "The parcels are at the warehouse.", "sklad"],
        ["office", "a room with desks", "Ms Hart is in the office.", "kancelář"],
        ["meeting", "people talk about work together", "Mr Novák is in a meeting.", "schůzka"],
        ["invoice", "a paper with the price", "Invoice 305 isn't ready.", "faktura"],
        ["driver", "a person who drives", "Tom is the driver.", "řidič"],
        ["client", "a person or company who pays you", "Mr Novák is the client.", "klient"],
        ["manager", "the boss of a team", "Ms Hart is the manager.", "vedoucí"],
        ["dispatcher", "a person who plans the trucks", "I'm the dispatcher.", "dispečer"],
        ["ready", "OK, you can start now", "The parcel is ready.", "připravený"],
        ["late", "not on time", "Mr Novák is late.", "pozdě"],
        ["on time", "at the right time", "The truck is on time.", "včas"]] },
    { type: "match", title: "Exercise 1 · Match", level: "Easy", instr: "Cover the words box. Match English and Czech.", cz: "Zakryj slovníček. Přiřaď anglická a česká slova.",
      options: CZ13,
      items: ["truck", "parcel", "warehouse", "office", "meeting", "invoice", "driver", "client", "manager", "dispatcher", "ready", "late", "on time"].map(function (w, i) { return { q: w, a: i }; }) },
    { type: "write", title: "1.2 Make it short · Exercise 2", level: "Easy", instr: "Say the short sentence. Then write it. Example: He is the driver. → He's the driver.", cz: "Řekni krátkou větu. Pak ji napiš. Apostrof = chybí písmeno (he is → he's).",
      teacher: "Before the exercise, say: Tom is the driver. He's the driver. · Ms Hart is the manager. She's the manager. · Tom and Pavel are drivers. They're drivers. Ask: What is different? Watch out: Hes, Im, youre without the apostrophe.",
      items: [
        { q: "I am the dispatcher.", a: ["I'm the dispatcher."] },
        { q: "You are the manager.", a: ["You're the manager."] },
        { q: "She is in the office.", a: ["She's in the office."] },
        { q: "It is ready.", a: ["It's ready."] },
        { q: "We are at the warehouse.", a: ["We're at the warehouse."] },
        { q: "They are drivers.", a: ["They're drivers."] }] },
    { type: "write", title: "Exercise 3 · Negative short forms", level: "Easy", instr: "Make it negative and short. Say it, then write it. Example: He is not the manager. → He isn't the manager.", cz: "Udělej zápornou krátkou větu. Tvar \"amn't\" neexistuje: I'm not.",
      teacher: "One negative form only: isn't / aren't / I'm not. Accept he's not if he says it, but don't teach it yet.",
      items: [
        { q: "I am not late.", a: ["I'm not late."] },
        { q: "You are not the client.", a: ["You aren't the client."] },
        { q: "She is not here.", a: ["She isn't here."] },
        { q: "It is not ready.", a: ["It isn't ready."] },
        { q: "We are not late.", a: ["We aren't late."] },
        { q: "They are not drivers.", a: ["They aren't drivers."] }] },
    { type: "grammar", title: "The rule · Verb be · sloveso být",
      teacher: "Keep this page open for the rest of the lesson. He can look; that is fine at A1.",
      html: tbl(["", "Full", "Short", "Negative", "Short answers"], [
        ["I", "I am", "I'm", "I'm not", "Yes, I am. / No, I'm not."], ["you", "you are", "you're", "you aren't", "Yes, you are. / No, you aren't."],
        ["he", "he is", "he's", "he isn't", "Yes, he is. / No, he isn't."], ["she", "she is", "she's", "she isn't", "Yes, she is. / No, she isn't."],
        ["it", "it is", "it's", "it isn't", "Yes, it is. / No, it isn't."], ["we", "we are", "we're", "we aren't", "Yes, we are. / No, we aren't."],
        ["they", "they are", "they're", "they aren't", "Yes, they are. / No, they aren't."]]) +
        "<p><b>Is</b> = he, she, it, one thing (je). <b>Are</b> = you, we, they, many things (jsi, jsme, jsou). <b>Am</b> = I (jsem).</p>" +
        "<p class=\"ex\">✗ <s>Is Tom here? — Yes, he's.</s> ✓ <b>Yes, he is.</b> After Yes, the full word. <i>Po Yes nikdy zkrácený tvar.</i></p>" +
        "<p class=\"ex\">✗ <s>I amn't late.</s> ✓ <b>I'm not late.</b> <i>Tvar \"amn't\" neexistuje.</i></p>" +
        "<p class=\"ex\">✗ <s>Is in the office.</s> ✓ <b>She's in the office.</b> <i>Česky stačí \"Je v kanceláři.\" Angličtina vždy potřebuje he / she / it.</i></p>" },
    { type: "text", title: "1.3 Read the board · Board 1 · Today", html: BOARD1 },
    { type: "write", title: "Exercise 4 · Short answers", level: "Medium", instr: "Look at Board 1. Write the short answer. After No, add the true sentence. Questions 8–10 are about you: (Yes) or (No) tells you the answer. Example: Is the parcel ready? → Yes, it is.", cz: "Odpověz krátce podle tabulky. Po No přidej pravdivou větu.",
      teacher: "The first word comes back: Is…? → it is / he is. Are…? → they are. Watch out: Yes, it's. If it flops, point at the row and ask \"Ready or not ready?\" first.",
      items: [
        { q: "Is Tom here?", a: ["Yes, he is."] },
        { q: "Is the truck late?", a: ["No, it isn't. It's on time."] },
        { q: "Is Ms Hart in the office?", a: ["Yes, she is."] },
        { q: "Is the invoice ready?", a: ["No, it isn't."] },
        { q: "Is Mr Novák on time?", a: ["No, he isn't. He's late."] },
        { q: "Are Tom and the parcel ready?", a: ["Yes, they are."] },
        { q: "Is the invoice at the warehouse?", a: ["No, it isn't. It's in the office."] },
        { q: "Are you the dispatcher? (Yes)", a: ["Yes, I am."] },
        { q: "Your teacher asks: \"Am I late?\" (No)", a: ["No, you aren't."] },
        { q: "Are we in a meeting? (No)", a: ["No, we aren't."] }] },
    { type: "listen", title: "Exercise 5 · Listen: the Tuesday report", tts: "voice-b8.mp3", instr: "Listen twice. Don't write and don't read. Then answer the questions below.", cz: "Poslechni si hlášení dvakrát. Nepiš a nečti. Pak odpověz.",
      teacher: "If it flops, play it a third time and stop after each sentence. No sound? Read the report aloud yourself, twice, slowly.",
      text: "Tuesday report. Truck 2 is at the warehouse. It's late. Parcel 31 is in the truck. It's ready. Invoice 410 is in the office. It isn't ready. Pavel is the driver. He's here. Mr Brown is the client. He's in a meeting." },
    { type: "write", title: "Exercise 5 · Answer", level: "Medium", instr: "Answer with a short answer. After No, add the true sentence.", cz: "Odpověz krátce. Po No přidej pravdivou větu.",
      items: [
        { q: "Is Truck 2 on time?", a: ["No, it isn't. It's late."] },
        { q: "Is Parcel 31 ready?", a: ["Yes, it is."] },
        { q: "Is the invoice ready?", a: ["No, it isn't."] },
        { q: "Is Pavel the driver?", a: ["Yes, he is."] },
        { q: "Is Mr Brown in the office?", a: ["No, he isn't. He's in a meeting."] },
        { q: "Is Pavel the manager?", a: ["No, he isn't. He's the driver."] }] },
    { type: "write", title: "Exercise 6 · Ask the question", level: "Medium", instr: "Make the question. Ask your teacher. Then write it. Example: truck / late → Is the truck late?", cz: "Utvoř otázku. Česky stačí změnit intonaci, anglicky jde is / are na začátek.",
      teacher: "You answer from Board 1: 1 No, it isn't. · 2 Yes, he is. · 3 Yes, he is. · 4 Yes, they are. · 5 Yes, I am. / No, I'm not. Watch out: \"The truck is late?\" with a rising voice.",
      items: [
        { q: "invoice / ready", a: ["Is the invoice ready?"] },
        { q: "Tom / here", a: ["Is Tom here?"] },
        { q: "Mr Novák / in a meeting", a: ["Is Mr Novák in a meeting?"] },
        { q: "Tom and the parcel / ready", a: ["Are Tom and the parcel ready?"] },
        { q: "you / the manager", a: ["Are you the manager?"] }, {"q": "the trucks / late", "a": ["Are the trucks late?"]}, {"q": "Anna / at Gate 2", "a": ["Is Anna at Gate 2?"]}, {"q": "the pallets / in the warehouse", "a": ["Are the pallets in the warehouse?"]}] },
    { type: "write", title: "1.4 Fix it · Exercise 7 · Find the mistake", level: "Hard", instr: "Right or wrong? If it's wrong, write the correct sentence. If it's right, write \"right\". Two are right.", cz: "Správně, nebo špatně? Opravenou větu napiš. Dvě věty jsou správně.",
      teacher: "He says the correct sentence out loud first, then writes it. Don't tell him which ones are wrong. If it flops: items 1–5 have four mistakes.",
      items: [
        { q: "Is Tom here? — Yes, he's.", a: ["Yes, he is."] },
        { q: "Tom and Pavel is drivers.", a: ["Tom and Pavel are drivers.", "They're drivers."] },
        { q: "I amn't late.", a: ["I'm not late."] },
        { q: "Hes the dispatcher.", a: ["He's the dispatcher."] },
        { q: "Is the parcel ready? — No, it isn't.", a: ["right"] },
        { q: "Is in the office.", a: ["She's in the office.", "He's in the office.", "It's in the office."] },
        { q: "Your the manager.", a: ["You're the manager."] },
        { q: "Are you the dispatcher? — Yes, I am.", a: ["right"] },
        { q: "The invoice are ready.", a: ["The invoice is ready."] },
        { q: "We isn't at the warehouse.", a: ["We aren't at the warehouse."] }] },
    { type: "write", title: "Exercise 8 · Correct me", level: "Medium", instr: "Each sentence about Board 1 is wrong. Say No + the true sentence. Then write it.", cz: "Každá věta je špatně. Řekni No + pravdivou větu.",
      teacher: "Two sentences every time: \"No, he isn't. He's the driver.\" Then swap: he says three sentences, one of them wrong.",
      items: [
        { q: "Tom is the manager.", a: ["No, he isn't. He's the driver."] },
        { q: "Ms Hart is the driver.", a: ["No, she isn't. She's the manager."] },
        { q: "Truck 1 is late.", a: ["No, it isn't. It's on time."] },
        { q: "Invoice 305 is ready.", a: ["No, it isn't."] },
        { q: "Tom and Mr Novák are in the office.", a: ["No, they aren't. Tom is here. Mr Novák is in a meeting."] },
        { q: "Your teacher says: \"You are late.\"", a: ["No, I'm not. I'm on time."] }] },
    { type: "discuss", title: "Exercise 9 · Your desk", intro: "Tell your teacher about your work. Start with: \"I'm a … at … . My boss is … . We're … .\" Example: I'm a dispatcher at Toyota. My boss is Mr Král. He isn't in the office today. We're a small team.",
      teacher: "Fluency now, not accuracy. Correct only is / are / am if it breaks the meaning. Ask \"Tell me more.\"",
      questions: ["Is your office big or small?", "Are you often late?", "Who is your manager?"] }
  ]},
  { label: "Lesson 2 · Can you spell that?", blocks: [
    { type: "discuss", title: "2.1 Warm-up · Back to Board 1", intro: "Board 1 is back. The rule is closed. Answer fast, no looking.",
      teacher: "One question per pronoun, then Czech → English: kamion? sklad? faktura? balík? řidič?",
      questions: ["Is the parcel ready?", "Is Tom here?", "Is Ms Hart in the office?", "Are Tom and the parcel ready?", "Are you the dispatcher?", "Are we in a meeting?", "Am I late?"] },
    { type: "grammar", title: "2.2 Letters and numbers · Small words for spelling",
      html: tbl(["Say", "Write"], [["double L", "LL"], ["dash", "-"], ["dot", "."], ["at", "@"], ["zed", "Z"], ["oh (in phone numbers)", "0"]]) +
        "<p class=\"ex\"><i>Anglické E zní jako české \"í\", I jako \"aj\", G jako \"dží\", J jako \"džej\", H jako \"ejč\", A jako \"ej\", W jako \"dabl jů\". Britské Z = \"zed\".</i></p>" +
        "<p><b>Useful phrase:</b> Can you spell that, please?</p>" },
    { type: "listen", title: "Exercise 10 · Hear it, choose it", tts: "voice-b16.mp3", instr: "Press Listen. You hear ten letters. Then choose the letter you heard in each pair below.", cz: "Uslyšíš deset písmen. V každé dvojici vyber to, které jsi slyšel(a).",
      teacher: "In class, say the letters yourself: P · J · W · I · K · Q · E · H · J · G. Each letter once, clearly, then once more.",
      text: "Number one. P. Number two. J. Number three. W. Number four. I. Number five. K. Number six. Q. Number seven. E. Number eight. H. Number nine. J. Number ten. G." },
    { type: "choose", title: "Exercise 10 · Which letter?", level: "Easy", instr: "Choose the letter you heard.", cz: "Vyber písmeno, které jsi slyšel(a).",
      items: PAIRS.map(function (p, i) { return { q: "Letter " + (i + 1), o: [p[0], p[1]], a: p[2] }; }) },
    { type: "listen", title: "Exercise 11 · Dictation", tts: "voice-b18.mp3", instr: "Listen. Write the name, code, email or number below. Then read it back: \"Is it …?\"", cz: "Poslouchej a napiš jméno, kód, e-mail nebo číslo. Pak se zeptej: \"Is it …?\"",
      teacher: "Spell slowly, a short pause between words. After each item he reads it back: \"Is it F-A-S-T-M-O-V-E?\" — \"Yes, it is.\" If it flops, he says \"Can you spell that, please?\" That phrase is the point.",
      text: "One. F, A, S, T, M, O, V, E. Two. Zed, E, T, A. C, A, R, G, O. Three. K, W, I, K, P, A, C, K. Four. O, R, D, dash, four, four, seven, one. Five. D, I, S, P, A, T, C, H, at, F, A, S, T, M, O, V, E, dot, C, O, M. Six. W, I, double L, I, A, M, S. Seven. Three, three, one, zero. Eight. Five, two, zero, eight. Nine. Three, A, B, four, five, two, one. Ten. Six, oh, two. One, one, eight. Nine, four, oh." },
    { type: "write", title: "Exercise 11 · Write it", level: "Medium", instr: "Write what you hear.", cz: "Napiš, co slyšíš.",
      items: [
        { q: "1", a: ["FASTMOVE"] }, { q: "2", a: ["ZETA CARGO"] }, { q: "3", a: ["KWIKPACK"] }, { q: "4", a: ["ORD-4471"] },
        { q: "5", a: ["dispatch@fastmove.com"] }, { q: "6", a: ["WILLIAMS"] }, { q: "7", a: ["3310"] }, { q: "8", a: ["5208"] },
        { q: "9", a: ["3AB 4521"] }, { q: "10", a: ["602 118 940"] }] },
    { type: "discuss", title: "Exercise 12 · Your turn to spell", intro: "Pick four. Spell them to your teacher. Your teacher writes them and reads them back. Answer: \"Yes, it is.\" or \"No, it isn't. It's …\" Then spell your company name and your surname.",
      teacher: "You write exactly what he says, then read it back. Start with the short ones (HART, QUICKBOX), then a code, then the email.",
      questions: ["EURODRIVE", "QUICKBOX", "NORTHSTAR FREIGHT", "HART", "7CD 9013", "ORD-5520", "12 Station Road", "orders@eurodrive.com", "GREENLINE SUPPLY"] },
    { type: "text", title: "2.3 A real contact card", instr: "A colleague took a phone message. It has four mistakes. Compare it with the card.", cz: "Kolega zapsal telefonickou zprávu. Má čtyři chyby. Porovnej ji s kartou.",
      teacher: "The card is the real public contact card of Toyota Pardubice (OLFIN Car s.r.o.), copied from their website in October 2026. Numbers digit by digit: \"It isn't seven-five-zero. It's five-seven-zero.\"",
      html: "<h4>Toyota Pardubice · contact card</h4>" + tbl(["", ""], [["Company", "OLFIN Car s.r.o."], ["Address", "Hradecká 570, Pardubice"], ["Phone (sales and service)", "+420 466 046 444"], ["Email (sales)", "prodej.toyota.pu@olfincar.cz"], ["Email (service)", "servis.toyota.pu@olfincar.cz"], ["Showroom", "Mon – Fri 8:00 – 18:00 · Sat 8:00 – 12:00 · Sun closed"], ["Service", "Mon – Fri 7:00 – 18:00 · Sat 8:00 – 12:00 · Sun closed"], ["NonStop help", "+420 800 101 007 (18:00 – 7:00)"], ["Invoice address", "Na Rybárně 1670, Hradec Králové"]]) +
        "<h4>The phone message</h4>" + tbl(["", ""], [["Company", "OLFIN Car s.r.o."], ["Address", "Hradecká 750, Pardubice"], ["Phone (sales)", "+420 466 064 444"], ["Email (service)", "servis.toyota.pu@olfincar.com"], ["Saturday", "closed"], ["NonStop help", "+420 800 101 007"]]) },
    { type: "write", title: "Exercise 13 · Four mistakes", level: "Medium", instr: "Say each mistake: \"It isn't … . It's … .\" Then write it.", cz: "Řekni každou chybu: \"It isn't … . It's … .\" Pak ji napiš.",
      items: [
        { q: "Address", a: ["It isn't 750. It's 570."] },
        { q: "Phone", a: ["It isn't 466 064 444. It's 466 046 444."] },
        { q: "Email", a: ["It isn't dot com. It's dot C-Z."] },
        { q: "Saturday", a: ["It isn't closed. It's open (8:00 – 12:00)."] }] },
    { type: "write", title: "Exercise 14 · Questions about the card", level: "Easy", instr: "Look at the card. Answer with a short answer. After No, add the true sentence.", cz: "Odpověz krátce podle karty.",
      teacher: "Then ask: Is your company open on Saturday? What is your work email? Spell it.",
      items: [
        { q: "Is the company OLFIN Car?", a: ["Yes, it is."] },
        { q: "Is the service open on Saturday?", a: ["Yes, it is."] },
        { q: "Is the showroom open on Sunday?", a: ["No, it isn't. It's closed."] },
        { q: "Is the sales email prodej.toyota.pu@olfincar.cz?", a: ["Yes, it is."] },
        { q: "Is the address Na Rybárně?", a: ["No, it isn't. It's Hradecká 570."] }] },
    { type: "vocab", title: "2.4 Take the call · New words", rows: [
      ["order", "things a company wants to buy", "Order 4471 is from Fastmove.", "objednávka"],
      ["shipment", "things that travel together", "Shipment 88 is damaged.", "zásilka"],
      ["pallet", "a flat wooden thing for boxes", "Pallet 12 is ready.", "paleta"],
      ["supplier", "a company that sends you things", "Fastmove is the supplier.", "dodavatel"],
      ["delivered", "it is here now", "Order 4471 is delivered.", "doručeno"],
      ["damaged", "broken, not OK", "The boxes are damaged.", "poškozený"]] },
    { type: "text", title: "Board 3 · Orders", html: BOARD3 },
    { type: "write", title: "Exercise 15 · Correct me", level: "Medium", instr: "Is it right? If not, correct it: \"No, it isn't. It's …\"", cz: "Je to správně? Když ne, oprav: \"No, it isn't. It's …\"",
      items: [
        { q: "Order 4471 is late.", a: ["No, it isn't. It's delivered."] },
        { q: "Order 4472 is from Zeta Cargo.", a: ["Yes, it is."] },
        { q: "Shipment 88 is ready.", a: ["No, it isn't. It's damaged."] },
        { q: "Pallet 12 is from Fastmove.", a: ["No, it isn't. It's from Northstar Freight."] },
        { q: "Order 4475 is late.", a: ["No, it isn't. It's ready."] }] },
    { type: "listen", title: "Exercise 16 · Three calls", tts: "voice-b27.mp3", instr: "You are the dispatcher. Listen to each call. Write the company and the number, then answer from Board 3.", cz: "Jsi dispečer. Poslouchej hovory. Napiš firmu a číslo a odpověz podle tabulky.",
      teacher: "In class you are the caller. Don't correct during the calls; write down 3 mistakes and fix them at the end. If it flops, he says \"Can you spell that, please?\" and you spell it again, slower.",
      text: "Call one. Hello. I'm from F, A, S, T, M, O, V, E. Is Order 4471 delivered? Call two. Hello. I'm from zed, E, T, A, C, A, R, G, O. Is Order 4472 on time? Call three. Hello. I'm from B, L, U, E, W, A, Y, T, R, A, N, S, P, O, R, T. Is Shipment 88 ready?" },
    { type: "write", title: "Exercise 16 · Message pad", level: "Medium", instr: "Company · number · your answer.", cz: "Firma · číslo · tvoje odpověď.",
      items: [
        { q: "Call 1", a: ["Fastmove · 4471 · Yes, it is."] },
        { q: "Call 2", a: ["Zeta Cargo · 4472 · No, it isn't. It's late."] },
        { q: "Call 3", a: ["Blueway Transport · 88 · No, it isn't. It's damaged."] }] },
    { type: "cards", title: "Exercise 17 · Now you call", instr: "Call your teacher. Use a card. Your teacher writes your company and reads it back.", cz: "Zavolej učiteli podle karty.",
      cards: [
        { label: "Card 1", front: "You are Lucie from Northstar Freight. Say: \"Hello. I'm Lucie from …\" and spell the company. Ask: \"Is Pallet 12 ready?\" Say: \"Thank you. Bye!\"", backLabel: "Teacher", back: "Writes NORTHSTAR FREIGHT, reads it back. Answer: Yes, it is." },
        { label: "Card 2", front: "You are Karel from Greenline Supply. Say: \"Hello. I'm Karel from …\" and spell the company. Ask: \"Is Order 4475 ready?\" Say: \"Thank you. Bye!\"", backLabel: "Teacher", back: "Writes GREENLINE SUPPLY, reads it back. Answer: Yes, it is." }] },
    { type: "discuss", title: "Exercise 18 · Spell your world", intro: "Spell your company name, your boss's surname and your work email to your teacher. Your teacher writes them and reads them back. Example: My company is Toyota: T-O-Y-O-T-A. My boss is Mr Král: K-R-A-L.",
      teacher: "Fluency, not accuracy. Correct only if the meaning breaks.", questions: [] }
  ]},
  { label: "Lesson 3 · Dispatch Week 1", blocks: [
    { type: "vocab", title: "3.1 The week board · New places, new people", instr: "Stress: CUS-toms · con-TAIN-er · de-LAYED.", cz: "Nová místa a lidé na tento týden.",
      rows: [
        ["port", "a place where ships come with containers", "Container 12 is at the port.", "přístav"],
        ["container", "a very big metal box for ships, trains and trucks", "The container is delayed.", "kontejner"],
        ["rail terminal", "a station for goods trains", "Train 2 is at the rail terminal.", "železniční terminál"],
        ["customs", "the office that checks things from other countries", "The pallets are at customs.", "celnice"],
        ["customs officer", "a person who works at customs", "Ms Black is a customs officer.", "celník"],
        ["forklift driver", "a person who drives a forklift", "Tomáš is the forklift driver.", "řidič vysokozdvižného vozíku"],
        ["gate", "the door for trucks into the factory", "Tomáš is at Gate 3.", "brána"],
        ["delayed", "late (a train, a ship, a container)", "Container 12 is delayed.", "zpožděný"],
        ["loaded", "the things are in it", "Train 2 is loaded.", "naložený"],
        ["in transit", "on the way, not here yet", "Truck 9 is in transit.", "na cestě"]] },
    { type: "text", title: "Week board · Week 1", instr: "Read the board with your teacher. Say the day and the time for each row: \"Monday, seven o'clock\", \"nine thirty\".", cz: "Přečti tabulku. U každého řádku řekni den a čas.", html: WEEK },
    { type: "write", title: "3.2 Questions · Exercise 19 · Short answers", level: "Easy", instr: "Answer with a short answer. After No, add the true sentence. Example: Is Truck 4 on time? → Yes, it is.", cz: "Odpověz krátce. Po No přidej pravdivou větu.",
      items: [
        { q: "Is Container 12 at the warehouse?", a: ["No, it isn't. It's at the port."] },
        { q: "Is Train 2 loaded?", a: ["Yes, it is."] },
        { q: "Are Pallets 5 and 6 ready?", a: ["No, they aren't."] },
        { q: "Is Truck 9 at the port?", a: ["No, it isn't. It's on the road."] },
        { q: "Is Tomáš at Gate 3 on Friday?", a: ["Yes, he is."] },
        { q: "Is Ms Black on time?", a: ["No, she isn't. She's late."] },
        { q: "Is Container 12 delayed?", a: ["Yes, it is."] },
        { q: "Are Tomáš and Ms Black at customs?", a: ["No, they aren't. Tomáš is at Gate 3. Ms Black is at customs."] }] },
    { type: "write", title: "Exercise 20 · Long answers", level: "Medium", instr: "Find the row, then answer in a full sentence. Days: on Monday. Times: at 9:30. Example: Where is Truck 4 on Monday? → It's at the warehouse.", cz: "Dny s on (on Monday), čas s at (at 9:30).",
      teacher: "Accept the short answer first (At the port.), then ask: \"Full sentence?\" Then: What day is your busy day at work? What time are you at work on Monday?",
      items: [
        { q: "Where is Container 12?", a: ["It's at the port."] },
        { q: "What day is Train 2 at the rail terminal?", a: ["It's at the rail terminal on Tuesday."] },
        { q: "What time is Truck 4 at the warehouse?", a: ["It's at the warehouse at 7:00."] },
        { q: "Where are Pallets 5 and 6?", a: ["They're at customs."] },
        { q: "Who is at Gate 3 on Friday?", a: ["Tomáš, the forklift driver, is at Gate 3."] },
        { q: "What is the status of Truck 9?", a: ["It's in transit."] }] },
    { type: "write", title: "3.3 Find the mistake · Exercise 21 · Facts", level: "Medium", instr: "Right or wrong? If it's wrong, write the true sentence. If it's right, write \"right\". Two are right.", cz: "Porovnej s tabulkou. Dvě věty jsou správně.",
      items: [
        { q: "Truck 4 is late.", a: ["It isn't late. It's on time."] },
        { q: "Container 12 is at the port.", a: ["right"] },
        { q: "Train 2 is at the warehouse.", a: ["It isn't at the warehouse. It's at the rail terminal."] },
        { q: "Pallets 5 and 6 are at customs.", a: ["right"] },
        { q: "Tomáš is at Gate 3 on Monday.", a: ["He isn't at Gate 3 on Monday. He's at Gate 3 on Friday."] },
        { q: "Ms Black is a forklift driver.", a: ["She isn't a forklift driver. She's a customs officer."] }] },
    { type: "write", title: "Exercise 22 · Grammar", level: "Hard", instr: "Right or wrong? If it's wrong, write the correct sentence. If it's right, write \"right\". Three are right.", cz: "Najdi chyby v gramatice. Tři věty jsou správně. Jedna věc, nebo víc věcí?",
      items: [
        { q: "Truck 4 are at the warehouse.", a: ["Truck 4 is at the warehouse."] },
        { q: "Container 12 is delayed.", a: ["right"] },
        { q: "Pallets 5 and 6 is at customs.", a: ["Pallets 5 and 6 are at customs."] },
        { q: "Is Train 2 loaded? — Yes, it's.", a: ["Yes, it is."] },
        { q: "Tomáš is at Gate 3.", a: ["right"] },
        { q: "Ms Black not is on time.", a: ["Ms Black isn't on time."] },
        { q: "Truck 9 in transit.", a: ["Truck 9 is in transit."] },
        { q: "Are Pallets 5 and 6 ready? — No, they aren't.", a: ["right"] }] },
    { type: "grammar", title: "3.4 The call · Solutions",
      html: tbl(["", "", ""], [["Please use Gate … .", "Please wait for it / him / her.", "Please send it / them back."], ["Where is it?", "Is it ready?", "Thank you. Goodbye."]]) },
    { type: "listen", title: "Exercise 23 · We have a problem", tts: "voice-b38.mp3", instr: "The warehouse calls you three times. Listen. Write the problem, the solution and who you call.", cz: "Volá sklad. Napiš problém, řešení a komu zavoláš.",
      teacher: "In class you are the warehouse, and you play the person he calls too. Call 2: he asks \"Where is it?\" — \"It's near Hradec. It's here at 15:00.\" Don't correct during the calls; 3 mistakes at the end.",
      text: "Call one. Hello, this is the warehouse. We have a problem. Gate 3 is closed today. Truck 4 is at Gate 3. Call two. Truck 9 is late. It's on the road. It's near Hradec. It's here at 15:00. Call three. We have the wrong pallets. Pallets 7 and 8 are here. Pallets 5 and 6 are at customs." },
    { type: "write", title: "Exercise 23 · My notes", level: "Hard", instr: "Problem · solution · I call.", cz: "Problém · řešení · komu volám.",
      items: [
        { q: "Call 1", a: ["Gate 3 is closed. Please use Gate 4. (Call: the driver of Truck 4.)"] },
        { q: "Call 2", a: ["Truck 9 is late. Please wait for it. (Call: Tomáš.)"] },
        { q: "Call 3", a: ["The pallets are wrong. Please send them back. (Call: Ms Black at customs.)"] }] },
    { type: "discuss", title: "Payoff · Your real week", intro: "Tell your teacher about your work week. Start with: \"On Monday I'm at … . On Tuesday we're … .\" Example: On Monday I'm in the office at 7:00. On Tuesday we're at the warehouse.", questions: [] },
    { type: "write", title: "Take-home · I, you, he, she, it, we, they", level: "Medium", instr: "Write a sentence about people at your work for each word. Write the full sentence and the short sentence. Example: he · Petr is the manager. → He's the manager.", cz: "Napiš větu o lidech v práci pro každé zájmeno: plnou a krátkou.",
      items: [
        { q: "I", a: ["I am the dispatcher. → I'm the dispatcher."] },
        { q: "you", a: ["You are my teacher. → You're my teacher."] },
        { q: "she", a: ["Jana is in the office. → She's in the office."] },
        { q: "it", a: ["The warehouse is big. → It's big."] },
        { q: "we", a: ["We are a small team. → We're a small team."] },
        { q: "they", a: ["The drivers are late. → They're late."] }] }
  ]}
  ]
};
})();
