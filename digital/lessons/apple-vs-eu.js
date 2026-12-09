/* Apple vs the EU: reported speech through real news (B1-B2). Source: RAMPAGE/00 English lesson plans/Apple_vs_EU/ (Student Book + key). No photos in this pack (cover is emoji). */
window.LESSONS = window.LESSONS || {};
(function () {
  function V(rows) { return { type: "vocab", rows: rows }; }
window.LESSONS["apple-vs-eu"] = {
  title: "Apple vs the EU",
  sub: "Reported speech through real news.",
  level: "B1-B2", topic: "Grammar · reported speech · tech news", minutes: "90",
  summary: "A real news story: Apple delays Siri AI in the EU because of the Digital Markets Act. Three sides (Apple, the EU, the users) give you a reason to report what each said. Reported speech in three patterns, eleven reporting verbs, 21 words about tech and regulation, three exercises and speaking at three levels.",
  cover: "cover.jpg", heroImg: "cover.jpg", pdf: null,
  theme: {
    hf: "Georgia, 'Times New Roman', serif", bf: "Inter, system-ui, -apple-system, sans-serif",
    ink: "#16213A", ink2: "#2A3A5E", muted: "#66728F",
    accent: "#2F4B8A", gold: "#D79B1E", warm: "#8A6200",
    page: "#F3F5FA", card: "#FFFFFF", soft: "#EBEFF8", soft2: "#FFF3D1", line: "#D5DCEC",
    th: "#2F4B8A", thInk: "#FFFFFF",
    hero: "linear-gradient(160deg,#17264A 0%,#2F4B8A 60%,#6C8CC4 100%)", heroInk: "#FFFFFF", heroEyebrow: "#F6D98A", bar: "#17264A"
  },
  bundle: null,
  parts: [
  { label: "Part 1 · The story", blocks: [
    { type: "discuss", title: "Warm-up (books closed)", level: "Easy",
      intro: "Talk first.",
      questions: ["Do you use Siri or another AI assistant? What for?", "Imagine a new phone feature that everyone else gets, but it's missing in your country. How would you feel?", "Why do you think that could happen? Guess before you read."] },
    V([
      ["Digital Markets Act (DMA)", "an EU law that aims to make digital markets more competitive", "The DMA is a new regulation in Europe.", "zákon o digitálních trzích"],
      ["gatekeeper", "a very large technology company that controls access to important digital services", "Apple is a gatekeeper under the DMA.", "„strážce brány“ (velká platforma)"],
      ["interoperability", "the ability of different systems or services to work together", "The DMA demands interoperability.", "interoperabilita (propojitelnost)"],
      ["compliance", "following laws, rules or regulations", "Companies must show compliance with the DMA.", "dodržování pravidel"]
    ]),
    { type: "text", title: "Siri AI is here, just not in Europe",
      html: "<p class=\"reading\">Apple announced a new, much more powerful version of its voice assistant, Siri AI, at its developer conference in June 2026. However, more than 450 million iPhone and iPad users in the European Union will not be able to use it, at least not for now. Apple says the reason is the Digital Markets Act (DMA), a set of rules that the EU created to make digital markets fairer and more open to competition.</p><p class=\"reading\">The DMA requires large technology companies like Apple to allow other companies' AI assistants to access the same device features as Apple's own Siri. Apple argues this is too dangerous. The company says that giving third-party AI systems deep access to a user's device, such as the ability to read messages, make purchases and open files, would create serious security and privacy risks. Apple even proposed a compromise solution called \"Trusted System Agent\", but EU regulators refused it.</p><p class=\"reading\">The EU's position is different. According to EU spokesperson Thomas Regnier, the DMA simply requires fair competition. He argued that Apple is essentially asking for an exemption from the rules, which regulators are not willing to give. The EU says that consumers should have the right to choose which AI assistant they use on their devices, and companies should not be allowed to block competition.</p><p class=\"reading\">This is not the first time EU users have had to wait for Apple features. The first version of Apple Intelligence arrived in the US in October 2024 but only reached the EU in March 2025. This time, Apple has said there is no timeline at all for when Siri AI will arrive in Europe.</p>",
      teacher: "Summarised from four public sources (Apple Newsroom, Gagadget, Euronews, Gadget Hacks). Optional further reading: the Apple Newsroom article 'Due to DMA, Siri AI delayed in EU for iOS 27 and iPadOS 27'." },
    { type: "discuss", title: "Check your understanding", level: "Medium",
      intro: "Answer, then check with your teacher.",
      questions: ["When and where did Apple announce the new Siri AI?", "How many users in the EU can't use it, at least for now?", "Why does Apple say deep access for other AI assistants is dangerous?", "What was \"Trusted System Agent\", and what happened to it?", "Your opinion: is it fair that EU users often wait longer for new features? Would you wait, or switch to another assistant?"],
      teacher: "Answers: 1) At its developer conference in June 2026. 2) More than 450 million iPhone and iPad users. 3) It would create serious security and privacy risks: third-party AI could read messages, make purchases and open files. 4) Apple's compromise solution. EU regulators refused it." },
    V([
      ["regulation", "an official rule made by authorities", "The DMA is a new regulation in Europe.", "nařízení, regulace"],
      ["restriction", "a rule that limits something", "Apple says the law creates restrictions.", "omezení"],
      ["prohibit", "to officially forbid something", "The law does not prohibit new features.", "zakázat"],
      ["obligation", "something you must do", "Apple has new obligations under the DMA.", "povinnost"],
      ["exempt", "free from a rule", "Apple wants to be exempt from some requirements.", "osvobozený, vyjmutý"],
      ["decision", "a choice that has been made", "The company announced its decision.", "rozhodnutí"],
      ["launch", "to introduce a new product", "Apple will launch Siri AI in Europe later.", "uvést na trh"],
      ["feature", "a function of a product", "Siri AI has several new features.", "funkce"],
      ["privacy", "protection of personal information", "Apple focuses heavily on privacy.", "soukromí"],
      ["security", "protection from threats or attacks", "Security is Apple's main concern.", "bezpečnost"],
      ["access", "permission to use something", "Competitors may want access to iPhone features.", "přístup"],
      ["platform", "a system on which software operates", "iOS is Apple's mobile platform.", "platforma"],
      ["competition", "a situation where businesses compete", "The DMA encourages competition.", "konkurence"],
      ["fair", "equal and reasonable", "The EU wants fair competition.", "férový"],
      ["option", "one possible choice", "Consumers need more options.", "možnost"],
      ["provider", "a company that offers a service", "Google is an AI provider.", "poskytovatel"],
      ["competitor", "a rival company", "Apple and Google are competitors.", "konkurent"],
      ["monopoly", "complete control of a market", "The DMA tries to prevent monopolies.", "monopol"]
    ]),
    { type: "discuss", title: "Watch and listen (two short clips)", level: "Medium",
      intro: "Watch each clip twice, then answer. Video 1: \"Apple's Siri AI Delay in Europe: EU Commission Explains\" (start at 0:23, youtu.be/0kd4FMHaa68). Video 2: a YouTube Short on why Siri AI isn't coming to the EU (youtube.com/shorts/G9o4zvFRRjs).",
      questions: ["What reason does the EU spokesperson give for the DMA's requirements?", "According to the video, what does Apple say it's worried about?"],
      teacher: "Answers: 1) Fair competition: the DMA simply requires it, and consumers should be free to choose which AI assistant they use. 2) Security and privacy: giving other AI systems deep access to the device could put users at risk." }
  ]},
  { label: "Part 2 · Reported speech", blocks: [
    { type: "grammar", title: "Three patterns",
      html: "<p>Apple said one thing. The EU said another. Users said a third. To pass on what someone said, you need a <b>reporting verb</b> and the right tense after it.</p><p><b>Pattern 1: general truths and ongoing positions.</b> Present simple reporting verb: the tense inside stays the same.<br><i>The EU argues that competition is important.</i></p><p><b>Pattern 2: what someone said (past).</b> Past simple reporting verb: the tense shifts back one step.<br>“We cannot launch Siri in the EU.” → <i>Apple stated that they could not launch Siri in the EU.</i></p><p><b>Pattern 3: before someone spoke.</b> Past perfect.<br><i>He said that Apple had made a decision to delay the launch.</i></p>" },
    { type: "grammar", title: "The Czech trap",
      html: "<p>Czech doesn't move the tense back after „řekl, že…“. English does.</p><table><thead><tr><th>Wrong</th><th>Right</th><th>Why</th></tr></thead><tbody><tr><td>Apple said that they can't launch Siri.</td><td>Apple said that they couldn't launch Siri.</td><td>past reporting verb → can becomes could</td></tr><tr><td>The EU argues that competition was important.</td><td>The EU argues that competition is important.</td><td>present reporting verb → nothing shifts</td></tr><tr><td>He said that Apple refused to comply.</td><td>He said that Apple had refused to comply.</td><td>the refusal came before he spoke → past perfect</td></tr></tbody></table>" },
    { type: "text", title: "Reporting verbs",
      html: "<p>Eleven verbs. Notice who uses which: Apple insists, regulators demand, experts suggest.</p><table><thead><tr><th>Verb</th><th>In the Apple vs EU story</th></tr></thead><tbody><tr><td><b>argue</b></td><td>The EU argues that competition benefits consumers. Apple argues that privacy must come first.</td></tr><tr><td><b>state</b></td><td>Apple stated that Siri AI would be delayed. Officials stated that no exemption would be granted.</td></tr><tr><td><b>claim</b></td><td>Apple claims that the DMA creates risks. Apple claims that its proposal was rejected.</td></tr><tr><td><b>insist</b></td><td>Apple insists that privacy is essential. The EU insists that all companies follow the rules.</td></tr><tr><td><b>say</b></td><td>EU officials say the law does not block innovation. Experts say the dispute may continue.</td></tr><tr><td><b>suggest</b></td><td>Some experts suggest a compromise. Analysts suggest that negotiations will continue.</td></tr><tr><td><b>believe</b></td><td>Apple believes its solution is safer. The EU believes the law is fair.</td></tr><tr><td><b>demand</b></td><td>The DMA demands interoperability. Regulators demand compliance from gatekeepers.</td></tr><tr><td><b>maintain</b></td><td>Apple maintains that privacy is at risk. The Commission maintains that competition is necessary.</td></tr><tr><td><b>warn</b></td><td>Apple warns about security threats. Experts warn about misuse of AI systems.</td></tr><tr><td><b>refuse</b></td><td>Apple says the EU refused its proposal. Some companies refuse to change their systems.</td></tr></tbody></table>" },
    { type: "choose", title: "Exercise 1 · Spot the reporting verb", level: "Easy",
      instr: "Which word is the reporting verb?", cz: "Které slovo je zpravodajské sloveso?",
      example: "Apple claims that privacy could be harmed. → <b>claims</b>",
      items: [
        { q: "The EU argues that users need more choice.", o: ["argues", "need", "users"], a: 0 },
        { q: "The Commission stated that Apple had requested an exemption.", o: ["stated", "requested", "Commission"], a: 0 },
        { q: "Apple insists that security is the main concern.", o: ["insists", "is", "concern"], a: 0 },
        { q: "Experts suggest that a compromise is possible.", o: ["is", "suggest", "possible"], a: 1 },
        { q: "Regulators maintain that the DMA promotes competition.", o: ["maintain", "promotes", "regulators"], a: 0 },
        { q: "Apple warns that AI systems can be abused.", o: ["can", "abused", "warns"], a: 2 },
        { q: "Critics believe that Apple wants more control.", o: ["wants", "believe", "control"], a: 1 },
        { q: "Officials say that the law applies to everyone.", o: ["say", "applies", "law"], a: 0 },
        { q: "The EU demands that gatekeepers follow the rules.", o: ["follow", "gatekeepers", "demands"], a: 2 }
      ] },
    { type: "write", title: "Exercise 2 · Convert to reported speech", level: "Hard",
      instr: "Write the sentence in reported speech. Check the tense of the reporting verb first.", cz: "Napiš větu v nepřímé řeči. Nejdřív zkontroluj čas zpravodajského slovesa.",
      example: "“We need more time.” Apple · said → Apple said that they needed more time.",
      items: [
        { q: "“We cannot share user data with competitors.” Apple · said", a: ["Apple said that they could not share user data with competitors."] },
        { q: "“The DMA promotes fair competition.” The EU · argues", a: ["The EU argues that the DMA promotes fair competition."] },
        { q: "“We requested an exemption.” Apple · stated", a: ["Apple stated that they had requested an exemption."] },
        { q: "“Apple delayed the launch.” The official · said", a: ["The official said that Apple had delayed the launch."] },
        { q: "“The company refused our proposal.” The Commission · claimed", a: ["The Commission claimed that the company had refused their proposal."] },
        { q: "“Users need more choices.” The EU · believes", a: ["The EU believes that users need more choices."] },
        { q: "“Apple made this decision last month.” The official · said", a: ["The official said that Apple had made the decision the previous month."] },
        { q: "“The company had already prepared a solution.” Apple · stated", a: ["Apple stated that the company had already prepared a solution."] }
      ] },
    { type: "choose", title: "Exercise 3 · Choose the correct tense", level: "Hard",
      instr: "Both gaps must be right.", cz: "Obě mezery musí být správně.",
      items: [
        { q: "The EU official _____ that companies _____ to follow DMA rules.", o: ["say / has", "says / have", "says / has"], a: 1 },
        { q: "Apple _____ that privacy _____ important.", o: ["claim / was", "claimed / had been", "claims / is"], a: 2 },
        { q: "The Commission _____ that Apple _____ an exemption.", o: ["says / request", "said / had requested", "said / requests"], a: 1 },
        { q: "Apple _____ that regulators _____ its proposal.", o: ["state / reject", "stated / had rejected", "states / rejecting"], a: 1 },
        { q: "Experts _____ that negotiations _____ continue.", o: ["suggest / may", "suggested / had", "suggests / might"], a: 0 },
        { q: "The EU _____ that competition _____ consumers.", o: ["argue / benefited", "argued / benefit", "argues / benefits"], a: 2 }
      ] }
  ]},
  { label: "Part 3 · Your turn to talk", blocks: [
    { type: "discuss", title: "Level 1 · Direct opinion questions", level: "Easy",
      intro: "After each answer, your partner reports what you said: \"Petr argued that… / Anna insisted that…\"",
      questions: ["What do you think about Apple's position?", "What do you think about the EU's position?", "Do you agree with either side? Why or why not?", "If you were Apple, what would you do?", "Do you think governments should control big technology companies?"] },
    { type: "discuss", title: "Level 2 · Sentence starters", level: "Medium",
      intro: "Finish the sentence.",
      questions: ["I think Apple is right/wrong because…", "The EU's argument makes sense when…", "I would prefer it if companies…", "One problem with Apple's position is…", "One problem with the EU's position is…", "If I were a user, I would want…"] },
    { type: "discuss", title: "Level 3 · Controversial statements", level: "Hard",
      intro: "Agree or disagree, and give a reason.",
      questions: ["Government should decide what technology companies can and cannot do.", "Privacy is more important than having lots of choices.", "Big technology companies only care about money, not users.", "If a company creates a product, it should be allowed to sell it however it wants.", "Europeans should have the same access to technology as Americans."] },
    { type: "discuss", title: "Payoff", level: "Hard",
      intro: "June 2026. Apple's line on Siri AI in Europe was: \"There is no timeline.\" Report it twice: once as history (Apple said…), and once as if Apple still says it today (Apple says…). Which one needs the tense to move?",
      questions: ["Apple said that there was no timeline. (moves back)", "Apple says that there is no timeline. (stays)"] }
  ]}
  ]
};
})();
