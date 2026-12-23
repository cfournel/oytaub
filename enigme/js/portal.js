/* Adaptateur de plateforme. Le jeu ne parle qu'à `Portal` : application Android (ponts NativeAds et NativeGame,
   voir android/.../MainActivity.java) ou navigateur (aucune publicité). */
(function () {
  'use strict';
  function safe(fn, fallback) { try { return fn(); } catch (e) { return fallback; } }
  function native(fn, fallback) { var n = window.NativeGame; return n ? safe(function () { return fn(n); }, fallback) : fallback; }

  var Portal = {
    name: 'none',
    noAds: false, price: null,          // achat « retirer les publicités »
    nativeAd: function () {},           // appelés par l'app
    onShop: function () {}, onBought: function () {}, onResume: function () {}, reviewed: function () {}, notified: function () {},
    back: function () { return false; },
    shop: function (owned, price) { this.noAds = !!owned; this.price = price || this.price; this.onShop(); },
    bought: function (result) { this.onBought(result); },

    askShop: function () { native(function (n) { n.askShop(); }); },
    buy: function () { native(function (n) { n.buy(); }); },
    share: function (text, title) { native(function (n) { n.share(text, title); }); },
    /* Fenêtre d'avis de Google : elle ne dit jamais ce que la personne a fait. */
    review: function () { native(function (n) { n.review(); }); },
    /* Formulaire de choix publicitaires (Europe) : existe-t-il, et le rouvrir. */
    hasConsent: function () { return native(function (n) { return n.hasConsent(); }, false); },
    consent: function () { native(function (n) { n.consent(); }); },
    /* Rappel quotidien : o = {hour: 0-23 ou -1, title, days: {'2026-12-24': 'titre de l'affaire'}} */
    remind: function (o) { native(function (n) { n.remind(JSON.stringify(o)); }); },
    /* Vrai si les notifications sont permises (Android 13 et plus : demande l'autorisation). */
    askNotify: function () {
      var self = this;
      return new Promise(function (resolve) {
        self.notified = function (ok) { resolve(!!ok); };
        if (native(function (n) { n.askNotify(); return true; }, false) !== true) resolve(false);
      });
    },

    init: function () { if (window.NativeAds) this.name = 'android'; return Promise.resolve(); },
    locale: function () { return (navigator.language || 'en').toLowerCase(); },
    gameplayStart: function () {}, gameplayStop: function () {}, happytime: function () {},

    /* type : 'midgame' (entre deux écrans) ou 'rewarded'. Vrai si la publicité est allée au bout. */
    requestAd: function (type) {
      var self = this;
      if (!window.NativeAds) return Promise.resolve(false);
      return new Promise(function (resolve) {
        self.nativeAd = function (event) { if (event === 'started') return; self.nativeAd = function () {}; resolve(event === 'finished'); };
        window.NativeAds.show(type);
      });
    },
    getItem: function (key) { return safe(function () { return localStorage.getItem(key); }, null); },
    setItem: function (key, value) { safe(function () { localStorage.setItem(key, String(value)); }); }
  };
  window.Portal = Portal;
})();
