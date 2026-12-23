/* Adaptateur de plateforme. Le jeu ne parle qu'à `Portal` : application Android (ponts NativeAds et NativeGame,
   voir android/.../MainActivity.java) ou navigateur (aucune publicité). */
(function () {
  'use strict';
  function safe(fn, fallback) { try { return fn(); } catch (e) { return fallback; } }
  function native(fn, fallback) { var n = window.NativeGame; return n ? safe(function () { return fn(n); }, fallback) : fallback; }

  /* Site : Google Analytics, dont l'identifiant est posé par tools/site.py. Le script de Google n'est chargé qu'après l'accord. */
  var GA = !window.NativeAds && window.ENIGME_GA, loaded = false;
  function gtag() { if (window.dataLayer) window.dataLayer.push(arguments); }
  function web(yes) {
    window['ga-disable-' + GA] = !yes;
    if (!yes) {
      safe(function () { document.cookie.split(/; */).forEach(function (c) { c = c.split('=')[0]; if (/^_ga/.test(c)) ['', '; domain=' + location.hostname, '; domain=.' + location.hostname].forEach(function (d) { document.cookie = c + '=; max-age=0; path=/' + d; }); }); });
      return;
    }
    if (loaded) return;
    loaded = true; window.dataLayer = window.dataLayer || [];
    gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'granted' });
    gtag('js', new Date());
    gtag('config', GA, { allow_google_signals: false, allow_ad_personalization_signals: false, cookie_expires: 33696000 }); // 13 mois
    var e = document.createElement('script'); e.async = true; e.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA; document.head.appendChild(e);
  }

  var Portal = {
    name: 'none',
    skipped: false,                     // dernière vidéo fermée avant la fin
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
    /* Code d'ami d'un lien ouvert avec l'app (une seule fois). */
    joinCode: function () { return native(function (n) { return n.joinCode ? n.joinCode() : ''; }, '') || ''; },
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

    /* Statistiques (Google Analytics) : rien ne part avant allowStats(true). L'Europe pose d'abord la question. */
    hasStats: function () { return this.name === 'android' || !!GA; },
    allowStats: function (yes) { if (GA) web(yes); else native(function (n) { n.allowStats(!!yes); }); },
    track: function (event, data) { if (GA) gtag('event', event, data || {}); else native(function (n) { n.track(event, JSON.stringify(data || {})); }); },
    mustAsk: function () {
      var z = safe(function () { return Intl.DateTimeFormat().resolvedOptions().timeZone; }, '');
      return !z || /^(Europe\/|Atlantic\/(Reykjavik|Canary|Madeira|Azores|Faroe)|Asia\/(Nicosia|Famagusta)|Arctic\/|Africa\/Ceuta|America\/(Cayenne|Guadeloupe|Martinique|Marigot|St_Barthelemy)|Indian\/(Reunion|Mayotte))/.test(z);
    },

    init: function () { if (window.NativeAds) this.name = 'android'; return Promise.resolve(); },
    locale: function () { return (navigator.language || 'en').toLowerCase(); },
    gameplayStart: function () {}, gameplayStop: function () {}, happytime: function () {},

    /* type : 'midgame' (entre deux écrans) ou 'rewarded'. Vrai si la publicité est allée au bout. */
    requestAd: function (type) {
      var self = this;
      if (!window.NativeAds) return Promise.resolve(false);
      return new Promise(function (resolve) {
        self.nativeAd = function (event) { if (event === 'started') return; self.nativeAd = function () {}; self.skipped = event === 'skipped'; resolve(event === 'finished'); };
        window.NativeAds.show(type);
      });
    },
    getItem: function (key) { return safe(function () { return localStorage.getItem(key); }, null); },
    setItem: function (key, value) { safe(function () { localStorage.setItem(key, String(value)); }); }
  };
  window.Portal = Portal;
})();
