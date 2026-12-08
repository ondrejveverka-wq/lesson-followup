/* Linking Words, Part 1: Contrast (B1-B2). Design: the purple AI-unit look of its PDF. */
window.LESSONS = window.LESSONS || {};
window.LESSONS["linking-contrast"] = {
  title: "Linking Words: Contrast",
  sub: "Although, despite, whereas: say the other side.",
  level: "B1-B2", topic: "Grammar · AI and technology", minutes: "60-120",
  summary: "Linking words for contrast, told through AI stories: a lawyer and a chatbot, an agent that plans a weekend. Part 1 (B1): but, although, though, however. Part 2 (B2): even though, despite / in spite of, whereas, on the other hand.",
  cover: "../assets/thumbs/linking-words.jpg",
  pdf: null,
  theme: {
    hf: "Georgia, 'Times New Roman', serif", bf: "Inter, system-ui, -apple-system, sans-serif",
    ink: "#221B45", ink2: "#3B3363", muted: "#68628A",
    accent: "#3D2E85", gold: "#B7A6F2", warm: "#6A52C4",
    page: "#F3F1FA", card: "#FFFFFF", soft: "#F7F5FD", soft2: "#E8E3FA", line: "#DCD5F2",
    th: "#3D2E85", thInk: "#FFFFFF",
    hero: "linear-gradient(160deg,#2E2466 0%,#4A3A99 55%,#7E6BCB 100%)", heroInk: "#FFFFFF", heroEyebrow: "#CFC6F5", bar: "#2E2466"
  },
  bundle: { title: "Linking Words: Contrast, Addition, Reason and result", more: ["Part 2: Reason and result (because of, therefore, so that…)", "Part 3: Addition (moreover, as well as, not only…)", "Student Book and Teacher Book PDFs for all three parts"] },
  parts: [
  { label: "Start", blocks: [
    { type: "vocab", title: "AI word bank", teacher: "Teach these before Exercise 1 and keep the focus on the linking words. For B2 students, hide the Czech column.",
      rows: [
        ["chatbot", "a program you type or talk to, and it answers like a person", "I asked a chatbot to explain the rules of chess.", "chatbot"],
        ["prompt", "the text or question you give to an AI so it can answer", "My prompt was too short, so the answer was useless.", "zadání pro AI"],
        ["agent", "an AI that does tasks for you, not only answers questions", "An AI agent booked my flight and my hotel.", "AI agent (samostatně jednající AI)"],
        ["rely on", "to need something and believe it will work", "I rely on my phone to wake me up.", "spoléhat se na"],
        ["trust", "to believe that someone or something is honest and correct", "I don't fully trust chatbots with numbers.", "věřit, důvěřovat"],
        ["save time", "to do something faster, so you have more free time", "Translation apps save time when you travel.", "ušetřit čas"],
        ["invent", "to say something that is not true but sounds real", "The chatbot invented a book that does not exist.", "vymyslet si"],
        ["reliable", "something you can trust to work well every time", "My old car is more reliable than my new laptop.", "spolehlivý"]
      ] },
    { type: "text", title: "Warm-up: the lawyer and the chatbot",
      html: "<p class=\"reading\">In 2023, an American lawyer had a big court case and not much time. He asked a chatbot to find old cases that could help him. The chatbot answered in seconds and gave him six cases. The problem: none of them were real. The chatbot had invented them. The judge was not happy, and the lawyer had to explain in court what happened.</p>" },
    { type: "discuss", title: "Talk about it", questions: [
        "Would you have checked the cases? Why, or why not?",
        "Do you check what a chatbot tells you? How?",
        "Whose fault was it: the lawyer's or the chatbot's?"] },
    { type: "text", title: "Two sentences that fight",
      html: "<p class=\"board\">The chatbot was fast.<br>The chatbot invented the cases.</p><p>These two sentences fight each other. How can you put them into one sentence? Try it in any way you can.</p>",
      teacher: "Let the student try, then say: \"Today you get a toolbox of words for exactly this.\" Do not teach any rule yet." }
  ]},
  { label: "Part 1 · B1", blocks: [
    { type: "choose", title: "Exercise 1: Choose the word", level: "Easy",
      instr: "Choose the word that fits.", cz: "Vyber slovo, které se hodí.",
      example: "Chatbots are fast. ___, they sometimes invent facts. → <b>However</b>, because the second sentence starts a new idea.",
      items: [
        { q: "___ chatbots are fast, I still check the answers.", o: ["Although", "However", "So"], a: 0, f: "Do you check what a chatbot tells you? How?" },
        { q: "Chatbots are fast. ___, I still check the answers.", o: ["Although", "Because", "However"], a: 2 },
        { q: "The answer came in two seconds. It was wrong, ___.", o: ["because", "though", "although"], a: 1 },
        { q: "I use AI at work, ___ I don't trust it completely.", o: ["however", "so", "although"], a: 2, f: "Which AI tool do you use, and for what?" },
        { q: "___ the prompt was very short, the answer was excellent.", o: ["Unless", "Although", "However"], a: 1 },
        { q: "My teacher doesn't like AI. ___, she uses it to prepare her lessons.", o: ["However", "Although", "Because"], a: 0 },
        { q: "An AI agent can book a whole holiday for you. It can make expensive mistakes, ___.", o: ["although", "because", "though"], a: 2, f: "Would you let an AI agent spend your money? What would you check first?" },
        { q: "I like writing prompts. ___, it takes me a long time.", o: ["Though", "Although", "However"], a: 2 }
      ],
      why: "In 3 and 7 only <i>though</i> can sit at the end of a sentence. In 4 <i>however</i> cannot join two parts with only a comma, and <i>so</i> gives the wrong logic. In 5 <i>unless</i> is not a contrast word. In 6 and 8 the gap starts a new sentence and is followed by a comma: only <i>however</i> works." },
    { type: "write", title: "Exercise 2: Fix the sentence", level: "Medium",
      instr: "Each sentence has a mistake in the linking word or the punctuation. Say it correctly, then write it.", cz: "V každé větě je chyba ve spojovacím výrazu nebo v interpunkci. Řekni větu správně a pak ji napiš.",
      example: "AI is fast however it makes mistakes. → AI is fast. However, it makes mistakes.",
      items: [
        { q: "Although chatbots are cheap they make mistakes.", a: ["Although chatbots are cheap, they make mistakes."] },
        { q: "Chatbots are cheap, however they make mistakes.", a: ["Chatbots are cheap. However, they make mistakes.", "Chatbots are cheap; however, they make mistakes."] },
        { q: "However chatbots are cheap, they make mistakes.", a: ["Although chatbots are cheap, they make mistakes."], f: "Think of a tool that is free. What is the catch?" },
        { q: "I trust it. Although, I always check.", a: ["I trust it. However, I always check.", "I trust it, although I always check."] },
        { q: "It was free. However it was slow.", a: ["It was free. However, it was slow."] },
        { q: "Chatbots are useful however, they are not perfect.", a: ["Chatbots are useful. However, they are not perfect."] }
      ],
      why: "1: comma after the <i>although</i> part. 2, 5, 6: full stop before <i>however</i>, comma after. 3: <i>however</i> cannot join two clauses, use <i>although</i>. 4: <i>although</i> needs its own clause." },
    { type: "story", title: "Exercise 3: Complete the story", level: "Medium",
      instr: "Drag a word into each gap, or tap a word and then a gap. You can use each word more than once.", cz: "Přetáhni slovo do každé mezery, nebo klepni na slovo a pak na mezeru. Každé slovo můžeš použít víckrát.",
      example: "The photo looked real, ___ it was made by AI. → <b>but</b>, because the second part is the surprise.",
      box: ["though", "however", "although", "but"],
      heading: "Martin and the AI agent",
      text: "Martin asked an AI agent to plan a weekend in Lisbon. {1} he wrote only one short prompt, the plan was ready in two minutes. The flights were cheap, {2} the hotel was far from the centre. The agent also found a lovely restaurant. {3}, it was closed on Sundays! Martin was angry at first, {4} he had to admit that the agent saved him a lot of time. In the end the trip was great. The hotel room was very small, {5}. {6} Martin will rely on an agent again, he will check every detail himself next time.",
      answers: { 1: ["although", "though"], 2: ["but", "although", "though"], 3: ["however"], 4: ["but"], 5: ["though"], 6: ["although", "though"] },
      follow: { 3: "Has an app or a GPS ever sent you to a place that was closed or wrong? What happened?", 5: "What is the worst hotel or restaurant you ever chose from an app?" },
      why: "1 and 6 start a sentence and the next part has a comma: <i>Although</i> (or <i>Though</i>). 2: <i>but</i>, <i>although</i> and <i>though</i> all work. 3 starts a new sentence: only <i>However</i>. 4: only <i>but</i> keeps the logic. 5 sits at the end: only <i>though</i>." },
    { type: "write", title: "Exercise 4: Join the sentences", level: "Hard",
      instr: "Join the two sentences into one with the word in brackets. Keep the order of the ideas. Watch the punctuation.", cz: "Spoj dvě věty do jedné pomocí slova v závorce. Zachovej pořadí myšlenek. Pozor na interpunkci.",
      example: "The chatbot is fast. It makes mistakes. (although) → Although the chatbot is fast, it makes mistakes.",
      items: [
        { q: "AI can write an email in seconds. I always read it again. (but)", a: ["AI can write an email in seconds, but I always read it again."] },
        { q: "Translation apps are useful. They are not always reliable. (although)", a: ["Although translation apps are useful, they are not always reliable.", "Translation apps are not always reliable, although they are useful."] },
        { q: "The chatbot gave a strange answer. My prompt was clear. (though)", a: ["The chatbot gave a strange answer, though my prompt was clear."], f: "Tell me about a time when a tool did not work, and you did everything right." },
        { q: "I trust my GPS. I still look at the map. (however)", a: ["I trust my GPS. However, I still look at the map.", "I trust my GPS; however, I still look at the map."] },
        { q: "An AI agent can save you time. It can also make an expensive mistake. (although)", a: ["Although an AI agent can save you time, it can also make an expensive mistake.", "An AI agent can save you time, although it can also make an expensive mistake."], f: "Name one task you would give to an agent today and one you would never give. Why?" },
        { q: "My AI-written text got a good mark. I felt a bit guilty. (though)", a: ["My AI-written text got a good mark. I felt a bit guilty, though."] }
      ],
      why: "Common mistakes: a missing comma after the <i>although</i> part (2, 5) and <i>however</i> between two clauses with only a comma (4). In 3 and 6 you must use the word in brackets, so <i>but</i> is not the answer." , teacher: "Do not accept <i>but</i> for 3 and 6." },
    { type: "grammar", title: "Grammar box: contrast words (B1)",
      html: "<p><b>The big idea:</b> two facts fight each other. The contrast word tells the listener where the surprise is. The idea after <i>although</i> is the weaker one; the main message is the other part.</p><table><thead><tr><th>Word</th><th>Where it goes</th><th>Punctuation</th><th>Example</th></tr></thead><tbody><tr><td><b>but</b></td><td>between two parts, in the middle only</td><td>comma before <i>but</i></td><td>Chatbots are fast, but they make mistakes.</td></tr><tr><td><b>although</b></td><td>at the start of a part: in front or in the middle</td><td>comma after the <i>although</i> part, if it comes first</td><td>Although chatbots are fast, they make mistakes.</td></tr><tr><td><b>though</b></td><td>like <i>although</i>, and also at the very end</td><td>comma before it at the end</td><td>Chatbots are fast. They make mistakes, though.</td></tr><tr><td><b>however</b></td><td>at the start of a new sentence</td><td>full stop before, comma after</td><td>Chatbots are fast. However, they make mistakes.</td></tr></tbody></table><p><b>Three mistakes to avoid</b></p><table><tbody><tr><td>Comma and <i>however</i> only</td><td class=\"bad\">Chatbots are cheap, however they make mistakes.</td><td>Use a full stop (or a semicolon) before <i>however</i>.</td></tr><tr><td><i>However</i> as <i>although</i></td><td class=\"bad\">However chatbots are cheap, they make mistakes.</td><td><i>However</i> cannot join two parts. Use <i>although</i>.</td></tr><tr><td><i>Although</i> on its own</td><td class=\"bad\">I trust it. Although, I always check.</td><td>I trust it, although I always check.</td></tr></tbody></table><p><b>Quick trick:</b> if you can say <i>but</i> without changing the meaning, you have a contrast. Two parts in one sentence: <i>but, although, though</i>. Two sentences: <i>however</i>.</p>" }
  ]},
  { label: "Part 2 · B2", blocks: [
    { type: "text", title: "B2 starts here",
      html: "<p>Part 1 words joined two full sentences. Part 2 words behave differently:</p><ul><li><b>even though</b>: <i>although</i>, but stronger</li><li><b>despite / in spite of</b>: they need a noun or an -ing form, not a full sentence</li><li><b>whereas</b>: it compares two different things</li><li><b>on the other hand</b>: it shows the other side of one thing</li></ul>" },
    { type: "grammar", title: "Station 1: even though",
      html: "<p><b>even though</b> = <i>although</i>, but stronger. Use it when the surprise is big.<br>Pattern: <b>even though + subject + verb</b> (a full sentence).</p><ul><li>Even though the answer came in two seconds, it was wrong.</li><li>I still check the answers, even though I trust the chatbot.</li></ul><p><b>Watch out:</b> there is no <i>even although</i>. And <i>even though</i> needs a full sentence, never a noun.</p>",
      teacher: "Check: \"Is <i>even though the price</i> correct? Why not?\" (No: <i>the price</i> has no verb.)" },
    { type: "choose", title: "Station 1 · Spot", level: "Easy", instr: "Which sentence is correct?", cz: "Která věta je správně?",
      items: [
        { q: "Which one is right?", o: ["Even though the app is free, I don't use it.", "Even although the app is free, I don't use it."], a: 0 },
        { q: "Which one is right?", o: ["Even though his trust in the chatbot, he checks every number.", "Even though he trusts the chatbot, he checks every number."], a: 1 },
        { q: "Which one is right?", o: ["The agent booked the wrong hotel, even though I gave it all the details.", "The agent booked the wrong hotel, even though all the details."], a: 0 },
        { q: "Which one is right?", o: ["Even though a clear prompt, the answer was strange.", "Even though I wrote a clear prompt, the answer was strange."], a: 1 }
      , {"q": "Which one is right?", "o": ["Even though the rain, we went out.", "Even though it was raining, we went out."], "a": 1}, {"q": "Which one is right?", "o": ["I trusted the chatbot even though I knew it makes mistakes.", "I trusted the chatbot even I knew it makes mistakes."], "a": 0}, {"q": "Which one is right?", "o": ["Even though the agent is cheap, few people use it.", "Even the agent is cheap, few people use it."], "a": 0}, {"q": "Which one is right?", "o": ["Even though, I checked it twice, it was wrong.", "Even though I checked it twice, it was wrong."], "a": 1}], why: "In 1 <i>even although</i> does not exist; in 2, 3 and 4 <i>even though</i> needs a subject and a verb." },
    { type: "write", title: "Station 1 · Join", level: "Medium", instr: "Join the two sentences with <b>even though</b>. Put it at the start or in the middle.", cz: "Spoj obě věty pomocí <b>even though</b>. Dej ho na začátek, nebo doprostřed.",
      example: "The chatbot is cheap. It is very slow. → Even though the chatbot is cheap, it is very slow.",
      items: [
        { q: "The chatbot answered in two seconds. The answer was wrong.", a: ["Even though the chatbot answered in two seconds, the answer was wrong.", "The answer was wrong, even though the chatbot answered in two seconds."] },
        { q: "I wrote a very clear prompt. The agent did not understand me.", a: ["Even though I wrote a very clear prompt, the agent did not understand me.", "The agent did not understand me, even though I wrote a very clear prompt."], f: "Name something you pay for even though you could get it free." },
        { q: "My friend uses AI every day. He does not trust it.", a: ["Even though my friend uses AI every day, he does not trust it.", "My friend does not trust AI, even though he uses it every day."] },
        { q: "The translation app is free. I never use it.", a: ["Even though the translation app is free, I never use it.", "I never use the translation app, even though it is free."] }
      ], why: "A comma after the <i>even though</i> part when it comes first. No comma is needed (but allowed) when it comes second." },
    { type: "grammar", title: "Station 2: despite / in spite of",
      html: "<p><b>despite</b> and <b>in spite of</b> mean the same as <i>although</i>. The difference is the grammar: after <i>although</i> you need a full sentence, after <i>despite</i> and <i>in spite of</i> you need a <b>noun</b> or an <b>-ing form</b>.</p><table><thead><tr><th>After this…</th><th>…you write</th><th>Example</th></tr></thead><tbody><tr><td>although</td><td>subject + verb</td><td>Although the chatbot is fast, it makes mistakes.</td></tr><tr><td>despite</td><td>a noun</td><td>Despite its speed, the chatbot makes mistakes.</td></tr><tr><td>despite</td><td>an -ing form</td><td>Despite being fast, the chatbot makes mistakes.</td></tr><tr><td>despite the fact that</td><td>subject + verb</td><td>Despite the fact that it is fast, the chatbot makes mistakes.</td></tr><tr><td>in spite of</td><td>exactly the same as despite</td><td>In spite of its speed, the chatbot makes mistakes.</td></tr></tbody></table><p><b>Cut and change, a 3-step trick:</b> 1. Cross out <i>although</i>. 2. Change the verb part into a noun (speed, price, delay) or an -ing form (being fast, checking twice). 3. Check who the -ing is about: it must be the same person or thing as the main subject.</p><p><b>Watch out:</b> <span class=\"bad\">despite of</span>, <span class=\"bad\">in spite</span> without <i>of</i>, <span class=\"bad\">although the delay</span>.</p>" },
    { type: "choose", title: "Station 2 · Spot", level: "Easy", instr: "Which sentence is correct?", cz: "Která věta je správně?",
      items: [
        { q: "Which one is right?", o: ["Despite of the delay, the agent booked the hotel.", "Despite the delay, the agent booked the hotel."], a: 1 },
        { q: "Which one is right?", o: ["In spite of the long prompt, the answer was bad.", "In spite the long prompt, the answer was bad."], a: 0 },
        { q: "Which one is right?", o: ["Despite the delay, the agent booked a seat.", "Although the delay, the agent booked a seat."], a: 0 },
        { q: "Which one is right?", o: ["Despite check twice, she missed the mistake.", "Despite checking twice, she missed the mistake."], a: 1 },
        { q: "Which one is right?", o: ["In spite of the fact that it looked perfect, I checked it.", "In spite of the fact it looked perfect that, I checked it."], a: 0 }
      , {"q": "Which one is right?", "o": ["Despite it was raining, we went out.", "Despite the rain, we went out."], "a": 1}, {"q": "Which one is right?", "o": ["In spite of being tired, she finished the report.", "In spite of she was tired, she finished the report."], "a": 0}, {"q": "Which one is right?", "o": ["Despite the fact that the app is free, few people use it.", "Despite that the app is free, few people use it."], "a": 0}] },
    { type: "story", title: "Station 2 · Fill", level: "Medium",
      instr: "Look at what comes after the gap: a noun or -ing form → <i>despite / in spite of</i>; a subject and a verb → <i>although / even though</i>.", cz: "Podívej se, co je za mezerou: podstatné jméno nebo tvar s -ing → <i>despite / in spite of</i>; podmět a sloveso → <i>although / even though</i>.",
      box: ["although", "even though", "despite", "in spite of"],
      lines: true,
      text: "{1} the chatbot sounded very sure, the answer was wrong.\n{2} using three apps, he still got lost.\n{3} the fact that the answer looked perfect, I checked it.\n{4} its mistakes, I still rely on the chatbot.\nI rely on the chatbot {5} I don't trust it fully.\n{6} the high price, many people buy this chatbot.",
      answers: { 1: ["although", "even though"], 2: ["despite", "in spite of"], 3: ["despite", "in spite of"], 4: ["despite", "in spite of"], 5: ["although", "even though"], 6: ["despite", "in spite of"] },
      follow: { 2: "Have you ever got lost even with a GPS? What happened?", 4: "Which tool do you still use, despite its mistakes?" },
      why: "1 and 5 have a subject and a verb after the gap. 2 has an -ing form, 4 and 6 have a noun, and 3 has <i>the fact that</i>, which only <i>despite / in spite of</i> can take." },
    { type: "write", title: "Station 2 · Cut and change", level: "Medium to hard", instr: "Rewrite with <i>despite</i> or <i>in spite of</i>. The first words are given.", cz: "Přepiš větu s <i>despite</i> nebo <i>in spite of</i>. Začátek věty už máš.",
      items: [
        { q: "Although the prompt was long, the answer was bad. → Despite the …", a: ["Despite the long prompt, the answer was bad."] },
        { q: "Although the agent is cheap, it is not reliable. → Despite being …", a: ["Despite being cheap, the agent is not reliable.", "Despite its low price, the agent is not reliable."] },
        { q: "Although she checked the text twice, she missed the mistake. → Despite check…", a: ["Despite checking the text twice, she missed the mistake."] },
        { q: "Although I like chatbots, I don't trust them with numbers. → In spite of lik…", a: ["In spite of liking chatbots, I don't trust them with numbers."] },
        { q: "Although the agent had all the information, it booked the wrong flight. → Despite hav…", a: ["Despite having all the information, the agent booked the wrong flight."] }
      ], why: "In 2 to 5 the -ing is about the same subject as the main part.", teacher: "Ask the student who the -ing is about." },
    { type: "write", title: "Station 2 · Rewrite", level: "Hard", instr: "Rewrite with the word in brackets. No first words this time. Check who the -ing is about.", cz: "Přepiš větu se slovem v závorce. Tentokrát bez začátku. Zkontroluj, koho se tvar s -ing týká.",
      items: [
        { q: "Although the app is free, many people don't use it. (despite)", a: ["Despite the app being free, many people don't use it."] },
        { q: "Although AI is improving fast, it still invents facts. (in spite of)", a: ["In spite of improving fast, AI still invents facts."] },
        { q: "Although he relies on the chatbot, he checks every number. (despite the fact that)", a: ["Despite the fact that he relies on the chatbot, he checks every number."] },
        { q: "Although the translation was quick, it sounded strange. (in spite of)", a: ["In spite of being quick, the translation sounded strange.", "In spite of its speed, the translation sounded strange."], f: "Do you trust a translation app more for a menu, an email to your boss, or a poem? Why?" },
        { q: "Although the subscription is expensive, many students pay for it. (despite)", a: ["Despite the expensive subscription, many students pay for it.", "Despite the subscription being expensive, many students pay for it."] },
        { q: "Although the answer looked perfect, I checked it. (in spite of)", a: ["In spite of the fact that the answer looked perfect, I checked it.", "In spite of the perfect-looking answer, I checked it."] }
      ], why: "1: <i>Despite being free</i> is wrong, because it is not about the people." },
    { type: "grammar", title: "Station 3: whereas vs on the other hand",
      html: "<p>Neither word is a surprise-fight like <i>although</i>. They are about comparing.</p><table><thead><tr><th></th><th>whereas</th><th>on the other hand</th></tr></thead><tbody><tr><td>What it compares</td><td>two different things (two people, two tools)</td><td>one thing, two sides</td></tr><tr><td>Where it goes</td><td>in the middle of one sentence</td><td>at the start of a new sentence</td></tr><tr><td>Punctuation</td><td>comma before <i>whereas</i></td><td>full stop before, comma after</td></tr><tr><td>Example</td><td>I use a chatbot for emails, whereas my brother uses it for homework.</td><td>A chatbot is fast. On the other hand, it invents facts.</td></tr></tbody></table><p><b>Quick test:</b> two different things → <i>whereas</i>. One thing, and you show its other side → <i>on the other hand</i>.</p>" },
    { type: "sort", title: "Station 3 · Sort", level: "Easy", instr: "Two different things, or one thing with two sides? Drag each pair into a column, or tap it and then tap a column.", cz: "Dvě různé věci, nebo jedna věc ze dvou stran? Přetáhni každou dvojici do sloupce, nebo na ni klepni a pak klepni na sloupec.",
      cols: ["Two different things (whereas)", "One thing, two sides (on the other hand)"],
      items: [
        ["Phones are fast. They have small screens.", 1],
        ["Teachers use chatbots to plan lessons. Students use them to do homework.", 0],
        ["Chatbots can write a text in seconds. They can invent facts.", 1],
        ["A paper map never runs out of battery. A GPS shows live traffic.", 0],
        ["A GPS is easy to use. It can send you the wrong way.", 1],
        ["Young people often learn new apps quickly. Older people often prefer simple tools.", 0]
      ], why: "<i>Whereas</i> compares two different things (teachers and students, a map and a GPS). <i>On the other hand</i> shows two sides of one thing.", teacher: "Ask the student to say why in one sentence (\"It is about two different things\")." },
    { type: "story", title: "Station 3 · Fill", level: "Medium", instr: "Choose <i>whereas</i> or <i>on the other hand</i>. Mind the punctuation.", cz: "Vyber <i>whereas</i>, nebo <i>on the other hand</i>. Pozor na interpunkci.",
      box: ["whereas", "on the other hand"], lines: true,
      text: "I use a chatbot for emails, {1} my brother uses it for homework.\nAI saves time. {2}, it can make us lazy.\nHuman translators are slow, {3} translation apps are instant.\nA GPS is easy to use. {4}, it can send you the wrong way.\nIn my family, my dad trusts AI, {5} my mum never uses it.\nChatbots write fast. {6}, they invent facts.",
      answers: { 1: ["whereas"], 2: ["on the other hand"], 3: ["whereas"], 4: ["on the other hand"], 5: ["whereas"], 6: ["on the other hand"] },
      follow: { 5: "Who in your family trusts technology, and who doesn't?" } },
    { type: "write", title: "Station 3 · Join", level: "Medium to hard", instr: "Join the two sentences with the word in brackets. Mind the punctuation.", cz: "Spoj obě věty slovem v závorce. Pozor na interpunkci.",
      items: [
        { q: "Paper maps never run out of battery. A GPS shows live traffic. (whereas)", a: ["Paper maps never run out of battery, whereas a GPS shows live traffic."] },
        { q: "A chatbot gives you an answer in seconds. You must check it. (on the other hand)", a: ["A chatbot gives you an answer in seconds. On the other hand, you must check it."] },
        { q: "Our school uses an AI tutor. The school next door uses human tutors. (whereas)", a: ["Our school uses an AI tutor, whereas the school next door uses human tutors."], f: "Would you prefer an AI tutor or a human tutor? Why?" },
        { q: "Letting an agent decide saves a lot of time. It can feel strange. (on the other hand)", a: ["Letting an agent decide saves a lot of time. On the other hand, it can feel strange."] }
      ], why: "<i>Whereas</i> can also start the sentence, but that is formal.", teacher: "Accept <i>Whereas</i> at the start, but do not push it." },
    { type: "story", title: "B2 capstone: Priya's agent", level: "Hard", instr: "Fill each gap. Each word can be used more than once.", cz: "Doplň každou mezeru. Každé slovo můžeš použít víckrát.",
      box: ["whereas", "even though", "on the other hand", "in spite of", "although", "despite"],
      text: "Priya asked an AI agent to plan a weekend in Prague. {1} her prompt was very short, the plan was ready in a minute. {2} its low price, the hotel was in a quiet street near the centre. Priya's sister is not a fan of AI, {3} Priya uses it for everything. The agent is fast. {4}, it forgot to check the opening hours of the museum. {5} forgetting the opening hours, the agent saved Priya a lot of time. She will use an agent again, {6} she won't rely on it completely.",
      answers: { 1: ["even though", "although"], 2: ["despite", "in spite of"], 3: ["whereas"], 4: ["on the other hand"], 5: ["despite", "in spite of"], 6: ["although", "even though"] },
      follow: { 3: "Who is more like Priya in your family, and who is more like her sister?" },
      why: "1 and 6 have a subject and a verb; 2 has a noun; 5 has an -ing form about the same subject (the agent); 3 compares two people; 4 shows the other side of the agent." }
  ]},
  { label: "Finish", blocks: [
    { type: "text", title: "All three parts",
      html: "<p>Linking Words has three parts. Each one works on its own.</p><ul><li><a href=\"lesson.html?l=linking-contrast\">Part 1: Contrast</a> (although, however, despite, whereas)</li><li><a href=\"lesson.html?l=linking-reason\">Part 2: Reason and Result</a> (because, due to, therefore, so … that)</li><li><a href=\"lesson.html?l=linking-addition\">Part 3: Addition</a> (also, besides, moreover, not only … but also)</li></ul>" },
    { type: "practice", title: "More practice at home", items: [["linking-contrast-quiz","Contrast: although, however, despite","Quiz · B1"],["linking-contrast-gap","Contrast: fill the gap","Gap fill · B1"],["linking-quiz","Linking words: multiple choice","Quiz · B1"],["linking-sort","What does it show?","Sort · B1"]] },
    { type: "text", title: "Optional homework",
      html: "<p><b>B1, Chatbot test:</b> ask a chatbot a question you already know the answer to. Find one thing it got right and one thing it got wrong. Write two sentences: one with <i>although</i> and one with <i>however</i>.</p><p><b>B2, Two sides:</b> write a short paragraph (five to six sentences) about a tool you use every day. Use <i>whereas</i>, <i>on the other hand</i> and <i>despite</i> once each.</p>" }
  ]}
  ]
};
