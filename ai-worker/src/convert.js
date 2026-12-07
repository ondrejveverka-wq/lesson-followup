/* Turns Claude's answer into one Practice exercise (the window.EXERCISES format).
   Bad items are dropped; fewer than 5 good items = no exercise. */
const clean = (s) => String(s == null ? "" : s).replace(/<[^>]*>/g, "").replace(/[<>]/g, "").replace(/\s+/g, " ").trim();

export function toExercise(a) {
  if (!a || !Array.isArray(a.items)) return null;
  const type = a.type;
  const items = [];
  for (const it of a.items) {
    const q = clean(it.question);
    const answers = (it.answers || []).map(clean).filter(Boolean);
    if (!q) continue;
    if (type === "quiz") {
      const options = (it.options || []).map(clean).filter(Boolean);
      const answer = options.indexOf(answers[0]);
      if (!/_{3}/.test(q) || options.length < 2 || answer < 0) continue;
      items.push({ q, options, answer, ...(clean(it.explain) && { explain: clean(it.explain) }) });
    } else if (type === "gap") {
      if ((q.match(/_{3,}/g) || []).length !== 1 || !answers.length) continue;
      const hint = clean(it.hint);
      items.push({ text: q.replace(/_{3,}/, "___"), answer: answers, ...(hint && !answers.some((x) => hint.toLowerCase() === x.toLowerCase()) && { hint }) });
    } else if (type === "circle") {
      const m = q.match(/\{([^{}|]+(?:\|[^{}|]+)+)\}/g);
      if (!m || m.length !== 1) continue;
      items.push({ text: q });
    } else if (type === "write") {
      if (!answers.length) continue;
      const sign = ["+", "-", "?"].includes(clean(it.sign)) ? clean(it.sign) : "+";
      items.push({ sign, prompt: q, answer: answers });
    } else return null;
  }
  if (items.length < 5) return null;
  const level = ["A1", "A2", "B1", "B2", "C1"].includes(a.level) ? a.level : "A2";
  const ex = {
    type, level,
    title: clean(a.title).slice(0, 90) || "Your exercise",
    description: clean(a.description).slice(0, 160),
    instructions: clean(a.instructions).slice(0, 300),
    pack: "Made for you", area: "grammar", tags: ["ai", "made-for-you"],
    items: items.slice(0, 15),
    ai: true,
  };
  const en = (a.rule_en || []).map(clean).filter(Boolean);
  const cz = (a.rule_cz || []).map(clean).filter(Boolean);
  if (en.length) ex.rule = { en, ...(cz.length && /^A/.test(level) && { cz }) };
  if (clean(a.speaking_question)) ex.ask = clean(a.speaking_question);
  return ex;
}
