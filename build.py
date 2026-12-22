"""Builds the static oytaub.com site (GitHub Pages): python3 build.py

Pages are generated from the texts below; commit the generated HTML too.
The Raft Diner privacy policy's source of truth is resto-radeau/docs/PRIVACY_POLICY.md:
change it there first, then here, in every language.
"""
import html, os

ROOT = os.path.dirname(os.path.abspath(__file__))
UPDATED = {'en': 'December 22, 2026', 'fr': '22 décembre 2026', 'es': '22 de diciembre de 2026',
           'de': '22. Dezember 2026', 'pt': '22 de dezembro de 2026'}
CONTACT = 'contact@oytaub.com'
PLAY = 'https://play.google.com/store/apps/details?id=com.oytaub.raftdiner'

CSS = """
:root{--ink:#3b2a1a;--soft:#6b5644;--sea:#2f8fb8;--sand:#fff6df;--card:#fffdf7}
*{box-sizing:border-box}body{margin:0;font:17px/1.6 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:var(--ink);background:var(--sand) linear-gradient(#bfe6f5,#e9f6fb 280px,var(--sand) 280px) no-repeat}
main{max-width:760px;margin:0 auto;padding:32px 20px 64px}
header{display:flex;align-items:center;gap:14px;margin-bottom:24px}header img{width:64px;height:64px;border-radius:14px;box-shadow:0 2px 8px #0002}
h1{font-size:1.9em;line-height:1.2;margin:0}h2{font-size:1.2em;margin:1.8em 0 .4em}
.card{background:var(--card);border-radius:16px;padding:24px 28px;box-shadow:0 2px 14px #0001}
a{color:var(--sea)}.muted{color:var(--soft);font-size:.92em}
nav.langs{margin:0 0 18px;font-size:.92em}nav.langs a,nav.langs b{margin-right:12px}
ul{padding-left:1.2em}li{margin:.25em 0}
.apps{display:grid;gap:16px}.app{display:flex;gap:16px;align-items:center}.app img{width:72px;height:72px;border-radius:16px}
footer{margin-top:28px;text-align:center}
"""

LANGS = [('en', 'English'), ('fr', 'Français'), ('es', 'Español'), ('de', 'Deutsch'), ('pt', 'Português')]

# Each policy: title, intro, then (heading, [paragraphs or ('ul', [items])]) sections.
P = {}
P['en'] = dict(
    title='Raft Diner – Privacy policy',
    app='Raft Diner (Resto Radeau)',
    updated='Last updated: ',
    intro=f'This policy explains what happens to your data when you play <b>Raft Diner</b> (also called <b>Resto Radeau</b>), the Android game published by Oytaub on Google Play. In short: we do not collect any personal data ourselves. The game shows ads from Google AdMob, which receives some technical data to show them.',
    sections=[
        ('What we collect', ['We, Oytaub, collect nothing: the game has no account, no sign-in, no analytics and no server of its own. We never see your name, email address, contacts, photos, location or anything you do in the game.']),
        ('What stays on your phone', ['Your progress (shift reached, coins, upgrades, sound setting) is saved only on your phone, in the app\'s storage. It is deleted when you uninstall the game or clear its data. If Android\'s backup is turned on, Android may include it in your own device backup, under your Google account.']),
        ('Advertising (Google AdMob)', [
            'The game is free and shows ads through Google AdMob, a service of Google. To show an ad, measure it and prevent fraud, the AdMob SDK sends Google some technical data:',
            ('ul', ['your IP address, from which an approximate location can be deduced;',
                    'information about your device and the app: model, Android version, language, app version;',
                    'an app-scoped identifier (App Set ID) and how you interact with the ads;',
                    'diagnostic data such as crash logs.']),
            'We have configured AdMob as strictly as possible, for every player: ads are <b>non-personalised</b> (no profile, no interest-based targeting), the request is marked as coming from a child or a user under the age of consent, only ads suitable for all ages (rating "G") are allowed, and the app does <b>not</b> access the Android advertising ID (the permission is removed).',
            'Where the law requires it (for example in the European Economic Area and the United Kingdom), a consent form from Google is shown before any ad.',
            f'Google processes this data under its own policy: <a href="https://policies.google.com/technologies/partner-sites">How Google uses information from sites or apps that use its services</a> and the <a href="https://policies.google.com/privacy">Google Privacy Policy</a>.']),
        ('Sharing and selling', ['We do not sell, rent or share any data. Apart from Google AdMob as described above, the game sends nothing to anyone. Data sent to Google travels encrypted (HTTPS).']),
        ('Children', ['Raft Diner is made for players aged 13 and over, but its drawings may please younger players. That is why every player is treated as a child for advertising, as described above, and why the game asks for no personal data at all.']),
        ('Your rights', ['As we hold no data about you, there is nothing for us to access, correct or delete. You can delete everything stored by the game by uninstalling it. For data processed by Google, use the controls described in Google\'s policies. Under the GDPR you may also lodge a complaint with your data protection authority (in France: the CNIL).']),
        ('Changes', ['If this policy changes, the new version will be published on this page with a new date.']),
        ('Contact', [f'Oytaub – <a href="mailto:{CONTACT}">{CONTACT}</a>']),
    ])

