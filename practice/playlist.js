/* Goal playlists (idea 1). Teacher mode: type a goal, the page suggests exercises from easy to hard,
   tick the ones you want and copy one link. Student mode (?p=id,id,…): the exercises in order, with ticks for the ones done. */
(function () {
  let EX = {};
  const $ = (s) => document.querySelector(s);
  const h = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const LV = { A0: 0, A1: 1, A2: 2, B1: 3, B2: 4, C1: 5, C2: 6 };
  const lvOf = (e) => { const m = String(e.level || '').match(/[ABC][0-2]/); return m ? LV[m[0]] : 3; };
  const TYPE_STEP = { flip: 0, match: 0, memory: 0, wheel: 1, quiz: 1, circle: 1, sort: 2, gap: 2, order: 2, listen: 3, story: 3, dialogue: 3, write: 3, speak: 4 };
  const TYPE_NAME = { flip: 'Flip cards', match: 'Matching', memory: 'Memory', wheel: 'Spin the wheel', quiz: 'Multiple choice', circle: 'Choose the form', sort: 'Sorting', gap: 'Gap fill', order: 'Word order', listen: 'Listening', dialogue: 'Conversation', write: 'Write the sentence', speak: 'Speaking', spell: 'Listen and write', story: 'Reading', lessonex: 'From a lesson', lesson: 'Whole lesson' };

  /* goals teachers often have → packs that fit (checked against the pack names) */
  const GOALS = [
    [/\bno like|\bi no\b|\bhe no\b|\bshe no\b|negative|zápor|i not like|don'?t or doesn'?t|don'?t \/ doesn'?t/, ['be or do? I’m not / I don’t', 'Step by step: present simple I / you / we / they', 'Step by step: present simple he / she / it', 'Present simple: I work, she works', 'Short Answers', 'He / She / It', 'Who Is Mr. Fox?']],
    [/\bhe go\b|\bshe go\b|he have|she have|third person|he \/ she|-s\b/, ['Step by step: present simple he / she / it', 'He / She / It', 'Present simple: I work, she works', 'Who Is Mr. Fox?', 'My Dog, Your Dog']],
    [/rome|ital|paris|london|spain|trip|travel|holiday|vacation|airport|hotel|abroad|journey|fly|flight/, ['Travel situations', 'Hotel stay', 'Transport and travel', 'In town: places and directions', 'Food and drink', 'Numbers and prices', 'Vacation Series', 'A trip to Budapest', 'Travel and holidays (B1)', 'Polite English: dinner with the boss']],
    [/restaurant|food|order|menu|eat|dinner/, ['Food and drink', 'Polite English: dinner with the boss', 'Numbers and prices', 'Much, many, some, any']],
    [/shop|buy|price|money|bank/, ['Shopping', 'Numbers and prices', 'Money and banking', 'Much, many, some, any']],
    [/interview|job|cv|career|work/, ['Introducing yourself', 'Describe the Job', 'Work and jobs (B1)', 'Personality', 'Present Perfect', 'Phrasal verbs for work and life (B2)']],
    [/meeting|e-?mail|business|client|office|call|negotiat|logistic|dispatch/, ['Business English: e-mails', 'Business English: meetings and phone calls', 'Business English: words and collocations', 'Business English: negotiating', 'Giving feedback', 'Dispatch Desk', 'Formal or informal?', 'Listening: business English']],
    [/b1|pet|preliminary|cambridge|exam/, ['B1 Preliminary: exam practice', 'Linking words', 'Agreeing and disagreeing', 'Speaking for teens (B1)', 'Czech false friends', 'Typical Czech mistakes']],
    [/c1|cae|advanced/, ['C1 Speaking: Linking & Interaction', 'Formal or informal?', 'Idioms (C1)', 'Inversion: Never have I…', 'Cleft sentences: What I need is…', 'Strong collocations (C1)']],
    [/past|yesterday|last (week|year|weekend)|went|did|story/, ['Step by step: past simple', 'Step by step: was / were', 'Past simple: regular and irregular', 'Talking about the past', 'Past simple and past continuous', 'Vacation Series']],
    [/ever|been|since|for\b|present perfect|already|yet/, ['Step by step: present perfect (Have you ever…?)', 'Present Perfect', 'Step by step: present perfect or past simple', 'just, already, yet']],
    [/future|\bwill\b|be going to|going to +|future plans/, ['Step by step: be going to', 'Future: will and going to', 'Present tenses for the future', 'Plan a party']],
    [/doctor|ill|sick|health|hurt|hospital/, ['Body Parts & Injuries', 'Health: at the doctor\'s', 'Health and medicine (B2)']],
    [/small talk|conversation|speak|fluen|talk|shy/, ['Casual questions', 'Introducing yourself', 'Agreeing and disagreeing', 'Just a Minute', 'Speaking prompts', 'Passive to Active']],
    [/christmas|toast|party|speech|celebrat|wedding/, ['Christmas toast: say a few words', 'Plan a party', 'Wedding', 'Prom and graduation']],
    [/\ba\b.*\bthe\b|article|a \/ an|\ban\b/, ['a / an and plurals', 'Articles', 'Articles: a, the or nothing']],
    [/preposition|\bin\b.*\bon\b|\bat\b/, ['in, on, at: time', 'Prepositions', 'Words + prepositions: good at, depend on']],
    [/compar|better|bigger|than/, ['Step by step: comparatives and superlatives', 'Comparing Adjectives', 'Superlatives: the biggest, the best']],
    [/linking|because|although|however/, ['Conjunctions: and, but, so, because', 'Linking words']],
    [/family|brother|sister|his|her\b/, ['Family Trees', 'Possessives and pronouns', 'Possessive \'s and whose']],
    [/clock|telling the time|\bdates?\b|days and months|\bnumbers?\b|prices?\b|ranking|first.*second|ordinal|favou?rite/, ['Telling the time', 'Days, months and dates', 'Numbers and prices', 'Rankings: first, second, third']],
    [/czech|typical mistake|false friend/, ['Typical Czech mistakes', 'Czech false friends', 'be or do? I’m not / I don’t']],
    [/listen/, ['Listening: true stories']],
  ];
  const norm = (s) => String(s || '').toLowerCase().replace(/[’‘]/g, "'");
  const STOP = new Set(['my', 'student', 'students', 'says', 'say', 'wants', 'want', 'to', 'the', 'a', 'an', 'is', 'and', 'or', 'for', 'of', 'in', 'on', 'she', 'he', 'they', 'i', 'we', 'needs', 'need', 'going', 'learn', 'practise', 'practice', 'better', 'with', 'about', 'english', 'help', 'like', 'no', 'not', 'doesn\'t', 'don\'t', 'can\'t', 'very', 'good', 'well', 'her', 'his', 'their', 'next', 'week', 'month']);

  function suggest(goal, level) {
    const g = norm(goal);
    const packs = new Map();
    GOALS.forEach(([re, ps]) => { if (re.test(g)) ps.forEach((p, i) => packs.set(p, Math.max(packs.get(p) || 0, 20 - i))); });
    const words = g.split(/[^a-z0-9']+/).filter((w) => w.length > 2 && !STOP.has(w));
    const out = [];
    Object.entries(EX).forEach(([id, e]) => {
      let s = packs.get(e.pack) || 0;
      const hay = norm([e.title, e.pack, e.description, e.instructions, (e.tags || []).join(' ')].join(' '));
      words.forEach((w) => { if (new RegExp('\\b' + w.replace(/[^a-z0-9']/g, '')).test(hay)) s += 4; });
      if (!s) return;
      const lv = lvOf(e);
      if (level != null) { const d = lv - level; if (d > 1 || d < -1) return; s -= Math.abs(d) * 3; }
      out.push({ id, e, s, lv, step: TYPE_STEP[e.type] != null ? TYPE_STEP[e.type] : 2 });
    });
    out.sort((a, b) => b.s - a.s);
    const top = out.slice(0, 24);
    top.sort((a, b) => a.lv - b.lv || a.step - b.step || b.s - a.s);
    return top;
  }

  /* Preview pop-up: the title, the task and the first two items, so a teacher can look without leaving the draft */
  const flat = (x) => String(x == null ? '' : Array.isArray(x) ? x[0] : x);
  function sample(e) {
    const out = [];
    const items = e.items || [];
    if (e.pairs) e.pairs.slice(0, 2).forEach((p) => out.push(p[0] + '  →  ' + p[1]));
    else if (e.cards) e.cards.slice(0, 2).forEach((c) => out.push(c[0] + '  →  ' + c[1]));
    else if (e.prompts) e.prompts.slice(0, 2).forEach((p) => out.push(flat(p)));
    else if (e.categories) e.categories.slice(0, 2).forEach((c) => out.push(c.name + ': ' + c.items.slice(0, 3).join(', ') + '…'));
    else if (e.lines) e.lines.slice(0, 2).forEach((l) => out.push(l[0] + ': ' + l[1]));
    else items.slice(0, 2).forEach((it) => out.push(typeof it === 'string' ? it : flat(it.q || it.text || it.prompt || it.sentence || '')));
    return out.filter(Boolean);
  }
  let dlg;
  function preview(id) {
    const e = EX[id]; if (!e) return;
    if (!dlg) { dlg = h('dialog', 'plprev'); dlg.addEventListener('click', (ev) => { if (ev.target === dlg) dlg.close(); }); document.body.append(dlg); }
    dlg.innerHTML = '';
    const x = h('button', 'plx', '✕'); x.type = 'button'; x.setAttribute('aria-label', 'Close'); x.onclick = () => dlg.close();
    dlg.append(x, h('p', 'eyebrow', `${e.level || ''} · ${TYPE_NAME[e.type] || e.type}`), h('h2', '', e.title));
    if (e.description) dlg.append(h('p', 'plhint', e.description));
    if (e.instructions) dlg.append(h('p', '', e.instructions));
    const sm = sample(e);
    if (sm.length) { const ul = h('ul', 'plsample'); sm.forEach((t) => ul.append(h('li', '', t))); dlg.append(ul); }
    const back = h('button', 'btn go', 'Back to my playlist'); back.type = 'button'; back.onclick = () => dlg.close();
    dlg.append(back);
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
  }

  const base = location.href.split('?')[0];
  const params = new URLSearchParams(location.search);
  const listParam = params.get('p');

  function teacher() {
    $('#teacher').hidden = false;
    const goal = $('#goal'), lvl = $('#lvl'), res = $('#results'), out = $('#out');
    const run = () => {
      const v = goal.value.trim();
      res.innerHTML = ''; out.hidden = true;
      if (!v) return;
      const items = suggest(v, lvl.value === '' ? null : +lvl.value);
      if (!items.length) { res.append(h('p', 'sub', 'Nothing fits yet. Try other words: a topic (hotel, meeting), a mistake ("I no like") or a grammar point (past simple).')); return; }
      res.append(h('p', 'plhint', 'From easy to hard. The first six are ticked: change them as you like.'));
      const ol = h('ol', 'pllist');
      items.forEach((x, i) => {
        const li = h('li', 'plitem');
        const lab = h('label');
        const cb = h('input'); cb.type = 'checkbox'; cb.value = x.id; cb.checked = i < 6;
        const t = h('span', 'pltx');
        t.append(h('b', '', x.e.title), h('small', '', `${x.e.level || ''} · ${TYPE_NAME[x.e.type] || x.e.type} · ${x.e.pack || ''}`));
        const pv = h('button', 'pltry plpv ic ic-eye', 'Preview'); pv.type = 'button'; pv.onclick = () => preview(x.id);
        const try_ = h('a', 'pltry', 'Try ↗'); try_.href = 'e/' + encodeURIComponent(x.id) + '.html'; try_.target = '_blank'; try_.rel = 'noopener';
        lab.append(cb, t); li.append(lab, pv, try_); ol.append(li);
      });
      res.append(ol);
      const mk = h('button', 'btn go ic ic-link', 'Make the link');
      mk.onclick = () => {
        const ids = [...ol.querySelectorAll('input:checked')].map((c) => c.value);
        if (!ids.length) { mk.textContent = 'Tick at least one exercise'; setTimeout(() => (mk.textContent = 'Make the link'), 1600); return; }
        const url = base + '?p=' + ids.map(encodeURIComponent).join(',') + '&t=' + encodeURIComponent(v.slice(0, 80));
        const show = (u, note) => {
          out.hidden = false;
          $('#link').value = u;
          $('#open').href = u;
          $('#hwnote').innerHTML = note || '';
          out.scrollIntoView({ behavior: 'smooth', block: 'center' });
        };
        /* teacher accounts (assets/teacher.js): signed-in teachers get a ?h= link, so results come to their e-mail */
        const TCH = window.lfTeacher && window.lfTeacher.on ? window.lfTeacher : null;
        if (TCH && TCH.signedIn()) {
          mk.disabled = true; mk.textContent = 'Making the link…';
          TCH.createShare({ kind: 'playlist', title: 'Playlist: ' + v.slice(0, 80), url })
            .then((j) => show(url + '&h=' + j.share.code, 'Students\' results from this link come to your e-mail. <a href="' + TCH.pageUrl + '">Your homework links</a>'))
            .catch((e) => show(url, 'This link works, but results will not come to you: ' + e.message.replace(/[<>&]/g, '')))
            .then(() => { mk.disabled = false; mk.textContent = 'Make the link'; });
        } else show(url);
      };
      res.append(mk);
    };
    $('#go').onclick = run;
    goal.addEventListener('keydown', (ev) => { if (ev.key === 'Enter') { ev.preventDefault(); run(); } });
    lvl.onchange = () => { if (goal.value.trim()) run(); };
    document.querySelectorAll('[data-goal]').forEach((b) => (b.onclick = () => { goal.value = b.dataset.goal; run(); }));
    $('#copy').onclick = () => {
      const l = $('#link'); l.select();
      const ok = () => { $('#copy').textContent = '✓ Copied'; setTimeout(() => ($('#copy').textContent = 'Copy'), 1600); };
      if (navigator.clipboard) navigator.clipboard.writeText(l.value).then(ok, () => { document.execCommand('copy'); ok(); }); else { document.execCommand('copy'); ok(); }
    };
  }

  function student() {
    const ids = listParam.split(',').map(decodeURIComponent).filter((id) => EX[id]);
    $('#student').hidden = false;
    const t = params.get('t');
    $('#ptitle').textContent = t ? 'Your practice: ' + t : 'Your practice';
    const TCH = window.lfTeacher && window.lfTeacher.on ? window.lfTeacher : null;
    const hwc = TCH ? TCH.hwCode() : /^[a-z0-9]{8}$/.test(params.get('h') || '') ? params.get('h') : '';
    /* 27 Dec 2026: a homework list says whose homework it is; a link that lost its end says that instead */
    const broken = () => { const p = h('p', 'hwnote hwbad', 'This homework link is not complete, so your teacher will not get the result. Ask your teacher to send it again.'); $('#steps').before(p); };
    if (hwc && TCH) {
      $('#ptitle').textContent = 'Your homework';
      TCH.shareInfo(hwc).then((j) => { if (j.teacher) $('#ptitle').textContent = 'Homework from ' + j.teacher; }).catch((e) => { if (e.status === 404) broken(); });
    } else if (TCH && TCH.hwBroken && TCH.hwBroken()) broken();
    const key = 'lf-pl-' + ids.join(',') + (hwc ? '|' + hwc : ''); /* same key as plKey in app.js */
    let done = {};
    try { done = JSON.parse(localStorage.getItem(key) || '{}'); } catch (e) {}
    const ol = $('#steps');
    if (hwc) $('#pkind').textContent = 'Homework';
    const paint = () => {
      ol.innerHTML = '';
      ids.forEach((id, i) => {
        const e = EX[id];
        const li = h('li', 'plstep' + (done[id] ? ' done' : ''));
        const a = h('a');
        /* the exercise's own page is much lighter than play.html (27 Dec 2026); only ids that exist go into the list it gets */
        const keep = new URLSearchParams(location.search); keep.set('p', ids.join(','));
        a.href = (/^ai-/.test(id) ? 'play.html?e=' + encodeURIComponent(id) + '&pl=' : 'e/' + encodeURIComponent(id) + '.html?pl=') + encodeURIComponent(keep.toString());
        a.append(h('span', 'plno', done[id] ? '✓' : String(i + 1)), h('b', '', e.title), h('small', '', `${TYPE_NAME[e.type] || e.type} · ${e.level || ''}`));
        li.append(a); ol.append(li);
      });
      const n = ids.filter((id) => done[id]).length, left = ids.findIndex((id) => !done[id]);
      $('#pcount').textContent = `${n} of ${ids.length} done`;
      let go = $('#plgo'); if (!go) { go = h('a', 'btn go'); go.id = 'plgo'; ol.after(go); }
      go.hidden = left < 0; if (left > -1) { go.textContent = n ? 'Continue →' : 'Start →'; go.href = ol.children[left].querySelector('a').href; }
    };
    paint();
    window.addEventListener('pageshow', () => { try { done = JSON.parse(localStorage.getItem(key) || '{}'); } catch (e) {} paint(); });
  }

  /* every exercise with all its data, in the order of the page's list */
  const loadAll = () => Promise.all([...$('#exdata').content.querySelectorAll('script')].map((t) => new Promise((ok, no) => {
    const s = h('script'); s.async = false; s.src = t.getAttribute('src'); s.onload = ok; s.onerror = no; document.body.append(s);
  }))).then(() => { EX = window.EXERCISES || {}; });
  /* a student's list needs only titles, kinds and levels: the small catalog.json has them (27 Dec 2026) */
  const loadTitles = () => fetch('catalog.json').then((r) => r.json()).then((list) => {
    list.forEach((x) => { EX[x.i] = { title: x.t, type: x.y, level: x.l }; });
    if (!listParam.split(',').every((id) => EX[decodeURIComponent(id)])) throw new Error('an exercise newer than the list');
  });
  const failed = () => { $('.wrap').append(h('p', 'sub', 'The exercises did not load. Check your internet and open the page again.')); };
  if (listParam) loadTitles().catch(loadAll).then(student).catch(failed);
  else { $('#teacher').hidden = false; const go = $('#go'); go.disabled = true; loadAll().then(() => { go.disabled = false; teacher(); }).catch(failed); }
})();
