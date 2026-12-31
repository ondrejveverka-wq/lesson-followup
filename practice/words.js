/* Tap a word to save it to My words (31 Dec 2026): listening transcripts, conversations and word lists.
   Meanings come from the site's own word lists (practice/dict.json, made by tools/seo/build.js), fetched on the first tap; nothing is sent anywhere.
   The sentence the word was tapped in is saved too, so "Review my words" (review.js) can ask for it in that sentence. */
(function () {
  var el = function (t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
  var lc = function (s) { return String(s || '').toLowerCase().replace(/’/g, "'").trim(); };
  var dictP = null;
  function dict() { if (!dictP) dictP = fetch('dict.json').then(function (r) { return r.ok ? r.json() : {}; }).catch(function () { dictP = null; return {}; }); return dictP; }
  /* simple endings, so "stopped", "tanks", "carried" find "stop", "tank", "carry" (as in story.js) */
  function stems(w) {
    var out = [w], add = function (x) { if (x && x.length > 1 && out.indexOf(x) < 0) out.push(x); };
    add(w.replace(/'s$/, ''));
    if (/ie[sd]$/.test(w)) add(w.slice(0, -3) + 'y');
    if (/es$/.test(w)) add(w.slice(0, -2));
    if (/s$/.test(w)) add(w.slice(0, -1));
    if (/ed$/.test(w)) { add(w.slice(0, -2)); add(w.slice(0, -1)); if (/(.)\1ed$/.test(w)) add(w.slice(0, -3)); }
    if (/ing$/.test(w)) { add(w.slice(0, -3)); add(w.slice(0, -3) + 'e'); if (/(.)\1ing$/.test(w)) add(w.slice(0, -4)); }
    if (/est$/.test(w)) { add(w.slice(0, -3)); add(w.slice(0, -2)); }
    if (/er$/.test(w)) { add(w.slice(0, -2)); add(w.slice(0, -1)); }
    return out;
  }
  /* the exercise's own words first ("put on", "land"), then the site's list */
  function find(word, after, ex, d) {
    var own = {}; (ex && ex.words || []).forEach(function (r) { own[lc(r[0])] = [r[1], r[3] || '', r[2] || '']; });
    Object.keys(ex && ex.gloss || {}).forEach(function (k) { var g = ex.gloss[k]; k.split('|').forEach(function (f) { if (!own[lc(f)]) own[lc(f)] = [g[0], g[2] || '', g[1] || '', k.split('|')[0]]; }); });
    var forms = stems(lc(word)), tries = [];
    if (after) forms.forEach(function (f) { tries.push(f + ' ' + after); });
    tries = tries.concat(forms);
    for (var j = 0; j < 2; j++) for (var i = 0; i < tries.length; i++) {
      var t = tries[i], e = (j ? d : own)[t];
      if (e) return { w: e[3] || t, d: e[0], cz: e[1], ex: e[2] };
    }
    return null;
  }

  var pop = null, on = null;
  function close() { if (pop) pop.remove(); pop = null; if (on) on.classList.remove('on'); on = null; }
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  document.addEventListener('click', function (e) { if (pop && !pop.contains(e.target) && !e.target.closest('.tapw')) close(); });
  function place(span) {
    if (window.innerWidth < 640) { pop.classList.add('sheet'); return; }
    var r = span.getBoundingClientRect(), w = pop.offsetWidth, h = pop.offsetHeight;
    var left = Math.max(10, Math.min(r.left + r.width / 2 - w / 2, document.documentElement.clientWidth - w - 10));
    var top = r.bottom + 8; if (r.bottom + h + 16 > window.innerHeight && r.top > h + 16) top = r.top - h - 8;
    pop.style.left = (left + window.scrollX) + 'px'; pop.style.top = (top + window.scrollY) + 'px';
  }
  function show(span, ex, sentence) {
    if (on === span) return close();
    close(); on = span; span.classList.add('on');
    var word = span.textContent, rest = '';
    for (var n = span.nextSibling; n && rest.length < 30; n = n.nextSibling) rest += n.textContent;
    var after = lc((rest.match(/^ +(\p{L}+)/u) || [])[1]); /* for two-word verbs: "putting on" */
    pop = el('div', 'lfw-pop'); pop.setAttribute('role', 'dialog'); pop.setAttribute('aria-label', word);
    pop.addEventListener('click', function (e) { e.stopPropagation(); });
    pop.append(el('p', 'lfw-d', 'Looking it up…')); document.body.append(pop); place(span);
    var mine = pop;
    dict().then(function (d) {
      if (pop !== mine) return;
      var f = find(word, after, ex, d), head = f ? f.w : lc(word);
      pop.textContent = '';
      var x = el('button', 'lfw-x', '×'); x.type = 'button'; x.setAttribute('aria-label', 'Close'); x.onclick = close;
      var hd = el('div', 'lfw-h'); hd.append(el('b', '', head));
      if (typeof SPEAK !== 'undefined' && SPEAK.can) { var say = el('button', 'lfw-btn', 'Listen'); say.type = 'button'; say.onclick = function () { SPEAK.say([head], 0.85); }; hd.append(say); }
      pop.append(x, hd);
      var own = null;
      if (f) {
        if (f.d) pop.append(el('p', 'lfw-d', f.d));
        if (f.cz && (!f.d || !/^C/.test(ex && ex.level || ''))) {
          var cb = el('button', 'lfw-btn', 'Show the Czech'); cb.type = 'button';
          cb.onclick = function () { var p = el('p', 'lfw-cz', f.cz); p.lang = 'cs'; cb.replaceWith(p); place(span); };
          pop.append(cb);
        }
      } else {
        own = el('input', 'lfw-in'); own.placeholder = 'What does it mean? (optional)'; own.setAttribute('aria-label', 'Meaning'); own.maxLength = 160;
        var a = el('a', 'lfw-a', 'Look it up in Czech ↗'); a.href = 'https://slovnik.seznam.cz/preklad/anglicky_cesky/' + encodeURIComponent(head); a.target = '_blank'; a.rel = 'noopener';
        pop.append(el('p', 'lfw-d', 'No meaning for this word here.'), a, own);
      }
      pop.append(saveBtn(head, f ? f.d : function () { return own.value.trim(); }, f ? f.cz : '', ex && ex.title, sentence, 'lfw-save'));
      place(span);
    });
  }

  /* "+ My words": saved <-> not saved. d may be a function (read when pressed) */
  function saveBtn(w, d, cz, from, sentence, cls) {
    var b = el('button', cls || 'lfw-add'); b.type = 'button';
    var paint = function () {
      var has = window.lfWords && window.lfWords.has(w);
      b.classList.toggle('saved', !!has); b.setAttribute('aria-pressed', !!has);
      if (cls) b.textContent = has ? '✓ Saved in My words' : '+ Save to My words';
      else { b.textContent = has ? '✓' : '+'; b.title = has ? 'Saved in My words' : 'Save to My words'; b.setAttribute('aria-label', (has ? 'Remove from My words: ' : 'Save to My words: ') + w); }
    };
    b.onclick = function (e) {
      e.stopPropagation(); if (!window.lfWords) return;
      if (window.lfWords.has(w)) window.lfWords.remove(w); else window.lfWords.add(w, typeof d === 'function' ? d() : d, cz, from, sentence);
      paint();
    };
    paint(); return b;
  }

  /* words so common that nobody saves them */
  var TINY = /^(a|an|the|i|you|he|she|it|we|they|me|him|her|us|them|my|your|his|its|our|their|and|or|but|so|if|to|of|in|on|at|is|am|are|was|be|do|no|not|yes|oh|hi)$/i;
  var RX = /\p{L}+(?:[’'\-]\p{L}+)*/gu;
  /* every word of the text nodes under `node` becomes tappable (inputs, Czech lines and names of speakers stay as they are) */
  function tap(node, ex) {
    var sentence = (function () { var c = node.cloneNode(true); c.querySelectorAll('.czline,.lfz,b,input').forEach(function (x) { if (x.tagName === 'INPUT') x.replaceWith('…'); else x.remove(); }); return c.textContent.replace(/\s+/g, ' ').trim(); })();
    Array.prototype.slice.call(node.childNodes).forEach(function (n) {
      if (n.nodeType !== 3) return;
      var t = n.textContent, last = 0, m, frag = document.createDocumentFragment();
      RX.lastIndex = 0;
      while ((m = RX.exec(t))) {
        if (TINY.test(m[0])) continue;
        if (m.index > last) frag.append(t.slice(last, m.index));
        var s = el('span', 'tapw', m[0]); s.tabIndex = 0; s.setAttribute('role', 'button'); frag.append(s);
        last = m.index + m[0].length;
      }
      if (last < t.length) frag.append(t.slice(last));
      n.replaceWith(frag);
    });
    var open = function (e) { var s = e.target.closest('.tapw'); if (!s) return; e.preventDefault(); e.stopPropagation(); var one = sentence.split(/(?<=[.!?])\s+/).filter(function (p) { return p.indexOf(s.textContent) > -1; })[0] || sentence; show(s, ex, one.slice(0, 200)); };
    node.addEventListener('click', open);
    node.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') open(e); });
  }
  function hint() {
    var p = el('p', 'lfw-hint', 'Tap a word to save it to My words.'), c = el('span', 'czline', 'Klepni na slovo a ulož si ho.');
    c.lang = 'cs'; p.append(c); return p;
  }
  window.lfTap = { words: tap, button: saveBtn, hint: hint };
})();