P['fr'] = dict(
    title='Resto Radeau – Politique de confidentialité',
    app='Resto Radeau (Raft Diner)',
    updated='Dernière mise à jour : ',
    intro=f'Cette politique explique ce que deviennent vos données quand vous jouez à <b>Resto Radeau</b> (aussi appelé <b>Raft Diner</b>), le jeu Android publié par Oytaub sur Google Play. En bref : nous ne collectons nous-mêmes aucune donnée personnelle. Le jeu affiche des publicités de Google AdMob, qui reçoit quelques données techniques pour les afficher.',
    sections=[
        ('Ce que nous collectons', ['Nous, Oytaub, ne collectons rien : le jeu n\'a ni compte, ni connexion, ni outil de mesure d\'audience, ni serveur à lui. Nous ne voyons jamais votre nom, votre adresse e-mail, vos contacts, vos photos, votre position ni ce que vous faites dans le jeu.']),
        ('Ce qui reste sur votre téléphone', ['Votre progression (service atteint, pièces, améliorations, réglage du son) est enregistrée uniquement sur votre téléphone, dans l\'espace de l\'application. Elle est effacée quand vous désinstallez le jeu ou videz ses données. Si la sauvegarde Android est activée, Android peut l\'inclure dans la sauvegarde de votre appareil, sur votre propre compte Google.']),
        ('Publicité (Google AdMob)', [
            'Le jeu est gratuit et affiche des publicités grâce à Google AdMob, un service de Google. Pour afficher une publicité, la mesurer et lutter contre la fraude, le SDK AdMob transmet à Google quelques données techniques :',
            ('ul', ['votre adresse IP, dont on peut déduire une position approximative ;',
                    'des informations sur votre appareil et l\'application : modèle, version d\'Android, langue, version de l\'application ;',
                    'un identifiant propre à l\'application (App Set ID) et vos interactions avec les publicités ;',
                    'des données de diagnostic, comme les rapports de plantage.']),
            'Nous avons réglé AdMob le plus strictement possible, pour tous les joueurs : les publicités sont <b>non personnalisées</b> (aucun profil, aucun ciblage par centres d\'intérêt), la demande est marquée comme venant d\'un enfant ou d\'un utilisateur n\'ayant pas l\'âge du consentement, seules les publicités adaptées à tous les âges (classement « G ») sont autorisées, et l\'application n\'accède <b>pas</b> à l\'identifiant publicitaire Android (l\'autorisation est retirée).',
            'Lorsque la loi l\'exige (par exemple dans l\'Espace économique européen et au Royaume-Uni), un formulaire de consentement de Google s\'affiche avant toute publicité.',
            'Google traite ces données selon ses propres règles : <a href="https://policies.google.com/technologies/partner-sites?hl=fr">Comment Google utilise les informations des sites ou applications qui utilisent ses services</a> et les <a href="https://policies.google.com/privacy?hl=fr">Règles de confidentialité de Google</a>.']),
        ('Partage et vente', ['Nous ne vendons, ne louons et ne partageons aucune donnée. En dehors de Google AdMob, comme décrit ci-dessus, le jeu n\'envoie rien à personne. Les données envoyées à Google circulent chiffrées (HTTPS).']),
        ('Enfants', ['Resto Radeau est conçu pour les joueurs de 13 ans et plus, mais ses dessins peuvent plaire à des plus jeunes. C\'est pourquoi chaque joueur est traité comme un enfant pour la publicité, comme décrit ci-dessus, et pourquoi le jeu ne demande aucune donnée personnelle.']),
        ('Vos droits', ['Comme nous ne détenons aucune donnée sur vous, il n\'y a rien à consulter, corriger ou effacer chez nous. Vous pouvez effacer tout ce que le jeu a enregistré en le désinstallant. Pour les données traitées par Google, utilisez les outils décrits dans les règles de Google. Vous pouvez aussi adresser une réclamation à la CNIL (www.cnil.fr).']),
        ('Modifications', ['Si cette politique change, la nouvelle version sera publiée sur cette page avec une nouvelle date.']),
        ('Contact', [f'Oytaub – <a href="mailto:{CONTACT}">{CONTACT}</a>']),
    ])

