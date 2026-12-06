/* Dispatch Desk · Volume 2 · Be or Do? (A1, English for logistics). Content from Ondřej's Volume 2 content file. Same design as Volume 1. */
window.LESSONS = window.LESSONS || {};
(function () {
  function tbl(head, rows) {
    return "<table><thead><tr>" + head.map(function (h) { return "<th>" + h + "</th>"; }).join("") + "</tr></thead><tbody>" +
      rows.map(function (r) { return "<tr>" + r.map(function (c) { return "<td>" + c + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table>";
  }
  var BOARDA = tbl(["Item", "Where", "Status"], [
    ["Truck 3", "at the Parts Centre", "on time"], ["Pallet 7 (tyres)", "in the truck", "ready"], ["Order 6120", "at the warehouse", "delivered"],
    ["Brake parts", "at the warehouse", "in stock"], ["Part 55", "at the Parts Centre", "not in stock"], ["Marek (driver)", "here", "ready"],
    ["Mr Dvořák (customer)", "in the office", "late"], ["Container 12 (engines)", "at the port", "delayed"]]);
  var BOARDB = tbl(["", "send orders", "receive parts", "load trucks", "unload trucks", "deliver parts"], [
    ["The suppliers", "no", "no", "yes", "no", "yes"], ["The drivers", "no", "no", "no", "yes", "yes"], ["You (the dispatcher)", "yes", "yes", "no", "no", "no"]]);
  var WEEK = tbl(["Day", "Time", "Who", "What they do", "Where"], [
    ["Monday", "7:00", "the warehouse workers", "check the tyres", "at the loading dock"], ["Monday", "13:00", "the mechanics", "pick up spare parts", "at the parts shop"],
    ["Tuesday", "8:30", "the drivers", "wait for Container 12", "at the port"], ["Wednesday", "10:00", "the planners", "send orders", "in the office"],
    ["Thursday", "6:00", "we (the dispatchers)", "sign the papers", "at the gate"], ["Friday", "15:00", "the customs officers", "check Container 12", "at customs"]]);
  var CZ10 = ["zákazník", "vykládat", "pneumatika", "poslat", "náhradní díl", "dostat, přijmout", "nakládat", "skladem", "přijet, dorazit", "dodat, doručit"];

window.LESSONS["dispatch-desk-2"] = {
  title: "Be or Do?",
  sub: "Dispatch Desk · Volume 2 · Is, Are, Am or Do: choosing the first word",
  level: "A1",
  topic: "English for logistics · be or do · short answers",
  minutes: "2 × 60",
  summary: "You are the dispatcher at a Parts Centre. Choose Is / Are / Am or Do to start a question, give the matching short answer, and ask four questions on the phone. Lesson 2 is Dispatch Week 2.",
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
  { label: "Lesson 1 · Be or Do?", blocks: [
    { type: "discuss", title: "1.1 Warm-up · Back to the board", intro: "Answer fast, no book. Short answers with be, every pronoun: Yes, I am. / No, you aren't. / Yes, they are.",
      teacher: "Then he spells his company name to you.",
      questions: ["Are you the dispatcher?", "Is your office big?", "Am I late?", "Are we in a meeting?", "Is your boss here today?", "Are the trucks ready?"] },
    { type: "vocab", title: "1.2 Action words · Ten new words", instr: "Read the words with your teacher. Stress: re-CEIVE · ar-RIVE · de-LI-ver. Use gestures: send (push away), receive (take), load / unload (lift on / off).", cz: "Pozor: deliver (činnost → Do) × delivered (stav → Is / Are). Doručit × je doručeno.",
      teacher: "Receive, arrive and deliver are the hard three. Say them with gestures three times, then match.",
      rows: [
        ["send", "make something go to another place", "We send orders every day.", "poslat"],
        ["receive", "get something", "I receive parts in the morning.", "dostat, přijmout"],
        ["arrive", "come to a place", "The trucks arrive at 8:00.", "přijet, dorazit"],
        ["load", "put things into a truck", "The suppliers load the trucks.", "nakládat"],
        ["unload", "take things out of a truck", "The drivers unload the trucks.", "vykládat"],
        ["deliver", "bring things to a customer", "The drivers deliver parts.", "dodat, doručit"],
        ["spare part", "a new part for a car", "We need spare parts.", "náhradní díl"],
        ["customer", "a person who buys from you", "Mr Dvořák is a customer.", "zákazník"],
        ["in stock", "here, in the warehouse, ready to sell", "The brake parts are in stock.", "skladem"],
        ["tyre", "the black rubber part of a wheel", "Pallet 7 has tyres.", "pneumatika"]] },
    { type: "match", title: "Exercise 1 · Match", level: "Easy", instr: "Cover the words box. Match English and Czech.", cz: "Zakryj slovníček. Přiřaď anglická a česká slova.",
      options: CZ10, items: ["send", "receive", "arrive", "load", "unload", "deliver", "spare part", "customer", "in stock", "tyre"].map(function (w, i) {
        return { q: w, a: [3, 5, 8, 6, 1, 9, 4, 0, 7, 2][i] }; }) },
    { type: "text", title: "1.3 The boards · Today and every day", instr: "Look for one minute. Board A = how things are today (Is / Are). Board B = what people do every day (Do).",
      teacher: "Container 12, port and delayed come back from Dispatch Week 1.",
      html: "<h4>Board A · Today</h4>" + BOARDA + "<h4>Board B · Every day (yes / no)</h4>" + BOARDB },
    { type: "choose", title: "Exercise 2 · Is, Are, Am or Do?", level: "Easy", instr: "Choose the first word of the question. Look: is there an action word?", cz: "Vyber první slovo otázky. Je ve větě činnost?",
      teacher: "Numbers 3 and 4 both have \"you\". Ask: \"Why Are in 3 and Do in 4?\" (dispatcher is not an action, work is). That is the whole lesson. If it flops, ask only: \"Action word?\" Never give the answer.",
      items: [
        { q: "___ Marek here?", o: ["Is", "Do", "Are"], a: 0 },
        { q: "___ the suppliers load trucks?", o: ["Are", "Do", "Is"], a: 1 },
        { q: "___ you the dispatcher?", o: ["Do", "Am", "Are"], a: 2 },
        { q: "___ you work here?", o: ["Are", "Is", "Do"], a: 2 },
        { q: "___ the brake parts in stock?", o: ["Do", "Are", "Is"], a: 1 },
        { q: "___ I late?", o: ["Am", "Do", "Is"], a: 0 },
        { q: "___ we unload trucks?", o: ["Are", "Do", "Am"], a: 1 },
        { q: "___ Order 6120 delivered?", o: ["Do", "Are", "Is"], a: 2 }] },
    { type: "grammar", title: "The rule · Be or Do? · Být, nebo Do?",
      teacher: "One question decides everything: \"Is there an action word?\" The first word comes back in the answer. In this volume Do only goes with I, you, we, they and many things.",
      html: tbl(["Is there an action word? · Je ve větě činnost?", "Start with · Začni"], [
        ["No: late, ready, here, in stock, the dispatcher · Ne", "Is / Are / Am"], ["Yes: work, send, receive, load · Ano", "Do"]]) +
        "<h4>The first word comes back in the answer · První slovo se vrací v odpovědi</h4>" +
        tbl(["Question", "Yes", "No"], [["Is Marek here?", "Yes, he is.", "No, he isn't."], ["Are the drivers ready?", "Yes, they are.", "No, they aren't."],
          ["Am I late?", "Yes, you are.", "No, you aren't."], ["Do you work here?", "Yes, I do.", "No, I don't."]]) +
        "<p class=\"ex\">✗ <s>Are you work here?</s> ✓ <b>Do you work here?</b> <i>Česky v otázce pomocné slovo nemáme („Pracuješ tady?“), proto student sáhne po are.</i></p>" +
        "<p class=\"ex\">✗ <s>Do you receive parts? — Yes, I'm.</s> ✓ <b>Yes, I do.</b> The first word comes back. <i>Na otázku s Do odpovídáme do / don't.</i></p>" },
    { type: "sort", title: "Exercise 3 · Be or Do — fast", level: "Easy", instr: "Say only the word after the subject: is it a Be word or a Do word? Then sort it.", cz: "Řekni jen slovo za podmětem. Je to stav (Be), nebo činnost (Do)?",
      teacher: "Out loud first, fast, mixed, twice. Answers: Be · Do · Do · Be · Be · Do · Be · Do · Be · Do.",
      cols: ["Be (Is / Are / Am)", "Do"],
      items: [["late", 0], ["send", 1], ["receive", 1], ["ready", 0], ["here", 0], ["load", 1], ["delivered", 0], ["unload", 1], ["damaged", 0], ["deliver", 1]] },
    { type: "write", title: "1.4 Short answers · Exercise 4", level: "Medium", instr: "Use the boards. Say the short answer, then write it. (Yes) or (No) tells you the answer. Example: Is Truck 3 on time? (Yes) → Yes, it is.", cz: "Po Yes plný tvar: Yes, I am. (ne Yes, I'm.)",
      teacher: "After each No, he adds the true sentence: \"No, they don't. They unload trucks.\" If it flops, point at the first word of the question: \"This word comes back.\"",
      items: [
        { q: "Is Part 55 in stock? (No)", a: ["No, it isn't."] },
        { q: "Do the suppliers load trucks? (Yes)", a: ["Yes, they do."] },
        { q: "Are Marek and Pallet 7 ready? (Yes)", a: ["Yes, they are."] },
        { q: "Do the drivers load trucks? (No)", a: ["No, they don't."] },
        { q: "Are you the dispatcher? (Yes)", a: ["Yes, I am."] },
        { q: "Do you receive parts? (Yes)", a: ["Yes, I do."] },
        { q: "Do you and your colleague unload trucks? (No)", a: ["No, we don't."] },
        { q: "Is Mr Dvořák on time? (No)", a: ["No, he isn't."] },
        { q: "Is Container 12 at the warehouse? (No)", a: ["No, it isn't."] }] },
    { type: "write", title: "Exercise 5 · isn't, aren't or don't?", level: "Medium", instr: "Write isn't, aren't or don't. After don't, the action word stays as it is: We don't receive. (not \"don't to receive\")", cz: "Po don't nic nepřidáváme, sloveso zůstává v základním tvaru.",
      teacher: "Example: Part 55 isn't in stock. Ask after: Do you work on Sunday? What don't you do at work?",
      items: [
        { q: "The drivers ____ load trucks.", a: ["don't"] }, { q: "Marek and Pallet 7 ____ late.", a: ["aren't"] },
        { q: "Mr Dvořák ____ on time.", a: ["isn't"] }, { q: "The suppliers ____ unload trucks.", a: ["don't"] },
        { q: "We ____ receive parts on Sunday.", a: ["don't"] }, { q: "The tyres ____ damaged.", a: ["aren't"] },
        { q: "You ____ in a meeting.", a: ["aren't"] }, { q: "Order 6120 ____ late.", a: ["isn't"] }] },
    { type: "story", title: "1.5 Mix and fix · Exercise 6 · Big mix", level: "Hard", instr: "Use each word once. Two words are used twice.", cz: "Každé slovo použij jednou. Dvě slova použij dvakrát.",
      teacher: "If it flops, ask \"Action word?\". If the question words are right but the answers wrong, go back to the table \"The first word comes back\". Short on time? Skip this; Find the mistake covers the same choice.",
      lines: true,
      box: ["is", "aren't", "do", "don't", "don't", "am", "isn't", "do", "am", "is", "are", "do"],
      text: "1. {1} Marek here?\n2. The tyres {2} damaged.\n3. {3} you receive parts?\n4. Do you work here? No, I {4}.\n5. We {5} unload trucks.\n6. {6} I late?\n7. Is Truck 3 late? No, it {7}.\n8. {8} the drivers deliver parts?\n9. Are you ready? Yes, I {9}.\n10. Is Truck 3 on time? Yes, it {10}.\n11. {11} the suppliers here?\n12. Do the suppliers load trucks? Yes, they {12}.",
      answers: {1: ["is"], 2: ["aren't"], 3: ["do"], 4: ["don't"], 5: ["don't"], 6: ["am"], 7: ["isn't"], 8: ["do"], 9: ["am"], 10: ["is"], 11: ["are"], 12: ["do"]} },
    { type: "write", title: "Exercise 7 · Find the mistake", level: "Hard", instr: "Right or wrong? If it's wrong, write the correct sentence. If it's right, write \"right\". Two are right.", cz: "Správně, nebo špatně? Dvě věty jsou správně.",
      teacher: "Two kinds of mistake: a Be answer to a Do question (4) and a Do answer to a Be question (6). Ask after: \"Which mistake is a Be answer to a Do question? And the other way round?\" If it flops: \"Number 1 is wrong. Why?\"",
      items: [
        { q: "Are you work here?", a: ["Do you work here?"] },
        { q: "Is Marek here? — Yes, he is.", a: ["right"] },
        { q: "Do the trucks late?", a: ["Are the trucks late?"] },
        { q: "Do you receive parts? — Yes, I'm.", a: ["Yes, I do."] },
        { q: "We don't unload trucks.", a: ["right"] },
        { q: "Are the tyres in stock? — Yes, they do.", a: ["Yes, they are."] }] },
    { type: "write", title: "1.6 Phone call · Exercise 8 · Key words to questions", level: "Hard", instr: "You get only key words. Make the question. Then call your teacher and ask. Card 1: you are a customer calling Toyota service. Card 2: you are the dispatcher calling the Parts Centre.", cz: "Z klíčových slov udělej otázku. Pak zavolej učiteli.",
      teacher: "Don't correct during the call. If a question is wrong say \"Sorry? Can you repeat that, please?\" and write it down for the end. Fix the 3 mistakes at the end; he corrects them first. Card 1 you are Toyota service: Yes, it is. · No, they aren't. · Yes, we do. · Yes, we do. Card 2 you are the Parts Centre: Yes, it is. · Yes, we do. · No, it isn't. · Yes, they do. Two students: one calls, the other has the answer card, then swap.",
      items: [
        { q: "Card 1 · my car / ready", a: ["Is my car ready?"] }, { q: "Card 1 · the tyres / in stock", a: ["Are the tyres in stock?"] },
        { q: "Card 1 · you / deliver cars", a: ["Do you deliver cars?"] }, { q: "Card 1 · you / work on Saturday", a: ["Do you work on Saturday?"] },
        { q: "Card 2 · Truck 3 / on time", a: ["Is Truck 3 on time?"] }, { q: "Card 2 · you / send parts", a: ["Do you send parts?"] },
        { q: "Card 2 · Part 55 / in stock", a: ["Is Part 55 in stock?"] }, { q: "Card 2 · the trucks / arrive every day", a: ["Do the trucks arrive every day?"] }] },
    { type: "discuss", title: "Exercise 9 · Your questions", intro: "Call your teacher. Ask three things about your teacher's job. You choose the questions. Useful phrase: \"Sorry? Can you repeat that, please?\"",
      teacher: "Fluency, not accuracy. Correct only if the meaning breaks. Ask \"Tell me more.\"",
      questions: ["Do you work on Saturday?", "Are you busy today?", "Do you send emails every day?"] }
  ]},
  { label: "Lesson 2 · Dispatch Week 2", blocks: [
    { type: "vocab", title: "2.1 The week board · New words", instr: "Read the words with your teacher. Then read the week board.", cz: "Přečti slova a pak tabulku týdne.",
      rows: [
        ["loading dock", "the place where trucks stop to load and unload", "The workers check the tyres at the loading dock.", "nakládací rampa"],
        ["parts shop", "a shop for spare parts", "The mechanics pick up parts at the parts shop.", "obchod s díly"],
        ["warehouse worker", "a person who works in the warehouse", "The warehouse workers check the tyres.", "skladník"],
        ["mechanic", "a person who repairs cars", "The mechanics pick up spare parts.", "mechanik"],
        ["planner", "a person who plans the orders", "The planners send orders.", "plánovač"],
        ["check", "look carefully: is it OK?", "We check the tyres every Monday.", "kontrolovat"],
        ["pick up", "go and take something", "They pick up the parts at 13:00.", "vyzvednout"],
        ["sign", "write your name on a paper", "We sign the papers at the gate.", "podepsat"],
        ["papers", "documents for a shipment", "The papers aren't ready.", "doklady"],
        ["on hold", "stopped, it waits", "Container 12 is on hold.", "pozastavený, čeká"]] },
    { type: "text", title: "Week board · Week 2", instr: "Read the board with your teacher. Say the day and the time for each row. Only they / we on this board (no he / she yet).",
      teacher: "Read one row as a sentence for him: \"On Monday at 7:00 the warehouse workers check the tyres at the loading dock.\" Then he reads the next row.",
      html: WEEK },
    { type: "write", title: "2.2 Questions · Exercise 10 · Short answers", level: "Medium", instr: "Look at the week board. Answer with a short answer. After No, say the true sentence. Example: Do the warehouse workers check the tyres? → Yes, they do.", cz: "První slovo otázky se vrací v odpovědi.",
      teacher: "If it flops, point at the first word: \"Do or Are?\"",
      items: [
        { q: "Do the mechanics pick up spare parts on Tuesday?", a: ["No, they don't. They pick up spare parts on Monday."] },
        { q: "Do the drivers wait for Container 12?", a: ["Yes, they do."] },
        { q: "Do the planners send orders on Wednesday?", a: ["Yes, they do."] },
        { q: "Do the customs officers check Container 12 on Monday?", a: ["No, they don't. They check it on Friday."] },
        { q: "Do you (the dispatchers) sign the papers on Thursday?", a: ["Yes, we do.", "Yes, I do."] },
        { q: "Are the drivers at the port on Tuesday?", a: ["Yes, they are."] },
        { q: "Are the planners at the loading dock?", a: ["No, they aren't. They're in the office."] },
        { q: "Is Container 12 at customs on Friday?", a: ["Yes, it is."] }] },
    { type: "write", title: "Exercise 11 · Long answers", level: "Medium", instr: "Look at the week board. Answer in a full sentence. Example: What do the mechanics pick up? → They pick up spare parts.", cz: "Najdi řádek v tabulce a odpověz celou větou.",
      teacher: "He only needs to understand the question and find the row. Days: on Monday. Times: at 6:00. Accept the short answer first, then ask \"Full sentence?\" Ask after: What do you check at work? What papers do you sign?",
      items: [
        { q: "Where do the warehouse workers check the tyres?", a: ["They check the tyres at the loading dock."] },
        { q: "What day do the planners send orders?", a: ["They send orders on Wednesday."] },
        { q: "What time do you sign the papers?", a: ["We sign the papers at 6:00.", "I sign the papers at 6:00."] },
        { q: "Where are the drivers on Tuesday?", a: ["They're at the port."] },
        { q: "What do the customs officers check?", a: ["They check Container 12."] },
        { q: "What time do the mechanics pick up spare parts?", a: ["They pick up spare parts at 13:00."] }] },
    { type: "write", title: "2.3 Find the mistake · Exercise 12 · Facts", level: "Hard", instr: "Look at the week board. Right or wrong? If it's wrong, write the true sentence (\"They don't … . They … .\"). If it's right, write \"right\". Two are right.", cz: "Porovnej věty s tabulkou. Dvě jsou správně.",
      items: [
        { q: "The mechanics pick up spare parts on Monday.", a: ["right"] },
        { q: "The planners send orders at the warehouse.", a: ["They don't send orders at the warehouse. They send orders in the office."] },
        { q: "The drivers wait for Container 12 at customs.", a: ["They don't wait at customs. They wait at the port."] },
        { q: "The warehouse workers check the tyres on Friday.", a: ["They don't check the tyres on Friday. They check them on Monday."] },
        { q: "We sign the papers at the gate.", a: ["right"] },
        { q: "The customs officers check Truck 4.", a: ["They don't check Truck 4. They check Container 12."] }] },
    { type: "write", title: "Exercise 13 · Grammar", level: "Hard", instr: "Right or wrong? If it's wrong, write the correct sentence. If it's right, write \"right\". Three are right.", cz: "Do × Are, don't + sloveso (bez „to“), první slovo se vrací. Tři věty jsou správně.",
      teacher: "If it flops, ask: \"Action word?\"",
      items: [
        { q: "Do the drivers wait at the port? — Yes, they are.", a: ["Yes, they do."] },
        { q: "The planners don't send orders on Monday.", a: ["right"] },
        { q: "Are the mechanics pick up spare parts?", a: ["Do the mechanics pick up spare parts?"] },
        { q: "We not sign the papers on Friday.", a: ["We don't sign the papers on Friday."] },
        { q: "The customs officers check Container 12 on Friday.", a: ["right"] },
        { q: "Do the warehouse workers at the loading dock?", a: ["Are the warehouse workers at the loading dock?"] },
        { q: "They don't to wait at customs.", a: ["They don't wait at customs."] },
        { q: "Are the drivers at the port? — Yes, they are.", a: ["right"] }] },
    { type: "text", title: "2.4 The call · We have a problem", instr: "Your teacher is the port and calls you with a problem. Write notes. Then say the solution and call the right person: \"Call: planners.\" Solutions use we / they + verb.",
      cz: "Učitel je přístav a volá ti s problémem. Piš si poznámky. Pak řekni řešení.",
      teacher: "Say the problem twice. Point to the solution box. Don't correct during the calls. 1. \"Hello, this is the port. Container 12 is on hold. The papers aren't ready.\" → \"OK. We send the papers today.\" → Call: planners. 2. \"The drivers don't have the right parts. They have tyres. You need brake parts.\" → \"Sorry. We send brake parts on Tuesday.\" → Call: warehouse workers. 3. \"The loading dock closes at 15:00 on Friday. Container 12 comes to the dock after the customs check. The customs officers check it at 15:00.\" → \"OK. Please check Container 12 at 14:00.\" → Call: customs.",
      html: "<h4>Useful phrases</h4>" + tbl(["", "", ""], [["We send … today / on … .", "Please check … at … .", "We don't need … ."], ["Do you have … ?", "Please wait for … .", "Thank you. Goodbye."]]) },
    { type: "write", title: "Exercise 14 · My notes", level: "Hard", instr: "Problem · solution · I call. (Model answers.)", cz: "Problém · řešení · komu volám.",
      items: [
        { q: "Call 1", a: ["Container 12 is on hold. We send the papers today. (Call: planners.)"] },
        { q: "Call 2", a: ["They have the wrong parts. We send brake parts on Tuesday. (Call: warehouse workers.)"] },
        { q: "Call 3", a: ["The dock closes at 15:00. Please check Container 12 at 14:00. (Call: customs.)"] }] },
    { type: "discuss", title: "Payoff · Your real week", intro: "Tell your teacher what you and your team do on Monday, Wednesday and Friday. Start with: \"On Monday we … . On Wednesday I … .\" Example: On Monday we check the orders. On Wednesday I send emails to the suppliers. On Friday we don't work in the afternoon.",
      questions: ["What do you check at work?", "What papers do you sign?", "Do you work on Friday afternoon?"] },
    { type: "write", title: "Take-home · Six questions about your work", level: "Medium", instr: "Write six questions about your real work: three with Is / Are / Am and three with Do. Then write your true short answer. (Models below.)", cz: "Šest otázek o tvé práci: tři s Is / Are / Am a tři s Do.",
      items: [
        { q: "Question 1 (Be)", a: ["Are you the dispatcher? — Yes, I am."] }, { q: "Question 2 (Be)", a: ["Is your office big? — No, it isn't."] },
        { q: "Question 3 (Be)", a: ["Are the trucks new? — Yes, they are."] }, { q: "Question 4 (Do)", a: ["Do you send orders? — Yes, I do."] },
        { q: "Question 5 (Do)", a: ["Do you load trucks? — No, I don't."] }, { q: "Question 6 (Do)", a: ["Do you work on Saturday? — No, I don't."] }] }
  ]}
  ]
};
})();
