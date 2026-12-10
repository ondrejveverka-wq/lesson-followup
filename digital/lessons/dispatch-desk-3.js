/* Dispatch Desk · Volume 3 · Does she drive trucks? (A1, English for logistics). Content from Ondřej's Volume 3 content file. Same design as Volume 1. */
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

  var BOARDA = tbl(["", "Mon – Fri", "Saturday", "Sunday"], [["Showroom (sales)", "8:00 – 18:00", "8:00 – 12:00", "closed"], ["Service", "7:00 – 18:00", "8:00 – 12:00", "closed"], ["Used cars", "8:00 – 18:00", "closed", "closed"], ["NonStop help", "every night, 18:00 – 7:00", "", ""]]);
  var BT = tbl(["Name", "Job", "Today"], [["Petra", "driver", "in the truck · on time"], ["Marek", "driver", "at home · ill"], ["Jan", "dispatcher at Euro Trans", "in the office"], ["Mrs Králová", "manager at Toyota", "in a meeting"], ["Tomáš", "forklift driver", "at Gate 3"]]);
  var BE = tbl(["", "drive trucks", "load trucks", "answer the phone", "write emails", "work on Saturday"], [["Petra", "yes", "yes", "no", "no", "no"], ["Marek", "yes", "yes", "no", "no", "yes"], ["Jan", "no", "no", "yes", "yes", "yes"], ["Mrs Králová", "no", "no", "yes", "yes", "no"], ["Tomáš", "no", "yes", "no", "no", "yes"], ["You (the dispatcher)", "no", "no", "yes", "yes", "no"]]);
  var WEEK = tbl(["Day", "Time", "Who", "Job", "Every week"], [["Monday", "6:00", "Lukáš", "train driver", "brings new cars to the car terminal"], ["Tuesday", "7:30", "Mrs Holá", "receptionist", "answers the phone at the showroom"], ["Wednesday", "22:00", "Mr Bek", "security guard", "checks the gates at night"], ["Thursday", "9:00", "Zuzana", "truck driver", "takes new cars to Prague"], ["Friday", "14:00", "Mrs Králová", "manager", "checks the car terminal"]]);
  var STORY = "It is 31 October. It is Halloween. It is 22:00 and it is dark. Petra is a driver. She drives Truck 5. She doesn't like Halloween. She doesn't watch scary films, and she doesn't like dark warehouses. Tonight Petra brings brake parts to the Toyota warehouse. Gate 1 is closed, so she uses Gate 3. The warehouse is very quiet. The lights aren't on. Nobody is here. Petra unloads the pallets. Then she stops. There is a big box next to the door. It isn't on her list. \"Is this box for Toyota?\" she asks. Nobody answers. The box has a face: two big eyes and a big smile. There is a light in the eyes. It is orange. Petra calls Jan. \"Jan, there is a box at Gate 3. It has a face. Does it have an order number?\" \"No, it doesn't,\" Jan says. \"I don't send boxes with faces.\" \"Is it from the Parts Centre?\" \"No, it isn't. Petra… does the face move?\" Petra looks. The face doesn't move. But the light in the eyes moves. Petra opens the box. Inside, there is a big orange pumpkin. It has a face, and there is a candle in it. Next to the pumpkin there is a card: \"Happy Halloween, Petra! From Marek.\" Petra laughs. Marek isn't ill tonight. He isn't at home. He is behind the forklift! \"Do you like it?\" Marek asks. \"No, I don't,\" Petra says. Then she smiles. \"OK. Yes, I do. A little.\"";

