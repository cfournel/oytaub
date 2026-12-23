"""Builds the static oytaub.com site (GitHub Pages): python3 build.py

Pages are generated from the texts below; commit the generated HTML too.
The Raft Diner privacy policy's source of truth is resto-radeau/docs/PRIVACY_POLICY.md:
change it there first, then here, in every language.
The policy of L'Énigme du Jour is in enigme_policy.py.
The home pages (texts and products) are in portal.py.
"""
import html, os

import enigme_policy
import portal

ROOT = os.path.dirname(os.path.abspath(__file__))
UPDATED = {'en': 'December 22, 2026', 'fr': '22 décembre 2026', 'es': '22 de diciembre de 2026',
           'de': '22. Dezember 2026', 'pt': '22 de dezembro de 2026'}
UPDATED_ENIGME = {'en': 'December 23, 2026', 'fr': '23 décembre 2026', 'es': '23 de diciembre de 2026',
                  'de': '23. Dezember 2026', 'pt': '23 de dezembro de 2026'}
CONTACT = 'contact@oytaub.com'

CSS = """
:root{--ink:#3b2a1a;--soft:#6b5644;--sea:#1b6a8f;--sand:#fff6df;--card:#fffdf7}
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
    intro=f'This policy explains what happens to your data when you play <b>Raft Diner</b> (also called <b>Resto Radeau</b>), the Android game published by Oytaub on Google Play. In short: we never ask who you are. The game relies on three Google services: ads (AdMob), achievements (Play Games) and, only if you allow them where the law requires it, usage statistics (Google Analytics).',
    sections=[
        ('What we collect', ['The game has no account and no server of its own. We never see your name, email address, contacts, photos or exact location. We only see statistics from Google Analytics and achievement totals from Play Games, as described below.']),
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
        ('Usage statistics (Google Analytics)', ['To find out what works in the game, we use Google Analytics for Firebase. In Europe, the game asks you first, and nothing is sent unless you agree. Elsewhere, statistics are on by default. You can turn them on or off at any time with the “Statistics” button at the end of each shift.',
            ('ul', ['what happens in the game: shifts started and finished, results, upgrades bought, achievements, ads shown;', 'information about your device: model, Android version, language, app version, and the country deduced from your connection;', 'a random identifier created for this installation of the game (app-instance ID).']),
            'These statistics are never used for advertising: advertising ID, ad personalisation and ad data sharing are turned off. Google Analytics keeps the details of events for 2 months and the data linked to the identifier for up to 14 months after you last play; we then only see totals.']),
        ('Achievements (Google Play Games)', ['If you have a Play Games profile, Google signs you in when the game starts and records the achievements you unlock and your total of guests served. They appear on your Play Games profile, according to your privacy settings there. We do not record your player name. You can delete this data in the Play Games app or in your Google account. Without a profile, the game works just the same.']),
        ('Purchase, rating and sharing', ['Ads can be removed with a single purchase. Google Play handles the payment: we never see your name or your card. The game only learns from Google Play whether the purchase was made, and keeps that answer on your phone. If statistics are on, the purchase is counted in them.', 'Google may show its own rating window; the game does not know whether you left a rating. When you invite a friend, you choose the app and the recipient; we see neither. The link says that the visit comes from an invitation, without saying from whom.']),
        ('Sharing and selling', ['We do not sell, rent or share any data. Apart from the Google services described above, the game sends nothing to anyone. Data sent to Google travels encrypted (HTTPS).']),
        ('Children', ['Raft Diner is made for players aged 13 and over, but its drawings may please younger players. That is why every player is treated as a child for advertising, as described above, and why the game never asks for a name, an address or a photo.']),
        ('Your rights', ['You can refuse or stop statistics at the end of any shift, and delete everything stored by the game, including the statistics identifier, by uninstalling it. We cannot link statistics to a person; for any request, write to us at the address below. For data processed by Google, use the controls described in Google\'s policies. Under the GDPR you may also lodge a complaint with your data protection authority (in France: the CNIL).']),
        ('Changes', ['If this policy changes, the new version will be published on this page with a new date.']),
        ('Contact', [f'Oytaub – <a href="mailto:{CONTACT}">{CONTACT}</a>']),
    ])

P['fr'] = dict(
    title='Resto Radeau – Politique de confidentialité',
    app='Resto Radeau (Raft Diner)',
    updated='Dernière mise à jour : ',
    intro=f'Cette politique explique ce que deviennent vos données quand vous jouez à <b>Resto Radeau</b> (aussi appelé <b>Raft Diner</b>), le jeu Android publié par Oytaub sur Google Play. En bref : nous ne vous demandons jamais qui vous êtes. Le jeu s\'appuie sur trois services de Google : les publicités (AdMob), les réussites (Play Jeux) et, seulement avec votre accord là où la loi l\'exige, des statistiques d\'utilisation (Google Analytics).',
    sections=[
        ('Ce que nous collectons', ['Le jeu n\'a ni compte ni serveur à lui. Nous ne voyons jamais votre nom, votre adresse e-mail, vos contacts, vos photos ni votre position exacte. Nous voyons seulement des statistiques de Google Analytics et des totaux de réussites de Play Jeux, comme décrit ci-dessous.']),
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
        ('Statistiques d’utilisation (Google Analytics)', ['Pour savoir ce qui marche dans le jeu, nous utilisons Google Analytics pour Firebase. En Europe, le jeu vous pose d’abord la question, et rien n’est envoyé sans votre accord. Ailleurs, les statistiques sont activées par défaut. Vous pouvez les activer ou les couper à tout moment avec le bouton « Statistiques », à la fin de chaque service.',
            ('ul', ['ce qui se passe dans le jeu : services commencés et terminés, résultats, améliorations achetées, réussites, publicités affichées ;', 'des informations sur votre appareil : modèle, version d’Android, langue, version de l’application, et le pays déduit de votre connexion ;', 'un identifiant aléatoire créé pour cette installation du jeu (identifiant d’instance d’application).']),
            'Ces statistiques ne servent jamais à la publicité : l’identifiant publicitaire, la personnalisation des annonces et le partage de données publicitaires sont désactivés. Google Analytics garde le détail des événements pendant 2 mois et les données liées à l’identifiant jusqu’à 14 mois après votre dernière partie ; ensuite, nous ne voyons plus que des totaux.']),
        ('Réussites (Google Play Jeux)', ['Si vous avez un profil Play Jeux, Google vous connecte au lancement du jeu et enregistre les réussites débloquées et votre total de clients servis. Elles apparaissent sur votre profil Play Jeux, selon vos réglages de confidentialité. Nous n’enregistrons pas votre nom de joueur. Vous pouvez effacer ces données dans l’application Play Jeux ou dans votre compte Google. Sans profil, le jeu fonctionne de la même façon.']),
        ('Achat, avis et partage', ['Un achat unique permet d’enlever les publicités. Google Play gère le paiement : nous ne voyons jamais votre nom ni votre carte. Le jeu apprend seulement de Google Play si l’achat a été fait, et garde cette réponse sur votre téléphone. Si les statistiques sont activées, l’achat y est compté.', 'Google peut afficher sa propre fenêtre d’avis ; le jeu ne sait pas si vous avez laissé un avis. Quand vous invitez un ami, vous choisissez l’application et le destinataire ; nous ne voyons ni l’un ni l’autre. Le lien indique que la visite vient d’une invitation, sans dire de qui.']),
        ('Partage et vente', ['Nous ne vendons, ne louons et ne partageons aucune donnée. En dehors des services de Google décrits ci-dessus, le jeu n\'envoie rien à personne. Les données envoyées à Google circulent chiffrées (HTTPS).']),
        ('Enfants', ['Resto Radeau est conçu pour les joueurs de 13 ans et plus, mais ses dessins peuvent plaire à des plus jeunes. C\'est pourquoi chaque joueur est traité comme un enfant pour la publicité, comme décrit ci-dessus, et pourquoi le jeu ne demande jamais de nom, d\'adresse ni de photo.']),
        ('Vos droits', ['Vous pouvez refuser ou arrêter les statistiques à la fin de chaque service, et effacer tout ce que le jeu a enregistré, identifiant de statistiques compris, en le désinstallant. Nous ne pouvons pas relier les statistiques à une personne ; pour toute demande, écrivez-nous à l\'adresse ci-dessous. Pour les données traitées par Google, utilisez les outils décrits dans les règles de Google. Vous pouvez aussi adresser une réclamation à la CNIL (www.cnil.fr).']),
        ('Modifications', ['Si cette politique change, la nouvelle version sera publiée sur cette page avec une nouvelle date.']),
        ('Contact', [f'Oytaub – <a href="mailto:{CONTACT}">{CONTACT}</a>']),
    ])

P['es'] = dict(
    title='Raft Diner – Política de privacidad',
    app='Raft Diner (Resto Radeau)',
    updated='Última actualización: ',
    intro='Esta política explica qué ocurre con tus datos cuando juegas a <b>Raft Diner</b> (también llamado <b>Resto Radeau</b>), el juego para Android publicado por Oytaub en Google Play. En resumen: nunca te preguntamos quién eres. El juego utiliza tres servicios de Google: anuncios (AdMob), logros (Play Juegos) y, solo si lo aceptas donde la ley lo exige, estadísticas de uso (Google Analytics).',
    sections=[
        ('Qué recogemos', ['El juego no tiene cuenta ni servidor propio. Nunca vemos tu nombre, tu correo electrónico, tus contactos, tus fotos ni tu ubicación exacta. Solo vemos estadísticas de Google Analytics y totales de logros de Play Juegos, como se describe más abajo.']),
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
        ('Estadísticas de uso (Google Analytics)', ['Para saber qué funciona en el juego, usamos Google Analytics para Firebase. En Europa, el juego te pregunta primero y no se envía nada si no aceptas. En otros lugares, las estadísticas están activadas de forma predeterminada. Puedes activarlas o desactivarlas en cualquier momento con el botón «Estadísticas» (en inglés, «Statistics») al final de cada turno.',
            ('ul', ['lo que ocurre en el juego: turnos empezados y terminados, resultados, mejoras compradas, logros, anuncios mostrados;', 'información sobre tu dispositivo: modelo, versión de Android, idioma, versión de la aplicación y el país deducido de tu conexión;', 'un identificador aleatorio creado para esta instalación del juego (ID de instancia de la aplicación).']),
            'Estas estadísticas nunca se usan para publicidad: el identificador de publicidad, la personalización de anuncios y el uso compartido de datos publicitarios están desactivados. Google Analytics conserva el detalle de los eventos durante 2 meses y los datos vinculados al identificador hasta 14 meses después de tu última partida; después solo vemos totales.']),
        ('Logros (Google Play Juegos)', ['Si tienes un perfil de Play Juegos, Google inicia tu sesión al abrir el juego y registra los logros que desbloqueas y tu total de clientes servidos. Aparecen en tu perfil de Play Juegos, según tu configuración de privacidad. No registramos tu nombre de jugador. Puedes borrar estos datos en la aplicación Play Juegos o en tu cuenta de Google. Sin perfil, el juego funciona igual.']),
        ('Compra, valoración e invitaciones', ['Los anuncios se pueden quitar con una sola compra. Google Play gestiona el pago: nunca vemos tu nombre ni tu tarjeta. El juego solo sabe por Google Play si se hizo la compra y guarda esa respuesta en tu teléfono. Si las estadísticas están activadas, la compra se cuenta en ellas.', 'Google puede mostrar su propia ventana de valoración; el juego no sabe si has dejado una. Cuando invitas a un amigo, tú eliges la aplicación y el destinatario; no vemos ninguno de los dos. El enlace indica que la visita viene de una invitación, sin decir de quién.']),
        ('Cesión y venta', ['No vendemos, alquilamos ni compartimos ningún dato. Aparte de los servicios de Google descritos arriba, el juego no envía nada a nadie. Los datos enviados a Google viajan cifrados (HTTPS).']),
        ('Menores', ['Raft Diner está pensado para jugadores de 13 años en adelante, pero sus dibujos pueden gustar a los más pequeños. Por eso, a efectos de publicidad, todos los jugadores se tratan como niños, como se describe arriba, y el juego nunca pide un nombre, una dirección ni una foto.']),
        ('Tus derechos', ['Puedes rechazar o detener las estadísticas al final de cada turno y borrar todo lo que el juego ha guardado, incluido el identificador de estadísticas, desinstalándolo. No podemos vincular las estadísticas a una persona; para cualquier solicitud, escríbenos a la dirección de abajo. Para los datos tratados por Google, usa las herramientas descritas en sus políticas. También puedes presentar una reclamación ante tu autoridad de protección de datos (en España, la AEPD).']),
        ('Cambios', ['Si esta política cambia, la nueva versión se publicará en esta página con una nueva fecha.']),
        ('Contacto', [f'Oytaub – <a href="mailto:{CONTACT}">{CONTACT}</a>']),
    ])

P['de'] = dict(
    title='Raft Diner – Datenschutzerklärung',
    app='Raft Diner (Resto Radeau)',
    updated='Zuletzt aktualisiert: ',
    intro='Diese Erklärung beschreibt, was mit deinen Daten geschieht, wenn du <b>Raft Diner</b> (auch <b>Resto Radeau</b> genannt) spielst, das Android-Spiel, das Oytaub bei Google Play veröffentlicht. Kurz gesagt: Wir fragen nie, wer du bist. Das Spiel nutzt drei Dienste von Google: Werbung (AdMob), Erfolge (Play Spiele) und – wo das Gesetz es verlangt, nur mit deiner Zustimmung – Nutzungsstatistiken (Google Analytics).',
    sections=[
        ('Was wir erheben', ['Das Spiel hat kein Konto und keinen eigenen Server. Wir sehen nie deinen Namen, deine E-Mail-Adresse, deine Kontakte, deine Fotos oder deinen genauen Standort. Wir sehen nur Statistiken von Google Analytics und Gesamtzahlen zu Erfolgen von Play Spiele, wie unten beschrieben.']),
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
        ('Nutzungsstatistiken (Google Analytics)', ['Um zu erfahren, was im Spiel gut funktioniert, nutzen wir Google Analytics für Firebase. In Europa fragt dich das Spiel zuerst, und ohne deine Zustimmung wird nichts gesendet. Anderswo sind die Statistiken standardmäßig aktiviert. Du kannst sie jederzeit am Ende jeder Schicht über die Schaltfläche „Statistiken“ (auf Englisch „Statistics“) ein- oder ausschalten.',
            ('ul', ['was im Spiel passiert: begonnene und beendete Schichten, Ergebnisse, gekaufte Verbesserungen, Erfolge, gezeigte Werbung;', 'Angaben zu deinem Gerät: Modell, Android-Version, Sprache, App-Version und das aus deiner Verbindung abgeleitete Land;', 'eine zufällige Kennung, die für diese Installation des Spiels erzeugt wird (App-Instanz-ID).']),
            'Diese Statistiken werden nie für Werbung verwendet: Werbe-ID, personalisierte Werbung und die Weitergabe von Werbedaten sind ausgeschaltet. Google Analytics speichert die Einzelheiten der Ereignisse 2 Monate lang und die mit der Kennung verknüpften Daten bis zu 14 Monate nach deinem letzten Spiel; danach sehen wir nur noch Gesamtzahlen.']),
        ('Erfolge (Google Play Spiele)', ['Wenn du ein Play-Spiele-Profil hast, meldet Google dich beim Start des Spiels an und speichert deine Erfolge und die Gesamtzahl deiner bedienten Gäste. Sie erscheinen in deinem Play-Spiele-Profil, je nach deinen Datenschutzeinstellungen. Wir speichern deinen Spielernamen nicht. Du kannst diese Daten in der App Play Spiele oder in deinem Google-Konto löschen. Ohne Profil funktioniert das Spiel genauso.']),
        ('Kauf, Bewertung und Einladungen', ['Die Werbung lässt sich mit einem einmaligen Kauf entfernen. Google Play wickelt die Zahlung ab: Wir sehen nie deinen Namen oder deine Karte. Das Spiel erfährt von Google Play nur, ob der Kauf erfolgt ist, und speichert diese Antwort auf deinem Handy. Sind die Statistiken eingeschaltet, wird der Kauf darin gezählt.', 'Google kann ein eigenes Bewertungsfenster anzeigen; das Spiel weiß nicht, ob du eine Bewertung abgegeben hast. Wenn du Freunde einlädst, wählst du App und Empfänger; wir sehen beides nicht. Der Link zeigt, dass der Besuch von einer Einladung kommt, aber nicht von wem.']),
        ('Weitergabe und Verkauf', ['Wir verkaufen, vermieten oder teilen keine Daten. Außer an die oben beschriebenen Dienste von Google sendet das Spiel nichts an andere. Daten an Google werden verschlüsselt übertragen (HTTPS).']),
        ('Kinder', ['Raft Diner ist für Spieler ab 13 Jahren gedacht, aber die Zeichnungen können auch Jüngeren gefallen. Deshalb wird bei der Werbung jeder Spieler wie ein Kind behandelt, wie oben beschrieben, und das Spiel fragt nie nach Name, Adresse oder Foto.']),
        ('Deine Rechte', ['Du kannst die Statistiken am Ende jeder Schicht ablehnen oder ausschalten. Alles, was das Spiel gespeichert hat, auch die Statistik-Kennung, löschst du durch Deinstallieren. Wir können die Statistiken keiner Person zuordnen; bei Anfragen schreib uns an die Adresse unten. Für die von Google verarbeiteten Daten nutze die in den Google-Richtlinien beschriebenen Einstellungen. Du kannst dich außerdem bei deiner Datenschutzaufsichtsbehörde beschweren.']),
        ('Änderungen', ['Ändert sich diese Erklärung, wird die neue Fassung mit neuem Datum auf dieser Seite veröffentlicht.']),
        ('Kontakt', [f'Oytaub – <a href="mailto:{CONTACT}">{CONTACT}</a>']),
    ])

P['pt'] = dict(
    title='Raft Diner – Política de privacidade',
    app='Raft Diner (Resto Radeau)',
    updated='Última atualização: ',
    intro='Esta política explica o que acontece com seus dados quando você joga <b>Raft Diner</b> (também chamado <b>Resto Radeau</b>), o jogo para Android publicado pela Oytaub no Google Play. Em resumo: nunca perguntamos quem você é. O jogo usa três serviços do Google: anúncios (AdMob), conquistas (Play Games) e, somente com sua autorização onde a lei exige, estatísticas de uso (Google Analytics).',
    sections=[
        ('O que coletamos', ['O jogo não tem conta nem servidor próprio. Nunca vemos seu nome, seu e-mail, seus contatos, suas fotos ou sua localização exata. Vemos apenas estatísticas do Google Analytics e totais de conquistas do Play Games, como descrito abaixo.']),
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
        ('Estatísticas de uso (Google Analytics)', ['Para saber o que funciona no jogo, usamos o Google Analytics para Firebase. Na Europa, o jogo pergunta primeiro, e nada é enviado sem a sua autorização. Em outros lugares, as estatísticas vêm ativadas por padrão. Você pode ativá-las ou desativá-las a qualquer momento com o botão “Estatísticas” (em inglês, “Statistics”) ao fim de cada turno.',
            ('ul', ['o que acontece no jogo: turnos iniciados e terminados, resultados, melhorias compradas, conquistas, anúncios exibidos;', 'informações sobre seu aparelho: modelo, versão do Android, idioma, versão do app e o país deduzido da sua conexão;', 'um identificador aleatório criado para esta instalação do jogo (ID da instância do app).']),
            'Essas estatísticas nunca são usadas para publicidade: o ID de publicidade, a personalização de anúncios e o compartilhamento de dados de anúncios estão desativados. O Google Analytics guarda os detalhes dos eventos por 2 meses e os dados ligados ao identificador por até 14 meses após sua última partida; depois disso, vemos apenas totais.']),
        ('Conquistas (Google Play Games)', ['Se você tem um perfil do Play Games, o Google faz seu login ao abrir o jogo e registra as conquistas desbloqueadas e seu total de clientes servidos. Elas aparecem no seu perfil do Play Games, de acordo com suas configurações de privacidade. Não registramos seu nome de jogador. Você pode apagar esses dados no app Play Games ou na sua Conta do Google. Sem perfil, o jogo funciona do mesmo jeito.']),
        ('Compra, avaliação e convites', ['Os anúncios podem ser removidos com uma única compra. O Google Play cuida do pagamento: nunca vemos seu nome nem seu cartão. O jogo só fica sabendo pelo Google Play se a compra foi feita e guarda essa resposta no seu celular. Se as estatísticas estiverem ativadas, a compra é contada nelas.', 'O Google pode mostrar a própria janela de avaliação; o jogo não sabe se você deixou uma avaliação. Quando você convida um amigo, escolhe o app e o destinatário; não vemos nenhum dos dois. O link indica que a visita vem de um convite, sem dizer de quem.']),
        ('Compartilhamento e venda', ['Não vendemos, alugamos nem compartilhamos nenhum dado. Além dos serviços do Google descritos acima, o jogo não envia nada a ninguém. Os dados enviados ao Google trafegam criptografados (HTTPS).']),
        ('Crianças', ['Raft Diner é feito para jogadores a partir de 13 anos, mas seus desenhos podem agradar aos mais novos. Por isso, para fins de publicidade, todos os jogadores são tratados como crianças, como descrito acima, e o jogo nunca pede nome, endereço ou foto.']),
        ('Seus direitos', ['Você pode recusar ou interromper as estatísticas ao fim de cada turno e apagar tudo o que o jogo salvou, inclusive o identificador de estatísticas, desinstalando-o. Não conseguimos ligar as estatísticas a uma pessoa; para qualquer pedido, escreva para o endereço abaixo. Para os dados tratados pelo Google, use as ferramentas descritas nas políticas do Google. Você também pode apresentar uma reclamação à autoridade de proteção de dados (no Brasil, a ANPD).']),
        ('Alterações', ['Se esta política mudar, a nova versão será publicada nesta página com uma nova data.']),
        ('Contato', [f'Oytaub – <a href="mailto:{CONTACT}">{CONTACT}</a>']),
    ])


def page(lang, title, body, desc, canonical, base, icon):
    alts = ''.join(f'<link rel="alternate" hreflang="{h}" href="https://oytaub.com{base}{"" if c == "en" else c + "/"}">\n'
                   for h, c in [(c, c) for c, _ in LANGS] + [('x-default', 'en')])
    return f'''<!DOCTYPE html>
<html lang="{lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{html.escape(title)}</title>
<meta name="description" content="{html.escape(desc)}">
<link rel="canonical" href="https://oytaub.com{canonical}">
{alts}<link rel="icon" href="{icon.replace('-128.webp', '.png')}">
<style>{CSS}</style>
</head>
<body><main>
{body}
<footer class="muted"><a href="/">Oytaub</a> · <a href="mailto:{CONTACT}">{CONTACT}</a></footer>
</main></body>
</html>
'''


def policy(lang, texts, base, icon, updated):
    d = texts[lang]
    url = base + ('' if lang == 'en' else lang + '/')
    nav = ' '.join(f'<b>{n}</b>' if c == lang else f'<a href="{base}{"" if c == "en" else c + "/"}" hreflang="{c}">{n}</a>' for c, n in LANGS)
    out = [f'<header><img src="{icon}" width="64" height="64" alt=""><div><h1>{d["title"]}</h1><div class="muted">{d["updated"]}{updated[lang]}</div></div></header>',
           f'<nav class="langs">{nav}</nav>', '<div class="card">', f'<p>{d["intro"]}</p>']
    for h, paras in d['sections']:
        out.append(f'<h2>{h}</h2>')
        for p in paras:
            if isinstance(p, tuple):
                out.append('<ul>' + ''.join(f'<li>{i}</li>' for i in p[1]) + '</ul>')
            else:
                out.append(f'<p>{p}</p>')
    out.append('</div>')
    return url, page(lang, d['title'], '\n'.join(out), d['title'], url, base, icon)


def write(url, text):
    path = os.path.join(ROOT, url.strip('/'), 'index.html') if url != '/' else os.path.join(ROOT, 'index.html')
    os.makedirs(os.path.dirname(path), exist_ok=True)
    open(path, 'w', encoding='utf-8').write(text)
    print('wrote', os.path.relpath(path, ROOT))


for c, _ in LANGS:
    write(portal.path(c), portal.home(c))
policies = [policy(c, P, '/raft-diner/privacy/', '/raft-diner/icon-128.webp', UPDATED) for c, _ in LANGS]
enigme = [policy(c, enigme_policy.policies(P, CONTACT), '/enigme-du-jour/privacy/', '/enigme/icon-180.png', UPDATED_ENIGME) for c, _ in LANGS]
delete = [policy(c, enigme_policy.deletions(P, CONTACT), '/enigme-du-jour/delete/', '/enigme/icon-180.png', UPDATED_ENIGME) for c, _ in LANGS]
for url, text in policies + enigme + delete:
    write(url, text)
for name, text in (('sitemap.xml', portal.sitemap(*({c: url for (c, _), (url, _) in zip(LANGS, p)} for p in (policies, enigme, delete)))),
                   ('llms.txt', portal.llms()), ('404.html', portal.NOT_FOUND)):
    open(os.path.join(ROOT, name), 'w', encoding='utf-8').write(text)
