/* Portal adapter: wraps the CrazyGames HTML5 SDK v3 and falls back to a
   no-op implementation (itch.io, local file, SDK blocked...).
   The game only talks to `Portal`, so adding Poki / GameDistribution later
   means writing another adapter with the same methods. */
(function () {
  'use strict';

  function safe(fn, fallback) {
    try { return fn(); } catch (e) { return fallback; }
  }

  function timeout(ms) {
    return new Promise(function (resolve) { setTimeout(resolve, ms, 'timeout'); });
  }

  var Portal = {
    name: 'none',
    sdk: null,
    adsAvailable: false,

    init: function () {
      var self = this;
      var CG = window.CrazyGames && window.CrazyGames.SDK;
      if (!CG) return Promise.resolve();
      var p = Promise.resolve()
        .then(function () { return CG.init(); })
        .then(function () {
          if (CG.environment === 'crazygames' || CG.environment === 'local') {
            self.name = 'crazygames';
            self.sdk = CG;
            self.adsAvailable = CG.environment === 'crazygames';
          }
        })
        .catch(function () { /* stay in 'none' mode */ });
      return Promise.race([p, timeout(4000)]);
    },

    locale: function () {
      var l = this.sdk && safe(function () { return Portal.sdk.user.systemInfo.locale; });
      return (l || navigator.language || 'en').toLowerCase();
    },

    loadingStart: function () { var s = this.sdk; s && safe(function () { s.game.loadingStart(); }); },
    loadingStop: function () { var s = this.sdk; s && safe(function () { s.game.loadingStop(); }); },
    gameplayStart: function () { var s = this.sdk; s && safe(function () { s.game.gameplayStart(); }); },
    gameplayStop: function () { var s = this.sdk; s && safe(function () { s.game.gameplayStop(); }); },
    happytime: function () { var s = this.sdk; s && safe(function () { s.game.happytime(); }); },

    /* type: 'midgame' | 'rewarded'. Resolves true if the ad played to the end.
       onStart is called when the ad actually starts (mute audio there). */
    requestAd: function (type, onStart) {
      var s = this.sdk;
      if (!s) return Promise.resolve(false);
      return new Promise(function (resolve) {
        var done = false;
        function finish(v) { if (!done) { done = true; resolve(v); } }
        var ok = safe(function () {
          s.ad.requestAd(type, {
            adStarted: function () { onStart && onStart(); },
            adFinished: function () { finish(true); },
            adError: function () { finish(false); }
          });
          return true;
        }, false);
        if (!ok) finish(false);
      });
    },

    /* Calls cb(muteAudio) now and whenever the portal's audio setting changes. */
    onAudioSetting: function (cb) {
      var s = this.sdk;
      if (!s) return;
      safe(function () { cb(!!(s.game.settings && s.game.settings.muteAudio)); });
      safe(function () { s.game.addSettingsChangeListener(function (st) { cb(!!(st && st.muteAudio)); }); });
    },

    getItem: function (key) {
      var s = this.sdk;
      var v = s && safe(function () { return s.data.getItem(key); }, null);
      if (v === null || v === undefined) v = safe(function () { return localStorage.getItem(key); }, null);
      return v;
    },

    setItem: function (key, value) {
      var s = this.sdk;
      value = String(value);
      s && safe(function () { s.data.setItem(key, value); });
      safe(function () { localStorage.setItem(key, value); });
    }
  };

  window.Portal = Portal;
})();