P['es'] = dict(
    title='Raft Diner – Política de privacidad',
    app='Raft Diner (Resto Radeau)',
    updated='Última actualización: ',
    intro='Esta política explica qué ocurre con tus datos cuando juegas a <b>Raft Diner</b> (también llamado <b>Resto Radeau</b>), el juego para Android publicado por Oytaub en Google Play. En resumen: nosotros no recogemos ningún dato personal. El juego muestra anuncios de Google AdMob, que recibe algunos datos técnicos para mostrarlos.',
    sections=[
        ('Qué recogemos', ['Nosotros, Oytaub, no recogemos nada: el juego no tiene cuenta, ni inicio de sesión, ni herramientas de analítica, ni servidor propio. Nunca vemos tu nombre, tu correo electrónico, tus contactos, tus fotos, tu ubicación ni lo que haces en el juego.']),
        ('Lo que se queda en tu teléfono', ['Tu progreso (turno alcanzado, monedas, mejoras, ajuste del sonido) se guarda solo en tu teléfono, en el almacenamiento de la aplicación. Se borra al desinstalar el juego o borrar sus datos. Si la copia de seguridad de Android está activada, Android puede incluirlo en la copia de seguridad de tu dispositivo, en tu propia cuenta de Google.']),
        ('Publicidad (Google AdMob)', [
            'El juego es gratuito y muestra anuncios mediante Google AdMob, un servicio de Google. Para mostrar un anuncio, medirlo y evitar el fraude, el SDK de AdMob envía a Google algunos datos técnicos:',
            ('ul', ['tu dirección IP, de la que se puede deducir una ubicación aproximada;',
                    'información sobre tu dispositivo y la aplicación: modelo, versión de Android, idioma, versión de la aplicación;',
                    'un identificador propio de la aplicación (App Set ID) y tus interacciones con los anuncios;',
                    'datos de diagnóstico, como los informes de fallos.']),
            'Hemos configurado AdMob de la forma más estricta posible, para todos los jugadores: los anuncios son <b>no personalizados</b> (sin perfil ni segmentación por intereses), la solicitud se marca como procedente de un niño o de un usuario por debajo de la edad de consentimiento, solo se permiten anuncios aptos para todas las edades (clasificación «G») y la aplicación <b>no</b> accede al identificador de publicidad de Android (el permiso está eliminado).',
            'Cuando la ley lo exige (por ejemplo, en el Espacio Económico Europeo y el Reino Unido), se muestra un formulario de consentimiento de Google antes de cualquier anuncio.',
            'Google trata estos datos según sus propias políticas: <a href="https://policies.google.com/technologies/partner-sites?hl=es">Cómo utiliza Google la información de sitios web o aplicaciones que utilizan sus servicios</a> y la <a href="https://policies.google.com/privacy?hl=es">Política de Privacidad de Google</a>.']),
        ('Cesión y venta', ['No vendemos, alquilamos ni compartimos ningún dato. Aparte de Google AdMob, como se describe arriba, el juego no envía nada a nadie. Los datos enviados a Google viajan cifrados (HTTPS).']),
        ('Menores', ['Raft Diner está pensado para jugadores de 13 años en adelante, pero sus dibujos pueden gustar a los más pequeños. Por eso, a efectos de publicidad, todos los jugadores se tratan como niños, como se describe arriba, y el juego no pide ningún dato personal.']),
        ('Tus derechos', ['Como no tenemos ningún dato sobre ti, no hay nada que consultar, corregir o borrar por nuestra parte. Puedes borrar todo lo que el juego ha guardado desinstalándolo. Para los datos tratados por Google, usa las herramientas descritas en sus políticas. También puedes presentar una reclamación ante tu autoridad de protección de datos (en España, la AEPD).']),
        ('Cambios', ['Si esta política cambia, la nueva versión se publicará en esta página con una nueva fecha.']),
        ('Contacto', [f'Oytaub – <a href="mailto:{CONTACT}">{CONTACT}</a>']),
    ])

