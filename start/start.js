/* Onboarding slideshow. URL options: ?for=teachers|students  ?lang=en|cz  ?auto=1 (auto-play)  #3 (start slide). Keys: arrows, space, F full screen, A auto-play. */
(function () {
  var q = new URLSearchParams(location.search);
  var who = q.get('for') === 'students' ? 'students' : 'teachers';
  var lang = q.get('lang') === 'cz' ? 'cz' : 'en';
  var auto = q.get('auto') === '1', sec = 6500, timer = null;
  var T = {
    en: {
      teachers: [
        ['After the lesson, the <em>follow-up</em> starts.', 'The students go home. How much will they still remember next week?', 'Lesson Follow Up for teachers'],
        ['Photocopies. WhatsApp. <em>Forgotten.</em>', 'Homework that is slow to prepare and hard to check.', 'The problem'],
        ['One <em>link</em>. They practise on the phone.', 'Pick an exercise, send the link. No login, no app. Czech help can be switched on.', 'How it works'],
        ['Over a thousand exercises, <em>ready</em> to send.', 'Levels A1 to C1: grammar, vocabulary, listening, spelling, short stories, plus business and hospital English.', 'The library'],
        ['Play it together: <em>Quiz Live</em>.', 'Show a QR code in class. Everyone joins on their phone and answers against the clock.', 'In the classroom'],
        ['See who did it, and <em>what</em> went wrong.', 'Give homework to a student and see done or not done, with the date. Open the history to see mistakes per exercise.', 'Your dashboard'],
        ['Try one exercise. <em>It is free.</em>', 'Free, no login. Made by an English teacher from his own lessons.', 'Start now']
      ],
      students: [
        ['After the lesson, <em>practise</em> what you learned.', 'A few minutes with your coffee is enough.', 'Lesson Follow Up for students'],
        ['Without practice, new words <em>fade</em>.', 'A few minutes of practice after the lesson helps them stay.', 'The problem'],
        ['Open the <em>link</em>. Answer on your phone.', 'No login, no app. Switch on Czech help when you need it.', 'How it works'],
        ['Over a thousand exercises at <em>your</em> level.', 'A1 to C1: grammar, vocabulary, listening, spelling, short stories, plus business and hospital English.', 'The library'],
        ['Join the class game: <em>Quiz Live</em>.', 'Scan the QR code your teacher shows and answer against the clock.', 'In the classroom'],
        ['Fill your <em>coffee card</em>.', 'One bean for every exercise you finish. Keep your streak and review your mistakes.', 'Your progress'],
        ['Try one exercise. <em>It is free.</em>', 'Scan, or type the address.', 'Start now']
      ],
      ui: ['Prev', 'Next', 'Auto-play', 'Full screen', 'Level', 'Multiple choice', 'Correct!', 'exercises', 'Beginner', 'Intermediate', 'Advanced', 'Czech help', 'done', 'not done', 'Anna', 'Tomáš', 'Eva', 'Jakub', 'Today'],
      q: ['She ___ here since 2019.', 'has lived', 'lives', 'lived', 'Ona tady bydlí od roku 2019.']
    },
    cz: {
      teachers: [
        ['Po hodině začíná <em>procvičování</em>.', 'Studenti odejdou domů. Kolik si budou pamatovat příští týden?', 'Lesson Follow Up pro učitele'],
        ['Xeroxy. WhatsApp. <em>Zapomenuto.</em>', 'Domácí úkol, který se těžko chystá a ještě hůř kontroluje.', 'Problém'],
        ['Jeden <em>odkaz</em>. Procvičují v mobilu.', 'Vyberete cvičení, pošlete odkaz. Bez přihlášení, bez aplikace. Českou nápovědu si zapnete.', 'Jak to funguje'],
        ['Přes tisíc cvičení <em>připravených</em> k poslání.', 'Úrovně A1 až C1: gramatika, slovní zásoba, poslech, pravopis, krátké příběhy, k tomu business a nemocniční angličtina.', 'Knihovna'],
        ['Zahrajte si to společně: <em>Quiz Live</em>.', 'Ukažte ve třídě QR kód. Všichni se připojí z mobilu a odpovídají na čas.', 'Ve třídě'],
        ['Uvidíte, kdo to udělal a <em>v čem</em> chyboval.', 'Zadejte úkol studentovi a uvidíte hotovo / nehotovo s datem. V historii najdete chyby u každého cvičení.', 'Váš přehled'],
        ['Zkuste jedno cvičení. <em>Je zdarma.</em>', 'Zdarma, bez přihlášení. Vytvořil učitel angličtiny ze svých vlastních hodin.', 'Začněte hned']
      ],
      students: [
        ['Po hodině si to <em>procvičte</em>.', 'Stačí pár minut s kávou.', 'Lesson Follow Up pro studenty'],
        ['Bez procvičování nová slovíčka <em>mizí</em>.', 'Pár minut cvičení po hodině pomůže, aby zůstala.', 'Problém'],
        ['Otevřete <em>odkaz</em>. Odpovídejte v mobilu.', 'Bez přihlášení, bez aplikace. Českou nápovědu si zapnete, když ji potřebujete.', 'Jak to funguje'],
        ['Přes tisíc cvičení na <em>vaší</em> úrovni.', 'A1 až C1: gramatika, slovní zásoba, poslech, pravopis, krátké příběhy, k tomu business a nemocniční angličtina.', 'Knihovna'],
        ['Připojte se ke hře: <em>Quiz Live</em>.', 'Naskenujte QR kód, který ukáže učitel, a odpovídejte na čas.', 'Ve třídě'],
        ['Naplňte svou <em>kávovou kartičku</em>.', 'Jedno zrnko za každé dokončené cvičení. Držte sérii a opakujte své chyby.', 'Váš pokrok'],
        ['Zkuste jedno cvičení. <em>Je zdarma.</em>', 'Naskenujte, nebo napište adresu.', 'Začněte hned']
      ],
      ui: ['Zpět', 'Dál', 'Automaticky', 'Celá obrazovka', 'Úroveň', 'Výběr odpovědi', 'Správně!', 'cvičení', 'Začátečník', 'Pokročilejší', 'Pokročilý', 'Česká nápověda', 'hotovo', 'nehotovo', 'Anna', 'Tomáš', 'Eva', 'Jakub', 'Dnes'],
      q: ['She ___ here since 2019.', 'has lived', 'lives', 'lived', 'Ona tady bydlí od roku 2019.']
    }
  };
  var C = T[lang], S = C[who], U = C.ui, Q = C.q;
  var CUP = '<svg class="cup" viewBox="0 0 200 200" aria-hidden="true"><g class="steam" fill="none" stroke="#C9A24A" stroke-width="5" stroke-linecap="round"><path d="M70 44c-10-12 10-18 0-32"/><path d="M100 44c-10-12 10-18 0-32"/><path d="M130 44c-10-12 10-18 0-32"/></g><defs><clipPath id="cl"><path d="M40 70h120v60a50 50 0 0 1-50 50h-20a50 50 0 0 1-50-50z"/></clipPath></defs><g clip-path="url(#cl)"><rect width="200" height="200" fill="rgba(255,255,255,.12)"/><rect class="fill" x="30" y="70" width="140" height="120" fill="#6B4423"/></g><path d="M40 70h120v60a50 50 0 0 1-50 50h-20a50 50 0 0 1-50-50z" fill="none" stroke="currentColor" stroke-width="7"/><path d="M160 84h12a18 18 0 0 1 0 38h-14" fill="none" stroke="currentColor" stroke-width="7"/><ellipse cx="100" cy="190" rx="70" ry="6" fill="#0E1A33" opacity=".15"/></svg>';
  function phone() {
    return '<div class="phone" data-a style="--d:.2"><div class="scr"><div class="czsw"><span>' + (lang === 'cz' ? '🇨🇿 Česká nápověda: zapnuto' : '🇨🇿 Czech help: off') + '</span></div><div class="q">' + Q[0] + '</div><div class="czh" data-a style="--d:.8">' + (lang === 'cz' ? Q[4] : '') + '</div><div class="opt">' + Q[2] + '</div><div class="opt right">' + Q[1] + '</div><div class="opt">' + Q[3] + '</div><div class="prog">1 / 5</div><div class="tick">✓ ' + U[6] + '</div></div></div>';
  }
  var VIS = [
    function () { return CUP; },
    function () { return '<div class="mess" data-a style="--d:.3"><i></i><i></i><i></i><div class="bubble">“…?”</div></div>'; },
    phone,
    function () { return '<div data-a style="--d:.3"><div class="big" id="cnt" data-to="1020">0</div><div style="font-size:30px;font-family:Gelasio,serif">' + U[7] + ' · 45 ' + (lang === 'cz' ? 'celých lekcí' : 'whole lessons') + '</div><div class="pills"><span class="pill">A1</span><span class="pill">A2</span><span class="pill">B1</span><span class="pill">B2</span><span class="pill">C1</span><span class="pill">' + (lang === 'cz' ? 'Poslech' : 'Listening') + '</span><span class="pill">' + (lang === 'cz' ? 'Pravopis' : 'Spelling') + '</span><span class="pill">Business</span></div></div>'; },
    function () { var n = [['Anna', 92], ['Tomáš', 78], ['Eva', 61], ['Jakub', 44]]; return '<div class="board" data-a style="--d:.3"><div class="bh"><span>Quiz Live</span><span class="bt">10 s</span></div><div class="bq">She ___ here since 2019.</div><div class="bo"><i>A</i> has lived</div><div class="bo"><i>B</i> lived</div>' + n.map(function (r, i) { return '<div class="row"><b>' + (i + 1) + '. ' + r[0] + '</b><div class="bar" style="--w:' + r[1] * 1.9 + 'px;--d:' + (.8 + i * .25) + '"></div></div>'; }).join('') + '</div>'; },
    function () {
      if (who === 'students') { var c = ''; for (var i = 0; i < 8; i++) c += '<svg width="84" height="84" viewBox="0 0 100 100" style="opacity:' + (i < 5 ? 1 : .28) + '"><ellipse cx="50" cy="50" rx="30" ry="40" transform="rotate(35 50 50)" fill="' + (i < 5 ? '#6B4423' : '#E5D9B8') + '" stroke="#0E1A33" stroke-width="5"/><path d="M36 74C50 56 50 44 64 26" fill="none" stroke="' + (i < 5 ? '#F5C842' : '#fff') + '" stroke-width="5" stroke-linecap="round"/></svg>'; return '<div class="tbl" data-a style="--d:.3;text-align:center;padding:30px"><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px">' + c + '</div></div>'; }
      var r = [[14, 1, 'Dec 22, 3:49 PM'], [15, 1, 'Dec 22, 3:49 PM'], [16, 0, 'Dec 22, 3:49 PM'], [17, 1, 'Dec 22, 3:49 PM']]; return '<div class="tbl" data-a style="--d:.3"><div class="tr th"><span>' + (lang === 'cz' ? 'Student' : 'Student') + '</span><span>' + (lang === 'cz' ? 'Úkol tento týden' : 'Homework this week') + '</span></div>' + r.map(function (x) { return '<div class="tr"><span>' + U[x[0]] + '</span><span class="st ' + (x[1] ? 'y' : 'n') + '">' + (x[1] ? U[12] : U[13]) + '</span></div>'; }).join('') + '</div>'; },
    function () { return '<div data-a style="--d:.3"><div class="qrbox" id="qr"></div><div class="url">lessonfollowup.com</div></div>'; }
  ];
  var DARK = [1, 0, 0, 0, 1, 0, 1], SOLO = [0, 0, 0, 0, 0, 0, 0];
  var stage = document.getElementById('stage');
  S.forEach(function (s, i) {
    var el = document.createElement('section');
    el.className = 'slide' + (DARK[i] ? ' dark' : '');
    el.setAttribute('aria-label', (i + 1) + ' / ' + S.length);
    el.innerHTML = '<div><p class="tag" data-a>' + s[2] + '</p>' + (i === 0 ? '<h1 data-a style="--d:.15">' : '<h2 data-a style="--d:.15">') + s[0] + (i === 0 ? '</h1>' : '</h2>') + '<p class="lead" data-a style="--d:.35">' + s[1] + '</p></div>' + VIS[i]();
    stage.appendChild(el);
  });
  var slides = [].slice.call(stage.querySelectorAll('.slide')), cur = -1;
  var qrEl = document.getElementById('qr');
  if (qrEl && typeof qrcode === 'function') { var qr = qrcode(0, 'M'); qr.addData('https://lessonfollowup.com/practice/index.html?ref=slides-' + who); qr.make(); qrEl.innerHTML = qr.createSvgTag({ cellSize: 8, margin: 0, scalable: true }); }
  /* Same number as the Practice page header ("1020 exercises · 45 lessons", 23 Dec 2026). It counts the catalog (715) plus the exercises inside digital lessons, which catalog.json does not list, so update this by hand when the Practice number changes. */
  var total = 1020;
  function count(el) { var to = total, t0 = performance.now(); (function f(t) { var p = Math.min(1, (t - t0) / 1800); el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(f); })(t0); }
  function go(n) {
    n = Math.max(0, Math.min(slides.length - 1, n)); if (n === cur) return;
    if (cur >= 0) slides[cur].classList.remove('cur');
    cur = n; slides[n].classList.add('cur');
    document.querySelector('#bar i').style.width = ((n + 1) / slides.length * 100) + '%';
    var c = slides[n].querySelector('#cnt'); if (c) count(c);
    history.replaceState(null, '', '#' + (n + 1));
    if (timer) { clearTimeout(timer); timer = null; } if (auto && n < slides.length - 1) timer = setTimeout(function () { go(cur + 1); }, sec);
  }
  function setAuto(v) { auto = v; document.getElementById('auto').classList.toggle('on', v); if (timer) clearTimeout(timer); if (v) timer = setTimeout(function () { go(cur + 1); }, 1500); }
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
  addEventListener('touchend', function (e) { if (tx === null) return; var d = e.changedTouches[0].clientX - tx; if (Math.abs(d) > 40) go(cur + (d < 0 ? 1 : -1)); else if (!e.target.closest('#ui')) go(cur + 1); tx = null; });
  addEventListener('click', function (e) { if (e.target.closest('#ui') || 'ontouchstart' in window) return; go(cur + 1); });
  var ui = document.getElementById('ui');
  ui.innerHTML = '<button id="prev">‹ ' + U[0] + '</button><button id="next">' + U[1] + ' ›</button><span class="sep"></span><button id="auto">▶ ' + U[2] + '</button><button id="fs">⛶ ' + U[3] + '</button><span class="sep"></span><a href="?for=' + (who === 'teachers' ? 'students' : 'teachers') + '&lang=' + lang + '">' + (who === 'teachers' ? (lang === 'cz' ? 'Studenti' : 'Students') : (lang === 'cz' ? 'Učitelé' : 'Teachers')) + '</a><a href="?for=' + who + '&lang=' + (lang === 'en' ? 'cz' : 'en') + '">' + (lang === 'en' ? 'CZ' : 'EN') + '</a>';
  document.getElementById('prev').onclick = function (e) { e.stopPropagation(); go(cur - 1); };
  document.getElementById('next').onclick = function (e) { e.stopPropagation(); go(cur + 1); };
  document.getElementById('auto').onclick = function (e) { e.stopPropagation(); setAuto(!auto); };
  document.getElementById('fs').onclick = function (e) { e.stopPropagation(); fs(); };
  var hid; addEventListener('mousemove', function () { ui.classList.remove('hide'); clearTimeout(hid); hid = setTimeout(function () { ui.classList.add('hide'); }, 2500); });
  document.documentElement.lang = lang === 'cz' ? 'cs' : 'en';
  if (auto) document.getElementById('auto').classList.add('on');
  go((parseInt(location.hash.slice(1), 10) || 1) - 1);
})();
