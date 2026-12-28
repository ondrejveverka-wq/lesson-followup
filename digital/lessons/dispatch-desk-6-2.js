/* Dispatch Desk · Volume 6.2 · Can you send it today? (A1, English for logistics). Content from Ondřej's Volume 6.2 content file. Same design as Volume 1. */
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
  function S(t, lv, ins, cz, box, lines, answers, teacher) {
    var a = {}; answers.forEach(function (x, i) { a[i + 1] = [].concat(x); });
    var b = { type: "story", lines: true, title: t, level: lv, instr: ins, cz: cz, box: box, text: lines.join("\n"), answers: a };
    if (teacher) b.teacher = teacher; return b;
  }
  function D(t, intro, qs, teacher) { var b = { type: "discuss", title: t, intro: intro, questions: qs }; if (teacher) b.teacher = teacher; return b; }
  function T(t, instr, html, teacher, cz) { var b = { type: "text", title: t, instr: instr, html: html }; if (teacher) b.teacher = teacher; if (cz) b.cz = cz; return b; }

  var BA = tbl(["", "drive a truck", "drive a forklift", "fix a truck", "speak German", "work on Saturday"], [["Petra", "Yes", "No", "No", "Yes", "No"], ["Marek", "Yes", "Yes", "No", "No", "Yes"], ["Tomáš", "No", "Yes", "No", "No", "Yes"], ["Radek", "Yes", "Yes", "Yes", "No", "No"], ["Anna", "No", "No", "No", "Yes", "Yes"]]);
  var BBd = tbl(["Who / what", "Right now"], [["Petra", "is driving to Brno"], ["Marek", "is sleeping"], ["Tomáš", "is loading Truck 18 at Gate 3"], ["Radek", "is fixing Truck 5"], ["Anna", "is free"], ["Truck 9", "is free, in the yard"], ["Forklift 2", "is broken"]]);
  var WEEK = tbl(["Day", "Time", "Who / what", "Where", "Can", "Can't"], [["Monday", "8:00", "Piotr (new driver, Truck 21)", "Gate 1", "speak Polish and German", "speak Czech"], ["Tuesday", "9:30", "Forklift 3", "the warehouse", "lift two pallets", "lift three pallets"], ["Wednesday", "7:00", "Hana (driver, Truck 7)", "the fuel station", "drive at night", "work on Sunday"], ["Wednesday", "14:00", "the car wash", "the yard", "wash six trucks a day", "wash trucks at night"], ["Thursday", "11:00", "Klára (Parts Centre)", "the warehouse", "send parts today", "send parts on Saturday"], ["Friday", "15:00", "Mr Horák (painter)", "the paint shop", "paint two cars a day", "paint trucks on Friday"]]);

