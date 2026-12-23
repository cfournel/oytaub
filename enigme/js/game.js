(function () {
  'use strict';
  var L = window.Logic, S = window.Stories, Z = window.Puzzles, A = window.Art, Portal = window.Portal, I = window.I18n;
  var KEY = 'enigme-du-jour.1', TRIES = 2, HINTS = 2;
  /* Site : adresse du jeu et langue de la page, posées par tools/site.py. */
  var SITE = window.ENIGME_SITE || '', PRIVACY = 'https://oytaub.com/enigme-du-jour/privacy/';
  /* Dans l'app, tout partage mène à la fiche Google Play ; sur le site, à la version web. */
  var STORE = 'https://play.google.com/store/apps/details?id=com.oytaub.dailyenigma&referrer=utm_source%3Dshare';
  var app = false, T, U, TEXT; // app Android ? ; textes de la langue (i18n.js), raccourci T.ui, affaires et excuses
  var $ = function (id) { return document.getElementById(id); };
  var save = { v: 2, days: {}, vu: 0, muet: 0 }, cur = null, sel = -1, tick = 0;

  /* ---- statistiques (avec l'accord du joueur) ---- */
  function track(event, o) { if (Portal.hasStats() && save.stats) Portal.track(event, Object.assign({ level: cur ? cur.n + 1 : 0, language: T.lang }, o)); }
  function askStats() {
    var set = function (yes) { return function () { save.stats = yes; store(); Portal.allowStats(!!yes); onClose = null; close(); }; };
    panel('<h2>' + U('statsQ') + '</h2><p>' + U('statsT') + '</p><button class="bleu" id="p-ok">' + U('statsYes') + '</button><button class="bleu" id="p-x">' + U('statsNo') + '</button>', set(0));
    $('p-ok').onclick = set(1); $('p-x').onclick = set(0);
  }

  /* ---- jours ---- */
  function today() {
    var d = new Date();
    return Math.round((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - Date.UTC(S.START[0], S.START[1], S.START[2])) / 864e5);
  }
  function dateOf(n) { return new Date(S.START[0], S.START[1], S.START[2] + n); }
  function longDate(n) { var t = dateOf(n).toLocaleDateString(T.locale, { weekday: 'long', day: 'numeric', month: 'long' }); return t[0].toUpperCase() + t.slice(1); }
  function load(n) {
    var k = (n % Z.length + Z.length) % Z.length, z = Z[k], c = TEXT.c[k], light = S.light(dateOf(k)) ? 1 : 0;
    var sus = z.p.map(function (a) { return Object.assign({ light: light, id: a[0], hat: a[1], glasses: a[2], scarf: a[3], coat: a[4], item: a[5] }, S.CAST[a[0]]); });
    return { n: n, title: c[0], bg: c[1], season: S.season(dateOf(n)), intro: c[2], fin: c[3], sus: sus, st: z.s, m: z.m, sol: L.solutions(sus, z.s, z.m)[0] };
  }
  function cap(t) { return t[0].toUpperCase() + t.slice(1); }
  function says(i) { return T.say(cur.st[i], i, cur.sus); }
  function done(n) { return (save.days[n] || {}).done; }
  /* Dans l'app : un indice et un essai de plus contre une vidéo (gratuits après l'achat). */
  function tries(d) { return TRIES + (d.extra ? 1 : 0); }
  function hints() { return HINTS + (app ? 1 : 0); }
  function day(n) { return save.days[n] || (save.days[n] = { t: 0, marks: {}, out: [], err: [], hints: [], done: 0, live: n === today() ? 1 : 0 }); }
  function store() { Portal.setItem(KEY, JSON.stringify(save)); }
  function streak() {
    var ok = function (n) { var d = save.days[n]; return d && d.done === 1 && d.live; }, n = today(), k = 0;
    if ((save.days[n] || {}).done === 2) return 0;
    if (!ok(n)) n--;
    while (ok(n)) { k++; n--; }
    return k;
  }

  /* ---- petits sons ---- */
  var ac;
  function note(f, t, d, type, v) { var o = ac.createOscillator(), g = ac.createGain(), a = ac.currentTime + t; o.type = type || 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(0, a); g.gain.linearRampToValueAtTime(v || .12, a + .008); g.gain.exponentialRampToValueAtTime(.0008, a + d); o.connect(g).connect(ac.destination); o.start(a); o.stop(a + d + .02); }
  function sound(k) {
    if (save.muet) return;
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)(); ac.resume();
      if (k === 'clic') note(520, 0, .07);
      if (k === 'note') { note(390, 0, .06); note(585, .05, .09); }
      if (k === 'non') { note(196, 0, .22, 'triangle', .2); note(147, .16, .35, 'triangle', .2); }
      if (k === 'oui') [523, 659, 784, 1047].forEach(function (f, i) { note(f, i * .1, .35); });
      if (k === 'indice') { note(880, 0, .2); note(1175, .09, .3); }
    } catch (e) { /* pas de son, le jeu continue */ }
  }

  /* ---- langue ---- */
  function guess() {
    var l = Portal.locale().slice(0, 2);
    return I.LANGS.some(function (x) { return x[0] === l; }) ? l : 'en';
  }
  function setLang(l) {
    return new Promise(function (ok, ko) {
      if (window.Cases && window.Cases[l]) return ok();
      var e = document.createElement('script'); e.src = 'js/cases/' + l + '.js' + (window.ENIGME_V || ''); e.onload = ok; e.onerror = ko; document.head.appendChild(e);
    }).then(function () {
      T = I.make(l); U = T.ui; TEXT = window.Cases[l];
      document.documentElement.lang = T.locale;
      document.documentElement.style.setProperty('--q', '"' + T.q[0] + '" "' + T.q[1] + '"');
      document.title = U('title'); $('titre').textContent = U('title');
      [['b-aide', 'aide'], ['b-jours', 'jours'], ['b-regl', 'reglages']].forEach(function (x) { $(x[0]).setAttribute('aria-label', U(x[1])); $(x[0]).title = U(x[1]); });
    });
  }

  /* ---- écrans ---- */
  function show(id) { ['accueil', 'jeu', 'fin'].forEach(function (x) { $(x).hidden = x !== id; }); $('b-jours').hidden = false; clearInterval(tick); scrollTo(0, 0); }
  function rule(c) { return cap(U('rule', { K: T.num[c.m] })); }

  /* Écran d'accueil : la photo du jour épinglée, la série de la semaine, les autres enquêtes. */
  var ICON = {
    cases: '<svg viewBox="0 0 24 24"><path d="M4 6h16v14H4zM4 10.500h16M8.500 3.500v4M15.500 3.500v4"/></svg>',
    invite: '<svg viewBox="0 0 24 24"><circle cx="10" cy="8" r="3.500"/><path d="M3.500 20c0-4 3-6 6.500-6s6.500 2 6.500 6M19 6v6M16 9h6"/></svg>'
  };
  function home() { open(today(), true); }
  function week() {
    var n = today(), s = '';
    for (var i = 0, k = Math.max(0, n - 3); i < 7; i++, k++) {
      var d = save.days[k] || {}, ok = d.done === 1;
      s += '<span>' + dateOf(k).toLocaleDateString(T.locale, { weekday: 'short' }) + '<svg viewBox="0 0 40 40">' +
        (ok ? '<circle cx="20" cy="20" r="' + (d.live ? 17 : 15.5) + '" fill="' + (d.live ? '#23764a' : '#fff') + '" stroke="#23764a" stroke-width="' + (d.live ? 0 : 3) + '"/><path d="M12 21l6 6 11-13" stroke="' + (d.live ? '#fff' : '#23764a') + '"/>'
          : d.done ? '<circle cx="20" cy="20" r="17" fill="#c9301f"/><path d="M14 14l12 12M26 14L14 26" stroke="#fff"/>'
          : k === n ? '<circle cx="20" cy="20" r="15.5" fill="#fff" stroke="#c9301f" stroke-width="4"/>' : '<circle cx="20" cy="20" r="17" fill="#e6e0ec"/>') + '</svg></span>';
    }
    return s;
  }
  function board(d) {
    var over = d && d.done, k = streak();
    $('accueil').innerHTML = '<div class="epingle"><div class="cadre">' + A.photo(cur.sus, cur.bg, cur.season) + '<h2>' + cur.title + '</h2><p>' + U('num', { d: longDate(cur.n), n: cur.n + 1 }) + '</p></div>' +
      '<svg class="punaise" viewBox="0 0 34 34" aria-hidden="true"><circle cx="19" cy="20" r="11" fill="rgba(80,40,10,.35)"/><circle cx="17" cy="16" r="11" fill="#c9301f"/><circle cx="13" cy="12" r="3.500" fill="#f08a7c"/></svg></div>' +
      '<div class="txt tableau"><button class="' + (over ? 'bleu' : 'rouge') + '" id="b-go">' + U(over ? 'giveUp' : d ? 'resume' : 'go') + '</button>' +
      '<div class="bloc"><p class="serie"><b>' + (k > 1 ? U('shStreak', { n: k }) : U(k ? 'wk1' : over ? 'next' : 'wk0')) + '</b><span>' + U(over ? 'wkOk' : 'wkEnd') + '</span></p><div class="semaine" aria-hidden="true">' + week() + '</div></div>' +
      '<div class="tuiles"><button class="blanc" id="b-cas">' + ICON.cases + '<span>' + U('cases') + '</span></button><button class="blanc" id="b-inv">' + ICON.invite + '<span>' + U('inviteS') + '</span></button></div></div>';
    $('b-cas').onclick = days;
  }

  /* `hub` : rester sur l'accueil même si l'enquête du jour est finie. */
  function open(n, hub) {
    if (cur && !$('jeu').hidden) Portal.gameplayStop();
    cur = load(n); sel = -1;
    var d = save.days[n];
    if (d && d.done && !hub) return end(false);
    show('accueil'); $('b-jours').hidden = n === today();
    if (n === today()) board(d); else
    $('accueil').innerHTML = '<div class="cadre">' + A.photo(cur.sus, cur.bg, cur.season) + '</div><div class="txt">' +
      '<p class="date">' + U('num', { d: longDate(n), n: n + 1 }) + '</p><h2>' + cur.title + '</h2><p>' + cur.intro + '</p><p class="regle">' + rule(cur) + '</p>' +
      '<div class="rang"><button class="rouge" id="b-go">' + U(d ? 'resume' : 'go') + '</button>' + (n !== today() ? '<button class="blanc" id="b-auj">' + U('daily') + '</button>' : '') + '<button class="blanc" id="b-inv">' + U('invite') + '</button></div></div>';
    $('accueil').querySelectorAll('.who').forEach(function (g) { g.removeAttribute('tabindex'); g.removeAttribute('role'); g.style.cursor = 'default'; });
    $('b-inv').onclick = invite;
    $('b-go').onclick = function () { sound('clic'); if (d && d.done) return end(false); play(); if (!save.vu) help(); };
    if ($('b-auj')) $('b-auj').onclick = home;
  }

  function play() {
    if (!save.days[cur.n]) track('level_start');
    var d = day(cur.n); store(); show('jeu'); Portal.gameplayStart();
    $('jeu').innerHTML = '<div class="gauche"><div class="tete"><h2>' + cur.title + '</h2><p>' + cur.intro + '</p></div><div class="cadre" id="photo">' + A.photo(cur.sus, cur.bg, cur.season) + '</div>' +
      '<div class="barre"><button class="blanc" id="b-ind"></button><button class="rouge" id="b-acc"></button></div></div>' +
      '<div class="droite"><p class="compte" style="margin-bottom:10px"><span>' + rule(cur) + '</span><b id="nb"></b></p><ol>' + cur.sus.map(function (p, i) {
        return '<li class="temoin" data-i="' + i + '"><button class="pt" aria-label="' + U('card', { A: p }) + '">' + A.portrait(p, i) + '</button><div><p class="nom">' + p.name + ' <span>' + T.jobs[p.id] + '</span></p><q>' + says(i) + '</q></div><div class="choix"></div></li>';
      }).join('') + '</ol></div>';
    $('jeu').querySelectorAll('.who').forEach(function (g) {
      var i = +g.dataset.i;
      g.onclick = function () { card(i); };
      g.onkeydown = function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); card(i); } };
    });
    $('jeu').querySelectorAll('.pt').forEach(function (b, i) { b.onclick = function () { card(i); }; });
    $('b-ind').onclick = hint; $('b-acc').onclick = function () { accuse(-1); };
    paint();
    tick = setInterval(function () { if (!document.hidden) { d.t++; if (d.t % 5 === 0) store(); } }, 1000);
    if (d.err.length >= tries(d)) chance();
  }

  function paint() {
    var d = day(cur.n), k = 0;
    cur.sus.forEach(function (p, i) {
      var sure = d.hints.indexOf(i) >= 0, m = sure ? (cur.sol.truth[i] ? 'v' : 'm') : d.marks[i];
      if (m === 'm') k++;
      var g = $('photo').querySelector('.who[data-i="' + i + '"]'), li = $('jeu').querySelector('.temoin[data-i="' + i + '"]');
      g.classList.toggle('hors', d.out.indexOf(i) >= 0); g.classList.toggle('sel', sel === i); g.classList.toggle('ment', m === 'm' && sel !== i);
      li.classList.toggle('sel', sel === i);
      var c = li.querySelector('.choix');
      c.innerHTML = sure ? '<span class="sur ' + m + '">' + U(m === 'v' ? 'sureY' : 'sureN') + '</span>'
        : '<button data-m="v" aria-pressed="' + (m === 'v') + '">' + U('yes') + '</button><button data-m="m" aria-pressed="' + (m === 'm') + '">' + U('no') + '</button>';
      c.querySelectorAll('button').forEach(function (b) { b.onclick = function () { var x = b.dataset.m; if (d.marks[i] === x) delete d.marks[i]; else d.marks[i] = x; sound('note'); store(); paint(); }; });
    });
    $('nb').textContent = U('liars', { k: k, n: cur.m });
    var h = d.hints.length, more = h < hints() && h < cur.sus.length - 1;
    $('b-ind').textContent = !more ? U('noHint') : h < HINTS || Portal.noAds ? U('hint', { n: (Portal.noAds ? hints() : HINTS) - h }) : U('hintAd');
    $('b-ind').disabled = !more;
    $('b-acc').textContent = U(d.err.length === tries(d) - 1 ? 'accuseLast' : 'accuse');
  }

  /* ---- panneaux ---- */
  var back, onClose;
  /* `then` : à faire quand le panneau se ferme, quelle que soit la façon. */
  function panel(html, then) { onClose = then || null; if ($('voile').hidden) back = document.activeElement; $('panneau').innerHTML = html; $('voile').hidden = false; $('panneau').scrollTop = 0; $('panneau').focus({ preventScroll: true }); }
  function close() { $('voile').hidden = true; if (back && back.isConnected) back.focus({ preventScroll: true }); if (sel >= 0) { sel = -1; if (!$('jeu').hidden) paint(); } var f = onClose; onClose = null; if (f) f(); }
  $('voile').onclick = function (e) { if (e.target === $('voile')) close(); };
  addEventListener('keydown', function (e) {
    if ($('voile').hidden) return;
    if (e.key === 'Escape') close();
    if (e.key === 'Tab') { var f = $('panneau').querySelectorAll('button:not(:disabled), select, a'), a = document.activeElement; if (!f.length) return; if (e.shiftKey ? a === f[0] || a === $('panneau') : a === f[f.length - 1]) { e.preventDefault(); f[e.shiftKey ? f.length - 1 : 0].focus(); } }
  });

  function signs(p) {
    var a = [p.hat ? T.traits[p.hat][2] : U('bare'), T.traits[(p.light ? 'v' : '') + p.coat][2]];
    if (p.glasses) a.push(T.traits.lunettes[2]); if (p.scarf) a.push(T.traits[p.scarf === 2 ? 'noeud' : 'echarpe'][2]); if (p.moustache) a.push(T.traits.moustache[2]); if (p.item) a.push(T.traits[p.item][2]);
    return a.join(', ');
  }
  function card(i) {
    var p = cur.sus[i], d = day(cur.n), off = d.out.indexOf(i) >= 0, no = d.err.indexOf(i) >= 0;
    sel = i; paint(); sound('clic');
    var t = signs(p);
    panel('<div class="fiche">' + A.portrait(p, i) + '<div><h2>' + p.name + '</h2><p>' + cap(T.jobs[p.id]) + '</p><p>' + cap(t) + '. ' + U(L.rowOf(i, cur.sus.length) ? 'row1' : 'row0') + '</p></div></div>' +
      '<p style="font-size:20px">' + T.quote(says(i)) + '</p>' +
      '<div class="actions">' + (no ? '<p>' + U('wrong', { A: p }) + '</p>' : '<button class="gris" id="p-out">' + U(off ? 'back' : 'out') + '</button><button class="rouge" id="p-acc">' + U('accuseX', { A: p }) + '</button>') + '</div><button class="gris" id="p-x">' + U('close') + '</button>');
    if (!no) {
      $('p-out').onclick = function () { if (off) d.out.splice(d.out.indexOf(i), 1); else d.out.push(i); store(); sound('note'); close(); };
      $('p-acc').onclick = function () { accuse(i); };
    }
    $('p-x').onclick = close;
  }

  function accuse(i) {
    var d = day(cur.n);
    panel('<h2>' + U('who') + '</h2><p>' + U(d.err.length ? 'last' : 'one') + '</p><div class="suspects">' + cur.sus.map(function (p, j) {
      return '<button data-i="' + j + '" class="' + (d.out.indexOf(j) >= 0 ? 'hors' : '') + '" aria-pressed="' + (i === j) + '"' + (d.err.indexOf(j) >= 0 ? ' disabled' : '') + '>' + A.portrait(p, j) + p.name + '</button>';
    }).join('') + '</div><div class="actions"><button class="gris" id="p-x">' + U('think') + '</button><button class="rouge" id="p-ok"' + (i < 0 ? ' disabled' : '') + '>' + (i < 0 ? U('pick') : U('accuseX', { A: cur.sus[i] })) + '</button></div>');
    $('panneau').querySelectorAll('.suspects button').forEach(function (b) {
      b.onclick = function () { i = +b.dataset.i; sound('clic'); $('panneau').querySelectorAll('.suspects button').forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); $('p-ok').disabled = false; $('p-ok').textContent = U('accuseX', { A: cur.sus[i] }); };
    });
    $('p-x').onclick = close;
    $('p-ok').onclick = function () { verdict(i); };
  }

  function verdict(i) {
    var d = day(cur.n), p = cur.sus[i]; close();
    if (i === cur.sol.c) d.done = 1; else { d.err.push(i); if (d.out.indexOf(i) < 0) d.out.push(i); if (d.err.length >= tries(d) && !(app && !d.extra)) d.done = 2; }
    if (d.live && cur.n !== today()) d.live = 0;
    store(); sound(d.done === 1 ? 'oui' : 'non');
    if (d.done) return finish();
    paint();
    if (d.err.length >= tries(d)) return chance();
    panel('<h2 class="rate">' + U('notX', { A: p }) + '</h2><p>' + U('ifX', { A: p }) + T.why(L.why(cur.sus, cur.st, i), cur.m, p) + '</p><p>' + U('left') + '</p><button class="rouge" id="p-x">' + U('goOn') + '</button>');
    $('p-x').onclick = close;
  }
  /* App : les deux essais sont passés, un de plus contre une vidéo. */
  function chance() {
    var d = day(cur.n), lose = function () { d.done = 2; store(); finish(); };
    panel('<h2 class="rate">' + U('again') + '</h2><p>' + U(Portal.noAds ? 'againFree' : 'againT') + '</p><button class="rouge" id="p-ok">' + U('againB') + '</button><button class="gris" id="p-x">' + U('giveUp') + '</button>', lose);
    $('p-x').onclick = close;
    $('p-ok').onclick = function () {
      reward().then(function (ok) { if (ok) { d.extra = 1; store(); onClose = null; close(); paint(); } else failed(this); }.bind(this));
    };
  }
  function failed(b) { if (Portal.skipped) return; b.disabled = true; b.textContent = U('noVideo'); setTimeout(function () { if (b.isConnected) { b.disabled = false; b.textContent = U('againB'); } }, 3000); }
  function reward() { return Portal.noAds ? Promise.resolve(true) : ad('rewarded'); }
  function ad(type) { return Portal.requestAd(type).then(function (ok) { track('ad_break', { ad_type: type, shown: ok ? 1 : 0 }); return ok; }); }

  /* Fin d'une enquête. App : une publicité entre le verdict et la solution, jamais à la toute première. */
  var lastAd = 0;
  function finish() {
    var d = day(cur.n), c = cur.sol.c, first = Object.keys(save.days).filter(done).length < 2;
    Portal.gameplayStop(); if (d.done === 1) Portal.happytime(); clearInterval(tick); remind();
    track('level_end', { success: d.done === 1 ? 1 : 0, errors: d.err.length, hints: d.hints.length, extra_try: d.extra ? 1 : 0, seconds: d.t, same_day: d.live ? 1 : 0, streak: streak() });
    if (!app || Portal.noAds || first || Date.now() - lastAd < 12e4) return end(true);
    var shown = false, go = function () { if (shown) return; shown = true; lastAd = Date.now(); ad('midgame').then(function () { end(true); }); };
    panel('<div class="fiche">' + A.portrait(cur.sus[c], c) + '<div><span class="cachet' + (d.done === 1 ? ' ok' : '') + '">' + rank(d) + '</span></div></div><button class="rouge" id="p-x">' + U('sol') + '</button>', go);
    $('p-x').onclick = close;
  }
  function rank(d) { return U(d.done !== 1 ? 'lose' : !d.err.length && !d.hints.length ? 'win0' : 'win'); }

  function hint() {
    var d = day(cur.n), b = $('b-ind');
    if (d.hints.length < HINTS || Portal.noAds) return giveHint();
    b.disabled = true;
    reward().then(function (ok) { if (ok) return giveHint(); if (Portal.skipped) return paint(); b.textContent = U('noVideo'); setTimeout(function () { if (b.isConnected) paint(); }, 3000); });
  }
  function giveHint() {
    var d = day(cur.n), free = cur.sus.map(function (_, i) { return i; }).filter(function (i) { return d.hints.indexOf(i) < 0; });
    // d'abord un témoin mal jugé, puis un témoin pas encore jugé ; jamais le coupable si on peut l'éviter
    var order = function (i) { var m = d.marks[i], t = cur.sol.truth[i] ? 'v' : 'm'; return (i === cur.sol.c ? 10 : 0) + (m && m !== t ? 0 : !m ? 1 : 2) + (cur.sol.truth[i] ? .5 : 0); };
    free.sort(function (a, b) { return order(a) - order(b); });
    var i = free[0]; d.hints.push(i); delete d.marks[i]; store(); sound('indice'); paint();
    panel('<div class="fiche">' + A.portrait(cur.sus[i], i) + '<div><h2>' + U(cur.sol.truth[i] ? 'hintY' : 'hintN', { A: cur.sus[i] }) + '</h2></div></div><p>' + T.quote(says(i)) + '</p><p>' + U('hintT') + '</p><button class="bleu" id="p-x">' + U('ok') + '</button>');
    $('p-x').onclick = close;
  }

  /* ---- résultat ---- */
  function link() { return app ? '\n' + STORE : SITE ? '\n' + SITE + T.lang + '/' : ''; }
  function shareText() {
    var d = day(cur.n), s = U('shN', { t: U('title'), n: cur.n + 1 }) + '\n' + cur.title + '\n';
    s += d.err.map(function () { return '🟥'; }).join('') + (d.done === 1 ? '🟩' : '') + d.hints.map(function () { return '💡'; }).join('');
    s += '\n' + (d.done === 1 ? U('shWin', { m: Math.floor(d.t / 60), s: String(d.t % 60).padStart(2, '0') }) : U('shLose'));
    var k = streak(); if (d.live && k > 1) s += '\n' + U('shStreak', { n: k });
    return s;
  }

  function end(fresh) {
    show('fin');
    var d = day(cur.n), c = cur.sol.c, p = cur.sus[c], win = d.done === 1;
    var all = Object.keys(save.days).map(function (k) { return save.days[k]; }).filter(function (x) { return x.done; });
    var won = all.filter(function (x) { return x.done === 1; }), pure = won.filter(function (x) { return !x.err.length && !x.hints.length; });
    var ex = cur.sus.map(function (q, i) { return i; }).filter(function (i) { return i !== c && !cur.sol.truth[i]; });
    var next = cur.n !== today() && !done(today());
    $('fin').innerHTML = '<div class="haut"><div style="display:grid;gap:10px"><span class="cachet' + (win ? ' ok' : '') + '">' + rank(d) + '</span><h2>' + U(win ? 'was' : 'wasL', { A: p }) + '</h2><button class="rouge part" style="justify-self:start">' + U('share') + '</button><p style="font-size:19px">' + T.story(cur.fin, p) + '</p>' +
      ex.map(function (i, k) { return '<p>' + T.story(TEXT.x[(cur.n * 3 + k) % TEXT.x.length], cur.sus[i]) + '</p>'; }).join('') + '</div><div class="cadre vedette">' + A.star(p, c, cur.bg, cur.season) + '</div></div>' +
      '<div class="bas"><div style="display:grid;gap:14px"><div class="bloc"><h3>' + U('score') + '</h3><p class="score" id="score">' + shareText() + '</p><button class="rouge part" id="b-part">' + U('share') + '</button><button class="blanc bord" id="f-inv">' + U('invite') + '</button></div>' +
      '<div class="bloc"><h3>' + U('next') + '</h3><p class="gros" id="rebours"></p><p>' + U('nextT') + '</p><button class="bleu" id="b-prev"' + (today() < 1 ? ' hidden' : '') + '>' + U(next ? 'playDaily' : 'other') + '</button><button class="blanc bord" id="b-home">' + U('home') + '</button></div>' +
      '<div class="bloc"><h3>' + U('book') + '</h3><div class="stats"><p><b>' + all.length + '</b><span>' + U('s1') + '</span></p><p><b>' + won.length + '</b><span>' + U('s2') + '</span></p><p><b>' + pure.length + '</b><span>' + U('s3') + '</span></p><p><b>' + streak() + '</b><span>' + U('s4') + '</span></p></div></div></div>' +
      '<div class="bloc"><h3>' + U('sol') + '</h3><p>' + rule(cur) + ' ' + U('solT') + '</p>' + cur.sus.map(function (q, i) {
        return '<div class="preuve">' + A.portrait(q, i) + '<p><b class="' + (cur.sol.truth[i] ? 'v' : 'm') + '">' + U(cur.sol.truth[i] ? 'toldY' : 'toldN', { A: q }) + '</b> ' + T.quote(says(i)) + '<br>' + (i === c ? U('itIs', { A: q }) : U('itWere', { A: q }) + T.why(L.why(cur.sus, cur.st, i), cur.m, q)) + '</p></div>';
      }).join('') + '</div></div>';
    $('fin').querySelectorAll('.part').forEach(function (b) { b.onclick = share; }); $('f-inv').onclick = invite;
    $('b-home').onclick = home;
    $('b-prev').onclick = function () { if (next) open(today()); else days(); };
    var cd = function () { var n = new Date(), m = new Date(n.getFullYear(), n.getMonth(), n.getDate() + 1), s = Math.max(0, Math.round((m - n) / 1000)), z = function (x) { return String(x).padStart(2, '0'); }; $('rebours').textContent = z(Math.floor(s / 3600)) + ':' + z(Math.floor(s / 60) % 60) + ':' + z(s % 60); };
    cd(); tick = setInterval(cd, 1000);
    if (fresh) $('fin').querySelector('h2').scrollIntoView({ block: 'nearest' });
    if (fresh) after(won.length);
  }
  function share() { send(this, shareText() + link(), 'share', 'copied', 'score'); }
  function invite() { sound('clic'); send(this, U('inviteT', { t: U('title') }) + link(), 'invite', 'invited', 'invite'); }
  /* Feuille de partage du téléphone, sinon copie ; si la copie est refusée, le texte est affiché et sélectionné. */
  function send(b, t, label, copied, type) {
    var was = b.innerHTML, copy = function () {
      var ko = function () {
        panel('<h2>' + U(label) + '</h2><p class="score" id="p-txt">' + t + '</p><button class="gris" id="p-x">' + U('close') + '</button>'); $('p-x').onclick = close;
        var r = document.createRange(), s = getSelection(); r.selectNodeContents($('p-txt')); s.removeAllRanges(); s.addRange(r);
      };
      try { navigator.clipboard.writeText(t).then(function () { b.textContent = U(copied); setTimeout(function () { b.innerHTML = was; }, 2500); }, ko); } catch (e) { ko(); }
    };
    track('share', { content_type: type, item_id: type === 'score' ? 'case' : 'game', method: app ? 'android' : 'web' });
    if (app) Portal.share(t, U(label));
    else if (navigator.share && matchMedia('(pointer:coarse)').matches) navigator.share({ text: t }).catch(function (e) { if (e.name !== 'AbortError') copy(); });
    else copy();
  }

  function days() {
    var h = '<h2>' + U('all') + '</h2><p>' + U('allT') + '</p><div class="jours">';
    for (var n = today(); n >= Math.max(0, today() - 90); n--) {
      var d = save.days[n], s = !d ? U('todo') : d.done === 1 ? '<span class="g">' + U('done') + '</span>' : d.done ? '<span class="p">' + U('failed') + '</span>' : U('going');
      h += '<button data-n="' + n + '"><b>' + (n + 1) + '</b><span>' + TEXT.c[n % Z.length][0] + '<small>' + (n === today() ? U('today') : longDate(n)) + ', ' + U('susp', { n: Z[n % Z.length].p.length }) + '</small></span><em>' + s + '</em></button>';
    }
    panel(h + '</div><button class="gris" id="p-x">' + U('close') + '</button>');
    $('panneau').querySelectorAll('.jours button').forEach(function (b) { b.onclick = function () { close(); sound('clic'); open(+b.dataset.n); }; });
    $('p-x').onclick = close;
  }
  function help() {
    save.vu = 1; store();
    panel('<h2>' + U('how') + '</h2>' + ['h1', 'h2', 'h3', 'h4', 'h5'].map(function (k, i) { return '<div class="pas"><b>' + (i + 1) + '</b><p>' + U(k) + '</p></div>'; }).join('') + '<p>' + U('h6') + '</p><button class="rouge" id="p-x">' + U('start') + '</button>');
    $('p-x').onclick = close;
  }

  /* ---- réglages ---- */
  function hour(h) { return new Date(2026, 0, 1, h).toLocaleTimeString(T.locale, { hour: 'numeric', minute: '2-digit' }); }
  function settings(msg) {
    var policy = '<a href="' + PRIVACY + (T.lang === 'en' ? '' : T.lang + '/') + '">' + U('privacy') + '</a>';
    var h = '<h2>' + U('reglages') + '</h2><button class="bleu" id="r-inv">' + U('invite') + '</button><label class="regl"><b>' + U('lang') + '</b><select id="r-lang">' + I.LANGS.map(function (l) { return '<option value="' + l[0] + '"' + (l[0] === T.lang ? ' selected' : '') + '>' + l[1] + '</option>'; }).join('') + '</select></label>' +
      '<button class="gris" id="r-son">' + U(save.muet ? 'son1' : 'son0') + '</button>' + (Portal.hasStats() ? '<button class="gris" id="r-stat">' + U(save.stats ? 'statsOn' : 'statsOff') + '</button>' : '');
    if (app) {
      h += '<div class="regl"><label for="r-rap"><b>' + U('remind') + '</b></label><select id="r-rap"><option value="-1">' + U('remindOff') + '</option>';
      for (var i = 6; i <= 22; i++) h += '<option value="' + i + '"' + (save.rappel === i ? ' selected' : '') + '>' + hour(i) + '</option>';
      h += '</select><p>' + (msg === 'rappel' ? '<strong class="p">' + U('remindNo') + '</strong>' : U('remindT')) + '</p></div>' +
        '<div class="regl"><b>' + U('ads') + '</b>' + (Portal.noAds ? '<p>' + U('owned') + '</p>' : '<p>' + (msg && msg !== 'rappel' ? '<strong>' + U(msg) + '</strong>' : U('adsT')) + '</p>' + (Portal.price ? '<button class="bleu" id="r-achat">' + U('buy', { p: Portal.price }) + '</button>' : '<p>' + U('noPrice') + '</p>')) + '</div>' +
        '<p class="liens">' + (Portal.hasConsent() ? '<button id="r-cons">' + U('consent') + '</button>' : '') + policy + '</p>';
    } else if (Portal.hasStats()) h += '<p class="liens">' + policy + '</p>';
    panel(h + '<button class="rouge" id="p-x">' + U('close') + '</button>'); $('panneau').dataset.p = 'reglages';
    $('p-x').onclick = close;
    $('r-lang').onchange = function () { var l = this.value; setLang(l).then(function () { save.lang = l; store(); remind(); if (window.ENIGME_LANG) { window.ENIGME_LANG = l; history.replaceState(null, '', new URL(SITE).pathname + l + '/'); } clearInterval(tick); open(cur.n, !$('accueil').hidden); settings(); }); };
    $('r-inv').onclick = invite;
    $('r-son').onclick = function () { save.muet = save.muet ? 0 : 1; store(); this.textContent = U(save.muet ? 'son1' : 'son0'); sound('clic'); };
    if ($('r-stat')) $('r-stat').onclick = function () { save.stats = save.stats ? 0 : 1; store(); Portal.allowStats(!!save.stats); this.textContent = U(save.stats ? 'statsOn' : 'statsOff'); };
    if (!app) return;
    $('r-rap').onchange = function () { setReminder(+this.value).then(function (ok) { settings(ok ? '' : 'rappel'); }); };
    if ($('r-achat')) $('r-achat').onclick = function () { track('remove_ads_tap'); Portal.buy(); };
    if ($('r-cons')) $('r-cons').onclick = function () { Portal.consent(); };
  }
  function inSettings() { return !$('voile').hidden && $('r-lang'); }

  /* ---- rappel quotidien (app) ---- */
  /* Le téléphone reçoit les titres des 30 prochains jours. Rien pour un jour déjà résolu, ni après 30 jours sans ouvrir le jeu. */
  function remind() {
    if (!app) return;
    var o = { hour: save.rappel >= 0 ? save.rappel : -1, title: U('note'), days: {} };
    for (var n = today(), i = 0; i < 30; i++, n++) if (!done(n)) { var d = dateOf(n), z = function (x) { return String(x).padStart(2, '0'); }; o.days[d.getFullYear() + '-' + z(d.getMonth() + 1) + '-' + z(d.getDate())] = TEXT.c[(n % Z.length + Z.length) % Z.length][0]; }
    Portal.remind(o);
  }
  function setReminder(h) {
    if (h < 0) { save.rappel = -1; store(); remind(); track('reminder', { hour: -1 }); return Promise.resolve(true); }
    return Portal.askNotify().then(function (ok) { save.rappel = ok ? h : -1; store(); remind(); track('reminder', { hour: save.rappel }); return ok; });
  }
  /* Après une enquête (app) : proposer le rappel une fois, puis parfois la fenêtre d'avis de Google. */
  function after(won) {
    if (!app) return;
    if (save.rappel === undefined) {
      panel('<h2>' + U('remindAsk') + '</h2><p>' + U('remindT') + '</p><button class="rouge" id="p-ok">' + U('remindYes', { h: hour(9) }) + '</button><button class="gris" id="p-x">' + U('later') + '</button>', function () { if (save.rappel === undefined) { save.rappel = -1; store(); } });
      $('p-x').onclick = close;
      $('p-ok').onclick = function () { save.rappel = 9; close(); setReminder(9).then(function (ok) { if (!ok) settings('rappel'); }); };
    } else if (day(cur.n).done === 1 && won >= 4 && won - (save.avis || -20) >= 20) { save.avis = won; store(); track('review_prompt'); Portal.review(); }
  }

  $('titre').onclick = function () { if (!$('jeu').hidden) store(); home(); };
  $('b-aide').onclick = help; $('b-jours').onclick = days; $('b-regl').onclick = function () { settings(); };
  var shown = today();
  function wake() {
    // le jour a changé : on ne coupe pas une enquête en cours
    if (cur && today() !== shown && $('jeu').hidden) { shown = today(); onClose = null; close(); home(); }
    remind();
  }
  document.addEventListener('visibilitychange', function () { if (document.hidden) store(); else if (T) wake(); });
  Portal.onResume = function () { if (T) wake(); };
  Portal.onShop = function () { if (inSettings()) settings(); if (cur && !$('jeu').hidden) paint(); };
  Portal.onBought = function (r) { track('remove_ads_result', { result: r }); var m = { pending: 'pending', error: 'buyErr' }[r]; if (m && inSettings()) settings(m); };
  /* Touche retour d'Android : vrai si le jeu s'en est servi. */
  Portal.back = function () {
    if (!$('voile').hidden) { close(); return true; }
    if (!$('jeu').hidden) { store(); open(cur.n); return true; }
    if (cur && (cur.n !== today() || !$('fin').hidden)) { home(); return true; }
    return false;
  };
  Portal.init().then(function () {
    app = Portal.name === 'android';
    try { var s = JSON.parse(Portal.getItem(KEY)); if (s && s.days) save = s; } catch (e) { /* carnet neuf */ }
    if (save.v !== 2) { // la première version commençait six jours plus tôt
      var o = save.days; save.days = {}; save.v = 2;
      Object.keys(o).forEach(function (k) { if (k >= 6) save.days[k - 6] = o[k]; });
    }
    return setLang(window.ENIGME_LANG || save.lang || guess()).catch(function () { return setLang('fr'); });
  }).then(function () { open(Math.max(0, today()), true); remind(); if (app) Portal.askShop();
    if (!Portal.hasStats()) return;
    if (save.stats === undefined && !Portal.mustAsk()) { save.stats = 1; store(); }
    Portal.allowStats(!!save.stats); if (save.stats === undefined) askStats();
  });
  window.__enigme = { open: open, today: today, load: load, setLang: setLang, get T() { return T; }, get cur() { return cur; }, get save() { return save; } };
})();
