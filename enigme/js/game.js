(function () {
  'use strict';
  var L = window.Logic, S = window.Stories, Z = window.Puzzles, A = window.Art, Portal = window.Portal;
  var KEY = 'enigme-du-jour.1', TRIES = 2, HINTS = 2;
  var SHARE_URL = window.ENIGME_URL || ''; // posée par la version du site (tools/site.py)
  var $ = function (id) { return document.getElementById(id); };
  var save = { days: {}, vu: 0, muet: 0 }, cur = null, sel = -1, tick = 0;

  /* ---- jours ---- */
  function today() {
    var d = new Date();
    return Math.round((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - Date.UTC(S.START[0], S.START[1], S.START[2])) / 864e5);
  }
  function dateOf(n) { return new Date(S.START[0], S.START[1], S.START[2] + n); }
  function longDate(n) { var t = dateOf(n).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' }); return t[0].toUpperCase() + t.slice(1); }
  function load(n) {
    var k = (n % Z.length + Z.length) % Z.length, z = Z[k], c = S.CASES[k], light = S.light(dateOf(k)) ? 1 : 0;
    var sus = z.p.map(function (a) { return Object.assign({ light: light, id: a[0], hat: a[1], glasses: a[2], scarf: a[3], coat: a[4], item: a[5] }, S.CAST[a[0]]); });
    return { n: n, title: c[0], bg: c[1], season: S.season(dateOf(n)), intro: c[2], fin: c[3], sus: sus, st: z.s, m: z.m, sol: L.solutions(sus, z.s, z.m)[0] };
  }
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
  function drawSound() {
    $('b-son').innerHTML = '<svg viewBox="0 0 24 24"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z"/>' + (save.muet ? '<path d="M16 9.500l5 5M21 9.500l-5 5"/>' : '<path d="M15.500 9a4.500 4.500 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/>') + '</svg>';
    $('b-son').setAttribute('aria-label', save.muet ? 'Remettre le son' : 'Couper le son');
  }

  /* ---- écrans ---- */
  function show(id) { ['accueil', 'jeu', 'fin'].forEach(function (x) { $(x).hidden = x !== id; }); clearInterval(tick); scrollTo(0, 0); }
  function rule(c) { return L.NUM[c.m][0].toUpperCase() + L.NUM[c.m].slice(1) + ' personnes mentent, dont le coupable.'; }

  function open(n) {
    if (cur && !$('jeu').hidden) Portal.gameplayStop();
    cur = load(n); sel = -1;
    var d = save.days[n];
    if (d && d.done) return end(false);
    show('accueil');
    $('accueil').innerHTML = '<div class="cadre">' + A.photo(cur.sus, cur.bg, cur.season) + '</div><div class="txt">' +
      '<p class="date">' + longDate(n) + ', enquête n° ' + (n + 1) + '</p><h2>' + cur.title + '</h2><p>' + cur.intro + '</p><p class="regle">' + rule(cur) + '</p>' +
      '<div class="rang"><button class="rouge" id="b-go">' + (d ? 'Reprendre l’enquête' : 'Mener l’enquête') + '</button>' + (n !== today() ? '<button class="blanc" id="b-auj">Enquête du jour</button>' : '') + '</div></div>';
    $('accueil').querySelectorAll('.who').forEach(function (g) { g.removeAttribute('tabindex'); g.removeAttribute('role'); g.style.cursor = 'default'; });
    $('b-go').onclick = function () { sound('clic'); play(); if (!save.vu) help(); };
    if ($('b-auj')) $('b-auj').onclick = function () { open(today()); };
  }

  function play() {
    var d = day(cur.n); store(); show('jeu'); Portal.gameplayStart();
    $('jeu').innerHTML = '<div class="gauche"><div class="tete"><h2>' + cur.title + '</h2><p>' + cur.intro + '</p></div><div class="cadre" id="photo">' + A.photo(cur.sus, cur.bg, cur.season) + '</div>' +
      '<div class="barre"><button class="blanc" id="b-ind"></button><button class="rouge" id="b-acc"></button></div></div>' +
      '<div class="droite"><p class="compte" style="margin-bottom:10px"><span>' + rule(cur) + '</span><b id="nb"></b></p><ol>' + cur.sus.map(function (p, i) {
        return '<li class="temoin" data-i="' + i + '"><button class="pt" aria-label="Fiche : ' + p.name + '">' + A.portrait(p, i) + '</button><div><p class="nom">' + p.name + ' <span>' + p.job + '</span></p><q>' + L.say(cur.st[i], i, cur.sus) + '</q></div><div class="choix"></div></li>';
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
      c.innerHTML = sure ? '<span class="sur ' + m + '">' + (m === 'v' ? 'Dit vrai, c’est vérifié' : 'Ment, c’est vérifié') + '</span>'
        : '<button data-m="v" aria-pressed="' + (m === 'v') + '">Dit vrai</button><button data-m="m" aria-pressed="' + (m === 'm') + '">Ment</button>';
      c.querySelectorAll('button').forEach(function (b) { b.onclick = function () { var x = b.dataset.m; if (d.marks[i] === x) delete d.marks[i]; else d.marks[i] = x; sound('note'); store(); paint(); }; });
    });
    $('nb').textContent = 'Menteurs : ' + k + '/' + cur.m;
    $('b-ind').textContent = d.hints.length < HINTS ? 'Indice (' + (HINTS - d.hints.length) + ')' : 'Plus d’indice';
    $('b-ind').disabled = d.hints.length >= HINTS;
    $('b-acc').textContent = d.err.length ? 'Accuser (dernier essai)' : 'Accuser';
  }

  /* ---- panneaux ---- */
  var back;
  function panel(html) { if ($('voile').hidden) back = document.activeElement; $('panneau').innerHTML = html; $('voile').hidden = false; $('panneau').scrollTop = 0; $('panneau').focus({ preventScroll: true }); }
  function close() { $('voile').hidden = true; if (back && back.isConnected) back.focus({ preventScroll: true }); if (sel >= 0) { sel = -1; if (!$('jeu').hidden) paint(); } }
  $('voile').onclick = function (e) { if (e.target === $('voile')) close(); };
  addEventListener('keydown', function (e) {
    if ($('voile').hidden) return;
    if (e.key === 'Escape') close();
    if (e.key === 'Tab') { var f = $('panneau').querySelectorAll('button:not(:disabled)'), a = document.activeElement; if (!f.length) return; if (e.shiftKey ? a === f[0] || a === $('panneau') : a === f[f.length - 1]) { e.preventDefault(); f[e.shiftKey ? f.length - 1 : 0].focus(); } }
  });

  function signs(p) {
    var a = [p.hat ? L.TRAITS[p.hat][0].replace('porte ', '') : 'tête nue', p.light ? L.TRAITS['v' + p.coat][2] : 'manteau ' + p.coat];
    if (p.glasses) a.push('lunettes'); if (p.scarf) a.push(p.scarf === 2 ? 'nœud papillon' : 'écharpe'); if (p.moustache) a.push('moustache'); if (p.item) a.push('une ' + p.item);
    return a.join(', ').replace('une livre', 'un livre');
  }
  function card(i) {
    var p = cur.sus[i], d = day(cur.n), off = d.out.indexOf(i) >= 0, no = d.err.indexOf(i) >= 0;
    sel = i; paint(); sound('clic');
    var t = signs(p);
    panel('<div class="fiche">' + A.portrait(p, i) + '<div><h2>' + p.name + '</h2><p>' + p.job[0].toUpperCase() + p.job.slice(1) + '</p><p>' + t[0].toUpperCase() + t.slice(1) + '. Au ' + (L.rowOf(i, cur.sus.length) ? 'premier rang' : 'rang du fond') + '.</p></div></div>' +
      '<p style="font-size:20px">«\u00a0' + L.say(cur.st[i], i, cur.sus) + '\u00a0»</p>' +
      '<div class="actions">' + (no ? '<p>Vous l’avez déjà accusé' + (p.f ? 'e' : '') + ' à tort.</p>' : '<button class="gris" id="p-out">' + (off ? 'Remettre parmi les suspects' : 'Écarter des suspects') + '</button><button class="rouge" id="p-acc">Accuser ' + p.name + '</button>') + '</div><button class="gris" id="p-x">Fermer</button>');
    if (!no) {
      $('p-out').onclick = function () { if (off) d.out.splice(d.out.indexOf(i), 1); else d.out.push(i); store(); sound('note'); close(); };
      $('p-acc').onclick = function () { accuse(i); };
    }
    $('p-x').onclick = close;
  }

  function accuse(i) {
    var d = day(cur.n);
    panel('<h2>Qui a fait le coup ?</h2><p>' + (d.err.length ? 'C’est votre dernier essai.' : 'Vous avez droit à une seule erreur.') + '</p><div class="suspects">' + cur.sus.map(function (p, j) {
      return '<button data-i="' + j + '" class="' + (d.out.indexOf(j) >= 0 ? 'hors' : '') + '" aria-pressed="' + (i === j) + '"' + (d.err.indexOf(j) >= 0 ? ' disabled' : '') + '>' + A.portrait(p, j) + p.name + '</button>';
    }).join('') + '</div><div class="actions"><button class="gris" id="p-x">Réfléchir encore</button><button class="rouge" id="p-ok"' + (i < 0 ? ' disabled' : '') + '>' + (i < 0 ? 'Choisissez un suspect' : 'Accuser ' + cur.sus[i].name) + '</button></div>');
    $('panneau').querySelectorAll('.suspects button').forEach(function (b) {
      b.onclick = function () { i = +b.dataset.i; sound('clic'); $('panneau').querySelectorAll('.suspects button').forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); $('p-ok').disabled = false; $('p-ok').textContent = 'Accuser ' + cur.sus[i].name; };
    });
    $('p-x').onclick = close;
    $('p-ok').onclick = function () { verdict(i); };
  }

  function verdict(i) {
    var d = day(cur.n), p = cur.sus[i]; close();
    if (i === cur.sol.c) d.done = 1; else { d.err.push(i); if (d.out.indexOf(i) < 0) d.out.push(i); if (d.err.length >= TRIES) d.done = 2; }
    if (d.live && cur.n !== today()) d.live = 0;
    store(); sound(d.done === 1 ? 'oui' : 'non');
    if (d.done) { Portal.gameplayStop(); if (d.done === 1) Portal.happytime(); return end(true); }
    paint();
    var w = L.why(cur.sus, cur.st, cur.m, i);
    panel('<h2 class="rate">Ce n’est pas ' + p.name + '</h2><p>Si ' + p.name + ' avait fait le coup, ' + w + '</p><p>Il vous reste un essai.</p><button class="rouge" id="p-x">Reprendre l’enquête</button>');
    $('p-x').onclick = close;
  }

  function hint() {
    var d = day(cur.n), free = cur.sus.map(function (_, i) { return i; }).filter(function (i) { return d.hints.indexOf(i) < 0; });
    // d'abord un témoin mal jugé, puis un témoin pas encore jugé ; jamais le coupable si on peut l'éviter
    var rank = function (i) { var m = d.marks[i], t = cur.sol.truth[i] ? 'v' : 'm'; return (i === cur.sol.c ? 10 : 0) + (m && m !== t ? 0 : !m ? 1 : 2) + (cur.sol.truth[i] ? .5 : 0); };
    free.sort(function (a, b) { return rank(a) - rank(b); });
    var i = free[0]; d.hints.push(i); delete d.marks[i]; store(); sound('indice'); paint();
    panel('<div class="fiche">' + A.portrait(cur.sus[i], i) + '<div><h2>' + cur.sus[i].name + (cur.sol.truth[i] ? ' dit vrai' : ' ment') + '</h2></div></div><p>«\u00a0' + L.say(cur.st[i], i, cur.sus) + '\u00a0»</p><p>C’est vérifié, vous pouvez vous appuyer dessus. L’indice sera visible dans votre score.</p><button class="bleu" id="p-x">Compris</button>');
    $('p-x').onclick = close;
  }

  /* ---- résultat ---- */
  function clock(t) { return Math.floor(t / 60) + '\u00a0min\u00a0' + String(t % 60).padStart(2, '0'); }
  function shareText() {
    var d = day(cur.n), s = 'L’Énigme du Jour n° ' + (cur.n + 1) + '\n' + cur.title + '\n';
    s += d.err.map(function () { return '🟥'; }).join('') + (d.done === 1 ? '🟩' : '') + d.hints.map(function () { return '💡'; }).join('');
    s += '\n' + (d.done === 1 ? 'Coupable démasqué en ' + clock(d.t) : 'Le coupable court encore');
    var k = streak(); if (d.live && k > 1) s += '\nSérie : ' + k + ' jours';
    return s + (SHARE_URL ? '\n' + SHARE_URL : '');
  }
  function fill(t, p) { return t.replace(/\{N\}/g, p.name).replace(/qu’\{il\}/g, p.f ? 'qu’elle' : 'qu’il').replace(/\{il\}/g, p.f ? 'elle' : 'il').replace(/\{Il\}/g, p.f ? 'Elle' : 'Il').replace(/\{e\}/g, p.f ? 'e' : '').replace(/\{le\}/g, p.f ? 'le' : ''); }

  function end(fresh) {
    show('fin');
    var d = day(cur.n), c = cur.sol.c, p = cur.sus[c], win = d.done === 1;
    var all = Object.keys(save.days).map(function (k) { return save.days[k]; }).filter(function (x) { return x.done; });
    var won = all.filter(function (x) { return x.done === 1; }), pure = won.filter(function (x) { return !x.err.length && !x.hints.length; });
    var ex = cur.sus.map(function (q, i) { return i; }).filter(function (i) { return i !== c && !cur.sol.truth[i]; });
    var rank = !win ? 'Affaire non résolue' : !d.err.length && !d.hints.length ? 'Sans faute' : 'Affaire résolue';
    $('fin').innerHTML = '<div class="haut"><div style="display:grid;gap:10px"><span class="cachet' + (win ? ' ok' : '') + '">' + rank + '</span><h2>' + (win ? 'C’était bien ' : 'C’était ') + p.name + '</h2><p style="font-size:19px">' + fill(cur.fin, p) + '</p>' +
      ex.map(function (i, k) { return '<p>' + fill(S.EXCUSES[(cur.n * 3 + k) % S.EXCUSES.length], cur.sus[i]) + '</p>'; }).join('') + '</div><div class="cadre vedette">' + A.star(p, c, cur.bg, cur.season) + '</div></div>' +
      '<div class="bas"><div style="display:grid;gap:14px"><div class="bloc"><h3>Votre score</h3><p class="score" id="score">' + shareText() + '</p><button class="rouge" id="b-part">Partager mon score</button></div>' +
      '<div class="bloc"><h3>Prochaine enquête</h3><p class="gros" id="rebours"></p><p>Une nouvelle affaire arrive chaque jour à minuit. Elles sont courtes le lundi et corsées le dimanche.</p><button class="bleu" id="b-prev"' + (today() < 1 ? ' hidden' : '') + '>' + (cur.n !== today() && !(save.days[today()] || {}).done ? 'Jouer l’enquête du jour' : 'Rattraper une autre enquête') + '</button></div>' +
      '<div class="bloc"><h3>Votre carnet</h3><div class="stats"><p><b>' + all.length + '</b><span>enquêtes</span></p><p><b>' + won.length + '</b><span>résolues</span></p><p><b>' + pure.length + '</b><span>sans faute</span></p><p><b>' + streak() + '</b><span>jours de suite</span></p></div></div></div>' +
      '<div class="bloc"><h3>La solution</h3><p>' + rule(cur) + ' Une seule hypothèse tient debout.</p>' + cur.sus.map(function (q, i) {
        return '<div class="preuve">' + A.portrait(q, i) + '<p><b class="' + (cur.sol.truth[i] ? 'v' : 'm') + '">' + q.name + (cur.sol.truth[i] ? ' disait vrai' : ' mentait') + '.</b> «\u00a0' + L.say(cur.st[i], i, cur.sus) + '\u00a0»<br>' + (i === c ? 'Avec ' + q.name + ' comme coupable, le compte est bon.' : 'Si c’était ' + q.name + ', ' + L.why(cur.sus, cur.st, cur.m, i)) + '</p></div>';
      }).join('') + '</div></div>';
    $('b-part').onclick = share;
    $('b-prev').onclick = function () { if (cur.n !== today() && !(save.days[today()] || {}).done) open(today()); else days(); };
    var cd = function () { var n = new Date(), m = new Date(n.getFullYear(), n.getMonth(), n.getDate() + 1), s = Math.max(0, Math.round((m - n) / 1000)), z = function (x) { return String(x).padStart(2, '0'); }; $('rebours').textContent = z(Math.floor(s / 3600)) + ':' + z(Math.floor(s / 60) % 60) + ':' + z(s % 60); };
    cd(); tick = setInterval(cd, 1000);
    if (fresh) $('fin').querySelector('h2').scrollIntoView({ block: 'nearest' });
  }
  function share() {
    var t = shareText(), b = $('b-part');
    var said = function (x) { b.textContent = x; setTimeout(function () { b.textContent = 'Partager mon score'; }, 2500); };
    var copy = function () {
      var ko = function () { var r = document.createRange(); r.selectNodeContents($('score')); var s = getSelection(); s.removeAllRanges(); s.addRange(r); said('Score sélectionné, à copier'); };
      try { navigator.clipboard.writeText(t).then(function () { said('Score copié'); }, ko); } catch (e) { ko(); }
    };
    if (navigator.share && matchMedia('(pointer:coarse)').matches) navigator.share({ text: t }).catch(function (e) { if (e.name !== 'AbortError') copy(); });
    else copy();
  }

  function days() {
    var h = '<h2>Toutes les enquêtes</h2><p>Seule l’enquête du jour compte pour votre série.</p><div class="jours">';
    for (var n = today(); n >= Math.max(0, today() - 90); n--) {
      var d = save.days[n], s = !d ? 'À résoudre' : d.done === 1 ? '<span class="g">Résolue</span>' : d.done ? '<span class="p">Ratée</span>' : 'En cours';
      h += '<button data-n="' + n + '"><b>' + (n + 1) + '</b><span>' + S.CASES[n % Z.length][0] + '<small>' + (n === today() ? 'Aujourd’hui' : longDate(n)) + ', ' + Z[n % Z.length].p.length + ' suspects</small></span><em>' + s + '</em></button>';
    }
    panel(h + '</div><button class="gris" id="p-x">Fermer</button>');
    $('panneau').querySelectorAll('.jours button').forEach(function (b) { b.onclick = function () { close(); sound('clic'); open(+b.dataset.n); }; });
    $('p-x').onclick = close;
  }
  function help() {
    save.vu = 1; store();
    panel('<h2>Comment mener l’enquête</h2>' + [
      'Chaque habitant de la photo fait une déclaration. On vous dit combien de personnes mentent.',
      '<strong>Le coupable ment toujours.</strong> Les autres menteurs sont innocents, ils ont juste quelque chose à cacher.',
      'Regardez bien la photo : chapeaux, lunettes, écharpes, manteaux, objets et places comptent.',
      'Notez qui dit vrai et qui ment. Touchez une personne pour l’écarter des suspects.',
      'Accusez quand vous êtes sûr de vous. Vous avez droit à une seule erreur.'
    ].map(function (t, i) { return '<div class="pas"><b>' + (i + 1) + '</b><p>' + t + '</p></div>'; }).join('') + '<p>Pour vous lancer : imaginez que l’un des suspects est coupable, puis comptez les mensonges. Si le compte n’y est pas, ce n’est pas lui.</p><button class="rouge" id="p-x">C’est parti</button>');
    $('p-x').onclick = close;
  }

  $('b-aide').onclick = help; $('b-jours').onclick = days;
  $('b-son').onclick = function () { save.muet = save.muet ? 0 : 1; store(); drawSound(); sound('clic'); };
  var shown = today();
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) { store(); return; }
    // le jour a changé : on ne coupe pas une enquête en cours
    if (today() !== shown && $('jeu').hidden) { shown = today(); close(); open(shown); }
  });
  Portal.init().then(function () {
    try { var s = JSON.parse(Portal.getItem(KEY)); if (s && s.days) save = s; } catch (e) { /* carnet neuf */ }
    if (save.v !== 2) { // la première version commençait six jours plus tôt
      var o = save.days; save.days = {}; save.v = 2;
      Object.keys(o).forEach(function (k) { if (k >= 6) save.days[k - 6] = o[k]; });
    }
    drawSound(); open(Math.max(0, today()));
  });
  window.__enigme = { open: open, today: today, load: load, get cur() { return cur; }, get save() { return save; } };
})();