P['de'] = dict(
    title='Raft Diner – Datenschutzerklärung',
    app='Raft Diner (Resto Radeau)',
    updated='Zuletzt aktualisiert: ',
    intro='Diese Erklärung beschreibt, was mit deinen Daten geschieht, wenn du <b>Raft Diner</b> (auch <b>Resto Radeau</b> genannt) spielst, das Android-Spiel, das Oytaub bei Google Play veröffentlicht. Kurz gesagt: Wir selbst erheben keine personenbezogenen Daten. Das Spiel zeigt Werbung von Google AdMob, das dafür einige technische Daten erhält.',
    sections=[
        ('Was wir erheben', ['Wir, Oytaub, erheben nichts: Das Spiel hat kein Konto, keine Anmeldung, keine Analysewerkzeuge und keinen eigenen Server. Wir sehen nie deinen Namen, deine E-Mail-Adresse, deine Kontakte, deine Fotos, deinen Standort oder was du im Spiel tust.']),
        ('Was auf deinem Handy bleibt', ['Dein Fortschritt (erreichte Schicht, Münzen, Verbesserungen, Toneinstellung) wird nur auf deinem Handy im Speicher der App gespeichert. Er wird gelöscht, wenn du das Spiel deinstallierst oder seine Daten löschst. Ist die Android-Sicherung aktiviert, kann Android ihn in die Sicherung deines Geräts in deinem eigenen Google-Konto aufnehmen.']),
        ('Werbung (Google AdMob)', [
            'Das Spiel ist kostenlos und zeigt Werbung über Google AdMob, einen Dienst von Google. Um eine Anzeige zu zeigen, zu messen und Betrug zu verhindern, sendet das AdMob-SDK einige technische Daten an Google:',
            ('ul', ['deine IP-Adresse, aus der sich ein ungefährer Standort ableiten lässt;',
                    'Angaben zu deinem Gerät und zur App: Modell, Android-Version, Sprache, App-Version;',
                    'eine app-bezogene Kennung (App Set ID) und deine Interaktionen mit den Anzeigen;',
                    'Diagnosedaten wie Absturzberichte.']),
            'Wir haben AdMob für alle Spieler so streng wie möglich eingestellt: Die Anzeigen sind <b>nicht personalisiert</b> (kein Profil, keine interessenbasierte Ausrichtung), die Anfrage wird als von einem Kind bzw. einem Nutzer unter dem Einwilligungsalter stammend gekennzeichnet, nur für alle Altersgruppen geeignete Anzeigen (Einstufung „G“) sind erlaubt, und die App greift <b>nicht</b> auf die Android-Werbe-ID zu (die Berechtigung ist entfernt).',
            'Wo das Gesetz es verlangt (zum Beispiel im Europäischen Wirtschaftsraum und im Vereinigten Königreich), wird vor jeder Werbung ein Einwilligungsformular von Google angezeigt.',
            'Google verarbeitet diese Daten nach seinen eigenen Regeln: <a href="https://policies.google.com/technologies/partner-sites?hl=de">Wie Google Daten von Websites oder Apps verwendet, auf bzw. in denen unsere Dienste genutzt werden</a> und die <a href="https://policies.google.com/privacy?hl=de">Datenschutzerklärung von Google</a>.']),
        ('Weitergabe und Verkauf', ['Wir verkaufen, vermieten oder teilen keine Daten. Außer an Google AdMob, wie oben beschrieben, sendet das Spiel nichts an niemanden. Daten an Google werden verschlüsselt übertragen (HTTPS).']),
        ('Kinder', ['Raft Diner ist für Spieler ab 13 Jahren gedacht, aber die Zeichnungen können auch Jüngeren gefallen. Deshalb wird bei der Werbung jeder Spieler wie ein Kind behandelt, wie oben beschrieben, und das Spiel fragt keinerlei personenbezogene Daten ab.']),
        ('Deine Rechte', ['Da wir keine Daten über dich haben, gibt es bei uns nichts einzusehen, zu berichtigen oder zu löschen. Alles, was das Spiel gespeichert hat, löschst du durch Deinstallieren. Für die von Google verarbeiteten Daten nutze die in den Google-Richtlinien beschriebenen Einstellungen. Du kannst dich außerdem bei deiner Datenschutzaufsichtsbehörde beschweren.']),
        ('Änderungen', ['Ändert sich diese Erklärung, wird die neue Fassung mit neuem Datum auf dieser Seite veröffentlicht.']),
        ('Kontakt', [f'Oytaub – <a href="mailto:{CONTACT}">{CONTACT}</a>']),
    ])

