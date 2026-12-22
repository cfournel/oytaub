"""Home pages of oytaub.com (the portal to every game and app), one per language.

Called by build.py. To add a product: one entry in PRODUCTS, one text per language in T,
its picture in assets/ and its colours in assets/site.css.
Only link to a store page once the product is really published there; until then use
soon=True, which shows the "coming soon" line instead of the buttons.
"""
import html, json

SITE = 'https://oytaub.com'
CONTACT = 'contact@oytaub.com'
PLAY = 'https://play.google.com/store/apps/details?id='
LANGS = [('en', 'English'), ('fr', 'Français'), ('es', 'Español'), ('de', 'Deutsch'), ('pt', 'Português')]


def path(lang):
    return '/' if lang == 'en' else f'/{lang}/'


PRODUCTS = [
    dict(id='onira', name='Onira', play='com.oytaub.mindease', site='https://onirahypno.com{lang}', label='onirahypno.com',
         privacy='https://onirahypno.com/privacy/',
         art='<div class="phone"><img src="/assets/onira-{l}.webp" width="540" height="1200" alt="{alt}"></div>'),
    dict(id='hydro', name='HydroPulse', play='oytaub.hydropulse.app', site='https://gethydropulse.com{lang}', label='gethydropulse.com',
         privacy='https://gethydropulse.com/privacy/',
         art='<div class="watch"><img src="/assets/hydropulse.webp" width="400" height="400" alt="{alt}"></div>'),
    dict(id='pig', name='PigWars', play='com.oytaub.pigwars', site='https://pigwars.app/', label='pigwars.app',
         web='https://pigwars.app/play', privacy='https://pigwars.app/privacy',
         art='<img src="/assets/pigwars.webp" width="358" height="426" alt="{alt}">'),
    dict(id='raft', name='Raft Diner', names={'fr': 'Resto Radeau'}, soon=True,
         privacy='/raft-diner/privacy{lang}',
         art='<img src="/assets/raft-diner.webp" width="1600" height="708" alt="{alt}">'),
]

