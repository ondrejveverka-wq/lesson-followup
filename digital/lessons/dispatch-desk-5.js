/* Dispatch Desk · Volume 5 · How often? (A1, English for logistics). Content from Ondřej's Volume 5 content file. Same design as Volume 1. */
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

  var BA = tbl(["Truck", "Mon", "Tue", "Wed", "Thu", "Fri"], [["Truck 6", "on time", "on time", "on time", "on time", "on time"], ["Truck 8", "on time", "on time", "late", "on time", "on time"], ["Truck 10", "late", "on time", "late", "on time", "on time"], ["Truck 11", "late", "on time", "late", "late", "on time"], ["Truck 15", "late", "late", "late", "late", "late"]]);
  var BB = tbl(["", "Petra (Truck 5)", "Marek (Truck 9)"], [["check the tyres", "5", "2"], ["fuel the truck", "3", "5"], ["wash the truck", "1", "3"], ["call the dispatcher", "2", "0"], ["write a report", "0", "1"]]);
  var WEEK = tbl(["Day", "Time", "Item (what's inside)", "Where", "Status", "How often"], [["Monday", "7:00", "Truck 6 (brake parts)", "the weighbridge", "full", "every day"], ["Tuesday", "9:00", "Truck 10 (seats)", "the car wash", "empty", "once a week"], ["Wednesday", "6:30", "Truck 11 (tyres)", "the fuel station", "empty", "three times a week"], ["Thursday", "14:00", "Truck 15 (glass)", "the weighbridge", "full", "twice a week"], ["Friday", "8:00", "Truck 8 (engines)", "the yard", "checked", "often"]]);