window.LESSONS["dispatch-desk-6-2"] = {
  title: "Can you send it today?",
  sub: "Dispatch Desk · Volume 6.2 · can / can't · Can you…, please? · Sorry, I can't. I'm driving.",
  level: "A1",
  topic: "English for logistics · can / can't · asking for help",
  minutes: "2 × 60",
  summary: "Say what people can and can't do at work (Radek can fix trucks. Petra can't drive a forklift.), ask Can he…?, ask for help politely, say no with a reason, and call Euro Trans and a driver to get an order to a customer on time. Lesson 2 is Dispatch Week 6.2.",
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

  { label: "Lesson 1 · Can you send it today?", blocks: [
    D("1.1 Warm-up · Back to right now", "Answer in a full sentence with the right tense. If you are stuck: every day or right now?", ["What are you doing right now?", "What do you do every morning?", "What does Radek do every day?", "Is Marek driving at 10:00?", "What does Marek do at night?", "What is your boss doing right now? Guess."], "Retrieval of Volume 6. Facts: Radek checks the trucks every day · Marek isn't driving at 10:00, he's sleeping · Marek drives at night. Questions 1, 2 and 6 are about him."),
    V("1.2 Words · can, can't and help", "can = thumbs up, can't = shake your head. Say can't with a long a (British: /kɑːnt/). Sure = a happy yes. Sorry = a polite no. earlier / later: move your hand on a clock.", "V can't je dlouhé „á“ (kánt), v can krátké „e“ (ken). Ve větě je can slabé, can't silné.", [
      ["can", "it is possible for you, you know how", "Radek can fix a truck.", "umět, moct"], ["can't", "it isn't possible for you", "Petra can't drive a forklift.", "neumět, nemoct"], ["help", "do something for another person", "Can you help me, please?", "pomoct"], ["speak", "talk in a language", "Anna can speak German.", "mluvit (jazykem)"],
      ["German", "the language of Germany", "Petra can speak German.", "němčina, německy"], ["Polish", "the language of Poland", "Piotr speaks Polish.", "polština, polsky"], ["sure", "yes, no problem", "Can you help me? — Sure.", "jasně"], ["sorry", "a polite word when you say no", "Sorry, I can't.", "promiň, bohužel"],
      ["earlier", "before the planned time", "Can it come earlier?", "dříve"], ["later", "after the planned time", "Can it come later?", "později"]],
      "If it flops ask about him: \"Can you drive a truck? Can you speak German? Can you work on Saturday?\""),
    M("Exercise 1 · Match", "Cover the words box. Match English and Czech.", "Zakryj slovníček. Přiřaď anglická a česká slova.", [["can", "umět, moct"], ["can't", "neumět, nemoct"], ["help", "pomoct"], ["speak", "mluvit (jazykem)"], ["German", "němčina"], ["Polish", "polština"], ["sure", "jasně"], ["sorry", "promiň, bohužel"], ["earlier", "dříve"], ["later", "později"]]),
    T("1.3 The boards · Team card and today", "This is your team card. And this is today, ten o'clock. Board A: say Yes or No for every person (\"Petra: drive a truck, yes. Forklift, no.\"). Board B: say what every person is doing right now.", "<h4>Board A · The team card · Who can do it?</h4>" + BA + "<h4>Board B · Today · Thursday, 10:00</h4>" + BBd, "Don't use can yet: he only reads. If it flops read one row of Board A together, then he reads the next alone. Afterwards: \"And you? Drive a truck? Speak German? Work on Saturday?\" (yes / no; can comes next)."),
    C("Exercise 2 · Can or can't?", "Easy", "Look at Board A. (Yes) → can, (No) → can't. After can there is no -s and no to.", "Can je pro všechny stejné: I can, he can, they can. Bez -s.", [
      ["Petra ____ drive a forklift.", ["can", "can't"], 1], ["Petra ____ speak German.", ["can", "can't"], 0], ["Tomáš ____ drive a truck.", ["can", "can't"], 1], ["Marek ____ work on Saturday.", ["can", "can't"], 0],
      ["Anna ____ fix a truck.", ["can", "can't"], 1], ["Radek ____ drive a forklift.", ["can", "can't"], 0], ["Marek ____ speak German.", ["can", "can't"], 1], ["Anna ____ work on Saturday.", ["can", "can't"], 0]],
      "Example: Radek can fix a truck. Afterwards: \"What can you do at work, and your colleagues can't?\""),
    { type: "grammar", title: "The rule · can / can't · umět / moct", teacher: "Four things only: (1) can is the same for every person, then the plain verb (no -s, no to); (2) the negative can't; (3) the question starts with Can, the answer uses can / can't, never do / does; (4) Can you…, please? = a polite request; Sure. / Sorry, I can't. + the reason in -ing.",
      html: tbl(["", "+", "–", "?"], [["I / you / we / they", "I can drive.", "I can't drive.", "Can you drive?"], ["he / she / it", "He can drive.", "He can't drive.", "Can he drive?"], ["Czech", "Umí / může řídit.", "Neumí / nemůže řídit.", "Umí / může řídit?"]]) +
        "<h4>Short answers · Krátké odpovědi</h4>" + tbl(["Question", "Yes", "No"], [["Can Radek fix a truck?", "Yes, he can.", "No, he can't."], ["Can you speak German?", "Yes, I can.", "No, I can't."]]) +
        "<h4>Asking for help · Prosba</h4>" + tbl(["You ask", "Yes", "No"], [["Can you send a truck today, please?", "Sure.", "Sorry, I can't. I'm driving to Brno."]]) +
        "<p class=\"ex\">✗ <s>Radek cans fix a truck.</s> ✓ <b>Radek can fix a truck.</b> <i>Can nemá nikdy -s.</i></p>" +
        "<p class=\"ex\">✗ <s>Radek can fixes a truck.</s> ✓ <b>Radek can fix a truck.</b> <i>Po can sloveso bez -s a bez to (ne „can to fix“).</i></p>" +
        "<p class=\"ex\">✗ <s>Does Radek can fix a truck?</s> ✓ <b>Can Radek fix a truck?</b> <i>Can si otázku udělá samo. Žádné do / does.</i></p>" +
        "<p class=\"ex\">✗ <s>Can you help me? — Yes, I do.</s> ✓ <b>Yes, I can.</b> <i>Na otázku s Can odpovídáme can / can't.</i></p>" +
        "<p class=\"ex\"><i>can't = cannot (jedno slovo). Ve větě je can slabé (ken), can't silné a dlouhé (kánt).</i></p>" },
    W("1.4 The drills · Exercise 3 · Make it can", "Easy", "Make the sentence with can or can't. Say it, then write it. Example: Radek fixes trucks. → Radek can fix trucks.", "Doesn't → can't. Sloveso zůstane bez -s.", [
      ["Marek drives a forklift.", "Marek can drive a forklift."], ["Anna speaks German.", "Anna can speak German."], ["Tomáš works on Saturday.", "Tomáš can work on Saturday."], ["Petra drives a truck.", "Petra can drive a truck."],
      ["Petra doesn't drive a forklift.", "Petra can't drive a forklift."], ["Radek drives a truck.", "Radek can drive a truck."], ["Anna works on Saturday.", "Anna can work on Saturday."], ["I don't speak Polish.", ["I can't speak Polish.", "I can speak Polish."]]],
      "Very easy on purpose: put can in, take the -s off. If it flops cover the -s with your finger: drives → drive."),
    W("Exercise 4 · Can he? Short answers", "Medium", "Look at Board A. Answer with a short answer. After No, write who can. Example: Can Petra drive a forklift? → No, she can't. Marek, Tomáš and Radek can.", "Can → can't, ne doesn't.", [
      ["Can Radek fix a truck?", "Yes, he can."], ["Can Marek speak German?", "No, he can't. Petra and Anna can."], ["Can Tomáš drive a truck?", "No, he can't. Petra, Marek and Radek can."], ["Can Anna work on Saturday?", "Yes, she can."],
      ["Can Petra work on Saturday?", "No, she can't. Marek, Tomáš and Anna can."], ["Can Radek speak German?", "No, he can't. Petra and Anna can."], ["Can Marek drive a forklift?", "Yes, he can."], ["Can Anna fix a truck?", "No, she can't. Radek can."],
      ["Can Petra speak German?", "Yes, she can."], ["Can you speak German?", ["Yes, I can.", "No, I can't."]]], "After No, one name is enough. After item 10: \"Who can speak German at your work?\""),
    C("Exercise 5 · Can, Is, Does or Do?", "Medium", "Choose the first word. Team card → Can. Right now (-ing, free, broken) → Is / Are. Every day → Do / Does.", "Can + sloveso bez -ing. Is + -ing.", [
      ["____ Tomáš loading Truck 18?", ["Can", "Is", "Does"], 1], ["____ Tomáš load trucks every day?", ["Can", "Is", "Does"], 2], ["____ Anna speak German?", ["Can", "Is", "Does"], 0], ["____ Anna free right now?", ["Can", "Is", "Does"], 1],
      ["____ Radek fixing Truck 5?", ["Can", "Is", "Does"], 1], ["____ Radek fix a truck?", ["Can", "Is", "Does"], 0], ["____ Petra and Marek drive trucks every day?", ["Can", "Are", "Do"], 2], ["____ Petra and Marek drive a truck?", ["Can", "Are", "Do"], 0],
      ["____ Forklift 2 broken?", ["Can", "Is", "Does"], 1], ["____ you work on Saturday every week?", ["Can", "Are", "Do"], 2]],
      "Oral warm-up: Radek / fix a truck → Can · Radek / fixing Truck 5 → Is · Radek / check the trucks every day → Does. If it flops: \"Team card, right now or every day?\""),
    W("1.5 Asking for help · Exercise 6 · Can he help right now?", "Hard", "Your boss needs help right now. Look at Board B. Answer with can or can't. Then say why. Example: Can Tomáš help me now? → No, he can't. He's loading Truck 18.", "Odpověď na Can…? je can / can't. Důvod = is + -ing.", [
      ["Can Petra take the parts now?", "No, she can't. She's driving to Brno."], ["Can Marek drive Truck 9 now?", "No, he can't. He's sleeping."], ["Can Radek check Truck 6 now?", "No, he can't. He's fixing Truck 5."], ["Can Anna help me now?", "Yes, she can. She's free."],
      ["Can we use Truck 9 now?", "Yes, we can. It's free. It's in the yard."], ["Can we use Forklift 2 now?", "No, we can't. It's broken."], ["Can Radek and Tomáš help me now?", "No, they can't. Radek is fixing Truck 5, and Tomáš is loading Truck 18."], ["Can you talk to me now?", ["Yes, I can.", "Yes, I can. I'm learning English."]]],
      "I'm your boss. I need help now. If it flops give the first half: \"No, he can't. He's…\" After item 8: swap. He asks you three questions: \"Can you … now?\""),
    W("Exercise 7 · Can you…, please?", "Medium", "Make the request. Then ask your teacher and write the answer. Example: send / a truck today → Can you send a truck today, please?", "Can na začátek, pak you, pak sloveso. Please na konec.", [
      ["call / Mr Novák", "Can you call Mr Novák, please?"], ["check / Truck 5", "Can you check Truck 5, please?"], ["speak / German", "Can you speak German, please?"], ["help / Tomáš at Gate 3", "Can you help Tomáš at Gate 3, please?"], ["work / on Saturday", "Can you work on Saturday, please?"], ["send / the invoice today", "Can you send the invoice today, please?"], ["open / Gate 2", "Can you open Gate 2, please?"], ["move / the pallets", "Can you move the pallets, please?"]],
      "Teacher's answers: Sure. · Sorry, I can't. I'm driving. · Sorry, I can't. I'm fixing Truck 11. · Sure. · Sure. No problem. · Sorry, I can't. Then swap: you ask him two requests and he answers Sure. or Sorry, I can't. + a reason."),
    S("1.6 Mix and fix · Exercise 8 · Big mix", "Hard", "Use the boards. Put a word from the box in each gap. can't and is are used three times.", "Team card, right now, nebo každý den?", ["is", "can", "Does", "can't", "isn't", "Can", "is", "is", "can't", "can't"],
      ["1. Radek {1} fix a truck.", "2. Petra {2} drive a forklift.", "3. {3} Anna speak German? — Yes, she can.", "4. Tomáš {4} loading Truck 18.", "5. Marek {5} help now. He's sleeping.", "6. Forklift 2 {6} broken.", "7. Anna {7} free. She can help.", "8. We {8} use Forklift 2 today.", "9. Radek {9} free. He's fixing Truck 5.", "10. {10} Radek check the trucks every day? — Yes, he does."],
      ["can", "can't", "Can", "is", "can't", "is", "is", "can't", "isn't", "Does"]),
    W("Exercise 9 · Find the mistake", "Hard", "Right or wrong? If it's wrong, write the correct sentence. If it's right, write \"right\". Three are right.", "Žádné -s, žádné to, žádné does. Na Can odpovídáme can / can't.", [
      ["Radek cans fix a truck.", "Radek can fix a truck."], ["Marek can drives a forklift.", "Marek can drive a forklift."], ["Anna can to speak German.", "Anna can speak German."], ["Does Petra can drive a forklift?", "Can Petra drive a forklift?"], ["Petra can't drive a forklift.", "right"],
      ["Can Tomáš work on Saturday? — Yes, he does.", "Yes, he can."], ["Can you help me, please?", "right"], ["You can send a truck today, please?", "Can you send a truck today, please?"], ["Sorry, I can't. I'm driving to Brno.", "right"], ["Can Radek fixing Truck 5?", ["Can Radek fix Truck 5?", "Is Radek fixing Truck 5?"]]]),
    W("Exercise 10 · Correct me", "Medium", "Each sentence about the boards is wrong. Say No + the true sentence. Then write it. Example: Petra can drive a forklift. → No, she can't. Marek, Tomáš and Radek can.", "Dvě věty pokaždé.", [
      ["Tomáš can drive a truck.", "No, he can't. He can drive a forklift."], ["Radek can speak German.", "No, he can't. Petra and Anna can."], ["Anna can't work on Saturday.", "Yes, she can. She can work on Saturday."], ["Marek can help now.", "No, he can't. He's sleeping."],
      ["We can use Forklift 2 today.", "No, we can't. It's broken."], ["Anna can't help now.", "Yes, she can. She's free."], ["You can't speak English.", "Yes, I can! I'm speaking English right now."]], "Then swap: he says three sentences, one of them wrong."),
    T("1.7 Phone call · Can you send a truck today?", "Read the email. Then call Jan at Euro Trans and then Hana (your teacher plays both). Fill in the table. Then call Mrs Králová with the plan.", "<div class=\"ex\"><p><b>Subject: Order 7810 for Mr Novák</b></p><p>Hi,</p><p>It's Thursday, 10:00. Mr Novák in Kolín needs Order 7810 today. His warehouse closes at 15:00. Our drivers are busy today.</p><p>Please call Jan at Euro Trans. Can they send a truck today? If they can't, call Hana. She is a driver and she is free today. Then call me with the plan.</p><p>Mrs Králová</p></div>" +
      tbl(["", "Can they / she come?", "What time?", "Which truck?"], [["Jan (Euro Trans)", "____", "____", "____"], ["Hana", "____", "____", "____"]]),
      "Check the email first: What does Mr Novák need? When does his warehouse close? Who do you call first? And then? (Order 7810 today · at 15:00 · Jan · Hana.) You are Jan: Can you send a truck today? \"Yes, we can. Truck 19 can come.\" What time can it come? \"At 16:00. Four o'clock.\" Can it come earlier? \"No, it can't. Sorry.\" You are Hana: Can you drive to Kolín today? \"Yes, I can.\" What time can you come? \"At 11:00.\" Can you take Truck 9? \"Sure. Truck 9 is free.\" Don't give the facts for free. No correction during the calls. Euro Trans: 16:00 is too late, so Hana takes Truck 9."),
    W("Phone call · Questions and plan", "Hard", "Before the calls: two questions. Then the plan. Example plan: Euro Trans can't come before 16:00. Hana can come at 11:00 in Truck 9.", "Dvě otázky a plán.", [
      ["Question 1", ["Can you send a truck today?", "What time can it come?"]], ["Question 2", ["What time can it come?", "Can you send a truck today?", "Can it come earlier?"]],
      ["The plan: Euro Trans can't come before ___. Hana can come at ___ in Truck ___.", "Euro Trans can't come before 16:00. Hana can come at 11:00 in Truck 9."]]),
    D("Exercise 11 · Your real work", "Tell your teacher about your work. Say three things you can do, two things you can't do, and one thing a colleague can do and you can't. Start with: \"I can … . I can't … . My colleague … can … .\" Example: I can order spare parts. I can speak a little German. I can't fix a car. My colleague Pavel can fix cars, and I can't.", ["Who can speak German at your work?", "Why can't you drive a forklift?", "Tell me more."], "Fluency, not accuracy."),
  ]},
  { label: "Lesson 2 · Dispatch Week 6.2", blocks: [
    V("2.1 The week board · New words", "Read the new words first, with gestures: lift (two hands up), a day (one finger, sun up and down). Piotr is new: a driver from Poland.", "Přečti slova a pak tabulku týdne.", [
      ["lift", "take something up", "Forklift 3 can lift two pallets.", "zvednout"], ["Czech", "the language of the Czech Republic", "Piotr can't speak Czech.", "čeština, česky"], ["a day", "in one day", "The car wash can wash six trucks a day.", "denně, za den"]]),
    T("Week board · Week 6.2", "Read the board with your teacher. Say the day, the time, who, where, and two sentences: can and can't. Example: \"Monday, eight o'clock, Piotr, Gate 1. He can speak Polish and German. He can't speak Czech.\"", WEEK),
    W("2.2 Questions · Exercise 12 · Short answers", "Medium", "Look at the week board. Answer with a short answer. After No, say the true sentence. Example: Can Piotr speak German? → Yes, he can.", "Can → can / can't.", [
      ["Can Piotr speak Czech?", "No, he can't. He can speak Polish and German."], ["Can Forklift 3 lift three pallets?", "No, it can't. It can lift two pallets."], ["Can Hana drive at night?", "Yes, she can."], ["Can Hana work on Sunday?", ["No, she can't.", "No, she can't. She can drive at night."]],
      ["Can the car wash wash trucks at night?", "No, it can't. It can wash six trucks a day."], ["Can Klára send parts today?", "Yes, she can."], ["Can Mr Horák paint trucks on Friday?", "No, he can't. He can paint two cars a day."]]),
    W("Exercise 13 · Your questions", "Hard", "Read the answer. Make the question. Then ask your teacher. Example: Piotr can speak Polish and German. → What can Piotr speak?", "Za What / How many patří can, pak osoba, pak sloveso.", [
      ["Forklift 3 can lift two pallets.", ["How many pallets can Forklift 3 lift?", "What can Forklift 3 lift?"]], ["Hana can drive at night.", "Can Hana drive at night?"], ["The car wash can wash six trucks a day.", "How many trucks can the car wash wash a day?"],
      ["Klára can send parts today.", ["Can Klára send parts today?", "When can Klára send parts?"]], ["Mr Horák can paint two cars a day.", "How many cars can Mr Horák paint a day?"], ["Tomáš can fix the forklift tomorrow.", ["When can Tomáš fix the forklift?", "Can Tomáš fix the forklift tomorrow?"]], ["Anna can speak three languages.", "How many languages can Anna speak?"], ["Truck 2 can carry twenty pallets.", "How many pallets can Truck 2 carry?"]], "Write the frame: What + can + Piotr + speak?"),
    W("2.3 Find the mistake · Exercise 14 · Facts", "Hard", "Look at the week board. Right or wrong? If it's wrong, write the true sentence. If it's right, write \"right\". Two are right.", "Dvě věty jsou správně.", [
      ["Piotr can speak Czech.", "He can't speak Czech. He can speak Polish and German."], ["Forklift 3 can lift two pallets.", "right"], ["Hana can work on Sunday.", "She can't work on Sunday."], ["The car wash can wash six trucks a day.", "right"],
      ["Klára can send parts on Saturday.", "She can't send parts on Saturday. She can send parts today."], ["Mr Horák can paint trucks on Friday.", "He can't paint trucks on Friday. He can paint two cars a day."]]),
    W("Exercise 15 · Grammar", "Hard", "Right or wrong? If it's wrong, write the correct sentence. If it's right, write \"right\". Three are right.", "cans · can + -s · can to · does + can · krátká odpověď · pořadí slov · can + -ing.", [
      ["Piotr cans speak German.", "Piotr can speak German."], ["Hana can drives at night.", "Hana can drive at night."], ["Can Klára send parts today? — Yes, she does.", "Yes, she can."], ["Forklift 3 can't lift three pallets.", "right"], ["Does Mr Horák can paint trucks?", "Can Mr Horák paint trucks?"],
      ["What can Piotr speak?", "right"], ["Hana can to work at night.", "Hana can work at night."], ["How many trucks the car wash can wash?", "How many trucks can the car wash wash?"], ["Can you help Piotr, please?", "right"], ["Can Klára sending parts today?", "Can Klára send parts today?"]]),
    T("2.4 The call · We have a problem", "Your teacher calls you with a problem and keeps one fact back. Ask one Can…? question (Can you speak…? / Can you send…? / How many … can…?). Then say the solution and call the right person.", "<h4>Questions and solutions</h4>" + tbl(["", "", ""], [["Can you speak …?", "Can you send it …?", "How many … can it lift?"], ["… can help you.", "Please send … today.", "Please wait. … is loading … ."]]),
      "Call 1 needs the team card from Lesson 1: Anna can speak German. Don't give the fact until he asks. 1. Piotr: \"Hello, it's Piotr. I'm at Gate 1. I can't read the papers. They're in Czech.\" Can you speak German? → \"Yes, I can.\" → \"Anna can help you.\" Call: Anna. 2. Klára: \"Mr Dvořák needs Part 90 on Saturday.\" Can you send it today? → \"Yes, I can. I can't send it on Saturday.\" → \"Please send Part 90 today.\" Call: Mr Dvořák. 3. Tomáš: \"I'm loading Truck 7. I have three pallets, and Forklift 3 can't lift three pallets.\" How many pallets can it lift? → \"Two.\" → \"Lift two pallets, then one.\" Call: Hana, \"Please wait.\"", "Učitel volá s problémem a jednu informaci si nechá."),
    W("Exercise 16 · My notes", "Hard", "Problem · my question · answer · solution · I call. (Model answers. Any solution that works with the facts is fine.)", "Problém · otázka · odpověď · řešení.", [
      ["Call 1", "Piotr can't read the papers. Can you speak German? Yes. Anna can help you. (Call: Anna. Can you help him, please?)"], ["Call 2", "Mr Dvořák needs Part 90 on Saturday. Can you send it today? Yes. Please send Part 90 today. (Call: Mr Dvořák.)"], ["Call 3", "Forklift 3 can't lift three pallets. How many pallets can it lift? Two. Lift two pallets, then one. (Call: Hana. Please wait.)"]]),
    D("Payoff · Your real work, can and can't", "Ask your teacher three questions with Can you…? (one about work, one about languages, one of your own). Then answer the same questions about you. Example: Can you drive a car? — Yes, I can. Can you speak German? — A little.", ["Can you drive a car?", "Can you speak German?", "Can you cook?"]),
    W("Take-home · Six sentences", "Medium", "Write six sentences about your team at work: three things people can do and three things they can't do. Model answer below.", "Šest vět o týmu.", [
      ["Your six sentences", "Pavel can fix cars. Jana can speak German. I can order spare parts. Pavel can't speak German. Jana can't drive a forklift. I can't fix a car."]])
  ]}
  ]
};
})();
