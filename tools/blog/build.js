/* Blog build (23 Dec 2026). Run from the repo root:  node tools/blog/build.js
   Turns blog/src/*.md into blog/<slug>.html plus blog/index.html, and adds the posts to sitemap.xml and llms.txt.
   Article format: a header between --- lines (title, desc, level, date, tryit, faq), then simple markdown:
   ## heading, paragraphs, - lists, **bold**, *italic*, [text](url), > quote, and ::: czech ... ::: for the "Czech trap" box.
   Optional seotitle and seodesc: what Google shows instead of title and desc (for articles people search for in Czech).
   Run it after tools/seo/build.js (the Action does). Add "draft: true" to a header to keep an article out of the site (noindex, not listed). */
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '../..'), SITE = 'https://lessonfollowup.com';
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const json = (o) => JSON.stringify(o).replace(/</g, '\\u003c');
const AUTHOR = { '@type': 'Person', name: 'Ondřej Veverka', jobTitle: 'English teacher', url: SITE + '/practice/index.html' };
const PUB = { '@type': 'Organization', name: 'Lesson Follow Up', url: SITE + '/' };
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const MONTHS_CS = ['ledna', 'února', 'března', 'dubna', 'května', 'června', 'července', 'srpna', 'září', 'října', 'listopadu', 'prosince'];
const nice = (d, lang) => { const [y, m, x] = d.split('-').map(Number); return lang === 'cs' ? `${x}. ${MONTHS_CS[m - 1]} ${y}` : `${x} ${MONTHS[m - 1]} ${y}`; };

