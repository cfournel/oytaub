/* Règles du jeu : ce que vaut chaque témoignage, et les explications.
   Partagé par le jeu (navigateur) et par l'outil de fabrication (node). */
(function (root) {
  'use strict';

  /* Les textes sont dans i18n.js. */
  var TRAITS = 'beret bonnet casquette paille tete lunettes echarpe noeud moustache tasse glace livre rouge bleu vert jaune vrouge vbleu vvert vjaune'.split(' ');

  function has(p, t) {
    if (t === 'tete') return !!p.hat;
    if (t === 'lunettes') return !!p.glasses;
    if (t === 'echarpe') return p.scarf === 1;
    if (t === 'noeud') return p.scarf === 2;
    if (t === 'moustache') return !!p.moustache;
    return p.hat === t || p.item === t || (p.light ? 'v' : '') + p.coat === t;
  }
  /* Rangs : les premiers de la liste sont au fond, les autres devant. */
  function backCount(n) { return Math.floor(n / 2); }
  function rowOf(i, n) { return i < backCount(n) ? 0 : 1; }
  function near(i, j, n) { return Math.abs(i - j) === 1 && rowOf(i, n) === rowOf(j, n); }

  /* Valeur d'un témoignage si `c` est coupable et si truth[j] dit qui est sincère. */
  function value(s, i, c, truth, sus) {
    var n = sus.length, v;
    switch (s.k) {
      case 'trait': v = has(sus[c], s.t); break;
      case 'rang': v = rowOf(c, n) === s.r; break;
      case 'pres': v = near(i, c, n); break;
      case 'duo': v = c === s.a || c === s.b; break;
      case 'pas': v = c !== s.a; break;
      case 'moi': v = c !== i; break;
      case 'dit': v = truth[s.a]; break;
      case 'xor': v = truth[s.a] !== truth[s.b]; break;
      case 'photo': v = sus.filter(function (p) { return has(p, s.t); }).length === s.n; break;
    }
    return s.neg ? !v : v;
  }

  /* Toutes les répartitions sincère/menteur cohérentes si `c` est coupable. */
  function worlds(sus, st, c) {
    var n = sus.length, out = [];
    for (var m = 0; m < 1 << n; m++) {
      var tr = sus.map(function (_, j) { return !(m >> j & 1); });
      if (st.every(function (s, i) { return !s || value(s, i, c, tr, sus) === tr[i]; })) out.push(tr);
    }
    return out;
  }
  function liars(tr) { return tr.filter(function (x) { return !x; }).length; }
  function solutions(sus, st, L) {
    var out = [];
    sus.forEach(function (_, c) {
      worlds(sus, st, c).forEach(function (tr) { if (!tr[c] && liars(tr) === L) out.push({ c: c, truth: tr }); });
    });
    return out;
  }

  /* Pourquoi l'hypothèse « c est coupable » tombe : 'clash', 'truth' (il dirait vrai) ou les nombres de menteurs possibles. */
  function why(sus, st, c) {
    var w = worlds(sus, st, c);
    if (!w.length) return 'clash';
    var ok = w.filter(function (t) { return !t[c]; });
    if (!ok.length) return 'truth';
    return ok.map(liars).filter(function (x, i, a) { return a.indexOf(x) === i; });
  }

  root.Logic = { TRAITS: TRAITS, has: has, value: value, worlds: worlds, solutions: solutions, why: why, backCount: backCount, rowOf: rowOf };
  if (typeof module !== 'undefined') module.exports = root.Logic;
})(typeof window !== 'undefined' ? window : globalThis);
