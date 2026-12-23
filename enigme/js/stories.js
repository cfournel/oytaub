/* Le village, ses habitants et les affaires, dans l'ordre des jours.
   Dans `fin` : {N} prénom du coupable, {il} {Il} pronom, {e} accord. */
(function (root) {
  'use strict';
  var F = true;
  /* Saison d'un jour : décor et tenues. D'avril à septembre, tenues légères. */
  function season(d) {
    var m = d.getMonth(), k = m * 100 + d.getDate();
    if (m === 11 || k <= 10) return 'noel';
    return m < 2 || k < 220 ? 'hiver' : m < 5 ? 'printemps' : m < 8 ? 'ete' : 'automne';
  }
  function light(d) { return d.getMonth() >= 3 && d.getMonth() <= 8; }
  var CAST = {
    marcel: { name: 'Marcel', job: 'boulanger', skin: 1, hair: 'short', hc: '#8d8a86', moustache: 1 },
    odile: { name: 'Odile', job: 'retraitée de la poste', f: F, skin: 0, hair: 'bun', hc: '#b9b6b3' },
    fatou: { name: 'Fatou', job: 'médecin', f: F, skin: 4, hair: 'afro', hc: '#2a1b18' },
    lucien: { name: 'Lucien', job: 'garde champêtre', skin: 1, hair: 'sides', hc: '#6b4a33' },
    ines: { name: 'Inès', job: 'fleuriste', f: F, skin: 2, hair: 'long', hc: '#221a20' },
    gaston: { name: 'Gaston', job: 'garagiste', skin: 0, hair: 'messy', hc: '#c2582a', moustache: 1 },
    mireille: { name: 'Mireille', job: 'patronne du café', f: F, skin: 1, hair: 'curly', hc: '#e0aa45' },
    karim: { name: 'Karim', job: 'instituteur', skin: 3, hair: 'short', hc: '#1e1817' },
    suzanne: { name: 'Suzanne', job: 'maire', f: F, skin: 0, hair: 'bob', hc: '#dcdad6' },
    theo: { name: 'Théo', job: 'apprenti pâtissier', skin: 1, hair: 'messy', hc: '#7a4a28' },
    colette: { name: 'Colette', job: 'libraire', f: F, skin: 0, hair: 'bob', hc: '#a83e22' },
    baptiste: { name: 'Baptiste', job: 'chef de fanfare', skin: 4, hair: 'short', hc: '#201614', moustache: 1 },
    nour: { name: 'Nour', job: 'vétérinaire', f: F, skin: 2, hair: 'pony', hc: '#4a2c1e' },
    anatole: { name: 'Anatole', job: 'horloger', skin: 0, hair: 'sides', hc: '#e4e2de', moustache: 1 }
  };

  /* Les affaires sont dans cases.js. */
  var CASES = typeof module !== 'undefined' ? require('./cases.js') : root.Cases;

  /* Pourquoi un innocent a menti. */
  var EXCUSES = [
    '{N} a menti pour ne pas avouer qu’{il} dormait à ce moment-là.',
    '{N} a menti par habitude, et s’en excuse à peine.',
    '{N} n’avait rien vu du tout, mais voulait participer.',
    '{N} a menti pour cacher une surprise d’anniversaire.',
    '{N} a menti parce qu’{il} avait mal compris la question, trois fois.',
    '{N} a menti pour protéger sa recette de confiture.',
    '{N} répétait un rôle pour la troupe de théâtre.',
    '{N} a menti pour ne pas dire qu’{il} avait repris du dessert.',
    '{N} avait promis le secret à quelqu’un, et ne sait plus à qui.',
    '{N} a menti pour gagner un pari contre son cousin.',
    '{N} a menti pour ne pas dénoncer son chat.',
    '{N} a menti parce que la vraie réponse était trop longue.',
    '{N} avait la bouche pleine, et on a mal compris.',
    '{N} a menti pour ne pas dire qu’{il} avait perdu ses clés, encore.',
    '{N} a menti pour impressionner la personne d’à côté.',
    '{N} a répondu à la question d’hier.',
    '{N} a menti pour ne pas avouer qu’{il} chantait seul{e} dans la rue.',
    '{N} a menti pour que l’on parle un peu d’autre chose.',
    '{N} regardait un pigeon et a répondu au hasard.',
    '{N} a menti pour couvrir une partie de cartes clandestine.',
    '{N} a menti par politesse, ce qui n’a aidé personne.',
    '{N} a menti pour ne pas dire qu’{il} avait goûté à tout.',
    '{N} avait oublié ses souvenirs à la maison.',
    '{N} a menti pour finir l’interrogatoire avant le dîner.',
    '{N} a menti parce qu’{il} croyait que c’était un jeu.',
    '{N} a menti pour ne pas avouer un rendez-vous galant.',
    '{N} a menti pour garder le secret du meilleur coin à champignons.',
    '{N} voulait juste être sur la photo.'
  ];

  root.Stories = { season: season, light: light, CAST: CAST, CASES: CASES, EXCUSES: EXCUSES, START: [2026, 11, 23] };
  if (typeof module !== 'undefined') module.exports = root.Stories;
})(typeof window !== 'undefined' ? window : globalThis);
