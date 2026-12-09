/* Present Perfect (B1-B2). Design: teal, like its PDF. Source: RAMPAGE/00 English lesson plans/Present Perfect/ (Student Book + Answer_Key). Pictures only, no PDFs. */
window.LESSONS = window.LESSONS || {};
window.LESSONS["present-perfect"] = {
  title: "Present Perfect: the no-time tense",
  sub: "Lost keys, signal words and 'forcing' questions.",
  level: "B1-B2", topic: "Grammar · present perfect vs past simple", minutes: "60-90",
  summary: "The present perfect, with the use students get wrong most: no time mentioned. Pictures of lost keys, signal words (yet, already, never, ever, since, for, just), three exercises (choose, correct, fill in) and speaking questions that force the tense.",
  cover: "cover.jpg", heroImg: "cover.jpg", pdf: null,
  theme: {
    hf: "Georgia, 'Times New Roman', serif", bf: "Inter, system-ui, -apple-system, sans-serif",
    ink: "#12302E", ink2: "#24524F", muted: "#5F7F7C",
    accent: "#1F6F6B", gold: "#E0A526", warm: "#B07A00",
    page: "#F1F7F6", card: "#FFFFFF", soft: "#E9F3F2", soft2: "#FFF3D1", line: "#CFE2E0",
    th: "#1F6F6B", thInk: "#FFFFFF",
    hero: "linear-gradient(160deg,#10403D 0%,#1F6F6B 60%,#4A9B96 100%)", heroInk: "#FFFFFF", heroEyebrow: "#F6D98A", bar: "#10403D"
  },
  bundle: null,
  parts: [
  { label: "Part 1 · The idea", blocks: [
    { type: "discuss", title: "Look and say: lost keys", img: "keys-pair.jpg", imgBig: true,
      intro: "One picture: he has found his keys. The other: she is looking for hers. Say what you see.",
      questions: ["He lost his keys yesterday. (past simple) What do you notice?", "She has lost her keys. (present perfect) What is the difference?", "Which sentence tells you the keys are still missing now?"],
      teacher: "Let students guess the rule before you give it: present perfect connects the past to now." },
    { type: "grammar", title: "Use 1 · Still connected to now",
      html: "<p>Past simple: a finished time. Present perfect: the past action matters <b>now</b>.</p><p class=\"ex\">He lost his keys yesterday. (past simple)<br>She <b>has lost</b> her keys. (present perfect: she still has no keys)</p>" },
    { type: "grammar", title: "Use 2 · NO TIME",
      html: "<p>This is the most important use, and the one where speakers make most mistakes. When we use the present perfect, we <b>don't say when</b> it happened. The time is unknown or unimportant.</p><p class=\"ex\">I've been to Italy. (no time) → I <b>went</b> to Italy last summer. (time given = past simple)</p>",
      teacher: "Spend the most time here. Return to it whenever students add a time word to a present perfect sentence." },
    { type: "text", title: "Timeline", html: "<p><img src=\"lessons/present-perfect/timeline.jpg\" alt=\"Timeline: present perfect goes to now, past simple stays in the past\" style=\"max-width:100%;border-radius:8px\"></p>" },
    { type: "grammar", title: "Use 3 · Signal words",
      html: "<table><thead><tr><th>Word</th><th>Example</th><th>What it signals</th></tr></thead><tbody><tr><td><b>yet</b></td><td>Have you eaten yet?</td><td>Something expected</td></tr><tr><td><b>already</b></td><td>I've already seen it.</td><td>Sooner than expected</td></tr><tr><td><b>never</b></td><td>I've never tried sushi.</td><td>Not once in your life</td></tr><tr><td><b>ever</b></td><td>Have you ever been to Japan?</td><td>At any time in your life</td></tr><tr><td><b>since</b></td><td>I've lived here since 2015.</td><td>Starting point, continues now</td></tr><tr><td><b>for</b></td><td>She's worked there for ten years.</td><td>Length of a period, continues now</td></tr><tr><td><b>just</b></td><td>He's just left.</td><td>Very recently</td></tr></tbody></table>" }
  ]},
  { label: "Part 2 · Practice", blocks: [
    { type: "choose", title: "Exercise 1 · Choose the correct form", level: "Easy",
      instr: "Present perfect or past simple? Choose.", cz: "Přítomný předpřítomný, nebo minulý čas prostý? Vyber.",
      example: "I ___ my keys yesterday. → <b>lost</b> (yesterday = past simple)",
      items: [
        { q: "I ___ that film three times.", o: ["saw", "have seen"], a: 1 },
        { q: "She ___ Brno last weekend.", o: ["visited", "has visited"], a: 0 },
        { q: "___ you ever ___ trdelník?", o: ["Did … try", "Have … tried"], a: 1 },
        { q: "He ___ here since he graduated.", o: ["worked", "has worked"], a: 1 },
        { q: "We ___ the match on Saturday.", o: ["lost", "have lost"], a: 0 },
        { q: "I ___ my homework.", o: ["already finished", "have already finished"], a: 1 },
        { q: "___ she ___ you yet?", o: ["Did … call", "Has … called"], a: 1 },
        { q: "They ___ stranded at Václav Havel Airport in 2019.", o: ["got", "have got"], a: 0 }
      ] },
    { type: "choose", title: "Exercise 2 · Is it OK?", level: "Hard",
      instr: "Is the sentence correct, or does it need to change? Some are already correct!", cz: "Je věta správně, nebo ji musíš opravit? Některé jsou už správně!",
      teacher: "Remind students that 'no change needed' is a valid answer. Corrections: 2 moved (in 2019), 3 did … write (Čapek is dead), 5 discovered, 8 were you born, 10 was … developed.",
      items: [
        { q: "Did you hear about Tomáš? He's quit his job.", o: ["OK", "Needs correcting"], a: 0 },
        { q: "My brother has moved to Brno in 2019.", o: ["OK", "Needs correcting"], a: 1, f: "Correct version: My brother moved to Brno in 2019." },
        { q: "How many books has Karel Čapek written?", o: ["OK", "Needs correcting"], a: 1, f: "He is no longer alive, so: How many books did Karel Čapek write?" },
        { q: "I've lost my umbrella. Is it in the hallway?", o: ["OK", "Needs correcting"], a: 0 },
        { q: "Who has discovered penicillin?", o: ["OK", "Needs correcting"], a: 1, f: "A historical fact: Who discovered penicillin?" },
        { q: "Online learning has become very popular everywhere.", o: ["OK", "Needs correcting"], a: 0 },
        { q: "We've cleaned the kitchen, but it's messy again already.", o: ["OK", "Needs correcting"], a: 0 },
        { q: "Where have you been born?", o: ["OK", "Needs correcting"], a: 1, f: "Birth is one dated event: Where were you born?" },
        { q: "Petra has left for the shops. She'll be back soon.", o: ["OK", "Needs correcting"], a: 0 },
        { q: "Jan Amos Komenský has been the teacher who has developed modern pedagogy.", o: ["OK", "Needs correcting"], a: 1, f: "Jan Amos Komenský was the teacher who developed modern pedagogy." }
      ] },
    { type: "write", title: "Exercise 3 · Put the verb in the correct form", level: "Hard",
      instr: "Write present perfect or past simple. Write the full short answer.", cz: "Napiš přítomný předpřítomný, nebo minulý čas prostý.",
      example: "___ all my money. (I / spend) → <b>I have spent</b> all my money.",
      items: [
        { q: "___ snowing for a while, but now it's snowing again. (it / stop)", a: ["It stopped"] },
        { q: "The café where I used to study is very different now. ___ a lot. (it / change)", a: ["It has changed", "It's changed"] },
        { q: "I learned French at school, but ___ most of it now. (I / forget)", a: ["I've forgotten", "I have forgotten"] },
        { q: "The teacher ___ the two students, but later she let them keep talking. (interrupt)", a: ["interrupted"] },
        { q: "Do you think ___ ? (it / improve)", a: ["it has improved", "it's improved"] },
        { q: "Are you ready to leave? ___ your tea? (you / finish)", a: ["Have you finished"] },
        { q: "___ for a job as a translator, but I wasn't successful. (I / apply)", a: ["I applied"] },
        { q: "Where's my notebook? ___ on the desk, but it's not there now. (it / be)", a: ["It was"] },
        { q: "Quick! We need to call someone. ___ an accident. (there / be)", a: ["There has been", "There's been"] },
        { q: "I've found my glasses. Where ___ them? (you / find)", a: ["did you find"] },
        { q: "Lukáš won't be able to type. ___ his wrist. (He / break)", a: ["He has broken", "He's broken"] },
        { q: "Oh no. How ___ ? (that / happen)", a: ["did that happen"] },
        { q: "___ down the stairs. (He / fall)", a: ["He fell"] }
      ] },
    { type: "discuss", title: "Forcing questions", level: "Medium",
      intro: "None of these questions contain the present perfect, but a good answer needs it. Answer in full sentences.",
      questions: ["What is your best experience in a restaurant?", "What's your best memory from a holiday abroad?", "Do you have a good story from your first day at a new job?", "What's your worst experience with a doctor or hospital?", "Do you have any experience with Italy?", "What is the best memory you have?", "What's your best memory from a family celebration?", "Do you have a favourite place outside your city?"],
      teacher: "Model answers: I've had some amazing meals, but the best was … / I've never forgotten watching the sunset … These also work as a stand-alone five-minute warm-up." }
  ]},
  { label: "Part 3 · Pictures and speaking", blocks: [
    { type: "discuss", title: "Picture 1 · A man has fainted", level: "Medium", img: "fainted.jpg", imgBig: true,
      intro: "Describe what has happened. Use the present perfect.",
      questions: ["A man has fainted in the street.", "Three people have stopped to help him.", "Someone has called for help.", "They have just seen something. What? Something has flown there."],
      teacher: "The sentences are model language: students first describe freely, then compare." },
    { type: "discuss", title: "Picture 2 · What has happened here?", level: "Medium", img: "room.jpg", imgBig: true,
      intro: "Nobody is in the room. What has happened? Find the clues.",
      questions: ["Someone has had a birthday party.", "Someone has opened a present.", "Someone has packed their suitcase.", "Someone has left a cake on the table.", "Someone has started a jigsaw puzzle but hasn't finished it.", "Somebody has walked across the floor with muddy shoes."] },
    { type: "discuss", title: "Picture 3 · Quick actions", level: "Easy", img: "icons.jpg", imgBig: true,
      intro: "Say a full sentence for each picture.",
      questions: ["He has eaten lunch.", "She has opened her present.", "They have packed their suitcases.", "He has drawn a picture.", "The dog has jumped into the water.", "She has got married."] },
    { type: "discuss", title: "Speaking questions · Starter", level: "Easy",
      intro: "Answer, then ask the follow-up.",
      questions: ["What's a place you've always wanted to visit but haven't yet? Why that place? What's stopping you?", "What's something you bought recently that you don't regret? How long have you had it? Would you buy it again?", "Is there a food you've never tried but you're curious about? Why haven't you tried it?"] },
    { type: "discuss", title: "Speaking questions · Main", level: "Medium",
      intro: "Answer, then ask the follow-up.",
      questions: ["What's your worst experience while travelling? How did it start?", "What's the most interesting thing you've ever eaten? Where? Would you eat it again?", "What's your best experience at work, something you're really proud of?", "Is there something you've started in the last year that has surprised you? In what way?"] },
    { type: "discuss", title: "Speaking questions · Deeper", level: "Hard",
      intro: "Take your time. There is no right answer.",
      questions: ["Is there something you've never done that most people your age have? Does that bother you?", "Have you ever completely changed your opinion about someone or something? What caused it?"] }
  ]}
  ]
};
