/* Where Are My Keys? (A1). Small things: memory, a/an, plurals, this/that, spelling. Source: RAMPAGE/00 English lesson plans/Where are my keys/ (Student Worksheet). Emoji cover, no photos in this pack. */
window.LESSONS = window.LESSONS || {};
window.LESSONS["where-are-my-keys"] = {
  title: "Where Are My Keys?",
  sub: "Small things: memory, a/an, plurals, this and that.",
  level: "A1", topic: "Vocabulary + grammar · everyday objects", minutes: "45-60",
  summary: "A memory game with small things (phone, keys, umbrella, passport). Look at a card for 60 seconds, then say what you had. Fix the form (a / an, plurals), unscramble the words, and practise this / that / these / those.",
  cover: "cover.jpg", heroImg: "cover.jpg", pdf: null,
  theme: {
    hf: "Georgia, 'Times New Roman', serif", bf: "Inter, system-ui, -apple-system, sans-serif",
    ink: "#3A2A0A", ink2: "#5C4416", muted: "#8A7646",
    accent: "#B77400", gold: "#E8A33D", warm: "#8A5600",
    page: "#FBF6EA", card: "#FFFFFF", soft: "#F7EFD9", soft2: "#FFF1C6", line: "#EBDDB8",
    th: "#B77400", thInk: "#FFFFFF",
    hero: "linear-gradient(160deg,#6B4300 0%,#B77400 60%,#E8A33D 100%)", heroInk: "#FFFFFF", heroEyebrow: "#FFE7A8", bar: "#6B4300"
  },
  bundle: null,
  parts: [
  { label: "Part 1 · Memory", blocks: [
    { type: "text", title: "Passenger cards",
      html: "<p>Look at <b>one card for 60 seconds</b>. Remember the things. Then your teacher takes the card away. Say: <i>I had a phone. I had keys.</i></p><table><thead><tr><th>Card A</th><th>Card B</th><th>Card C</th></tr></thead><tbody><tr><td>📱 phone<br>🔑 key<br>☂️ umbrella<br>📓 notebook<br>📷 camera<br>🪙 coin<br>🕶️ glasses</td><td>⌚ watch<br>👛 wallet<br>🛂 passport<br>🔋 battery<br>📰 newspaper<br>🎫 ticket<br>🎧 headphones</td><td>📱 tablet<br>👝 purse<br>🪪 ID card<br>🔌 charger<br>🔑 key<br>🗺️ map<br>💍 ring</td></tr></tbody></table><table><thead><tr><th>Card D</th><th>Card E</th><th>Card F</th></tr></thead><tbody><tr><td>✏️ pen<br>🖼️ picture<br>💳 credit card<br>☂️ umbrella<br>⌚ watch<br>🔦 torch<br>📔 diary</td><td>💳 debit card<br>📱 phone<br>🛂 passport<br>📓 notebook<br>🔋 battery<br>🪙 coin<br>🕶️ glasses</td><td>💳 debit card<br>🎧 headphones<br>🗺️ map<br>💍 ring<br>🔦 torch<br>📔 diary<br>🔌 charger</td></tr></tbody></table>",
      teacher: "Round 1: note the students' mistakes (a/an, plurals, spelling) and fix them in round 4. Cover the card after 60 seconds and ask letter by letter: 'What is P?' – 'Phone.'" },
    { type: "vocab", title: "Small things",
      rows: [
        ["phone", "you use it to call and text", "I have a new phone.", "telefon"],
        ["umbrella", "you use it when it rains", "Take an umbrella.", "deštník"],
        ["passport", "a book you need to travel abroad", "Is your passport new or old?", "pas"],
        ["battery", "it gives power to a phone", "My battery is low.", "baterie"],
        ["headphones", "you wear them to listen to music", "My headphones are black.", "sluchátka"],
        ["charger", "you use it to charge a phone", "I need a charger.", "nabíječka"],
        ["purse", "a small bag for money", "Her purse is red.", "peněženka (dámská)"],
        ["torch", "a small light you hold in your hand", "I have a torch in my bag.", "baterka"]
      ] },
    { type: "grammar", title: "a / an and plurals",
      html: "<table><thead><tr><th>Rule</th><th>Example</th></tr></thead><tbody><tr><td><b>a</b> before a consonant sound</td><td>a phone, a key, a watch</td></tr><tr><td><b>an</b> before a vowel sound</td><td>an umbrella, an ID card</td></tr><tr><td>plural: add <b>-s</b></td><td>keys, phones, cameras</td></tr><tr><td>-ch, -sh, -s, -x: add <b>-es</b></td><td>watches, purses → <i>purses</i> (just -s)</td></tr><tr><td>consonant + y: <b>-ies</b></td><td>battery → batteries</td></tr><tr><td>special</td><td>photo → photos</td></tr></tbody></table><p class=\"ex\"><b>Česky:</b> <i>a</i> před souhláskou, <i>an</i> před samohláskou (podle zvuku). Množné číslo: <i>-s</i>; <i>watch → watches</i>; <i>battery → batteries</i>.</p>" },
    { type: "write", title: "Exercise 1 · Fix the form", level: "Medium",
      instr: "Write the correct form. Some are already correct: copy them.", cz: "Napiš správný tvar. Některé jsou už správně: opiš je.",
      example: "a phone → a phone (correct)",
      items: [
        { q: "a umbrella", a: ["an umbrella"] }, { q: "watchs", a: ["watches"] }, { q: "keys", a: ["keys"] }, { q: "batterys", a: ["batteries"] },
        { q: "photoes", a: ["photos"] }, { q: "tablets", a: ["tablets"] }, { q: "an key", a: ["a key"] }, { q: "purss", a: ["purses"] },
        { q: "cameras", a: ["cameras"] }, { q: "a phone", a: ["a phone"] }
      ] },
    { type: "write", title: "Exercise 2 · Word scramble", level: "Medium",
      instr: "Unscramble each word. Write a/an with a singular word. (s) = singular, (p) = plural.", cz: "Přeskládej písmena. (s) = jednotné číslo (s a/an), (p) = množné.",
      example: "NEOHAP (s) → a phone",
      items: [
        { q: "SEHCTAW (p)", a: ["watches"] }, { q: "TEALBAT (s)", a: ["a tablet"] }, { q: "SESRUP (p)", a: ["purses"] },
        { q: "ALLERBMANU (s)", a: ["an umbrella"] }, { q: "SEIRETTAB (p)", a: ["batteries"] }, { q: "SAPTROPAS (s)", a: ["a passport"] }, { q: "SYEK (p)", a: ["keys"] }
      ] }
  ]},
  { label: "Part 2 · This and that", blocks: [
    { type: "grammar", title: "this / that / these / those",
      html: "<table><thead><tr><th></th><th>near</th><th>far</th></tr></thead><tbody><tr><td>one</td><td><b>this</b> is a key.</td><td><b>that</b> is a key. (that's)</td></tr><tr><td>more than one</td><td><b>these</b> are my glasses.</td><td><b>those</b> are my keys over there.</td></tr></tbody></table><p class=\"ex\"><b>Česky:</b> this/these = tady, blízko; that/those = tamhle, daleko.</p>" },
    { type: "choose", title: "Exercise 3 · this, that, these or those?", level: "Easy",
      instr: "Choose the word that fits.", cz: "Vyber slovo, které se hodí.",
      example: "(in your hand) ___ is my phone. → <b>This</b>",
      items: [
        { q: "(in your hand) ___ is my passport.", o: ["This", "That"], a: 0 },
        { q: "(on the other side of the room) ___ is my umbrella.", o: ["This", "That"], a: 1 },
        { q: "(next to you) ___ are my keys.", o: ["These", "Those"], a: 0 },
        { q: "(far away) Are ___ your glasses?", o: ["these", "those"], a: 1 },
        { q: "(in your bag) ___ are my headphones.", o: ["These", "Those"], a: 0 },
        { q: "(across the street) ___ is a taxi.", o: ["This", "That"], a: 1 },
        { q: "(on the table in front of you) Is ___ your wallet?", o: ["this", "that"], a: 0 },
        { q: "(on a shelf, far away) ___ are my books.", o: ["These", "Those"], a: 1 }
      ] },
    { type: "discuss", title: "Whose is this?", level: "Easy",
      intro: "Work with your partner or teacher. Use the frames.",
      questions: ["Describing: \"It's small. It's red. You use it when it rains.\" (What is it?)", "Guessing (near): \"Is this a key?\" – \"Yes, this is a key.\"", "Guessing (far): \"Is that a key?\" – \"Yes, that's a key.\"", "More than one: \"Are these your glasses?\" / \"Are those your keys over there?\""] },
    { type: "discuss", title: "Bonus questions", level: "Easy",
      intro: "Finished early? Make your own passenger card: choose 7 things and write them with a or an. Then ask your teacher: \"Do you have a …?\"",
      questions: ["What is your favourite thing in your bag? Why?", "Do you have a passport? Is it new or old?", "Did you ever lose your keys or your phone? What happened?"] }
  ]}
  ]
};
