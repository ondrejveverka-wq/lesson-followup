/* Chapters added to the older articles (31 Dec 2026), so that every unit of English Grammar in Use is explained somewhere.
   tools/topics/more/*.js: 'Article name': (kit) => html. The text goes at the end of the article, before its worksheet.
   kit: tbl, plainTbl, cc (Czech in a table), czs (Czech under a paragraph), exl (link to an exercise), h (heading + Czech), see (drawing + its meaning in Czech), and the drawings of _visuals.js. */
const fs = require('fs'), path = require('path');
const { kit } = require('./_visuals.js');
const FILES = fs.readdirSync(path.join(__dirname, 'more')).filter((f) => f.endsWith('.js')).sort();
module.exports = (tools) => {
  const { czs } = tools, h = (en, cz) => `\n<h2>${en}</h2>${czs(cz)}\n`, see = (svg, cz) => `${svg}<span class="lfcz" lang="cs">Na obrázku: ${cz}</span>\n`, p = (en, cz) => `<p>${en}</p>${czs(cz)}\n`, out = {};
  for (const f of FILES) { const M = require('./more/' + f)({ ...tools, ...kit, h, see, p }); for (const n of Object.keys(M)) out[n] = (out[n] || '') + M[n](); }
  return out;
};
