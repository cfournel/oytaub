/* Tous les dessins, en SVG. Repère d'un personnage : (0,0) = centre de la tête. */
(function () {
  'use strict';
  var SKIN = [['#f6cfb4', '#e2a98c'], ['#efbd98', '#d5966f'], ['#d9a173', '#b97e52'], ['#b97c50', '#97603a'], ['#7f4f35', '#633a26']];
  var COAT = { rouge: ['#d8402f', '#ae2c22'], bleu: ['#2f74c0', '#205592'], vert: ['#36915a', '#256d41'], jaune: ['#f2b82e', '#cf9213'] };
  var LINE = '#2b2230';

  function el(t, a) { var s = '<' + t; for (var k in a) s += ' ' + k + '="' + a[k] + '"'; return s + '/>'; }
  function P(d, fill, x) { return el('path', Object.assign({ d: d, fill: fill }, x || {})); }
  function S(d, stroke, w, x) { return el('path', Object.assign({ d: d, fill: 'none', stroke: stroke, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, x || {})); }
  function C(x, y, r, fill) { return el('circle', { cx: x, cy: y, r: r, fill: fill }); }
  function E(x, y, rx, ry, fill, o) { return el('ellipse', Object.assign({ cx: x, cy: y, rx: rx, ry: ry, fill: fill }, o || {})); }

  function hairBack(p) {
    var h = p.hc, hat = p.hat;
    switch (p.hair) {
      case 'long': return P('M-25 -4 C-28 -34 28 -34 25 -4 C28 16 32 34 28 46 C10 54 -10 54 -28 46 C-32 34 -28 16 -25 -4Z', h);
      case 'bob': return P('M-26 -4 C-30 -35 30 -35 26 -4 C29 8 30 18 25 24 C10 28 -10 28 -25 24 C-30 18 -29 8 -26 -4Z', h);
      case 'bun': return hat ? E(0, 20, 17, 9, h) : C(0, -31, 11, h) + P('M-24 0 C-27 -33 27 -33 24 0Z', h);
      case 'curly': return [[-24, -8], [-27, 5], [-23, 17], [24, -8], [27, 5], [23, 17], [-14, -21], [14, -21], [0, -26]].map(function (c) { return C(c[0], c[1], 11, h); }).join('');
      case 'afro': return E(0, -6, 35, 32, h);
      case 'pony': return P('M16 -14 C40 -18 42 14 33 36 C28 30 26 20 24 8Z', h) + P('M-24 0 C-27 -33 27 -33 24 0Z', h);
      default: return '';
    }
  }
  function hairFront(p) {
    var h = p.hc;
    switch (p.hair) {
      case 'short': return P('M-23.5 2 C-27 -32 27 -32 23.5 2 L20 -8 C12 -14 -10 -16 -20 -8Z', h);
      case 'messy': return P('M-24 2 C-28 -14 -26 -26 -16 -28 L-13 -33 L-6 -29 L1 -35 L6 -29 L15 -32 L17 -25 C26 -20 27 -10 24 2 L20 -7 L12 -13 L7 -8 L-1 -14 L-8 -8 L-14 -13 L-20 -7Z', h);
      case 'sides': return P('M-23 4 C-29 0 -28 -14 -21 -16 L-20 -3Z', h) + P('M23 4 C29 0 28 -14 21 -16 L20 -3Z', h);
      case 'long': return P('M-23 4 C-27 -32 27 -32 23 4 C20 -8 10 -16 2 -19 C-6 -14 -18 -8 -23 4Z', h);
      case 'bob': return P('M-24 4 C-28 -33 28 -33 24 4 L20 -7 C6 -9 -6 -12 -12 -18 C-15 -10 -20 -6 -24 4Z', h);
      case 'curly': return [[-17, -14], [-8, -20], [2, -21], [12, -18], [19, -11]].map(function (c) { return C(c[0], c[1], 8, h); }).join('');
      case 'afro': return P('M-23 0 C-27 -30 27 -30 23 0 C18 -12 8 -15 0 -15 C-8 -15 -18 -12 -23 0Z', h);
      default: return P('M-23 2 C-27 -32 27 -32 23 2 C18 -10 8 -17 0 -18 C-8 -17 -18 -10 -23 2Z', h);
    }
  }
  function hat(p) {
    switch (p.hat) {
      case 'beret': return S('M4 -35 L6 -41', '#1d2440', 3.5) + P('M-25 -13 C-40 -20 -30 -38 2 -37 C30 -37 39 -24 25 -13 C10 -18 -10 -18 -25 -13Z', '#2b3563') + P('M-25 -13 C-34 -17 -35 -23 -31 -27 C-22 -21 14 -20 33 -24 C34 -20 31 -16 25 -13 C10 -18 -10 -18 -25 -13Z', '#1d2547');
      case 'bonnet': return C(0, -43, 8, '#fff7ea') + P('M-25 -12 C-26 -46 26 -46 25 -12Z', '#ef7f45') + [-13, 0, 13].map(function (x) { return S('M' + x + ' -20 C' + x + ' -28 ' + x * .6 + ' -34 ' + x * .4 + ' -36', '#d3652e', 2.5); }).join('') + el('rect', { x: -28, y: -19, width: 56, height: 11, rx: 5.5, fill: '#fff7ea' }) + S('M-19 -16V-11M-10 -16V-11M0 -16V-11M10 -16V-11M19 -16V-11', '#e3cfae', 2);
      case 'paille': return E(0, -15, 40, 8, '#e3b65a') + P('M-22 -16 C-22 -44 22 -44 22 -16 C10 -12 -10 -12 -22 -16Z', '#f3cf7c') + P('M-22 -16 C-22 -20 -22 -23 -21 -26 C-8 -22 8 -22 21 -26 C22 -23 22 -20 22 -16 C10 -12 -10 -12 -22 -16Z', '#c9382b') + S('M-12 -30 C-4 -28 4 -28 12 -30M-7 -35 C-2 -34 3 -34 8 -35', '#dcae52', 1.8) + S('M-38 -14 C-20 -7 20 -7 38 -14', '#c4933a', 1.8);
      case 'casquette': return P('M-25 -11 C-28 -36 -8 -40 6 -37 C22 -35 27 -24 25 -11Z', '#7c8791') + P('M-26 -11 C-10 -17 12 -17 26 -11 C40 -10 44 -5 41 -2 C30 -8 0 -10 -26 -8Z', '#56606b') + S('M2 -37 C-2 -30 -3 -22 -2 -16', '#66717b', 2) + C(3, -38, 2.6, '#56606b');
      default: return '';
    }
  }
  var MOUTH = ['M-7 13 C-3 17 3 17 7 13', 'M-6 14 C-2 15.5 3 15.5 7 12.5', 'M-5 14.5 L5 14.5', 'M-7 12.5 C-4 18 4 18 7 12.5'];

  function head(p, mood) {
    var sk = SKIN[p.skin], y = p.hat === '' && p.hair === 'sides';
    var s = C(-23, 1, 5, sk[1]) + C(23, 1, 5, sk[0]);
    s += P('M-22 -4 C-22 -30 22 -30 22 -4 C22 14 12 26 0 26 C-12 26 -22 14 -22 -4Z', sk[0]);
    s += P('M-22 -4 C-22 -14 -18 -20 -14 -22 C-18 -4 -14 14 2 26 C-12 26 -22 14 -22 -4Z', sk[1], { opacity: .55 });
    if (y) s += E(7, -15, 6, 3, '#fff', { opacity: .35 });
    s += hairFront(p);
    var br = p.skin === 4 || p.hair === 'afro' ? '#1c1210' : p.hc === '#dcdad6' || p.hc === '#e4e2de' ? '#aaa5a0' : p.hc;
    var up = mood === 1 ? -1.5 : 0;
    s += S('M-13 ' + (-7 + up) + ' C-11 -9.5 -7 -9.5 -5 ' + (-8 - up), br, 2.2) + S('M13 -7.5 C11 -9.5 7 -9.5 5 -8', br, 2.2);
    s += E(-8.5, -1, 2.3, 2.9, LINE) + E(8.5, -1, 2.3, 2.9, LINE) + C(-7.7, -2, .8, '#fff') + C(9.3, -2, .8, '#fff');
    if (p.f) s += S('M-11 -2.5 L-13.5 -4M11 -2.5 L13.5 -4', LINE, 1.5);
    s += S('M0 1 C3 4 3 6.5 -1 6.5', sk[1], 2.2);
    s += E(-13, 7.5, 3.6, 2.4, '#e2584a', { opacity: .28 }) + E(13, 7.5, 3.6, 2.4, '#e2584a', { opacity: .28 });
    s += S(MOUTH[p.moustache ? 0 : mood % 4], p.skin === 4 ? '#2e1512' : '#7d2f2a', 2);
    if (p.moustache) s += P('M0 8.5 C-4 6 -13 8 -15 14 C-9 15.5 -3 14.5 0 11.5 C3 14.5 9 15.5 15 14 C13 8 4 6 0 8.500Z', p.skin === 4 ? '#15100f' : p.hc);
    if (p.glasses) s += '<g fill="#fff" fill-opacity=".28" stroke="#2b2230" stroke-width="2.2"><circle cx="-9" cy="-1" r="7.5"/><circle cx="9" cy="-1" r="7.5"/></g>' + S('M-1.7 -2 C-.8 -3.2 .8 -3.2 1.7 -2M-16.5 -2 L-22 -3.500M16.5 -2 L22 -3.5', LINE, 2.2);
    return s + hat(p);
  }

  function body(p) {
    var c = COAT[p.coat], sk = SKIN[p.skin], s = '';
    s += P('M-26 160 H-3 V196 H-26Z', '#39324a') + P('M3 160 H26 V196 H3Z', '#39324a') + P('M-32 205 C-32 194 -24 191 -16 191 H-2 V205Z', '#5a3626') + P('M32 205 C32 194 24 191 16 191 H2 V205Z', '#5a3626');
    s += P('M-9 18 H9 V44 H-9Z', sk[1]);
    s += P('M-47 172 L-46 150 C-48 82 -46 50 -28 42 C-20 38 -13 37 -10 34 C-4 41 4 41 10 34 C13 37 20 38 28 42 C46 50 48 82 46 150 L47 172 Q0 180 -47 172Z', c[0]);
    s += P('M-47 172 L-46 150 C-48 82 -46 50 -28 42 L-24 41 C-34 70 -33 110 -31 150 L-31 174Z', c[1]);
    s += S('M-29 78 C-28 96 -29 120 -29 173M29 78 C28 96 29 120 29 173', c[1], 2);
    s += S('M0 42 V176', c[1], 2) + [66, 88, 110, 144].map(function (y) { return C(6, y, 2.6, '#fff4dc'); }).join('');
    s += P('M-10 34 L-19 40 L-10 58 L0 44Z', c[1]) + P('M10 34 L19 40 L10 58 L0 44Z', c[1]);
    if (p.scarf === 2) s += P('M0 46 L-19 37 C-22 43 -22 50 -19 56Z', '#8a4fc0') + P('M0 46 L19 37 C22 43 22 50 19 56Z', '#8a4fc0') + el('rect', { x: -5, y: 41, width: 10, height: 11, rx: 3, fill: '#5d2f8d' }) + [[-13, 44], [13, 44], [-15, 51], [15, 51]].map(function (c) { return C(c[0], c[1], 1.7, '#fff'); }).join('');
    if (p.scarf === 1) s += P('M-16 32 C-8 40 8 40 16 32 C22 36 22 46 14 50 C4 54 -6 54 -14 50 C-22 46 -22 36 -16 32Z', '#f4efff') + P('M-14 47 L-19 86 L-5 87 L-2 50Z', '#e3dbf6') +
      S('M-10 38 L-13 49M0 40.5 L0 52M10 38 L13 49M-16.5 62 L-4 63.500M-17.5 73 L-5 74.5', '#8a63c9', 4, { 'stroke-linecap': 'butt' }) + S('M-17 87 V91M-12 87.5 V92M-7 88 V92', '#e3dbf6', 2);
    if (p.item === 'tasse') s += S('M31 62 C46 88 38 98 20 92', c[1], 16) + S('M31 62 C46 88 38 98 20 92', c[0], 12.5) +
      S('M23 73 C33 71 33 85 22 84', '#fff', 3.5) + P('M2 67 H24 L22 88 C20 92 6 92 4 88Z', '#fff') + P('M2 67 H9 L9 91 C6 91 4 90 4 88Z', '#d9dde6') + E(13, 67, 11, 2.6, '#6b3a22') + S('M4 77 C10 80 16 80 23 77', '#e2402f', 2.5) +
      E(17, 91, 8, 6.5, sk[0]) + S('M12 89 L12 94M17 89 L17 95', sk[1], 1.5) + S('M9 61 C6 57 12 54 9 49M17 61 C14 57 20 54 17 49', '#fff', 2.2, { opacity: .75 });
    if (p.item === 'glace') s += S('M31 62 C46 90 38 100 20 95', c[1], 16) + S('M31 62 C46 90 38 100 20 95', c[0], 12.5) + C(5, 64, 9, '#ff9fb6') + C(19, 64, 9, '#fff3d2') + C(12, 54, 9.5, '#7a4630') + C(9, 51, 2.5, '#9a6248') + P('M-2 70 H26 L13 102Z', '#e0a04c') + S('M4 71 L17 92M12 71 L20 84M20 71 L7 90M12 71 L4 82', '#b97a2e', 1.4) + E(17, 91, 8, 6.5, sk[0]) + S('M12 89 L12 94M17 89 L17 95', sk[1], 1.5);
    if (p.item === 'livre') s += S('M31 62 C46 90 38 100 22 96', c[1], 16) + S('M31 62 C46 90 38 100 22 96', c[0], 12.5) +
      '<g transform="rotate(-7 8 84)">' + el('rect', { x: -10, y: 66, width: 35, height: 38, rx: 2, fill: '#5b2a63' }) + el('rect', { x: -10, y: 66, width: 6, height: 38, rx: 2, fill: '#401b47' }) + el('rect', { x: 1, y: 73, width: 18, height: 9, rx: 1, fill: '#f6d98d' }) + S('M4 77.5 H16', '#5b2a63', 1.6) + '</g>' +
      E(22, 97, 8, 6.5, sk[0]) + S('M18 95 V100M23 95 V101', sk[1], 1.5);
    return s;
  }
  function person(p, i) { var m = (i * 3 + p.name.length) % 4; return hairBack(p) + body(p) + (p.hair === 'long' ? P('M-24 6 C-31 24 -31 42 -25 52 C-19 44 -19 26 -21 10Z', p.hc) + P('M24 6 C31 24 31 42 25 52 C19 44 19 26 21 10Z', p.hc) : '') + head(p, m); }

  function portrait(p, i) {
    return '<svg viewBox="-44 -54 88 88" aria-hidden="true"><rect x="-44" y="-54" width="88" height="88" fill="#bcd9ea"/>' + person(p, i) + '</svg>';
  }

  /* ---- décors, 480 x 392 ---- */
  function garland(y, d) {
    var s = S('M0 ' + y + ' Q120 ' + (y + d) + ' 240 ' + y + ' T480 ' + y, '#4b3a52', 2).replace('T480', 'Q360 ' + (y + d) + ' 480');
    var col = ['#e2402f', '#ffd35a', '#fff4dc', '#5cb7d8'];
    for (var i = 0; i < 16; i++) { var x = 15 + i * 30, t = (x % 240) / 240, yy = y + 2 * t * (1 - t) * d; s += P('M' + (x - 8) + ' ' + yy + ' h16 l-8 17Z', col[i % 4]); }
    return s;
  }
  function win(x, y, w, h, lit) { return el('rect', { x: x - 3, y: y - 3, width: w + 6, height: h + 6, fill: '#fff' }) + el('rect', { x: x, y: y, width: w, height: h, fill: lit ? '#ffd778' : '#6f93b5' }) + S('M' + (x + w / 2) + ' ' + y + 'V' + (y + h) + 'M' + x + ' ' + (y + h / 2) + 'H' + (x + w), '#fff', 2.5); }
  var LEAF = { printemps: ['#7dbb5a', '#5f9d45', '#f7b9cf'], ete: ['#4f9d4f', '#3a8040', '#6cb35c'], automne: ['#e08a34', '#bf6326', '#f2b82e'], hiver: null, noel: null };
  var SOL = { printemps: '#8cc36a', ete: '#a5c766', automne: '#b9a45c', hiver: '#e6eef2', noel: '#e6eef2' };
  function tree(x, y, k, se) {
    var l = LEAF[se], s = '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + P('M-9 0 C-5 -30 -6 -60 -5 -92 H5 C6 -60 5 -30 9 0Z', '#6b4a36') + S('M0 -60 L-26 -96M1 -70 L25 -108M0 -84 L-6 -124', '#6b4a36', 6);
    if (!l) return s + S('M-26 -96 L-40 -108M-26 -96 L-24 -116M25 -108 L40 -118M25 -108 L20 -126', '#6b4a36', 3.5) + '</g>';
    s += [[-30, -104, 28], [28, -108, 30], [0, -132, 34], [-4, -96, 26]].map(function (c) { return C(c[0], c[1], c[2], l[1]); }).join('') + [[-24, -110, 22], [30, -116, 23], [4, -140, 26], [2, -106, 20]].map(function (c) { return C(c[0], c[1], c[2], l[0]); }).join('');
    return s + [[-34, -112], [-14, -124], [10, -150], [34, -122], [16, -104], [-10, -96], [40, -104]].map(function (c) { return C(c[0], c[1], 3.6, l[2]); }).join('') + '</g>';
  }
  function cloud(x, y, k) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + P('M-40 10 C-52 10 -52 -8 -36 -8 C-34 -26 -8 -30 0 -14 C12 -24 32 -14 28 -2 C44 -4 44 10 32 10Z', '#fff') + '</g>'; }
  var BG = {
    jardin: function (se) {
      var cold = !LEAF[se], x, s = el('rect', { width: 480, height: 392, fill: 'url(#jour)' }) + cloud(110, 44, 1) + cloud(372, 66, .8);
      s += P('M0 190 Q90 140 200 178 T480 160 V392 H0Z', cold ? '#c9dbe4' : se === 'automne' ? '#c9a256' : '#93c47a') + tree(52, 232, 1.15, se) + tree(432, 236, 1.25, se);
      s += el('rect', { y: 214, width: 480, height: 7, fill: '#d5dde2' }) + el('rect', { y: 242, width: 480, height: 7, fill: '#d5dde2' });
      for (x = -4; x < 480; x += 26) s += P('M' + x + ' 262 V204 l9 -10 l9 10 V262Z', '#fff');
      s += el('rect', { y: 260, width: 480, height: 132, fill: SOL[se] });
      [286, 322, 358].forEach(function (y) {
        s += P('M0 ' + y + ' Q240 ' + (y - 8) + ' 480 ' + y + ' V' + (y + 14) + ' Q240 ' + (y + 6) + ' 0 ' + (y + 14) + 'Z', '#7a5238');
        if (!cold) for (var x = 12; x < 480; x += 34) s += S('M' + x + ' ' + (y + 2) + ' q-8 -14 -11 -10M' + x + ' ' + (y + 2) + ' q8 -14 11 -10M' + x + ' ' + (y + 2) + ' v-15', se === 'automne' ? '#8a7a2c' : '#3f8a44', 4);
      });
      return s;
    },
    lac: function () {
      var s = el('rect', { width: 480, height: 392, fill: 'url(#jour)' }) + C(66, 52, 24, '#ffe07a') + cloud(200, 48, .9) + cloud(410, 74, .8);
      s += P('M0 150 L70 88 L130 138 L214 74 L300 146 L372 98 L480 152 V200 H0Z', '#7fa9b8') + P('M214 74 L190 92 L206 96 L216 90 L228 98 L240 93Z', '#fff') + P('M0 158 Q120 136 240 158 T480 150 V200 H0Z', '#4f9560');
      s += el('rect', { y: 186, width: 480, height: 130, fill: '#3f9fc4' }) + S('M20 206 h40M120 222 h56M330 204 h46M410 228 h50M30 246 h50M250 212 h30M396 262 h44', '#a4dcec', 4);
      s += P('M44 214 h58 l-10 14 h-38Z', '#c9382b') + S('M72 214 V160', '#5a3a2a', 3) + P('M75 162 L104 208 H75Z', '#fff') + P('M69 168 L48 208 H69Z', '#ffe9b0');
      s += P('M0 298 Q120 280 240 298 T480 292 V392 H0Z', '#f0d491');
      return s + S('M440 318 V212', '#fff', 5) + P('M384 226 Q440 160 474 226 Q440 214 384 226Z', '#e2402f') + P('M418 219 Q428 184 438 180 Q448 190 452 219 Q436 214 418 219Z', '#fff');
    },
    place: function (se) {
      if (LEAF[se]) {
        var d = el('rect', { width: 480, height: 392, fill: 'url(#jour)' }) + cloud(120, 40, 1) + cloud(330, 56, .85);
        d += [[-10, 128, 104, '#d98b68'], [94, 104, 92, '#e8c58c'], [190, 132, 102, '#c7b5a0'], [292, 112, 96, '#aac3d2'], [388, 98, 104, '#dba894']].map(function (h, i) {
          var x = h[0], y = h[1], w = h[2], v = i % 2 ? '#3f7d6b' : '#2f5d9c';
          return el('rect', { x: x, y: y, width: w, height: 300, fill: h[3] }) + P('M' + (x - 7) + ' ' + (y + 3) + ' L' + (x + 14) + ' ' + (y - 34) + ' H' + (x + w - 14) + ' L' + (x + w + 7) + ' ' + (y + 3) + 'Z', '#a5523c') + P('M' + (x - 7) + ' ' + (y + 3) + ' h' + (w + 14) + ' v5 h-' + (w + 14) + 'Z', '#7e3b2c') +
            [16, w - 38].map(function (o) { return win(x + o, y + 24, 22, 30) + el('rect', { x: x + o - 11, y: y + 21, width: 8, height: 36, fill: v }) + el('rect', { x: x + o + 25, y: y + 21, width: 8, height: 36, fill: v }) + el('rect', { x: x + o - 3, y: y + 58, width: 28, height: 6, fill: '#8a4a34' }) + (se === 'automne' ? '' : [1, 8, 15, 21].map(function (q) { return C(x + o + q, y + 56, 3.6, q % 2 ? '#ff8fa8' : '#e2402f'); }).join('')); }).join('');
        }).join('');
        return d + el('rect', { y: 322, width: 480, height: 70, fill: '#d9cbb4' }) + S('M0 346 H480M0 370 H480M60 322 V346M150 322 V346M250 322 V346M340 322 V346M430 322 V346M100 346 V370M200 346 V370M300 346 V370M390 346 V370', '#c2b195', 2) + tree(20, 336, 1.3, se) + tree(462, 336, 1.3, se);
      }
      var s = el('rect', { width: 480, height: 392, fill: 'url(#nuit)' });
      s += [[40, 30], [92, 62], [150, 22], [214, 50], [300, 26], [352, 58], [440, 34], [262, 80]].map(function (c, i) { return C(c[0], c[1], i % 3 ? 1.6 : 2.3, '#fff'); }).join('') + P('M410 34 A19 19 0 1 0 422 64 A17 17 0 0 1 410 34Z', '#fff3cf');
      s += P('M0 150 L60 120 L130 146 L210 112 L300 148 L390 118 L480 150 V392 H0Z', '#34507c');
      s += [[-10, 128, 104, '#c9785a'], [94, 104, 92, '#d9b27a'], [292, 116, 96, '#9fb6c6'], [388, 98, 104, '#c99a86']].map(function (h, i) {
        var x = h[0], y = h[1], w = h[2];
        return el('rect', { x: x, y: y, width: w, height: 300, fill: h[3] }) + P('M' + (x - 7) + ' ' + (y + 3) + ' L' + (x + 14) + ' ' + (y - 34) + ' H' + (x + w - 14) + ' L' + (x + w + 7) + ' ' + (y + 3) + 'Z', '#f6fbff') + P('M' + (x - 7) + ' ' + (y + 3) + ' h' + (w + 14) + ' v5 h-' + (w + 14) + 'Z', '#7b4a4c') + win(x + 17, y + 24, 22, 30, i % 2 === 0) + win(x + w - 41, y + 24, 22, 30, i !== 1);
      }).join('');
      // sapin au centre, le temps des fêtes
      if (se === 'noel') s += P('M231 340 h18 v-50 h-18Z', '#5a3a2a') + [[240, 58, 34], [240, 104, 52], [240, 158, 72], [240, 218, 94]].reverse().map(function (t) { return P('M' + t[0] + ' ' + t[1] + ' L' + (t[0] - t[2]) + ' ' + (t[1] + 74) + ' Q240 ' + (t[1] + 88) + ' ' + (t[0] + t[2]) + ' ' + (t[1] + 74) + 'Z', '#1f6b4a') + P('M' + t[0] + ' ' + t[1] + ' L' + (t[0] - t[2]) + ' ' + (t[1] + 74) + ' Q' + (t[0] - t[2] / 2) + ' ' + (t[1] + 82) + ' ' + (t[0] - 8) + ' ' + (t[1] + 81) + 'Z', '#185439'); }).join('');
      if (se === 'noel') s += P('M240 44 l5 12 13 1 -10 8 3 13 -11 -7 -11 7 3 -13 -10 -8 13 -1Z', '#ffd35a');
      return s + el('rect', { y: 330, width: 480, height: 62, fill: '#eaf3fa' });
    },
    salle: function () {
      var s = el('rect', { width: 480, height: 392, fill: '#e58a5b' }) + el('rect', { y: 0, width: 480, height: 392, fill: 'url(#lum)' });
      s += el('rect', { y: 206, width: 480, height: 186, fill: '#8f4a3c' }) + el('rect', { y: 202, width: 480, height: 8, fill: '#fff0d6' });
      for (var x = 40; x < 480; x += 50) s += S('M' + x + ' 212 V392', '#7a3c31', 3);
      s += win(42, 74, 62, 92, false) + win(376, 74, 62, 92, false) + P('M186 206 V96 Q240 60 294 96 V206Z', '#fff0d6') + P('M196 206 V102 Q240 74 284 102 V206Z', '#a8323b') + S('M218 206 Q222 140 214 92M240 206 V86M262 206 Q258 140 266 92', '#8a2430', 4);
      return s + garland(22, 60);
    },
    boutique: function () {
      var s = el('rect', { width: 480, height: 392, fill: '#5aa39b' });
      [54, 118, 182].forEach(function (y, r) {
        s += el('rect', { x: 0, y: y, width: 480, height: 9, fill: '#f3d9a8' }) + el('rect', { x: 0, y: y + 9, width: 480, height: 5, fill: '#438880' });
        for (var x = 14, k = r; x < 462; k++) {
          var t = k % 4;
          if (t === 0) { s += el('rect', { x: x, y: y - 34, width: 24, height: 34, rx: 4, fill: '#f8f1e2' }) + el('rect', { x: x + 2, y: y - 40, width: 20, height: 8, rx: 2, fill: '#e2402f' }) + el('rect', { x: x + 4, y: y - 24, width: 16, height: 12, fill: '#ffd35a' }); x += 34; }
          else if (t === 1) { ['#d8402f', '#2f5d9c', '#f2b82e', '#5b2a63'].forEach(function (c, j) { s += el('rect', { x: x + j * 9, y: y - 36 + j % 2 * 5, width: 8, height: 36 - j % 2 * 5, fill: c }); }); x += 46; }
          else if (t === 2) { s += P('M' + x + ' ' + y + ' v-14 q17 -20 34 0 v14Z', '#d9984f') + S('M' + (x + 9) + ' ' + (y - 17) + ' l4 8M' + (x + 18) + ' ' + (y - 20) + ' l4 9', '#f5cd8c', 3); x += 44; }
          else { s += el('rect', { x: x, y: y - 24, width: 30, height: 24, fill: '#b97a4e' }) + S('M' + (x + 15) + ' ' + (y - 24) + 'v24', '#f8f1e2', 4); x += 42; }
        }
      });
      return s + el('rect', { y: 232, width: 480, height: 160, fill: '#2f6e68' }) + el('rect', { y: 226, width: 480, height: 10, fill: '#f3d9a8' });
    },
    mairie: function (se) {
      var cold = !LEAF[se];
      var s = el('rect', { width: 480, height: 392, fill: 'url(#jour)' }) + P('M0 176 Q60 130 130 168 T290 160 T480 166 V392 H0Z', cold ? '#a9cbd6' : se === 'automne' ? '#c9a256' : '#93c47a') + (cold ? '' : tree(26, 312, 1.2, se) + tree(456, 312, 1.2, se));
      s += el('rect', { x: 66, y: 84, width: 348, height: 308, fill: '#f0dcb6' }) + el('rect', { x: 66, y: 84, width: 40, height: 308, fill: '#dcc193' }) + P('M52 88 L92 50 H388 L428 88Z', '#5d7488') + (cold ? P('M78 56 L92 48 H388 L402 56Z', '#fff') : '');
      s += el('rect', { x: 196, y: 26, width: 88, height: 74, fill: '#f0dcb6' }) + P('M188 28 L240 0 L292 28Z', '#5d7488') + C(240, 58, 21, '#fff') + S('M240 58 V45M240 58 L250 63', LINE, 3) + el('circle', { cx: 240, cy: 58, r: 21, fill: 'none', stroke: '#b98a3c', 'stroke-width': 4 });
      s += win(124, 116, 36, 58) + win(320, 116, 36, 58) + win(178, 116, 32, 58) + win(270, 116, 32, 58) + P('M216 392 V150 Q240 124 264 150 V392Z', '#8a4a34');
      s += S('M228 112 L216 76', '#7a5a3a', 3) + S('M252 112 L264 76', '#7a5a3a', 3) + P('M216 76 l-24 6 4 18 24 -6Z', '#2f5da8') + P('M264 76 l24 6 -4 18 -24 -6Z', '#d8402f') + P('M208 78 l-8 2 4 18 8 -2Z', '#fff') + P('M272 78 l8 2 -4 18 -8 -2Z', '#fff');
      return s + el('rect', { y: 300, width: 480, height: 92, fill: SOL[se] });
    }
  };
  var DEFS = '<defs><linearGradient id="nuit" x2="0" y2="1"><stop stop-color="#1f3566"/><stop offset=".6" stop-color="#5a7db0"/></linearGradient><linearGradient id="jour" x2="0" y2="1"><stop stop-color="#5fb0dc"/><stop offset=".6" stop-color="#d5eef8"/></linearGradient><radialGradient id="lum" cx=".5" cy=".1" r=".8"><stop stop-color="#ffe2a0" stop-opacity=".75"/><stop offset="1" stop-color="#ffe2a0" stop-opacity="0"/></radialGradient></defs>';

  /* Position des têtes : les n/2 premiers au fond. */
  function layout(n) {
    var b = Math.floor(n / 2), f = n - b, gap = 108, out = [], i, sh = b === f ? 27 : 0;
    for (i = 0; i < b; i++) out.push([240 + (i - (b - 1) / 2) * gap - sh, 92]);
    for (i = 0; i < f; i++) out.push([240 + (i - (f - 1) / 2) * gap + sh, 246]);
    return out;
  }
  /* Un dégradé dans un écran masqué ne s'affiche pas : chaque dessin a les siens. */
  var uid = 0;
  function own(svg) { uid++; return svg.replace(/(id="|url\(#)(nuit|jour|lum)/g, '$1$2' + uid); }
  function star(p, i, bg, se) {
    return own('<svg viewBox="-80 -62 160 170" aria-hidden="true">' + DEFS + '<g transform="translate(-240 -110)">' + BG[bg](se) + '</g>' + person(p, i) + '</svg>');
  }
  function photo(sus, bg, se) {
    var pos = layout(sus.length), s = '<svg viewBox="0 0 480 392" role="group" aria-label="Photo de groupe">' + DEFS + BG[bg](se);
    var b = Math.floor(sus.length / 2);
    sus.forEach(function (p, i) {
      if (i === 0) {
        // l'estrade sur laquelle se tient le rang du fond
        var x0 = pos[0][0] - 70, x1 = pos[b - 1][0] + 70, k;
        s += el('rect', { x: x0, y: 293, width: x1 - x0, height: 14, fill: '#d9a566' }) + el('rect', { x: x0 + 5, y: 307, width: x1 - x0 - 10, height: 85, fill: '#9c6638' }) + el('rect', { x: x0 + 5, y: 307, width: x1 - x0 - 10, height: 6, fill: '#7a4b26' });
        for (k = x0 + 40; k < x1 - 10; k += 36) s += S('M' + k + ' 314 V392', '#7a4b26', 2);
      }
      var w = p.name.length * 9.2 + 16;
      s += '<g class="who" data-i="' + i + '" tabindex="0" role="button" aria-label="' + p.name + '" transform="translate(' + pos[i] + ')">' +
        '<g class="fig">' + person(p, i) + '</g>' +
        '<g class="cross"><path d="M-26 -26 L26 26 M26 -26 L-26 26"/></g>' +
        '<g class="tag"><rect x="' + -w / 2 + '" y="104" width="' + w + '" height="24" rx="4"/><text y="121.5" text-anchor="middle">' + p.name + '</text></g></g>';
    });
    return own(s + '</svg>');
  }
  window.Art = { photo: photo, portrait: portrait, star: star };
})();
