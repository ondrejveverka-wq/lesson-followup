/* Countries, Nationalities and the verb BE (A2). Source: RAMPAGE/00 English lesson plans/LESSON_PLAN_Countries_of_the_World/ (lesson plan, answer key). The pack's links to external slides and anthem videos are not copied. Emoji flags, no photos. */
window.LESSONS = window.LESSONS || {};
window.LESSONS["countries-nationalities"] = {
  title: "Countries, Nationalities and the verb BE",
  sub: "Where are you from? He is American. He is from America.",
  level: "A2", topic: "Vocabulary + grammar · countries, nationalities, be", minutes: "45-60",
  summary: "Countries and nationalities with the verb BE. Three levels of questions, a flag table for eight countries, nationality vs. 'from + country', 'is famous for', and an anthem-guessing game for the classroom.",
  cover: "cover.jpg", heroImg: "cover.jpg", pdf: null,
  theme: {
    hf: "Georgia, 'Times New Roman', serif", bf: "Inter, system-ui, -apple-system, sans-serif",
    ink: "#12294A", ink2: "#24497A", muted: "#5F7799",
    accent: "#2D6EB5", gold: "#E0A526", warm: "#9A6A00",
    page: "#F0F6FC", card: "#FFFFFF", soft: "#E6F0FA", soft2: "#FFF3D1", line: "#CFE0F2",
    th: "#2D6EB5", thInk: "#FFFFFF",
    hero: "linear-gradient(160deg,#173F72 0%,#2D6EB5 60%,#6AA5DD 100%)", heroInk: "#FFFFFF", heroEyebrow: "#F6D98A", bar: "#173F72"
  },
  bundle: null,
  parts: [
  { label: "Part 1 · Questions and flags", blocks: [
    { type: "discuss", title: "Level 1 · Warm-up", level: "Easy",
      intro: "Answer in full sentences with the verb BE.",
      questions: ["Where are you from?", "What is your nationality?", "Is your city big or small?"],
      teacher: "Model answers: I am from the Czech Republic. / I am Czech. / My city is quite small." },
    { type: "text", title: "Flags, countries, nationalities",
      html: "<table><thead><tr><th>Flag</th><th>Country</th><th>Nationality</th></tr></thead><tbody><tr><td><img class=\"flagimg\" src=\"../assets/icons/flag-us.svg\" alt=\"\" width=\"28\" height=\"28\"></td><td>USA</td><td>American</td></tr><tr><td><img class=\"flagimg\" src=\"../assets/icons/flag-jp.svg\" alt=\"\" width=\"28\" height=\"28\"></td><td>Japan</td><td>Japanese</td></tr><tr><td><img class=\"flagimg\" src=\"../assets/icons/flag-ch.svg\" alt=\"\" width=\"28\" height=\"28\"></td><td>Switzerland</td><td>Swiss</td></tr><tr><td><img class=\"flagimg\" src=\"../assets/icons/flag-es.svg\" alt=\"\" width=\"28\" height=\"28\"></td><td>Spain</td><td>Spanish</td></tr><tr><td><img class=\"flagimg\" src=\"../assets/icons/flag-fr.svg\" alt=\"\" width=\"28\" height=\"28\"></td><td>France</td><td>French</td></tr><tr><td><img class=\"flagimg\" src=\"../assets/icons/flag-it.svg\" alt=\"\" width=\"28\" height=\"28\"></td><td>Italy</td><td>Italian</td></tr><tr><td><img class=\"flagimg\" src=\"../assets/icons/flag-mx.svg\" alt=\"\" width=\"28\" height=\"28\"></td><td>Mexico</td><td>Mexican</td></tr><tr><td><img class=\"flagimg\" src=\"../assets/icons/flag-tr.svg\" alt=\"\" width=\"28\" height=\"28\"></td><td>Turkey</td><td>Turkish</td></tr></tbody></table>",
      teacher: "Show the flag, elicit the country, then the nationality. The nationality is often, but not always, related to the country name." },
    { type: "grammar", title: "Two ways to say where someone is from",
      html: "<p><b>He is American.</b> (nationality, an adjective) = <b>He is from America / the USA.</b> (from + country)</p><p><i>She is French. = She is from France.</i></p><p class=\"ex\"><b>Česky:</b> <i>He is American</i> = je Američan. <i>He is from the USA</i> = je z USA. Národnost se píše s velkým písmenem.</p>" },
    { type: "write", title: "Exercise 1 · Nationality or country?", level: "Easy",
      instr: "Write the other way to say it.", cz: "Napiš druhý způsob, jak to říct.",
      example: "He is from Italy. → He is Italian.",
      items: [
        { q: "She is from France.", a: ["She is French."] }, { q: "He is Japanese.", a: ["He is from Japan."] },
        { q: "They are from Spain.", a: ["They are Spanish."] }, { q: "She is Mexican.", a: ["She is from Mexico."] },
        { q: "He is from Switzerland.", a: ["He is Swiss."] }, { q: "I am Turkish.", a: ["I am from Turkey."] },
        { q: "We are American.", a: ["We are from the USA.", "We are from America."] }, { q: "They are Italian.", a: ["They are from Italy."] }
      ] },
    { type: "choose", title: "Exercise 2 · Is, are or am?", level: "Easy",
      instr: "Choose the correct form of BE.", cz: "Vyber správný tvar slovesa BE.",
      example: "Brazil ___ in South America. → <b>is</b>",
      items: [
        { q: "I ___ Czech.", o: ["am", "is", "are"], a: 0 }, { q: "Japan ___ in Asia.", o: ["are", "is", "am"], a: 1 },
        { q: "___ Brazil in Europe?", o: ["Is", "Are", "Am"], a: 0 }, { q: "Japanese people ___ friendly.", o: ["is", "am", "are"], a: 2 },
        { q: "___ Canada a big country?", o: ["Are", "Is", "Am"], a: 1 }, { q: "China ___ not a small country.", o: ["is", "are", "am"], a: 0 },
        { q: "Italy and Spain ___ in Europe.", o: ["is", "are", "am"], a: 1 }, { q: "___ you from Mexico?", o: ["Is", "Am", "Are"], a: 2 }
      ] }
  ]},
  { label: "Part 2 · Talk", blocks: [
    { type: "discuss", title: "Level 2 · Yes/no questions", level: "Easy",
      intro: "Answer with Yes, it is. / No, it isn't. and one more sentence.",
      questions: ["Is Brazil in Europe?", "Is Canada a big country?", "Is China a small country?", "Is Japan in Asia?"],
      teacher: "Model: No, it isn't. Brazil is in South America. / Yes, it is. Canada is one of the biggest countries in the world." },
    { type: "discuss", title: "Level 3 · Opinions", level: "Medium",
      intro: "Give your opinion in full sentences: I think …",
      questions: ["What countries do you like?", "Is Spain interesting?", "Is Italy beautiful?", "Are Japanese people friendly?"] },
    { type: "discuss", title: "Famous for", level: "Medium",
      intro: "Say what each country is famous for. Use: [country] is famous for ____.",
      questions: ["France is famous for … (the Eiffel Tower, the baguette)", "Japan is famous for … (sushi)", "Italy is famous for … (pizza, pasta)", "Spain is famous for … (flamenco)", "Your own country is famous for …"],
      teacher: "These are model answers. In the original lesson a picture presentation shows French baguettes, the Eiffel Tower, sushi and so on." },
    { type: "discuss", title: "Anthem guessing game (with your teacher)", level: "Medium",
      intro: "Your teacher plays national anthems (USA, Canada, UK, New Zealand, France, Czech Republic, Mexico) and pauses. Guess the country with: I think it is… · I know, it is… · I don't know. · I like it. · I don't like it.",
      questions: ["Anthem 1: I think it is …", "Anthem 2: I think it is …", "Anthem 3: I think it is …"],
      teacher: "Play each anthem and pause. Encourage full sentences with BE. For a familiar anthem (the Czech one for a Czech class), play it a second time after the answer: students notice words they missed the first time." }
  ]}
  ]
};
