/* Body Parts, Injuries and Past Simple (A2+, two lessons). Source: RAMPAGE/00 English lesson plans/Body_Parts_A2+/ (Student Version). Pictures only, no PDFs. The pack's own listening mp3s are not on the site (product audio): the listening parts are teacher-led here. */
window.LESSONS = window.LESSONS || {};
(function () {
  function row(a, b, c, d) { return [a, b, c, d]; }
  function figs(prefix, n) {
    var s = "";
    for (var i = 1; i <= n; i++) s += '<figure style="display:inline-block;margin:4px;width:30%;min-width:150px;vertical-align:top"><img src="lessons/body-parts/' + prefix + i + '.jpg" alt="" loading="lazy" style="width:100%;border-radius:8px"><figcaption style="text-align:center"><b>' + String.fromCharCode(64 + i) + '</b></figcaption></figure>';
    return s;
  }
window.LESSONS["body-parts"] = {
  title: "Body Parts, Injuries and Past Simple",
  sub: "A two-lesson mini-course: what hurts, what happened, at the doctor's.",
  level: "A2+", topic: "Vocabulary + grammar · body, injuries, past simple", minutes: "120-150",
  summary: "Two lessons. Lesson 1: eighteen body parts, fourteen injuries, his / her, and asking a doctor for help. Lesson 2: the past simple to tell what happened, with picture stories about Tom (football) and Anna (the kitchen).",
  cover: "cover.jpg", heroImg: "cover.jpg", pdf: null,
  theme: {
    hf: "Georgia, 'Times New Roman', serif", bf: "Inter, system-ui, -apple-system, sans-serif",
    ink: "#2A1A1A", ink2: "#4E2E2E", muted: "#8A6A6A",
    accent: "#2F6F73", gold: "#E0A526", warm: "#9A6A00",
    page: "#F3F8F8", card: "#FFFFFF", soft: "#E8F2F2", soft2: "#FFF3D1", line: "#CFE2E2",
    th: "#2F6F73", thInk: "#FFFFFF",
    hero: "linear-gradient(160deg,#173F42 0%,#2F6F73 60%,#6AA7AB 100%)", heroInk: "#FFFFFF", heroEyebrow: "#F6D98A", bar: "#173F42"
  },
  bundle: null,
  parts: [
  { label: "Lesson 1 · Build the body", blocks: [
    { type: "vocab", title: "Body parts",
      teacher: "Read each word aloud, say the whole sentence with his or her ('This is her ___.'), then ask what it means. In the original game the cards are marked ♂ / ♀ (hand, leg, knee … his; eyes, ears, back … her).",
      rows: [
        row("head", "the top part of your body", "This is his head.", "hlava"), row("chest", "the front of your body, below the neck", "This is her chest.", "hruď"),
        row("eyes", "you see with them", "These are her eyes.", "oči"), row("neck", "between the head and the body", "This is her neck.", "krk"),
        row("stomach", "the front of your body, below the chest", "This is his stomach.", "břicho, žaludek"), row("ears", "you hear with them", "These are her ears.", "uši"),
        row("elbow", "the middle of your arm", "This is her elbow.", "loket"), row("back", "the part behind you", "This is her back.", "záda"),
        row("foot / feet", "at the end of your leg", "This is his foot.", "chodidlo / chodidla"), row("hand", "at the end of your arm", "This is his hand.", "ruka (dlaň)"),
        row("leg", "you walk with it", "This is his leg.", "noha"), row("tooth / teeth", "in your mouth", "This is her tooth.", "zub / zuby"),
        row("arm", "from the shoulder to the hand", "This is his arm.", "paže"), row("knee", "the middle of your leg", "This is his knee.", "koleno"),
        row("throat", "inside your neck", "This is her throat.", "hrdlo, krk"), row("finger", "five on each hand", "This is his finger.", "prst"),
        row("ankle", "between the foot and the leg", "This is her ankle.", "kotník"), row("palm", "the inside of your hand", "This is her palm.", "dlaň")
      ] },
    { type: "discuss", title: "Listen and do", level: "Easy",
      intro: "Nothing to write. Listen to your teacher and do the action.",
      questions: ["\"Touch your knee.\" → touch it on yourself.", "\"Touch her knee.\" → point to a ♀ card on the desk.", "\"Touch his knee.\" → point to a ♂ card on the desk."] },
    { type: "discuss", title: "Injuries: look at the pictures", level: "Medium", img: "injuries.jpg", imgBig: true,
      intro: "Name each picture with a word from the bank: broken leg · broken arm · burnt arm · cut finger · headache · toothache · earache · sore eyes · sore throat · chest pain · stomach ache · sprained ankle · bruised knee · bruised elbow.",
      questions: ["Picture 1", "Picture 2", "Picture 3", "Picture 4", "Picture 5", "Picture 6", "Picture 7", "Picture 8", "Picture 9"],
      teacher: "Answers: 1 cut finger, 2 stomach ache, 3 bruised knee, 4 bruised elbow, 5 burnt arm, 6 toothache, 7 earache, 8 sore eyes, 9 chest pain. In the classroom version the student matches 14 injury cards to body-part cards and says why." },
    { type: "vocab", title: "Injury words",
      rows: [
        row("a broken leg", "a bone in your leg is cracked", "He has a broken leg. He can't walk.", "zlomená noha"), row("a broken arm", "a bone in your arm is cracked", "She wore a cast for six weeks.", "zlomená ruka"),
        row("a burn", "skin damaged by something hot", "The hot pan gave her a bad burn.", "popálenina"), row("a cut", "an opening in the skin, usually bleeding", "He has a deep cut on his finger.", "říznutí"),
        row("a headache", "a pain in your head", "I have a terrible headache today.", "bolest hlavy"), row("toothache", "a pain in your tooth", "She has toothache and needs a dentist.", "bolest zubu"),
        row("earache", "a pain inside your ear", "Children often get earache.", "bolest ucha"), row("sore", "painful, especially from use or illness", "My eyes are sore after ten hours on the computer.", "bolavý, podrážděný"),
        row("chest pain", "a pain in the front of your body", "Chest pain is always serious. Call a doctor.", "bolest na hrudi"), row("a stomach ache", "a pain in your stomach", "He had a stomach ache after lunch.", "bolest břicha"),
        row("to sprain", "to twist and hurt a joint", "She sprained her ankle running for the bus.", "vyvrtnout"), row("to bruise", "to make a dark mark on the skin after a knock", "He bruised his knee on the table.", "pohmoždit si"),
        row("to twist", "to turn something the wrong way and hurt it", "He twisted his back lifting a box.", "narazit / natočit si"), row("swollen", "bigger than usual, and sore", "My finger is swollen this morning.", "oteklý"),
        row("a painkiller", "medicine that reduces pain", "Take a painkiller and rest.", "lék proti bolesti"), row("an X-ray", "a photo of the bones inside your body", "The doctor sent him for an X-ray.", "rentgen")
      ] },
    { type: "grammar", title: "his and her",
      html: "<p>Use <b>his</b> for a man or boy and <b>her</b> for a woman or girl: <i>Tom broke <b>his</b> arm. Anna cut <b>her</b> finger.</i></p><p class=\"ex\"><b>Česky:</b> <i>his</i> = jeho, <i>her</i> = její. Vždycky podle toho, komu část těla patří.</p>" },
    { type: "choose", title: "Exercise 1 · Spot the mistake", level: "Medium",
      instr: "Is the sentence correct, or is the his / her wrong?", cz: "Je věta správně, nebo je špatně his / her?",
      teacher: "Wrong ones: 1 (his arm), 3 (his knee), 6 (her back).",
      items: [
        { q: "Tom fell off his bike and broke her arm.", o: ["Correct", "Wrong"], a: 1, f: "Tom broke his arm." },
        { q: "Anna cut her finger in the kitchen.", o: ["Correct", "Wrong"], a: 0 },
        { q: "Petr hurt her knee playing football.", o: ["Correct", "Wrong"], a: 1, f: "Petr hurt his knee." },
        { q: "Lucie sprained her ankle on the stairs.", o: ["Correct", "Wrong"], a: 0 },
        { q: "David burnt his hand on the cooker.", o: ["Correct", "Wrong"], a: 0 },
        { q: "Marie twisted his back at the gym.", o: ["Correct", "Wrong"], a: 1, f: "Marie twisted her back." }
      ] },
    { type: "choose", title: "Exercise 2 · Complete the sentence", level: "Medium",
      instr: "Choose the word that fits.", cz: "Vyber slovo, které se hodí.",
      example: "My brother has a ___ throat, so he can't sing. → <b>sore</b>",
      items: [
        { q: "My brother has a ___ throat, so he can't sing today.", o: ["sore", "burnt", "cut"], a: 0 },
        { q: "She fell on the ice and now she has a ___ knee.", o: ["bruised", "burnt", "cut"], a: 0 },
        { q: "Don't look at the screen so long. You'll get ___ eyes.", o: ["broken", "sore", "cut"], a: 1 },
        { q: "He ate too much cake and got a ___ ache.", o: ["stomach", "tooth", "ear"], a: 0 },
        { q: "The dentist says my ___ ache is from a bad tooth.", o: ["head", "stomach", "tooth"], a: 2 },
        { q: "After the accident, his ___ was in a cast for six weeks.", o: ["broken arm", "headache", "throat"], a: 0 }
      ] },
    { type: "discuss", title: "Rewind: talk about you", level: "Medium",
      intro: "Answer four to six with your teacher. Then ask for help: \"What should I do?\" · \"Can you give me something for the pain?\" · \"Do I need an X-ray?\" · \"How long will it take?\"",
      questions: ["What was your worst injury? What happened?", "When did you last go to the doctor?", "Which part of your body hurts after a long day?", "Tell me about an injury in your family. What did the doctor say?", "If you hurt yourself tomorrow, what will you say to the doctor?"] }
  ]},
  { label: "Lesson 2 · Storytelling and the past simple", blocks: [
    { type: "discuss", title: "Warm-up: look at the pictures", level: "Easy", img: "injuries.jpg", imgBig: true,
      intro: "Name each injury again. Use: a cut finger, a stomach ache …",
      questions: ["Which injury is the most painful?", "Which one did you have in your life?"] },
    { type: "write", title: "Exercise 3 · The verbs", level: "Easy",
      instr: "Write the past simple. Careful: two verbs do not change.", cz: "Napiš minulý čas. Pozor: dvě slovesa se nemění.",
      example: "play → played",
      items: [
        { q: "hurt", a: ["hurt"] }, { q: "cut", a: ["cut"] }, { q: "break", a: ["broke"] }, { q: "fall", a: ["fell"] }, { q: "go", a: ["went"] },
        { q: "burn", a: ["burnt", "burned"] }, { q: "sprain", a: ["sprained"] }, { q: "bruise", a: ["bruised"] }, { q: "twist", a: ["twisted"] }
      ] },
    { type: "story", title: "Exercise 4 · Put in the right form", level: "Medium",
      instr: "Fill the gaps with the past form from the box. Read the whole sentence first, then say it.", cz: "Doplň mezery správným minulým tvarem. Nejdřív přečti celou větu.",
      box: ["sprained", "twisted", "broke", "bruised", "went", "cut", "fell", "hurt", "burnt"], lines: true,
      text: "Example: Tom played football yesterday.\nLast night, Klara {1} her ankle at the gym.\nJakub {2} his back after the football match.\nDavid {3} his arm when he fell off his bike.\nAnna {4} her knee on the table.\nThey {5} to the hospital by taxi.\nPetr {6} his finger with a kitchen knife.\nEva {7} on the stairs and hurt her elbow.\nMarie {8} her neck while playing tennis.\nLucie {9} her hand on a hot pan.",
      answers: { 1: ["sprained"], 2: ["twisted"], 3: ["broke"], 4: ["bruised"], 5: ["went"], 6: ["cut"], 7: ["fell"], 8: ["hurt"], 9: ["burnt"] } },
    { type: "text", title: "Story one · Tom", html: "<p>Look at the five pictures A–E. They show the story in order.</p>" + figs("tom", 5) },
    { type: "write", title: "Exercise 5 · What happened first? (Tom)", level: "Medium",
      instr: "Write the number 1–5 for each sentence, in the order of the story. Use the pictures A–E to help you.", cz: "Napiš čísla 1–5 podle pořadí příběhu.",
      teacher: "Pictures A–E show the story in order: playing, pushed, fell, friends help, hospital. The original story is a recording; here you can tell it yourself.",
      items: [
        { q: "Tom played football.", a: ["1"] }, { q: "Another player pushed him.", a: ["2"] }, { q: "He fell.", a: ["3"] },
        { q: "He hurt his ankle and bruised his knee.", a: ["4"] }, { q: "His friend took him to the hospital.", a: ["5"] }
      ] },
    { type: "text", title: "Story two · Anna", html: "<p>Look at the five pictures of Anna.</p>" + figs("anna", 5) },
    { type: "write", title: "Exercise 6 · What happened first? (Anna)", level: "Medium",
      instr: "Write the number for each sentence, in the order of the story.", cz: "Napiš čísla podle pořadí příběhu.",
      items: [
        { q: "Anna was cooking dinner.", a: ["1"] }, { q: "The hot pan fell on her arm.", a: ["2"] }, { q: "She screamed.", a: ["3"] },
        { q: "Her sister came.", a: ["4"] }, { q: "Her sister drove her to the hospital.", a: ["5"] }
      ] },
    { type: "discuss", title: "Tell the stories", level: "Hard",
      intro: "Tell Tom's story and Anna's story in the past simple, using his / her. Then write four sentences about a real injury of yours or someone in your family.",
      questions: ["Tom's story: use at least five past simple verbs.", "Anna's story: use at least five past simple verbs.", "Your own injury: what hurt, and what did the doctor say? Use his or her at least twice."] }
  ]}
  ]
};
})();