window.LESSONS["dispatch-desk-5"] = {
  title: "How often?",
  sub: "Dispatch Desk · Volume 5 · always, usually, often, sometimes, never · every day, twice a week",
  level: "A1",
  topic: "English for logistics · frequency words · How often?",
  minutes: "2 × 60",
  summary: "Say how often things happen at work (Truck 6 is always on time. Petra checks the tyres every day.), ask and answer How often…?, and call a supplier to find out which truck is never late. Lesson 2 is Dispatch Week 5.",
  cover: "cover.jpg",
  heroImg: "cover.jpg",
  theme: {
    fonts: "https://fonts.googleapis.com/css2?family=Gelasio:ital,wght@0,600;0,700;1,400&display=swap",
    hf: "Gelasio, Georgia, serif", bf: "Arial, Helvetica, sans-serif",
    ink: "#25262B", ink2: "#25262B", muted: "#6B665E",
    accent: "#C4521F", gold: "#D9622B", warm: "#C4521F",
    page: "#F7F6F2", card: "#FFFFFF", soft: "#F7F6F2", soft2: "#FBE7DC", line: "#DEDAD2",
    th: "#25262B", thInk: "#FFFFFF",
    hero: "linear-gradient(180deg,#25262B 0,#25262B calc(100% - 10px),transparent calc(100% - 10px)),repeating-linear-gradient(-45deg,#D9622B 0 10px,#25262B 10px 20px)", heroInk: "#FFFFFF", heroEyebrow: "#F0A070", bar: "#25262B"
  },
  bundle: null,
  parts: [

  { label: "Lesson 1 · How often?", blocks: [
    D("1.1 Warm-up · Back to the question words", "Answer in a full sentence. If you are stuck: a time, a thing or a person?", ["What time do you start work?", "What time does the showroom open on Saturday?", "Which truck does Petra drive?", "Who writes the emails at Toyota?", "Who answers the phone at Euro Trans?", "Which day is the showroom closed?"],
      "Retrieval of Volume 4. Facts: the showroom opens at 8:00 on Saturday · Petra drives Truck 5 · Mrs Králová writes the emails · Jan answers the phone · the showroom is closed on Sunday. The first question is about him."),
    V("1.2 Words · How often", "Show the numbers with your hand: always = five fingers, usually = four, often = three, sometimes = one or two, never = a closed fist. One week = Monday to Friday = 5 days.", "Počet dnů z pěti: 5 = always, 4 = usually, 3 = often, 1–2 = sometimes, 0 = never.", [
      ["always", "every time · 5 days out of 5", "Truck 6 is always on time.", "vždy, pořád"], ["usually", "on most days · 4 days out of 5", "Truck 8 is usually on time.", "obvykle"], ["often", "on many days · 3 days out of 5", "Truck 11 is often late.", "často"],
      ["sometimes", "on 1 or 2 days out of 5", "Truck 8 is sometimes late.", "někdy"], ["never", "on no day · 0 days out of 5", "Truck 6 is never late.", "nikdy"], ["every day", "on Monday, Tuesday, Wednesday, Thursday and Friday", "Petra checks the tyres every day.", "každý den"],
      ["once a week", "1 day in the week", "Petra washes the truck once a week.", "jednou týdně"], ["twice a week", "2 days in the week", "Petra calls the dispatcher twice a week.", "dvakrát týdně"],
      ["three times a week", "3 days in the week", "Petra fuels the truck three times a week.", "třikrát týdně"], ["fuel", "put fuel in a truck", "Marek fuels the truck every day.", "tankovat"]],
      "If it flops ask about his own week: \"Do you answer the phone every day?\" \"Do you drive a truck?\" (never)"),
    M("Exercise 1 · Match", "Cover the words box. Match English and Czech.", "Zakryj slovníček. Přiřaď anglická a česká slova.", [["always", "vždy"], ["never", "nikdy"], ["often", "často"], ["usually", "obvykle"], ["sometimes", "někdy"], ["every day", "každý den"], ["once a week", "jednou týdně"], ["twice a week", "dvakrát týdně"], ["three times a week", "třikrát týdně"], ["fuel", "tankovat"]]),
    T("1.3 The boards · Trucks and drivers", "Look at Board A. Which truck is late on Monday? Look at Board B. How many days does Petra check the tyres? (Trucks 10, 11 and 15 · five.)", "<h4>Board A · The trucks · Monday to Friday (every week is the same)</h4>" + BA + "<h4>Board B · Petra and Marek · Days a week (Monday to Friday)</h4>" + BB, "Board A = states (is on time, is late). Board B = actions, the numbers are days a week. Petra (she) and Marek (he) are the drivers from Volumes 2–4. 5 days = every day. 0 days = never."),
    S("Exercise 2 · Always, usually, often, sometimes or never?", "Medium", "Look at Board A. Count the days. Put a word from the box in each gap. Example: Truck 6 is always on time.", "Nerozhodují pocity, rozhoduje počet dnů. 3 dny = often.", ["sometimes", "never", "usually", "always", "often"],
      ["1. Truck 8 is {1} on time.", "2. Truck 15 is {2} on time.", "3. Truck 11 is {3} late.", "4. Truck 8 is {4} late.", "5. Truck 6 is {5} late.", "6. Truck 15 is {6} late.", "7. Truck 10 is {7} on time.", "8. Truck 11 is {8} on time."],
      ["usually", "never", "often", "sometimes", "never", "always", "often", "sometimes"], "Items 4 and 8 turn it around: Truck 8 is on time 4 days, so it is late 1 day. Items 3 and 7 both have 3 days. If it flops: \"On time or late? How many days?\" Afterwards: \"Is somebody at your work always late?\" (Don't ask for a name.)"),
    { type: "grammar", title: "The rule · How often? · Jak často?", teacher: "The adverbs go after am / is / are and before every other verb. The expressions go at the end. Never is already negative: no doesn't, and the -s stays on the verb (Marek never calls).",
      html: tbl(["5 days", "4 days", "3 days", "1–2 days", "0 days"], [["always", "usually", "often", "sometimes", "never"], ["vždy", "obvykle", "často", "někdy", "nikdy"]]) +
        "<h4>Where does it go? · Kam to patří?</h4>" + tbl(["", "Example"], [["after am / is / are", "The showroom is never open on Sunday."], ["before other verbs", "Jan always answers the phone."], ["at the end: every day · once / twice / three times a week", "Jan answers the phone every day."]]) +
        "<h4>The question · Otázka</h4>" + tbl(["How often", "is / are / do / does", "", "Answer"], [["How often", "is", "the showroom open on Sunday?", "Never."], ["How often", "does", "Jan answer the phone?", "Every day."], ["How often", "do", "you start at 7:00?", "Twice a week."]]) +
        "<p class=\"ex\">✗ <s>Jan answers always the phone.</s> ✓ <b>Jan always answers the phone.</b> <i>Always, usually, often, sometimes a never stojí před slovesem (za is / are: The service is always open).</i></p>" +
        "<p class=\"ex\">✗ <s>Jan doesn't never answer the phone.</s> ✓ <b>Jan never answers the phone.</b> <i>Česká dvojitá negace v angličtině neplatí. Never už je záporné.</i></p>" +
        "<p class=\"ex\"><i>every day = dvě slova (everyday = běžný). Twice a week = dvakrát týdně, ne „twice in week“.</i></p>" },
    W("1.4 Drills · Exercise 3 · Put the word in", "Medium", "Say the sentence with the word in brackets. Then write it. Example: Truck 6 is on time. (always) → Truck 6 is always on time.", "Is, nebo činnost? Slovo doprostřed, nebo nakonec?", [
      ["Petra checks the tyres. (often)", "Petra often checks the tyres."], ["Marek fuels the truck. (every day)", "Marek fuels the truck every day."], ["Truck 15 is on time. (never)", "Truck 15 is never on time."], ["Marek washes the truck. (three times a week)", "Marek washes the truck three times a week."],
      ["Petra calls the dispatcher. (usually)", "Petra usually calls the dispatcher."], ["Petra is in the office. (sometimes)", "Petra is sometimes in the office."], ["Marek writes a report. (once a week)", "Marek writes a report once a week."],
      ["The drivers load trucks. (always)", "The drivers always load trucks."], ["I answer the phone. (every day)", "I answer the phone every day."]],
      "Items with is: the word goes after. Normal verb: before. Expression: at the end. Item 9 is about him: he says it for real. If it flops ask: \"Is or action word?\""),
    C("Exercise 4 · never, doesn't, don't or isn't?", "Medium", "Use Board B. Choose the right negative. Look at the verb: with -s (calls) → never. Without -s (call) → doesn't / don't.", "V češtině se záporné slovo opakuje. V angličtině je never záporné samo.", [
      ["Marek ____ calls the dispatcher.", ["never", "doesn't", "don't"], 0], ["Petra ____ write a report.", ["never", "doesn't", "isn't"], 1], ["Truck 15 is ____ on time.", ["never", "doesn't", "isn't"], 0],
      ["Petra and Marek ____ write a report every day.", ["doesn't", "don't", "isn't"], 1], ["Marek ____ call the dispatcher.", ["isn't", "don't", "doesn't"], 2], ["Truck 6 ____ late today.", ["doesn't", "isn't", "never"], 1], ["Marek ____ wash the truck every day.", ["don't", "isn't", "doesn't"], 2]],
      "Ask: \"Is there an -s on the verb?\""),
    C("Exercise 5 · How often + the first word", "Medium", "Choose the first word after How often: is, are, do or does. Action word → do / does. No action word → is / are.", "Je tu činnost? Jedna osoba, nebo více?", [
      ["How often ____ Truck 11 late?", ["is", "does", "are"], 0], ["How often ____ Marek fuel the truck?", ["is", "do", "does"], 2], ["How often ____ the drivers call you?", ["do", "does", "are"], 0], ["How often ____ you write a report?", ["are", "do", "does"], 1],
      ["How often ____ Truck 6 on time?", ["is", "does", "are"], 0], ["How often ____ Petra and Marek in the office?", ["do", "are", "is"], 1], ["How often ____ Jan answer the phone?", ["is", "do", "does"], 2], ["How often ____ the trucks late?", ["do", "are", "does"], 1]],
      "Oral warm-up: say a subject + one word: Truck 11 / late → is · Marek / fuel → does · the drivers / call → do · Petra and Marek / in the office → are."),
    W("1.5 Questions · Exercise 6 · Short answers", "Medium", "Look at the boards. Say the short answer, then write it. (Yes) or (No) tells you the answer. After No, add the true sentence. Example: Does Petra check the tyres every day? (Yes) → Yes, she does.", "Na Does odpovídáme does / doesn't, na Is odpovídáme is / isn't.", [
      ["Does Marek check the tyres every day? (No)", "No, he doesn't. He checks the tyres twice a week."], ["Does Petra write a report? (No)", "No, she doesn't. She never writes a report."], ["Is Truck 6 late every day? (No)", "No, it isn't. It's never late."],
      ["Does Marek call the dispatcher three times a week? (No)", "No, he doesn't. He never calls the dispatcher."], ["Do Petra and Marek fuel the truck every day? (No)", "No, they don't. Petra fuels the truck three times a week."],
      ["Is Truck 15 often on time? (No)", "No, it isn't. It's never on time."], ["Does Marek wash the truck three times a week? (Yes)", "Yes, he does."], ["Are Truck 6 and Truck 8 always on time? (No)", "No, they aren't. Truck 8 is usually on time."],
      ["Do you answer the phone every day? (Yes)", "Yes, I do."], ["Does Petra call the dispatcher twice a week? (Yes)", "Yes, she does."]], "If it flops point at the board number: \"How many days?\""),
    W("Exercise 7 · How often? Full answers", "Medium", "Look at the boards. Answer in a full sentence. Example: How often does Petra check the tyres? → She checks the tyres every day.", "-s zůstává na slovesu.", [
      ["How often does Marek check the tyres?", "He checks the tyres twice a week."], ["How often does Petra fuel the truck?", "She fuels the truck three times a week."], ["How often does Marek call the dispatcher?", "He never calls the dispatcher."], ["How often is Truck 11 late?", "It's often late."],
      ["How often is Truck 8 on time?", "It's usually on time."], ["How often does Petra wash the truck?", "She washes the truck once a week."], ["How often does Marek write a report?", "He writes a report once a week."], ["How often is Truck 6 late?", "It's never late."]],
      "Either an expression or a word is right (She checks the tyres every day. / She always checks the tyres.). Accept the short answer first, then ask \"Full sentence?\""),
    S("1.6 Mix and fix · Exercise 8 · Big mix", "Hard", "Use the boards. Put a word from the box in each gap. One word is used twice.", "Je tu is, nebo činnost? Uprostřed, nebo nakonec?", ["usually", "twice a week", "doesn't", "never", "every day", "sometimes", "once a week", "does", "often", "always", "three times a week"],
      ["1. Petra {1} checks the tyres.", "2. Marek writes a report {2}.", "3. Truck 15 is {3} on time.", "4. How often {4} Marek wash the truck?", "5. Marek {5} calls the dispatcher.", "6. Petra calls the dispatcher {6}.", "7. Petra {7} write a report.", "8. Truck 8 is {8} on time.", "9. Truck 10 is {9} late.", "10. Petra fuels the truck {10}.", "11. Truck 11 is {11} late.", "12. Marek fuels the truck {12}."],
      ["always", "once a week", "never", "does", "never", "twice a week", "doesn't", "usually", "sometimes", "three times a week", "often", "every day"]),
    W("Exercise 9 · Find the mistake", "Hard", "Right or wrong? If it's wrong, write the correct sentence. If it's right, write \"right\". Three are right.", "Pozice slova, dvojitá negace, everyday, otázka s does.", [
      ["Petra checks always the tyres.", "Petra always checks the tyres."], ["Truck 6 always is on time.", "Truck 6 is always on time."], ["Marek doesn't never call the dispatcher.", "Marek never calls the dispatcher."], ["Petra checks the tyres everyday.", "Petra checks the tyres every day."],
      ["Marek never calls the dispatcher.", "right"], ["How often Petra calls Jan?", "How often does Petra call Jan?"], ["How often does Marek fuels the truck?", "How often does Marek fuel the truck?"], ["Truck 6 is never late.", "right"],
      ["Petra calls the dispatcher two times in week.", ["Petra calls the dispatcher twice a week.", "Petra calls the dispatcher two times a week."]], ["How often is Truck 11 late?", "right"], ["Is Truck 8 usually on time? — Yes, it does.", "Yes, it is."]],
      "Item 4 is a spelling mistake (everyday). Item 11: Is → is, not does. If he marks 5, 8 or 10 wrong ask: \"Where is the mistake?\" Typical Czech mistakes: \"Petra drives always.\" → Petra always drives. \"How often Petra calls?\" → How often does Petra call?"),
    W("Exercise 10 · Correct me", "Medium", "Each sentence about the boards is wrong. Say No + the true sentence with the right frequency. Then write it. Example: Petra writes a report every day. → No, she doesn't. She never writes a report.", "Dvě věty pokaždé.", [
      ["Truck 6 is often late.", "No, it isn't. It's never late."], ["Marek calls the dispatcher twice a week.", "No, he doesn't. He never calls the dispatcher."], ["Truck 15 is usually on time.", "No, it isn't. It's never on time."],
      ["Petra washes the truck every day.", "No, she doesn't. She washes the truck once a week."], ["Marek checks the tyres three times a week.", "No, he doesn't. He checks the tyres twice a week."], ["You answer the phone once a week.", "No, I don't. I answer the phone every day."]],
      "Then swap: he says three sentences, one of them wrong. Correct him at once."),
    T("1.7 Phone call · Which truck?", "Read the email. Then call Jan (your teacher). Ask three How often…? questions and choose the truck.", "<div class=\"ex\"><p><b>Subject: Friday truck</b></p><p>Hi,</p><p>We need one truck for the Friday delivery to Mr Novák in Kolín. Euro Trans has three trucks: Truck 17, Truck 18 and Truck 19. A late truck is a big problem.</p><p>Please call Jan at Euro Trans. Then write me the plan.</p><p>Mrs Králová</p></div>",
      "Check he understands the email first: What does Mrs Králová need? Is the delivery important? Who does he call? (A truck · Yes · Jan.) Your card, you are Jan: Truck 17 late? \"Never.\" Truck 18? \"Sometimes. Once a week.\" Truck 19? \"Often. Three times a week.\" Bonus: the drivers call you? \"Every day.\" Washing the trucks? \"No, we don't. We wash them twice a week.\" Don't give the facts for free. No correction during the call: write down 3 mistakes. Model call: Hello, this is … from Toyota. I have questions about the trucks. · How often is Truck 17 late? Never. · How often is Truck 18 late? Sometimes. Once a week. · And how often is Truck 19 late? Often. Three times a week. · Thank you. Truck 17 is never late. Goodbye."),
    W("Phone call · Questions and plan", "Hard", "Before the call: three questions. Then the plan. Example plan: I use Truck 17. It is never late. Truck 19 is often late.", "Tři otázky How often…? a plán.", [
      ["Question 1", ["How often is Truck 17 late?", "How often is Truck 18 late?", "How often is Truck 19 late?"]], ["Question 2", ["How often is Truck 17 late?", "How often is Truck 18 late?", "How often is Truck 19 late?"]], ["Question 3", ["How often is Truck 17 late?", "How often is Truck 18 late?", "How often is Truck 19 late?"]],
      ["The plan: I use Truck ___. It is ___ late. Truck 19 is ___ late.", ["I use Truck 17. It is never late. Truck 19 is often late."]]]),
    D("Exercise 11 · Your real week", "Tell your teacher about your week at work. Say one thing you do every day, one thing you do twice a week and one thing you never do. Start with: \"I … every day. I … twice a week. I never … .\" Example: I answer the phone every day. I call a supplier twice a week. I never drive a truck.", ["How often do you answer emails?", "What do you never do at work?"], "Fluency, not accuracy. Ask \"Tell me more.\" / \"How often?\""),
  ]},
  { label: "Lesson 2 · Dispatch Week 5", blocks: [
    V("2.1 The week board · New words", "Read the places first, with gestures: weighbridge (a big scale under a truck), car wash (wash your hands), fuel station (a pump). Full = hands wide, empty = open palms.", "Přečti slova a pak tabulku týdne.", [
      ["weighbridge", "a big scale where a truck stands and you see how heavy it is", "Truck 6 goes to the weighbridge every day.", "mostová váha"], ["car wash", "a place where they wash vehicles", "Truck 10 goes to the car wash once a week.", "myčka"],
      ["fuel station", "a place where you buy fuel for a truck", "Truck 11 goes to the fuel station on Wednesday.", "čerpací stanice"], ["yard", "the place outside where trucks wait", "Truck 8 is in the yard.", "dvůr, parkoviště"],
      ["full", "with a lot inside", "Truck 6 is full.", "plný"], ["empty", "with nothing inside", "Truck 10 is empty.", "prázdný"], ["checked", "somebody looks at it and it is OK", "Truck 8 is checked.", "zkontrolovaný"], ["inspector", "a person who checks the trucks", "The inspector works at the weighbridge.", "inspektor, kontrolor"]]),
    T("Week board · Week 5", "Read the board with your teacher. Say the day, the time, the truck and how often it goes there. Example: \"Monday, seven o'clock, Truck 6, the weighbridge, full. It goes there every day.\"", WEEK),
    W("2.2 Questions · Exercise 12 · Short answers", "Medium", "Look at the week board. Answer with a short answer. After No, say the true sentence. Example: Is Truck 6 full? → Yes, it is.", "První slovo se vrací.", [
      ["Does Truck 10 go to the car wash every day?", "No, it doesn't. It goes to the car wash once a week."], ["Is Truck 11 empty?", "Yes, it is."], ["Does Truck 15 go to the weighbridge twice a week?", "Yes, it does."], ["Is Truck 8 full?", "No, it isn't. It's checked."],
      ["Does Truck 11 go to the fuel station once a week?", "No, it doesn't. It goes three times a week."], ["Do Truck 6 and Truck 15 go to the weighbridge?", "Yes, they do."], ["Does Truck 8 often go to the yard?", "Yes, it does."]]),
    W("Exercise 13 · Long answers", "Medium", "Look at the week board. Answer in a full sentence. Example: How often does Truck 6 go to the weighbridge? → It goes to the weighbridge every day.", "Celá věta s -s.", [
      ["How often does Truck 15 go to the weighbridge?", "It goes to the weighbridge twice a week."], ["Where does Truck 11 go?", "It goes to the fuel station."], ["What time does Truck 10 arrive at the car wash?", "It arrives at 9:00."], ["Which truck goes to the car wash?", ["Truck 10.", "Truck 10 goes to the car wash."]],
      ["How often does Truck 11 go to the fuel station?", "It goes to the fuel station three times a week."], ["How often does Truck 8 go to the yard?", "It often goes to the yard."]]),
    W("Exercise 14 · Your questions", "Hard", "Read the answer. Make the question. Then ask your teacher. Example: Truck 10 goes to the car wash once a week. → How often does Truck 10 go to the car wash?", "Za How often patří does, sloveso bez -s.", [
      ["Truck 15 goes to the weighbridge twice a week.", "How often does Truck 15 go to the weighbridge?"], ["Truck 11 goes to the fuel station on Wednesday.", ["What day does Truck 11 go to the fuel station?", "Which day does Truck 11 go to the fuel station?"]],
      ["Truck 6 arrives at the weighbridge at 7:00.", ["What time does Truck 6 arrive at the weighbridge?", "When does Truck 6 arrive at the weighbridge?"]], ["Truck 8 is often in the yard.", "How often is Truck 8 in the yard?"], ["Truck 3 goes to the garage three times a year.", "How often does Truck 3 go to the garage?"], ["Truck 12 is always on time.", "How often is Truck 12 on time?"], ["The trains arrive at 6:30.", ["What time do the trains arrive?", "When do the trains arrive?"]], ["Forklift 4 goes to Gate 2 on Monday.", ["What day does Forklift 4 go to Gate 2?", "Which day does Forklift 4 go to Gate 2?", "When does Forklift 4 go to Gate 2?"]]],
      "Ask: \"Is the answer a time, a day or a how-often word?\""),
    W("2.3 Find the mistake · Exercise 15 · Facts", "Hard", "Look at the week board. Right or wrong? If it's wrong, write the true sentence. If it's right, write \"right\". Two are right.", "Dvě věty jsou správně.", [
      ["Truck 6 goes to the weighbridge once a week.", "It doesn't go once a week. It goes every day."], ["Truck 10 is empty.", "right"], ["Truck 11 goes to the car wash.", "It doesn't go to the car wash. It goes to the fuel station."], ["Truck 15 goes to the weighbridge twice a week.", "right"],
      ["Truck 8 is full.", "It isn't full. It's checked."], ["Truck 10 arrives at 6:30.", "It doesn't arrive at 6:30. It arrives at 9:00."]]),
    W("Exercise 16 · Grammar", "Hard", "Right or wrong? If it's wrong, write the correct sentence. If it's right, write \"right\". Three are right.", "Místo slova, never bez doesn't, does + sloveso bez -s, every day.", [
      ["Truck 6 goes always to the weighbridge.", "Truck 6 always goes to the weighbridge."], ["Truck 10 never doesn't go to the yard.", "Truck 10 never goes to the yard."], ["How often Truck 11 goes to the fuel station?", "How often does Truck 11 go to the fuel station?"],
      ["Truck 15 is often full.", "right"], ["Ivan fuels the trucks everyday.", "Ivan fuels the trucks every day."], ["How often is Truck 6 at the weighbridge?", "right"], ["Is the weighbridge usually open? — Yes, it does.", "Yes, it is."],
      ["Truck 15 goes to the weighbridge two times in week.", "Truck 15 goes to the weighbridge twice a week."], ["How often does Truck 10 goes to the car wash?", "How often does Truck 10 go to the car wash?"], ["Truck 11 is sometimes empty.", "right"]]),
    T("2.4 The call · We have a problem", "Your teacher calls you with a problem and keeps one fact back. Ask one question (How often…? / What time…?). Then say the solution and call the right person.", "<h4>Questions and solutions</h4>" + tbl(["", "", ""], [["How often is … late?", "What time does … open?", "How often is … closed?"], ["Please send … tomorrow.", "Please go to … at … .", "Please wait."]]),
      "Don't give the fact until he asks. If he is silent: \"Hmm? What don't you know?\" 1. Mrs Dolejší, inspector: \"Hello, this is Mrs Dolejší at the weighbridge. Truck 11 is late again.\" How often is Truck 11 late? → \"Often. Three times a week.\" → \"OK. Please send Truck 13 tomorrow.\" Call: Jan. 2. Hana, driver: \"Hello, this is Hana. I'm at the car wash. It's closed.\" How often is the car wash closed? → \"Sometimes. Once a week.\" → \"OK. Please wait.\" Call: Ivan. 3. Ivan, yard worker: \"Hello, this is Ivan at the yard. Truck 11 is empty. It needs fuel.\" What time does the fuel station open? → \"At 8:00. Eight o'clock.\" → \"OK. Please go to the fuel station at 8:00.\" Call: Mrs Králová.", "Učitel volá s problémem a jednu informaci si nechá."),
    W("Exercise 17 · My notes", "Hard", "Problem · my question · answer · solution · I call. (Model answers. Any solution that works with the facts is fine.)", "Problém · otázka · odpověď · řešení.", [
      ["Call 1", "Truck 11 is late. How often is Truck 11 late? Often, three times a week. Please send Truck 13 tomorrow. (Call: Jan.)"], ["Call 2", "The car wash is closed. How often is it closed? Sometimes, once a week. Please wait. (Call: Ivan.)"], ["Call 3", "Truck 11 is empty. What time does the fuel station open? At 8:00. Please go to the fuel station at 8:00. (Call: Mrs Králová.)"]]),
    D("Payoff · Your real week", "Ask your teacher three questions about his or her week (How often do you …?). Then answer the same questions about your week. Example: How often do you work at home? — Twice a week.", ["How often do you work at home?", "How often do you answer emails in the evening?", "How often do you drink coffee at work?"]),
    W("Take-home · Six sentences", "Medium", "Write six sentences about your week at work. Use always, usually, often, sometimes, never and one expression (every day / twice a week). Model answer below.", "Šest vět o tvém týdnu.", [
      ["Your six sentences", "I always start work at 7:00. I usually answer emails in the morning. I often call suppliers. I sometimes work on Saturday. I never drive a truck. I write a report once a week."]])
  ]}
  ]
};
})();