# For each product: kind, description, facts, picture description.
T = {
    'en': dict(
        title='Oytaub – Independent games and apps', h1='Games to play and apps that look after you',
        desc='Oytaub publishes independent games and apps: Onira, HydroPulse, PigWars and, soon, Raft Diner.',
        skip='Skip to the games and apps', badge='Get {n} on Google Play', web='Play in your browser', soon='Coming soon to Google Play',
        contact='Contact', contact_p='A question, a bug, an idea? Write to us.', privacy='Privacy policies',
        onira=('App for Android phones', 'Self-hypnosis sessions for sleep, stress and anxiety, narrated aloud while you close your eyes.', 'Free, no account. A one-time purchase removes the ads.', 'Onira home screen at night, with its list of sessions'),
        hydro=('App for Wear OS watches', 'Water reminders that follow your heart rate, your activity and the weather, not a timer.', 'One-time purchase. No ads, no subscription, no account.', 'HydroPulse on a watch: balance at 49%, drink 100 mL'),
        pig=('Game for browser and Android', 'Build a pig, choose its skills, then watch it fight on its own.', 'Free, early version. A pig that nobody revives is gone for good.', 'A pink pig running with its arms wide open'),
        raft=('Game for Android', 'Seat hungry animals in a floating diner and keep the raft from tipping over.', '', 'A rabbit, a cat, a pig and a hippo at their tables on a tilting raft')),
    'fr': dict(
        title='Oytaub – Jeux et applications indépendants', h1='Des jeux pour s’amuser, des applis pour aller mieux',
        desc='Oytaub publie des jeux et des applications indépendants : Onira, HydroPulse, PigWars et bientôt Resto Radeau.',
        skip='Aller aux jeux et applications', badge='Télécharger {n} sur Google Play', web='Jouer dans le navigateur', soon='Bientôt sur Google Play',
        contact='Contact', contact_p='Une question, un bug, une idée ? Écrivez-nous.', privacy='Politiques de confidentialité',
        onira=('Application pour téléphones Android', 'Des séances d’auto-hypnose pour le sommeil, le stress et l’anxiété, racontées à voix haute pendant que vous fermez les yeux.', 'Gratuit, sans compte. Un achat unique retire les publicités.', 'Écran d’accueil d’Onira le soir, avec la liste des séances'),
        hydro=('Application pour montres Wear OS', 'Des rappels pour boire qui suivent votre fréquence cardiaque, votre activité et la météo, pas un minuteur.', 'Achat unique. Ni publicité, ni abonnement, ni compte.', 'HydroPulse sur une montre : équilibre à 49 %, boire 100 mL'),
        pig=('Jeu pour navigateur et Android', 'Créez un cochon, choisissez ses compétences, puis regardez-le se battre tout seul.', 'Gratuit, version en développement. Un cochon que personne ne ranime est perdu pour de bon.', 'Un cochon rose qui court les bras grands ouverts'),
        raft=('Jeu pour Android', 'Installez des animaux affamés dans un resto flottant et empêchez le radeau de chavirer.', '', 'Un lapin, un chat, un cochon et un hippopotame attablés sur un radeau qui penche')),
    'es': dict(
        title='Oytaub – Juegos y aplicaciones independientes', h1='Juegos para divertirse y apps que te cuidan',
        desc='Oytaub publica juegos y aplicaciones independientes: Onira, HydroPulse, PigWars y, muy pronto, Raft Diner.',
        skip='Ir a los juegos y aplicaciones', badge='Descargar {n} en Google Play', web='Jugar en el navegador', soon='Muy pronto en Google Play',
        contact='Contacto', contact_p='¿Una pregunta, un error, una idea? Escríbenos.', privacy='Políticas de privacidad',
        onira=('Aplicación para móviles Android', 'Sesiones de autohipnosis para el sueño, el estrés y la ansiedad, narradas en voz alta mientras cierras los ojos.', 'Gratis y sin cuenta. Un pago único quita los anuncios.', 'Pantalla de inicio de Onira por la noche, con la lista de sesiones'),
        hydro=('Aplicación para relojes Wear OS', 'Recordatorios para beber agua que siguen tu pulso, tu actividad y el tiempo, no un temporizador.', 'Pago único. Sin anuncios, sin suscripción, sin cuenta.', 'HydroPulse en un reloj: balance al 49 %, beber 100 mL'),
        pig=('Juego para navegador y Android', 'Crea un cerdo, elige sus habilidades y mira cómo pelea él solo.', 'Gratis, versión en desarrollo. Un cerdo al que nadie reanima se pierde para siempre.', 'Un cerdo rosa que corre con los brazos abiertos'),
        raft=('Juego para Android', 'Sienta a animales hambrientos en un restaurante flotante y evita que la balsa vuelque.', '', 'Un conejo, un gato, un cerdo y un hipopótamo a la mesa en una balsa inclinada')),
    'de': dict(
        title='Oytaub – Unabhängige Spiele und Apps', h1='Spiele, die Spaß machen, und Apps, die dir guttun',
        desc='Oytaub veröffentlicht unabhängige Spiele und Apps: Onira, HydroPulse, PigWars und bald Raft Diner.',
        skip='Zu den Spielen und Apps', badge='{n} bei Google Play herunterladen', web='Im Browser spielen', soon='Bald bei Google Play',
        contact='Kontakt', contact_p='Eine Frage, ein Fehler, eine Idee? Schreib uns.', privacy='Datenschutzerklärungen',
        onira=('App für Android-Handys', 'Selbsthypnose-Sitzungen für Schlaf, Stress und Angst, laut vorgelesen, während du die Augen schließt.', 'Kostenlos, ohne Konto. Ein einmaliger Kauf entfernt die Werbung.', 'Startbildschirm von Onira am Abend mit der Liste der Sitzungen'),
        hydro=('App für Wear-OS-Uhren', 'Trinkerinnerungen, die sich nach Puls, Aktivität und Wetter richten, nicht nach einem Timer.', 'Einmaliger Kauf. Keine Werbung, kein Abo, kein Konto.', 'HydroPulse auf einer Uhr: Bilanz bei 49 %, 100 mL trinken'),
        pig=('Spiel für Browser und Android', 'Erstelle ein Schwein, wähle seine Fähigkeiten und sieh zu, wie es allein kämpft.', 'Kostenlos, frühe Version. Ein Schwein, das niemand wiederbelebt, ist für immer weg.', 'Ein rosa Schwein, das mit ausgebreiteten Armen rennt'),
        raft=('Spiel für Android', 'Setze hungrige Tiere an die Tische eines schwimmenden Restaurants und halte das Floß im Gleichgewicht.', '', 'Hase, Katze, Schwein und Nilpferd an ihren Tischen auf einem kippenden Floß')),
    'pt': dict(
        title='Oytaub – Jogos e aplicativos independentes', h1='Jogos para se divertir e apps que cuidam de você',
        desc='A Oytaub publica jogos e aplicativos independentes: Onira, HydroPulse, PigWars e, em breve, Raft Diner.',
        skip='Ir para os jogos e aplicativos', badge='Baixar {n} no Google Play', web='Jogar no navegador', soon='Em breve no Google Play',
        contact='Contato', contact_p='Uma dúvida, um erro, uma ideia? Escreva para nós.', privacy='Políticas de privacidade',
        onira=('Aplicativo para celulares Android', 'Sessões de auto-hipnose para sono, estresse e ansiedade, narradas em voz alta enquanto você fecha os olhos.', 'Grátis e sem conta. Uma compra única remove os anúncios.', 'Tela inicial do Onira à noite, com a lista de sessões'),
        hydro=('Aplicativo para relógios Wear OS', 'Lembretes de água que seguem o seu pulso, a sua atividade e o clima, não um cronômetro.', 'Compra única. Sem anúncios, sem assinatura, sem conta.', 'HydroPulse em um relógio: saldo em 49%, beber 100 mL'),
        pig=('Jogo para navegador e Android', 'Crie um porco, escolha as habilidades dele e veja-o lutar sozinho.', 'Grátis, versão em desenvolvimento. Um porco que ninguém reanima se perde para sempre.', 'Um porco rosa correndo de braços abertos'),
        raft=('Jogo para Android', 'Acomode animais famintos em um restaurante flutuante e não deixe a balsa virar.', '', 'Um coelho, um gato, um porco e um hipopótamo à mesa em uma balsa inclinada')),
}