function inline(s) {
  return esc(s).replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>').replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>').replace(/(^|[\s(])\*([^*\s][^*]*)\*/g, '$1<i>$2</i>');
}
/* ::: prompts block: "field: key | label | default" lines become text inputs, "prompt: title || text with {key}" lines become copyable prompts that update as the reader types */
function promptBox(lines) {
  const fields = [], prompts = [];
  for (const l of lines) {
    let m;
    if ((m = l.match(/^field:\s*(\w+)\s*\|\s*(.+?)\s*\|\s*(.*)$/))) fields.push({ k: m[1], label: m[2], val: m[3] });
    else if ((m = l.match(/^prompt:\s*(.+?)\s*\|\|\s*(.+)$/))) prompts.push({ t: m[1], x: m[2] });
  }
  return '<div class="pb">' + fields.map((f) => '<label>' + esc(f.label) + '<input type="text" data-k="' + f.k + '" value="' + esc(f.val) + '" autocomplete="off"></label>').join('') +
    prompts.map((q) => '<div class="pp"><h3>' + esc(q.t) + '</h3><pre data-t="' + esc(q.x) + '"></pre><button type="button" class="pcopy">Copy prompt</button></div>').join('') + '</div>';
}
const PBJS = `<script>(function(){document.querySelectorAll('.pb').forEach(function(b){var ins=b.querySelectorAll('input'),pres=b.querySelectorAll('pre');function paint(){pres.forEach(function(p){var t=p.getAttribute('data-t');ins.forEach(function(i){t=t.split('{'+i.getAttribute('data-k')+'}').join(i.value.trim()||'[...]')});p.textContent=t})}ins.forEach(function(i){i.addEventListener('input',paint)});b.querySelectorAll('.pcopy').forEach(function(c){c.onclick=function(){var t=c.parentNode.querySelector('pre').textContent,done=function(){var o=c.textContent;c.textContent='Copied';setTimeout(function(){c.textContent=o},1500)};if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(done,function(){})}else{var a=document.createElement('textarea');a.value=t;document.body.appendChild(a);a.select();try{document.execCommand('copy');done()}catch(e){}a.remove()}}});paint()})})()</script>`;
function pngSize(rel) { try { const b = fs.readFileSync(path.join(ROOT, 'blog', rel)); return [b.readUInt32BE(16), b.readUInt32BE(20)]; } catch (e) { return [1200, 630]; } }
/* a picture with a second, upright version for phones (img/NAME-phone.png) shows that one on narrow screens, so its text stays readable */
function phoneSrc(rel) { const m = rel.replace(/\.png$/, '-phone.png'); if (m === rel || !fs.existsSync(path.join(ROOT, 'blog', m))) return ''; const d = pngSize(m); return '<source media="(max-width:600px)" srcset="' + esc(m) + '" width="' + d[0] + '" height="' + d[1] + '">'; }
const pict = (rel, img) => { const s = phoneSrc(rel); return s ? '<picture>' + s + img + '</picture>' : img; };
function md(src) {
  const out = []; let list = [], para = [], box = null, pb = null;
  const push = (h) => (box ? box : out).push(h);
  const flush = () => { if (para.length) { push('<p>' + inline(para.join(' ')) + '</p>'); para = []; } if (list.length) { push('<ul>' + list.map((x) => '<li>' + inline(x) + '</li>').join('') + '</ul>'); list = []; } };
  for (const raw of src.split('\n')) {
    const l = raw.trimEnd();
    if (/^:::\s*prompts/.test(l)) { flush(); pb = []; continue; }
    if (l === ':::' && pb) { out.push(promptBox(pb)); pb = null; continue; }
    if (pb) { if (l.trim()) pb.push(l.trim()); continue; }
    if (/^:::\s*czech/.test(l)) { flush(); box = []; continue; }
    if (l === ':::' && box) { flush(); out.push('<aside class="czech"><b>Czech trap</b>' + box.join('') + '</aside>'); box = null; continue; }
    if (!l.trim()) { flush(); continue; }
    let m;
    if ((m = l.match(/^!\[([^\]]*)\]\(([^)]+)\)$/))) { flush(); const dim = pngSize(m[2]); push('<figure>' + pict(m[2], '<img src="' + esc(m[2]) + '" alt="' + esc(m[1]) + '" width="' + dim[0] + '" height="' + dim[1] + '" loading="lazy">') + '<figcaption>' + esc(m[1]) + '</figcaption></figure>'); }
    else if ((m = l.match(/^## (.+)/))) { flush(); push('<h2 id="' + m[1].toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') + '">' + inline(m[1]) + '</h2>'); }
    else if ((m = l.match(/^- (.+)/))) { if (para.length) flush(); list.push(m[1]); }
    else if ((m = l.match(/^> (.+)/))) { flush(); push('<blockquote>' + inline(m[1]) + '</blockquote>'); }
    else { if (list.length) flush(); para.push(l); }
  }
  flush(); return out.join('\n');
}
function parse(file) {
  const t = fs.readFileSync(file, 'utf8'), m = t.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/); if (!m) throw new Error('no header in ' + file);
  const h = { faq: [], tryit: [] };
  for (const line of m[1].split('\n')) {
    const k = line.match(/^(\w+):\s*(.*)$/); if (!k) continue;
    if (k[1] === 'faq') h.faq.push(k[2].split(' || ')); else if (k[1] === 'tryit') h.tryit.push(k[2].split(' | ')); else h[k[1]] = k[2];
  }
  h.slug = path.basename(file, '.md'); h.body = m[2]; return h;
}
const CSP = "default-src 'self'; script-src 'self' 'unsafe-inline' https://lessonfollowup.goatcounter.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data:; connect-src 'self' https://lessonfollowup.goatcounter.com; object-src 'none'; base-uri 'self'; form-action 'self'";
function page({ title, desc, url, robots, ld, body, image }) {
  return `<!doctype html>
<html lang="en" translate="no" class="notranslate"><head><meta charset="utf-8">
<!-- Made by tools/blog/build.js from blog/src/*.md. Do not edit this file: change the .md and run the build. -->
<meta http-equiv="Content-Security-Policy" content="${CSP}">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="robots" content="${robots}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="article"><meta property="og:site_name" content="Lesson Follow Up"><meta property="og:locale" content="en_GB">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${url}"><meta property="og:image" content="${image || SITE + '/assets/og-practice.png'}"><meta name="twitter:image" content="${image || SITE + '/assets/og-practice.png'}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0E1A33">
<link rel="icon" type="image/svg+xml" href="../assets/favicon.svg?v=6">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Gelasio:wght@500;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="blog.css?v=13">
<script>try{if(localStorage.getItem('lf-cz')==='1')document.documentElement.classList.add('cz-on')}catch(e){}</script>
<script>(function(){var H=document.documentElement,M=window.matchMedia&&matchMedia('(prefers-color-scheme: dark)'),T=document.querySelector('meta[name="theme-color"]');function f(){var v=null;try{v=localStorage.getItem('lf-theme')}catch(e){}var d=v==='dark'||v==='light'?v==='dark':!!(M&&M.matches);H.classList.toggle('ecb-night',d);T.content=d?'#0E1A33':'#FBF3DD'}f();if(M&&M.addEventListener)M.addEventListener('change',f);addEventListener('storage',function(e){if(e.key==='lf-theme')f()});addEventListener('beforeprint',function(){H.classList.remove('ecb-night')});addEventListener('afterprint',f)})()</script>
<script type="application/ld+json">${json(ld)}</script>
</head><body>
<header class="top"><div class="in"><a class="brand" href="../practice/index.html"><svg class="cup" width="34" height="34" viewBox="11 8 94 108" fill="none" aria-hidden="true"><path d="M44 34c-4-6 4-10 0-16M56 32c-4-6 4-10 0-16M68 34c-4-6 4-10 0-16" stroke="#F2E6CA" stroke-width="5" stroke-linecap="round"/><path d="M22 44h62l-6 50a10 10 0 0 1-10 9H38a10 10 0 0 1-10-9z" fill="#6B4A31"/><rect x="24" y="52" width="58" height="6" fill="#C9A45C"/><path d="M22 44h62l-6 50a10 10 0 0 1-10 9H38a10 10 0 0 1-10-9zM84 54h6a10 10 0 0 1 0 20h-9M16 108h76" stroke="#F5C842" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Lesson <em>Follow</em> Up</span></a><nav><a href="index.html">Blog</a><a href="../practice/index.html">Practice</a><a class="pill" href="../practice/level.html">Find your level</a></nav></div></header>
<nav class="lfm" aria-label="Site menu"><div class="lfr"><a href="../practice/index.html#browse">Exercises<small class="lfcz">Cvičení</small></a><a href="../practice/topics.html">Topics<small class="lfcz">Témata</small></a><a href="../practice/index.html">Home<small class="lfcz">Domů</small></a><a href="index.html" aria-current="page">Blog<small class="lfcz">Blog</small></a><a href="../practice/how-it-works.html"><span class="f">How the website works</span><span class="s">How it works</span><small class="lfcz">Jak to funguje</small></a><a href="../practice/about.html">Contact<small class="lfcz">Kontakt</small></a></div><button type="button" class="lfczb" aria-label="Czech help" title="Czech help: show Czech translations" onclick="try{var h=document.documentElement,o=!h.classList.contains('cz-on');h.classList.toggle('cz-on',o);localStorage.setItem('lf-cz',o?'1':'0');this.setAttribute('aria-pressed',o)}catch(e){}"><img src="../assets/icons/czech.svg" alt="" width="20" height="20"></button></nav><script>try{document.querySelector('.lfczb').setAttribute('aria-pressed',localStorage.getItem('lf-cz')==='1')}catch(e){}</script>
${body}
<footer class="foot"><div class="in"><p><b>Lesson Follow Up</b> · free English exercises and lessons for adult learners, A1 to C1. Made by Ondřej Veverka, an English teacher.</p><p><a href="../practice/index.html">Practice</a> · <a href="../practice/all.html">All exercises</a> · <a href="../digital/index.html">Digital lessons</a> · <a href="../privacy.html">Privacy</a> · <a href="mailto:onrejveverka@gmail.com">Contact</a></p></div></footer>
<script src="../assets/footer.js?v=61" defer></script>
<script src="../assets/stats.js?v=1" defer></script>
</body></html>`;
}
const CS = {}; /* optional Czech version of an article: blog/src/<slug>.cs.md (title, desc, lead, tryit, faq, then the body) */
for (const f of fs.readdirSync(path.join(ROOT, 'blog/src')).filter((f) => f.endsWith('.cs.md'))) { const c = parse(path.join(ROOT, 'blog/src', f)); CS[f.replace(/\.cs\.md$/, '')] = c; }
const posts = fs.readdirSync(path.join(ROOT, 'blog/src')).filter((f) => f.endsWith('.md') && !f.endsWith('.cs.md')).map((f) => parse(path.join(ROOT, 'blog/src', f))).sort((a, b) => (b.date + b.slug).localeCompare(a.date + a.slug));
const live = posts.filter((p) => p.draft !== 'true');
const words = (s) => s.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
const T = {
  en: { by: 'By Ondřej Veverka, English teacher', read: 'min read', upd: 'updated', tryH: 'Try it now', tryP: 'Free, no login, works on a phone.', faqH: 'Quick questions', about: '<b>Ondřej Veverka</b> teaches English to adults in the Czech Republic and makes every exercise on this site from his own lessons. <a href="../practice/index.html">Browse all exercises</a>', more: 'More to read' },
  cs: { by: 'Napsal Ondřej Veverka, učitel angličtiny', read: 'min čtení', upd: 'aktualizováno', tryH: 'Vyzkoušejte hned', tryP: 'Zdarma, bez přihlášení, funguje v telefonu.', faqH: 'Časté otázky', about: '<b>Ondřej Veverka</b> učí dospělé angličtinu v Česku a všechna cvičení na tomto webu dělá ze svých vlastních hodin. <a href="../practice/index.html">Všechna cvičení</a>', more: 'Další články' },
};
function view(p, lang, mins, rel) {
  const t = T[lang], html = md(p.body);
  const faqHtml = p.faq.length ? `<h2>${t.faqH}</h2>${p.faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${inline(a)}</p></details>`).join('')}` : '';
  const tryHtml = p.tryit.length ? `<section class="try"><h2>${t.tryH}</h2><p>${t.tryP}</p><ul>${p.tryit.map(([x, u, d]) => `<li><a class="btn" href="${esc(u)}">${esc(x)}</a><span>${esc(d || '')}</span></li>`).join('')}</ul></section>` : '';
  const heads = [...html.matchAll(/<h2 id="([^"]+)">(.*?)<\/h2>/g)];
  const tnames = String(p.topics || (posts.find((x) => x.slug === p.slug) || {}).topics || '').split(',').map((x) => x.trim()).filter(Boolean);
  const slugT = (n) => n.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  const tlinks = tnames.filter((n) => fs.existsSync(path.join(ROOT, 'practice', `topic-${slugT(n)}.html`)));
  const topicsHtml = tlinks.length ? `<section class="try"><h2>${lang === 'cs' ? 'Související témata' : 'Related topics'}</h2><ul>${tlinks.map((n) => `<li><a class="btn" href="../practice/topic-${slugT(n)}.html">${esc(n)}</a><span>${lang === 'cs' ? 'pravidlo, tabulka a všechna cvičení' : 'the rule and all the exercises'}</span></li>`).join('')}</ul></section>` : '';
  const toc = heads.length >= 4 ? `<nav class="toc" aria-label="${lang === 'cs' ? 'Obsah' : 'Contents'}"><b>${lang === 'cs' ? 'V tomto článku' : 'In this article'}</b><ol>${heads.map((x) => `<li><a href="#${x[1]}">${x[2]}</a></li>`).join('')}</ol></nav>` : '';
  const fig = p.image ? `<figure class="pic">${pict(p.image, `<img src="${esc(p.image)}" alt="${esc(p.imagealt || p.title)}" width="1200" height="630" fetchpriority="high">`)}<figcaption>${esc(p.imagealt || '')}</figcaption></figure>` : '';
  return `<h1>${esc(p.title)}</h1>
