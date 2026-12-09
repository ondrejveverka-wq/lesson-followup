/* The Fear Ladder (B1–B2): five spooky stories that get scarier, and the words to tell them. Content from Ondřej's Student and Teacher Book (29 Oct 2026, "Say it again" + new art).
   Design: the PDF's black and gold, with its Halloween drawings. Audio: the five normal-speed parts (p1–p5.m4a). */
(function () {
  var FSN = ["F · a fact we can check", "S · a story or a belief", "N · nobody knows for sure"];
  var SAY = "Then say it: \"It is a fact that …\", \"Some people say …\" or \"Nobody knows for sure …\".";
  function fsn(title, items, teacher) {
    return { type: "sort", title: title, level: "Medium", instr: "Fact, story or nobody knows? Drag each sentence into a column, or tap it and then tap a column. " + SAY,
      cz: "Fakt, příběh, nebo to nikdo neví jistě? Přetáhni každou větu do sloupce. Pak ji řekni nahlas.", teacher: teacher, cols: FSN, items: items };
  }
  function sayAgain(title, items, teacher) {
    /* item 0 is the worked example (shown, not scored); the list numbers itself, so drop "1. " from the text */
    var ex0 = items[0] && /^0\.\s/.test(items[0].q) ? items.shift() : null;
    items = items.map(function (it) { return Object.assign({}, it, { q: it.q.replace(/^\d+\.\s*/, "") }); });
    return { type: "write", title: title, level: "Hard",
      example: ex0 ? ex0.q.replace(/^0\.\s*/, "").replace(/\s*→\s*(\S+)\s*$/, " (<b>$1</b>)") + " → <i>" + ex0.a[0] + "</i>" : undefined,
      instr: "Write the sentence again with the <b>key word</b>. Keep the meaning. Do not change the key word.",
      cz: "Přepiš větu s klíčovým slovem. Zachovej význam. Klíčové slovo neměň.",
      teacher: teacher || "Student changes the key word: point to the capitals, repeat the item. Stuck: ask what kind of word the key word is and where it can go. Never give the first words.",
      items: items };
  }
  function first(title, audio, q, teacher, cz) {
    return { type: "listen", title: title, audio: audio, instr: q + " Then write three words you did not catch.", cz: cz, teacher: teacher || "One question only; the three missed words feed the next activity. Audio too fast: replay the segment. Show the text only after the second listening." };
  }
  window.LESSONS = window.LESSONS || {};
  window.LESSONS["fear-ladder"] = {
    title: "The Fear Ladder",
    sub: "Five spooky stories that get scarier, and the words to tell them",
    level: "B1–B2",
    topic: "Halloween · superstitions · true stories · fear words",
    minutes: "2 lessons",
    summary: "Superstitions, where Halloween comes from, three horror films and the true stories behind them, the Dyatlov Pass mystery and a real court case. Climb from scared to petrified, one rung at a time.",
    cover: "cover.jpg",
    heroImg: "cover.jpg",
    theme: {
      fonts: "https://fonts.googleapis.com/css2?family=Gelasio:ital,wght@0,600;0,700;1,400&display=swap",
      hf: "Gelasio, Georgia, serif", bf: "Arial, Helvetica, sans-serif",
      ink: "#1C1C1C", ink2: "#2B2B2B", muted: "#6B6458",
      accent: "#7A5C14", gold: "#D4AE4E", warm: "#A0522D",
      page: "#F7F5F0", card: "#FFFFFF", soft: "#EEF1F7", soft2: "#FBF1D3", line: "#DDD6C8",
      th: "#1C1C1C", thInk: "#FFFFFF",
      hero: "linear-gradient(180deg,#1C1C1C 0,#1C1C1C calc(100% - 5px),#D4AE4E calc(100% - 5px))", heroInk: "#FFFFFF", heroEyebrow: "#E6C86E", bar: "#1C1C1C"
    },
    bundle: null,
    parts: [
    { label: "Lesson 1 · The first rungs", blocks: [
      { type: "discuss", title: "1.1 Scariest thing · Exercise 1", img: "bat.png",
        intro: "What is the scariest thing that ever happened to you? It can be a real event, a film or series, or a dream. Start with: It happened when … · I was … · Then … · In the end …",
        teacher: "Note every word they reach for in a gap list; correct nothing. Board: three safe doors: a real event · a film or series · a dream. One-word answers: ask \"And then?\" twice. Student refuses: offer the film door.",
        questions: ["What was it?", "How did you feel?", "What happened in the end?"] },
      { type: "match", title: "Exercise 2", level: "Easy", img: "pictures.jpg", imgBig: true,
        instr: "Match the picture and the word.", cz: "Spoj obrázek a slovo.",
        teacher: "Optional safety net for A2-ish groups. Match, then say \"This is a …\".",
        options: ["A", "B", "C", "D", "E", "F"],
        items: [{ q: "ghost", a: 2 }, { q: "witch", a: 5 }, { q: "pumpkin", a: 3 }, { q: "bat", a: 0 }, { q: "skeleton", a: 4 }, { q: "cobweb", a: 1 }] },
      { type: "grammar", title: "Scared or scary?",
        teacher: "Say the two examples first, then the one-line rule, then the exercise. Bojím se: I'm scared / afraid; je to děsivé: it's scary. Czech uses one word for both, English two.",
        html: "<p><i>I was <b>scared</b> when I heard the noise.</i> · <i>The noise was <b>scary</b>.</i></p><table><thead><tr><th>-ed · how I feel</th><th>-ing / -y · what causes it</th></tr></thead><tbody><tr><td>A person feels <b>scared · frightened · terrified</b>.</td><td>A thing, film or story is <b>scary · frightening · terrifying</b>.</td></tr></tbody></table><p class=\"ex\">afraid <b>of</b> (not from) · <b>fear</b> is a noun: <i>He felt great fear.</i></p>" },
      { type: "choose", title: "Exercise 3", level: "Easy", instr: "Choose the correct word.", cz: "Vyber správné slovo.",
        items: [
          { q: "The film was very ___.", o: ["frightened", "frightening"], a: 1 },
          { q: "I was ___ of the dark.", o: ["scared", "scary"], a: 0 },
          { q: "My little brother is ___ of dogs.", o: ["terrified", "terrifying"], a: 0 },
          { q: "That old house looks ___.", o: ["scary", "scared"], a: 0 },
          { q: "She is afraid ___ spiders.", o: ["of", "from"], a: 0 },
          { q: "He felt great ___ when the lights went out.", o: ["fear", "afraid"], a: 0 }] },
      sayAgain("Exercise 4 · Say it again", [
        { q: "0. I was very scared when I heard the noise. → FEAR", a: ["When I heard the noise, I was full of fear.", "I felt a lot of fear when I heard the noise."] },
        { q: "1. She is scared of flying. → FEAR", a: ["She has a fear of flying.", "She has a real fear of flying."] },
        { q: "2. The film was frightening. → SCARED", a: ["I was scared by the film.", "The film made me scared.", "I felt scared watching the film."] },
        { q: "3. The children were very scared of the big dog. → TERRIFIED", a: ["The big dog terrified the children.", "The children were terrified of the big dog."] }, {"q": "4. I was very frightened in the old house. → TERRIFIED", "a": ["I was terrified in the old house.", "The old house terrified me."]}, {"q": "5. Spiders make my sister scared. → AFRAID", "a": ["My sister is afraid of spiders."]}, {"q": "6. The story frightened everyone. → SCARY", "a": ["The story was scary.", "Everyone thought the story was scary.", "It was a scary story."]}, {"q": "7. He was frightened of the dark as a child. → FEAR", "a": ["He had a fear of the dark as a child.", "As a child, he had a fear of the dark."]}],
        "Model item 0 aloud yourself, then hand over. Item 0 is never skipped. Student changes the key word: point to the capitals. Never give the first words."),

      first("1.2 Lucky or unlucky? · Part 1", "p1.m4a", "Listen. Which superstition is different in Britain?", null, "Poslouchej. Která pověra je v Británii jiná? Pak napiš tři slova, která jsi nezachytil/a."),
      { type: "write", title: "Exercise 5", instr: "Answer the question.", items: [{ q: "Which superstition is different in Britain?", a: ["The black cat. It brings bad luck in the USA and good luck in Britain."] }] },
      { type: "vocab", title: "Words for Part 1", rows: [
        ["superstition", "a belief that something brings good or bad luck", "A broken mirror is a superstition.", "pověra"],
        ["bad luck", "", "Walking under a ladder brings bad luck.", "smůla"],
        ["good luck", "", "In Britain, a black cat brings good luck.", "štěstí"],
        ["believe in", "", "I don't believe in ghosts.", "věřit v / na"],
        ["afraid of", "", "She is afraid of black cats.", "bát se (čeho)"],
        ["★ avoid + -ing", "extra rung", "He avoids walking under ladders.", "vyhýbat se"],
        ["★ curse", "extra rung", "They say the old house has a curse.", "kletba"]] },
      { type: "choose", title: "Exercise 6", level: "Easy", instr: "Choose the best meaning.", cz: "Vyber nejlepší význam.",
        items: [
          { q: "A superstition is …", o: ["a type of scary film (horor)", "a belief that things bring good or bad luck (pověra)", "a strong fear of animals (fobie)"], a: 1 },
          { q: "\"I'm afraid of spiders.\" means …", o: ["Mám rád pavouky.", "Pavouci mě otravují.", "Mám strach z pavouků."], a: 2 },
          { q: "Bad luck is …", o: ["smůla", "štěstí", "zlost"], a: 0 },
          { q: "\"She avoids walking under ladders.\" means …", o: ["Často chodí pod žebříky.", "Nechodí pod žebříky, vyhýbá se jim.", "Neumí chodit pod žebříky."], a: 1 },
          { q: "\"Do you believe in ghosts?\" means …", o: ["Věříš na duchy?", "Vidíš duchy?", "Bojíš se duchů?"], a: 0 },
          { q: "A curse is …", o: ["požehnání", "vtip", "kletba"], a: 2 }] },
      { type: "story", lines: true, title: "Exercise 7", level: "Medium", instr: "Listen again. Fill the gaps with words from the box.", cz: "Poslouchej znovu. Doplň slova z rámečku.",
        box: ["afraid", "bad luck", "believe in", "curse", "good luck"],
        text: "1. In the United States, many people believe that a black cat brings {1} if it walks across your path.\n2. Some people are so {2} of it that they turn around and walk the other way.\n3. For them, a black cat brings {3}.\n4. If you break a mirror, you will have seven years of {4}.\n5. It is almost like a small {5}.\n6. So, do you {6} superstitions?",
        answers: { 1: ["bad luck"], 2: ["afraid"], 3: ["good luck"], 4: ["bad luck"], 5: ["curse"], 6: ["believe in"] } },
      sayAgain("Exercise 8 · Say it again", [
        { q: "0. Some people think black cats are unlucky. → LUCK", a: ["Some people think black cats bring bad luck.", "Some people think black cats are bad luck."] },
        { q: "1. In the USA, it is unlucky to walk under a ladder. → BRINGS", a: ["In the USA, walking under a ladder brings bad luck."] },
        { q: "2. She is scared to break a mirror. → AFRAID", a: ["She is afraid of breaking a mirror.", "She is afraid to break a mirror."] },
        { q: "3. My grandmother thinks superstitions are real. → BELIEVER", a: ["My grandmother is a believer in superstitions.", "My grandmother is a big believer in superstitions."] },
        { q: "4. I never walk under ladders. → AVOID", a: ["I avoid walking under ladders.", "I always avoid walking under ladders."] },
        { q: "5. In Britain, black cats mean good luck. → CONSIDERED", a: ["In Britain, black cats are considered lucky.", "In Britain, black cats are considered to be lucky."] },
        { q: "6. People say a broken mirror brings bad luck. → SUPPOSED", a: ["A broken mirror is supposed to bring bad luck.", "Breaking a mirror is supposed to bring bad luck."] }],
        "Watch out: believe in (not believe to); avoid + -ing (not avoid to walk); bad luck (not unluck); afraid of (not afraid from)."),
      fsn("Exercise 9 · Fact, story or nobody knows?", [
        ["In Britain, many people think a black cat brings good luck.", 0],
        ["If you break a mirror, you will have seven years of bad luck.", 1],
        ["People avoid ladders because a ladder makes a holy triangle.", 2],
        ["In Britain and Ireland, people say \"touch wood\".", 0]],
        "Accept a different letter if the student can say why. Item 3 is a theory only; items 1 and 4 are checkable; item 2 is a superstition."),

      first("1.3 Where does Halloween come from? · Part 2", "p2.m4a", "Listen. How many ideas about the origin of Halloween do you hear?", null, "Poslouchej. Kolik nápadů o původu Halloweenu uslyšíš? Pak napiš tři slova, která jsi nezachytil/a."),
      { type: "choose", title: "Exercise 10", instr: "How many ideas about the origin of Halloween do you hear?", items: [{ q: "The number of ideas:", o: ["one", "two", "four"], a: 1, f: "Which two? (Samhain / a Christian holiday)" }] },
      { type: "vocab", title: "Words for Part 2", rows: [
        ["costume", "special clothes for a party or a play", "She wore a witch costume.", "kostým"],
        ["trick-or-treat", "", "The children go trick-or-treating.", "koledovat na Halloween"],
        ["jack-o'-lantern", "", "We put a candle in the jack-o'-lantern.", "dýňová lucerna"],
        ["haunted house", "", "We visited a haunted house.", "strašidelný dům"],
        ["spooky", "", "The old castle looked spooky.", "strašidelný, tajuplný"],
        ["★ harvest", "extra rung", "The harvest is in autumn.", "sklizeň"]] },
      { type: "choose", title: "Exercise 11", level: "Easy", instr: "Choose the best meaning.", cz: "Vyber nejlepší význam.",
        items: [
          { q: "A costume is …", o: ["special clothes for a party or a play (kostým)", "a type of sweet (bonbon)", "a pumpkin with a face (dýně)"], a: 0 },
          { q: "\"The children go trick-or-treating.\" means …", o: ["Děti jedou na výlet.", "Děti chodí po domech a vybírají sladkosti.", "Děti dělají kouzla."], a: 1 },
          { q: "A jack-o'-lantern is …", o: ["strašidelný dům", "kostým", "vydlabaná dýně se svíčkou"], a: 2 },
          { q: "A haunted house is a house where …", o: ["lidé říkají, že tam straší", "žije hodně dětí", "se prodávají dýně"], a: 0 },
          { q: "\"The castle looks spooky.\" means …", o: ["Hrad je nový.", "Hrad vypadá strašidelně.", "Hrad je velký."], a: 1 },
          { q: "Harvest is …", o: ["sklizeň", "zima", "hostina"], a: 0 }] },
      { type: "story", lines: true, title: "Exercise 12", level: "Medium", instr: "Listen again. Fill the gaps with words from the box.", cz: "Poslouchej znovu. Doplň slova z rámečku.",
        box: ["costume", "haunted house", "harvest", "jack-o'-lantern", "spooky", "trick-or-treat"],
        text: "1. It was celebrated in Ireland and Scotland at the end of the {1}.\n2. Some people think this was the first {2}.\n3. In Scotland and Ireland, people also wore a {3} and visited their neighbours.\n4. This is the {4}.\n5. Many adults visit a {5} for fun.\n6. A {6} night is exciting, and a little fear can be fun.",
        answers: { 1: ["harvest"], 2: ["trick-or-treat"], 3: ["costume"], 4: ["jack-o'-lantern", "jack-o-lantern"], 5: ["haunted house"], 6: ["spooky"] } },
      sayAgain("Exercise 13 · Say it again", [
        { q: "0. The children wore costumes for Halloween. → DRESSED", a: ["The children dressed up in costumes for Halloween."] },
        { q: "1. Children trick-or-treat on 31 October. → WHEN", a: ["31 October is the night when children go trick-or-treating."] },
        { q: "2. The Irish carved jack-o'-lanterns from turnips. → MADE", a: ["In Ireland, jack-o'-lanterns were made from turnips."] },
        { q: "3. Haunted houses are so popular that people pay for them. → SUCH", a: ["Haunted houses are such popular places that people pay for them."] },
        { q: "4. At night, the old castle felt strange and scary. → SPOOKY", a: ["At night, there was something spooky about the old castle."] },
        { q: "5. People celebrated when they finished collecting the crops. → END", a: ["People celebrated at the end of the harvest.", "People celebrated the end of the harvest."] }],
        "Watch out: go trick-or-treating (collocation); wore (not has dressed); a pumpkin is bigger (not more big)."),
      fsn("Exercise 14 · Fact, story or nobody knows?", [
        ["Halloween is on the thirty-first of October.", 0],
        ["Halloween comes from the old festival Samhain.", 2],
        ["The name \"jack-o'-lantern\" comes from a man called Stingy Jack.", 1],
        ["The words \"trick or treat\" first appeared in print in 1917.", 0]],
        "Item 2: two theories, so N. Do not present Samhain as proven. Item 3 is a folktale."),
      { type: "text", title: "Read the transcripts · Lesson 1", instr: "Read only after listening.", cz: "Čti až po poslechu.",
        html: "<details class=\"wfile\"><summary><b>Show the transcripts</b></summary><h3>1.2 Lucky or unlucky?</h3><p>Welcome. Today we begin with four superstitions that are well known in the United States.</p><p>A superstition is a belief that something brings good luck or bad luck. Some people believe in superstitions. Other people say, \"That's silly.\" But many of them still avoid the ladder!</p><p>Number one: the black cat. In the United States, many people believe that a black cat brings bad luck if it walks across your path. Some people are so afraid of it that they turn around and walk the other way. But in Britain, many people think the opposite. For them, a black cat brings good luck.</p><p>Number two: the ladder. Many people believe it is bad luck to walk under a ladder. They are afraid of it, so they always walk around. Some people say a ladder against a wall makes a triangle, and the triangle was a holy shape in ancient Egypt. Nobody knows if this is true.</p><p>Number three: the mirror. If you break a mirror, you will have seven years of bad luck. It is almost like a small curse.</p><p>Number four: knock on wood. After you say something good, like \"I never get ill,\" you knock on wood. Then your good luck will not disappear. In Britain and Ireland, people say \"touch wood\" instead. None of these four superstitions is only American.</p><p>So, do you believe in superstitions?</p>" +
          "<h3>1.3 Where does Halloween come from?</h3><p>Halloween is on the thirty-first of October, and it has a spooky history. Where does it come from? Nobody knows for sure, but historians have two main ideas.</p><p>The first idea is that Halloween comes from an old festival called Samhain. It was celebrated in Ireland and Scotland at the end of the harvest. Some historians think that people believed spirits came closer to the living at this time.</p><p>The second idea is that Halloween began as a Christian holiday. The first of November was a special day for the saints. The evening before was called All Hallows' Eve, and later this became the word \"Halloween\". The second of November is a day to remember all the dead. So Halloween is the start of a three-day season.</p><p>Many Halloween customs are very old. Hundreds of years ago, poor people in Britain went from door to door and asked for small cakes. In return, they prayed for the dead. Some people think this was the first trick-or-treat. In Scotland and Ireland, people also wore a costume and visited their neighbours.</p><p>In the nineteenth century, many Irish and Scottish people moved to America and took their customs with them. In Ireland, people carved a face in a turnip and put a candle inside. In America, they used a pumpkin instead, because a pumpkin is bigger and softer. This is the jack-o'-lantern. People still put a jack-o'-lantern in the window today. There is an Irish story about Stingy Jack, a man who tricked the devil. Some people say this is where the name \"jack-o'-lantern\" comes from. But it is only a story.</p><p>The words \"trick or treat\" first appeared in print in 1917, in a Canadian newspaper. By the 1930s, trick-or-treating was popular in the United States. Today, children put on a costume and go from house to house. Many adults visit a haunted house for fun. It is a house full of pretend ghosts and monsters. Some people say that real haunted houses exist, but there is no proof. A spooky night is exciting, and a little fear can be fun.</p></details>" }
    ]},
    { label: "Lesson 2 · The horror class", blocks: [
      first("2.1 Three horror films · Part 3", "p3.m4a", "Listen. Write down the real thing behind each film.",
        "One task; the three missed words feed the next activity. Mentions fictional killings and real deaths (refugees who died in their sleep). No graphic detail; no jokes about the real deaths.",
        "Poslouchej. Napiš, jaká skutečnost stojí za každým filmem. Pak napiš tři slova, která jsi nezachytil/a."),
      { type: "write", title: "Exercise 15", instr: "Write down the real thing behind each film.", cz: "Napiš, co skutečného stojí za každým filmem.",
        items: [
          { q: "Film 1 · Halloween: the real thing behind it", a: ["A young patient's cold stare, seen in a hospital in Kentucky."] },
          { q: "Film 2 · A Nightmare on Elm Street: the real thing behind it", a: ["An old man staring through a window.", "A bully named Fred Krueger.", "News about refugees dying in their sleep."] },
          { q: "Film 3 · Friday the Thirteenth: what the producer wanted", a: ["To copy the success of Halloween. There is no real event behind it."] }] },
      { type: "vocab", title: "Words for Part 3", rows: [
        ["mask", "", "He wore a white mask.", "maska"],
        ["creepy", "", "That old doll is creepy.", "mrazivý, nepříjemný"],
        ["goosebumps", "always plural", "The story gave me goosebumps.", "husí kůže"],
        ["nightmare", "", "I had a nightmare last night.", "noční můra"],
        ["terrified", "", "She was terrified of the dark.", "vyděšený k smrti"],
        ["★ inspired by", "extra rung", "The film was inspired by a news story.", "inspirován (čím)"],
        ["★ based on", "extra rung", "The film is based on a true story.", "založený na"]] },
      { type: "choose", title: "Exercise 16", level: "Easy", instr: "Choose the best meaning.", cz: "Vyber nejlepší význam.",
        items: [
          { q: "A mask is …", o: ["maska", "klobouk", "rukavice"], a: 0 },
          { q: "\"That old doll is creepy.\" means …", o: ["Ta panenka je velmi stará.", "Ta panenka je drahá.", "Z té panenky mi běhá mráz po zádech."], a: 2 },
          { q: "If a story gives you goosebumps, you …", o: ["máš husí kůži z napětí nebo strachu", "máš hlad", "je ti horko"], a: 0 },
          { q: "A nightmare is …", o: ["zpráva z novin", "špatný sen, který tě vyděsí", "druh masky"], a: 1 },
          { q: "\"She was terrified.\" means …", o: ["Byla trochu nervózní.", "Byla unavená.", "Byla strašně vyděšená."], a: 2 },
          { q: "\"The film was inspired by a news story.\" means …", o: ["Film dal zprávě nápad.", "Zpráva dala tvůrcům nápad na film.", "Film se natáčel v novinách."], a: 1 }] },
      { type: "story", lines: true, title: "Exercise 17", level: "Medium", instr: "Listen again. Fill the gaps with words from the box.", cz: "Poslouchej znovu. Doplň slova z rámečku.",
        box: ["based on", "creepy", "goosebumps", "inspired by", "mask", "nightmare", "terrified"],
        text: "1. He wears a white {1}.\n2. Carpenter found the stare {2}, and he used it for his character.\n3. The teenagers are {3} of falling asleep, because that is where the killer finds them.\n4. The director, Wes Craven, was {4} real life.\n5. A stranger staring through a window is a creepy idea, and it gives many people {5}.\n6. The boy died in the middle of a {6}.\n7. As far as we know, the film is not {7} a real event.",
        answers: { 1: ["mask"], 2: ["creepy"], 3: ["terrified"], 4: ["inspired by"], 5: ["goosebumps"], 6: ["nightmare"], 7: ["based on"] } },
      sayAgain("Exercise 18 · Say it again", [
        { q: "0. After the film, I had bad dreams every night. → NIGHTMARES", a: ["The film gave me nightmares every night.", "After the film, I had nightmares every night."] },
        { q: "1. He wears a white mask so nobody can see his face. → HIDE", a: ["He wears a white mask to hide his face.", "He wears a white mask so he can hide his face."] },
        { q: "2. The film was so scary that I couldn't watch it alone. → TOO", a: ["The film was too scary for me to watch alone.", "The film was too frightening for me to watch alone."] },
        { q: "3. When she stared at me, my skin went cold. → GOOSEBUMPS", a: ["Her stare gave me goosebumps.", "When she stared at me, I got goosebumps."] },
        { q: "4. I think that old doll is strange and frightening. → FIND", a: ["I find that old doll strange and frightening.", "I find that old doll creepy."] },
        { q: "5. Craven took the idea from a real news story. → INSPIRED", a: ["Craven was inspired by a real news story.", "The film was inspired by a real news story."] },
        { q: "6. The film is not a true story. It is made up. → BASED", a: ["The film is not based on a true story.", "The film isn't based on a true story. It is made up."] }],
        "Watch out: terrified of / by (not terrified from); inspired by; based on; goosebumps is plural (I got goosebumps)."),
      fsn("Exercise 19 · Fact, story or nobody knows?", [
        ["Michael Myers' mask was a Captain Kirk mask painted white.", 0],
        ["Friday the thirteenth became unlucky because of a famous old legend.", 2],
        ["In one study from 2011, about eight in ten of the sleep deaths had a heart problem.", 0],
        ["Friday the thirteenth brings bad luck.", 1]],
        "Item 2: legends are not established, so N."),

      first("2.2 The mountain mystery · Part 4", "p4.m4a", "Listen. Write down the strange clues the searchers found. Write at least three.", null, "Poslouchej. Napiš aspoň tři podivné stopy, které pátrači našli. Pak napiš tři slova, která jsi nezachytil/a."),
      { type: "write", title: "Exercise 20", instr: "The strange clues. Write at least three.", cz: "Podivné stopy. Napiš aspoň tři.",
        items: [
          { q: "Clue 1", a: ["The tent was cut open from the inside."] },
          { q: "Clue 2", a: ["Footprints of people in socks only."] },
          { q: "Clue 3", a: ["Two bodies almost without clothes.", "Broken branches high in the tree.", "Serious injuries but no wounds on the outside.", "Clothes taken from dead friends."] }] },
      { type: "vocab", title: "Words for Part 4", rows: [
        ["search", "", "A search party went up the mountain.", "pátrání; pátrat"],
        ["mystery", "", "It is still a mystery.", "záhada"],
        ["explain", "", "Nobody can explain it.", "vysvětlit"],
        ["★ eerie", "extra rung", "an eerie silence", "tísnivý, strašidelně tichý"],
        ["★ dread", "extra rung", "She waited with dread.", "tíživá hrůza, obava"],
        ["★ petrified", "extra rung", "He was petrified with fear.", "ztuhlý hrůzou"],
        ["★ spine-chilling", "extra rung", "a spine-chilling story", "mrazivý, děsivý"],
        ["★★ unnerving", "top rung (optional)", "The most unnerving detail is the tent.", "znepokojivý"],
        ["★★ harrowing", "top rung (optional)", "a harrowing story", "otřesný"]] },
      { type: "choose", title: "Exercise 21", level: "Easy", instr: "Choose the best meaning.", cz: "Vyber nejlepší význam.",
        items: [
          { q: "A search party …", o: ["hledá někoho, kdo se ztratil", "slaví narozeniny", "vyrábí stany"], a: 0 },
          { q: "A mystery is …", o: ["historie", "záhada", "mapa"], a: 1 },
          { q: "\"Nobody can explain it.\" means …", o: ["Nikdo to nechce vidět.", "Nikdo to neumí vysvětlit.", "Nikdo to nechce slyšet."], a: 1 },
          { q: "\"an eerie silence\" is …", o: ["tísnivé, strašidelné ticho", "hlasité ticho", "příjemné ticho"], a: 0 },
          { q: "\"She waited with dread.\" means …", o: ["Čekala s tíživou hrůzou.", "Čekala s radostí.", "Čekala dlouho."], a: 0 },
          { q: "If you are petrified, you are …", o: ["trochu ospalý", "ztuhlý hrůzou", "velmi hladový"], a: 1 }] },
      { type: "story", lines: true, title: "Exercise 22", level: "Medium", instr: "Listen again. Fill the gaps with words from the box.", cz: "Poslouchej znovu. Doplň slova z rámečku.",
        box: ["dread", "eerie", "explain", "mystery", "petrified", "search", "unnerving"],
        text: "1. At home, the families waited with growing {1}.\n2. Finally, a {2} party went up the mountain.\n3. There was an {3} silence on the mountain.\n4. Many scientists have tried to {4} it.\n5. Something made them run. They were probably {5}.\n6. It is a spine-chilling {6}.\n7. Extra. The most {7} detail is still the tent.",
        answers: { 1: ["dread"], 2: ["search"], 3: ["eerie"], 4: ["explain"], 5: ["petrified"], 6: ["mystery"], 7: ["unnerving"] } },
      sayAgain("Exercise 23 · Say it again", [
        { q: "0. The mountain was strangely quiet and a bit frightening. → EERIE", a: ["There was an eerie silence on the mountain.", "The mountain was eerie and quiet."] },
        { q: "1. The hikers were so scared that they could not move. → TOO", a: ["The hikers were too scared to move.", "The hikers were too petrified to move."] },
        { q: "2. People went up the mountain to look for the hikers. → SEARCH", a: ["A search party went up the mountain to look for the hikers."] },
        { q: "3. Nobody knows why the hikers left the tent. → MYSTERY", a: ["It is still a mystery why the hikers left the tent.", "Why the hikers left the tent is a mystery."] },
        { q: "4. The families were very afraid of the bad news. → DREAD", a: ["The families waited for the bad news with dread."] },
        { q: "5. Some scientists think an avalanche is the reason. → EXPLAINS", a: ["Some scientists think an avalanche explains what happened."] },
        { q: "6. Extra. The story gave us a cold feeling down our backs. → SUCH", a: ["It was such a spine-chilling story.", "It was such a spine-chilling story that we felt cold."] }]),
      fsn("Exercise 24 · Fact, story or nobody knows?", [
        ["The tent was cut open from the inside.", 0],
        ["Russian officials said in 2020 that it was an avalanche.", 0],
        ["A small avalanche explains everything that happened to the hikers.", 2],
        ["Yuri was the only person from the trip who came home.", 0]],
        "Item 2 is a fact about what officials said, not about what happened. Item 3: the study explains only some of the injuries."),

      first("2.3 The devil made me do it · Part 5", "p5.m4a", "Listen. What did the lawyer want to say? What did the judge decide?",
        "A true court case: a real man died, so tell it carefully. No jokes about the death.",
        "Poslouchej. Co chtěl říct obhájce? Jak rozhodl soudce? Pak napiš tři slova, která jsi nezachytil/a."),
      { type: "write", title: "Exercise 25", instr: "Answer the two questions.", cz: "Odpověz na obě otázky.",
        items: [
          { q: "The lawyer wanted to say:", a: ["That Johnson was not guilty because he was possessed."] },
          { q: "The judge decided:", a: ["He refused (no evidence), so the jury never heard it."] }] },
      { type: "vocab", title: "Words for Part 5", rows: [
        ["trial", "", "The trial lasted two weeks.", "soudní proces"],
        ["judge", "", "The judge said no.", "soudce"],
        ["guilty", "", "The jury found him guilty.", "vinný"],
        ["possessed", "", "They said the boy was possessed.", "posedlý"],
        ["★ evidence", "extra rung", "There was no evidence.", "důkaz(y)"],
        ["★ claim", "extra rung", "She claimed it was true.", "tvrdit; tvrzení"],
        ["★ sentenced", "extra rung", "He was sentenced to ten years.", "odsouzen (k trestu)"],
        ["★ manslaughter", "extra rung", "He was guilty of manslaughter, not murder.", "zabití (ne vražda)"],
        ["★★ sinister", "top rung (optional)", "It is a sinister story.", "zlověstný"]] },
      { type: "choose", title: "Exercise 26", level: "Easy", instr: "Choose the best meaning.", cz: "Vyber nejlepší význam.",
        items: [
          { q: "A trial is …", o: ["soudní proces", "výlet", "zkouška v obchodě"], a: 0 },
          { q: "The judge is the person who …", o: ["hájí obžalovaného", "rozhoduje u soudu", "píše noviny"], a: 1 },
          { q: "If a jury finds someone guilty, it decides that he …", o: ["je nevinný", "lže", "to udělal"], a: 2 },
          { q: "\"The boy was possessed.\" means …", o: ["Chlapec byl posedlý (podle rodiny ovládaný démonem).", "Chlapec byl nemocný.", "Chlapec byl bohatý."], a: 0 },
          { q: "\"There was no evidence.\" means …", o: ["Nebyl žádný soudce.", "Nebyl žádný svědek.", "Nebyly žádné důkazy."], a: 2 },
          { q: "\"She claimed that it was true.\" means …", o: ["Tvrdila, že je to pravda.", "Doufala, že je to pravda.", "Ukázala, že je to pravda."], a: 0 }] },
      { type: "story", lines: true, title: "Exercise 27", level: "Medium", instr: "Listen again. Fill the gaps with words from the box.", cz: "Poslouchej znovu. Doplň slova z rámečku.",
        box: ["claimed", "evidence", "guilty", "judge", "possessed", "trial", "sinister"],
        text: "1. Before this, a local family had said that their young son was {1} by a demon.\n2. The day after the killing, Lorraine Warren {2} that Johnson was possessed too.\n3. At the {3}, Johnson's lawyer first wanted to say that Johnson was not guilty because he was possessed.\n4. But the {4} refused.\n5. The judge said there was no {5} that possession could be a defence.\n6. In the end, the jury found Johnson {6} of manslaughter, not murder.\n7. Extra. It is a {7} story, but the only thing we know for sure is that a real man died.",
        answers: { 1: ["possessed"], 2: ["claimed"], 3: ["trial"], 4: ["judge"], 5: ["evidence"], 6: ["guilty"], 7: ["sinister"] } },
      sayAgain("Exercise 28 · Say it again", [
        { q: "0. Johnson went to court for killing his landlord. → TRIAL", a: ["Johnson went on trial for killing his landlord.", "Johnson was put on trial for killing his landlord."] },
        { q: "1. The family said a demon controlled the boy. → POSSESSED", a: ["The family said the boy was possessed by a demon.", "The family said a demon possessed the boy."] },
        { q: "2. There was no proof, so the judge refused it. → LACK", a: ["Because of a lack of evidence, the judge refused it.", "The judge refused it because of the lack of proof."] },
        { q: "3. The jury decided that Johnson did it. → GUILTY", a: ["Johnson was found guilty by the jury.", "The jury found Johnson guilty."] },
        { q: "4. Lorraine Warren said he was possessed. → CLAIM", a: ["Lorraine Warren made the claim that he was possessed."] },
        { q: "5. A judge gave him ten to twenty years in prison. → SENTENCED", a: ["He was sentenced to ten to twenty years in prison."] },
        { q: "6. Extra. It was a frightening and evil story. → SINISTER", a: ["There was something sinister about the story.", "The story was frightening and sinister."] }]),
      fsn("Exercise 29 · Fact, story or nobody knows?", [
        ["The judge refused the possession defence.", 0],
        ["The jury found Johnson guilty of manslaughter.", 0],
        ["Johnson killed Alan Bono because a demon possessed him.", 1],
        ["The case became famous as \"the devil made me do it\".", 0]]),
      { type: "text", title: "Read the transcripts · Lesson 2", instr: "Read only after listening.", cz: "Čti až po poslechu.",
        html: "<details class=\"wfile\"><summary><b>Show the transcripts</b></summary><h3>2.1 Three horror films</h3><p>Now three famous horror films. Each one has a real story behind it.</p><p>Film number one: Halloween, from 1978. In the film, a boy kills his sister on Halloween night. Fifteen years later, he comes back to his town. He wears a white mask. His name is Michael Myers.</p><p>Here is a surprise about the mask. It was a mask of Captain Kirk, from the television series Star Trek. The film crew bought it in a shop and painted it white.</p><p>And here is the real story. The director, John Carpenter, visited a hospital in Kentucky when he was a student. There he met a young patient with a cold, empty stare. Carpenter found the stare creepy, and he used it for his character. The film is not based on a true story, but the stare was real.</p><p>Film number two: A Nightmare on Elm Street, from 1984. In this film, a killer attacks teenagers in their dreams. If they die in the dream, they die in real life. The idea of a killer in your dreams gives many people goosebumps. The teenagers are terrified of falling asleep, because that is where the killer finds them. His name is Freddy Krueger. He has a burned face, a red and green sweater, and a glove with knives.</p><p>The director, Wes Craven, was inspired by real life. As a boy, he saw an old man outside his window. The man stared at him, and then walked away. A stranger staring through a window is a creepy idea, and it gives many people goosebumps. Craven also named the killer after a boy who bullied him at school.</p><p>There is a sadder story too. In the late 1970s and early 1980s, a newspaper in Los Angeles wrote about refugees from Southeast Asia who died in their sleep. Craven said that one story was about a boy who was afraid to sleep. The boy died in the middle of a nightmare. At the time, doctors could not explain these deaths. Today, many doctors think that hidden heart problems explain a lot of them, but not every case. Doctors later gave these deaths a name. In one study from 2011, about eight in ten cases had a heart problem.</p><p>Film number three: Friday the Thirteenth, from 1980. Young people work at a summer camp called Camp Crystal Lake, and someone is killing them, one by one. As far as we know, the film is not based on a real event. The producer was inspired by the success of Halloween, and he wanted to make something similar. It worked. The film cost less than a million dollars, and it made almost sixty million.</p><p>The title comes from a superstition. In many Western countries, Friday the thirteenth is an unlucky day. Nobody knows for sure where this idea comes from. In 1881, in New York, a group called the Thirteen Club met on Friday the thirteenth. They wanted to show that the superstition was false. In Spanish-speaking countries and in Greece, the unlucky day is Tuesday the thirteenth. In Italy, it is Friday the seventeenth. Some people are terrified of Friday the thirteenth, and there is a very long name for this fear.</p>" +
          "<h3>2.2 The mountain mystery</h3><p>This is a true story, and it is a famous mystery.</p><p>In January 1959, ten hikers, mostly university students from what was then the Soviet Union, went on a winter trip in the Ural Mountains. Their leader was a twenty-three-year-old student called Igor Dyatlov. They were experienced hikers, and the weather was freezing. Early in the trip, one student, Yuri, felt ill, so he went home. Nine people continued. On the first of February, a snowstorm came. The group stopped on an open mountain slope and put up their tent for the night.</p><p>Weeks later, the group had not come back. At home, the families waited with growing dread. They asked for a search. Finally, a search party went up the mountain. On the twenty-sixth of February, they found the tent. It was empty and half covered in snow. All the shoes and clothes were still inside. Then the searchers saw something strange. The tent had been cut open, from the inside.</p><p>Footprints led away from the tent, towards a forest. Some of the people were wearing only socks. The footprints went on for about five hundred metres. Then the snow covered them. There was an eerie silence on the mountain.</p><p>At the edge of the forest, under a tall tree, the searchers found a small fire that had gone out. Two of the hikers were lying there, almost without clothes. They had died from the cold. Branches high in the tree were broken. Between the tree and the tent, the searchers found three more bodies. It looked as if they were trying to walk back. The night had been extremely cold, about thirty degrees below zero. Five hikers were dead, and four were still missing.</p><p>The last four hikers were not found until May. They were under four metres of snow, in a ravine near the tree. Three of them had very serious injuries to the chest and head. But there were no wounds on the outside of their bodies. Some were wearing clothes that belonged to their dead friends.</p><p>The investigators wrote that the group died because of a \"compelling natural force\". Then the case was closed, and the files were kept secret.</p><p>Yuri was the only person from the trip who came home. For sixty years, people asked: what was this force? Many scientists have tried to explain it. In 2020, Russian officials said it was an avalanche. In 2021, two scientists in Switzerland said that a small avalanche could explain some of the injuries. One of them said: \"We don't want to pretend that we have solved it.\" But many people disagree. The most unnerving detail is still the tent. Why did experienced hikers cut their own tent open? Why did they run out into the freezing night, some of them without shoes? Something made them run. They were probably petrified. Nobody can explain it for sure. It is a spine-chilling mystery.</p>" +
          "<h3>2.3 The devil made me do it</h3><p>This last story is a true court case from the United States. A real man died, so we tell it carefully.</p><p>In February 1981, in Brookfield, Connecticut, a young man called Arne Johnson killed his landlord, Alan Bono, with a knife. Bono died a few hours later. Johnson was charged with murder.</p><p>Before this, a local family had said that their young son was possessed by a demon. They asked two famous investigators of the supernatural, Ed and Lorraine Warren, for help. The day after the killing, Lorraine Warren claimed that Johnson was possessed too.</p><p>At the trial, Johnson's lawyer first wanted to say that Johnson was not guilty because he was possessed. But the judge refused. The judge said there was no evidence that possession could be a defence. So the jury never heard that idea.</p><p>In the end, the jury found Johnson guilty of manslaughter, not murder. The verdict came in November 1981, and the sentence in December. He was sentenced to ten to twenty years in prison, and he served about five.</p><p>After the trial, the case became famous as \"the devil made me do it\", and it later appeared in books and films. But many people doubt this claim of possession. One member of the family later said that the Warrens' story was a hoax. The court never accepted it. It is a sinister story, but the only thing we know for sure is that a real man died.</p></details>" },

      { type: "sort", title: "2.4 Closing the ladder · Exercise 30", img: "pumpkin.png",
        instr: "Sort the words: how I feel, what causes it, or an extra rung. Then put each column in order, from a little scared to very scared, and tell your teacher why: \"I think … is stronger than … because …\". There is no perfect answer.",
        cz: "Roztřiď slova: jak se cítím, co to způsobuje, nebo extra příčka. Pak je seřaď od trochu vyděšený po hodně vyděšený a řekni proč.",
        teacher: "Model ladders. How I feel: afraid · scared · frightened · terrified · petrified. What causes it: spooky · creepy · scary · eerie · spine-chilling. Extra: unnerving · sinister · macabre · harrowing · visceral. Accept neighbours swapped; afraid and scared are close.",
        cols: ["How I feel", "What causes it", "Extra rungs"],
        items: [["afraid", 0], ["scared", 0], ["frightened", 0], ["terrified", 0], ["petrified", 0], ["spooky", 1], ["creepy", 1], ["scary", 1], ["eerie", 1], ["spine-chilling", 1], ["unnerving", 2], ["sinister", 2], ["harrowing", 2]] },
      { type: "discuss", title: "Exercise 31 · A", intro: "Pick the questions you like. Use: In my opinion … · I think … because … · Some people say … but I … · For example …", questions: [
        "Do you have a lucky number, a lucky day or a lucky thing?",
        "Which of the four superstitions from Part 1 do you follow, even a little?",
        "What is your favourite thing about Halloween: the costumes, the sweets, the films, or something else?",
        "Have you ever been in a haunted house or a spooky place? What was it like?"] },
      { type: "discuss", title: "Exercise 32 · B", questions: [
        "Should Czech children celebrate Halloween, or keep older traditions such as Dušičky? Why?",
        "Why do people enjoy being scared by films and haunted houses?",
        "Which of the five stories was the scariest for you? Choose a rung on the Fear Ladder.",
        "Is it a good idea to believe in luck? Why, or why not?"] },
      { type: "discuss", title: "Exercise 33 · C", questions: [
        "A film is \"inspired by a true story\". Does \"true\" make it scarier, or is it disrespectful to the real people?",
        "Imagine you are an investigator in the mountain mystery. What do you check first, and why?",
        "Should the media tell dramatic stories about real deaths for entertainment?",
        "Are superstitions harmless? When can they become a problem?"] },
      { type: "discuss", title: "Exercise 34 · My second answer",
        intro: "Tell your teacher again: what is the scariest thing that ever happened to you? Count the Fear Ladder words you use: scared · afraid · frightened · terrified · creepy · goosebumps · nightmare · spooky · eerie · petrified · dread.",
        teacher: "Compare with the first answer in 1.1 and with your gap list.", timer: 90, questions: [] },
      { type: "write", title: "Payoff", instr: "Finish the sentence. Use one Fear Ladder word.", cz: "Dokonči větu. Použij jedno slovo z Fear Ladder.",
        items: [{ q: "The scariest thing in this pack was … because it was …", a: ["The scariest thing in this pack was the mountain mystery because it was eerie."] }] },
      { type: "practice", title: "More practice", items: [["fear-quiz", "scared or scary?", "Quiz · B1"], ["fear-gap", "Fear words: fill the gap", "Gap fill · B1"]] }
    ]}
    ]
  };
})();
