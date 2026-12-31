/* practice/how-it-works.html (English, Czech help under it) and practice/jak-to-funguje.html (Czech): the one link to send
   to somebody who asks what the site can do and who it is for. Called from build.js. Every text is written once as
   (English, Czech). Pictures: assets/how/*.jpg, real pages with invented students; share pictures: tools/seo/og-how.js. */
module.exports = function how({ allPage, head, crumbs, SITE, AUTHOR, PUB, W, N }) {
  const FILES = { en: 'how-it-works.html', cs: 'jak-to-funguje.html' };
  const META = {
    en: { title: 'What Lesson Follow Up can do, and who it is for', desc: 'Free English practice on your phone, A1 to C1. For people who learn on their own, students with a teacher, and teachers who give homework.', og: '/assets/og-how.jpg', locale: 'en_GB' },
    cs: { title: 'Lesson Follow Up: co umí a pro koho je', desc: 'Angličtina k procvičení zdarma v mobilu, A1 až C1. Pro samouky, pro studenty s lektorem i pro učitele, kteří zadávají domácí úkoly.', og: '/assets/og-how-cs.jpg', locale: 'cs_CZ' },
  };
  /* k, s, v, z, o, u, a, i do not end a Czech line */
  const nb = (s) => s.replace(/(^|[\s>(])([ksvzouaiKSVZOUAI]) /g, '$1$2&nbsp;');

  const render = (lang) => {
    const cs = lang === 'cs', m = META[lang], url = `${SITE}/practice/${FILES[lang]}`;
    const t = (en, cz) => (cs ? nb(cz) : `${en}<span class="cs">${nb(cz)}</span>`);
    const a = (en, cz) => (cs ? cz : en);
    const pic = (name, alt, csName = name + '-cz', w = 600, h = 1077) => `<img class="shot" src="../assets/how/${cs ? csName : name}.jpg" alt="${alt}" width="${w}" height="${h}" loading="lazy">`;
    const step = (n, title, text, img, href) => `<li class="st"><span class="num">${n}</span><h3>${title}</h3><p>${text}</p>${href ? `<p><a class="more" href="${href[0]}">${href[1]}</a></p>` : ''}${img ? `<figure>${img}</figure>` : ''}</li>`;
    const card = (ic, title, text, href) => `<${href ? `a href="${href}"` : 'div'} class="hc"><img src="../assets/icons/${ic}.svg" alt="" width="34" height="34" loading="lazy"><h3>${title}</h3><p>${text}</p></${href ? 'a' : 'div'}>`;
    const who = (id, ic, title, text) => `<a class="who" href="#${id}"><img src="../assets/icons/${ic}.svg" alt="" width="34" height="34"><span><b>${title}</b><small>${text}</small></span><i aria-hidden="true">→</i></a>`;

    const main = `<main class="wrap allex how">
<div class="how-top"><h1 class="how-h1">${t('English practice after the lesson. Free, on your phone.', 'Angličtina k procvičení po hodině. Zdarma, v mobilu.')}</h1>
<p>${t(`A website with ${N.ex} short exercises and ${N.dig} whole lessons, from A1 (beginner) to C1 (advanced). No app to install, no ads, no account needed.`, `Web s ${N.ex} krátkými cvičeními a ${N.dig} celými lekcemi od A1 (začátečník) po C1 (pokročilý). Nic se neinstaluje, nejsou tu reklamy a účet nepotřebujete.`)}</p></div>
<h2 class="whoh">${t('Who is it for?', 'Pro koho to je?')}</h2>
<nav class="whos">${who('alone', 'book', t('You learn on your own', 'Učíte se sami'), t('Find your level and practise', 'Zjistíte úroveň a procvičujete'))}
${who('student', 'mail', t('Your teacher sent you a link', 'Lektor vám poslal odkaz'), t('Open it and do the homework', 'Otevřete ho a uděláte úkol'))}
${who('teachers', 'teacher', t('You teach English', 'Učíte angličtinu'), t('Give homework, see who did it', 'Zadáte úkol a vidíte, kdo ho udělal'))}</nav>
<p class="cta"><a class="go" href="e/past-or-perfect.html">${t('Try one exercise', 'Vyzkoušet jedno cvičení')}</a><button type="button" class="send" data-done="${a('Link copied', 'Odkaz zkopírován')}">${t('Send this page', 'Poslat tuhle stránku')}</button></p>
<p class="lang">${cs ? `<a href="${FILES.en}" hreflang="en">In English</a>` : `<a href="${FILES.cs}" hreflang="cs" lang="cs">Česky</a>`}</p>

<section id="alone"><h2>${t('If you learn on your own', 'Když se učíte sami')}</h2>
<ol class="steps">
${step(1, t('Find your level', 'Zjistěte svou úroveň'), t('A short test that gets easier or harder as you answer. It takes about 3 to 15 minutes.', 'Krátký test, který se podle odpovědí zlehčuje nebo ztěžuje. Zabere asi 3 až 15 minut.'), pic('level', a('The level test on a phone', 'Test úrovně v mobilu')), ['level.html', t('Take the test', 'Udělat test')])}
${step(2, t('Pick a topic', 'Vyberte si téma'), t('Tenses, grammar and words. Each topic has a short explanation with pictures, exercises and a free PDF worksheet. “Start learning” takes you through it step by step.', 'Časy, gramatika i slovní zásoba. Každé téma má krátké vysvětlení s obrázky, cvičení a pracovní list v PDF zdarma. Tlačítko „Start learning“ vás tématem provede krok za krokem.'), pic('topic', a('A topic page with the Start learning button', 'Stránka tématu s tlačítkem Start learning')), ['topics.html', t('See the topics', 'Prohlédnout témata')])}
${step(3, t('Practise and see why', 'Procvičujte a hned víte proč'), t('Tap an answer and you see if it is right. After a mistake there is one line that says why. Czech help is one tap away.', 'Klepnete na odpověď a vidíte, jestli je správně. Po chybě přijde jedna věta, proč. Českou nápovědu zapnete jedním klepnutím na vlajku.'), pic('exercise', a('An exercise with the right answer marked', 'Cvičení s označenou správnou odpovědí')), ['index.html#browse', t('All exercises', 'Všechna cvičení')])}
</ol>
<p class="also">${t('What you got wrong and the words you save come back later, so you do not forget them. On many grammar topics you can ask for an e-mail that reminds you to repeat.', 'Chyby a uložená slovíčka se vám po čase vrátí, abyste je nezapomněli. U mnoha gramatických témat si můžete nechat poslat e-mail, který vám opakování připomene.')}</p></section>

<section id="student"><h2>${t('If your teacher sent you a link', 'Když vám lektor poslal odkaz')}</h2>
<ol class="steps plain">
${step(1, t('Open the link', 'Otevřete odkaz'), t('It works in the phone browser. You do not sign up for anything.', 'Funguje v prohlížeči v mobilu. Nikde se neregistrujete.'))}
${step(2, t('Say who you are', 'Řekněte, kdo jste'), t('Pick your name from the list or write it. Then do the exercise.', 'Vyberete své jméno ze seznamu nebo ho napíšete. Pak uděláte cvičení.'))}
${step(3, t('Your teacher gets the result', 'Lektor dostane výsledek'), t('They see the score and the mistakes, and can work on them in the next lesson. If the page asks you to press Send, press it.', 'Vidí skóre i chyby a může se k nim vrátit v další hodině. Když se stránka zeptá, stiskněte „Send“.'))}
</ol></section>

<section id="teachers"><h2>${t('If you teach', 'Když učíte')}</h2>
<ol class="steps plain">
${step(1, t('Send an exercise', 'Pošlete cvičení'), t('Every exercise has its own link and QR code. Show it on the projector or print it. No login needed.', 'Každé cvičení má vlastní odkaz a QR kód. Ukážete ho na projektoru nebo vytisknete. Bez přihlášení.'), '', ['all.html', t('Choose an exercise', 'Vybrat cvičení')])}
${step(2, t('Give homework', 'Zadejte domácí úkol'), t('Sign in with Google, free. Add your students or groups and give homework to one person or a whole group. You can also put several exercises into one link.', 'Přihlásíte se přes Google, zdarma. Přidáte studenty nebo skupiny a úkol zadáte jednomu nebo celé skupině. Do jednoho odkazu můžete dát i víc cvičení.'), '', ['../teacher.html', t('Teacher login', 'Přihlášení pro učitele')])}
${step(3, t('See who did it', 'Uvidíte, kdo to udělal'), t('Done or not, the score, the mistakes and the history of each student. “Remind” writes the message for you to send. Export to Excel.', 'Splněno nebo ne, skóre, chyby a historie každého studenta. Tlačítko „Remind“ vám připraví zprávu s připomínkou. Seznam vyexportujete do Excelu.'))}
</ol>
<figure class="wide">${pic('teacher', a('The teacher’s list of students with who did the homework (invented names)', 'Seznam studentů učitele a kdo udělal úkol (vymyšlená jména)'), 'teacher', 1200, 836)}<figcaption>${t('The names in the picture are invented.', 'Jména na obrázku jsou vymyšlená.')}</figcaption></figure>
<div class="hcs">
${card('dice', t('Play Together', 'Hra pro celou třídu'), t('A live quiz. Students join on their phones, the board shows who leads.', 'Živý kvíz „Play Together“. Studenti se připojí z mobilu, na tabuli vidíte pořadí.'), 'quiz-live.html')}
${card('tablet', t('Whole lessons', 'Celé lekce'), t(`${N.dig} interactive lessons for a projector, a shared screen or a tablet.`, `${N.dig} interaktivních lekcí na projektor, sdílenou obrazovku nebo tablet.`), '../digital/index.html')}
${card('print', t('Worksheets', 'Pracovní listy'), t('A two-page PDF for every grammar and vocabulary topic.', 'Dvoustránkové PDF ke každému gramatickému i slovíčkovému tématu.'), 'worksheets.html')}
${card('create', t('Made for you', 'Na přání'), t('Tell me what your student needs and I make the exercise.', 'Napíšete, co váš student potřebuje, a cvičení připravím.'), 'create.html')}
</div></section>

<section><h2>${t('What else is inside', 'Co tu ještě najdete')}</h2>
<div class="hcs">
${card('listen', t('Listening and stories', 'Poslech a příběhy'), t('Recordings and short stories. Tap a word to see what it means.', 'Nahrávky a krátké příběhy. Klepnutím na slovo uvidíte jeho význam.'), 'index.html#browse')}
${card('doc', t('Exam practice', 'Příprava na zkoušky'), t('Exam-style tasks for B1, B2, C1 and the Czech maturita: reading and listening.', 'Úlohy ve stylu zkoušek B1, B2, C1 a maturity: čtení a poslech.'), 'topics.html')}
${card('bean', t('Word Drill', 'Drill slovíček'), t('Ten words a round until you know them.', 'Deset slov v kole, dokud je neumíte.'), 'drill.html')}
${card('briefcase', t('English for work', 'Angličtina do práce'), t('Meetings, e-mails, small talk, accounting, at the doctor’s.', 'Porady, e-maily, small talk, účetnictví, u lékaře.'), 'topics.html')}
${card('cup', t('Coffee card', 'Kávová kartička'), t('A bean for every finished exercise and a streak of days.', 'Zrnko za každé dokončené cvičení a série dní v řadě.'), 'account.html')}
${card('abc', t('Spelling and numbers', 'Hláskování a čísla'), t('Write what you hear: names, numbers, licence plates.', 'Píšete, co slyšíte: jména, čísla, značky aut.'), 'index.html#browse')}
</div></section>

<section class="faq"><h2>${t('Good to know', 'Dobré vědět')}</h2>
<div class="fq"><h3>${t('Is it really free?', 'Je to opravdu zdarma?')}</h3><p>${t('Yes, for learning and for teaching. Please do not resell the materials.', 'Ano, na učení i na výuku. Materiály prosím neprodávejte dál.')}</p></div>
<div class="fq"><h3>${t('Do I need an account?', 'Potřebuji účet?')}</h3><p>${t('No. A free account keeps your progress on all your devices, and you need one to run two “Start learning” courses at once.', 'Ne. Účet zdarma vám uchová pokrok na všech zařízeních a potřebujete ho, jen když chcete mít rozjeté dvě cesty „Start learning“ najednou.')}</p></div>
<div class="fq"><h3>${t('Who makes it?', 'Kdo to dělá?')}</h3><p>${t('Ondřej Veverka, an English teacher, from the lessons he teaches.', 'Ondřej Veverka, učitel angličtiny. Vychází z hodin, které sám učí.')} <a href="about.html">${t('Contact', 'Kontakt')}</a></p></div>
<div class="fq"><h3>${t('What about my data?', 'A co moje údaje?')}</h3><p>${t('Visits are counted anonymously and there are no tracking cookies.', 'Návštěvy se počítají anonymně a nejsou tu sledovací cookies.')} <a href="../privacy.html">${t('Privacy policy', 'Zásady ochrany soukromí')}</a></p></div>
</section>
<p class="cta"><a class="go" href="index.html">${t('Open the website', 'Otevřít web')}</a><button type="button" class="send" data-done="${a('Link copied', 'Odkaz zkopírován')}">${t('Send this page', 'Poslat tuhle stránku')}</button><a class="more" href="../start/index.html?lang=${a('en', 'cz')}">${t('Watch the animated tour', 'Pustit animovanou prohlídku')}</a></p>
<style>${CSS}</style><script>${JS}</script></main>`;

    const ld = { '@context': 'https://schema.org', '@graph': [{ '@type': 'AboutPage', name: m.title, description: m.desc, url, inLanguage: lang, author: AUTHOR, publisher: PUB }, crumbs([['Practice', SITE + '/practice/index.html'], [m.title, url]])] };
    const alt = `\n<link rel="alternate" hreflang="en" href="${SITE}/practice/${FILES.en}">\n<link rel="alternate" hreflang="cs" href="${SITE}/practice/${FILES.cs}">\n<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">`;
    let page = allPage
      .replace(/<title>[^<]*<\/title>[\s\S]*?<script type="application\/ld\+json">[\s\S]*?<\/script>/, () => head({ title: m.title, desc: m.desc, url, image: SITE + m.og, ld, extra: alt }).replace('content="en_GB"', `content="${m.locale}"`))
      .replace(/<main class="wrap allex">[\s\S]*<\/main>/, () => main);
    if (cs) page = page.replace('<html lang="en"', '<html lang="cs"');
    W(`practice/${FILES[lang]}`, page);
  };

  const CSS = `.how{overflow-wrap:break-word}.how .cs{display:none}html.cz-on .how .cs{display:block;margin-top:3px;font:400 max(13px,.78em)/1.35 'DM Sans',sans-serif;color:#6B5220}
.how .how-top{margin:14px 0 0;background:linear-gradient(135deg,#0E1A33 0%,#1d3360 60%,#3D5FA3 100%);color:#FBF5E6;border-radius:20px;padding:20px 20px 18px}html body main.how.allex .how-top h1.how-h1{margin:0 0 8px;font:700 clamp(26px,5vw,42px)/1.14 Gelasio,Georgia,serif;color:#FBF5E6!important;text-wrap:balance}.how .how-top p{margin:0;font-size:16px;line-height:1.45;max-width:640px}html.cz-on .how .how-top .cs{color:#F5C842}
.allex.how h2{margin:30px 0 12px;font:700 25px/1.2 Gelasio,Georgia,serif}.allex.how h2.whoh{margin:18px 0 8px;font-size:20px}.how section{scroll-margin-top:70px}
.how .whos{display:grid;gap:8px}.how a.who{display:flex;align-items:center;gap:12px;background:#fff;border:2px solid #E5D9B8;border-radius:14px;padding:10px 14px;color:#0E1A33;text-decoration:none}.how a.who span{flex:1;min-width:0}.how .who b{display:block;font:700 16px/1.25 'DM Sans',sans-serif}.how .who small{display:block;font-size:14px;color:#4C5B78}.how .who i{font-style:normal;font-weight:700;color:#8A6A35}.how a.who:hover{border-color:#F5C842}
.how .cta{display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin:16px 0 4px}html body main.how.allex a.go{background:#F5C842;color:#0E1A33!important;border-radius:999px;padding:12px 22px;font:700 16px 'DM Sans',sans-serif;text-decoration:none;text-align:center}.how .send{margin:0;background:#fff;color:#0E1A33;border:1.5px solid #0E1A33;border-radius:999px;padding:10px 18px;font:700 16px 'DM Sans',sans-serif;cursor:pointer}.how .lang{margin:6px 0 0}.how .lang a,.how a.more{display:inline-block;padding:8px 0;font-weight:700}
.how .steps{list-style:none;margin:0;padding:0;display:grid;gap:14px}.how .st{display:flex;flex-direction:column;background:#fff;border:2px solid #E5D9B8;border-radius:18px;padding:16px;color:#0E1A33}.how .st .num{width:30px;height:30px;border-radius:50%;background:#F5C842;display:grid;place-items:center;font:700 15px 'DM Sans',sans-serif}.allex.how .st h3{margin:10px 0 4px;font:700 19px/1.25 Gelasio,Georgia,serif;text-transform:none;letter-spacing:0;opacity:1}.how .st p{margin:0;line-height:1.45;font-size:15px}.how .st figure{margin:auto 0 0;padding-top:12px;text-align:center}
.how .shot{display:block;width:100%;height:auto;border-radius:14px;border:2px solid #0E1A33}.how .st .shot{width:min(100%,260px);margin:0 auto;aspect-ratio:3/4;object-fit:cover;object-position:top}
.how figure.wide{margin:14px 0 0}.how figcaption{font-size:13px;color:#6B5220;margin-top:6px}.how .also{margin:14px 0 0;background:#FFF0BF;color:#0E1A33;border-radius:14px;padding:12px 16px;line-height:1.45}
.how .hcs{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:14px 0 0}.how .hc{display:block;background:#fff;border:2px solid #E5D9B8;border-radius:16px;padding:12px;color:#0E1A33;text-decoration:none}.how a.hc:hover{border-color:#F5C842}.allex.how .hc h3{margin:8px 0 4px;font:700 16px/1.25 Gelasio,Georgia,serif;text-transform:none;letter-spacing:0;opacity:1}.how .hc p{margin:0;font-size:14px;line-height:1.38;color:#4C5B78}
.how .faq .fq{border-top:1.5px solid rgba(201,164,92,.45);padding:10px 0}.allex.how .faq h3{margin:0 0 3px;font:700 16px 'DM Sans',sans-serif;text-transform:none;letter-spacing:0;opacity:1}.how .faq p{margin:0;line-height:1.45}
html.ecb-night .how a.who,html.ecb-night .how .st,html.ecb-night .how .hc{background:#16264A;border-color:#2C3F68;color:#F2E6CA}html.ecb-night .how .who b,html.ecb-night .how .st h3,html.ecb-night .how .hc h3{color:#F2E6CA!important}html.ecb-night .how .who small,html.ecb-night .how .hc p,html.ecb-night .how .st p,html.ecb-night .how figcaption,html.ecb-night .how .cs{color:#C9D0E0}html.ecb-night .how .st a{color:#F5C842!important}html.ecb-night .how .st .num{color:#0E1A33!important}html.ecb-night .how .send{background:#16264A;color:#F2E6CA;border-color:#C9D0E0}
@media (min-width:760px){.how .whos,.how .steps{grid-template-columns:repeat(3,1fr)}.how a.who{align-items:flex-start}.how .who i{display:none}.how .hcs{grid-template-columns:repeat(3,1fr)}.how #teachers .hcs{grid-template-columns:repeat(4,1fr)}}`;
  const JS = `(function(){[].forEach.call(document.querySelectorAll('.how .send'),function(b){b.onclick=function(){var u=location.href.split('#')[0].split('?')[0],h=b.innerHTML;if(navigator.share){navigator.share({title:document.title,url:u}).catch(function(){});return}var ok=function(){b.textContent=b.getAttribute('data-done');setTimeout(function(){b.innerHTML=h},2500)};if(navigator.clipboard)navigator.clipboard.writeText(u).then(ok,function(){prompt('',u)});else prompt('',u)}})})()`;

  render('en');
  render('cs');
};
