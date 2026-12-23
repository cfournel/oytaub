/* Tous les textes du jeu, sauf les affaires (cases.<langue>.js).
   {A} {B} : prénoms cités ; {A:x/y} selon le genre de A ; {2:x/y} y si A et B sont des femmes ;
   {x/y} selon le genre de la personne qui parle ou dont on parle. */
(function (root) {
  'use strict';
  var T = {};
  /* traits : affirmation | négation | un seul | pluriel */
  T.fr = {
    locale: 'fr-FR', num: 'zéro un deux trois quatre cinq six sept huit',
    traits: {
      beret: 'porte un béret|ne porte pas de béret|un béret|bérets', bonnet: 'porte un bonnet|ne porte pas de bonnet|un bonnet|bonnets',
      casquette: 'porte une casquette|ne porte pas de casquette|une casquette|casquettes', paille: 'porte un chapeau de paille|ne porte pas de chapeau de paille|un chapeau de paille|chapeaux de paille',
      tete: 'a la tête couverte|est tête nue|une tête couverte|têtes couvertes', lunettes: 'porte des lunettes|ne porte pas de lunettes|une paire de lunettes|paires de lunettes',
      echarpe: 'porte une écharpe|ne porte pas d’écharpe|une écharpe|écharpes', noeud: 'porte un nœud papillon|ne porte pas de nœud papillon|un nœud papillon|nœuds papillon',
      moustache: 'a une moustache|n’a pas de moustache|une moustache|moustaches', tasse: 'tient une tasse|ne tient pas de tasse|une tasse|tasses',
      glace: 'tient une glace|ne tient pas de glace|une glace|glaces', livre: 'tient un livre|ne tient pas de livre|un livre|livres',
      rouge: 'a un manteau rouge|n’a pas de manteau rouge|un manteau rouge|manteaux rouges', bleu: 'a un manteau bleu|n’a pas de manteau bleu|un manteau bleu|manteaux bleus',
      vert: 'a un manteau vert|n’a pas de manteau vert|un manteau vert|manteaux verts', jaune: 'a un manteau jaune|n’a pas de manteau jaune|un manteau jaune|manteaux jaunes',
      vrouge: 'a une veste rouge|n’a pas de veste rouge|une veste rouge|vestes rouges', vbleu: 'a une veste bleue|n’a pas de veste bleue|une veste bleue|vestes bleues',
      vvert: 'a une veste verte|n’a pas de veste verte|une veste verte|vestes vertes', vjaune: 'a une veste jaune|n’a pas de veste jaune|une veste jaune|vestes jaunes'
    },
    say: {
      trait: ['Le coupable {t}.', 'J’ai tout vu : le coupable {t}.', 'Une chose est sûre, le coupable {t}.'],
      rang1: ['Le coupable est au premier rang.', 'Cherchez devant : le coupable est au premier rang.', 'Le coupable s’est mis au premier rang. Quel culot !'],
      rang0: ['Le coupable est au rang du fond.', 'Cherchez derrière : le coupable est au rang du fond.', 'Le coupable se cache au rang du fond.'],
      pres: ['Le coupable est juste à côté de moi, dans mon rang.', 'J’ai posé juste à côté du coupable, dans le même rang !', 'Regardez mes voisins de rang : le coupable me touche presque.'],
      presn: ['Le coupable n’est pas juste à côté de moi.', 'Mes voisins directs sur la photo n’ont rien fait.', 'À côté de moi, il n’y a que des innocents.'],
      duo: ['C’est {A} ou {B}.', 'J’hésite entre {A} et {B}, mais c’est {2:l’un/l’une} des deux.', '{A} ou {B} : ne cherchez pas plus loin.'],
      pas: ['Ce n’est pas {A}.', '{A} n’a rien fait.', 'Laissez {A} tranquille, ce n’est pas {A:lui/elle}.'],
      pasn: ['C’est {A}, j’en suis {certain/certaine}.', 'Le coupable, c’est {A} !', '{A} a fait le coup.'],
      moi: ['Ce n’est pas moi !', 'Moi ? Je n’ai rien fait.', 'Je suis {innocent/innocente}, voyons.'],
      dit: ['{A} dit la vérité.', 'Vous pouvez croire {A}.', 'Ce que dit {A} est vrai.'],
      ditn: ['{A} ment.', 'N’écoutez pas {A}, c’est un mensonge.', '{A} vous raconte des histoires.'],
      xor: 'Entre {A} et {B}, une seule personne ment.', xorn: 'Entre {A} et {B} : soit les deux mentent, soit les deux disent vrai.',
      photo: 'Sur la photo, on compte exactement {k}.'
    },
    why: { clash: 'les témoignages se contredisent.', truth: 'son témoignage serait vrai, or le coupable ment toujours.', count: 'il y aurait {k} menteurs, pas {n}.', count1: 'il y aurait un seul menteur, pas {n}.', or: ' ou ' },
    jobs: { marcel: 'boulanger', odile: 'retraitée de la poste', fatou: 'médecin', lucien: 'garde champêtre', ines: 'fleuriste', gaston: 'garagiste', mireille: 'patronne du café', karim: 'instituteur', suzanne: 'maire', theo: 'apprenti pâtissier', colette: 'libraire', baptiste: 'chef de fanfare', nour: 'vétérinaire', anatole: 'horloger' },
    ui: {
      title: 'L’Énigme du Jour', aide: 'Règles du jeu', jours: 'Autres enquêtes', son0: 'Couper le son', son1: 'Remettre le son', reglages: 'Réglages',
      rule: '{K} personnes mentent, dont le coupable.', num: '{d}, enquête n° {n}', go: 'Mener l’enquête', resume: 'Reprendre l’enquête', daily: 'Enquête du jour',
      liars: 'Menteurs : {k}/{n}', yes: 'Dit vrai', no: 'Ment', sureY: 'Dit vrai, c’est vérifié', sureN: 'Ment, c’est vérifié',
      hint: 'Indice ({n})', noHint: 'Plus d’indice', hintAd: 'Indice en vidéo', accuse: 'Accuser', accuseLast: 'Accuser (dernier essai)', card: 'Fiche : {A}',
      bare: 'tête nue', row1: 'Au premier rang.', row0: 'Au rang du fond.', out: 'Écarter des suspects', back: 'Remettre parmi les suspects', accuseX: 'Accuser {A}', wrong: 'Vous {A:l’avez déjà accusé/l’avez déjà accusée} à tort.', close: 'Fermer',
      who: 'Qui a fait le coup ?', last: 'C’est votre dernier essai.', one: 'Vous avez droit à une seule erreur.', pick: 'Choisissez un suspect', think: 'Réfléchir encore',
      notX: 'Ce n’est pas {A}', ifX: 'Si {A} avait fait le coup, ', left: 'Il vous reste un essai.', goOn: 'Reprendre l’enquête',
      hintY: '{A} dit vrai', hintN: '{A} ment', hintT: 'C’est vérifié, vous pouvez vous appuyer dessus. L’indice sera visible dans votre score.', ok: 'Compris',
      again: 'Une dernière chance ?', againT: 'Vos deux essais sont passés. Une courte vidéo vous donne un essai de plus.', againFree: 'Vos deux essais sont passés. Voulez-vous un essai de plus ?', againB: 'Un essai de plus', giveUp: 'Voir la solution', noVideo: 'Pas de vidéo disponible pour l’instant.',
      win0: 'Sans faute', win: 'Affaire résolue', lose: 'Affaire non résolue', was: 'C’était bien {A}', wasL: 'C’était {A}',
      score: 'Votre score', 
      am: 'Mes amis', amTile: 'Classement entre amis', amSub: 'Comparez vos temps chaque jour', amFirst: 'En tête de vos amis', amPos: '{k}e sur {n}', amGap: 'À {d} de {a}', amWait: 'Déjà joué : {k} sur {n}', amAlone: 'Invitez un premier ami', week: 'Cette semaine', you: 'Vous', hint1: '1 indice', hints: '{n} indices', err1: '1 erreur', errs: '{n} erreurs', fled: 'Coupable en fuite', lost: 'Raté', notYet: 'Pas encore joué', solved: 'Enquêtes résolues : {n}', amFoot: 'Un indice ajoute 30 secondes, une erreur 1 minute. Le meilleur temps du jour marque un point pour la semaine.', code: 'J’ai un code d’ami', codeT: 'Code d’ami', codeBad: 'Ce code n’existe pas.', okB: 'Valider', invT: '{a} vous invite à comparer vos temps', invS: 'Chaque jour, la même enquête pour tous vos amis. Qui trouvera le plus vite ?', invS2: 'Vous entrez dans la liste d’amis l’un de l’autre.', pseudo: 'Votre pseudo', face: 'Votre portrait', accept: 'Accepter l’invitation', create: 'Créer mon classement', amPriv: 'Seuls vos amis voient vos temps. Votre pseudo est visible par ceux qui ont votre lien. Ni compte, ni adresse e-mail.', net: 'Connexion impossible. Réessayez dans un instant.', me: 'Mon profil', save1: 'Enregistrer', remove: 'Retirer', leave: 'Quitter le classement', leaveT: 'Votre pseudo, vos temps et votre liste d’amis seront effacés pour toujours.', leaveB: 'Tout effacer', report: 'Un pseudo choquant ? Retirez cet ami et écrivez à contact@oytaub.com.', shareA: '{t} : chaque jour, la même enquête pour tous. Qui trouvera le plus vite ? Mon code d’ami : {c}', pt: '{n} pt', hasApp: 'Vous avez l’application ? Touchez « J’ai un code d’ami » et entrez {c}.',
      home: 'Accueil', cases: 'Enquêtes', inviteS: 'Inviter', wk0: 'Lancez votre série aujourd’hui', wk1: 'Série : 1 jour', wkEnd: 'Jouez avant minuit', wkOk: 'À demain !', invite: 'Inviter un ami', invited: 'Invitation copiée', inviteT: '{t} : chaque jour, une photo de groupe, des témoins qui mentent et un coupable à trouver. Qui trouvera le premier ?', share: 'Partager mon score', copied: 'Score copié', next: 'Prochaine enquête', nextT: 'Une nouvelle affaire arrive chaque jour à minuit. Elles sont courtes le lundi et corsées le dimanche.', other: 'Rattraper une autre enquête', playDaily: 'Jouer l’enquête du jour',
      book: 'Votre carnet', s1: 'enquêtes', s2: 'résolues', s3: 'sans faute', s4: 'jours de suite',
      sol: 'La solution', solT: 'Une seule hypothèse tient debout.', toldY: '{A} disait vrai.', toldN: '{A} mentait.', itIs: 'Avec {A} comme coupable, le compte est bon.', itWere: 'Si c’était {A}, ',
      shN: '{t} n° {n}', shWin: 'Coupable démasqué en {m} min {s}', shLose: 'Le coupable court encore', shStreak: 'Série : {n} jours',
      all: 'Toutes les enquêtes', allT: 'Seule l’enquête du jour compte pour votre série.', todo: 'À résoudre', done: 'Résolue', failed: 'Ratée', going: 'En cours', today: 'Aujourd’hui', susp: '{n} suspects',
      how: 'Comment mener l’enquête', h1: 'Chaque habitant de la photo fait une déclaration. On vous dit combien de personnes mentent.', h2: '<strong>Le coupable ment toujours.</strong> Les autres menteurs sont innocents, ils ont juste quelque chose à cacher.', h3: 'Regardez bien la photo : chapeaux, lunettes, tenues, objets et places comptent.', h4: 'Notez qui dit vrai et qui ment. Touchez une personne pour l’écarter des suspects.', h5: 'Accusez quand vous êtes sûr de vous. Vous avez droit à une seule erreur.', h6: 'Pour vous lancer : imaginez que l’un des suspects est coupable, puis comptez les mensonges. Si le compte n’y est pas, ce n’est pas lui.', start: 'C’est parti',
      lang: 'Langue', remind: 'Rappel quotidien', remindT: 'Une notification quand l’enquête du jour vous attend, sauf si vous l’avez déjà résolue.', remindOff: 'Désactivé', remindNo: 'Les notifications sont bloquées pour ce jeu. Autorisez-les dans les réglages du téléphone.', remindAsk: 'Un rappel pour demain ?', remindYes: 'Me prévenir à {h}', later: 'Non merci', note: 'L’enquête du jour vous attend',
      ads: 'Publicités', adsT: 'Un seul achat retire toutes les publicités, pour toujours. Les indices et essais en vidéo deviennent gratuits.', buy: 'Retirer les publicités, {p}', noPrice: 'L’achat n’est pas disponible pour l’instant.', owned: 'Les publicités sont retirées. Merci !', pending: 'Le paiement est en attente. Les publicités partiront dès qu’il sera validé.', buyErr: 'L’achat n’a pas abouti. Rien n’a été débité.', privacy: 'Politique de confidentialité', consent: 'Choix publicitaires',
      statsQ: 'Nous aider à améliorer le jeu ?', statsT: 'Avec votre accord, Google Analytics nous envoie des statistiques : enquêtes jouées, indices, temps passé, pays, modèle d’appareil. Jamais votre nom, ni de pub ciblée. Vous pouvez changer d’avis dans les réglages.', statsYes: 'D’accord', statsNo: 'Non merci', statsOn: 'Statistiques : activées', statsOff: 'Statistiques : désactivées'
    }
  };
  T.en = {
    locale: 'en-US', num: 'zero one two three four five six seven eight',
    traits: {
      beret: 'is wearing a beret|isn’t wearing a beret|one beret|berets', bonnet: 'is wearing a woolly hat|isn’t wearing a woolly hat|one woolly hat|woolly hats',
      casquette: 'is wearing a cap|isn’t wearing a cap|one cap|caps', paille: 'is wearing a straw hat|isn’t wearing a straw hat|one straw hat|straw hats',
      tete: 'has something on their head|is bareheaded|one covered head|covered heads', lunettes: 'wears glasses|doesn’t wear glasses|one pair of glasses|pairs of glasses',
      echarpe: 'is wearing a scarf|isn’t wearing a scarf|one scarf|scarves', noeud: 'is wearing a bow tie|isn’t wearing a bow tie|one bow tie|bow ties',
      moustache: 'has a moustache|has no moustache|one moustache|moustaches', tasse: 'is holding a cup|isn’t holding a cup|one cup|cups',
      glace: 'is holding an ice cream|isn’t holding an ice cream|one ice cream|ice creams', livre: 'is holding a book|isn’t holding a book|one book|books',
      rouge: 'has a red coat|doesn’t have a red coat|one red coat|red coats', bleu: 'has a blue coat|doesn’t have a blue coat|one blue coat|blue coats',
      vert: 'has a green coat|doesn’t have a green coat|one green coat|green coats', jaune: 'has a yellow coat|doesn’t have a yellow coat|one yellow coat|yellow coats',
      vrouge: 'has a red jacket|doesn’t have a red jacket|one red jacket|red jackets', vbleu: 'has a blue jacket|doesn’t have a blue jacket|one blue jacket|blue jackets',
      vvert: 'has a green jacket|doesn’t have a green jacket|one green jacket|green jackets', vjaune: 'has a yellow jacket|doesn’t have a yellow jacket|one yellow jacket|yellow jackets'
    },
    say: {
      trait: ['The culprit {t}.', 'I saw everything: the culprit {t}.', 'One thing is certain, the culprit {t}.'],
      rang1: ['The culprit is in the front row.', 'Look at the front: the culprit is in the front row.', 'The culprit stood in the front row. What a nerve!'],
      rang0: ['The culprit is in the back row.', 'Look at the back: the culprit is in the back row.', 'The culprit is hiding in the back row.'],
      pres: ['The culprit is right next to me, in my row.', 'I posed right next to the culprit, in the same row!', 'Look at my neighbours in the row: the culprit is almost touching me.'],
      presn: ['The culprit isn’t right next to me.', 'The people right next to me in the photo did nothing.', 'There are only innocent people next to me.'],
      duo: ['It’s {A} or {B}.', 'I can’t choose between {A} and {B}, but it’s one of the two.', '{A} or {B}: look no further.'],
      pas: ['It isn’t {A}.', '{A} did nothing.', 'Leave {A} alone, it wasn’t {A:him/her}.'],
      pasn: ['It’s {A}, I’m sure of it.', 'The culprit is {A}!', '{A} did it.'],
      moi: ['It wasn’t me!', 'Me? I did nothing.', 'I’m innocent, of course.'],
      dit: ['{A} is telling the truth.', 'You can believe {A}.', 'What {A} says is true.'],
      ditn: ['{A} is lying.', 'Don’t listen to {A}, it’s a lie.', '{A} is telling you stories.'],
      xor: 'Of {A} and {B}, exactly one is lying.', xorn: '{A} and {B}: either both are lying or both are telling the truth.',
      photo: 'There are exactly {k} in the photo.', photo1: 'There is exactly {k} in the photo.'
    },
    why: { clash: 'the statements would contradict each other.', truth: '{his/her} statement would be true, but the culprit always lies.', count: 'there would be {k} liars, not {n}.', count1: 'there would be only one liar, not {n}.', or: ' or ' },
    jobs: { marcel: 'baker', odile: 'retired postwoman', fatou: 'doctor', lucien: 'village warden', ines: 'florist', gaston: 'mechanic', mireille: 'café owner', karim: 'schoolteacher', suzanne: 'mayor', theo: 'apprentice pastry chef', colette: 'bookseller', baptiste: 'bandleader', nour: 'vet', anatole: 'clockmaker' },
    ui: {
      title: 'Small Town Liars', aide: 'How to play', jours: 'Other cases', son0: 'Turn sound off', son1: 'Turn sound on', reglages: 'Settings',
      rule: '{K} people are lying, including the culprit.', num: '{d}, case no. {n}', go: 'Investigate', resume: 'Resume the case', daily: 'Today’s case',
      liars: 'Liars: {k}/{n}', yes: 'Truth', no: 'Lie', sureY: 'Telling the truth, verified', sureN: 'Lying, verified',
      hint: 'Hint ({n})', noHint: 'No hints left', hintAd: 'Video hint', accuse: 'Accuse', accuseLast: 'Accuse (last try)', card: 'Profile: {A}',
      bare: 'bareheaded', row1: 'In the front row.', row0: 'In the back row.', out: 'Rule out', back: 'Put back among suspects', accuseX: 'Accuse {A}', wrong: 'You already accused {A:him/her} by mistake.', close: 'Close',
      who: 'Who did it?', last: 'This is your last try.', one: 'You are allowed only one mistake.', pick: 'Choose a suspect', think: 'Keep thinking',
      notX: 'It wasn’t {A}', ifX: 'If {A} had done it, ', left: 'You have one try left.', goOn: 'Back to the case',
      hintY: '{A} is telling the truth', hintN: '{A} is lying', hintT: 'This is verified, so you can rely on it. The hint will show in your score.', ok: 'Got it',
      again: 'One last chance?', againT: 'You have used both tries. A short video gives you one more.', againFree: 'You have used both tries. Would you like one more?', againB: 'One more try', giveUp: 'See the solution', noVideo: 'No video is available right now.',
      win0: 'Flawless', win: 'Case closed', lose: 'Case unsolved', was: 'It was indeed {A}', wasL: 'It was {A}',
      score: 'Your score', 
      am: 'My friends', amTile: 'Friends ranking', amSub: 'Compare your times every day', amFirst: 'You lead your friends', amPos: 'No. {k} of {n}', amGap: '{d} behind {a}', amWait: 'Already played: {k} of {n}', amAlone: 'Invite a first friend', week: 'This week', you: 'You', hint1: '1 hint', hints: '{n} hints', err1: '1 mistake', errs: '{n} mistakes', fled: 'Culprit on the run', lost: 'Failed', notYet: 'Not played yet', solved: 'Cases solved: {n}', amFoot: 'A hint adds 30 seconds, a mistake 1 minute. The best time of the day scores one point for the week.', code: 'I have a friend code', codeT: 'Friend code', codeBad: 'This code does not exist.', okB: 'Confirm', invT: '{a} invites you to compare your times', invS: 'Every day, the same case for all your friends. Who will crack it fastest?', invS2: 'You join each other’s friends list.', pseudo: 'Your nickname', face: 'Your portrait', accept: 'Accept the invitation', create: 'Create my ranking', amPriv: 'Only your friends see your times. Your nickname is visible to anyone who has your link. No account, no email address.', net: 'No connection. Try again in a moment.', me: 'My profile', save1: 'Save', remove: 'Remove', leave: 'Leave the ranking', leaveT: 'Your nickname, your times and your friends list will be deleted for good.', leaveB: 'Delete everything', report: 'Offensive nickname? Remove this friend and write to contact@oytaub.com.', shareA: '{t}: every day, the same case for everyone. Who will crack it fastest? My friend code: {c}', pt: '{n} pt', hasApp: 'Do you have the app? Tap “I have a friend code” and enter {c}.',
      home: 'Home', cases: 'Cases', inviteS: 'Invite', wk0: 'Start your streak today', wk1: 'Streak: 1 day', wkEnd: 'Play before midnight', wkOk: 'See you tomorrow!', invite: 'Invite a friend', invited: 'Invitation copied', inviteT: '{t}: every day, a group photo, witnesses who lie and a culprit to find. Who will crack it first?', share: 'Share my score', copied: 'Score copied', next: 'Next case', nextT: 'A new case arrives every day at midnight. Mondays are short, Sundays are tough.', other: 'Catch up on another case', playDaily: 'Play today’s case',
      book: 'Your notebook', s1: 'cases', s2: 'solved', s3: 'flawless', s4: 'days in a row',
      sol: 'The solution', solT: 'Only one theory holds up.', toldY: '{A} was telling the truth.', toldN: '{A} was lying.', itIs: 'With {A} as the culprit, the numbers add up.', itWere: 'If it were {A}, ',
      shN: '{t} no. {n}', shWin: 'Culprit unmasked in {m} min {s}', shLose: 'The culprit is still at large', shStreak: 'Streak: {n} days',
      all: 'All cases', allT: 'Only today’s case counts towards your streak.', todo: 'To solve', done: 'Solved', failed: 'Missed', going: 'In progress', today: 'Today', susp: '{n} suspects',
      how: 'How to investigate', h1: 'Everyone in the photo makes a statement. You are told how many people are lying.', h2: '<strong>The culprit always lies.</strong> The other liars are innocent, they just have something to hide.', h3: 'Look closely at the photo: hats, glasses, clothes, objects and positions all matter.', h4: 'Mark who is telling the truth and who is lying. Tap a person to rule them out.', h5: 'Accuse when you are sure. You are allowed only one mistake.', h6: 'To get started: imagine that one suspect is guilty, then count the lies. If the number is wrong, it isn’t that person.', start: 'Let’s go',
      lang: 'Language', remind: 'Daily reminder', remindT: 'A notification when today’s case is waiting, unless you have already solved it.', remindOff: 'Off', remindNo: 'Notifications are blocked for this game. Allow them in your phone settings.', remindAsk: 'A reminder for tomorrow?', remindYes: 'Remind me at {h}', later: 'No thanks', note: 'Today’s case is waiting for you',
      ads: 'Ads', adsT: 'A single purchase removes all ads, forever. Video hints and extra tries become free.', buy: 'Remove ads, {p}', noPrice: 'The purchase is not available right now.', owned: 'Ads are removed. Thank you!', pending: 'The payment is pending. Ads will go as soon as it is confirmed.', buyErr: 'The purchase did not go through. You were not charged.', privacy: 'Privacy policy', consent: 'Ad choices',
      statsQ: 'Help us improve the game?', statsT: 'If you agree, Google Analytics sends us statistics: cases played, hints, time spent, country, device model. Never your name, and no targeted ads. You can change your mind in the settings.', statsYes: 'Agree', statsNo: 'No thanks', statsOn: 'Statistics: on', statsOff: 'Statistics: off'
    }
  };
  T.es = {
    locale: 'es-ES', num: 'cero un dos tres cuatro cinco seis siete ocho',
    traits: {
      beret: 'lleva boina|no lleva boina|una boina|boinas', bonnet: 'lleva gorro de lana|no lleva gorro de lana|un gorro de lana|gorros de lana',
      casquette: 'lleva gorra|no lleva gorra|una gorra|gorras', paille: 'lleva sombrero de paja|no lleva sombrero de paja|un sombrero de paja|sombreros de paja',
      tete: 'lleva la cabeza cubierta|lleva la cabeza descubierta|una cabeza cubierta|cabezas cubiertas', lunettes: 'lleva gafas|no lleva gafas|un par de gafas|pares de gafas',
      echarpe: 'lleva bufanda|no lleva bufanda|una bufanda|bufandas', noeud: 'lleva pajarita|no lleva pajarita|una pajarita|pajaritas',
      moustache: 'tiene bigote|no tiene bigote|un bigote|bigotes', tasse: 'sostiene una taza|no sostiene ninguna taza|una taza|tazas',
      glace: 'sostiene un helado|no sostiene ningún helado|un helado|helados', livre: 'sostiene un libro|no sostiene ningún libro|un libro|libros',
      rouge: 'lleva un abrigo rojo|no lleva un abrigo rojo|un abrigo rojo|abrigos rojos', bleu: 'lleva un abrigo azul|no lleva un abrigo azul|un abrigo azul|abrigos azules',
      vert: 'lleva un abrigo verde|no lleva un abrigo verde|un abrigo verde|abrigos verdes', jaune: 'lleva un abrigo amarillo|no lleva un abrigo amarillo|un abrigo amarillo|abrigos amarillos',
      vrouge: 'lleva una chaqueta roja|no lleva una chaqueta roja|una chaqueta roja|chaquetas rojas', vbleu: 'lleva una chaqueta azul|no lleva una chaqueta azul|una chaqueta azul|chaquetas azules',
      vvert: 'lleva una chaqueta verde|no lleva una chaqueta verde|una chaqueta verde|chaquetas verdes', vjaune: 'lleva una chaqueta amarilla|no lleva una chaqueta amarilla|una chaqueta amarilla|chaquetas amarillas'
    },
    say: {
      trait: ['El culpable {t}.', 'Lo vi todo: el culpable {t}.', 'Una cosa es segura: el culpable {t}.'],
      rang1: ['El culpable está en la primera fila.', 'Busquen delante: el culpable está en la primera fila.', 'El culpable se puso en la primera fila. ¡Qué cara!'],
      rang0: ['El culpable está en la fila de atrás.', 'Busquen detrás: el culpable está en la fila de atrás.', 'El culpable se esconde en la fila de atrás.'],
      pres: ['El culpable está justo a mi lado, en mi fila.', '¡Posé justo al lado del culpable, en la misma fila!', 'Miren a mis vecinos de fila: el culpable casi me toca.'],
      presn: ['El culpable no está justo a mi lado.', 'Quienes están justo a mi lado en la foto no hicieron nada.', 'A mi lado solo hay inocentes.'],
      duo: ['Es {A} o {B}.', 'Dudo entre {A} y {B}, pero es {2:uno de los dos/una de las dos}.', '{A} o {B}: no busquen más.'],
      pas: ['No es {A}.', '{A} no hizo nada.', 'Dejen en paz a {A}, no fue {A:él/ella}.'],
      pasn: ['Es {A}, {seguro/segura} que sí.', '¡El culpable es {A}!', 'Lo hizo {A}.'],
      moi: ['¡No fui yo!', '¿Yo? No hice nada.', 'Soy inocente, por favor.'],
      dit: ['{A} dice la verdad.', 'Pueden creer a {A}.', 'Lo que dice {A} es cierto.'],
      ditn: ['{A} miente.', 'No escuchen a {A}, es mentira.', '{A} les está contando cuentos.'],
      xor: 'Entre {A} y {B}, solo miente una persona.', xorn: '{A} y {B}: o mienten a la vez, o dicen la verdad a la vez.',
      photo: 'En la foto hay exactamente {k}.'
    },
    why: { clash: 'los testimonios se contradirían.', truth: 'su testimonio sería cierto, y el culpable siempre miente.', count: 'habría {k} mentirosos, no {n}.', count1: 'habría un solo mentiroso, no {n}.', or: ' o ' },
    jobs: { marcel: 'panadero', odile: 'jubilada de Correos', fatou: 'médica', lucien: 'guarda rural', ines: 'florista', gaston: 'mecánico', mireille: 'dueña del café', karim: 'maestro', suzanne: 'alcaldesa', theo: 'aprendiz de pastelero', colette: 'librera', baptiste: 'director de la banda', nour: 'veterinaria', anatole: 'relojero' },
    ui: {
      title: 'El Enigma del Día', aide: 'Cómo se juega', jours: 'Otros casos', son0: 'Quitar el sonido', son1: 'Activar el sonido', reglages: 'Ajustes',
      rule: '{K} personas mienten, incluido el culpable.', num: '{d}, caso n.º {n}', go: 'Investigar', resume: 'Seguir con el caso', daily: 'Caso de hoy',
      liars: 'Mentirosos: {k}/{n}', yes: 'Verdad', no: 'Mentira', sureY: 'Dice la verdad, comprobado', sureN: 'Miente, comprobado',
      hint: 'Pista ({n})', noHint: 'Sin pistas', hintAd: 'Pista con vídeo', accuse: 'Acusar', accuseLast: 'Acusar (último intento)', card: 'Ficha: {A}',
      bare: 'cabeza descubierta', row1: 'En la primera fila.', row0: 'En la fila de atrás.', out: 'Descartar', back: 'Volver a sospechar', accuseX: 'Acusar a {A}', wrong: 'Ya {A:lo/la} acusaste por error.', close: 'Cerrar',
      who: '¿Quién lo hizo?', last: 'Es tu último intento.', one: 'Solo puedes equivocarte una vez.', pick: 'Elige a alguien', think: 'Pensarlo más',
      notX: 'No fue {A}', ifX: 'Si hubiera sido {A}, ', left: 'Te queda un intento.', goOn: 'Volver al caso',
      hintY: '{A} dice la verdad', hintN: '{A} miente', hintT: 'Está comprobado, puedes confiar en ello. La pista aparecerá en tu puntuación.', ok: 'Entendido',
      again: '¿Una última oportunidad?', againT: 'Has gastado los dos intentos. Un vídeo corto te da uno más.', againFree: 'Has gastado los dos intentos. ¿Quieres uno más?', againB: 'Un intento más', giveUp: 'Ver la solución', noVideo: 'Ahora mismo no hay ningún vídeo disponible.',
      win0: 'Impecable', win: 'Caso resuelto', lose: 'Caso sin resolver', was: 'Sí, fue {A}', wasL: 'Fue {A}',
      score: 'Tu puntuación', 
      am: 'Mis amigos', amTile: 'Clasificación de amigos', amSub: 'Compara tus tiempos cada día', amFirst: 'Vas en cabeza', amPos: '{k}.º de {n}', amGap: 'A {d} de {a}', amWait: 'Ya han jugado: {k} de {n}', amAlone: 'Invita a un primer amigo', week: 'Esta semana', you: 'Tú', hint1: '1 pista', hints: '{n} pistas', err1: '1 error', errs: '{n} errores', fled: 'Culpable a la fuga', lost: 'Fallado', notYet: 'Aún no ha jugado', solved: 'Casos resueltos: {n}', amFoot: 'Una pista suma 30 segundos y un error, 1 minuto. El mejor tiempo del día gana un punto para la semana.', code: 'Tengo un código de amigo', codeT: 'Código de amigo', codeBad: 'Este código no existe.', okB: 'Confirmar', invT: '{a} te invita a comparar vuestros tiempos', invS: 'Cada día, el mismo caso para todos tus amigos. ¿Quién lo resolverá más rápido?', invS2: 'Cada uno entra en la lista de amigos del otro.', pseudo: 'Tu apodo', face: 'Tu retrato', accept: 'Aceptar la invitación', create: 'Crear mi clasificación', amPriv: 'Solo tus amigos ven tus tiempos. Tu apodo lo ve quien tenga tu enlace. Sin cuenta ni correo electrónico.', net: 'Sin conexión. Inténtalo de nuevo en un momento.', me: 'Mi perfil', save1: 'Guardar', remove: 'Quitar', leave: 'Salir de la clasificación', leaveT: 'Tu apodo, tus tiempos y tu lista de amigos se borrarán para siempre.', leaveB: 'Borrar todo', report: '¿Un apodo ofensivo? Quita a ese amigo y escribe a contact@oytaub.com.', shareA: '{t}: cada día, el mismo caso para todos. ¿Quién lo resolverá más rápido? Mi código de amigo: {c}', pt: '{n} pt', hasApp: '¿Tienes la aplicación? Toca «Tengo un código de amigo» y escribe {c}.',
      home: 'Inicio', cases: 'Casos', inviteS: 'Invitar', wk0: 'Empieza tu racha hoy', wk1: 'Racha: 1 día', wkEnd: 'Juega antes de medianoche', wkOk: '¡Hasta mañana!', invite: 'Invitar a un amigo', invited: 'Invitación copiada', inviteT: '{t}: cada día, una foto de grupo, testigos que mienten y un culpable por descubrir. ¿Quién lo encontrará primero?', share: 'Compartir mi puntuación', copied: 'Puntuación copiada', next: 'Próximo caso', nextT: 'Cada día a medianoche llega un caso nuevo. Los lunes son cortos y los domingos, difíciles.', other: 'Recuperar otro caso', playDaily: 'Jugar el caso de hoy',
      book: 'Tu libreta', s1: 'casos', s2: 'resueltos', s3: 'perfectos', s4: 'días seguidos',
      sol: 'La solución', solT: 'Solo una hipótesis se sostiene.', toldY: '{A} decía la verdad.', toldN: '{A} mentía.', itIs: 'Si fue {A}, las cuentas salen.', itWere: 'Si fuera {A}, ',
      shN: '{t} n.º {n}', shWin: 'Culpable descubierto en {m} min {s}', shLose: 'El culpable sigue suelto', shStreak: 'Racha: {n} días',
      all: 'Todos los casos', allT: 'Solo el caso de hoy cuenta para tu racha.', todo: 'Por resolver', done: 'Resuelto', failed: 'Fallado', going: 'En curso', today: 'Hoy', susp: '{n} sospechosos',
      how: 'Cómo investigar', h1: 'Cada habitante de la foto hace una declaración. Te decimos cuántas personas mienten.', h2: '<strong>El culpable siempre miente.</strong> Los demás mentirosos son inocentes, solo tienen algo que ocultar.', h3: 'Mira bien la foto: sombreros, gafas, ropa, objetos y posiciones cuentan.', h4: 'Anota quién dice la verdad y quién miente. Toca a una persona para descartarla.', h5: 'Acusa cuando lo tengas claro. Solo puedes equivocarte una vez.', h6: 'Para empezar: imagina que alguien es culpable y cuenta las mentiras. Si el número no cuadra, no fue esa persona.', start: 'Vamos allá',
      lang: 'Idioma', remind: 'Recordatorio diario', remindT: 'Una notificación cuando te espere el caso de hoy, salvo si ya lo has resuelto.', remindOff: 'Desactivado', remindNo: 'Las notificaciones están bloqueadas para este juego. Actívalas en los ajustes del teléfono.', remindAsk: '¿Un recordatorio para mañana?', remindYes: 'Avisarme a las {h}', later: 'No, gracias', note: 'El caso de hoy te espera',
      ads: 'Anuncios', adsT: 'Una sola compra quita todos los anuncios para siempre. Las pistas y los intentos con vídeo pasan a ser gratis.', buy: 'Quitar los anuncios, {p}', noPrice: 'La compra no está disponible ahora mismo.', owned: 'Los anuncios están quitados. ¡Gracias!', pending: 'El pago está pendiente. Los anuncios desaparecerán en cuanto se confirme.', buyErr: 'La compra no se completó. No se te ha cobrado nada.', privacy: 'Política de privacidad', consent: 'Opciones de anuncios',
      statsQ: '¿Nos ayudas a mejorar el juego?', statsT: 'Si aceptas, Google Analytics nos envía estadísticas: casos jugados, pistas, tiempo, país, modelo del dispositivo. Nunca tu nombre, ni anuncios personalizados. Puedes cambiar de opinión en los ajustes.', statsYes: 'De acuerdo', statsNo: 'No, gracias', statsOn: 'Estadísticas: activadas', statsOff: 'Estadísticas: desactivadas'
    }
  };
  T.de = {
    locale: 'de-DE', num: 'null eine zwei drei vier fünf sechs sieben acht',
    traits: {
      beret: 'trägt eine Baskenmütze|trägt keine Baskenmütze|eine Baskenmütze|Baskenmützen', bonnet: 'trägt eine Wollmütze|trägt keine Wollmütze|eine Wollmütze|Wollmützen',
      casquette: 'trägt eine Schirmmütze|trägt keine Schirmmütze|eine Schirmmütze|Schirmmützen', paille: 'trägt einen Strohhut|trägt keinen Strohhut|einen Strohhut|Strohhüte',
      tete: 'hat etwas auf dem Kopf|hat nichts auf dem Kopf|einen bedeckten Kopf|bedeckte Köpfe', lunettes: 'trägt eine Brille|trägt keine Brille|eine Brille|Brillen',
      echarpe: 'trägt einen Schal|trägt keinen Schal|einen Schal|Schals', noeud: 'trägt eine Fliege|trägt keine Fliege|eine Fliege|Fliegen',
      moustache: 'hat einen Schnurrbart|hat keinen Schnurrbart|einen Schnurrbart|Schnurrbärte', tasse: 'hält eine Tasse|hält keine Tasse|eine Tasse|Tassen',
      glace: 'hält ein Eis|hält kein Eis|ein einziges Eis|Portionen Eis', livre: 'hält ein Buch|hält kein Buch|ein einziges Buch|Bücher',
      rouge: 'hat einen roten Mantel|hat keinen roten Mantel|einen roten Mantel|rote Mäntel', bleu: 'hat einen blauen Mantel|hat keinen blauen Mantel|einen blauen Mantel|blaue Mäntel',
      vert: 'hat einen grünen Mantel|hat keinen grünen Mantel|einen grünen Mantel|grüne Mäntel', jaune: 'hat einen gelben Mantel|hat keinen gelben Mantel|einen gelben Mantel|gelbe Mäntel',
      vrouge: 'hat eine rote Jacke|hat keine rote Jacke|eine rote Jacke|rote Jacken', vbleu: 'hat eine blaue Jacke|hat keine blaue Jacke|eine blaue Jacke|blaue Jacken',
      vvert: 'hat eine grüne Jacke|hat keine grüne Jacke|eine grüne Jacke|grüne Jacken', vjaune: 'hat eine gelbe Jacke|hat keine gelbe Jacke|eine gelbe Jacke|gelbe Jacken'
    },
    say: {
      trait: ['Der Täter {t}.', 'Ich habe alles gesehen: Der Täter {t}.', 'Eins ist sicher: Der Täter {t}.'],
      rang1: ['Der Täter steht in der ersten Reihe.', 'Sucht vorne: Der Täter steht in der ersten Reihe.', 'Der Täter hat sich in die erste Reihe gestellt. So eine Frechheit!'],
      rang0: ['Der Täter steht in der hinteren Reihe.', 'Sucht hinten: Der Täter steht in der hinteren Reihe.', 'Der Täter versteckt sich in der hinteren Reihe.'],
      pres: ['Der Täter steht direkt neben mir, in meiner Reihe.', 'Ich stand direkt neben dem Täter, in derselben Reihe!', 'Seht euch meine Nachbarn in der Reihe an: Der Täter berührt mich fast.'],
      presn: ['Der Täter steht nicht direkt neben mir.', 'Wer auf dem Foto direkt neben mir steht, hat nichts getan.', 'Neben mir stehen nur Unschuldige.'],
      duo: ['Es ist {A} oder {B}.', 'Ich schwanke zwischen {A} und {B}, aber {2:einer/eine} von beiden war es.', '{A} oder {B}: Mehr müsst ihr nicht suchen.'],
      pas: ['Es ist nicht {A}.', '{A} hat nichts getan.', 'Lasst {A} in Ruhe, {A:er/sie} war es nicht.'],
      pasn: ['Es ist {A}, da bin ich mir sicher.', 'Der Täter ist {A}!', '{A} war es.'],
      moi: ['Ich war es nicht!', 'Ich? Ich habe nichts getan.', 'Ich bin doch unschuldig.'],
      dit: ['{A} sagt die Wahrheit.', '{A} könnt ihr glauben.', 'Was {A} sagt, stimmt.'],
      ditn: ['{A} lügt.', 'Hört nicht auf {A}, das ist gelogen.', '{A} erzählt euch Märchen.'],
      xor: 'Von {A} und {B} lügt genau eine Person.', xorn: '{A} und {B}: Entweder lügen beide oder beide sagen die Wahrheit.',
      photo: 'Auf dem Foto sieht man genau {k}.'
    },
    why: { clash: 'würden sich die Aussagen widersprechen.', truth: 'wäre {seine/ihre} Aussage wahr, aber der Täter lügt immer.', count: 'gäbe es {k} Lügner, nicht {n}.', count1: 'gäbe es nur einen Lügner, nicht {n}.', or: ' oder ' },
    jobs: { marcel: 'Bäcker', odile: 'Postbeamtin im Ruhestand', fatou: 'Ärztin', lucien: 'Feldhüter', ines: 'Floristin', gaston: 'Automechaniker', mireille: 'Cafébesitzerin', karim: 'Grundschullehrer', suzanne: 'Bürgermeisterin', theo: 'Konditorlehrling', colette: 'Buchhändlerin', baptiste: 'Leiter der Blaskapelle', nour: 'Tierärztin', anatole: 'Uhrmacher' },
    ui: {
      title: 'Das Rätsel des Tages', aide: 'Spielregeln', jours: 'Andere Fälle', son0: 'Ton ausschalten', son1: 'Ton einschalten', reglages: 'Einstellungen',
      rule: '{K} Personen lügen, darunter der Täter.', num: '{d}, Fall Nr. {n}', go: 'Ermitteln', resume: 'Weiter ermitteln', daily: 'Fall des Tages',
      liars: 'Lügner: {k}/{n}', yes: 'Wahr', no: 'Gelogen', sureY: 'Sagt die Wahrheit, geprüft', sureN: 'Lügt, geprüft',
      hint: 'Tipp ({n})', noHint: 'Kein Tipp mehr', hintAd: 'Video-Tipp', accuse: 'Beschuldigen', accuseLast: 'Beschuldigen (letzter Versuch)', card: 'Steckbrief: {A}',
      bare: 'ohne Kopfbedeckung', row1: 'In der ersten Reihe.', row0: 'In der hinteren Reihe.', out: 'Ausschließen', back: 'Wieder verdächtigen', accuseX: '{A} beschuldigen', wrong: 'Du hast {A:ihn/sie} schon zu Unrecht beschuldigt.', close: 'Schließen',
      who: 'Wer war es?', last: 'Das ist dein letzter Versuch.', one: 'Du darfst dich nur einmal irren.', pick: 'Wähle eine Person', think: 'Weiter überlegen',
      notX: '{A} war es nicht', ifX: 'Wenn {A} es gewesen wäre, ', left: 'Du hast noch einen Versuch.', goOn: 'Zurück zum Fall',
      hintY: '{A} sagt die Wahrheit', hintN: '{A} lügt', hintT: 'Das ist geprüft, darauf kannst du dich verlassen. Der Tipp erscheint in deinem Ergebnis.', ok: 'Verstanden',
      again: 'Eine letzte Chance?', againT: 'Beide Versuche sind verbraucht. Ein kurzes Video gibt dir noch einen.', againFree: 'Beide Versuche sind verbraucht. Möchtest du noch einen?', againB: 'Noch ein Versuch', giveUp: 'Lösung ansehen', noVideo: 'Gerade ist kein Video verfügbar.',
      win0: 'Fehlerfrei', win: 'Fall gelöst', lose: 'Fall ungelöst', was: 'Es war wirklich {A}', wasL: 'Es war {A}',
      score: 'Dein Ergebnis', 
      am: 'Meine Freunde', amTile: 'Freunde-Rangliste', amSub: 'Vergleicht jeden Tag eure Zeiten', amFirst: 'Du liegst vorn', amPos: 'Platz {k} von {n}', amGap: '{d} hinter {a}', amWait: 'Schon gespielt: {k} von {n}', amAlone: 'Lade einen ersten Freund ein', week: 'Diese Woche', you: 'Du', hint1: '1 Tipp', hints: '{n} Tipps', err1: '1 Fehler', errs: '{n} Fehler', fled: 'Täter auf der Flucht', lost: 'Verfehlt', notYet: 'Noch nicht gespielt', solved: 'Gelöste Fälle: {n}', amFoot: 'Ein Tipp kostet 30 Sekunden, ein Fehler 1 Minute. Die beste Zeit des Tages bringt einen Punkt für die Woche.', code: 'Ich habe einen Freundescode', codeT: 'Freundescode', codeBad: 'Diesen Code gibt es nicht.', okB: 'Bestätigen', invT: '{a} lädt dich ein, eure Zeiten zu vergleichen', invS: 'Jeden Tag derselbe Fall für alle deine Freunde. Wer löst ihn am schnellsten?', invS2: 'Ihr kommt gegenseitig auf eure Freundesliste.', pseudo: 'Dein Spitzname', face: 'Dein Porträt', accept: 'Einladung annehmen', create: 'Meine Rangliste anlegen', amPriv: 'Nur deine Freunde sehen deine Zeiten. Deinen Spitznamen sieht, wer deinen Link hat. Kein Konto, keine E-Mail-Adresse.', net: 'Keine Verbindung. Versuch es gleich noch einmal.', me: 'Mein Profil', save1: 'Speichern', remove: 'Entfernen', leave: 'Rangliste verlassen', leaveT: 'Dein Spitzname, deine Zeiten und deine Freundesliste werden endgültig gelöscht.', leaveB: 'Alles löschen', report: 'Anstößiger Spitzname? Entferne diesen Freund und schreib an contact@oytaub.com.', shareA: '{t}: jeden Tag derselbe Fall für alle. Wer löst ihn am schnellsten? Mein Freundescode: {c}', pt: '{n} P.', hasApp: 'Hast du die App? Tippe auf „Ich habe einen Freundescode“ und gib {c} ein.',
      home: 'Startseite', cases: 'Fälle', inviteS: 'Einladen', wk0: 'Starte heute deine Serie', wk1: 'Serie: 1 Tag', wkEnd: 'Spiel vor Mitternacht', wkOk: 'Bis morgen!', invite: 'Freunde einladen', invited: 'Einladung kopiert', inviteT: '{t}: Jeden Tag ein Gruppenfoto, lügende Zeugen und ein Täter, den es zu finden gilt. Wer löst den Fall zuerst?', share: 'Ergebnis teilen', copied: 'Ergebnis kopiert', next: 'Nächster Fall', nextT: 'Jeden Tag um Mitternacht kommt ein neuer Fall. Montags sind sie kurz, sonntags knifflig.', other: 'Einen anderen Fall nachholen', playDaily: 'Fall des Tages spielen',
      book: 'Dein Notizbuch', s1: 'Fälle', s2: 'gelöst', s3: 'fehlerfrei', s4: 'Tage in Folge',
      sol: 'Die Lösung', solT: 'Nur eine Annahme geht auf.', toldY: '{A} sagte die Wahrheit.', toldN: '{A} hat gelogen.', itIs: 'Mit {A} als Täter geht die Rechnung auf.', itWere: 'Wäre es {A}, ',
      shN: '{t} Nr. {n}', shWin: 'Täter entlarvt in {m} Min. {s}', shLose: 'Der Täter läuft noch frei herum', shStreak: 'Serie: {n} Tage',
      all: 'Alle Fälle', allT: 'Nur der Fall des Tages zählt für deine Serie.', todo: 'Offen', done: 'Gelöst', failed: 'Verpasst', going: 'Begonnen', today: 'Heute', susp: '{n} Verdächtige',
      how: 'So ermittelst du', h1: 'Alle auf dem Foto machen eine Aussage. Du erfährst, wie viele Personen lügen.', h2: '<strong>Der Täter lügt immer.</strong> Die anderen Lügner sind unschuldig, sie haben nur etwas zu verbergen.', h3: 'Sieh dir das Foto genau an: Hüte, Brillen, Kleidung, Gegenstände und Plätze zählen.', h4: 'Notiere, wer die Wahrheit sagt und wer lügt. Tippe auf eine Person, um sie auszuschließen.', h5: 'Beschuldige erst, wenn du sicher bist. Du darfst dich nur einmal irren.', h6: 'Für den Anfang: Stell dir vor, eine Person ist schuldig, und zähle die Lügen. Stimmt die Zahl nicht, war sie es nicht.', start: 'Los geht’s',
      lang: 'Sprache', remind: 'Tägliche Erinnerung', remindT: 'Eine Benachrichtigung, wenn der Fall des Tages wartet, außer du hast ihn schon gelöst.', remindOff: 'Aus', remindNo: 'Benachrichtigungen sind für dieses Spiel blockiert. Erlaube sie in den Einstellungen des Handys.', remindAsk: 'Eine Erinnerung für morgen?', remindYes: 'Um {h} erinnern', later: 'Nein danke', note: 'Der Fall des Tages wartet auf dich',
      ads: 'Werbung', adsT: 'Ein einziger Kauf entfernt alle Werbung für immer. Tipps und Versuche per Video werden kostenlos.', buy: 'Werbung entfernen, {p}', noPrice: 'Der Kauf ist gerade nicht verfügbar.', owned: 'Die Werbung ist entfernt. Danke!', pending: 'Die Zahlung steht noch aus. Die Werbung verschwindet, sobald sie bestätigt ist.', buyErr: 'Der Kauf wurde nicht abgeschlossen. Es wurde nichts abgebucht.', privacy: 'Datenschutzerklärung', consent: 'Werbeeinstellungen',
      statsQ: 'Hilfst du uns, das Spiel zu verbessern?', statsT: 'Wenn du zustimmst, sendet uns Google Analytics Statistiken: gespielte Fälle, Tipps, Spielzeit, Land, Gerätemodell. Nie deinen Namen, und keine gezielte Werbung. Du kannst deine Wahl in den Einstellungen ändern.', statsYes: 'Einverstanden', statsNo: 'Nein danke', statsOn: 'Statistiken: an', statsOff: 'Statistiken: aus'
    }
  };
  T.pt = {
    locale: 'pt-BR', num: 'zero um dois três quatro cinco seis sete oito', numF: 'zero uma duas três quatro cinco seis sete oito',
    traits: {
      beret: 'usa boina|não usa boina|uma boina|boinas|f', bonnet: 'usa gorro de lã|não usa gorro de lã|um gorro de lã|gorros de lã',
      casquette: 'usa boné|não usa boné|um boné|bonés', paille: 'usa chapéu de palha|não usa chapéu de palha|um chapéu de palha|chapéus de palha',
      tete: 'está com a cabeça coberta|está com a cabeça descoberta|uma cabeça coberta|cabeças cobertas|f', lunettes: 'usa óculos|não usa óculos|um par de óculos|pares de óculos',
      echarpe: 'usa cachecol|não usa cachecol|um cachecol|cachecóis', noeud: 'usa gravata-borboleta|não usa gravata-borboleta|uma gravata-borboleta|gravatas-borboleta|f',
      moustache: 'tem bigode|não tem bigode|um bigode|bigodes', tasse: 'segura uma xícara|não segura xícara|uma xícara|xícaras|f',
      glace: 'segura um sorvete|não segura sorvete|um sorvete|sorvetes', livre: 'segura um livro|não segura livro|um livro|livros',
      rouge: 'usa casaco vermelho|não usa casaco vermelho|um casaco vermelho|casacos vermelhos', bleu: 'usa casaco azul|não usa casaco azul|um casaco azul|casacos azuis',
      vert: 'usa casaco verde|não usa casaco verde|um casaco verde|casacos verdes', jaune: 'usa casaco amarelo|não usa casaco amarelo|um casaco amarelo|casacos amarelos',
      vrouge: 'usa jaqueta vermelha|não usa jaqueta vermelha|uma jaqueta vermelha|jaquetas vermelhas|f', vbleu: 'usa jaqueta azul|não usa jaqueta azul|uma jaqueta azul|jaquetas azuis|f',
      vvert: 'usa jaqueta verde|não usa jaqueta verde|uma jaqueta verde|jaquetas verdes|f', vjaune: 'usa jaqueta amarela|não usa jaqueta amarela|uma jaqueta amarela|jaquetas amarelas|f'
    },
    say: {
      trait: ['O culpado {t}.', 'Eu vi tudo: o culpado {t}.', 'Uma coisa é certa: o culpado {t}.'],
      rang1: ['O culpado está na primeira fila.', 'Procurem na frente: o culpado está na primeira fila.', 'O culpado ficou na primeira fila. Que cara de pau!'],
      rang0: ['O culpado está na fila de trás.', 'Procurem atrás: o culpado está na fila de trás.', 'O culpado se esconde na fila de trás.'],
      pres: ['O culpado está bem ao meu lado, na minha fila.', 'Eu posei bem ao lado do culpado, na mesma fila!', 'Olhem meus vizinhos de fila: o culpado está quase encostando em mim.'],
      presn: ['O culpado não está bem ao meu lado.', 'Quem está bem ao meu lado na foto não fez nada.', 'Ao meu lado só há inocentes.'],
      duo: ['Foi {A} ou {B}.', 'Estou na dúvida entre {A} e {B}, mas foi {2:um dos dois/uma das duas}.', '{A} ou {B}: não precisa procurar mais.'],
      pas: ['Não foi {A}.', '{A} não fez nada.', 'Deixem {A} em paz, não foi {A:ele/ela}.'],
      pasn: ['Foi {A}, tenho certeza.', 'O culpado é {A}!', '{A} fez isso.'],
      moi: ['Não fui eu!', 'Eu? Não fiz nada.', 'Eu sou inocente, ora.'],
      dit: ['{A} diz a verdade.', 'Podem acreditar em {A}.', 'O que {A} diz é verdade.'],
      ditn: ['{A} está mentindo.', 'Não escutem {A}, é mentira.', '{A} está inventando histórias.'],
      xor: 'Entre {A} e {B}, só uma pessoa mente.', xorn: '{A} e {B}: ou mentem ao mesmo tempo, ou dizem a verdade ao mesmo tempo.',
      photo: 'Na foto há exatamente {k}.'
    },
    why: { clash: 'os depoimentos se contradiriam.', truth: 'o depoimento {dele/dela} seria verdadeiro, mas o culpado sempre mente.', count: 'haveria {k} mentirosos, não {n}.', count1: 'haveria um só mentiroso, não {n}.', or: ' ou ' },
    jobs: { marcel: 'padeiro', odile: 'aposentada dos correios', fatou: 'médica', lucien: 'guarda rural', ines: 'florista', gaston: 'mecânico', mireille: 'dona do café', karim: 'professor', suzanne: 'prefeita', theo: 'aprendiz de confeiteiro', colette: 'livreira', baptiste: 'maestro da banda', nour: 'veterinária', anatole: 'relojoeiro' },
    ui: {
      title: 'O Enigma do Dia', aide: 'Como jogar', jours: 'Outros casos', son0: 'Desligar o som', son1: 'Ligar o som', reglages: 'Ajustes',
      rule: '{K} pessoas mentem, incluindo o culpado.', num: '{d}, caso n.º {n}', go: 'Investigar', resume: 'Continuar o caso', daily: 'Caso de hoje',
      liars: 'Mentirosos: {k}/{n}', yes: 'Verdade', no: 'Mentira', sureY: 'Diz a verdade, confirmado', sureN: 'Mente, confirmado',
      hint: 'Dica ({n})', noHint: 'Sem dicas', hintAd: 'Dica em vídeo', accuse: 'Acusar', accuseLast: 'Acusar (última tentativa)', card: 'Ficha: {A}',
      bare: 'cabeça descoberta', row1: 'Na primeira fila.', row0: 'Na fila de trás.', out: 'Descartar', back: 'Voltar a suspeitar', accuseX: 'Acusar {A}', wrong: 'Você já {A:o/a} acusou por engano.', close: 'Fechar',
      who: 'Quem foi?', last: 'É sua última tentativa.', one: 'Você só pode errar uma vez.', pick: 'Escolha alguém', think: 'Pensar mais',
      notX: 'Não foi {A}', ifX: 'Se tivesse sido {A}, ', left: 'Você tem mais uma tentativa.', goOn: 'Voltar ao caso',
      hintY: '{A} diz a verdade', hintN: '{A} está mentindo', hintT: 'Está confirmado, pode confiar. A dica vai aparecer na sua pontuação.', ok: 'Entendi',
      again: 'Uma última chance?', againT: 'Você usou as duas tentativas. Um vídeo curto dá mais uma.', againFree: 'Você usou as duas tentativas. Quer mais uma?', againB: 'Mais uma tentativa', giveUp: 'Ver a solução', noVideo: 'Nenhum vídeo disponível no momento.',
      win0: 'Impecável', win: 'Caso resolvido', lose: 'Caso não resolvido', was: 'Foi mesmo {A}', wasL: 'Foi {A}',
      score: 'Sua pontuação', 
      am: 'Meus amigos', amTile: 'Ranking de amigos', amSub: 'Compare seus tempos todo dia', amFirst: 'Você está na frente', amPos: '{k}º de {n}', amGap: 'A {d} de {a}', amWait: 'Já jogaram: {k} de {n}', amAlone: 'Convide o primeiro amigo', week: 'Esta semana', you: 'Você', hint1: '1 dica', hints: '{n} dicas', err1: '1 erro', errs: '{n} erros', fled: 'Culpado em fuga', lost: 'Falhou', notYet: 'Ainda não jogou', solved: 'Casos resolvidos: {n}', amFoot: 'Uma dica soma 30 segundos, um erro 1 minuto. O melhor tempo do dia vale um ponto na semana.', code: 'Tenho um código de amigo', codeT: 'Código de amigo', codeBad: 'Este código não existe.', okB: 'Confirmar', invT: '{a} convida você a comparar seus tempos', invS: 'Todo dia, o mesmo caso para todos os seus amigos. Quem vai resolver mais rápido?', invS2: 'Vocês entram na lista de amigos um do outro.', pseudo: 'Seu apelido', face: 'Seu retrato', accept: 'Aceitar o convite', create: 'Criar meu ranking', amPriv: 'Só seus amigos veem seus tempos. Seu apelido é visível para quem tem o seu link. Sem conta nem e-mail.', net: 'Sem conexão. Tente de novo daqui a pouco.', me: 'Meu perfil', save1: 'Salvar', remove: 'Remover', leave: 'Sair do ranking', leaveT: 'Seu apelido, seus tempos e sua lista de amigos serão apagados para sempre.', leaveB: 'Apagar tudo', report: 'Apelido ofensivo? Remova esse amigo e escreva para contact@oytaub.com.', shareA: '{t}: todo dia, o mesmo caso para todos. Quem vai resolver mais rápido? Meu código de amigo: {c}', pt: '{n} pt', hasApp: 'Você tem o app? Toque em “Tenho um código de amigo” e digite {c}.',
      home: 'Início', cases: 'Casos', inviteS: 'Convidar', wk0: 'Comece sua sequência hoje', wk1: 'Sequência: 1 dia', wkEnd: 'Jogue antes da meia-noite', wkOk: 'Até amanhã!', invite: 'Convidar um amigo', invited: 'Convite copiado', inviteT: '{t}: todo dia, uma foto em grupo, testemunhas que mentem e um culpado para descobrir. Quem vai achar primeiro?', share: 'Compartilhar minha pontuação', copied: 'Pontuação copiada', next: 'Próximo caso', nextT: 'Um caso novo chega todo dia à meia-noite. Segunda é curto, domingo é difícil.', other: 'Pôr outro caso em dia', playDaily: 'Jogar o caso de hoje',
      book: 'Seu caderno', s1: 'casos', s2: 'resolvidos', s3: 'perfeitos', s4: 'dias seguidos',
      sol: 'A solução', solT: 'Só uma hipótese se sustenta.', toldY: '{A} dizia a verdade.', toldN: '{A} mentia.', itIs: 'Com {A} como culpado, a conta fecha.', itWere: 'Se fosse {A}, ',
      shN: '{t} n.º {n}', shWin: 'Culpado desmascarado em {m} min {s}', shLose: 'O culpado continua à solta', shStreak: 'Sequência: {n} dias',
      all: 'Todos os casos', allT: 'Só o caso de hoje conta para sua sequência.', todo: 'A resolver', done: 'Resolvido', failed: 'Errado', going: 'Em andamento', today: 'Hoje', susp: '{n} suspeitos',
      how: 'Como investigar', h1: 'Cada pessoa da foto faz uma declaração. Dizemos quantas pessoas estão mentindo.', h2: '<strong>O culpado sempre mente.</strong> Os outros mentirosos são inocentes, só têm algo a esconder.', h3: 'Olhe bem a foto: chapéus, óculos, roupas, objetos e posições contam.', h4: 'Anote quem diz a verdade e quem mente. Toque em uma pessoa para descartá-la.', h5: 'Acuse quando tiver certeza. Você só pode errar uma vez.', h6: 'Para começar: imagine que alguém é culpado e conte as mentiras. Se o número não bater, não foi essa pessoa.', start: 'Vamos lá',
      lang: 'Idioma', remind: 'Lembrete diário', remindT: 'Uma notificação quando o caso de hoje estiver esperando, a menos que você já o tenha resolvido.', remindOff: 'Desativado', remindNo: 'As notificações estão bloqueadas para este jogo. Ative-as nos ajustes do celular.', remindAsk: 'Um lembrete para amanhã?', remindYes: 'Avisar às {h}', later: 'Não, obrigado', note: 'O caso de hoje espera por você',
      ads: 'Anúncios', adsT: 'Uma única compra remove todos os anúncios para sempre. As dicas e tentativas em vídeo ficam grátis.', buy: 'Remover os anúncios, {p}', noPrice: 'A compra não está disponível no momento.', owned: 'Os anúncios foram removidos. Obrigado!', pending: 'O pagamento está pendente. Os anúncios somem assim que for confirmado.', buyErr: 'A compra não foi concluída. Nada foi cobrado.', privacy: 'Política de privacidade', consent: 'Opções de anúncios',
      statsQ: 'Quer nos ajudar a melhorar o jogo?', statsT: 'Se você concordar, o Google Analytics nos envia estatísticas: casos jogados, dicas, tempo de jogo, país, modelo do aparelho. Nunca seu nome, nem anúncios direcionados. Você pode mudar de ideia nos ajustes.', statsYes: 'Concordo', statsNo: 'Não, obrigado', statsOn: 'Estatísticas: ativadas', statsOff: 'Estatísticas: desativadas'
    }
  };

  /* Raccourcis de genre dans les affaires : {he} -> he / she selon la personne. */
  var SHORT = {
    fr: { il: 'elle', Il: 'Elle', e: ['', 'e'], le: ['', 'le'] },
    en: { he: 'she', He: 'She', his: 'her', His: 'Her', him: 'her', himself: 'herself' },
    es: { o: 'a', 'él': 'ella', 'Él': 'Ella' },
    de: { er: 'sie', Er: 'Sie', ihn: 'sie', ihm: 'ihr', sein: 'ihr', seine: 'ihre', seinen: 'ihren', seinem: 'ihrem', seiner: 'ihrer', Sein: 'Ihr', Seine: 'Ihre', Seinen: 'Ihren' },
    pt: { o: 'a', ele: 'ela', Ele: 'Ela', dele: 'dela' }
  };
  var LANGS = [['fr', 'Français'], ['en', 'English'], ['es', 'Español'], ['de', 'Deutsch'], ['pt', 'Português']];

  function make(lang) {
    var D = T[lang], num = D.num.split(' '), numF = (D.numF || D.num).split(' ');
    var tr = {}; Object.keys(D.traits).forEach(function (k) { tr[k] = D.traits[k].split('|'); });
    /* o.A, o.B : personnes citées ; o.who : personne dont le genre compte */
    function fill(s, o) {
      s = s.replace(/\{([AB2]):([^\/}]*)\/([^}]*)\}/g, function (_, w, m, f) { return (w === '2' ? o.A.f && o.B.f : o[w].f) ? f : m; })
        .replace(/\{([^\/{}:]*)\/([^}]*)\}/g, function (_, m, f) { return o.who.f ? f : m; });
      return s.replace(/\{(\w+)\}/g, function (all, k) { return k === 'A' || k === 'B' ? o[k].name : k in o ? o[k] : all; });
    }
    function nb(s) { return lang === 'fr' ? s.replace(/ ([!?:;])/g, '\u00a0$1') : s; }
    function say(s, i, sus) {
      var v = s.v || 0, o = { A: sus[s.a], B: sus[s.b], who: sus[i] }, X = D.say;
      var key = s.k === 'rang' ? 'rang' + s.r : s.k + (s.neg && s.k !== 'trait' ? 'n' : '');
      if (s.k === 'trait') o.t = tr[s.t][s.neg ? 1 : 0];
      if (s.k === 'photo') { o.k = s.n === 1 ? tr[s.t][2] : (tr[s.t][4] ? numF : num)[s.n] + ' ' + tr[s.t][3]; if (s.n === 1 && X.photo1) key = 'photo1'; }
      return nb(fill(typeof X[key] === 'string' ? X[key] : X[key][v], o));
    }
    /* r : résultat de Logic.why, p : la personne supposée coupable */
    function why(r, L, p) {
      if (r === 'clash' || r === 'truth') return fill(D.why[r], { who: p });
      return fill(r.length === 1 && r[0] === 1 ? D.why.count1 : D.why.count, { k: r.map(function (x) { return x === 1 && lang === 'de' ? 'einen' : num[x]; }).join(D.why.or), n: num[L] });
    }
    function ui(k, o) { return nb(fill(D.ui[k], o || {})); }
    function story(s, p) {
      var sh = SHORT[lang];
      return s.replace(/\{([^{}\/]*)\/([^{}]*)\}/g, function (_, m, f) { return p.f ? f : m; })
        .replace(/\{([^{}]+)\}/g, function (all, k) { return k === 'N' ? p.name : !(k in sh) ? all : typeof sh[k] === 'string' ? (p.f ? sh[k] : k) : sh[k][p.f ? 1 : 0]; });
    }
    var q = { fr: ['«\u00a0', '\u00a0»'], en: ['“', '”'], es: ['«', '»'], de: ['„', '“'], pt: ['“', '”'] }[lang];
    return { lang: lang, locale: D.locale, num: num, traits: tr, jobs: D.jobs, say: say, why: why, ui: ui, story: story, quote: function (s) { return q[0] + s + q[1]; }, q: q };
  }
  root.I18n = { LANGS: LANGS, make: make, T: T, SHORT: SHORT };
  if (typeof module !== 'undefined') module.exports = root.I18n;
})(typeof window !== 'undefined' ? window : globalThis);
