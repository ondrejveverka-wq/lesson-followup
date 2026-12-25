/* Card pictures (25 Dec 2026): one small flat drawing per exercise type that shows what you DO in it.
   window.lfArt(type, kind) returns an SVG string. Classes: p = paper, i = ink, y = yellow, g = grey. Colours live in assets/plain.css (day and night). No text in the pictures. */
(function () {
  var R = function (x, y, w, h, c, rx) { return '<rect class="' + c + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx == null ? 4 : rx) + '"/>'; };
  var L = function (x, y, w, c) { return R(x, y, w, 5, c || 'g', 2.5); };
  var C = function (x, y, r, c) { return '<circle class="' + c + '" cx="' + x + '" cy="' + y + '" r="' + r + '"/>'; };
  var S = function (d, c, w) { return '<path class="s ' + c + '" d="' + d + '" stroke-width="' + (w || 3) + '"/>'; };
  var wave = function (x, y, n, hs) { var o = ''; for (var k = 0; k < n; k++) o += R(x + k * 7, y - hs[k % hs.length] / 2, 4, hs[k % hs.length], 'i', 2); return o; };
  var ART = {
    quiz: L(18, 12, 70, 'i') + L(18, 22, 40, 'g') + R(18, 34, 58, 12, 'p') + R(84, 34, 58, 12, 'y') + R(18, 52, 58, 12, 'p') + R(84, 52, 58, 12, 'p'),
    gap: L(14, 14, 132, 'g') + L(14, 28, 38, 'i') + R(56, 25, 40, 12, 'y') + L(100, 28, 46, 'i') + L(14, 46, 90, 'g') + L(14, 58, 60, 'g'),
    match: R(14, 10, 44, 14, 'p') + R(14, 29, 44, 14, 'p') + R(14, 48, 44, 14, 'p') + R(102, 10, 44, 14, 'y') + R(102, 29, 44, 14, 'p') + R(102, 48, 44, 14, 'p') + S('M58 17 C80 17 80 55 102 55', 'i') + S('M58 36 L102 36', 'i') + S('M58 55 C80 55 80 17 102 17', 'g', 2),
    flip: R(34, 18, 82, 44, 'g', 8) + R(44, 10, 82, 44, 'p', 8) + L(58, 26, 50, 'i') + L(58, 38, 30, 'g') + S('M126 60 q14 -6 8 -22 m0 0 l-6 6 m6 -6 l6 6', 'y', 3.5),
    wheel: C(80, 36, 28, 'p') + '<path class="y" d="M80 36 L80 8 A28 28 0 0 1 104 22 Z"/><path class="i" d="M80 36 L104 50 A28 28 0 0 1 80 64 Z"/><path class="y" d="M80 36 L56 50 A28 28 0 0 1 56 22 Z"/>' + C(80, 36, 5, 'p') + '<path class="i" d="M80 2 l-5 8 h10 z"/>',
    sort: R(14, 8, 34, 12, 'y') + R(56, 8, 34, 12, 'p') + R(98, 8, 34, 12, 'y') + S('M31 24 V40 M73 24 V44 M115 24 V40', 'g', 2) + R(14, 46, 56, 18, 'p', 6) + R(90, 46, 56, 18, 'y', 6) + S('M20 46 v-6 h44 v6', 'i', 2.5) + S('M96 46 v-6 h44 v6', 'i', 2.5),
    order: R(12, 12, 32, 16, 'i') + R(50, 12, 24, 16, 'p') + R(80, 12, 38, 16, 'y') + R(124, 12, 24, 16, 'p') + S('M30 36 q50 16 100 0 m0 0 l-7 -2 m7 2 l-3 7', 'g', 2.5) + R(12, 46, 38, 16, 'y') + R(56, 46, 28, 16, 'i') + R(90, 46, 32, 16, 'p') + R(128, 46, 20, 16, 'p'),
    memory: [0, 1, 2, 3].map(function (a) { return [0, 1].map(function (b) { var f = (a === 1 && b === 0) || (a === 3 && b === 1); return R(18 + a * 34, 8 + b * 30, 28, 26, f ? 'y' : 'i', 6) + (f ? C(32 + a * 34, 21 + b * 30, 5, 'i') : ''); }).join(''); }).join(''),
    speak: R(14, 10, 64, 26, 'p', 10) + L(24, 20, 40, 'g') + R(82, 36, 64, 26, 'y', 10) + L(92, 46, 40, 'i') + C(22, 54, 8, 'i') + R(19, 49, 6, 10, 'y', 3),
    circle: L(14, 16, 132, 'g') + L(14, 30, 34, 'i') + L(78, 30, 56, 'i') + '<ellipse class="s y" cx="62" cy="33" rx="22" ry="11" stroke-width="3.5" transform="rotate(-4 62 33)"/>' + L(14, 46, 100, 'g') + L(14, 58, 60, 'g'),
    write: R(30, 6, 100, 60, 'p', 6) + L(42, 20, 70, 'g') + L(42, 32, 54, 'g') + S('M42 48 q8 -8 16 0 t16 0 t16 0', 'i', 2.5) + '<path class="y" d="M110 64 l22 -30 l8 6 l-22 30 z"/><path class="i" d="M110 64 l-2 8 l8 -3 z"/>',
    dialogue: R(14, 8, 76, 24, 'p', 10) + L(24, 17, 50, 'g') + R(70, 38, 76, 24, 'y', 10) + L(80, 47, 50, 'i'),
    listen: S('M44 46 v-8 a36 36 0 0 1 72 0 v8', 'i', 5) + R(36, 44, 14, 20, 'y', 5) + R(110, 44, 14, 20, 'y', 5) + wave(62, 40, 5, [8, 18, 28, 18, 8]),
    spell: wave(14, 24, 6, [8, 18, 28, 18, 10, 22]) + S('M96 24 h10 m0 0 l-4 -4 m4 4 l-4 4', 'g', 2.5) + R(116, 12, 12, 16, 'p', 3) + R(131, 12, 12, 16, 'y', 3) + R(14, 46, 12, 16, 'p', 3) + R(29, 46, 12, 16, 'p', 3) + R(44, 46, 12, 16, 'y', 3) + R(59, 46, 12, 16, 'p', 3),
    drill: R(12, 10, 24, 28, 'i', 6) + R(40, 10, 24, 28, 'bl', 6) + R(68, 10, 24, 28, 'i', 6) + R(96, 10, 24, 28, 'bl', 6) + R(124, 10, 24, 28, 'i', 6) + L(12, 48, 80, 'g') + L(12, 58, 50, 'g') + C(130, 56, 8, 'y'),
    story: R(14, 8, 64, 54, 'p', 6) + R(82, 8, 64, 54, 'p', 6) + L(22, 18, 46, 'g') + L(22, 30, 38, 'g') + L(22, 42, 44, 'g') + L(90, 18, 46, 'g') + R(90, 28, 24, 8, 'y', 3) + L(90, 42, 40, 'g'),
    lessonex: R(36, 6, 88, 60, 'p', 6) + L(46, 18, 50, 'i') + L(46, 30, 66, 'g') + L(46, 42, 40, 'g') + R(96, 48, 20, 12, 'y', 4),
    lesson: R(24, 8, 112, 54, 'p', 8) + R(24, 8, 112, 14, 'y', 8) + L(34, 32, 60, 'i') + L(34, 44, 90, 'g') + L(34, 54, 50, 'g'),
  };
  window.lfArt = function (type, kind) {
    var k = type === 'lessonex' && /listen/i.test(kind || '') ? 'listen' : type === 'lessonex' && /match/i.test(kind || '') ? 'match' : type === 'lessonex' && /choose|true/i.test(kind || '') ? 'quiz' : type === 'lessonex' && /gap|write|story/i.test(kind || '') ? 'gap' : type === 'lessonex' && /sort/i.test(kind || '') ? 'sort' : type;
    var a = ART[k] || ART.lessonex;
    return '<svg class="cart" viewBox="0 0 160 96" aria-hidden="true" focusable="false"><g transform="translate(-12 6.5) scale(1.15)">' + a + '</g></svg>';
  };
})();
