"""Home pages of oytaub.com (the portal to every game and app), one per language.

Called by build.py. To add a product: one entry in PRODUCTS, one text per language in T,
its picture in assets/ and its colours in assets/site.css.
Only link to a store page once the product is really published there; until then use
soon=True, which shows the "coming soon" line instead of the buttons.
"""
import datetime, html, json, os, re

ROOT = os.path.dirname(os.path.abspath(__file__))

SITE = 'https://oytaub.com'
CONTACT = 'contact@oytaub.com'
PLAY = 'https://play.google.com/store/apps/details?id='
LANGS = [('en', 'English'), ('fr', 'Français'), ('es', 'Español'), ('de', 'Deutsch'), ('pt', 'Português')]

LOCALE = {'en': 'en_US', 'fr': 'fr_FR', 'es': 'es_ES', 'de': 'de_DE', 'pt': 'pt_BR'}


def path(lang):
    return '/' if lang == 'en' else f'/{lang}/'


PRODUCTS = [
    dict(id='onira', name='Onira', os='Android', cat='HealthApplication', play='com.oytaub.mindease', site='https://onirahypno.com{lang}', label='onirahypno.com',
         privacy='https://onirahypno.com/privacy/',
         art='<div class="phone"><img src="/assets/onira-{l}.webp" srcset="/assets/onira-300-{l}.webp 300w, /assets/onira-{l}.webp 540w" sizes="(max-width:560px) 216px, (max-width:860px) 236px, min(18vw, 276px)" width="540" height="1200" fetchpriority="high" alt="{alt}"></div>'),
    dict(id='hydro', name='HydroPulse', os='Wear OS 3.0+', cat='HealthApplication', play='oytaub.hydropulse.app', site='https://gethydropulse.com{lang}', label='gethydropulse.com',
         privacy='https://gethydropulse.com/privacy/',
         art='<div class="watch"><img src="/assets/hydropulse.webp" width="400" height="400" loading="lazy" alt="{alt}"></div>'),
    dict(id='pig', name='PigWars', os='Android, Web browser', cat='GameApplication', play='com.oytaub.pigwars', site='https://pigwars.app/', label='pigwars.app',
         web='https://pigwars.app/play', privacy='https://pigwars.app/privacy',
         art='<img src="/assets/pigwars.webp" width="358" height="426" loading="lazy" alt="{alt}">'),
    dict(id='raft', name='Raft Diner', os='Android', cat='GameApplication', names={'fr': 'Resto Radeau'}, play='com.oytaub.raftdiner',
         privacy='/raft-diner/privacy{lang}',
         art='<img src="/assets/raft-diner.webp" srcset="/assets/raft-diner-960.webp 960w, /assets/raft-diner.webp 1600w" sizes="(max-width:560px) 660px, (max-width:860px) 100vw, max(50vw, 725px)" width="1600" height="708" loading="lazy" alt="{alt}">'),
    dict(id='enigme', name='Small Town Liars', os='Android, Web browser', cat='GameApplication', play='com.oytaub.dailyenigma', web='/enigme/{l}/', privacy='/enigme-du-jour/privacy{lang}',
         names={'fr': 'L’Énigme du Jour', 'es': 'El Enigma del Día', 'de': 'Das Rätsel des Tages', 'pt': 'O Enigma do Dia'},
         art='<img src="/assets/enigme.webp" width="960" height="792" loading="lazy" alt="{alt}">'),
]

