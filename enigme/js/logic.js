/* Règles du jeu : ce que vaut chaque témoignage, et les explications.
   Partagé par le jeu (navigateur) et par l'outil de fabrication (node). */
(function (root) {
  'use strict';

  /* trait : [au singulier, au négatif, nom compté singulier, pluriel, genre] */
  var TRAITS = {
    beret: ['porte un béret', 'ne porte pas de béret', 'béret', 'bérets', 'm'],
    bonnet: ['porte un bonnet', 'ne porte pas de bonnet', 'bonnet', 'bonnets', 'm'],
    casquette: ['porte une casquette', 'ne porte pas de casquette', 'casquette', 'casquettes', 'f'],
    tete: ['a la tête couverte', 'est tête nue', 'tête couverte', 'têtes couvertes', 'f'],
    lunettes: ['porte des lunettes', 'ne porte pas de lunettes', 'paire de lunettes', 'paires de lunettes', 'f'],
    echarpe: ['porte une écharpe', 'ne porte pas d’écharpe', 'écharpe', 'écharpes', 'f'],
    moustache: ['a une moustache', 'n’a pas de moustache', 'moustache', 'moustaches', 'f'],
    tasse: ['tient une tasse', 'ne tient pas de tasse', 'tasse', 'tasses', 'f'],
    livre: ['tient un livre', 'ne tient pas de livre', 'livre', 'livres', 'm'],
    rouge: ['a un manteau rouge', 'n’a pas de manteau rouge', 'manteau rouge', 'manteaux rouges', 'm'],
    bleu: ['a un manteau bleu', 'n’a pas de manteau bleu', 'manteau bleu', 'manteaux bleus', 'm'],
    vert: ['a un manteau vert', 'n’a pas de manteau vert', 'manteau vert', 'manteaux verts', 'm'],
    jaune: ['a un manteau jaune', 'n’a pas de manteau jaune', 'manteau jaune', 'manteaux jaunes', 'm'],
    paille: ['porte un chapeau de paille', 'ne porte pas de chapeau de paille', 'chapeau de paille', 'chapeaux de paille', 'm'],
    noeud: ['porte un nœud papillon', 'ne porte pas de nœud papillon', 'nœud papillon', 'nœuds papillon', 'm'],
    glace: ['tient une glace', 'ne tient pas de glace', 'glace', 'glaces', 'f'],
    vrouge: ['a une veste rouge', 'n’a pas de veste rouge', 'veste rouge', 'vestes rouges', 'f'],
    vbleu: ['a une veste bleue', 'n’a pas de veste bleue', 'veste bleue', 'vestes bleues', 'f'],
    vvert: ['a une veste verte', 'n’a pas de veste verte', 'veste verte', 'vestes vertes', 'f'],
    vjaune: ['a une veste jaune', 'n’a pas de veste jaune', 'veste jaune', 'vestes jaunes', 'f']
  };
  var NUM = ['zéro', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit'];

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

  /* Espaces insécables devant la ponctuation double. */
  function say(s, i, sus) { return phrase(s, i, sus).replace(/ ([!?:;])/g, '\u00a0$1'); }
  function phrase(s, i, sus) {
    var N = function (j) { return sus[j].name; }, T = TRAITS[s.t], v = s.v || 0;
    switch (s.k) {
      case 'trait': return ['Le coupable ' + T[s.neg ? 1 : 0] + '.', 'J’ai tout vu : le coupable ' + T[s.neg ? 1 : 0] + '.', 'Une chose est sûre, le coupable ' + T[s.neg ? 1 : 0] + '.'][v];
      case 'rang': return s.r ? ['Le coupable est au premier rang.', 'Cherchez devant : le coupable est au premier rang.', 'Le coupable s’est mis au premier rang. Quel culot !'][v]
        : ['Le coupable est au rang du fond.', 'Cherchez derrière : le coupable est au rang du fond.', 'Le coupable se cache au rang du fond.'][v];
      case 'pres': return s.neg ? ['Le coupable n’est pas juste à côté de moi.', 'Mes voisins directs sur la photo n’ont rien fait.', 'À côté de moi, il n’y a que des innocents.'][v]
        : ['Le coupable est juste à côté de moi, dans mon rang.', 'J’ai posé juste à côté du coupable, dans le même rang !', 'Regardez mes voisins de rang : le coupable me touche presque.'][v];
      case 'duo': return ['C’est ' + N(s.a) + ' ou ' + N(s.b) + '.', 'J’hésite entre ' + N(s.a) + ' et ' + N(s.b) + ', mais c’est l’un' + (sus[s.a].f && sus[s.b].f ? 'e' : '') + ' des deux.', N(s.a) + ' ou ' + N(s.b) + ' : ne cherchez pas plus loin.'][v];
      case 'pas': return s.neg ? ['C’est ' + N(s.a) + ', j’en suis certain' + (sus[i].f ? 'e' : '') + '.', 'Le coupable, c’est ' + N(s.a) + ' !', N(s.a) + ' a fait le coup.'][v]
        : ['Ce n’est pas ' + N(s.a) + '.', N(s.a) + ' n’a rien fait.', 'Laissez ' + N(s.a) + ' tranquille, ce n’est pas ' + (sus[s.a].f ? 'elle' : 'lui') + '.'][v];
      case 'moi': return ['Ce n’est pas moi !', 'Moi ? Je n’ai rien fait.', 'Je suis innocent' + (sus[i].f ? 'e' : '') + ', voyons.'][v];
      case 'dit': return s.neg ? [N(s.a) + ' ment.', 'N’écoutez pas ' + N(s.a) + ', c’est un mensonge.', N(s.a) + ' vous raconte des histoires.'][v]
        : [N(s.a) + ' dit la vérité.', 'Vous pouvez croire ' + N(s.a) + '.', 'Ce que dit ' + N(s.a) + ' est vrai.'][v];
      case 'xor': return s.neg ? 'Entre ' + N(s.a) + ' et ' + N(s.b) + ' : soit les deux mentent, soit les deux disent vrai.'
        : 'Entre ' + N(s.a) + ' et ' + N(s.b) + ', une seule personne ment.';
      case 'photo': return 'Sur la photo, on compte exactement ' + (s.n === 1 ? (T[4] === 'f' ? 'une' : 'un') : NUM[s.n]) + ' ' + T[s.n > 1 ? 3 : 2] + '.';
    }
  }

  /* Pourquoi l'hypothèse « c est coupable » tombe. */
  function why(sus, st, L, c) {
    var w = worlds(sus, st, c);
    if (!w.length) return 'les témoignages se contredisent.';
    var ok = w.filter(function (t) { return !t[c]; });
    if (!ok.length) return 'son témoignage serait vrai, or le coupable ment toujours.';
    var k = ok.map(liars).filter(function (x, i, a) { return a.indexOf(x) === i; });
    return 'il y aurait ' + k.map(function (x) { return NUM[x]; }).join(' ou ') + ' menteur' + (k[k.length - 1] > 1 ? 's' : '') + ', pas ' + NUM[L] + '.';
  }

  root.Logic = { TRAITS: TRAITS, NUM: NUM, has: has, value: value, worlds: worlds, solutions: solutions, say: say, why: why, backCount: backCount, rowOf: rowOf };
  if (typeof module !== 'undefined') module.exports = root.Logic;
})(typeof window !== 'undefined' ? window : globalThis);
