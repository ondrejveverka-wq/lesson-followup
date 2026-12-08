/* Passive to Active (low A2–B1): three speaking lessons, Chase the Word, Explain It and Squeeze It. Content from Ondřej's PTA-1, PTA-2 and PTA-3 books (draft, not yet taught).
   Design: the PDF's navy header, yellow highlight, pale blue rule boxes and the red "Ne / Ano" pairs. No audio. */
(function () {
  function pairs(rows) {
    return "<table><thead><tr><th>Ne · not this</th><th>Ano · say this</th></tr></thead><tbody>" + rows.map(function (r) { return "<tr><td class=\"bad\">" + r[0] + "</td><td>" + r[1] + "</td></tr>"; }).join("") + "</tbody></table>";
  }
  function keep(n) {
    return { type: "write", title: n + " · Words I want to keep", instr: "Write three words you looked for today and want to keep.", cz: "Napiš tři slova, která jsi dnes hledal/a a chceš si je zapamatovat.",
      teacher: "Close the loop: read three to five items from your Gap Log. Ask first, \"What did you want to say here?\", let them try, then give the word. Fix vocabulary first; at most three repeated grammar slips.",
      items: [{ q: "Word 1", a: ["(a word from today, for example: kettle)"] }, { q: "Word 2", a: ["(for example: stir)"] }, { q: "Word 3", a: ["(for example: shrink)"] }] };
  }
  window.LESSONS = window.LESSONS || {};
  window.LESSONS["passive-to-active"] = {
    title: "Passive to Active",
    sub: "Turn the English you know into the English you use",
    level: "A2–B1",
    topic: "Speaking · describe it · explain it · say it faster",
    minutes: "3 lessons",
    summary: "For adults who understand more English than they can say. Three speaking lessons: chase the missing word, explain how you do things and why, and say the same message faster and clearer each round.",
    cover: "../assets/thumbs/passive-to-active.jpg",
    theme: {
      fonts: "https://fonts.googleapis.com/css2?family=Noto+Serif:ital,wght@0,700;1,400&display=swap",
      hf: "'Noto Serif', Georgia, serif", bf: "Arial, Helvetica, sans-serif",
      ink: "#1F2A44", ink2: "#26365E", muted: "#5F6670",
      accent: "#26365E", gold: "#F5C842", warm: "#B3261E",
      page: "#F6F7FA", card: "#FFFFFF", soft: "#EEF1F7", soft2: "#FBF1CF", line: "#DDE1EA",
      th: "#26365E", thInk: "#FFFFFF",
      hero: "#26365E", heroInk: "#FFFFFF", heroEyebrow: "#F5C842", bar: "#26365E"
    },
    bundle: null,
    parts: [
    { label: "Lesson 1 · Chase the Word", blocks: [
      { type: "text", title: "Only this",
        html: "<p>You will practise exactly one skill: <b>saying it anyway when the word won't come</b>. No new words and no new grammar. That is deliberate. Your teacher keeps the time, asks the questions and writes the words you look for. You talk.</p>",
        teacher: "Red lines. 1 Don't hand over the word too fast: a pause is the lesson working. Offer a describe-it prompt first. 2 Don't correct grammar while they speak: write it in your Gap Log (three columns: what they wanted to say / what they said instead / word to give at 1.5). 3 Never leave them in silence: use a question from the Extend bank. You play the doubting skeptic or the curious outsider." },
      { type: "tick", title: "1.1a · My rules today", instr: "Tick the rules you agree with.", cz: "Zaškrtni pravidla, se kterými souhlasíš.",
        items: ["I use the words I already know.", "I keep talking when I can't find a word.", "I describe the word instead.", "A long sentence with mistakes is fine.", "I don't ask for the answer straight away.", "I can stop for a moment to think.", "Short and clear is also fine."] },
      { type: "grammar", title: "Rule · Describe it",
        html: "<p>When you can't find a word, don't stop. Describe it.</p><p><b>It's a thing for …</b> · <b>It's like a …, but …</b> · <b>It's the place where …</b> · <b>It's the opposite of …</b> · <b>It's someone who …</b></p>" + pairs([
          ["It's a thing <b>for open</b> the bottle.", "It's a thing <b>for opening</b> the bottle."],
          ["It's a thing <b>what</b> you use.", "It's a thing <b>that</b> you use."],
          ["I don't know <b>how is it called</b>.", "I don't know <b>what it's called</b>."]]) +
          "<p class=\"ex\"><b>Watch out · Czech speakers often say:</b> \"how is it called\" (jak se tomu říká) → what is it called? · \"a thing what you use\" (co) → a thing that you use · \"for open\" (na otevírání) → for opening.</p>" },
      { type: "story", lines: true, title: "1.1b · Describe it", level: "Easy", instr: "Fill each gap with a word from the box.", cz: "Doplň do každé mezery slovo z rámečku.",
        teacher: "Read each finished sentence aloud. Then ask for one real example: \"Is there a word you looked for this week and couldn't find? Describe it to me.\" Student looks anxious: \"A long sentence with mistakes is better than a short perfect one.\"",
        box: ["for", "like", "where", "opposite", "someone", "kind", "used", "something"],
        text: "1. It's a rainy Tuesday in a café. You need a lid for your cup, but the word won't come. You say: \"It's a thing {1} closing the cup.\"\n2. It's a busy market on Saturday morning. You can't remember \"tangerine\". You say: \"It's {2} an orange, but smaller.\"\n3. It's Sunday at a friend's house. You can't remember \"garage\". You say: \"It's the place {3} you keep the car.\"\n4. It's a tired Friday afternoon at the office. You can't remember \"cheap\". You say: \"It's the {4} of expensive.\"\n5. It's late evening and you want to tell a story about the person next door. You can't remember \"neighbour\". You say: \"It's {5} who lives next to you.\"\n6. It's Monday morning at the train station. You can't remember \"timetable\". You say: \"It's a {6} of list with all the times of the trains.\"\n7. It's lunchtime at work. You can't remember \"stapler\". You say: \"It's a small machine {7} to join papers together.\"\n8. It's a cold evening at home. You can't remember \"blanket\". You say: \"It's {8} you put over you on the sofa to keep warm.\"",
        answers: { 1: ["for"], 2: ["like"], 3: ["where"], 4: ["opposite"], 5: ["someone"] , "6": ["kind"], "7": ["used"], "8": ["something"]} },
      { type: "discuss", title: "1.2 · Three apps forever",
        intro: "Imagine you can only keep three apps on your phone for the rest of your life. Which three, and why? Help for A2: I would choose … because I use it for … · I can't live without it because … · Instead of this app I could …, but it's harder because … Help for B1: Actually … · The thing is … · What I mean is …",
        teacher: "Play the skeptic, kindly. Extend first (stay inside their answer): What do you use it for most? How often do you open it? What would a normal day look like without it? Who do you use it with? Then pushback: Isn't there a free way to do that? What would you do if it stopped working tomorrow? Which one would you give up first? One-word answers: ask only \"What do you use it for?\" until you hear a full sentence. Too generic: \"But why you?\" Fix: nothing. Let go: all grammar.",
        questions: ["It's Monday morning and your phone is almost empty. You can keep one app. Which one, and why?", "It's a long train journey with no Wi-Fi. Which second app do you keep, and what do you use it for?", "It's Sunday evening and you must delete everything except three apps. Which is your third, and why is it better than the one you delete?"] },
      { type: "discuss", title: "1.3 · The mystery object",
        intro: "Your teacher shows you an object. Nobody knows where it came from. Tell its story. Help for A2: I think this … belonged to … · Maybe it opened a … · Nobody threw it away because … Help for B1: My guess is … · It probably … · There's a chance that …",
        teacher: "Take a small everyday object from your bag: a key, a charger, a cable, a lid, a coin, an old receipt, a glove, a ticket. \"Here's a key. Nobody knows where it came from. Tell me its story.\" Extend: What did it open? Who owned it before? How did they feel when they lost it? Pushback: \"I don't think someone would lose a key like that if it really mattered to them.\" Freeze: give a first line, \"It was found in a coat pocket.\" \"I don't know\": \"If you had to guess?\" Let go: tense drift.",
        questions: ["It's late evening and you find this object at the bottom of an old coat pocket. Whose was it?", "It's a rainy Saturday at a flea market. The seller says this object is very important. Why might it be?", "It's the day you move out of a flat. You find this object behind a cupboard. What happened here?"] },
      { type: "discuss", title: "1.4 · The headline story",
        intro: "Read the headline. Tell the whole story: what happened, and why? Help for A2: First, … Then … · I think the reason is … · After that, … Help for B1: The reason might be … · Apparently … · What actually happened was …",
        teacher: "The headlines are invented for this lesson. More: Man calls police because his pizza arrives without pineapple · Woman wins the lottery twice in the same month · Tourist gets lost for three days looking for a toilet · Woman finds 500 euros in old coat, gives it to a stranger · Teacher arrives at school in pyjamas. Play the confused reader. Extend: Where did this happen? What happened right before? How did people react? Pushback: \"That doesn't make sense. Are you sure?\" Only repeats the headline: \"What happened five minutes before?\"",
        questions: ["\"Man in Prague opens umbrella indoors, loses his job.\"", "\"Town bans clapping at school concerts.\"", "\"Dog becomes mayor of small town.\""] },
      { type: "write", title: "1.5 · Words I chased", instr: "Write three words you looked for today and want to keep.", cz: "Napiš tři slova, která jsi dnes hledal/a a chceš si je zapamatovat.",
        teacher: "This is the only place you fix. Read three to five Gap Log items; ask \"What did you want to say here?\" first, then give the word. Vocabulary first; at most three repeated grammar slips. Payoff: \"Pick one object in the room. Without saying its name, tell me what it is, what it's for, and why somebody might keep it for ten years. I'll guess.\"",
        items: [{ q: "Word 1", a: ["a lid"] }, { q: "Word 2", a: ["a receipt"] }, { q: "Word 3", a: ["a flea market"] }] },
      { type: "discuss", title: "Payoff · Guess my object", intro: "Look around the room and pick one object. Without saying its name, tell your teacher what it is, what it's for, and why somebody might keep it for ten years. Your teacher guesses.", questions: [] },
      { type: "write", title: "Think about it · at home", instr: "Answer in English or in Czech.", cz: "Odpověz anglicky nebo česky.",
        items: [{ q: "Which of today's three tasks was hardest to talk about? What do you think made it hard?", a: ["The headline story was hardest, because I had to invent the reason, not only describe it."] }] }
    ]},
    { label: "Lesson 2 · Explain It", blocks: [
      { type: "text", title: "Three rungs",
        html: "<p>Three rungs, from naming the steps to giving the reasons. <b>Rung 1:</b> the steps, words only. <b>Rung 2:</b> full sentences with order words. <b>Rung 3:</b> the reasons.</p><table><thead><tr><th>Order words</th><th>Reason words</th></tr></thead><tbody><tr><td>first · then · after that · finally</td><td>because · that's why · if … then · otherwise</td></tr></tbody></table>",
        teacher: "Three topics follow: tea, laundry, the way to the city centre. One topic per lesson, or all three as a run. Your teacher knows nothing: you play the outsider who has never done it. Payoff: \"Think of one more thing you know how to do: making a sandwich, charging a phone, paying a bill. Explain it to me in four sentences, with the steps in order and one reason for one of the steps.\"" },
      { type: "write", title: "Tea · 1 The steps", instr: "It's a cold Sunday at 4 p.m. A friend from abroad asks you how to make tea. Write the steps. Words only.", cz: "Napiš kroky. Jen slova.",
        items: [{ q: "The steps:", a: ["boil water · tea bag · wait · pour · milk · drink"] }] },
      { type: "discuss", title: "Tea · 2 Teach me to make tea", intro: "Tell your teacher how to make tea. Use full sentences and order words. Your teacher knows nothing about tea, so you have to explain.",
        teacher: "Targets: first, then, after that, finally. Extend: How much water do you use? How long do you wait? Hot milk or cold milk? Pushback: Why can't I just put everything in at once?",
        questions: ["It's a rainy Sunday and I have just moved into a flat. I have a kettle but I've never made tea. Explain it to me.", "It's Monday morning at the office. A new colleague wants tea but doesn't know where to start. Tell them the steps.", "It's evening at a friend's flat. Her tea tastes strange. Explain how you make yours."] },
      { type: "discuss", title: "Tea · 3 Why that way?", intro: "Explain why you do each step in this order. What happens if you change it?",
        teacher: "Targets: because, that's why, if … then, otherwise. Pushback: \"I don't believe that matters. What would really happen?\" / \"Why not use cold water? It's faster.\"",
        questions: ["It's early morning, you're half asleep, and you pour the milk in first. What happens to your tea, and why?", "It's a cold evening and the water isn't hot enough. What happens, and why does it matter?", "It's a rush before work and you skip the waiting step. What happens, and why do you wait?"] },
      { type: "write", title: "Tea · 4 What could it sound like?", level: "Medium",
        instr: "Read the three texts. Then write the words that join the sentences.", cz: "Přečti si tři texty. Pak napiš slova, která spojují věty.",
        teacher: "Accept any version: the task is to find the words, not to label them. \"Mine was like the first one\": \"What small thing could you add to move to the second one?\"",
        items: [
          { q: "Beginner: I boil water. I put tea bag. I wait. I pour milk.", a: ["none"] },
          { q: "A2: First, I boil the water. Then I put the tea bag in the cup. After that, I wait about three minutes. Finally, I add some milk.", a: ["First · Then · After that · Finally"] },
          { q: "B1: First, I boil the water, because tea needs to be really hot. Then I put the tea bag in and wait a few minutes. If you don't wait long enough, the tea is too weak. That's why I always check the colour before I add the milk.", a: ["because · If · That's why (also: First · Then · and · before)"] }] },
      { type: "write", title: "Tea · Fix the sentence", level: "Medium", instr: "Notice: after <b>if</b> we use the present, not <b>will</b>. Fix each sentence.", cz: "Po if používáme přítomný čas, ne will. Oprav každou větu.",
        items: [
          { q: "\"If you will pour the milk first, the tea looks grey.\"", a: ["If you pour the milk first, the tea looks grey."] },
          { q: "\"If you will wait too long, the tea is cold.\"", a: ["If you wait too long, the tea is cold."] },
          { q: "\"If the water will not be hot enough, the tea is weak.\"", a: ["If the water is not hot enough, the tea is weak.", "If the water isn't hot enough, the tea is weak."] }] },
      { type: "write", title: "Laundry · 1 The steps", instr: "It's Sunday evening. A friend who has just moved out asks you how to do the laundry. Write the steps. Words only.", cz: "Napiš kroky. Jen slova.",
        items: [{ q: "The steps:", a: ["sort clothes · put in machine · add soap · choose programme · start · dry"] }] },
      { type: "discuss", title: "Laundry · 2 and 3 Teach me, then tell me why", intro: "Tell your teacher how to do the laundry. Your teacher has never used a washing machine. Then explain why you do each step.",
        questions: ["It's Saturday morning. My flatmate has a pile of clothes and a new machine. Explain what to do.", "It's Monday. You wash a new red T-shirt with white shirts. What happens, and why?", "It's an ordinary evening and you ignore the label on a wool jumper. What can happen?", "It's Sunday and you use the same programme for everything. Why is that a bad idea?"] },
      { type: "text", title: "Laundry · 4 What could it sound like?",
        html: "<table><thead><tr><th>Who?</th><th>What it could sound like</th></tr></thead><tbody><tr><td>Beginner</td><td>I sort clothes. I put in machine. I add soap. I start.</td></tr><tr><td>A2</td><td><b>First</b>, I sort the clothes by colour. <b>Then</b> I put them in the machine and add some washing powder. <b>After that</b>, I choose a programme. <b>Finally</b>, I press start.</td></tr><tr><td>B1</td><td>First, I sort the clothes by colour, <b>because if</b> you wash white and coloured clothes together, the white ones can turn pink. <b>Then</b> I check the labels, because some clothes need a cooler programme. <b>That's why</b> I never use the same programme for everything. <b>Otherwise</b> something can shrink.</td></tr></tbody></table>" },
      { type: "write", title: "Laundry · Fix the sentence", level: "Medium", instr: "Notice: <b>because</b> + a full sentence. <b>Because of</b> + a noun (because of the colour). Fix each sentence.", cz: "Because + celá věta. Because of + podstatné jméno. Oprav každou větu.",
        items: [
          { q: "\"I sort them because of they can change colour.\"", a: ["I sort them because they can change colour."] },
          { q: "\"I check it because of some clothes shrink.\"", a: ["I check it because some clothes shrink."] },
          { q: "\"I use it because of it is wool.\"", a: ["I use it because it is wool.", "I use it because it's wool."] }] },
      { type: "write", title: "The way to town · 1 The steps", instr: "It's Monday morning. A new colleague asks you how you get from your home to the city centre. Write the steps. Words only.", cz: "Napiš kroky. Jen slova.",
        items: [{ q: "The steps:", a: ["leave house · walk to bus stop · take bus · get off · walk to centre"] }] },
      { type: "discuss", title: "The way to town · 2 and 3 Show me the way, then tell me why", intro: "Tell your teacher how you get from your home to the city centre. Your teacher doesn't know the town. Then explain why you go this way.",
        questions: ["It's a rainy Monday and a visitor wants to reach the centre from your street. Tell them the way.", "It's cold and raining. Why do you take the bus and not walk?", "It's rush hour. Why do you get off there and not closer?", "It's 8:05 and you miss your bus. What happens, and why does it matter?"] },
      { type: "text", title: "The way to town · 4 What could it sound like?",
        html: "<table><thead><tr><th>Who?</th><th>What it could sound like</th></tr></thead><tbody><tr><td>Beginner</td><td>I leave house. I walk. I take bus. I walk.</td></tr><tr><td>A2</td><td><b>First</b>, I leave my house. <b>Then</b> I walk to the bus stop. <b>After that</b>, I take the bus for ten minutes. <b>Finally</b>, I walk to the centre.</td></tr><tr><td>B1</td><td>First, I leave my house and walk to the bus stop, <b>because</b> it's too far to walk the whole way. <b>Then</b> I take the bus, which takes about ten minutes. <b>That's why</b> I don't drive. <b>Otherwise</b> I'd have to find parking too.</td></tr></tbody></table>" },
      { type: "write", title: "The way to town · Fix the sentence", level: "Easy", instr: "Notice: we say <b>wait for</b> a person or a thing. Fix each sentence.", cz: "Říkáme wait for. Oprav každou větu.",
        items: [
          { q: "\"I wait the bus for ten minutes.\"", a: ["I wait for the bus for ten minutes."] },
          { q: "\"She waits her friend at the stop.\"", a: ["She waits for her friend at the stop."] },
          { q: "\"We wait the next tram.\"", a: ["We wait for the next tram."] }] },
      { type: "discuss", title: "Payoff · One more thing", intro: "Think of one more thing you know how to do: making a sandwich, charging a phone, paying a bill. Explain it in four sentences, with the steps in order and one reason for one of the steps.", questions: [] },
      keep("Explain It")
    ]},
    { label: "Lesson 3 · Squeeze It", blocks: [
      { type: "text", title: "Same message, less time",
        html: "<p>Same topic every time. Less time every round. You choose what matters most. Start with your main point. Short is fine; clear is better. Keep going when you make a mistake.</p>",
        teacher: "Hold the clock. Stop kindly at the time, even mid-sentence, and never add seconds. Leaving things out is the skill: three main things clearly in a minute beats ten things badly in two. Low A2: 2:00 · 1:30 · 1:00 · upgrade 0:45. A2+ to B1: upgrade 1:00. Worried about the clock: \"The timer isn't a test. It's a game. We aren't counting mistakes.\"" },
      { type: "tick", title: "My rules today", instr: "Tick the rules you agree with.", cz: "Zaškrtni pravidla, se kterými souhlasíš.",
        items: ["Same topic every time.", "Less time every round.", "I choose what matters most.", "Short is fine.", "Clear is better.", "I start with my main point.", "I keep going when I make a mistake."] },
      { type: "discuss", title: "Round 1 · Talk", timer: 120,
        intro: "Choose one topic. You have 30 seconds to think. Don't write. Then talk for two minutes. Notice: keep \"a\" or use the plural: \"My favourite animal is a dog\" or \"I like dogs\", not \"is dog\".",
        teacher: "Write their key points on a Key-Points Strip while they talk. Stops after 20 seconds: ask one keep-going question, then stay silent.",
        questions: ["It's Friday evening and a friend from abroad asks: \"What's your favourite animal, and why?\"", "It's Monday at the coffee machine and a colleague asks: \"What did you do last weekend?\"", "It's a long train journey and a new friend asks: \"What's your home town like?\""] },
      { type: "discuss", title: "Round 2 · Squeeze", timer: 90,
        intro: "Same topic, less time. Choose the three most important points. Start with your main point. Notice: keep the object next to the verb: \"I like dogs very much\", not \"I like very much dogs\".",
        teacher: "Read their key points back, 20 seconds at most. Persona: a friend who has just arrived at the bus stop and knows nothing about the topic.",
        questions: ["Which three points matter most?", "A friend has just arrived at the bus stop and knows nothing about your topic. Tell it again, shorter."] },
      { type: "discuss", title: "Round 3 · Squeeze again", timer: 60,
        intro: "Same topic, shortest time. Keep only your three points. Finish with your main point. Notice: keep \"it\": \"It's very nice\", not \"Is very nice\".",
        questions: ["It's a quick chat at the bus stop and the bus is coming. Tell your topic in one minute."] },
      { type: "match", title: "Safe word, stronger word", level: "Easy", instr: "Match each safe word with a stronger word.", cz: "Spoj každé obyčejné slovo se silnějším.",
        options: ["pleasant", "useful", "huge", "exhausted", "I enjoy", "delicious", "fascinating", "awful"],
        items: [{ q: "nice", a: 0 }, { q: "good", a: 1 }, { q: "very big", a: 2 }, { q: "very tired", a: 3 }, { q: "I like", a: 4 }, {"q": "good (food)", "a": 5}, {"q": "very interesting", "a": 6}, {"q": "very bad", "a": 7}] },
      { type: "discuss", title: "Round 4 · Upgrade", timer: 45,
        intro: "Say it once more, shorter. Use at least two stronger words.",
        questions: ["It's the end of the week and a friend asks for your topic one last time. Use two stronger words.", "It's the bus stop again. Say your main point with one stronger word."] },
      { type: "tick", scale: 5, title: "How smooth did it feel?", instr: "Give each round a number from 1 (hard) to 5 (smooth).",
        items: ["Round 1", "Round 2", "Round 3", "Round 4 (upgrade)"] },
      keep("Squeeze It"),
      { type: "write", title: "Think about it · at home", instr: "Answer in English or in Czech.", cz: "Odpověz anglicky nebo česky.",
        items: [{ q: "In round 3, what did you decide to keep, and what did you throw away? Would you choose the same things next time?", a: ["I kept my main point and one example. I threw away the small details."] }] }
    ]}
    ]
  };
})();
