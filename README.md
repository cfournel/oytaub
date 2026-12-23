# oytaub.com

Static site served by GitHub Pages at https://oytaub.com: the Oytaub home page, `app-ads.txt`
(Google AdMob) and the privacy policies of Oytaub's apps.

- Home pages (one per language) and product list: `portal.py`, styles in `assets/site.css`
  (inlined into each page by the build). Questions and answers: `FAQ` in `portal.py`; they feed the page,
  the structured data and `llms.txt`. Keep them true when a product changes.
  Link a product to a store only once it is published there; until then `soon=True`.
- Policy texts: `build.py`. After any edit run `python3 build.py` and commit the generated HTML.
- Privacy policy addresses are declared in Google Play: never move them.
- Raft Diner's privacy policy: its source of truth is `resto-radeau/docs/PRIVACY_POLICY.md`;
  keep the five languages here (en, fr, es, de, pt) in sync with it.
- `googled06b8089a39a28d4.html` proves ownership to Google Search Console: keep it.
- `app-ads.txt` must stay at the root of the domain declared as the developer website on Google Play.
- `enigme/` is L'Énigme du Jour (https://oytaub.com/enigme/ and one page per language below it), generated from the game's own source (cfournel/enigme-du-jour) by its
  `tools/site.py`: do not edit it here by hand. Its address is in every shared score: never move it.