P['pt'] = dict(
    title='Raft Diner – Política de privacidade',
    app='Raft Diner (Resto Radeau)',
    updated='Última atualização: ',
    intro='Esta política explica o que acontece com seus dados quando você joga <b>Raft Diner</b> (também chamado <b>Resto Radeau</b>), o jogo para Android publicado pela Oytaub no Google Play. Em resumo: nós não coletamos nenhum dado pessoal. O jogo exibe anúncios do Google AdMob, que recebe alguns dados técnicos para exibi-los.',
    sections=[
        ('O que coletamos', ['Nós, da Oytaub, não coletamos nada: o jogo não tem conta, login, ferramentas de análise nem servidor próprio. Nunca vemos seu nome, seu e-mail, seus contatos, suas fotos, sua localização ou o que você faz no jogo.']),
        ('O que fica no seu celular', ['Seu progresso (turno alcançado, moedas, melhorias, ajuste de som) é salvo apenas no seu celular, no armazenamento do app. Ele é apagado quando você desinstala o jogo ou limpa os dados dele. Se o backup do Android estiver ativado, o Android pode incluí-lo no backup do seu aparelho, na sua própria Conta do Google.']),
        ('Publicidade (Google AdMob)', [
            'O jogo é gratuito e exibe anúncios por meio do Google AdMob, um serviço do Google. Para exibir um anúncio, medi-lo e evitar fraudes, o SDK do AdMob envia ao Google alguns dados técnicos:',
            ('ul', ['seu endereço IP, a partir do qual é possível deduzir uma localização aproximada;',
                    'informações sobre seu aparelho e o app: modelo, versão do Android, idioma, versão do app;',
                    'um identificador próprio do app (App Set ID) e suas interações com os anúncios;',
                    'dados de diagnóstico, como relatórios de falhas.']),
            'Configuramos o AdMob da forma mais restrita possível, para todos os jogadores: os anúncios são <b>não personalizados</b> (sem perfil nem segmentação por interesses), a solicitação é marcada como vinda de uma criança ou de um usuário abaixo da idade de consentimento, só são permitidos anúncios adequados para todas as idades (classificação "G") e o app <b>não</b> acessa o ID de publicidade do Android (a permissão foi removida).',
            'Onde a lei exige (por exemplo, no Espaço Econômico Europeu e no Reino Unido), um formulário de consentimento do Google é exibido antes de qualquer anúncio.',
            'O Google trata esses dados de acordo com as próprias políticas: <a href="https://policies.google.com/technologies/partner-sites?hl=pt-BR">Como o Google usa as informações de sites ou apps que utilizam nossos serviços</a> e a <a href="https://policies.google.com/privacy?hl=pt-BR">Política de Privacidade do Google</a>.']),
        ('Compartilhamento e venda', ['Não vendemos, alugamos nem compartilhamos nenhum dado. Além do Google AdMob, como descrito acima, o jogo não envia nada a ninguém. Os dados enviados ao Google trafegam criptografados (HTTPS).']),
        ('Crianças', ['Raft Diner é feito para jogadores a partir de 13 anos, mas seus desenhos podem agradar aos mais novos. Por isso, para fins de publicidade, todos os jogadores são tratados como crianças, como descrito acima, e o jogo não pede nenhum dado pessoal.']),
        ('Seus direitos', ['Como não temos nenhum dado sobre você, não há nada a consultar, corrigir ou apagar do nosso lado. Você pode apagar tudo o que o jogo salvou desinstalando-o. Para os dados tratados pelo Google, use as ferramentas descritas nas políticas do Google. Você também pode apresentar uma reclamação à autoridade de proteção de dados (no Brasil, a ANPD).']),
        ('Alterações', ['Se esta política mudar, a nova versão será publicada nesta página com uma nova data.']),
        ('Contato', [f'Oytaub – <a href="mailto:{CONTACT}">{CONTACT}</a>']),
    ])


