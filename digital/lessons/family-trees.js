/* Family Trees (A0–A1): his · her · their and Homer's wife. Content from Ondřej's Student Pack and Teacher Plan (docx).
   Design: the pack's blue, rust and warm grey. The trees are drawn as name trees here (the pack's tree pictures come from the web, so they are not published). */
(function () {
  function p(name, note) { return "<span class=\"fp\"><b>" + name + "</b>" + (note ? "<small>" + note + "</small>" : "") + "</span>"; }
  function row(items) { return "<div class=\"frow\">" + items.join("") + "</div>"; }
  function tree(rows) { return "<div class=\"ftree\">" + rows.join("<div class=\"fline\"></div>") + "</div>"; }
  function slip(start, qa) {
    return "<div class=\"dyk\"><b>Speaking slip</b>👉 Start like this: \"" + start + "\"<ul>" + qa.map(function (x) { return "<li>" + x[0] + " → <i>\"" + x[1] + "\"</i></li>"; }).join("") + "</ul></div>";
  }
  var HHT = ["his", "her", "their"];
  function gaps(title, items) {
    return { type: "choose", title: title, level: "Easy", instr: "Choose the right word: his, her or their.", cz: "Vyber správné slovo: his (jeho), her (její), nebo their (jejich).",
      items: items.map(function (x) { return { q: x[0], o: x[2] || HHT, a: (x[2] || HHT).indexOf(x[1]), f: x[3] }; }) };
  }
  function treeBlock(n, title, cz, html, start, qa) {
    return { type: "text", title: "Tree " + n + " · " + title, instr: cz, html: tree(html) + slip(start, qa),
      teacher: "Three minutes to read the tree silently, then ask the slip questions. Once a tree is warm, let other students ask about it too. \"Homer is her wife\": don't give the answer. Point at Homer and ask \"Man or woman?\"" };
  }
  window.LESSONS = window.LESSONS || {};
  window.LESSONS["family-trees"] = {
    title: "Family Trees",
    sub: "Kdo je čí: his · her · their and Homer's wife",
    level: "A0–A1",
    topic: "Family words · his / her / their · Saxon 's · 7 famous families",
    minutes: "60–90",
    summary: "Seven famous family trees, from the Simpsons to the Kardashians. Learn the family words and say who is whose without mixing up his and her.",
    cover: "cover.jpg",
    theme: {
      fonts: "",
      hf: "Georgia, 'Times New Roman', serif", bf: "Arial, Helvetica, sans-serif",
      ink: "#1E1E1E", ink2: "#2B5EA6", muted: "#6B6355",
      accent: "#2B5EA6", gold: "#A8791C", warm: "#B0512B",
      page: "#F7F5F1", card: "#FFFFFF", soft: "#F3F0EA", soft2: "#EAF0F8", line: "#DDD7CC",
      th: "#2B5EA6", thInk: "#FFFFFF",
      hero: "linear-gradient(180deg,#2B5EA6 0 12px,#FFFFFF 12px)", heroInk: "#2B5EA6", heroEyebrow: "#B0512B", heroLight: true, bar: "#2B5EA6"
    },
    bundle: null,
    parts: [
    { label: "The words and the rule", blocks: [
      { type: "vocab", title: "1 · Slovníček · Vocabulary", instr: "Šestnáct slov. ★ = tohle slovo musíš umět zpaměti.",
        teacher: "Pre-teach on the board. Draw one male icon and one female icon, then set up HIS against HER. Whole class repeats aloud, twice. Do not add words outside the tree cards.",
        rows: [
          ["★ father / dad", "", "My father is a teacher.", "táta"], ["★ mother / mum", "", "Her mother is at home.", "máma"], ["parents", "", "Their parents are here.", "rodiče"],
          ["★ son", "", "He is my son.", "syn"], ["★ daughter", "", "She is his daughter.", "dcera"], ["children / kids", "", "They have three children.", "děti"],
          ["★ brother", "", "This is her brother.", "bratr"], ["★ sister", "", "His sister is ten.", "sestra"],
          ["★ husband", "", "Her husband is Homer.", "manžel"], ["★ wife", "", "His wife is Marge.", "manželka"],
          ["grandfather", "", "My grandfather is old.", "dědeček"], ["grandmother", "", "His grandmother lives here.", "babička"],
          ["uncle", "", "Fester is her uncle.", "strýc"], ["aunt", "", "She is my aunt.", "teta"], ["cousin", "", "He is my cousin.", "bratranec / sestřenice"], ["twins", "", "Fred and George are twins.", "dvojčata"]] },
      { type: "grammar", title: "2 · The Owner Rule · Kdo vlastní, ten rozhoduje",
        teacher: "Czech marks gender on the noun (manželka is feminine), so A0 adults say \"Homer is her wife\". English marks it on the owner. Every correction goes back to one sentence: kdo vlastní, ten rozhoduje.",
        html: "<table><thead><tr><th>Owner</th><th>Word</th><th>Example</th></tr></thead><tbody><tr><td>Muž (a man)</td><td><b>HIS</b></td><td>Homer → <i>his wife is Marge</i> · his son · his sister</td></tr><tr><td>Žena (a woman)</td><td><b>HER</b></td><td>Marge → <i>her husband is Homer</i> · her daughter · her brother</td></tr><tr><td>Více lidí (two or more)</td><td><b>THEIR</b></td><td>Homer and Marge → <i>their son is Bart</i> · their parents</td></tr><tr><td>Jméno + 'S</td><td><b>'S</b></td><td><i>Homer's wife</i> = Homerova manželka · <i>Bart's sister</i> = Bartova sestra</td></tr></tbody></table><table><thead><tr><th>Česky to svádí říct</th><th>Správně</th></tr></thead><tbody><tr><td class=\"bad\">Homer is her wife.</td><td>Marge is <b>his</b> wife. (rozhoduje Homer, muž, ne slovo za tím)</td></tr></tbody></table>" },
      { type: "grammar", title: "3 · Question bank · Na co se ptáme",
        html: "<table><thead><tr><th>Otázka</th><th>Česky</th><th>Odpověď</th></tr></thead><tbody><tr><td>Who is this?</td><td>Kdo je toto?</td><td>\"This is Bart.\"</td></tr><tr><td>Who is the father of…?</td><td>Kdo je táta…?</td><td>\"Homer is his father.\"</td></tr><tr><td>Who is the mother of…?</td><td>Kdo je máma…?</td><td>\"Marge is her mother.\"</td></tr><tr><td>Who is the sister of…?</td><td>Kdo je sestra…?</td><td>\"Lisa is his sister.\"</td></tr><tr><td>Who is the brother of…?</td><td>Kdo je bratr…?</td><td>\"Bart is her brother.\"</td></tr></tbody></table>",
        teacher: "Drill three formulas before the trees and leave them on the board: Who is this? → This is Homer. · Who is the father of Bart? → Homer is Bart's father. · Who is Marge to Homer? → Marge is his wife." },
      { type: "choose", title: "Man or woman?", level: "Easy", instr: "Who decides? The owner. Choose.", cz: "Kdo rozhoduje? Ten, kdo vlastní. Vyber.",
        items: [
          { q: "Homer: Marge is ___ wife.", o: HHT, a: 0 },
          { q: "Marge: Homer is ___ husband.", o: HHT, a: 1 },
          { q: "Homer and Marge: Bart is ___ son.", o: HHT, a: 2 },
          { q: "Lisa: Bart is ___ brother.", o: HHT, a: 1 },
          { q: "Bart: Lisa is ___ sister.", o: HHT, a: 0 },
          { q: "Homer's wife = ___", o: ["Homerova manželka", "Homerův manžel", "Homerova sestra"], a: 0 }] }
    ]},
    { label: "Seven family trees", blocks: [
      treeBlock(1, "The Simpsons", "Simpsonovi", [row([p("Homer", "husband"), p("Marge", "wife")]), row([p("Bart", "son"), p("Lisa", "daughter"), p("Maggie", "baby")])],
        "This is Homer.", [["Who is this? (Homer)", "This is Homer."], ["Who is the father of Bart?", "Homer is his father."], ["Who is the mother of Lisa?", "Marge is her mother."], ["Who is the sister of Bart?", "Lisa is his sister."], ["Who is the wife of Homer?", "Marge is his wife."]]),
      gaps("Tree 1 · his, her or their?", [["Bart: Homer is ___ father.", "his"], ["Lisa: Marge is ___ mother.", "her"], ["Bart and Lisa: Homer and Marge are ___ parents.", "their"]]),
      treeBlock(2, "The Royal Family", "Britská královská rodina", [row([p("Charles", "father"), p("Diana", "mother")]), row([p("William", "+ Kate"), p("Harry", "+ Meghan")]), row([p("George"), p("Charlotte"), p("Louis")])],
        "This is Prince William.", [["Who is this? (William)", "This is Prince William."], ["Who is the father of William?", "Charles is his father."], ["Who is the brother of William?", "Harry is his brother."], ["Who is the wife of William?", "Kate is his wife."], ["Who is the father of Prince George?", "William is his father."]]),
      gaps("Tree 2 · his, her or their?", [["Prince William: Charles is ___ father.", "his"], ["Prince George: William is ___ father.", "his"], ["George and Charlotte: William and Kate are ___ parents.", "their"]]),
      treeBlock(3, "The Weasleys", "Weasleyovi", [row([p("Arthur", "father"), p("Molly", "mother")]), row([p("Bill"), p("Charlie"), p("Percy"), p("Fred + George", "twins"), p("Ron"), p("Ginny", "the only daughter")])],
        "This is Ron.", [["Who is this? (Ron)", "This is Ron."], ["Who is the mother of Ron?", "Molly is his mother."], ["Who is the father of Ginny?", "Arthur is her father."], ["Who is the sister of Ron?", "Ginny is his sister."], ["Who are Fred and George?", "They are twins / brothers."]]),
      gaps("Tree 3 · his, her or twins?", [["Ron: Molly is ___ mother.", "his"], ["Ginny: Arthur is ___ father.", "her"], ["Fred and George are ___.", "twins", ["twins", "parents", "sisters"]]]),
      treeBlock(4, "The Addams Family", "Addamsova rodina", [row([p("Gomez", "father"), p("Morticia", "mother"), p("Fester", "Gomez's brother")]), row([p("Wednesday", "daughter"), p("Pugsley", "son")])],
        "This is Wednesday.", [["Who is this? (Wednesday)", "This is Wednesday."], ["Who is the father of Wednesday?", "Gomez is her father."], ["Who is the mother of Wednesday?", "Morticia is her mother."], ["Who is the brother of Wednesday?", "Pugsley is her brother."], ["Who is Fester?", "Fester is her uncle."]]),
      gaps("Tree 4 · his, her or their?", [["Wednesday: Gomez is ___ father.", "her"], ["Pugsley: Wednesday is ___ sister.", "his"], ["Gomez: Fester is ___ brother.", "his"]]),
      treeBlock(5, "Modern Family", "Taková moderní rodinka", [row([p("Jay", "father"), p("Gloria", "Jay's wife")]), row([p("Claire", "Jay's daughter, + Phil"), p("Mitchell", "Jay's son"), p("Manny", "Gloria's son")]), row([p("Haley"), p("Alex"), p("Luke", "Claire and Phil's kids")])],
        "This is Manny.", [["Who is this? (Manny)", "This is Manny."], ["Who is the mother of Manny?", "Gloria is his mother."], ["Who is the father of Claire?", "Jay is her father."], ["Who is the husband of Claire?", "Phil is her husband."], ["Who is the brother of Claire?", "Mitchell is her brother."]]),
      gaps("Tree 5 · his, her or their?", [["Manny: Jay is ___ stepfather (nevlastní táta).", "his"], ["Claire: Phil is ___ husband.", "her"], ["Haley, Alex and Luke: Phil and Claire are ___ parents.", "their"]]),
      treeBlock(6, "The Flintstones", "Flintstoneovi", [row([p("Fred", "+ Wilma"), p("Barney", "+ Betty")]), row([p("Pebbles", "Fred and Wilma's daughter"), p("Bamm-Bamm", "Barney and Betty's son")])],
        "This is Fred.", [["Who is this? (Fred)", "This is Fred."], ["Who is the wife of Fred?", "Wilma is his wife."], ["Who is the daughter of Fred and Wilma?", "Pebbles is their daughter."], ["Who is the husband of Betty?", "Barney is her husband."], ["Who is the son of Barney and Betty?", "Bamm-Bamm is their son."]]),
      gaps("Tree 6 · his, her or their?", [["Fred: Wilma is ___ wife.", "his"], ["Betty: Barney is ___ husband.", "her"], ["Pebbles: Fred and Wilma are ___ parents.", "her", null, "Pebbles is one girl, so: her parents."]]),
      treeBlock(7, "The Kardashians", "Kardashianovi", [row([p("Kris", "mother")]), row([p("Kourtney"), p("Kim"), p("Khloé"), p("Rob", "son"), p("Kendall"), p("Kylie")]), row([p("North"), p("Saint"), p("Chicago"), p("Psalm", "Kim's kids")])],
        "This is Kim.", [["Who is this? (Kim)", "This is Kim."], ["Who is the mother of Kim?", "Kris is her mother."], ["Who is the brother of Kim?", "Rob is her brother."], ["Who is the sister of Kim?", "Kourtney is her sister."], ["Who are Kendall and Kylie?", "They are her sisters."]]),
      gaps("Tree 7 · his, her or their?", [["Kim: Kris is ___ mother.", "her"], ["Rob: Kourtney and Kim are ___ sisters.", "his"], ["North and Saint: Kim is ___ mother.", "their"]])
    ]},
    { label: "You and the payoff", blocks: [
      { type: "write", title: "4 · Tvoje rodina · Your family", level: "Easy",
        instr: "Stejná pravidla, jenom o tobě. Vyplň a pak to řekni nahlas: \"This is my brother. His name is Petr.\"",
        items: [
          { q: "My father's name is …", a: ["My father's name is Jan."] },
          { q: "My mother's name is …", a: ["My mother's name is Eva."] },
          { q: "I have … brothers and … sisters.", a: ["I have one brother and two sisters."] },
          { q: "My grandmother's name is …", a: ["My grandmother's name is Marie."] },
          { q: "Jedna věta o někom z tvé rodiny:", a: ["This is my brother. His name is Petr."] }] },
      { type: "discuss", title: "Games · Point and say, Catch the teacher, One lie",
        intro: "Point and say: your teacher points at someone on a tree, you call out a full sentence (\"She is his mother!\"). Catch the teacher: your teacher says it wrong on purpose, you shout the right one. One lie: say three sentences about your tree. One is a lie. The others find it.",
        teacher: "Point and say: speed only, no writing, stop while they still want another round. Catch the teacher: point at Homer, \"This is her wife, Marge.\" Class: \"No, HIS wife!\" Get it wrong four or five times; let one error be a their. One lie: the constraint forces the possessive to appear.",
        questions: [] },
      { type: "choose", title: "6 · Hádanka · The payoff", level: "Hard",
        instr: "A brother says: \"I have three sisters, and each sister has two brothers.\" How many boys and how many girls are in the family?", cz: "Kolik je v rodině kluků a kolik holek?",
        items: [{ q: "In the family there are …", o: ["2 boys and 3 girls", "6 boys and 3 girls", "1 boy and 3 girls", "3 boys and 2 girls"], a: 0, f: "Both boys have the same three sisters, and all three sisters have the same two brothers." }] },
      { type: "practice", title: "More practice", items: [["family-words-memory", "Family words: English – Czech", "Memory · A1"], ["family-his-her-their", "his, her or their?", "Quiz · A1"], ["family-possessive-s", "Whose is it? ('s)", "Gap fill · A1"], ["pic-family-gap", "Family photos: who is it?", "Gap fill · A1"], ["pic-family-match", "Family photos: match", "Match · A1"]] }
    ]}
    ]
  };
})();