window.LESSONS["dispatch-desk-3"] = {
  title: "Does she drive trucks?",
  sub: "Dispatch Desk · Volume 3 · he, she, it: does, doesn't and the whole present simple",
  level: "A1",
  topic: "English for logistics · present simple · he / she / it",
  minutes: "2 × 60 + bonus",
  summary: "You work with Petra, Marek, Jan and Mrs Králová. Say what colleagues do every day (She drives trucks. He doesn't write emails.), ask Does…? questions, call a car dealership about opening hours, then run Dispatch Week 3. Bonus: a Halloween story.",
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

  { label: "Lesson 1 · Does she drive trucks?", blocks: [
    { type: "discuss", title: "1.1 Warm-up · Be or Do?", intro: "Answer fast, no book, with the right short answer.", teacher: "Retrieval of Volume 2.",
      questions: ["Do you send orders?", "Are you busy today?", "Do the drivers load trucks?", "Is your office open on Saturday?", "Do you and your boss work on Sunday?", "Am I late?"] },
    V("1.2 Words · The words of the boards", "Read the words with your teacher. Gestures: open (hands apart), start (point to a watch), finish (cross your hands), answer the phone (hand to your ear). In \"write\" the W is silent.", "open má dva významy: The service is open. = Je otevřeno (stav → Is). The service opens at 7:00. = Otevírá v 7:00 (činnost → Does).", [
      ["open", "start work for the day", "The service opens at 7:00.", "otevírat"], ["start", "begin", "The drivers start at 6:00.", "začínat"],
      ["finish", "stop, it is the end", "The showroom finishes at 18:00.", "končit"], ["answer the phone", "talk when the phone rings", "Jan answers the phone.", "brát telefon"],
      ["write", "make words with a pen or computer", "Mrs Králová writes emails.", "psát"], ["showroom", "a shop where you see and buy cars", "The showroom is closed on Sunday.", "autosalon"],
      ["service", "a place where they repair cars", "The service opens at 7:00.", "servis"], ["used car", "a car that is not new", "Do you sell used cars?", "ojetý vůz"],
      ["every day", "on Monday, Tuesday, Wednesday…", "Petra drives every day.", "každý den"]]),
    M("Exercise 1 · Match", "Cover the words box. Match English and Czech.", "Zakryj slovníček. Přiřaď anglická a česká slova.", [["open", "otevírat"], ["start", "začínat"], ["finish", "končit"], ["answer the phone", "brát telefon"], ["write", "psát"], ["showroom", "autosalon"], ["service", "servis"], ["used car", "ojetý vůz"], ["every day", "každý den"]]),
    { type: "text", title: "1.3 The boards · Toyota Pardubice and the team", instr: "Look for one minute. Who is ill today? Who answers the phone?", teacher: "Board A shows the real opening hours of Toyota Pardubice (their website, October 2026). The people and their every-day facts are invented. Tomáš comes back from Dispatch Week 1.",
      html: "<h4>Board A · Toyota Pardubice</h4>" + BOARDA + "<h4>Board B · The people · Today</h4>" + BT + "<h4>Board B · The people · Every day</h4>" + BE },
    W("1.4 He, she, it · Exercise 2 · Write the right form", "Easy", "Write the word in brackets in the right form. Example: Petra ___ (drive) trucks. → drives", "Česky se tvar mění u každé osoby, anglicky jen u he / she / it.", [
      ["The service ____ (open) at 7:00.", "opens"], ["The drivers ____ (load) trucks.", "load"], ["Jan ____ (answer) the phone.", "answers"], ["Mrs Králová ____ (be) in a meeting.", "is"],
      ["The showroom ____ (finish) at 18:00.", "finishes"], ["I ____ (be) the dispatcher.", "am"], ["Petra and Marek ____ (be) drivers.", "are"],
      ["Mrs Králová ____ (write) emails every day.", "writes"], ["Jan ____ (go) to the office every day.", "goes"], ["The drivers ____ (start) at 6:00.", "start"]],
      "Before the exercise say: \"I drive. Petra drives. The drivers drive.\" Ask: \"What is different?\" Watch out: -s on plurals (the drivers loads) and no -s on he / she / it. If it flops ask: \"One person or many?\""),
    { type: "grammar", title: "The rule · Present simple · Přítomný čas prostý", teacher: "He / she / it has the -s once: drives, doesn't drive, Does she drive? Never twice. In a positive sentence the -s is on the verb; in a negative or question it moves to does.",
      html: tbl(["", "+", "–", "?", "Short answers"], [["I, you, we, they", "They drive.", "They don't drive.", "Do they drive?", "Yes, they do. / No, they don't."], ["he, she, it", "She drives.", "She doesn't drive.", "Does she drive?", "Yes, she does. / No, she doesn't."]]) +
        "<h4>Spelling · Pravopis</h4>" + tbl(["", "", "", "", ""], [["finish → finishes", "go → goes", "do → does", "watch → watches", "have → has"]]) +
        "<h4>The first word · První slovo otázky</h4>" + tbl(["No action word (late, ready, ill, in a meeting)", "Action word (drive, work, open at 7:00)"], [["Am I…? · Is she…? · Are they…?", "Do you…? · Do they…? · Does she…?"]]) +
        "<p class=\"ex\">✗ <s>Does she works?</s> ✓ <b>Does she work?</b> The -s is on does. <i>Čeština dává osobu na každé sloveso, angličtina jen jednou.</i></p>" },
    C("Exercise 3 · isn't, aren't, am not, don't or doesn't?", "Medium", "Choose the right negative. After doesn't / don't there is no -s and no \"to\": She doesn't work.", "Po doesn't / don't sloveso zůstává základní.", [
      ["Petra ____ answer the phone.", ["doesn't", "don't", "isn't"], 0], ["Marek ____ at work today.", ["doesn't", "isn't", "aren't"], 1], ["The drivers ____ write emails.", ["don't", "doesn't", "aren't"], 0],
      ["The showroom ____ open on Sunday. (closed)", ["doesn't", "isn't", "am not"], 1], ["I ____ late.", ["isn't", "don't", "am not"], 2], ["Petra and Marek ____ in the office.", ["aren't", "don't", "isn't"], 0],
      ["You ____ load trucks.", ["doesn't", "don't", "aren't"], 1], ["Mrs Králová ____ work on Saturday.", ["isn't", "doesn't", "don't"], 1]],
      "Trap: \"The service isn't open on Sunday\" (status) and \"The service doesn't open on Sunday\" (action) are both right. Ask: \"Is 5 the same as 4?\" Let him find that both work."),
    C("1.5 Questions · Exercise 4 · Am, Is, Are, Do or Does?", "Hard", "Choose the first word. Say it, then choose.", "Je tu činnost? Jedna osoba, nebo více?", [
      ["___ Petra in the truck?", ["Is", "Does", "Are"], 0], ["___ Petra drive trucks?", ["Is", "Does", "Do"], 1], ["___ the drivers load trucks?", ["Are", "Does", "Do"], 2],
      ["___ the service open at 7:00?", ["Is", "Does", "Do"], 1], ["___ the showroom open on Sunday?", ["Does", "Is", "Do"], 1], ["___ you the dispatcher?", ["Are", "Do", "Am"], 0],
      ["___ you write emails?", ["Are", "Do", "Does"], 1], ["___ Jan work on Saturday?", ["Is", "Do", "Does"], 2], ["___ I late?", ["Am", "Is", "Do"], 0],
      ["___ Mrs Králová in a meeting?", ["Does", "Is", "Are"], 1], ["___ Petra and Marek drivers?", ["Do", "Is", "Are"], 2], ["___ Marek ill today?", ["Does", "Are", "Is"], 2]],
      "Oral warm-up: say a subject + one word, he says the first word: Petra / late → Is · Petra / drive → Does · the drivers / ready → Are · the drivers / load → Do · I / late → Am · Jan / answer → Does. Key pairs: 1 and 2; 4 and 5. Ask afterwards: \"Why Does in 4 and Is in 5?\""),
    W("Exercise 5 · Short answers", "Medium", "Use the boards. Say the short answer, then write it. (Yes) or (No) tells you the answer. Example: Does Petra drive trucks? (Yes) → Yes, she does.", "Na otázku s Is odpovídáme is, na otázku s Does odpovídáme does.", [
      ["Is Petra on time? (Yes)", "Yes, she is."], ["Does Jan load trucks? (No)", "No, he doesn't."], ["Is Marek at work today? (No)", "No, he isn't."], ["Does the service open at 7:00? (Yes)", "Yes, it does."],
      ["Is the showroom open on Sunday? (No)", "No, it isn't."], ["Do Petra and Marek load trucks? (Yes)", "Yes, they do."], ["Are you the dispatcher? (Yes)", "Yes, I am."], ["Do you drive trucks? (No)", "No, I don't."],
      ["Does Mrs Králová work on Saturday? (No)", "No, she doesn't."], ["Does Marek work on Saturday? (Yes)", "Yes, he does."], ["Does Tomáš drive trucks? (No)", "No, he doesn't. He loads trucks."]],
      "After each No, he adds the true sentence: \"No, he isn't. He's at home. He's ill.\" Then ask: Does your company work on Saturday? Does your boss answer the phone?"),
    W("1.6 Mix and fix · Exercise 6 · Correct me", "Medium", "Each sentence about the boards is wrong. Say No + the true sentence. Then write it. Example: Petra answers the phone. → No, she doesn't. She drives trucks.", "Řekni No + pravdivou větu.", [
      ["The service opens at 8:00 on Monday.", "No, it doesn't. It opens at 7:00."], ["Marek is at work today.", "No, he isn't. He's at home. He's ill."], ["Jan and Mrs Králová load trucks.", "No, they don't. They answer the phone."],
      ["The showroom is open on Sunday.", "No, it isn't. It's closed."], ["Mrs Králová works on Saturday.", "No, she doesn't."], ["You drive trucks.", "No, I don't. I answer the phone."]],
      "Two sentences every time. Then swap: he says three sentences, one of them wrong. Correct at once."),
    W("Exercise 7 · Find the mistake", "Hard", "Right or wrong? If it's wrong, write the correct sentence. If it's right, write \"right\". Two are right.", "Typické chyby: -s dvakrát, don't u he / she, chybí pomocné sloveso, is místo does.", [
      ["Does Petra drives trucks?", "Does Petra drive trucks?"], ["Jan don't load trucks.", "Jan doesn't load trucks."], ["Marek not work today.", "Marek doesn't work today."], ["Does the showroom open on Sunday?", "right"],
      ["Is the service opens at 7:00?", "Does the service open at 7:00?"], ["Mrs Králová write emails.", "Mrs Králová writes emails."], ["Are the drivers load trucks?", "Do the drivers load trucks?"],
      ["Is Petra on time? — Yes, she does.", "Yes, she is."], ["The drivers don't write emails.", "right"], ["She doesn't works on Saturday.", "She doesn't work on Saturday."]],
      "Item 4 is right (the answer is No, but the question is good English). 1 and 10: -s twice. 2: don't with he / she. 3: no helper word. 5 and 7: is / are instead of does / do. Typical Czech mistakes: \"He don't work.\" → He doesn't work. \"Is he work?\" → Does he work? (česky v otázce pomocné sloveso nemáme, tak se sahá po is)."),
    W("1.7 Phone calls · Exercise 8 · Key words to questions", "Hard", "Make the question from the key words. Then call your teacher. Card 1: you are a customer calling Toyota Pardubice (Board A). Card 2: you are the dispatcher at Toyota calling Eva at Euro Trans (Board B).", "Z klíčových slov udělej otázku.", [
      ["Card 1 · the service / open on Saturday", "Does the service open on Saturday?"], ["Card 1 · the showroom / open on Sunday", ["Is the showroom open on Sunday?", "Does the showroom open on Sunday?"]],
      ["Card 1 · what time / the service / start on Monday", "What time does the service start on Monday?"], ["Card 1 · you / have a NonStop number", "Do you have a NonStop number?"],
      ["Card 1 · the NonStop help / work at night", "Does the NonStop help work at night?"], ["Card 2 · Marek / at work today", "Is Marek at work today?"],
      ["Card 2 · Petra / work on Saturday", "Does Petra work on Saturday?"], ["Card 2 · the drivers / load the trucks", "Do the drivers load the trucks?"],
      ["Card 2 · Jan / in the office", "Is Jan in the office?"], ["Card 2 · Jan / answer the phone", "Does Jan answer the phone?"]],
      "Don't correct during the call. If a question is wrong say \"Sorry? Can you repeat that, please?\" and write it down; fix 3 mistakes at the end. You as Toyota reception: Yes, it does. From 8:00 to 12:00. · No, it isn't. It's closed. · At 7:00. · Yes, we do. It's 800 101 007. · Yes, it does. From 18:00 to 7:00. You as Eva: No, he isn't. He's ill. · No, she doesn't. · Yes, they do. · Yes, he is. · Yes, he does."),
    { type: "discuss", title: "Exercise 9 · Your colleague", intro: "Think of one real colleague. Tell your teacher three things he or she does at work, and one thing he or she doesn't do. Start with: \"My colleague … is a … . She / He …\" Example: My colleague Jana is a manager. She works in the office. She answers the phone and she writes emails. She doesn't drive trucks.",
      teacher: "Fluency, not accuracy. Correct only if the meaning breaks. Ask \"Tell me more.\"", questions: ["Does your colleague start early?", "Does he or she work on Saturday?", "What doesn't he or she do?"] },
    V("1.8 Bonus · The Box at Gate 3 · Words", "Optional Halloween story with the same people. Read the words first.", "Volitelný příběh na Halloween se stejnými lidmi.", [
      ["dark", "no light", "It is 22:00 and it is dark.", "tma, tmavý"], ["scary", "it makes you afraid", "She doesn't watch scary films.", "strašidelný"], ["quiet", "no noise", "The warehouse is very quiet.", "tichý"],
      ["face", "eyes, nose and mouth", "The box has a face.", "obličej"], ["pumpkin", "a big orange vegetable", "There is a pumpkin in the box.", "dýně"], ["candle", "it gives a small light", "There is a candle in it.", "svíčka"],
      ["move", "go from one place to another", "The face doesn't move.", "hýbat se"], ["laugh", "make a happy \"ha ha\" sound", "Petra laughs.", "smát se"], ["behind", "at the back of", "He is behind the forklift.", "za"],
      ["forklift", "a small machine that lifts pallets", "Marek is behind the forklift.", "vysokozdvižný vozík"]]),
    { type: "listen", title: "Exercise 10 · Listen: The Box at Gate 3", audio: "halloween.m4a", instr: "It's Halloween at the Toyota warehouse. Listen. What is in the box? Then answer the questions below.", cz: "Poslouchej příběh. Co je v krabici?",
      teacher: "First listening: only listen, no text. If it flops play it again and stop after each paragraph. No sound? Read the story aloud yourself, slowly, once.", text: STORY },
    W("Exercise 10 · Answer", "Medium", "Answer with a short answer: Yes, she does. / No, it isn't…", "Odpověz krátce.", [
      ["Does Petra like Halloween?", "No, she doesn't."], ["Is the warehouse quiet?", "Yes, it is."], ["Does Petra use Gate 1?", "No, she doesn't. She uses Gate 3."],
      ["Does the box have an order number?", "No, it doesn't."], ["Is Marek ill tonight?", "No, he isn't."], ["Does Petra like the pumpkin?", "Yes, she does. A little!"]]),
    { type: "text", title: "Exercise 11 · Read the story", instr: "Read the story aloud once. Then answer the questions below.", html: "<p>" + STORY.replace(/ (?=Petra is a driver|Tonight|Petra unloads|The box has|Petra calls|Petra looks|Petra opens|Petra laughs)/g, "</p><p>") + "</p>" +
      "<p class=\"ex\"><b>Did you know?</b> A pumpkin with a face and a candle is a jack-o'-lantern. The first jack-o'-lanterns are from Ireland, and they aren't pumpkins. They are turnips (tuřín)! Pumpkins come from America.</p>" },
    W("Exercise 11 · Questions", "Medium", "Answer the questions. Short answers are OK: At 22:00.", "Krátké odpovědi stačí.", [
      ["What time is it?", "It's 22:00."], ["What does Petra drive?", "She drives Truck 5."], ["What does Petra bring to the warehouse?", "She brings brake parts."], ["Which gate does she use?", "She uses Gate 3."],
      ["Where is the box?", "It's next to the door."], ["Who does Petra call?", "She calls Jan."], ["What is in the box?", "A pumpkin with a face and a candle."], ["Who is behind the forklift?", "Marek is behind the forklift."]],
      "Finish with free talk, don't correct small mistakes: Do you like Halloween? Do you have a pumpkin at home? Do you watch scary films?"),
    W("Exercise 12 · Make it true", "Hard", "The sentence is wrong. Write the negative and the true sentence. Example: Petra likes Halloween. → She doesn't like Halloween.", "Napiš zápor a pravdivou větu.", [
      ["Petra watches scary films.", "She doesn't watch scary films."], ["Petra drives Truck 3.", "She doesn't drive Truck 3. She drives Truck 5."], ["Petra brings tyres.", "She doesn't bring tyres. She brings brake parts."],
      ["Gate 3 is closed.", "Gate 3 isn't closed. Gate 1 is closed."], ["The lights are on.", "The lights aren't on."], ["The box is from the Parts Centre.", "It isn't from the Parts Centre. It's from Marek."],
      ["Jan sends boxes with faces.", "Jan doesn't send boxes with faces."], ["The face moves.", "The face doesn't move. The light moves."], ["Marek is at home.", "Marek isn't at home. He's behind the forklift."]]),
  ]},
  { label: "Lesson 2 · Dispatch Week 3", blocks: [
    V("2.1 The week board · New words", "Read the words with your teacher. Then read the week board: day, time, who, job, what he or she does.", "Přečti slova a pak tabulku týdne.", [
      ["car terminal", "a big place where new cars wait", "Lukáš brings new cars to the car terminal.", "terminál pro auta"], ["train driver", "a person who drives a train", "Lukáš is a train driver.", "strojvedoucí"],
      ["security guard", "a person who protects a building", "Mr Bek is a security guard.", "strážný, ostraha"], ["receptionist", "a person who answers the phone at the front desk", "Mrs Holá is a receptionist.", "recepční"],
      ["bring", "carry something to a place", "Lukáš brings new cars.", "přivézt"], ["take", "carry something to another place", "Zuzana takes the cars to Prague.", "odvézt"],
      ["at night", "when it is dark, after 22:00", "Mr Bek works at night.", "v noci"], ["cancelled", "it doesn't happen", "Train 3 is cancelled.", "zrušený"]]),
    { type: "text", title: "Week board · Week 3", instr: "Read the board with your teacher. Say each row as a sentence: \"On Monday at 6:00, Lukáš …\"", teacher: "The \"Every week\" column already has the -s. If it flops read Lukáš's row for him, then he reads the next one.", html: WEEK },
    W("2.2 Questions · Exercise 13 · Short answers", "Medium", "Look at the week board. Answer with a short answer. After No, say the true sentence. Example: Does Lukáš bring new cars on Monday? → Yes, he does.", "Na Does odpovídáme does.", [
      ["Does Mrs Holá answer the phone at the port?", "No, she doesn't. She answers the phone at the showroom."], ["Does Mr Bek work at night?", "Yes, he does."], ["Is Mr Bek a receptionist?", "No, he isn't. He's a security guard."],
      ["Does Zuzana take the cars to Brno?", "No, she doesn't. She takes them to Prague."], ["Does Mrs Králová check the car terminal on Friday?", "Yes, she does."], ["Is Lukáš a train driver?", "Yes, he is."],
      ["Do Lukáš and Zuzana drive?", "Yes, they do."], ["Does Mrs Holá check the gates?", "No, she doesn't. Mr Bek checks the gates."]], "If it flops ask: \"One person or many? Action word?\""),
    W("Exercise 14 · Long answers", "Medium", "Look at the week board. Answer in a full sentence. Example: What does Lukáš bring? → He brings new cars.", "Celá věta s -s.", [
      ["What time does Mr Bek check the gates?", "He checks the gates at 22:00."], ["Where does Zuzana take the cars?", "She takes them to Prague."], ["Who answers the phone at the showroom?", "Mrs Holá answers the phone at the showroom."],
      ["What day does Mrs Králová check the car terminal?", "She checks it on Friday."], ["What is Mr Bek's job?", "He's a security guard."], ["What time does Lukáš bring the new cars?", "He brings them at 6:00."]],
      "Accept the short answer first, then ask \"Full sentence?\" Ask after: Who answers the phone at your company? Who works at night?"),
    W("2.3 Find the mistake · Exercise 15 · Facts", "Hard", "Look at the week board. Right or wrong? If it's wrong, write the true sentence (\"He doesn't … . He …\"). If it's right, write \"right\". Two are right.", "Dvě věty jsou správně.", [
      ["Lukáš brings new cars on Tuesday.", "He doesn't bring them on Tuesday. He brings them on Monday."], ["Mrs Holá is a receptionist.", "right"], ["Mr Bek checks the gates in the morning.", "He doesn't check them in the morning. He checks them at night."],
      ["Zuzana takes new cars to Prague.", "right"], ["Mrs Králová checks the port.", "She doesn't check the port. She checks the car terminal."], ["Lukáš is a truck driver.", "He isn't a truck driver. He's a train driver."]]),
    W("Exercise 16 · Grammar", "Hard", "Right or wrong? If it's wrong, write the correct sentence. If it's right, write \"right\". Three are right.", "-s je jen jednou: brings / doesn't bring / Does he bring? Is × Does.", [
      ["Lukáš bring new cars.", "Lukáš brings new cars."], ["Does Mr Bek works at night?", "Does Mr Bek work at night?"], ["Mrs Holá doesn't drive trucks.", "right"], ["Zuzana don't work at night.", "Zuzana doesn't work at night."],
      ["Is Mrs Králová check the car terminal?", "Does Mrs Králová check the car terminal?"], ["Mr Bek is a security guard.", "right"], ["Does Lukáš a train driver?", "Is Lukáš a train driver?"], ["Does Zuzana take the cars to Prague? — Yes, she does.", "right"]],
      "If it flops ask: \"Where is the -s?\""),
    { type: "text", title: "2.4 The call · We have a problem", instr: "Your teacher is the car terminal and calls you with a problem. Write notes. Then say the solution and call the right person: \"Call: showroom.\" Solutions use he / she + -s.", cz: "Učitel je terminál a volá ti s problémem. Piš si poznámky, pak řekni řešení.",
      teacher: "Say the problem twice. Don't correct during the calls. 1. \"Hello, this is the car terminal. Train 3 is cancelled today. Lukáš doesn't bring the new cars.\" → \"OK. Lukáš brings them tomorrow.\" → Call: showroom (Mrs Holá). 2. \"Mr Bek is ill. He doesn't work tonight. Nobody checks the gates.\" → \"OK. Pavel works tonight. He checks the gates.\" → Call: Pavel. \"Do you work tonight?\" 3. \"Zuzana's truck is damaged. She doesn't drive to Prague today.\" → \"OK. She takes Truck 9 today.\" → Call: Zuzana.",
      html: "<h4>Useful phrases</h4>" + tbl(["", "", ""], [["… brings / takes … tomorrow.", "… works tonight.", "She / He takes Truck … ."], ["Do you work tonight?", "Please … .", "Thank you. Goodbye."]]) },
    W("Exercise 17 · My notes", "Hard", "Problem · solution · I call. (Model answers. Any solution that works and uses he / she + -s correctly is fine.)", "Problém · řešení · komu volám.", [
      ["Call 1", "Train 3 is cancelled. Lukáš brings the cars tomorrow. (Call: showroom.)"], ["Call 2", "Mr Bek is ill. Pavel works tonight. (Call: Pavel.)"], ["Call 3", "Zuzana's truck is damaged. She takes Truck 9. (Call: Zuzana.)"]]),
    { type: "discuss", title: "Payoff · Your real week", intro: "Tell your teacher about two colleagues: what they do on Monday and on Friday. Start with: \"On Monday my boss … . On Friday … .\" Example: On Monday my boss checks the orders. On Friday Jana doesn't work. She goes home at 12:00.",
      questions: ["What does your boss do on Monday?", "Who doesn't work on Friday?"] },
    W("Take-home · One real colleague", "Medium", "Write about one real colleague: three true sentences, three negatives (isn't / doesn't) and two questions. Model answers below.", "Napiš o jednom kolegovi.", [
      ["Three true sentences", "He works in the warehouse. He loads trucks. He starts at 6:00."], ["Three negatives", "He isn't the manager. He doesn't write emails. He doesn't work on Sunday."], ["Two questions", "Do you like your job? Are you busy today?"]])
  ]}
  ]
};
})();