def tile(p, lang):
    t, e = T[lang], html.escape
    kind, lead, facts, alt = t[p['id']]
    name = p.get('names', {}).get(lang, p['name'])
    if p.get('soon'):
        go = f'<p class="soon">{t["soon"]}</p>'
    else:
        web = f'<a class="btn" href="{p["web"]}">{t["web"]}</a>' if p.get('web') else ''
        go = (f'<div class="go">{web}<a href="{PLAY}{p["play"]}"><img src="/assets/badges/{lang}.png" width="564" height="168" '
              f'alt="{e(t["badge"].format(n=name))}"></a><a class="site" href="{p["site"].format(lang=path(lang))}">{p["label"]}</a></div>')
    facts = f'<p class="facts">{facts}</p>' if facts else ''
    return (f'<article class="tile {p["id"]}"><div class="txt"><p class="kind">{kind}</p><h2>{name}</h2>'
            f'<p class="lead">{lead}</p>{facts}{go}</div>{p["art"].format(l=lang, alt=e(alt))}</article>')


def home(lang):
    t, e = T[lang], html.escape
    url = SITE + path(lang)
    alts = ''.join(f'<link rel="alternate" hreflang="{c}" href="{SITE}{path(c)}">\n' for c, _ in LANGS)
    langs = ''.join(f'<li><a href="{path(c)}" lang="{c}" hreflang="{c}"{" aria-current=page" if c == lang else ""}>{n}</a></li>' for c, n in LANGS)
    policies = ''.join(f'<li><a href="{p["privacy"].format(lang=path(lang))}">{p.get("names", {}).get(lang, p["name"])}</a></li>' for p in PRODUCTS)
    ld = json.dumps({'@context': 'https://schema.org', '@type': 'Organization', 'name': 'Oytaub', 'url': SITE + '/',
                     'logo': SITE + '/assets/icon-512.png', 'email': CONTACT,
                     'sameAs': ['https://play.google.com/store/apps/dev?id=8013150125250994565']}, ensure_ascii=False)
    return f'''<!DOCTYPE html>
<html lang="{lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{e(t["title"])}</title>
<meta name="description" content="{e(t["desc"])}">
<meta name="theme-color" content="#ffcf3f">
<link rel="canonical" href="{url}">
{alts}<link rel="alternate" hreflang="x-default" href="{SITE}/">
<link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/assets/icon-180.png">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Oytaub">
<meta property="og:title" content="{e(t["title"])}">
<meta property="og:description" content="{e(t["desc"])}">
<meta property="og:url" content="{url}">
<meta property="og:image" content="{SITE}/assets/og.jpg">
<meta name="twitter:card" content="summary_large_image">
<link rel="preload" href="/assets/fonts/gabarito.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/site.css">
<script type="application/ld+json">{ld}</script>
</head>
<body>
<a class="skip" href="#products">{t["skip"]}</a>
<header><nav><a class="name" href="{path(lang)}">Oytaub</a><ul class="langs">{langs}</ul></nav>
<h1>{t["h1"]}</h1></header>
<main class="tiles" id="products">
{chr(10).join(tile(p, lang) for p in PRODUCTS)}
</main>
<footer class="end">
<div><h2>{t["contact"]}</h2><p>{t["contact_p"]}</p><a class="mail" href="mailto:{CONTACT}">{CONTACT}</a></div>
<div><h2>{t["privacy"]}</h2><ul>{policies}</ul></div>
</footer>
</body>
</html>
'''


def sitemap(extra):
    urls = [path(c) for c, _ in LANGS] + extra
    return ('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
            + ''.join(f'<url><loc>{SITE}{u}</loc></url>\n' for u in urls) + '</urlset>\n')


NOT_FOUND = '''<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Page not found – Oytaub</title><meta name="robots" content="noindex">
<link rel="icon" href="/assets/favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="/assets/site.css"></head>
<body><header><nav><a class="name" href="/">Oytaub</a></nav>
<h1>This page does not exist</h1><p lang="fr">Cette page n’existe pas.</p>
<p><a class="btn" href="/">See our games and apps</a></p></header></body></html>
'''