def page(lang, title, body, desc, canonical):
    return f'''<!DOCTYPE html>
<html lang="{lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{html.escape(title)}</title>
<meta name="description" content="{html.escape(desc)}">
<link rel="canonical" href="https://oytaub.com{canonical}">
<link rel="icon" href="/raft-diner/icon.png">
<style>{CSS}</style>
</head>
<body><main>
{body}
<footer class="muted"><a href="/">Oytaub</a> · <a href="mailto:{CONTACT}">{CONTACT}</a></footer>
</main></body>
</html>
'''


def policy(lang):
    d = P[lang]
    url = '/raft-diner/privacy/' + ('' if lang == 'en' else lang + '/')
    nav = ' '.join(f'<b>{n}</b>' if c == lang else f'<a href="/raft-diner/privacy/{"" if c == "en" else c + "/"}" hreflang="{c}">{n}</a>' for c, n in LANGS)
    out = [f'<header><img src="/raft-diner/icon.png" alt=""><div><h1>{d["title"]}</h1><div class="muted">{d["updated"]}{UPDATED[lang]}</div></div></header>',
           f'<nav class="langs">{nav}</nav>', '<div class="card">', f'<p>{d["intro"]}</p>']
    for h, paras in d['sections']:
        out.append(f'<h2>{h}</h2>')
        for p in paras:
            if isinstance(p, tuple):
                out.append('<ul>' + ''.join(f'<li>{i}</li>' for i in p[1]) + '</ul>')
            else:
                out.append(f'<p>{p}</p>')
    out.append('</div>')
    return url, page(lang, d['title'], '\n'.join(out), d['title'], url)


def home():
    body = f'''<header><div><h1>Oytaub</h1><div class="muted">Independent games and apps · Jeux et applications indépendants</div></div></header>
<div class="card apps">
<div class="app"><img src="/raft-diner/icon.png" alt="Raft Diner"><div><b>Raft Diner</b> (Resto Radeau)<br>
<span class="muted">Seat hungry animals in a floating diner and keep the raft from tipping over.</span><br>
<a href="{PLAY}">Google Play</a> · <a href="/raft-diner/privacy/">Privacy policy</a> · <a href="/raft-diner/privacy/fr/">Confidentialité</a></div></div>
<div class="app"><div><b>Onira</b><br><span class="muted">Hypnosis for sleep and stress · Hypnose pour le sommeil et le stress.</span><br>
<a href="https://onirahypno.com/">onirahypno.com</a></div></div>
</div>
<p class="muted">Contact: <a href="mailto:{CONTACT}">{CONTACT}</a></p>'''
    return page('en', 'Oytaub – Independent games and apps', body, 'Oytaub publishes independent games and apps: Raft Diner, Onira.', '/')


def write(url, text):
    path = os.path.join(ROOT, url.strip('/'), 'index.html') if url != '/' else os.path.join(ROOT, 'index.html')
    os.makedirs(os.path.dirname(path), exist_ok=True)
    open(path, 'w', encoding='utf-8').write(text)
    print('wrote', os.path.relpath(path, ROOT))


write('/', home())
for c, _ in LANGS:
    write(*policy(c))