# For each product: kind, description, facts, picture description.
T = {
    'en': dict(
        title='Oytaub – Independent Android games, wellness and Wear OS apps', h1='Games to play and apps that look after you',
        desc='Oytaub publishes independent games and apps: Onira, HydroPulse, PigWars, Raft Diner and Small Town Liars.',
        skip='Skip to the games and apps', badge='Get {n} on Google Play', web='Play in your browser', soon='Coming soon to Google Play',
        contact='Contact', contact_p='A question, a bug, an idea? Write to us.', privacy='Privacy policies',
        onira=('App for Android phones', 'Self-hypnosis sessions for sleep, stress and anxiety, narrated aloud while you close your eyes.', 'Free, no account. A one-time purchase removes the ads.', 'Onira home screen at night, with its list of sessions'),
        hydro=('App for Wear OS watches', 'Water reminders that follow your heart rate, your activity and the weather, not a timer.', 'One-time purchase. No ads, no subscription, no account.', 'HydroPulse on a watch: balance at 49%, drink 100 mL'),
        pig=('Game for browser and Android', 'Build a pig, choose its skills, then watch it fight on its own.', 'Free, early version. A pig that nobody revives is gone for good.', 'A pink pig running with its arms wide open'),
        raft=('Game for Android', 'Seat hungry animals in a floating diner and keep the raft from tipping over.', 'Free. A one-time purchase removes the ads.', 'A rabbit, a cat, a pig and a hippo at their tables on a tilting raft'),
        enigme=('Daily game for browser and Android', 'Every day, a group photo and witnesses who may be lying. Find the culprit and share your score.', 'Free, no account. No ads in the browser; on Android, a one-time purchase removes them.', 'Group photo of seven suspects on a snowy village square')),
    'fr': dict(
        title='Oytaub – Jeux Android indépendants, applis bien-être et Wear OS', h1='Des jeux pour s’amuser, des applis pour aller mieux',
        desc='Oytaub publie des jeux et des applications indépendants : Onira, HydroPulse, PigWars, Resto Radeau et L’Énigme du Jour.',
        skip='Aller aux jeux et applications', badge='Télécharger {n} sur Google Play', web='Jouer dans le navigateur', soon='Bientôt sur Google Play',
        contact='Contact', contact_p='Une question, un bug, une idée ? Écrivez-nous.', privacy='Politiques de confidentialité',
        onira=('Application pour téléphones Android', 'Des séances d’auto-hypnose pour le sommeil, le stress et l’anxiété, racontées à voix haute pendant que vous fermez les yeux.', 'Gratuit, sans compte. Un achat unique retire les publicités.', 'Écran d’accueil d’Onira le soir, avec la liste des séances'),
        hydro=('Application pour montres Wear OS', 'Des rappels pour boire qui suivent votre fréquence cardiaque, votre activité et la météo, pas un minuteur.', 'Achat unique. Ni publicité, ni abonnement, ni compte.', 'HydroPulse sur une montre : équilibre à 49 %, boire 100 mL'),
        pig=('Jeu pour navigateur et Android', 'Créez un cochon, choisissez ses compétences, puis regardez-le se battre tout seul.', 'Gratuit, version en développement. Un cochon que personne ne ranime est perdu pour de bon.', 'Un cochon rose qui court les bras grands ouverts'),
        raft=('Jeu pour Android', 'Installez des animaux affamés dans un resto flottant et empêchez le radeau de chavirer.', 'Gratuit. Un achat unique retire les publicités.', 'Un lapin, un chat, un cochon et un hippopotame attablés sur un radeau qui penche'),
        enigme=('Jeu quotidien pour navigateur et Android', 'Chaque jour, une photo de groupe et des témoins dont certains mentent. Trouvez le coupable et partagez votre score.', 'Gratuit et sans compte. Pas de publicité dans le navigateur ; sur Android, un achat unique les retire.', 'Photo de groupe de suspects sur une place de village enneigée')),
    'es': dict(
        title='Oytaub – Juegos Android independientes, apps de bienestar y Wear OS', h1='Juegos para divertirse y apps que te cuidan',
        desc='Oytaub publica juegos y aplicaciones independientes: Onira, HydroPulse, PigWars, Raft Diner y El Enigma del Día.',
        skip='Ir a los juegos y aplicaciones', badge='Descargar {n} en Google Play', web='Jugar en el navegador', soon='Muy pronto en Google Play',
        contact='Contacto', contact_p='¿Una pregunta, un error, una idea? Escríbenos.', privacy='Políticas de privacidad',
        onira=('Aplicación para móviles Android', 'Sesiones de autohipnosis para el sueño, el estrés y la ansiedad, narradas en voz alta mientras cierras los ojos.', 'Gratis y sin cuenta. Un pago único quita los anuncios.', 'Pantalla de inicio de Onira por la noche, con la lista de sesiones'),
        hydro=('Aplicación para relojes Wear OS', 'Recordatorios para beber agua que siguen tu pulso, tu actividad y el tiempo, no un temporizador.', 'Pago único. Sin anuncios, sin suscripción, sin cuenta.', 'HydroPulse en un reloj: balance al 49 %, beber 100 mL'),
        pig=('Juego para navegador y Android', 'Crea un cerdo, elige sus habilidades y mira cómo pelea él solo.', 'Gratis, versión en desarrollo. Un cerdo al que nadie reanima se pierde para siempre.', 'Un cerdo rosa que corre con los brazos abiertos'),
        raft=('Juego para Android', 'Sienta a animales hambrientos en un restaurante flotante y evita que la balsa vuelque.', 'Gratis. Un pago único quita los anuncios.', 'Un conejo, un gato, un cerdo y un hipopótamo a la mesa en una balsa inclinada'),
        enigme=('Juego diario para navegador y Android', 'Cada día, una foto de grupo y testigos que quizá mienten. Encuentra al culpable y comparte tu puntuación.', 'Gratis y sin cuenta. Sin anuncios en el navegador; en Android, un pago único los quita.', 'Foto de grupo de sospechosos en una plaza nevada')),
    'de': dict(
        title='Oytaub – Unabhängige Android-Spiele, Wellness- und Wear-OS-Apps', h1='Spiele, die Spaß machen, und Apps, die dir guttun',
        desc='Oytaub veröffentlicht unabhängige Spiele und Apps: Onira, HydroPulse, PigWars, Raft Diner und Das Rätsel des Tages.',
        skip='Zu den Spielen und Apps', badge='{n} bei Google Play herunterladen', web='Im Browser spielen', soon='Bald bei Google Play',
        contact='Kontakt', contact_p='Eine Frage, ein Fehler, eine Idee? Schreib uns.', privacy='Datenschutzerklärungen',
        onira=('App für Android-Handys', 'Selbsthypnose-Sitzungen für Schlaf, Stress und Angst, laut vorgelesen, während du die Augen schließt.', 'Kostenlos, ohne Konto. Ein einmaliger Kauf entfernt die Werbung.', 'Startbildschirm von Onira am Abend mit der Liste der Sitzungen'),
        hydro=('App für Wear-OS-Uhren', 'Trinkerinnerungen, die sich nach Puls, Aktivität und Wetter richten, nicht nach einem Timer.', 'Einmaliger Kauf. Keine Werbung, kein Abo, kein Konto.', 'HydroPulse auf einer Uhr: Bilanz bei 49 %, 100 mL trinken'),
        pig=('Spiel für Browser und Android', 'Erstelle ein Schwein, wähle seine Fähigkeiten und sieh zu, wie es allein kämpft.', 'Kostenlos, frühe Version. Ein Schwein, das niemand wiederbelebt, ist für immer weg.', 'Ein rosa Schwein, das mit ausgebreiteten Armen rennt'),
        raft=('Spiel für Android', 'Setze hungrige Tiere an die Tische eines schwimmenden Restaurants und halte das Floß im Gleichgewicht.', 'Kostenlos. Ein einmaliger Kauf entfernt die Werbung.', 'Hase, Katze, Schwein und Nilpferd an ihren Tischen auf einem kippenden Floß'),
        enigme=('Tägliches Spiel für Browser und Android', 'Jeden Tag ein Gruppenfoto und Zeugen, von denen manche lügen. Finde den Täter und teile dein Ergebnis.', 'Kostenlos und ohne Konto. Im Browser ohne Werbung, auf Android entfernt sie ein einmaliger Kauf.', 'Gruppenfoto von Verdächtigen auf einem verschneiten Dorfplatz')),
    'pt': dict(
        title='Oytaub – Jogos Android independentes, apps de bem-estar e Wear OS', h1='Jogos para se divertir e apps que cuidam de você',
        desc='A Oytaub publica jogos e aplicativos independentes: Onira, HydroPulse, PigWars, Raft Diner e O Enigma do Dia.',
        skip='Ir para os jogos e aplicativos', badge='Baixar {n} no Google Play', web='Jogar no navegador', soon='Em breve no Google Play',
        contact='Contato', contact_p='Uma dúvida, um erro, uma ideia? Escreva para nós.', privacy='Políticas de privacidade',
        onira=('Aplicativo para celulares Android', 'Sessões de auto-hipnose para sono, estresse e ansiedade, narradas em voz alta enquanto você fecha os olhos.', 'Grátis e sem conta. Uma compra única remove os anúncios.', 'Tela inicial do Onira à noite, com a lista de sessões'),
        hydro=('Aplicativo para relógios Wear OS', 'Lembretes de água que seguem o seu pulso, a sua atividade e o clima, não um cronômetro.', 'Compra única. Sem anúncios, sem assinatura, sem conta.', 'HydroPulse em um relógio: saldo em 49%, beber 100 mL'),
        pig=('Jogo para navegador e Android', 'Crie um porco, escolha as habilidades dele e veja-o lutar sozinho.', 'Grátis, versão em desenvolvimento. Um porco que ninguém reanima se perde para sempre.', 'Um porco rosa correndo de braços abertos'),
        raft=('Jogo para Android', 'Acomode animais famintos em um restaurante flutuante e não deixe a balsa virar.', 'Grátis. Uma compra única remove os anúncios.', 'Um coelho, um gato, um porco e um hipopótamo à mesa em uma balsa inclinada'),
        enigme=('Jogo diário para navegador e Android', 'Todo dia, uma foto de grupo e testemunhas que podem estar mentindo. Descubra o culpado e compartilhe sua pontuação.', 'Grátis e sem conta. Sem anúncios no navegador; no Android, uma compra única os remove.', 'Foto de grupo de suspeitos em uma praça com neve')),
}


