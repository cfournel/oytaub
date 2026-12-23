/* Classement entre amis : une seule liste d'amis par joueur, chez Firebase (offre gratuite), sans compte ni e-mail.
   Une fiche `players/{uid}` = pseudo, portrait, temps des derniers jours (r) et amis (f). Règles d'accès : cloud/firestore.rules.
   Une lecture du classement coûte 1 lecture + 1 par ami (50 000 par jour gratuites), d'où le délai entre deux lectures. */
(function () {
  'use strict';
  var P = window.ENIGME_CLOUD || {
    key: 'AIzaSyAbUEEqTFPNzHXDcltnKX5pPoG7VsEhaiY', project: 'daily-enigma-games',
    auth: 'https://identitytoolkit.googleapis.com/v1/accounts:', token: 'https://securetoken.googleapis.com/v1/token', db: 'https://firestore.googleapis.com/v1/'
  };
  var root = 'projects/' + P.project + '/databases/(default)/documents/', idToken = '', until = 0, me = null, keep = function () {};
  var LETTERS = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';

  function call(url, o) {
    var ctl = window.AbortController ? new AbortController() : null, timer = ctl && setTimeout(function () { ctl.abort(); }, 12000);
    return fetch(url, Object.assign({ signal: ctl ? ctl.signal : undefined }, o)).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (j) {
        clearTimeout(timer);
        if (!r.ok) { var e = new Error((j.error && j.error.message) || r.status); e.status = r.status; throw e; }
        return j;
      });
    });
  }
  function post(url, body, head) { return call(url, { method: 'POST', headers: Object.assign({ 'Content-Type': 'application/json' }, head), body: JSON.stringify(body) }); }
  function auth() {
    if (idToken && Date.now() < until) return Promise.resolve();
    if (me.ref) return call(P.token + '?key=' + P.key, { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: 'grant_type=refresh_token&refresh_token=' + encodeURIComponent(me.ref) })
      .then(function (j) { idToken = j.id_token; me.ref = j.refresh_token; until = Date.now() + 3e6; keep(); });
    return post(P.auth + 'signUp?key=' + P.key, { returnSecureToken: true }).then(function (j) { idToken = j.idToken; me.ref = j.refreshToken; me.uid = j.localId; until = Date.now() + 3e6; keep(); });
  }
  function head() { return idToken ? { Authorization: 'Bearer ' + idToken } : {}; }

  /* ---- format de Firestore ---- */
  function enc(v) {
    if (typeof v === 'number') return { integerValue: String(v) };
    if (typeof v === 'string') return { stringValue: v };
    var f = {}; Object.keys(v).forEach(function (k) { f[k] = enc(v[k]); }); return { mapValue: { fields: f } };
  }
  function dec(v) {
    if ('integerValue' in v) return +v.integerValue;
    if ('stringValue' in v) return v.stringValue;
    var o = {}, f = (v.mapValue || v).fields || {}; Object.keys(f).forEach(function (k) { o[k] = dec(f[k]); }); return o;
  }
  function get(path) { return call(P.db + root + path, { headers: head() }).then(dec); }
  function put(path, o, mask, extra) { return Object.assign({ update: { name: root + path, fields: enc(o).mapValue.fields }, updateMask: { fieldPaths: mask } }, extra); }
  function commit(writes) { return post(P.db + root.slice(0, -1) + ':commit', { writes: writes }, head()); }
  function link(uid) { return 'f.`' + uid + '`'; }
  function friend(uid, value) { var f = {}; if (value) f[uid] = value; return { f: f }; }

  /* Un pseudo vient d'un autre joueur : aucun signe qui compte en HTML ou dans les modèles de phrases. */
  function clean(s) { return String(s || '').replace(/[<>&"'`{}|\\\u0000-\u001f\u200b-\u200f\u2028-\u202e]/g, '').replace(/\s+/g, ' ').trim().slice(0, 16); }
  function tidy(d) {
    var r = {}; Object.keys(d.r || {}).forEach(function (k) { var m = /^(\d{1,6}),(\d),(\d),([12])$/.exec(d.r[k]); if (m && /^\d+$/.test(k)) r[k] = [+m[1], +m[2], +m[3], +m[4]]; });
    return { name: clean(d.name) || '?', face: d.face >= 0 && d.face <= 13 ? d.face | 0 : 0, r: r };
  }
  function pack(r) { var o = {}; Object.keys(r).forEach(function (k) { o[k] = r[k].join(','); }); return o; }

  var Friends = {
    on: !!P.key, clean: clean,
    /* `box` : ce que le jeu garde du joueur ({uid, ref, code, name, face, list, at, sent}) ; `save` l'enregistre. */
    use: function (box, save) { me = box; keep = save; },
    ready: function () { return !!(me && me.code); },
    /* Première fois : fiche et code d'invitation. Ensuite : change le pseudo ou le portrait. */
    profile: function (name, face, r) {
      name = clean(name);
      return auth().then(function () {
        if (me.code) return commit([put('players/' + me.uid, { name: name, face: face }, ['name', 'face']), put('invites/' + me.code, { uid: me.uid, name: name, face: face }, ['uid', 'name', 'face'])]);
        var n = new Uint8Array(8), code = ''; crypto.getRandomValues(n); n.forEach(function (x) { code += LETTERS[x % LETTERS.length]; });
        return commit([put('players/' + me.uid, { name: name, face: face, r: pack(r), f: {} }, ['name', 'face', 'r', 'f']), put('invites/' + code, { uid: me.uid, name: name, face: face }, ['uid', 'name', 'face'], { currentDocument: { exists: false } })])
          .then(function () { me.code = code; me.list = []; });
      }).then(function () { me.name = name; me.face = face; keep(); });
    },
    /* Qui invite ? null si le code n'existe pas. */
    who: function (code) {
      return call(P.db + root + 'invites/' + code).then(function (d) { d = dec(d); return Object.assign(tidy(d), { uid: d.uid }); }, function (e) { if (e.status === 404 || e.status === 400) return null; throw e; });
    },
    /* Accepter : chacun entre dans la liste de l'autre, d'un seul coup. */
    accept: function (code, uid) {
      return auth().then(function () { return commit([put('players/' + uid, friend(me.uid, code), [link(me.uid)]), put('players/' + me.uid, friend(uid, 'ami'), [link(uid)])]); }).then(function () { me.at = 0; keep(); });
    },
    remove: function (uid) {
      return auth().then(function () { return commit([put('players/' + me.uid, friend(uid), [link(uid)])]); })
        .then(function () { me.list = (me.list || []).filter(function (p) { return p.uid !== uid; }); keep(); return commit([put('players/' + uid, friend(me.uid), [link(me.uid)], { currentDocument: { exists: true } })]).catch(function () { /* fiche déjà effacée */ }); });
    },
    push: function (r) {
      var s = JSON.stringify(pack(r)); if (!me.code || s === me.sent) return Promise.resolve();
      return auth().then(function () { return commit([put('players/' + me.uid, { r: pack(r) }, ['r'])]); }).then(function () { me.sent = s; keep(); });
    },
    /* Les amis et leurs temps ; `fresh` : ne pas se contenter de la dernière lecture (moins de 5 minutes). */
    load: function (fresh) {
      if (!fresh && me.list && Date.now() - (me.at || 0) < 3e5) return Promise.resolve(me.list);
      return auth().then(function () { return get('players/' + me.uid); }).then(function (d) {
        return Promise.all(Object.keys(d.f || {}).map(function (uid) {
          return get('players/' + uid).then(function (x) { return Object.assign(tidy(x), { uid: uid }); }, function (e) { if (e.status === 403 || e.status === 404) return null; throw e; });
        }));
      }).then(function (l) { me.list = l.filter(Boolean); me.at = Date.now(); keep(); return me.list; });
    },
    /* Tout effacer : chez les amis, la fiche, le code, puis le compte anonyme. */
    leave: function () {
      return auth().then(function () { return get('players/' + me.uid); }).then(function (d) {
        return Promise.all(Object.keys(d.f || {}).map(function (uid) { return commit([put('players/' + uid, friend(me.uid), [link(me.uid)], { currentDocument: { exists: true } })]).catch(function () { }); }));
      }).then(function () { return commit([{ delete: root + 'players/' + me.uid }, { delete: root + 'invites/' + me.code }]); })
        .then(function () { return post(P.auth + 'delete?key=' + P.key, { idToken: idToken }).catch(function () { }); })
        .then(function () { idToken = ''; until = 0; Object.keys(me).forEach(function (k) { delete me[k]; }); keep(); });
    }
  };
  window.Friends = Friends;
})();
