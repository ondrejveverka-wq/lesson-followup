/* Dispatch Desk · Volume 4 · Solve it by phone (A1, English for logistics). Content from Ondřej's Volume 4 content file. Same design as Volume 1. */
window.LESSONS = window.LESSONS || {};
(function () {
  function tbl(head, rows) {
    return "<table><thead><tr>" + head.map(function (h) { return "<th>" + h + "</th>"; }).join("") + "</tr></thead><tbody>" +
      rows.map(function (r) { return "<tr>" + r.map(function (c) { return "<td>" + c + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table>";
  }
  function W(t, lv, ins, cz, items, teacher) {
    var b = { type: "write", title: t, level: lv, instr: ins, cz: cz, items: items.map(function (x) { return { q: x[0], a: [].concat(x[1]) }; }) };
    if (teacher) b.teacher = teacher; return b;
  }
  function C(t, lv, ins, cz, items, teacher) {
    var b = { type: "choose", title: t, level: lv, instr: ins, cz: cz, items: items.map(function (x) { return { q: x[0], o: x[1], a: x[2] }; }) };
    if (teacher) b.teacher = teacher; return b;
  }
  function V(t, ins, cz, rows, teacher) { var b = { type: "vocab", title: t, instr: ins, cz: cz, rows: rows }; if (teacher) b.teacher = teacher; return b; }
  function M(t, ins, cz, pairs) {
    var cs = pairs.map(function (p) { return p[1]; });
    var order = []; for (var i = 1; i < cs.length; i += 2) order.push(i); for (var j = cs.length - 1 - (cs.length % 2 ? 0 : 1) ; j >= 0; j -= 2) order.push(j);
    return { type: "match", title: t, level: "Easy", instr: ins, cz: cz, options: order.map(function (i) { return cs[i]; }),
      items: pairs.map(function (p, i) { return { q: p[0], a: order.indexOf(i) }; }) };
  }

  function EMAIL(subj, body) { return { subj: subj, html: "<div class=\"ex\"><p><b>Subject: " + subj + "</b></p><p>Hi,</p>" + body.map(function (p) { return "<p>" + p + "</p>"; }).join("") + "<p>Mrs Králová</p></div>" }; }
  var E1 = EMAIL("Brake parts truck", ["The truck with the brake parts is late. It normally arrives at 8:00. Now it is 8:30 and the truck isn't here. The production line needs the parts. It stops at 12:00 without them. Our trucks usually use Gate 1, but today Gate 1 is closed.", "Please call Jan at Euro Trans. Then write me the plan."]);
  var E2 = EMAIL("Wrong parts", ["Order 4410 is here today, but the boxes have tyres. We need brake parts. The production line starts at 7:00 tomorrow and it needs the brake parts.", "Please call Anna at the Parts Centre. Then write me the plan."]);
  var E3 = EMAIL("Marek is ill", ["Marek is ill today. He doesn't drive. Truck 7 needs a driver for the delivery to Kolín. Mr Novák, the customer, needs the parts today. He closes his warehouse at 15:00.", "Please call Eva at Euro Trans. Then write me the plan."]);
  var WEEK = tbl(["Day", "Time", "Shipment (what's inside)", "Comes from", "Arrives at", "Status"], [["Monday", "8:00", "Container 21 (engines)", "Hamburg port", "Gate 1", "in transit"], ["Tuesday", "10:30", "Truck 14 (seats)", "Brno", "Gate 4", "delayed"], ["Wednesday", "6:00", "Train 5 (new cars)", "Kolín", "the rail terminal", "on time"], ["Thursday", "13:00", "Pallets 30–35 (glass)", "Poland", "Gate 3", "damaged"], ["Friday", "9:00", "Truck 16 (tyres)", "Germany", "Gate 1", "cancelled"]]);
  function ROLE(n, who, e, t1, t2, tchr, qs, plan) {
    return [
      { type: "text", title: n + " · Read the email", instr: "Read the email. What don't you know?", html: e.html, teacher: tchr },
      W("Before the call", "Medium", "What don't you know? Write two questions for the call.", "Co z e-mailu nevíš? Napiš dvě otázky.", (function () { var f = []; (function fl(a) { [].concat(a).forEach(function (x) { if (Array.isArray(x)) fl(x); else f.push(x); }); })(qs); return [["Question 1", f], ["Question 2", f]]; })()),
      { type: "text", title: n + " · The call", instr: "Call " + who + ". Ask your two questions. Write the answers. Then write the plan below.", cz: "Zavolej. Zeptej se. Piš si odpovědi.", teacher: t1, html: t2 },
      W(n + " · The plan", "Hard", plan[0], plan[1], plan[2])
    ];
  }

window.LESSONS["dispatch-desk-4"] = {
  title: "Solve it by phone",
  sub: "Dispatch Desk · Volume 4 · read the email, call, write the plan",
  level: "A1",
  topic: "English for logistics · question words · phone calls · reading and writing",
  minutes: "2 × 60",
  summary: "Read a short problem email from Mrs Králová, call a supplier to get the two missing facts (What time…? Which…? Who…?), and write a three-sentence plan. Lesson 2 is Dispatch Week 4.",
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

  { label: "Lesson 1 · Solve it by phone", blocks: [
    { type: "discuss", title: "1.1 Warm-up · Back to the team", intro: "Answer with a short answer. After No, say the true sentence.", teacher: "Retrieval of Volume 3.", questions: ["Does Petra drive trucks?", "Does Jan load trucks?", "Is Mrs Králová a driver?", "Does the service open at 7:00?", "Do you answer the phone at work?", "Does your boss work on Saturday?"] },
    V("1.2 Words and phone phrases", "Read the words with your teacher. Gestures: bring (carry to yourself), stop (hand up), closed (hands together). Stress: pro-DUC-tion line.", "Slova z e-mailů a tři telefonní věty.", [
      ["gate", "the door for trucks into the factory", "Our trucks use Gate 1.", "brána"], ["production line", "the place where workers build the cars", "The production line needs the parts.", "výrobní linka"], ["brake parts", "parts that stop the car", "The truck has the brake parts.", "brzdové díly"],
      ["stop", "not move or work any more", "The line stops at 12:00.", "zastavit (se)"], ["closed", "not open", "Gate 1 is closed today.", "zavřený"], ["bring", "carry something to a place", "The truck brings the parts.", "přivézt, přinést"], ["plan", "what we do and when", "Write me the plan.", "plán"]],
      "If it flops, draw a gate and a line of cars. Ask: \"What happens with no brake parts?\" (The line stops.)"),
    { type: "text", title: "Three phone phrases", instr: "Say them twice. Then answer your teacher's call: \"Hello, Euro Trans, Jan speaking.\"", teacher: "Model answer: Hello, this is Pavel from Toyota. … Sorry, can you repeat, please? … Thank you. Goodbye.",
      html: tbl(["Say"], [["Hello, this is … from Toyota."], ["Sorry, can you repeat, please?"], ["Thank you. Goodbye."]]) },
    C("1.3 Question words · Exercise 1 · What time, Which or Who?", "Easy", "Look at the answer in brackets. Choose the question word. A time → What time. One of many (gate, day, driver) → Which. A person → Who.", "Odpověď ti řekne tázací slovo.", [
      ["____ answers the phone at Euro Trans? (Jan.)", ["What time", "Which", "Who"], 2], ["____ driver is ill today? (Marek.)", ["Who", "Which", "What time"], 1], ["____ does the showroom close on Saturday? (At 12:00.)", ["What time", "Which", "Who"], 0],
      ["____ writes emails at Toyota? (Mrs Králová.)", ["Which", "What time", "Who"], 2], ["____ day is the showroom closed? (Sunday.)", ["What time", "Who", "Which"], 2], ["____ does the NonStop help start? (At 18:00.)", ["Who", "What time", "Which"], 1]],
      "If it flops, cover the question and ask: \"At 7:00 — is it a time, a thing or a person?\""),
    { type: "grammar", title: "The rule · Question words · Tázací slova", teacher: "Question word + does / do + subject + verb. One exception: Who + verb-s, no does. \"Who answers the phone?\" asks about the person who does it (the subject), so it needs no does.",
      html: tbl(["Question word", "+ do / does", "+ subject + verb", "Answer"], [["What time · V kolik", "does", "the showroom open?", "At 8:00."], ["Which truck · Který kamion", "does", "Petra drive?", "Truck 5."], ["What time · V kolik", "do", "you start work?", "At 7:00."], ["Who · Kdo", "—", "answers the phone?", "Jan."]]) +
        "<p class=\"ex\">✗ <s>Who does answer the phone?</s> ✓ <b>Who answers the phone?</b> <i>Když se ptáme KDO to dělá, does nepoužíváme.</i></p>" +
        "<p class=\"ex\">✗ <s>What time the showroom opens?</s> ✓ <b>What time does the showroom open?</b> <i>Česky stačí „V kolik otvírá autosalon?“. Anglicky za tázací slovo patří does / do.</i></p>" },
    W("Exercise 2 · Make the question", "Medium", "Make the question from the key words. Say it, then write it. Example: what time / the service / open on Monday → What time does the service open on Monday?", "-s je už na does, sloveso zůstává bez -s. Číslo 3 je Who otázka: bez does.", [
      ["what time / the showroom / finish on Friday", "What time does the showroom finish on Friday?"], ["which truck / Petra / drive", "Which truck does Petra drive?"], ["who / answer the phone / at Toyota", "Who answers the phone at Toyota?"],
      ["what time / the NonStop help / finish", "What time does the NonStop help finish?"], ["what time / you / start work", "What time do you start work?"], ["where / Truck 9 / come from", "Where does Truck 9 come from?"], ["who / drive / Truck 3", "Who drives Truck 3?"], ["what time / the warehouse / open on Saturday", "What time does the warehouse open on Saturday?"]],
      "After item 5 he asks you his question; you answer, then ask him back."),
  ]}
  ,
  { label: "Role play 1 · The late truck", blocks: ROLE("Role play 1", "Jan at Euro Trans", E1,
    "Your card · You are Jan at Euro Trans. The time: \"It arrives at 11:00. Eleven o'clock.\" The gate: \"Gate 2. Gate 1 is closed today.\" Why it is late (bonus): \"There is a lot of traffic.\" Don't give the facts for free. If he is silent say \"Hmm?\" and point to the email. Don't correct during the call: write down his 3 biggest mistakes.",
    tbl(["Who", "Says"], [["Jan", "Hello, Euro Trans, Jan speaking."], ["You", "Hello, this is … from Toyota. The brake parts truck is late."], ["Jan", "Yes, I know. I'm sorry."], ["You", "What time does the truck arrive?"], ["Jan", "It arrives at 11:00."], ["You", "Sorry, can you repeat, please?"], ["Jan", "11:00. Eleven o'clock."], ["You", "OK, thank you. Which gate does the driver use?"], ["Jan", "Gate 2. Gate 1 is closed today."], ["You", "Gate 2. OK. The truck arrives at 11:00 at Gate 2. The line doesn't stop. Thank you. Goodbye."]]) +
      "<p><i>Model call. In class, your teacher plays Jan.</i></p>",
    "Check he understands the email first: Is the truck here? What does the line need? When does the line stop? Is Gate 1 open? (No · the parts · at 12:00 · No.) If his plan only repeats the facts ask: \"Does the line stop?\" (No. 11:00 is before 12:00.) Watch out: he hears eleven as seven.",
    [[["What time does the truck arrive?", "When does the truck arrive?"], ["Which gate does the driver use?", ["Which gate does the truck use?", "Where does the driver go?"]]]],
    ["Complete the plan: The truck arrives at ___. The driver uses Gate ___. The line ___ stop. Model: The truck arrives at 11:00. The driver uses Gate 2. The line doesn't stop.", "Plán: kdy kamion přijede, která brána, zastaví se linka?", [["The truck arrives at ___.", "11:00"], ["The driver uses Gate ___.", "2"], ["The line ___ stop.", "doesn't"]]]) },
  { label: "Role play 2 · The wrong parts", blocks: ROLE("Role play 2", "Anna at the Parts Centre", E2,
    "Your card · You are Anna at the Parts Centre. Brake parts in stock: \"Yes, we do. We have 50.\" The truck: \"It arrives at 6:30 tomorrow. Six thirty.\" The tyres (bonus): \"The driver takes the tyres back.\" He needs a Do question and a What time question. Watch out: \"Have you brake parts?\" → Do you have brake parts? 6:30 = six thirty.",
    tbl(["Who", "Says"], [["Anna", "Hello, Parts Centre, Anna speaking."], ["You", "Hello, this is … from Toyota. Order 4410 is wrong. The boxes have tyres."], ["Anna", "Oh, I'm sorry. Tyres? Hmm."], ["You", "Do you have brake parts in stock?"], ["Anna", "Yes, we do. We have 50."], ["You", "Great. What time does the truck arrive tomorrow?"], ["Anna", "It arrives at 6:30."], ["You", "6:30. OK. The truck brings the brake parts at 6:30. The line starts at 7:00. Thank you. Goodbye."]]) + "<p><i>Model call. In class, your teacher plays Anna.</i></p>",
    "Check he understands: What is in the boxes? What does the line need? When does the line start? (tyres · brake parts · at 7:00 tomorrow.) If he asks only \"What time…?\" first, answer \"Which truck? Do you know we have the parts?\" Then he needs the yes / no question too.",
    [[["Do you have brake parts in stock?", "What time does the truck arrive tomorrow?"], ["What time does the truck arrive tomorrow?", "Do you have brake parts in stock?"]]],
    ["Complete the plan: The Parts Centre ___ brake parts in stock. The truck ___ at ___ tomorrow. The line ___ stop. Model: The Parts Centre has brake parts in stock. The truck arrives at 6:30 tomorrow. The line doesn't stop.", "Plán s -s u he / she / it.", [["The Parts Centre ___ brake parts in stock.", "has"], ["The truck ___ at ___ tomorrow.", ["arrives at 6:30", "brings the parts at 6:30"]], ["The line ___ stop.", "doesn't"]]]) },
  { label: "Role play 3 · Marek is ill", blocks: ROLE("Role play 3", "Eva at Euro Trans", E3,
    "Your card · You are Eva at Euro Trans. The driver: \"Hana drives it. She's a new driver.\" The time: \"She arrives at Mr Novák's warehouse at 14:30. Two thirty.\" Hana's start (bonus): \"She loads the truck at 12:00.\" He / she is the point here: Hana → she, Mr Novák → he. Don't help. If his plan only repeats the facts ask: \"Is the warehouse open at 14:30?\" (Yes, it is. 14:30 is before 15:00.)",
    tbl(["Who", "Says"], [["Eva", "Hello, Euro Trans, Eva speaking."], ["You", "Hello, this is … from Toyota. Marek is ill today."], ["Eva", "Oh, I'm sorry."], ["You", "Who drives Truck 7?"], ["Eva", "Hana drives it. She's a new driver."], ["You", "Thank you. What time does she arrive at Mr Novák's warehouse?"], ["Eva", "She arrives at 14:30."], ["You", "14:30. OK. Hana drives Truck 7. She arrives at 14:30. The warehouse closes at 15:00. Thank you. Goodbye."]]) + "<p><i>Model call. In class, your teacher plays Eva.</i></p>",
    "Check he understands: Is Marek ill? Does Marek drive today? Does Mr Novák need the parts? When does he close the warehouse? (Yes · No, he doesn't · Yes, he does · at 15:00.) Watch out: \"She arrive\" · \"drive\" instead of \"drives\" · \"he\" for Hana.",
    [[["Who drives Truck 7?", "What time does she arrive at Mr Novák's warehouse?"], ["What time does she arrive at Mr Novák's warehouse?", ["What time does Hana arrive?", "What time does the truck arrive?"]]]],
    ["Complete the plan: ___ drives Truck 7. She ___ at ___. Mr Novák's warehouse is ___. Model: Hana drives Truck 7. She arrives at 14:30. Mr Novák's warehouse is open.", "Hana = she.", [["___ drives Truck 7.", "Hana"], ["She ___ at ___.", ["arrives at 14:30"]], ["Mr Novák's warehouse is ___.", "open"]]]) },
  { label: "1.7 Fix it", blocks: [
    W("Exercise · Typical mistakes in these calls", "Hard", "Correct the sentence. Say it, then write it.", "Typické chyby z hovorů.", [
      ["The truck arrive at 11.", "The truck arrives at 11."], ["Have you brake parts?", "Do you have brake parts?"], ["She not arrive.", "She doesn't arrive."], ["Who does drive Truck 7?", "Who drives Truck 7?"], ["Where Truck 5 comes from?", "Where does Truck 5 come from?"], ["Does the driver speaks English?", "Does the driver speak English?"], ["The trucks doesn't stop here.", ["The trucks don't stop here.", "The trucks do not stop here."]], ["What time start the meeting?", "What time does the meeting start?"]],
      "Fix the 3 mistakes you wrote down during the calls: write his 3 sentences on paper; he corrects them out loud first, then writes the right version. Underline the wrong word if it flops. If there is time, switch roles: he is Jan, Anna or Eva and you call him with the same problem."),
    { type: "discuss", title: "Exercise · Your real problem", intro: "Tell your teacher about one real problem at your work and how you solve it. Start with: \"Sometimes … . I call … . I ask: … ?\" Example: Sometimes a truck is late. I call the driver. I ask: \"What time do you arrive?\" Then I write an email to my boss.",
      teacher: "Fluency, not accuracy. Ask \"Tell me more.\"", questions: ["Do you call people at work?", "What do you ask?"] }
  ]},
  { label: "Lesson 2 · Dispatch Week 4", blocks: [
    V("2.1 The week board · New words", "Read the words first, with gestures: engine (make a motor noise), seat (sit), glass (knock on a window). Then read the week board.", "Přečti slova a pak tabulku týdne.", [
      ["engine", "the part that makes a car go", "Container 21 has engines.", "motor"], ["seat", "the part of a car you sit on", "Truck 14 brings seats.", "sedadlo"], ["glass", "you see through it, like a window", "The glass on Pallet 32 is damaged.", "sklo"],
      ["come from", "start in a place", "Truck 14 comes from Brno.", "jet odkud, pocházet z"], ["crane", "a very tall machine that lifts containers", "The crane lifts the container.", "jeřáb"], ["crane driver", "a person who drives a crane", "The crane driver is ill today.", "jeřábník"]]),
    { type: "text", title: "Week board · Week 4", instr: "Read the board with your teacher. Say the day, the time and what's inside each shipment. Example: \"Monday, eight o'clock, Container 21, from Hamburg port, Gate 1, in transit.\"", html: WEEK },
    W("2.2 Questions · Exercise · Short answers", "Medium", "Look at the week board. Answer with a short answer. After No, say the true sentence. Example: Is Container 21 in transit? → Yes, it is.", "První slovo se vrací.", [
      ["Does Truck 14 come from Prague?", "No, it doesn't. It comes from Brno."], ["Is Train 5 on time?", "Yes, it is."], ["Does Truck 14 arrive at Gate 1?", "No, it doesn't. It arrives at Gate 4."], ["Are Pallets 30–35 OK?", "No, they aren't. They're damaged."],
      ["Does Truck 16 arrive on Friday?", "No, it doesn't. It's cancelled."], ["Does Train 5 bring new cars?", "Yes, it does."], ["Do Pallets 30–35 come from Poland?", "Yes, they do."]]),
    W("Exercise · Long answers", "Medium", "Look at the week board. Answer in a full sentence. Example: What time does Container 21 arrive? → It arrives at 8:00.", "Celá věta s -s.", [
      ["Where does Truck 14 come from?", "It comes from Brno."], ["Which gate does Truck 14 use?", "It uses Gate 4."], ["What day does Train 5 arrive?", "It arrives on Wednesday."], ["What's inside Pallets 30–35?", ["Glass.", "There is glass in them."]],
      ["Which shipment is cancelled?", "Truck 16 is cancelled."], ["Where does Container 21 come from?", "It comes from Hamburg port."]], "Accept the short answer first, then ask \"Full sentence?\""),
    W("Exercise · Your questions", "Hard", "Read the answer. Make the question. Then ask your teacher. Example: Truck 14 arrives at 10:30. → What time does Truck 14 arrive?", "Tázací slovo + does + podmět + sloveso (bez -s).", [
      ["Train 5 comes from Kolín.", "Where does Train 5 come from?"], ["Pallets 30–35 arrive on Thursday.", ["What day do Pallets 30–35 arrive?", "When do Pallets 30–35 arrive?"]], ["Container 21 uses Gate 1.", "Which gate does Container 21 use?"], ["Truck 16 comes from Germany.", "Where does Truck 16 come from?"], ["Truck 9 arrives at 14:15.", ["What time does Truck 9 arrive?", "When does Truck 9 arrive?"]], ["Petra drives Truck 2.", ["Who drives Truck 2?", "Which truck does Petra drive?"]], ["The parts come from Poland.", "Where do the parts come from?"], ["The office closes at 17:00.", ["What time does the office close?", "When does the office close?"]]],
      "Ask: \"Is the answer a time, a place or a thing?\" Watch out: \"What time Truck 16 arrives?\""),
    W("2.3 Find the mistake · Exercise · Facts", "Hard", "Look at the week board. Right or wrong? If it's wrong, write the true sentence. If it's right, write \"right\". Two are right.", "Dvě věty jsou správně.", [
      ["Container 21 comes from Poland.", "It doesn't come from Poland. It comes from Hamburg port."], ["Truck 14 is delayed.", "right"], ["Train 5 arrives at 13:00.", "It doesn't arrive at 13:00. It arrives at 6:00."], ["Truck 16 brings tyres.", "right"],
      ["Pallets 30–35 arrive at Gate 1.", "They don't arrive at Gate 1. They arrive at Gate 3."], ["Truck 14 brings engines.", "It doesn't bring engines. It brings seats."]]),
    W("Exercise · Grammar", "Hard", "Right or wrong? If it's wrong, write the correct sentence. If it's right, write \"right\". Three are right.", "does na správném místě, po does bez -s, Who + sloveso-s.", [
      ["What time Truck 14 arrives?", "What time does Truck 14 arrive?"], ["Where does Container 21 come from?", "right"], ["Which gate does Truck 16 uses?", "Which gate does Truck 16 use?"], ["Who does drive the crane?", "Who drives the crane?"],
      ["What day does Train 5 arrive?", "right"], ["Where Pallets 30–35 come from?", "Where do Pallets 30–35 come from?"], ["Truck 16 doesn't come on Friday.", "right"], ["What time does the train arrives?", "What time does the train arrive?"]],
      "If it flops ask: \"Where is does? Where is the -s?\""),
    { type: "text", title: "2.4 The call · We have a problem", instr: "Your teacher calls you with a problem and keeps one fact back. Ask one question (What time…? / Which…? / Who…?). Then say the solution and call the right person.", cz: "Učitel volá s problémem a jednu informaci si nechá. Zeptej se, pak řekni řešení.",
      teacher: "Don't give the fact until he asks. If he is silent: \"Hmm? What don't you know?\" 1. Brno supplier: \"Hello, this is Brno. Truck 14 with the seats is delayed. Gate 4 closes at 14:00.\" He asks What time does it arrive? → \"At 15:00. Three o'clock.\" → \"OK. Please use Gate 1.\" Call: warehouse. 2. The warehouse: \"Some glass on Pallets 30–35 is damaged.\" Which pallets? → \"Pallets 31 and 32.\" → \"Please send Pallets 31 and 32 back.\" Call: the supplier in Poland. 3. Hamburg port: \"Container 21 is on hold. The crane driver is ill.\" Who drives the crane today? → \"Nobody. Tomorrow Mr Weber drives it.\" → \"Container 21 arrives on Tuesday.\" Call: Mrs Králová.",
      html: "<h4>Questions and solutions</h4>" + tbl(["", "", ""], [["What time does it arrive?", "Which … ?", "Who … ?"], ["Please use Gate … .", "Please send … back.", "It arrives on … ."]]) },
    W("Exercise · My notes", "Hard", "Problem · my question · answer · solution · I call. (Model answers. Any solution that works with the facts is fine.)", "Problém · otázka · odpověď · řešení.", [
      ["Call 1", "Truck 14 is delayed. What time does it arrive? At 15:00. Please use Gate 1. (Call: warehouse.)"], ["Call 2", "The glass is damaged. Which pallets are damaged? 31 and 32. Please send them back. (Call: supplier.)"], ["Call 3", "Container 21 is on hold. Who drives the crane today? Nobody. It arrives on Tuesday. (Call: Mrs Králová.)"]]),
    { type: "discuss", title: "Payoff · Your real week", intro: "Ask your teacher three questions about his or her week (What time…? / What day…? / Who…?). Then answer the same questions about your week. Example: What time do you start work on Monday? — I start at 7:00.", questions: ["What time do you start work on Monday?", "What day do you work at home?", "Who answers the phone in your office?"] },
    W("Take-home · A short email", "Medium", "Write a short email like Mrs Králová's about a real problem at your work: the problem in three sentences, then \"Please call … . Then write me the plan.\" Model answer below.", "Napiš krátký e-mail o skutečném problému.", [
      ["Your email", "Subject: Late pallets. Hi, The pallets from Fastmove are late. They normally arrive at 9:00. The warehouse closes at 16:00. Please call Fastmove. Then write me the plan. Pavel"]])
  ]}
  ]
};
})();
