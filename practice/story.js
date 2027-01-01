/* ---------- SHORT STORY (type 'story', 10 Dec 2026) ----------
   Read 1 to 5 pages. Tap any word you don't know: an English meaning and an example first,
   the Czech only after "I give up". Tapped words collect in "Words you didn't know".
   After the last page: questions about the story, a grammar check, and "What do you think?"
   (free text for the teacher). The result card sends all of it, offers a matching game with
   the student's own words, and exercises on the site that use the same words.
   Loaded after app.js (uses el, shuffle, SPEAK, RUNNERS). Stories: exercises-stories.js. */
(function () {
  const lc = (s) => String(s).toLowerCase().replace(/’/g, "'").trim();
  /* gloss keys can hold several forms: 'carried|carry' */
  function indexGloss(g) {
    const m = new Map();
    Object.keys(g || {}).forEach((k) => {
      const forms = k.split('|').map(lc);
      const e = { head: k.split('|')[0], def: g[k][0], ex: g[k][1], cz: g[k][2] };
      forms.forEach((f) => { if (!m.has(f)) m.set(f, e); });
    });
    return m;
  }
  /* simple endings, so "stopped", "tanks", "carried" find "stop", "tank", "carry" */
  function stems(w) {
    const out = [w], add = (x) => { if (x && x.length > 1 && !out.includes(x)) out.push(x); };
    add(w.replace(/'s$/, ''));
    if (/ies$/.test(w)) add(w.slice(0, -3) + 'y');
    if (/ied$/.test(w)) add(w.slice(0, -3) + 'y');
    if (/es$/.test(w)) add(w.slice(0, -2));
    if (/s$/.test(w)) add(w.slice(0, -1));
    if (/ed$/.test(w)) { add(w.slice(0, -2)); add(w.slice(0, -1)); if (/(.)\1ed$/.test(w)) add(w.slice(0, -3)); }
    if (/ing$/.test(w)) { add(w.slice(0, -3)); add(w.slice(0, -3) + 'e'); if (/(.)\1ing$/.test(w)) add(w.slice(0, -4)); }
    if (/est$/.test(w)) { add(w.slice(0, -3)); add(w.slice(0, -2)); }
    if (/er$/.test(w)) { add(w.slice(0, -2)); add(w.slice(0, -1)); }
    if (/ly$/.test(w)) add(w.slice(0, -2));
    return out;
  }
  /* words the dictionary site does not need to explain (they are in every A1 book) */
  const TINY = new Set('a an the i you he she it we they me him her us them my your his its our their and or but so if to of in on at for with from by as is am are was were be been do does did have has had not no yes this that these those there here what who when where why how'.split(' '));
  const seznam = (w) => 'https://slovnik.seznam.cz/preklad/anglicky_cesky/' + encodeURIComponent(w);
  /* a word the story has no note for: look in the site's own word lists (practice/dict.json, made by tools/seo/build.js).
     The outside dictionary used before was blocked by the pages' security rules, so it never answered (31 Dec 2026). */
  let dictP = null;
  function lookup(cands, czOK) {
    if (!dictP) dictP = fetch('dict.json').then((r) => (r.ok ? r.json() : {})).catch(() => { dictP = null; return {}; });
    return dictP.then((d) => {
      const w = cands.find((c) => Object.prototype.hasOwnProperty.call(d, c) && (d[c][0] || czOK));
      return w ? { head: d[w][3] || w, def: d[w][0], cz: d[w][1], ex: d[w][2] } : null;
    });
  }

  function runStory(ex, stage, h) {
    const G = indexGloss(ex.gloss);
    const pages = ex.pages || [];
    const NAMES = new Set((ex.names || []).map(lc));
    const X = !!ex.exam; /* exam reading task: whole text on one page, questions under it, fixed option order, no opinion */
    const czOK = !/^(C1|C2)/.test(ex.level || '');
    const unknown = new Map(); /* headword -> { head, def, ex, cz, gaveUp, ks: Set of tapped forms } */
    const markAll = () => { const on = new Set(); unknown.forEach((u) => u.ks.forEach((k) => on.add(k))); card.querySelectorAll('.sw').forEach((s) => s.classList.toggle('unk', on.has(s.dataset.k))); };
    let page = 0, phase = 'read';
    const card = el('div', 'card story');
    stage.append(card);

    /* ----- the reading part ----- */
    const top = el('div', 'stop');
    const pno = el('span', 'spno', '');
    const tip = el('p', 'stip', X ? 'Tap a word you don’t know.' : 'Tap any word you don’t know.');
    top.append(pno, tip);
    const before = ex.before ? el('p', 'askq before', 'Before you read: ' + ex.before) : null;
    const text = el('article', 'stext');
    text.lang = 'en';
    const nav = el('div', 'snav');
    const prev = el('button', 'btn ghost', '← Page before'); prev.type = 'button';
    const next = el('button', 'btn go', 'Next page →'); next.type = 'button';
    nav.append(prev, el('span', 'stepsp'), next);
    const readWrap = el('div', 'sread');
    readWrap.append(top);
    if (before) readWrap.append(before);
    readWrap.append(text, nav);

    /* ----- words you didn't know ----- */
    const ubox = el('section', 'sunk');
    const uhd = el('p', 'rulehd', '');
    const ulist = el('ul', 'sulist');
    const uempty = el('p', 'meta', 'Tap a word in the story and it goes in this list, so you can learn it later.');
    ubox.append(uhd, uempty, ulist);
    const paintList = () => {
      uhd.textContent = 'Words you didn’t know' + (unknown.size ? ` (${unknown.size})` : '');
      uempty.hidden = unknown.size > 0;
      if (X) ubox.hidden = !unknown.size;
      ulist.innerHTML = '';
      unknown.forEach((u, k) => {
        const li = el('li', 'suw' + (u.gaveUp ? ' gave' : ''));
        const b = el('b', '', u.head);
        li.append(b);
        if (u.def) li.append(el('span', 'sudef', ' ' + u.def));
        if (u.gaveUp && u.cz) li.append(el('span', 'sucz', ' · ' + u.cz));
        const x = el('button', 'sux', '×'); x.type = 'button';
        x.title = 'I know this word. Take it off the list.';
        x.setAttribute('aria-label', 'Remove ' + u.head);
        x.onclick = () => { unknown.delete(k); markAll(); paintList(); };
        li.append(x);
        ulist.append(li);
      });
    };

    /* ----- the word card (pop-up) ----- */
    const pop = el('div', 'wpop');
    pop.hidden = true;
    pop.setAttribute('role', 'dialog');
    document.body.append(pop);
    pop.addEventListener('click', (e) => e.stopPropagation()); /* a button inside that replaces itself must not close the card */
    let popFor = null;
    const closePop = () => { pop.hidden = true; if (popFor) popFor.classList.remove('on'); popFor = null; };
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closePop(); });
    document.addEventListener('click', (e) => { if (!pop.hidden && !pop.contains(e.target) && !e.target.closest('.sw')) closePop(); });
    window.addEventListener('resize', closePop);
    const place = (span) => {
      if (window.innerWidth < 640) { pop.style.left = pop.style.top = ''; pop.classList.add('sheet'); return; }
      pop.classList.remove('sheet');
      const r = span.getBoundingClientRect();
      const w = pop.offsetWidth, hh = pop.offsetHeight;
      let left = r.left + window.scrollX + r.width / 2 - w / 2;
      left = Math.max(window.scrollX + 10, Math.min(left, window.scrollX + document.documentElement.clientWidth - w - 10));
      let topY = r.bottom + window.scrollY + 8;
      if (r.bottom + hh + 16 > window.innerHeight && r.top > hh + 16) topY = r.top + window.scrollY - hh - 8;
      pop.style.left = left + 'px'; pop.style.top = topY + 'px';
    };
    const keyOf = (span) => span.dataset.k;
    const saveBtn = (u) => { /* "+ Save to My words": the review page shows it again after 1, 3, 7, 21, 45 days */
      const b = el('button', 'btn ghost wpsave', ''); b.type = 'button';
      const paint = () => { const on = window.lfWords && window.lfWords.has(u.head); b.textContent = on ? '✓ Saved in My words' : '+ Save to My words'; b.classList.toggle('saved', !!on); };
      b.onclick = () => { if (!window.lfWords) return; if (window.lfWords.has(u.head)) window.lfWords.remove(u.head); else window.lfWords.add(u.head, u.def, u.cz, ex.title); paint(); paintList(); };
      paint(); return b;
    };
    const remember = (span, e) => {
      const k = lc(e.head);
      let u = unknown.get(k);
      if (!u) { u = Object.assign({ gaveUp: false, ks: new Set() }, e); unknown.set(k, u); }
      u.ks.add(span.dataset.k);
      markAll(); paintList();
      return u;
    };
    const fill = (span, e, isName) => {
      pop.innerHTML = '';
      const x = el('button', 'wpx', '×'); x.type = 'button'; x.setAttribute('aria-label', 'Close'); x.onclick = closePop;
      const hd = el('div', 'wph');
      hd.append(el('b', 'wpw', e ? e.head : span.textContent));
      if (SPEAK.can) {
        const say = el('button', 'btn ghost wpsay ic ic-listen', 'Listen'); say.type = 'button';
        say.onclick = () => SPEAK.say([e ? e.head : span.textContent], 0.85);
        hd.append(say);
      }
      pop.append(x, hd);
      if (isName) { pop.append(el('p', 'wpd', 'This is a name (of a person or a place).')); return; }
      if (!e) {
        pop.append(el('p', 'wpd', 'No notes for this word. Try to guess it from the sentence.'));
        const u0 = remember(span, { head: span.textContent.toLowerCase(), def: '' });
        
        const a = el('a', 'wpgive', 'I give up. Look it up in Czech ↗'); a.href = seznam(span.textContent); a.target = '_blank'; a.rel = 'noopener';
        a.onclick = () => { u0.gaveUp = true; paintList(); };
        pop.append(a, saveBtn(u0));
        return;
      }
      if (e.def) pop.append(el('p', 'wpd', e.def));
      if (e.ex) { const p = el('p', 'wpx-ex'); p.append(el('span', 'wpl', 'Example: '), e.ex); pop.append(p); }
      const u = remember(span, e);
      pop.append(saveBtn(u));
      if (!czOK) return;
      const czp = el('p', 'wpcz');
      czp.lang = 'cs';
      if (u.gaveUp && e.cz) { czp.textContent = e.cz; pop.append(czp); return; }
      const nudge = el('p', 'wpn', 'Read the sentence again. Can you guess it now?');
      if (e.cz) {
        const give = el('button', 'wpgive', 'I give up. Show me the Czech'); give.type = 'button';
        give.onclick = () => { u.gaveUp = true; czp.textContent = e.cz; give.replaceWith(czp); nudge.remove(); paintList(); place(span); };
        pop.append(nudge, give);
      } else {
        const a = el('a', 'wpgive', 'I give up. Look it up in Czech ↗'); a.href = seznam(e.head); a.target = '_blank'; a.rel = 'noopener';
        a.onclick = () => { u.gaveUp = true; paintList(); };
        pop.append(nudge, a);
      }
    };
    const open = (span) => {
      if (popFor === span) { closePop(); return; }
      if (popFor) popFor.classList.remove('on');
      popFor = span; span.classList.add('on');
      const k = keyOf(span);
      const isName = span.dataset.name === '1';
      let e = null;
      for (const c of stems(k)) { if (G.has(c)) { e = G.get(c); break; } }
      pop.hidden = false;
      if (e || isName) { fill(span, e, isName && !e); place(span); return; }
      if (TINY.has(k)) { fill(span, { head: span.textContent.toLowerCase(), def: 'A very common little word. Read the whole sentence: what does it mean here?' }, false); place(span); return; }
      pop.innerHTML = ''; pop.append(el('p', 'wpd', 'Looking it up…')); place(span);
      lookup(stems(k), czOK).then((d) => {
        if (popFor !== span) return;
        fill(span, d, false); place(span);
      });
    };
    const tapOn = (box) => { box.addEventListener('click', (e) => { const s = e.target.closest('.sw'); if (s) { e.stopPropagation(); open(s); } });
    box.addEventListener('keydown', (e) => { if ((e.key === 'Enter' || e.key === ' ') && e.target.classList.contains('sw')) { e.preventDefault(); open(e.target); } }); };
    tapOn(text);

    /* paragraph -> clickable words. [two words] = one phrase. */
    const RX = /\[([^\]]+)\]|(\p{L}+(?:[’'\-]\p{L}+)*)/gu;
    const renderPage = () => {
      text.innerHTML = '';
      (pages[page] || []).forEach((para0) => {
        /* 1 Jan 2027: "title || text" = a small heading over the paragraph (notices, offers, short texts of an exam) */
        const cutAt = para0.indexOf(' || '), para = cutAt < 0 ? para0 : para0.slice(cutAt + 4);
        const p = el('p', ''); if (cutAt > 0) p.append(el('b', 'sphead', para0.slice(0, cutAt)));
        let last = 0, m;
        RX.lastIndex = 0;
        while ((m = RX.exec(para))) {
          if (m.index > last) p.append(para.slice(last, m.index));
          const word = m[1] || m[2];
          const s = el('span', 'sw' + (m[1] ? ' ph' : ''), word);
          s.tabIndex = 0;
          s.dataset.k = lc(word);
          const pre = para.slice(0, m.index).replace(/\s+$/, '');
          const startOfSentence = !pre || /[.!?…“"]$/.test(pre) || /: ?$/.test(pre);
          if (!m[1] && ((/^\p{Lu}/u.test(word) && word !== 'I' && !startOfSentence) || NAMES.has(lc(word).replace(/'s$/, '')))) s.dataset.name = '1';
          p.append(s);
          last = m.index + m[0].length;
        }
        if (last < para.length) p.append(para.slice(last));
        text.append(p);
      });
      markAll();
      pno.textContent = `Page ${page + 1} of ${pages.length}` + (ex.minutes && page === 0 ? ` · about ${ex.minutes} minutes` : '');
      if (before) before.hidden = page !== 0;
      prev.style.visibility = page === 0 ? 'hidden' : '';
      if (X) { pno.style.display = nav.style.display = 'none'; return; }
      next.textContent = page < pages.length - 1 ? 'Next page →' : phase === 'read' ? 'I finished reading →' : 'Back to the questions →';
      if (phase === 'read') h.progress(page, pages.length + 1);
    };
    prev.onclick = () => { closePop(); page = Math.max(0, page - 1); renderPage(); card.scrollIntoView({ behavior: 'smooth', block: 'start' }); };
    next.onclick = () => {
      closePop();
      if (page < pages.length - 1) { page++; renderPage(); card.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
      showQuestions();
    };

    /* ----- after reading: questions, grammar, opinion ----- */
    const qWrap = el('div', 'sq');
    qWrap.hidden = true;
    const again = el('button', 'btn ghost', '← Read the story again'); again.type = 'button';
    again.onclick = () => { phase = 'again'; qWrap.hidden = true; readWrap.hidden = false; readWrap.after(ubox); page = 0; renderPage(); card.scrollIntoView({ behavior: 'smooth', block: 'start' }); };
    const blocks = [];
    const mkBlock = (title, intro, items, kind) => {
      const sec = el('section', 'sqb');
      sec.append(el('h3', 'sqh', title));
      if (intro) sec.append(el('p', 'meta', intro));
      const ol = el('ol', items.every((it) => /^\d+[.)]\s/.test(it.q)) ? 'lqs nonum' : 'lqs');
      const picks = [];
      items.forEach((it, n) => {
        const li = el('li', 'lq');
        li.append(el('p', 'lqq', it.q));
        if (it.cz && czOK) li.append(el('p', 'czline', it.cz));
        const opts = el('div', 'lopts' + (it.options.every((o) => o.length <= 5) ? ' short' : '') + (it.options.every((o) => o.length === 1) ? ' letters' : ''));
        const list = it.options.map((o, i) => ({ o, i }));
        (X ? list : shuffle(list)).forEach(({ o, i }) => {
          const b = el('button', 'lopt', o); b.type = 'button'; b.dataset.i = i;
          b.onclick = () => { if (li.classList.contains('done')) return; opts.querySelectorAll('.lopt').forEach((x) => x.classList.remove('sel', 'bad')); b.classList.add('sel'); picks[n] = { i, o }; };
          opts.append(b);
        });
        li.append(opts); ol.append(li);
      });
      sec.append(ol);
      blocks.push({ items, ol, picks, kind, firstWrong: new Set() });
      return sec;
    };
    qWrap.append(el('div', 'row sqtop'));
    if (!X) qWrap.firstChild.append(again);
    if ((ex.items || []).length) qWrap.append(mkBlock(X ? 'Questions' : 'Did you understand the story?', X ? '' : 'Choose the right answer. You can go back and read the story again.', ex.items, 'story'));
    if (ex.grammar && (ex.grammar.items || []).length) qWrap.append(mkBlock(ex.grammar.title || 'Grammar check', ex.grammar.intro, ex.grammar.items, 'grammar'));
    const total = blocks.reduce((n, b) => n + b.items.length, 0);
    const out = el('p', 'hint', '');
    const crow = el('div', 'row');
    const check = el('button', 'btn', 'Check my answers'); check.type = 'button';
    crow.append(check);
    qWrap.append(out, crow);

    const op = el('section', 'sqb sop');
    op.append(el('h3', 'sqh', 'What do you think?'));
    op.append(el('p', 'meta', 'Your teacher will read this. Write in English, as much as you like. Mistakes are OK. Leave out the ones you don’t want to answer.'));
    const answers = (ex.opinion || []).map((q) => {
      const lab = el('label', 'sopq');
      lab.append(el('span', '', q));
      const ta = el('textarea', 'sota'); ta.rows = 3; ta.spellcheck = false; ta.setAttribute('autocapitalize', 'sentences');
      lab.append(ta); op.append(lab);
      return [q, ta];
    });
    const fin = el('div', 'row');
    const finB = el('button', 'btn go', 'Finish'); finB.type = 'button';
    finB.disabled = true; finB.title = 'Check your answers first';
    fin.append(finB);
    op.append(fin);
    if (X) { op.innerHTML = ''; op.append(fin); }
    qWrap.append(op);
    card.append(readWrap, ubox, qWrap);

    let checks = 0, finished = false;
    const right = () => blocks.reduce((n, b) => n + b.items.length - b.firstWrong.size, 0);
    const doneAll = () => blocks.every((b) => [...b.ol.children].every((li) => li.classList.contains('done')));
    const ready = () => { finB.disabled = false; finB.title = ''; crow.innerHTML = ''; out.textContent = (out.textContent ? out.textContent + ' ' : '') + (X ? 'Now press Finish.' : 'Now tell your teacher what you think, then press Finish.'); };
    check.onclick = () => {
      let any = false;
      blocks.forEach((b) => b.items.forEach((_, n) => { if (b.picks[n] && !b.ol.children[n].classList.contains('done')) any = true; }));
      if (!any) { out.textContent = 'Choose your answers first.'; return; }
      checks++;
      let ok = 0;
      blocks.forEach((b) => b.items.forEach((it, n) => {
        const li = b.ol.children[n], p = b.picks[n];
        if (li.classList.contains('done')) { ok++; return; }
        if (!p) return;
        const btn = li.querySelector('.lopt.sel');
        if (p.i === it.answer) { li.classList.add('done'); btn.classList.add('ok'); li.querySelectorAll('.lopt').forEach((x) => (x.disabled = true)); ok++; }
        else { btn.classList.remove('sel'); btn.classList.add('bad'); liWhy(li, it); if (!b.firstWrong.has(n)) { b.firstWrong.add(n); h.miss(`${b.kind === 'grammar' ? 'Grammar: ' : ''}${it.q} · You: ${p.o} · Right: ${it.options[it.answer]}`); } b.picks[n] = null; }
      }));
      h.progress(pages.length + ok / total, pages.length + 1);
      if (doneAll()) { out.textContent = '✓ All right!'; ready(); return; }
      out.textContent = `${ok} of ${total} right. Fix the red ones. ${X ? 'Look at the text again.' : 'You can read the story again.'}`;
      if (checks >= 2 && !crow.querySelector('.reveal')) {
        const rv = el('button', 'btn ghost reveal', 'Show answers'); rv.type = 'button';
        rv.onclick = () => {
          blocks.forEach((b) => b.items.forEach((it, n) => {
            const li = b.ol.children[n];
            if (li.classList.contains('done')) return;
            if (!b.firstWrong.has(n)) { b.firstWrong.add(n); h.miss(`${b.kind === 'grammar' ? 'Grammar: ' : ''}${it.q} · (no answer) · Right: ${it.options[it.answer]}`); }
            li.classList.add('done'); liWhy(li, it);
            li.querySelectorAll('.lopt').forEach((x) => { x.disabled = true; x.classList.remove('sel'); if (+x.dataset.i === it.answer) x.classList.add('ok'); });
          }));
          out.textContent = 'Here are the answers.';
          ready();
        };
        crow.append(rv);
      }
    };
    const showQuestions = () => {
      phase = 'q';
      readWrap.hidden = true; qWrap.hidden = false; op.before(ubox);
      h.progress(pages.length, pages.length + 1);
      card.scrollIntoView({ behavior: 'smooth', block: 'start' });
      if (!total) ready();
    };

    /* ----- what goes to the teacher, and the extra part of the result card ----- */
    const wordsText = () => [...unknown.values()].map((u) => u.head + (u.gaveUp ? ` (gave up${u.cz ? ': ' + u.cz : ''})` : '')).join(', ');
    const report = () => {
      const lines = [];
      lines.push(`Words I didn't know (${unknown.size}): ${unknown.size ? wordsText() : 'none'}`);
      if (X) return lines.join('\n');
      lines.push('', 'What I think:');
      if (!answers.some(([, ta]) => ta.value.trim())) lines.push('(nothing written)');
      answers.forEach(([q, ta], i) => { if (ta.value.trim()) lines.push(`${i + 1}. ${q}`, ta.value.trim(), ''); });
      return lines.join('\n').trim();
    };
    const extraBox = () => {
      const box = el('div', 'sfin');
      if (unknown.size) {
        box.append(el('p', 'rulehd', `Words you didn’t know (${unknown.size})`));
        const ul = el('ul', 'sulist');
        unknown.forEach((u) => { const li = el('li', 'suw'); li.append(el('b', '', u.head)); if (u.def) li.append(el('span', 'sudef', ' ' + u.def)); if (u.gaveUp && u.cz) li.append(el('span', 'sucz', ' · ' + u.cz)); ul.append(li); });
        box.append(ul);
        const row = el('div', 'row');
        const withDef = [...unknown.values()].filter((u) => u.def);
        if (withDef.length >= 3) {
          const g = el('button', 'btn go', 'Practise your words: matching game →'); g.type = 'button';
          g.onclick = () => {
            const slug = 'ai-w' + Date.now().toString(36);
            const short = (d) => (d.length > 70 ? d.slice(0, 68).replace(/\s+\S*$/, '') + '…' : d);
            const mine = { type: 'match', level: ex.level, mine: true, title: 'Your words from “' + ex.title + '”', description: 'The words you tapped in the story.', pairs: shuffle(withDef).slice(0, 10).map((u) => [u.head, short(u.def)]) };
            try { localStorage.setItem('lf-' + slug, JSON.stringify(mine)); } catch (e) {}
            location.href = 'play.html?e=' + slug;
          };
          row.append(g);
        }
        const mail = el('a', 'btn ghost ic ic-mail', 'E-mail the list to me');
        mail.href = 'mailto:?subject=' + encodeURIComponent('My new words: ' + ex.title) + '&body=' + encodeURIComponent([...unknown.values()].map((u) => `${u.head}: ${u.def || ''}${u.ex ? '\n   e.g. ' + u.ex : ''}${u.cz ? '\n   (' + u.cz + ')' : ''}`).join('\n\n') + '\n\n' + location.href.split('#')[0]);
        row.append(mail);
        box.append(row);
        /* exercises on the site that use the same words */
        const heads = [...unknown.values()].map((u) => lc(u.head)).filter((w) => w.length > 2);
        const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const rx = heads.map((w) => [w, new RegExp('(^|[^a-z])' + esc(w) + '($|[^a-z])')]);
        const hits = [];
        Object.keys(window.EXERCISES || {}).forEach((k) => {
          const x = window.EXERCISES[k];
          if (!x || x === ex || /^ai-/.test(k) || ['story', 'lesson', 'lessonex'].includes(x.type)) return;
          const hay = JSON.stringify([x.items, x.pairs, x.cards, x.categories, x.lines, x.prompts, x.words]).toLowerCase().replace(/’/g, "'");
          const found = rx.filter(([, r]) => r.test(hay)).map(([w]) => w);
          if (found.length) hits.push([k, x, found, x.level === ex.level ? 1 : 0]);
        });
        hits.sort((a, b) => b[2].length - a[2].length || b[3] - a[3]);
        if (hits.length) {
          box.append(el('p', 'rulehd', 'More practice with your words'));
          const ul2 = el('ul', 'smore');
          hits.slice(0, 3).forEach(([k, x, found]) => {
            const li = el('li', '');
            const a = el('a', '', x.title); a.href = 'e/' + encodeURIComponent(k) + '.html';
            li.append(a, el('span', 'meta', ` · ${x.level || ''} · has: ${found.slice(0, 4).join(', ')}`));
            ul2.append(li);
          });
          box.append(ul2);
        }
      } else if (!X) {
        box.append(el('p', 'meta', 'You didn’t tap any words. Great reading!'));
      }
      const others = Object.keys(window.EXERCISES || {}).filter((k) => window.EXERCISES[k].type === 'story' && !X && !window.EXERCISES[k].exam && window.EXERCISES[k] !== ex);
      if (others.length) {
        const k = others.find((o) => window.EXERCISES[o].level === ex.level) || others[0];
        const p = el('p', 'snext');
        const a = el('a', '', 'Read another story: ' + window.EXERCISES[k].title + ' (' + window.EXERCISES[k].level + ') →'); a.href = 'e/' + encodeURIComponent(k) + '.html';
        p.append(a); box.append(p);
      }
      return box;
    };
    finB.onclick = () => {
      if (finished) { const r = document.querySelector('.reopen'); if (r) r.click(); return; }
      finished = true;
      closePop();
      h.progress(1, 1);
      const sc = right();
      h.finish(`${sc} / ${total} right first time.`, sc >= total * 0.7, { right: sc, total, wrong: total - sc, report, box: extraBox() });
      finB.textContent = 'Show my result';
    };

    renderPage();
    paintList();
    if (X) { qWrap.hidden = false; op.before(ubox); }
    if (X && ex.split) { /* several short texts: every question right under its own text, so nobody scrolls up and down */
      const ol = blocks[0].ol; [...text.children].forEach((p, i) => { const li = ol.children[i]; if (li) { const d = el('div', 'stext szone'); d.append(p); li.prepend(d); } }); tapOn(ol); text.remove();
    }
  }
  RUNNERS.story = runStory;
})();