<p class="meta">${t.by} · ${nice(p.date, lang)}${p.updated ? ' · ' + t.upd + ' ' + nice(p.updated, lang) : ''} · ${mins} ${t.read}</p>
<p class="lead">${inline(p.lead || p.desc)}</p>
${fig}
${toc}
${html}
${tryHtml}
${topicsHtml}
${faqHtml}
<section class="about">${t.about}</section>`;
}
for (const p of posts) {
  if (p.draft === 'true') { const f = path.join(ROOT, `blog/${p.slug}.html`); if (fs.existsSync(f)) fs.unlinkSync(f); continue; } /* drafts are not built at all */
  const url = `${SITE}/blog/${p.slug}.html`, mins = Math.max(2, Math.round(words(md(p.body)) / 200)), cs = CS[p.slug];
  const rel = live.filter((x) => x.slug !== p.slug).slice(0, 3);
  const img = p.image ? `${SITE}/blog/${p.image}` : undefined;
  const faqs = p.faq.concat(cs ? [] : []);
  const ld = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'Article', headline: p.title, description: p.desc, url, mainEntityOfPage: url, datePublished: p.date, dateModified: p.updated || p.date, inLanguage: 'en', author: AUTHOR, publisher: PUB, image: img || SITE + '/assets/og-practice.png', isAccessibleForFree: true, ...(cs ? { translationOfWork: undefined } : {}) },
    ...(img ? [{ '@type': 'ImageObject', contentUrl: img, url: img, name: p.title, description: p.imagealt || p.title, width: 1200, height: 630, creator: AUTHOR }] : []),
    ...(faqs.length ? [{ '@type': 'FAQPage', mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*/g, '') } })) }] : []),
    { '@type': 'BreadcrumbList', itemListElement: [['Lesson Follow Up', SITE + '/practice/index.html'], ['Blog', SITE + '/blog/index.html'], [p.title, url]].map(([n, u], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: u })) } ] };
  const czbtn = cs ? `<button type="button" class="czbtn" id="czbtn" aria-pressed="false"><img src="../assets/icons/czech.svg" alt="" width="20" height="20"> <span>Czech help: <b>off</b></span></button>` : '';
  const czjs = cs ? `<script>(function(){var b=document.getElementById('czbtn'),h=document.documentElement;function paint(){var on=h.classList.contains('cz-on');b.setAttribute('aria-pressed',on);b.querySelector('b').textContent=on?'on':'off'}b.onclick=function(){var on=!h.classList.contains('cz-on');h.classList.toggle('cz-on',on);try{localStorage.setItem('lf-cz',on?'1':'0')}catch(e){}paint()};paint()})()</script>` : '';
  const body = `<main><article class="post"><p class="crumb"><a href="index.html">Blog</a> › ${esc(p.level || 'English')}</p>${czbtn}