# Questions and answers: shown on the page, in the structured data and (English) in llms.txt.
FAQ = {
    'en': dict(about='About Oytaub', items=[
        ('What does Oytaub publish?',
         'Oytaub is an independent publisher of games and apps. It publishes Onira, a self-hypnosis app for Android, HydroPulse, a water reminder for Wear OS watches, PigWars, a pig auto-battler for browser and Android, Raft Diner, a balancing game for Android, and Small Town Liars, a daily detective game for browser and Android.'),
        ('Which games and apps are free?',
         'Onira, PigWars and Raft Diner are free and show ads. In Onira and Raft Diner, a one-time purchase removes them. HydroPulse is a one-time purchase, with no ads and no subscription. Small Town Liars is free: the browser version has no ads, and in the Android version a one-time purchase removes them.'),
        ('Do I need an account?',
         'No account is needed for Onira, HydroPulse, Raft Diner or Small Town Liars.'),
        ('Which devices do they run on?',
         'Onira runs on Android phones. HydroPulse runs on watches with Wear OS 3.0 or later, such as Pixel Watch and Galaxy Watch 4 or later. PigWars plays in a web browser or on Android. Raft Diner runs on Android. Small Town Liars plays in a web browser or on Android.'),
        ('Which languages are available?',
         'Onira, HydroPulse and Small Town Liars are available in English, French, Spanish, German and Portuguese.'),
    ]),
    'fr': dict(about='À propos d’Oytaub', items=[
        ('Que publie Oytaub ?',
         'Oytaub est un éditeur indépendant de jeux et d’applications. Il publie Onira, une application d’auto-hypnose pour Android, HydroPulse, un rappel pour boire de l’eau sur les montres Wear OS, PigWars, un jeu de combats automatiques de cochons pour navigateur et Android, Resto Radeau, un jeu d’équilibre pour Android, et L’Énigme du Jour, un jeu d’enquête quotidien pour navigateur et Android.'),
        ('Quels jeux et applications sont gratuits ?',
         'Onira, PigWars et Resto Radeau sont gratuits et affichent des publicités. Dans Onira et Resto Radeau, un achat unique les retire. HydroPulse s’achète une seule fois, sans publicité ni abonnement. L’Énigme du Jour est gratuit : sans publicité dans le navigateur, et avec un achat unique pour les retirer sur Android.'),
        ('Faut-il créer un compte ?',
         'Aucun compte n’est nécessaire pour Onira, HydroPulse, Resto Radeau ou L’Énigme du Jour.'),
        ('Sur quels appareils fonctionnent-ils ?',
         'Onira fonctionne sur les téléphones Android. HydroPulse fonctionne sur les montres équipées de Wear OS 3.0 ou plus récent, comme la Pixel Watch et la Galaxy Watch 4 ou plus récente. PigWars se joue dans un navigateur ou sur Android. Resto Radeau fonctionne sur Android. L’Énigme du Jour se joue dans un navigateur ou sur Android.'),
        ('Quelles langues sont disponibles ?',
         'Onira, HydroPulse et L’Énigme du Jour sont disponibles en français, anglais, espagnol, allemand et portugais.'),
    ]),
    'es': dict(about='Sobre Oytaub', items=[
        ('¿Qué publica Oytaub?',
         'Oytaub es un editor independiente de juegos y aplicaciones. Publica Onira, una aplicación de autohipnosis para Android, HydroPulse, un recordatorio para beber agua en relojes Wear OS, PigWars, un juego de combates automáticos de cerdos para navegador y Android, Raft Diner, un juego de equilibrio para Android, y El Enigma del Día, un juego diario de detectives para navegador y Android.'),
        ('¿Qué juegos y aplicaciones son gratis?',
         'Onira, PigWars y Raft Diner son gratis y muestran anuncios. En Onira y Raft Diner, un pago único los quita. HydroPulse se compra una sola vez, sin anuncios ni suscripción. El Enigma del Día es gratis: sin anuncios en el navegador, y con un pago único para quitarlos en Android.'),
        ('¿Hace falta crear una cuenta?',
         'No hace falta ninguna cuenta para Onira, HydroPulse, Raft Diner ni El Enigma del Día.'),
        ('¿En qué dispositivos funcionan?',
         'Onira funciona en móviles Android. HydroPulse funciona en relojes con Wear OS 3.0 o posterior, como Pixel Watch y Galaxy Watch 4 o posterior. PigWars se juega en un navegador o en Android. Raft Diner funciona en Android. El Enigma del Día se juega en un navegador o en Android.'),
        ('¿Qué idiomas están disponibles?',
         'Onira, HydroPulse y El Enigma del Día están disponibles en español, inglés, francés, alemán y portugués.'),
    ]),
    'de': dict(about='Über Oytaub', items=[
        ('Was veröffentlicht Oytaub?',
         'Oytaub ist ein unabhängiger Anbieter von Spielen und Apps. Oytaub veröffentlicht Onira, eine Selbsthypnose-App für Android, HydroPulse, eine Trinkerinnerung für Wear-OS-Uhren, PigWars, einen Schweine-Auto-Battler für Browser und Android, Raft Diner, ein Balancespiel für Android, und Das Rätsel des Tages, ein tägliches Detektivspiel für Browser und Android.'),
        ('Welche Spiele und Apps sind kostenlos?',
         'Onira, PigWars und Raft Diner sind kostenlos und zeigen Werbung. In Onira und Raft Diner entfernt ein einmaliger Kauf die Werbung. HydroPulse wird einmalig gekauft, ohne Werbung und ohne Abo. Das Rätsel des Tages ist kostenlos: im Browser ohne Werbung, auf Android entfernt sie ein einmaliger Kauf.'),
        ('Brauche ich ein Konto?',
         'Für Onira, HydroPulse, Raft Diner und Das Rätsel des Tages ist kein Konto nötig.'),
        ('Auf welchen Geräten laufen sie?',
         'Onira läuft auf Android-Handys. HydroPulse läuft auf Uhren mit Wear OS 3.0 oder neuer, etwa Pixel Watch und Galaxy Watch 4 oder neuer. PigWars spielst du im Browser oder auf Android. Raft Diner läuft auf Android. Das Rätsel des Tages spielst du im Browser oder auf Android.'),
        ('Welche Sprachen gibt es?',
         'Onira, HydroPulse und Das Rätsel des Tages gibt es auf Deutsch, Englisch, Französisch, Spanisch und Portugiesisch.'),
    ]),
    'pt': dict(about='Sobre a Oytaub', items=[
        ('O que a Oytaub publica?',
         'A Oytaub é uma editora independente de jogos e aplicativos. Ela publica o Onira, um aplicativo de auto-hipnose para Android, o HydroPulse, um lembrete de água para relógios Wear OS, o PigWars, um jogo de batalhas automáticas de porcos para navegador e Android, o Raft Diner, um jogo de equilíbrio para Android, e O Enigma do Dia, um jogo diário de detetive para navegador e Android.'),
        ('Quais jogos e aplicativos são grátis?',
         'Onira, PigWars e Raft Diner são grátis e exibem anúncios. No Onira e no Raft Diner, uma compra única remove os anúncios. O HydroPulse é comprado uma única vez, sem anúncios e sem assinatura. O Enigma do Dia é grátis: sem anúncios no navegador e, no Android, com uma compra única para removê-los.'),
        ('Preciso criar uma conta?',
         'Não é preciso ter conta para usar o Onira, o HydroPulse, o Raft Diner nem O Enigma do Dia.'),
        ('Em quais aparelhos eles funcionam?',
         'O Onira funciona em celulares Android. O HydroPulse funciona em relógios com Wear OS 3.0 ou mais recente, como Pixel Watch e Galaxy Watch 4 ou mais recente. O PigWars roda no navegador ou no Android. O Raft Diner funciona no Android. O Enigma do Dia roda no navegador ou no Android.'),
        ('Quais idiomas estão disponíveis?',
         'Onira, HydroPulse e O Enigma do Dia estão disponíveis em português, inglês, francês, espanhol e alemão.'),
    ]),
}


