/* Le village et ses habitants. Métiers et textes : i18n.js et cases/<langue>.js. */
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
    marcel: { name: 'Marcel', skin: 1, hair: 'short', hc: '#8d8a86', moustache: 1 },
    odile: { name: 'Odile', f: F, skin: 0, hair: 'bun', hc: '#b9b6b3' },
    fatou: { name: 'Fatou', f: F, skin: 4, hair: 'afro', hc: '#2a1b18' },
    lucien: { name: 'Lucien', skin: 1, hair: 'sides', hc: '#6b4a33' },
    ines: { name: 'Inès', f: F, skin: 2, hair: 'long', hc: '#221a20' },
    gaston: { name: 'Gaston', skin: 0, hair: 'messy', hc: '#c2582a', moustache: 1 },
    mireille: { name: 'Mireille', f: F, skin: 1, hair: 'curly', hc: '#e0aa45' },
    karim: { name: 'Karim', skin: 3, hair: 'short', hc: '#1e1817' },
    suzanne: { name: 'Suzanne', f: F, skin: 0, hair: 'bob', hc: '#dcdad6' },
    theo: { name: 'Théo', skin: 1, hair: 'messy', hc: '#7a4a28' },
    colette: { name: 'Colette', f: F, skin: 0, hair: 'bob', hc: '#a83e22' },
    baptiste: { name: 'Baptiste', skin: 4, hair: 'short', hc: '#201614', moustache: 1 },
    nour: { name: 'Nour', f: F, skin: 2, hair: 'pony', hc: '#4a2c1e' },
    anatole: { name: 'Anatole', skin: 0, hair: 'sides', hc: '#e4e2de', moustache: 1 }
  };

  root.Stories = { season: season, light: light, CAST: CAST, START: [2026, 11, 23] };
  if (typeof module !== 'undefined') module.exports = root.Stories;
})(typeof window !== 'undefined' ? window : globalThis);