<div class="en">${view(p, 'en', mins, rel)}</div>
${cs ? `<div class="cs" lang="cs">${view(Object.assign({}, cs, { date: p.date, updated: p.updated, image: p.image, imagealt: cs.imagealt || p.imagealt }), 'cs', mins, rel)}</div>` : ''}
${rel.length ? `<section class="more"><h2>More to read</h2><ul>${rel.map((x) => `<li><a href="${x.slug}.html">${esc(x.title)}</a></li>`).join('')}</ul></section>` : ''}
</article></main>${czjs}${/:::\s*prompts/.test(p.body) ? PBJS : ''}`;
  fs.writeFileSync(path.join(ROOT, `blog/${p.slug}.html`), page({ title: p.seotitle || p.title + ' · Lesson Follow Up', desc: p.seodesc || p.desc, url, robots: p.draft === 'true' ? 'noindex, nofollow' : 'index, follow, max-image-preview:large', ld, body, image: img }));
}
/* a small checklist like Rank Math's, printed on every build: keyword in title start, description, URL, first 10 % of text, a subheading, picture text; length, density, links, contents, pictures */
{
  const seen = {};
  for (const p of posts) {
    const kw = (p.keyword || '').toLowerCase(); if (!kw) continue;
    const html = md(p.body), text = view(p, 'en', 5, []).replace(/<[^>]+>/g, ' ').toLowerCase().replace(/\*/g, ''), n = text.split(/\s+/).filter(Boolean).length;
    const count = (re) => (text.match(re) || []).length, exact = count(new RegExp(kw.replace(/ /g, '\\s+'), 'g'));
    const variants = count(/level test/g) + count(/english level(?! test)/g);
    const first = text.split(/\s+/).slice(0, Math.ceil(n * 0.1)).join(' ');
    const r = [['keyword at start of title', p.title.toLowerCase().startsWith(kw)], ['in description', p.desc.toLowerCase().includes(kw)], ['in URL', p.slug.includes(kw.replace(/ /g, '-'))],
      ['in first 10% of text', first.includes(kw)], ['in a subheading', new RegExp('<h2[^>]*>[^<]*' + kw, 'i').test(html)], ['in picture text', (p.imagealt || '').toLowerCase().includes(kw)],
      ['number in title', /\d/.test(p.title)], ['950+ words (' + n + ')', n >= 950], ['density 1-3% (' + (100 * Math.max(exact, variants) / n).toFixed(1) + '%, ' + exact + ' exact)', Math.max(exact, variants) / n >= 0.01 && Math.max(exact, variants) / n <= 0.03],
      ['outside link', /href="https?:\/\/(?!lessonfollowup)/.test(html)], ['inside link', /href="(\.\.\/|[a-z-]+\.html)/.test(html)], ['contents list', (html.match(/<h2 /g) || []).length >= 4], ['picture', /<img /.test(html) || !!p.image], ['URL short (' + p.slug.length + ')', p.slug.length <= 54]];
    if (seen[kw]) r.push(['keyword NOT used in another article', false]); seen[kw] = 1;
    { const miss = r.filter((x) => !x[1]).map((x) => 'MISSING ' + x[0]); if (miss.length) console.log(p.slug + ': ' + miss.join('; ')); }
    if (r.every((x) => x[1])) console.log('  ' + p.slug + ': all ' + r.length + ' checks pass');
  }
}
const idxUrl = SITE + '/blog/index.html';
const idxBody = `<main><section class="hero"><div class="in"><p class="crumb">Blog</p><h1>Learn English, one clear answer at a time</h1><p class="lead">Short articles that answer the questions students really ask, with a free exercise at the end of each one. Written by an English teacher.</p></div></section>
<section class="list in">${live.map((p) => `<a class="card" href="${p.slug}.html">${p.image ? `<img src="${esc(p.image)}" alt="${esc(p.imagealt || p.title)}" width="1200" height="630" loading="lazy">` : ''}<span class="tag">${esc(p.level || '')}</span><h2>${esc(p.title)}</h2><p>${esc(p.desc)}</p><span class="go">Read and practise ›</span></a>`).join('')}</section></main>`;
fs.writeFileSync(path.join(ROOT, 'blog/index.html'), page({ title: 'English learning blog · Lesson Follow Up', desc: 'Clear, short answers to the English questions students ask, from grammar to business English, each with a free exercise. By an English teacher.', url: idxUrl, robots: 'index, follow', ld: { '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'Lesson Follow Up blog', url: idxUrl, inLanguage: 'en', publisher: PUB }, body: idxBody }));

/* sitemap + llms.txt: remove an older blog block, then add the current one */
const sm = path.join(ROOT, 'sitemap.xml');
if (fs.existsSync(sm)) {
  let s = fs.readFileSync(sm, 'utf8').replace(/\s*<url><loc>[^<]*\/blog\/[^<]*<\/loc><\/url>/g, '');
  s = s.replace('</urlset>', [idxUrl, ...live.map((p) => `${SITE}/blog/${p.slug}.html`)].map((u) => `  <url><loc>${u}</loc></url>`).join('\n') + '\n</urlset>');
  fs.writeFileSync(sm, s);
}
const lm = path.join(ROOT, 'llms.txt');
if (fs.existsSync(lm)) {
  let s = fs.readFileSync(lm, 'utf8').replace(/\n## Blog\n[\s\S]*?(?=\n## |\s*$)/, '\n');
  const block = `\n## Blog\n- [Blog index](${idxUrl}): short answers to English questions, each with a free exercise.\n${live.map((p) => `- [${p.title}](${SITE}/blog/${p.slug}.html): ${p.desc}`).join('\n')}\n`;
  s = /\n## Optional/.test(s) ? s.replace('\n## Optional', block + '\n## Optional') : s + block;
  fs.writeFileSync(lm, s);
}
console.log(`blog: ${live.length} articles${posts.length > live.length ? ', ' + (posts.length - live.length) + ' draft' : ''}`);