def tile(p, lang):
    t, e = T[lang], html.escape
    kind, lead, facts, alt = t[p['id']]
    name = p.get('names', {}).get(lang, p['name'])
    if p.get('soon'):
        go = f'<p class="soon">{t["soon"]}</p>'
    else:
        web = f'<a class="btn" href="{p["web"].format(l=lang)}">{t["web"]}</a>' if p.get('web') else ''
        site = f'<a class="site" href="{p["site"].format(lang=path(lang))}">{p["label"]}</a>' if p.get('site') else ''
        badge = (f'<a href="{PLAY}{p["play"]}"><img src="/assets/badges/{lang}.webp" width="175" height="52" loading="lazy" '
                 f'alt="{e(t["badge"].format(n=name))}"></a>') if p.get('play') else ''
        go = f'<div class="go">{web}{badge}{site}</div>'
    facts = f'<p class="facts">{facts}</p>' if facts else ''
    return (f'<article class="tile {p["id"]}"><div class="txt"><p class="kind">{kind}</p><h2>{name}</h2>'
            f'<p class="lead">{lead}</p>{facts}{go}</div>{p["art"].format(l=lang, alt=e(alt))}</article>')


def home(lang):
    t, e = T[lang], html.escape
    url = SITE + path(lang)
    alts = ''.join(f'<link rel="alternate" hreflang="{c}" href="{SITE}{path(c)}">\n' for c, _ in LANGS)
    langs = ''.join(f'<li><a href="{path(c)}" lang="{c}" hreflang="{c}"{" aria-current=page" if c == lang else ""}>{n}</a></li>' for c, n in LANGS)
    policies = ''.join(f'<li><a href="{p["privacy"].format(lang=path(lang))}">{p.get("names", {}).get(lang, p["name"])}</a></li>' for p in PRODUCTS if p.get('privacy'))
    faq = ''.join(f'<div><h3>{e(q)}</h3><p>{e(a)}</p></div>' for q, a in FAQ[lang]['items'])
    ld = json.dumps(structured(lang), ensure_ascii=False).replace('</', '<\\/')
    with open(os.path.join(ROOT, 'assets/site.css'), encoding='utf-8') as f:
        css = re.sub(r'\s*\n\s*', '', re.sub(r'/\*.*?\*/', '', f.read(), flags=re.S))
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
<meta property="og:locale" content="{LOCALE[lang]}">
<meta property="og:image" content="{SITE}/assets/og.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="{e(t["desc"])}">
<meta name="twitter:card" content="summary_large_image">
<link rel="preload" href="/assets/fonts/gabarito.woff2" as="font" type="font/woff2" crossorigin>
<style>{css}</style>
<script type="application/ld+json">{ld}</script>
</head>
<body>
<a class="skip" href="#products">{t["skip"]}</a>
<header><nav><a class="name" href="{path(lang)}">Oytaub</a><ul class="langs">{langs}</ul></nav>
<h1>{t["h1"]}</h1></header>
<main class="tiles" id="products">
{chr(10).join(tile(p, lang) for p in PRODUCTS)}
</main>
<section class="faq"><h2>{FAQ[lang]["about"]}</h2>{faq}</section>
<footer class="end">
<div><h2>{t["contact"]}</h2><p>{t["contact_p"]}</p><a class="mail" href="mailto:{CONTACT}">{CONTACT}</a></div>
<div><h2>{t["privacy"]}</h2><ul>{policies}</ul></div>
</footer>
</body>
</html>
'''


def structured(lang):
    """schema.org graph: who Oytaub is, the products, the questions and answers. Only facts shown on the page."""
    t, org = T[lang], {'@id': SITE + '/#oytaub'}
    apps = []
    for p in PRODUCTS:
        kind, lead, facts, _ = t[p['id']]
        name = p.get('names', {}).get(lang, p['name'])
        kinds = 'MobileApplication' if p.get('play') else 'WebApplication'
        app = {'@type': ['VideoGame', kinds] if p['cat'] == 'GameApplication' else kinds,
               'name': name, 'description': lead, 'operatingSystem': p['os'], 'applicationCategory': p['cat'], 'publisher': org}
        if name != p['name']:
            app['alternateName'] = p['name']
        if not p.get('play'):
            app['url'] = SITE + p['web'].format(l=lang)
        elif not p.get('soon'):
            app.update(url=p['site'].format(lang=path(lang)) if p.get('site') else PLAY + p['play'], installUrl=PLAY + p['play'], sameAs=[PLAY + p['play']])
        apps.append(app)
    return {'@context': 'https://schema.org', '@graph': [
        {'@type': 'Organization', **org, 'name': 'Oytaub', 'url': SITE + '/', 'description': FAQ[lang]['items'][0][1],
         'logo': SITE + '/assets/icon-512.png', 'email': CONTACT,
         'sameAs': ['https://play.google.com/store/apps/dev?id=8013150125250994565']},
        {'@type': 'WebSite', '@id': SITE + '/#website', 'name': 'Oytaub', 'url': SITE + '/', 'publisher': org,
         'inLanguage': [c for c, _ in LANGS]},
        {'@type': 'ItemList', 'name': t['title'],
         'itemListElement': [{'@type': 'ListItem', 'position': i, 'item': a} for i, a in enumerate(apps, 1)]},
        {'@type': 'FAQPage', 'inLanguage': lang, 'mainEntity': [
            {'@type': 'Question', 'name': q, 'acceptedAnswer': {'@type': 'Answer', 'text': a}} for q, a in FAQ[lang]['items']]},
    ]}


def sitemap(*policies):
    """policies: {lang: address}, one per app. Every address lists its translations."""
    today, out = datetime.date.today().isoformat(), []
    for group in ({c: path(c) for c, _ in LANGS}, *policies, {c: f'/enigme/{c}/' for c, _ in LANGS}):
        links = ''.join(f'<xhtml:link rel="alternate" hreflang="{c}" href="{SITE}{u}"/>' for c, u in group.items())
        links += f'<xhtml:link rel="alternate" hreflang="x-default" href="{SITE}{group["en"]}"/>'
        out += [f'<url><loc>{SITE}{u}</loc><lastmod>{today}</lastmod>{links}</url>' for u in group.values()]
    return ('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" '
            'xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' + '\n'.join(out) + '\n</urlset>\n')


def llms():
    """llms.txt: the site in plain text for AI assistants."""
    t, out = T['en'], ['# Oytaub', '', '> ' + FAQ['en']['items'][0][1], '', '## Games and apps', '']
    for p in PRODUCTS:
        kind, lead, facts, _ = t[p['id']]
        also = ''.join(f' Called {n} in {dict(LANGS)[c]}.' for c, n in p.get('names', {}).items())
        out.append(f'- **{p["name"]}** ({kind}): {lead} {facts}'.rstrip() + also)
        if p.get('soon'):
            out.append(f'  - {t["soon"]}')
        else:
            if p.get('site'):
                out.append(f'  - Website: {p["site"].format(lang="/")}')
            if p.get('play'):
                out.append(f'  - Google Play: {PLAY}{p["play"]}')
            if p.get('web', '').startswith('/'):
                out.append(f'  - Play in the browser: {SITE}{p["web"].format(l="en")}')
        if not p.get('privacy'):
            continue
        privacy = p['privacy'].format(lang='/')
        out.append(f'  - Privacy policy: {SITE + privacy if privacy.startswith("/") else privacy}')
    out += ['', '## Questions and answers', '']
    for q, a in FAQ['en']['items'][1:]:
        out += [f'### {q}', '', a, '']
    out += ['## This site', ''] + [f'- [{n}]({SITE}{path(c)})' for c, n in LANGS] + ['', f'Contact: {CONTACT}', '']
    return '\n'.join(out)


NOT_FOUND = '''<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Page not found – Oytaub</title><meta name="robots" content="noindex">
<link rel="icon" href="/assets/favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="/assets/site.css"></head>
<body><header><nav><a class="name" href="/">Oytaub</a></nav>
<h1>This page does not exist</h1><p lang="fr">Cette page n’existe pas.</p>
<p><a class="btn" href="/">See our games and apps</a></p></header></body></html>
'''
