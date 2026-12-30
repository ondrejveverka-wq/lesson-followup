/* Full tour of Lesson Follow Up: 14 slides, everything the site offers. URL options: ?lang=en|cz  ?auto=1 (auto-play)  #3 (start slide).
   Keys: arrows, space, F full screen, A auto-play. Visuals copy the real pages (quiz, Play Together, student table, level test). */
(function () {
  var q = new URLSearchParams(location.search);
  var czHelp = false; try { czHelp = localStorage.getItem('lf-cz') === '1'; } catch (e) {} /* Czech help on: the tour is shown in Czech */
  var lang = (q.get('lang') === 'cz' || czHelp) ? 'cz' : 'en', L = lang === 'cz' ? 1 : 0;
  var auto = q.get('auto') === '1', sec = 6500, timer = null;
  function t(a, b) { return L ? b : a; }
  function ic(n) { return '<img class="ic" src="../assets/icons/' + n + '.svg" alt="">'; }
  function chip(n, label) { return '<span class="chip">' + ic(n) + label + '</span>'; }
  function card(n, h, p, d) { return '<div class="card" data-a style="--d:' + d + '">' + ic(n) + '<b>' + h + '</b><span>' + p + '</span></div>'; }
  var Q = t('She ___ here since 2019.', 'She ___ here since 2019.');
  var CUP = '<svg class="cup" viewBox="0 0 200 200" aria-hidden="true"><g class="steam" fill="none" stroke="#C9A24A" stroke-width="5" stroke-linecap="round"><path d="M70 44c-10-12 10-18 0-32"/><path d="M100 44c-10-12 10-18 0-32"/><path d="M130 44c-10-12 10-18 0-32"/></g><defs><clipPath id="cl"><path d="M40 70h120v60a50 50 0 0 1-50 50h-20a50 50 0 0 1-50-50z"/></clipPath></defs><g clip-path="url(#cl)"><rect width="200" height="200" fill="rgba(255,255,255,.12)"/><rect class="fill" x="30" y="70" width="140" height="120" fill="#6B4423"/></g><path d="M40 70h120v60a50 50 0 0 1-50 50h-20a50 50 0 0 1-50-50z" fill="none" stroke="currentColor" stroke-width="7"/><path d="M160 84h12a18 18 0 0 1 0 38h-14" fill="none" stroke="currentColor" stroke-width="7"/><ellipse cx="100" cy="190" rx="70" ry="6" fill="#0E1A33" opacity=".15"/></svg>';
  function bean(on) { return '<svg width="64" height="64" viewBox="0 0 100 100" style="opacity:' + (on ? 1 : .28) + '"><ellipse cx="50" cy="50" rx="30" ry="40" transform="rotate(35 50 50)" fill="' + (on ? '#6B4423' : '#E5D9B8') + '" stroke="#0E1A33" stroke-width="5"/><path d="M36 74C50 56 50 44 64 26" fill="none" stroke="' + (on ? '#F5C842' : '#fff') + '" stroke-width="5" stroke-linecap="round"/></svg>'; }
  var phone = function () {
    return '<div class="phone" data-a style="--d:.2"><div class="scr"><div class="czsw">' + t('Czech help: off', 'Česká nápověda: zapnuto') + '</div><div class="q">' + Q + '</div><div class="czh" data-a style="--d:.8">' + t('', 'Ona tady bydlí od roku 2019.') + '</div><div class="opt">lives</div><div class="opt right">has lived</div><div class="opt">lived</div><div class="prog">1 / 5</div><div class="tick">✓ ' + t('Correct!', 'Správně!') + '</div></div></div>';
  };
  /* slides: [dark, tag, heading (em = underlined word), lead, visual()] */
  var S = [
    [1, t('Lesson Follow Up', 'Lesson Follow Up'), t('After the lesson, the <em>follow-up</em> starts.', 'Po hodině začíná <em>procvičování</em>.'), t('Free English practice for students, and everything a teacher needs to send it. Here is all of it.', 'Bezplatné cvičení angličtiny pro studenty a vše, co učitel potřebuje, aby ho poslal. Tady je všechno.'), function () { return CUP; }],
    [0, t('The problem', 'Problém'), t('Photocopies. WhatsApp. <em>Forgotten.</em>', 'Kopie. WhatsApp. <em>Zapomenuto.</em>'), t('Homework is slow to prepare and hard to check. Students forget what they learned.', 'Domácí úkol se těžko chystá a hůř kontroluje. Studenti zapomínají, co se naučili.'), function () { return '<div class="mess" data-a style="--d:.3"><i></i><i></i><i></i><div class="bubble">“…?”</div></div>'; }],
    [0, t('Students · how it works', 'Studenti · jak to funguje'), t('One <em>link</em>. Practise on the phone.', 'Jeden <em>odkaz</em>. Cvičíte v mobilu.'), t('No login, no ads, no app. Tap an answer and you see at once if it is right.', 'Bez přihlášení, bez reklam, bez aplikace. Klepnete na odpověď a hned vidíte, jestli je správně.'), phone],
    [0, t('Students · the library', 'Studenti · knihovna'), t('Over a thousand <em>exercises</em>.', 'Přes tisíc <em>cvičení</em>.'), t('A1 to C1, everyday and business English, in 15 kinds of exercise. Search by level, type or topic, or press “Pick an exercise for me”.', 'A1 až C1, běžná i business angličtina, 15 druhů cvičení. Hledejte podle úrovně, typu nebo tématu, nebo stiskněte „Vyber mi cvičení“.'), function () {
      var T = [['quiz', t('Multiple choice', 'Výběr odpovědi')], ['gap', t('Gap fill', 'Doplňování')], ['match', t('Matching', 'Spojování')], ['sort', t('Sorting', 'Třídění')], ['order', t('Word order', 'Slovosled')], ['circle', t('Choose the form', 'Správný tvar')], ['write', t('Write the sentence', 'Napište větu')], ['speak', t('Conversation', 'Konverzace')], ['speak', t('Speaking', 'Mluvení')], ['listen', t('Listening', 'Poslech')], ['abc', t('Listen and write', 'Poslouchej a piš')], ['flip', t('Flip cards', 'Kartičky')], ['memory', t('Memory game', 'Pexeso')], ['wheel', t('Spin the wheel', 'Kolo štěstí')], ['book', t('Reading', 'Čtení')]];
      return '<div data-a style="--d:.3"><div class="big" id="cnt">0</div><div class="sub">' + t('exercises · 45 whole lessons', 'cvičení · 45 celých lekcí') + '</div><div class="chips">' + T.map(function (x) { return chip(x[0], x[1]); }).join('') + '</div></div>';
    }],
    [0, t('Students · whole lessons', 'Studenti · celé lekce'), t('Whole <em>lessons</em>, made clickable.', 'Celé <em>lekce</em>, které se dají proklikat.'), t('45 digital lessons that look like the PDF, but you click, drag, listen and play. Use them alone on a phone, or on a projector in class.', '45 digitálních lekcí, které vypadají jako PDF, ale klikáte, přetahujete, posloucháte a hrajete. Sami v mobilu, nebo na projektoru ve třídě.'), function () {
      return '<div class="cards one">' + [['Beyond Christmas', 'B1+ to B2'], ['Art crime', 'B1'], ['Animal clock', 'A2'], ['See the difference', 'C1']].map(function (x, i) { return '<div class="lcard" data-a style="--d:' + (.25 + i * .12) + '">' + ic('tablet') + '<b>' + x[0] + '</b><span>' + x[1] + '</span></div>'; }).join('') + '</div>';
    }],
    [0, t('Students · find your level', 'Studenti · zjistěte úroveň'), t('Not sure of your <em>level</em>?', 'Nevíte, jakou máte <em>úroveň</em>?'), t('The level test adapts to you: too hard, and the next questions get easier. Quick or accurate, and an honest “I don’t know” button.', 'Test úrovně se přizpůsobí: když je to těžké, další otázky jsou lehčí. Rychlý nebo přesný a poctivé tlačítko „Nevím“.'), function () {
      return '<div class="lvl" data-a style="--d:.3"><div class="lvh"><span>B1 · 3 / 5</span><span class="seg"><b class="on">' + t('Quick', 'Rychlý') + '</b><b>' + t('Accurate', 'Přesný') + '</b></span></div><div class="lq">I ___ to Italy three times.</div><div class="opt">have been</div><div class="opt">was</div><div class="opt">am being</div><div class="idk">' + t('I don’t know', 'Nevím') + '</div><div class="res">' + t('Your level: <b>B1</b>', 'Vaše úroveň: <b>B1</b>') + '</div></div>';
    }],
    [0, t('Students · study tools', 'Studenti · pomůcky'), t('Help that <em>stays</em> with you.', 'Pomoc, která <em>zůstane</em>.'), t('Your progress is saved in your browser. A free student account is optional and keeps it on all your devices.', 'Pokrok se ukládá ve vašem prohlížeči. Bezplatný studentský účet je dobrovolný a přenese pokrok na všechna vaše zařízení.'), function () {
      return '<div class="cards" >' + card('czech', t('Czech help', 'Česká nápověda'), t('Czech under the English, switch on or off', 'Česky pod angličtinou, zapnete nebo vypnete'), .25) + card('stamp', t('Coffee card', 'Kávová kartička'), t('One bean for every finished exercise', 'Zrnko za každé dokončené cvičení'), .35) + card('cup', t('Streak', 'Série'), t('Coffee cups for the days you practised', 'Hrnečky za dny, kdy jste cvičili'), .45) + card('book', t('My words', 'Moje slovíčka'), t('Save a word, it comes back at the right time', 'Uložíte slovíčko, vrátí se ve správný čas'), .55) + card('restart', t('Review mistakes', 'Opakování chyb'), t('Try the exercises you got wrong again', 'Znovu si zkuste cvičení, kde jste chybovali'), .65) + card('more', t('Dark mode', 'Tmavý režim'), t('Easy on the eyes in the evening', 'Šetrný k očím večer'), .75) + '</div>';
    }],
    [0, t('Students · reading, listening, speaking', 'Studenti · čtení, poslech, mluvení'), t('Not just <em>gaps</em> to fill.', 'Nejen <em>mezery</em> k doplnění.'), t('Short stories where you tap a word for its meaning, listening with recordings, spelling and numbers by ear, and speaking you say out loud.', 'Krátké příběhy, kde klepnete na slovo a uvidíte význam, poslech s nahrávkami, pravopis a čísla podle sluchu a mluvení nahlas.'), function () {
      return '<div class="cards">' + card('book', t('Short stories', 'Krátké příběhy'), t('Tap a word, save it to My words', 'Klepněte na slovo a uložte ho'), .25) + card('listen', t('Listening', 'Poslech'), t('Everyday dialogues and business', 'Běžné dialogy a business'), .35) + card('abc', t('Listen and write', 'Poslouchej a piš'), t('Spelling, numbers, licence plates', 'Pravopis, čísla, SPZ'), .45) + card('speak', t('Speaking', 'Mluvení'), t('Questions to answer out loud', 'Otázky k odpovědi nahlas'), .55) + '</div>';
    }],
    [0, t('Students · topics and blog', 'Studenti · témata a blog'), t('Find a <em>topic</em>. Read a clear answer.', 'Najděte <em>téma</em>. Přečtěte si jasnou odpověď.'), t('Every topic is a short article with exercises to practise it. The blog answers the questions students really ask.', 'Každé téma je krátký článek se cvičeními na procvičení. Blog odpovídá na otázky, které studenti opravdu kladou.'), function () {
      return '<div data-a style="--d:.3"><div class="chips">' + ['Present perfect', 'Present simple', 'Past simple', 'Conditionals', 'Passive voice', 'Phrasal verbs'].map(function (x) { return '<span class="chip">' + x + '</span>'; }).join('') + '</div><div class="post"><small>B1 grammar</small><b>Present Perfect vs Past Simple: 3 Easy Rules with Examples</b><span>' + t('Read and practise ›', 'Přečtěte si a procvičte ›') + '</span></div></div>';
    }],
    [0, t('Teachers · send it', 'Učitelé · pošlete to'), t('Send it. <em>Show</em> it. Print it.', 'Pošlete. <em>Ukažte</em>. Vytiskněte.'), t('Every exercise has its own link. Show a QR code in class, press “Present” for the projector, print a worksheet, or build a playlist for one student’s goal.', 'Každé cvičení má vlastní odkaz. Ve třídě ukažte QR kód, stiskněte „Present“ pro projektor, vytiskněte pracovní list nebo sestavte playlist pro cíl jednoho studenta.'), function () {
      return '<div class="cards">' + card('share', t('Link', 'Odkaz'), t('Copy it into any chat or e-mail', 'Vložte do chatu nebo e-mailu'), .25) + card('qr', t('Show QR', 'Ukázat QR'), t('Students scan it from the board', 'Studenti ho naskenují z tabule'), .35) + card('present', t('Present', 'Present'), t('Large on a projector or shared screen', 'Velké na projektoru nebo sdílené obrazovce'), .45) + card('print', t('Print', 'Tisk'), t('Worksheets for paper lessons', 'Pracovní listy do hodiny'), .55) + card('playlist', t('Goal playlist', 'Playlist k cíli'), t('Type the goal, tick exercises, send one link', 'Napište cíl, zaškrtněte cvičení, pošlete jeden odkaz'), .65) + card('create', t('Made for you', 'Na zakázku'), t('Describe a problem, get an exercise', 'Popište problém a dostanete cvičení'), .75) + '</div>';
    }],
    [1, t('Teachers · in the classroom', 'Učitelé · ve třídě'), t('Play <em>Together</em>: Coffee table.', 'Hrajte <em>spolu</em>: u kávového stolu.'), t('Show a QR code, everyone joins on their phone and answers against the clock. Or choose the own-pace race. Both end with a leaderboard.', 'Ukažte QR kód, všichni se připojí z mobilu a odpovídají na čas. Nebo zvolte závod vlastním tempem. Obojí končí žebříčkem.'), function () {
      var n = [['Anna', 92], ['Tomáš', 78], ['Eva', 61], ['Jakub', 44]];
      return '<div class="board" data-a style="--d:.3"><div class="bh"><span>Play Together</span><span class="bt">10 s</span></div><div class="bq">' + Q + '</div><div class="bo"><i>A</i> has lived</div><div class="bo"><i>B</i> lived</div>' + n.map(function (r, i) { return '<div class="row"><b>' + (i + 1) + '. ' + r[0] + '</b><div class="bar" style="--w:' + r[1] * 1.9 + 'px;--d:' + (.8 + i * .25) + '"></div></div>'; }).join('') + '</div>';
    }],
    [0, t('Teachers · homework', 'Učitelé · domácí úkol'), t('Give homework. See who <em>did</em> it.', 'Zadejte úkol. Uvidíte, kdo ho <em>udělal</em>.'), t('With a free teacher login (Google) you keep a list of students and groups, give homework in a few clicks, and open each student’s history with the date and the mistakes per exercise. Export to Excel, and results can also come to your e-mail.', 'S bezplatným učitelským přihlášením (Google) vedete seznam studentů a skupin, zadáte úkol pár kliknutími a u každého studenta otevřete historii s datem a chybami u cvičení. Export do Excelu, výsledky mohou chodit i e-mailem.'), function () {
      var r = [['Anna', 1], ['Tomáš', 1], ['Eva', 0], ['Jakub', 1]];
      return '<div class="tbl" data-a style="--d:.3"><div class="tr th"><span>Student</span><span>' + t('Homework this week', 'Úkol tento týden') + '</span></div>' + r.map(function (x) { return '<div class="tr"><span>' + x[0] + '</span><span class="st ' + (x[1] ? 'y' : 'n') + '">' + (x[1] ? t('done', 'hotovo') : t('not done', 'nehotovo')) + '</span></div>'; }).join('') + '<div class="gb">' + t('Give homework', 'Zadat úkol') + '</div></div>';
    }],
    [0, t('Teachers · lessons and packs', 'Učitelé · lekce a balíčky'), t('Share a whole <em>lesson</em>.', 'Sdílejte celou <em>lekci</em>.'), t('In every digital lesson, “Share with students” gives a link that sends you their results. Printable lesson packs are in the Etsy shop. Missing something? Ask for an activity or a lesson made for you.', 'V každé digitální lekci vám „Sdílet se studenty“ dá odkaz, který vám pošle jejich výsledky. Tisknutelné balíčky lekcí najdete na Etsy. Něco chybí? Požádejte o aktivitu nebo lekci na zakázku.'), function () {
      return '<div class="cards">' + card('tablet', t('Digital lessons', 'Digitální lekce'), t('45 lessons, A0 to C1', '45 lekcí, A0 až C1'), .25) + card('send', t('Share with students', 'Sdílet se studenty'), t('Results come back to you', 'Výsledky se vrátí vám'), .35) + card('parcel', t('Lesson packs', 'Balíčky lekcí'), t('Printable PDFs on Etsy', 'Tisknutelná PDF na Etsy'), .45) + card('create', t('Made for you', 'Na zakázku'), t('Tell us the problem, we make it', 'Řekněte problém, uděláme to'), .55) + '</div>';
    }],
    [0, t('And', 'A také'), t('Free. <em>Private.</em> Made by a teacher.', 'Zdarma. <em>Soukromě.</em> Od učitele.'), t('No ads, no tracking cookies, and no account needed. Made by Ondřej Veverka, an English teacher, from his own lessons.', 'Bez reklam, bez sledovacích cookies a účet není potřeba. Vytvořil Ondřej Veverka, učitel angličtiny, ze svých vlastních hodin.'), function () {
      return '<div class="cards">' + card('cup', t('No login', 'Bez přihlášení'), t('Students just open a link', 'Studenti jen otevřou odkaz'), .25) + card('like', t('No ads', 'Bez reklam'), t('Nothing gets in the way of the exercise', 'Nic vás při cvičení neruší'), .35) + '</div>';
    }],
    [1, t('Start now', 'Začněte hned'), t('Try one exercise. <em>It is free.</em>', 'Zkuste jedno cvičení. <em>Je zdarma.</em>'), t('Scan the code or type the address.', 'Naskenujte kód nebo napište adresu.'), function () { return '<div data-a style="--d:.3"><div class="qrbox" id="qr"></div><div class="url">lessonfollowup.com</div></div>'; }]
  ];
  var UI = [t('Previous slide', 'Předchozí snímek'), t('Next slide', 'Další snímek'), t('Play slides automatically', 'Spustit automatické přehrávání'), t('Full screen', 'Celá obrazovka'), t('Pause', 'Pozastavit')];
  var stage = document.getElementById('stage');
  S.forEach(function (s, i) {
    var el = document.createElement('section');
    el.className = 'slide' + (s[0] ? ' dark' : '');
    el.setAttribute('aria-label', (i + 1) + ' / ' + S.length);
    el.innerHTML = '<div><p class="tag" data-a>' + s[1] + '</p>' + (i === 0 ? '<h1 data-a style="--d:.15">' : '<h2 data-a style="--d:.15">') + s[2] + (i === 0 ? '</h1>' : '</h2>') + '<p class="lead" data-a style="--d:.35">' + s[3] + '</p></div>' + s[4]();
    stage.appendChild(el);
  });
  var slides = [].slice.call(stage.querySelectorAll('.slide')), cur = -1;
  var qrEl = document.getElementById('qr');
  if (qrEl && typeof qrcode === 'function') { var qr = qrcode(0, 'M'); qr.addData('https://lessonfollowup.com/practice/index.html?ref=slides'); qr.make(); qrEl.innerHTML = qr.createSvgTag({ cellSize: 8, margin: 0, scalable: true }); }
  /* Same number as the Practice header: exercises a student can finish (wheels and lesson parts not counted). Read from practice/count.json (made by tools/seo/build.js); the number below is only the fallback. */
  var total = 840;
  fetch('../practice/count.json').then(function (r) { return r.json(); }).then(function (j) { if (j && j.exercises) total = j.exercises; }).catch(function () {});
  function count(el) { var to = total, t0 = performance.now(); (function f(now) { var p = Math.min(1, (now - t0) / 1800); el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(f); })(t0); }
  function go(n) {
    n = Math.max(0, Math.min(slides.length - 1, n)); if (n === cur) return;
    if (cur >= 0) slides[cur].classList.remove('cur');
    cur = n; slides[n].classList.add('cur');
    [].forEach.call(document.querySelectorAll('#bar button'), function (d, k) { d.classList.toggle('done', k <= n); d.classList.toggle('now', k === n); d.setAttribute('aria-current', k === n ? 'step' : 'false'); });
    var ct = document.getElementById('ct'); if (ct) ct.textContent = (n + 1) + ' / ' + slides.length;
    var c = slides[n].querySelector('#cnt'); if (c) count(c);
    history.replaceState(null, '', '#' + (n + 1));
    if (timer) { clearTimeout(timer); timer = null; } if (auto && n < slides.length - 1) timer = setTimeout(function () { go(cur + 1); }, sec);
  }
  function setAuto(v) { auto = v; var ab = document.getElementById('auto'); ab.classList.toggle('on', v); ab.innerHTML = v ? '<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><rect x="5" y="4" width="5" height="16" rx="1.5"/><rect x="14" y="4" width="5" height="16" rx="1.5"/></svg>' : '<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M7 4l13 8-13 8z"/></svg>'; ab.setAttribute('aria-label', v ? UI[4] : UI[2]); ab.title = ab.getAttribute('aria-label'); if (timer) clearTimeout(timer); if (v) timer = setTimeout(function () { go(cur + 1); }, 1500); }
  /* narrow or tall windows (a phone, or the frame on the How it works page) get a portrait layout */
  function fit() { var pt = innerWidth < innerHeight * 0.85, W = pt ? 640 : 1280, H = pt ? Math.min(1500, Math.max(900, Math.round(640 * innerHeight / innerWidth))) : 720; stage.classList.toggle('pt', pt); stage.style.width = W + 'px'; stage.style.height = H + 'px'; stage.style.transform = 'translate(-50%,-50%) scale(' + Math.min(innerWidth / W, innerHeight / H) + ')'; }
  function fs() { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen && document.documentElement.requestFullscreen(); }
  addEventListener('resize', fit); fit();
  addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') { e.preventDefault(); go(cur + 1); }
    else if (e.key === 'ArrowLeft' || e.key === 'PageUp') go(cur - 1);
    else if (e.key === 'f' || e.key === 'F') fs();
    else if (e.key === 'a' || e.key === 'A') setAuto(!auto);
    else if (e.key === 'Home') go(0); else if (e.key === 'End') go(slides.length - 1);
  });
  var tx = null; addEventListener('touchstart', function (e) { tx = e.touches[0].clientX; }, { passive: true });
  addEventListener('touchend', function (e) { if (tx === null) return; var d = e.changedTouches[0].clientX - tx; if (Math.abs(d) > 40) go(cur + (d < 0 ? 1 : -1)); tx = null; });
  addEventListener('click', function (e) { if (e.target.closest('#ui') || 'ontouchstart' in window) return; go(cur + 1); });
  var ui = document.getElementById('ui');
  ui.innerHTML = '<button id="prev" aria-label="' + UI[0] + '" title="' + UI[0] + '"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 4l-8 8 8 8"/></svg></button><button id="auto" aria-label="' + UI[2] + '" title="' + UI[2] + '"></button><button id="next" aria-label="' + UI[1] + '" title="' + UI[1] + '"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4l8 8-8 8"/></svg></button><span id="ct" aria-live="polite">1 / ' + slides.length + '</span><a href="?lang=' + (L ? 'en' : 'cz') + '" aria-label="' + (L ? 'English' : 'Česky') + '">' + (L ? 'EN' : 'CZ') + '</a><button id="fs" aria-label="' + UI[3] + '" title="' + UI[3] + '">⛶</button>';
  var bar = document.getElementById('bar');
  slides.forEach(function (_, k) { var d = document.createElement('button'); d.type = 'button'; d.setAttribute('aria-label', (k + 1) + ' / ' + slides.length); d.onclick = function (e) { e.stopPropagation(); go(k); }; bar.appendChild(d); });
  document.getElementById('prev').onclick = function (e) { e.stopPropagation(); go(cur - 1); };
  document.getElementById('next').onclick = function (e) { e.stopPropagation(); go(cur + 1); };
  document.getElementById('auto').onclick = function (e) { e.stopPropagation(); setAuto(!auto); };
  document.getElementById('fs').onclick = function (e) { e.stopPropagation(); fs(); };
  /* the controls always stay visible (his request, 23 Dec): no fading after the mouse stops */
  document.documentElement.lang = L ? 'cs' : 'en';
  setAuto(auto);
  go((parseInt(location.hash.slice(1), 10) || 1) - 1);
})();
