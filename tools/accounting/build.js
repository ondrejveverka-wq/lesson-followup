/* Builds practice/exercises-accounting.js and practice/cz-tr-accounting.js from tools/accounting/source.js. Run from the repo root. */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '../..');
const S = require('./source.js'), ST = require('./student.js');
const { PACK, TERMS } = S, X = S.X.concat(ST.X), STORIES = ST.STORIES, LISTEN = ST.LISTEN;
const out = {}, cz = {};
const addCz = (k, v) => { if (k && v) cz[k] = v; };
const opts = (o) => o.forEach((x) => { if (TERMS[x]) cz[x] = TERMS[x]; });
const DEF = {
  'something a company owns that has value': 'něco, co firma vlastní a má to hodnotu', 'money a company owes': 'peníze, které firma dluží', 'money that comes in': 'peníze, které přicházejí', 'money that goes out': 'peníze, které odcházejí', 'what is left when you take the expenses from the income': 'co zbyde, když od příjmů odečtete výdaje', 'the book with all the accounts of a company': 'kniha se všemi účty firmy',
  'a bill you send to a customer': 'účet, který posíláte zákazníkovi', 'proof that you paid': 'doklad o zaplacení', 'money you get from your job every month': 'peníze, které dostáváte za práci každý měsíc',
  'a lower price': 'nižší cena', 'the last day to do something': 'poslední den, kdy něco musíte udělat', 'a plan for how much money you will spend': 'plán, kolik peněz utratíte',
  'the total amount of sales in a period': 'celková částka tržeb za období', 'before tax and other costs are taken off': 'před odečtením daní a dalších nákladů', 'after tax and other costs are taken off': 'po odečtení daní a dalších nákladů',
  'a tax added to the price of goods and services': 'daň přidaná k ceně zboží a služeb', 'the list of employees and the pay they get': 'seznam zaměstnanců a jejich mezd', 'money paid back to you': 'peníze, které vám někdo vrátí', 'the main book of a company’s accounts': 'hlavní kniha účtů firmy',
  'income or cost recorded when it happens, not when cash is paid': 'výnos nebo náklad zachycený, když vznikne, ne když se platí', 'the fall in the value of an asset over time, shown as a cost each year': 'pokles hodnoty majetku v čase, vykazovaný každý rok jako náklad',
  'money or a duty that a company owes': 'peníze nebo povinnost, které firma dluží', 'a regular business cost that is not linked to one product, such as rent': 'pravidelný provozní náklad nespojený s jedním výrobkem, např. nájem',
  'the records that show how a figure was reached': 'záznamy, které ukazují, jak se k číslu došlo', 'removing a debt from the books because it will not be paid': 'odstranění dluhu z účetnictví, protože nebude zaplacen', 'not able to pay debts when they are due': 'neschopný platit dluhy, když jsou splatné',
};
const WORDS = { 'asset': 'majetek, aktivum', 'liability': 'závazek, pasivum', 'income': 'příjem, výnos', 'expense': 'náklad, výdaj', 'profit': 'zisk',  'turnover': 'obrat', 'gross': 'hrubý', 'net': 'čistý', 'payroll': 'mzdy', 'refund': 'vrácení peněz', 'ledger': 'hlavní kniha', 'accrual': 'časové rozlišení', 'depreciation': 'odpisy', 'liability': 'závazek, pasivum', 'overhead': 'režijní náklady', 'audit trail': 'auditní stopa', 'write-off': 'odpis (pohledávky)', 'insolvent': 'platebně neschopný', 'budget': 'rozpočet', 'deadline': 'termín', 'salary': 'plat', 'discount': 'sleva', 'invoice': 'faktura', 'receipt': 'účtenka', 'VAT': 'DPH' };
Object.assign(TERMS, WORDS);
for (const e of X) {
  const { id, type, level, pack, area, tags, title, description } = e; const o = { type, level, pack, area, tags, title, description };
  if (e.instructions) o.instructions = e.instructions;
  if (type === 'quiz') { o.items = e.items.map(([q, op, c]) => { addCz(q, c); opts(op); return { q, options: op, answer: 0 }; }); }
  if (type === 'gap') { o.items = e.items.map(([text, a, c]) => { addCz(text, c); return { text, answer: a }; }); }
  if (type === 'order') { o.items = e.items.map(([text, c]) => ({ text, hint: c })); e.items.forEach(([t, c]) => addCz(t, c)); }
  if (type === 'circle') { o.items = e.items.map(([text, explain, c]) => { addCz(text, c); return { text, explain }; }); }
  if (type === 'match') { o.pairs = e.pairs; e.pairs.forEach(([a, b]) => { if (TERMS[a]) cz[a] = TERMS[a]; addCz(b, DEF[b]); }); }
  if (type === 'dialogue') { o.lines = e.lines; if (e.ask) o.ask = e.ask; }
  if (type === 'speak') { o.prompts = e.prompts; if (e.ask) o.ask = e.ask; }
  if (type === 'flip') { o.cards = e.cards.map(([a, b, c, d]) => { addCz(a, c); addCz(b, d); return [a, b, c]; }); }
  out[id] = o;
}
const qs = (arr) => arr.map(([q, op, c]) => { addCz(q, c); opts(op); return { q, options: op, answer: 0 }; });
for (const s of STORIES) {
  out[s.id] = { type: 'story', level: s.level, pack: PACK, area: 'other', tags: s.tags, title: s.title, description: s.description, before: s.before, minutes: s.minutes, names: s.names, icon: 'tw/' + s.icon, icons: s.icons.map((i) => 'tw/' + i),
    pages: s.pages, gloss: s.gloss, items: qs(s.items), grammar: { title: s.grammar.title, intro: s.grammar.intro, items: s.grammar.items.map(([q, op]) => ({ q, options: op, answer: 0 })) }, rule: s.rule, opinion: s.opinion };
}
for (const l of LISTEN) {
  out[l.id] = { type: 'listen', level: l.level, pack: PACK, area: 'other', tags: l.tags, title: l.title, description: l.description, audio: l.audio, before: l.before, speakers: l.speakers,
    lines: l.lines.map((t) => [l.speakers[0], t]), items: qs(l.items), words: l.words, ask: l.ask };
  l.words.forEach((w) => addCz(w[0], w[3]));
}
const head = '/* GENERATED by tools/accounting/build.js from tools/accounting/source.js. Do not edit by hand. Accounting and finance, A2 to B2, 24 Dec 2026. */\n';
fs.writeFileSync(path.join(ROOT, 'practice/exercises-accounting.js'), head + '(function () {\nconst ADD = ' + JSON.stringify(out, null, 1) + ';\nObject.assign(window.EXERCISES = window.EXERCISES || {}, ADD);\n})();\n');
fs.writeFileSync(path.join(ROOT, 'practice/cz-tr-accounting.js'), '/* GENERATED by tools/accounting/build.js. Czech lines for the accounting pack. Loads after cz-tr.js and adds to it. */\nwindow.CZ_TR = Object.assign(window.CZ_TR || {}, ' + JSON.stringify(cz, null, 1) + ');\n');
console.log(Object.keys(out).length, 'exercises,', Object.keys(cz).length, 'Czech lines');
