# Étape 3 du parcours : autres usagers, réglementation, premiers secours (vérifié le 01/12/2026).
CHECK = '01/12/2026'
SP = 'https://www.service-public.gouv.fr/particuliers/vosdroits/'

def load(g):
    R, L, Q, G, B, SOURCES = g['R'], g['L'], g['Q'], g['G'], g['B'], g['SOURCES']
    P, H, UL, KEY, WARN, EX, FIG, TABLE = g['P'], g['H'], g['UL'], g['KEY'], g['WARN'], g['EX'], g['FIG'], g['TABLE']

    SOURCES.update({
        'sp-edpm': dict(name='Règles de circulation des trottinettes électriques et autres EDPM (fiche F308)', publisher='Service-Public.fr', url=SP + 'F308', date=f'page à jour du 11/08/2026, vérifiée le {CHECK}'),
        'sp-points-recup': dict(name='Récupération des points du permis de conduire (fiche F1685)', publisher='Service-Public.fr', url=SP + 'F1685', date=f'page à jour du 17/09/2025, vérifiée le {CHECK}'),
        'sp-documents': dict(name='Documents à présenter lors d’un contrôle routier (fiche F2794)', publisher='Service-Public.fr', url=SP + 'F2794', date=f'page à jour du 02/02/2026, vérifiée le {CHECK}'),
        'sp-ct': dict(name='Contrôle technique d’une voiture (fiche F2878)', publisher='Service-Public.fr', url=SP + 'F2878', date=f'page à jour du 01/01/2026, vérifiée le {CHECK}'),
        'sp-constat': dict(name='Constat amiable après un accident de la route (fiche F2149)', publisher='Service-Public.fr', url=SP + 'F2149', date=f'page à jour du 08/07/2022, vérifiée le {CHECK}'),
        'sp-urgence': dict(name='Numéros en cas d’urgence (fiche F33954)', publisher='Service-Public.fr', url=SP + 'F33954', date=f'page vérifiée le 25/08/2026, consultée le {CHECK}'),
        'info-urgence': dict(name='Se préparer à une situation d’urgence : numéros d’urgence et que dire au téléphone', publisher='info.gouv.fr', url='https://www.info.gouv.fr/risques/se-preparer-a-une-situation-durgence', date=f'publiée le 12/05/2023, modifiée le 06/08/2026, vérifiée le {CHECK}'),
        'ameli-pc': dict(name='Perte de connaissance : que faire ?', publisher='Assurance Maladie (ameli.fr)', url='https://www.ameli.fr/assure/sante/urgence/pathologies/perte-connaissance', date=f'page sans date affichée, vérifiée le {CHECK}'),
        'sr-exemples': dict(name='Exemples de questions / réponses de l’épreuve du code de la route', publisher='Sécurité routière', url='https://www.securite-routiere.gouv.fr/sites/default/files/2020-03/exemples+de+30+questions+-+reponses+de+la+nouvelle+epreuve+du+code+de+la+route+(11+mai+2016).pdf', date=f'document du 11/05/2016, vérifié le {CHECK}'),
    })

    # ---------- Règles ----------
    us, di, se = 'usagers', 'divers', 'secours'
    R('bus-depart', us, 'lf-r412-gen', 'En agglomération, ralentis et, si besoin, arrête-toi pour laisser les véhicules de transport en commun quitter les arrêts signalés comme tels.', 'En ville, un bus quitte son arrêt devant toi : que fais-tu ?')
    R('tram-depasser', us, 'lf-r414', 'Un tramway en marche se dépasse par la droite quand l’espace libre est suffisant. Par la gauche, seulement dans des cas précis, par exemple sur une chaussée à sens unique.', 'Tramway en marche : de quel côté le dépasser ?')
    R('tram-arret', us, 'lf-r414', 'Quand un tramway est arrêté et que des voyageurs montent ou descendent, il est interdit de le dépasser du côté où ils montent ou descendent.', 'Tramway arrêté, voyageurs qui descendent : peux-tu le dépasser de ce côté ?')
    R('edpm-base', us, 'sp-edpm', 'Trottinette électrique et autres engins de déplacement personnel motorisés (EDPM) : 14 ans minimum pour les conduire, 25 km/h au maximum, une seule personne à bord (sinon 135 € d’amende).', 'Trottinette électrique : âge minimum et vitesse maximale ?')
    R('edpm-ou', us, 'sp-edpm', 'En agglomération, l’EDPM roule sur les pistes ou bandes cyclables quand il y en a ; sinon, sur les routes limitées à 50 km/h au plus. Dans une aire piétonne, il roule à l’allure du pas (6 km/h).', 'En ville, où roule une trottinette électrique ?')
    R('edpm-trottoir', us, 'sp-edpm', 'Rouler sur le trottoir avec un EDPM est interdit, sauf si le maire l’autorise : il faut alors rouler à 6 km/h au plus.', 'Trottinette électrique sur le trottoir : est-ce permis ?')
    R('edpm-hors', us, 'sp-edpm', 'Hors agglomération, l’EDPM circule sur les pistes cyclables et les voies vertes. Sur une route limitée à 80 km/h, seulement si c’est autorisé : casque, vêtement ou équipement rétroréfléchissant et feux allumés sont alors obligatoires.', 'Trottinette hors agglomération : où peut-elle rouler ?')
    R('edpm-equipement', us, 'sp-edpm', 'Un EDPM doit avoir des freins, un avertisseur sonore, des feux de position avant et arrière et des dispositifs réfléchissants. Son conducteur doit être assuré en responsabilité civile et ne doit pas porter d’écouteurs.', 'Trottinette électrique : quels équipements obligatoires ?')

    R('points-recup-1', di, 'sp-points-recup', 'Une infraction qui a fait perdre 1 seul point : ce point revient au bout de 6 mois sans nouvelle infraction qui retire des points.', 'Tu as perdu 1 point : quand le récupères-tu ?')
    R('points-recup-tout', di, 'sp-points-recup', 'Sans nouvelle infraction qui retire des points, tu récupères tous tes points au bout de 2 ans si la dernière infraction était une contravention de 2e ou 3e classe, au bout de 3 ans si c’était une contravention de 4e ou 5e classe ou un délit.', 'Combien de temps sans infraction pour récupérer tous ses points ?')
    R('points-stage', di, 'sp-points-recup', 'Un stage de sensibilisation à la sécurité routière permet de récupérer jusqu’à 4 points, une fois par an au plus, à condition que le permis ne soit pas invalidé.', 'Stage de récupération de points : combien de points, à quelle fréquence ?')
    R('points-zero', di, 'sp-points-recup', 'À 0 point, le permis est invalidé : tu n’as plus le droit de conduire. Pour le retrouver : examen médical et nouvel examen du code, plus l’examen de conduite si tu avais le permis depuis moins de 3 ans.', 'Permis à 0 point : que se passe-t-il ?')
    R('points-probatoire-stage', di, 'sp-points-recup', 'Pendant le permis probatoire, une infraction qui coûte 3 points ou plus oblige à suivre un stage de sensibilisation dans les 4 mois (lettre 48N).', 'Permis probatoire, 3 points perdus d’un coup : que dois-tu faire ?')
    R('controle-papiers', di, 'sp-documents', 'Lors d’un contrôle routier, tu présentes ton permis de conduire (en papier ou sur l’application France Identité) et le certificat d’immatriculation, la « carte grise ». Depuis le 1er avril 2024, l’attestation d’assurance n’est plus à présenter : l’assurance est vérifiée dans le fichier des véhicules assurés.', 'Contrôle routier : quels papiers présenter ?')
    R('controle-amende', di, 'sp-documents', 'Papiers non présentés lors d’un contrôle : amende jusqu’à 38 €. Tu as alors 5 jours pour les présenter à la police ou à la gendarmerie ; sinon, jusqu’à 750 €.', 'Papiers oubliés lors d’un contrôle : combien de jours pour les présenter ?')
    R('ct-periodicite', di, 'sp-ct', 'Contrôle technique d’une voiture : le premier dans les 6 mois qui précèdent le 4e anniversaire de sa première immatriculation, puis tous les 2 ans.', 'Voiture neuve : quand faire le premier contrôle technique ?')
    R('ct-defaillances', di, 'sp-ct', 'Défaillance majeure au contrôle technique : réparation et contre-visite dans les 2 mois. Défaillance critique : le véhicule ne peut plus circuler après le jour du contrôle.', 'Défaillance critique au contrôle technique : jusqu’à quand peux-tu rouler ?')
    R('ct-amende', di, 'sp-ct', 'Rouler sans contrôle technique valide : amende de 135 € en général, jusqu’à 750 €.', 'Contrôle technique dépassé : quelle amende ?')
    R('constat-remplir', di, 'sp-constat', 'Après un accident, remplis le constat amiable avec l’autre conducteur et signez-le tous les deux. Envoie-le à ton assureur dans les 5 jours ouvrés, ou dans le délai prévu par ton contrat.', 'Constat amiable : dans quel délai l’envoyer à l’assureur ?')
    R('constat-refus', di, 'sp-constat', 'Si l’autre conducteur refuse de remplir le constat, remplis-le quand même et envoie-le à ton assureur : note sa plaque d’immatriculation et les coordonnées des témoins. Tu peux aussi appeler la police ou la gendarmerie.', 'L’autre conducteur refuse le constat : que fais-tu ?')
    R('e-constat', di, 'sp-constat', 'L’application e-constat auto remplace le constat papier seulement s’il n’y a aucun blessé, 2 véhicules au plus, assurés en France. S’il y a des blessés : appelle la police ou la gendarmerie et remplis un constat papier.', 'Application e-constat : dans quels cas ?')

    R('pas-ordre', se, 'sr-exemples', 'Face à un accident, l’ordre des actions est : protéger, alerter, puis secourir.', 'Accident : dans quel ordre agir ?')
    R('urgence-112', se, 'sp-urgence', 'Le 112 fonctionne depuis un fixe ou un portable, gratuitement, 24 h sur 24, dans tous les pays de l’Union européenne. Il t’oriente vers le bon service.', 'Le 112 : quand et où fonctionne-t-il ?')
    R('urgence-114', se, 'sp-urgence', 'Le 114 est le numéro d’urgence des personnes sourdes, malentendantes, sourdaveugles et aphasiques : gratuit, 24 h sur 24, par SMS, application, visio, tchat ou site internet.', 'À qui est destiné le 114 ?')
    R('alerte-message', se, 'info-urgence', 'Au téléphone avec les secours : dis si tu es victime ou témoin, donne un numéro où l’on peut te rappeler, l’adresse précise, le motif de l’appel, la situation et l’état des victimes. Parle clairement, écoute les conseils et réponds à toutes les questions.', 'Appel aux secours : que dois-tu dire ?')
    R('pls', se, 'ameli-pc', 'Victime inconsciente qui respire : allonge-la, desserre ses vêtements serrés, mets-la en position latérale de sécurité et surveille sa respiration en attendant les secours.', 'Victime inconsciente qui respire : que fais-tu ?')
    R('massage', se, 'ameli-pc', 'Victime qui ne respire pas : appelle le 15 ou le 112, pratique un massage cardiaque jusqu’à l’arrivée des secours et utilise un défibrillateur s’il y en a un.', 'Victime qui ne respire pas : que fais-tu ?')

    # ---------- Leçons ----------
    L('bus-tram', us, 'Bus, tramways et poids lourds', 4, ['bus-depart', 'tram-depasser', 'tram-arret', 'angle-mort'], [
        P('Bus, cars, tramways et camions sont longs, lourds et lents à manœuvrer. Le code prévoit des règles pour partager la route avec eux.'),
        H('Le bus qui quitte son arrêt'),
        FIG('scene:bus-arret'),
        P('En agglomération, quand un véhicule de transport en commun quitte un arrêt signalé, ralentis et, si besoin, arrête-toi pour le laisser partir.'),
        H('Le tramway'),
        UL('Tramway en marche : dépasse-le par la droite si l’espace libre est suffisant.', 'Par la gauche : seulement dans des cas précis, par exemple sur une chaussée à sens unique.', 'Tramway arrêté, voyageurs qui montent ou descendent : interdit de le dépasser de ce côté.'),
        H('Les angles morts'),
        FIG('scene:angle-mort', 'Dans les zones rouges, le chauffeur ne te voit ni dans ses rétroviseurs ni par ses vitres.'),
        P('Les chauffeurs de poids lourds, de bus et de camionnettes ont de grands angles morts. Ne t’attarde pas dans ces zones.'),
        KEY('En ville, laisse partir le bus qui quitte son arrêt.', 'Tramway en marche : dépassement par la droite.', 'Tramway arrêté : jamais du côté des voyageurs.'),
    ])
    L('edpm', us, 'Trottinettes électriques (EDPM)', 4, ['edpm-base', 'edpm-ou', 'edpm-trottoir', 'edpm-hors', 'edpm-equipement'], [
        P('La trottinette électrique fait partie des engins de déplacement personnel motorisés (EDPM). Que tu en conduises une ou que tu en croises, connais leurs règles.'),
        FIG('scene:trottinette'),
        TABLE(['', 'Règle'], ['Âge minimum', '14 ans'], ['Vitesse maximale', '25 km/h'], ['À bord', 'Une seule personne (sinon 135 €)'], ['Écouteurs', 'Interdits'], ['Assurance', 'Responsabilité civile obligatoire']),
        H('Où rouler ?'),
        UL('En agglomération : sur les pistes ou bandes cyclables s’il y en a ; sinon, sur les routes limitées à 50 km/h au plus.', 'Aire piétonne : à l’allure du pas (6 km/h).', 'Trottoir : interdit, sauf autorisation du maire (6 km/h au plus).', 'Hors agglomération : pistes cyclables et voies vertes. Route limitée à 80 km/h : seulement si c’est autorisé, avec casque, équipement rétroréfléchissant et feux allumés.'),
        H('Équipements obligatoires'),
        UL('Des freins.', 'Un avertisseur sonore.', 'Des feux de position avant et arrière.', 'Des dispositifs réfléchissants.'),
        EX('Quand tu tournes à gauche, cède le passage aux cyclistes et aux trottinettes de la piste cyclable que tu traverses. Pour dépasser une trottinette, tu peux chevaucher une ligne continue, en respectant les règles du dépassement.', 'Au volant'),
        KEY('14 ans minimum, 25 km/h maximum.', 'Piste cyclable d’abord ; trottoir interdit sans autorisation du maire.', 'Un seul à bord, pas d’écouteurs.'),
    ])
    L('permis-points', di, 'Récupérer ses points', 4, ['points-recup-1', 'points-recup-tout', 'points-stage', 'points-zero', 'points-probatoire-stage'], [
        P('Les points perdus reviennent avec le temps si tu ne commets pas de nouvelle infraction qui retire des points. Un stage permet aussi d’en récupérer.'),
        TABLE(['Dernière infraction', 'Points récupérés', 'Délai sans nouvelle infraction'],
              ['Infraction qui a coûté 1 seul point', 'Ce point', '6 mois'],
              ['Contravention de 2e ou 3e classe', 'Tous tes points', '2 ans'],
              ['Contravention de 4e ou 5e classe, ou délit', 'Tous tes points', '3 ans']),
        H('Le stage de sensibilisation'),
        UL('Jusqu’à 4 points récupérés.', 'Une fois par an au plus.', 'Seulement si ton permis n’est pas invalidé.'),
        WARN('En période probatoire, une infraction qui coûte 3 points ou plus t’oblige à suivre ce stage dans les 4 mois. Tu en es informé par une lettre « 48N ».', 'Permis probatoire'),
        H('À 0 point'),
        P('Le permis est invalidé : tu n’as plus le droit de conduire. Pour le retrouver, il faut passer un examen médical et repasser le code, et aussi l’examen de conduite si tu avais le permis depuis moins de 3 ans.'),
        KEY('1 point perdu : il revient en 6 mois.', 'Tous les points reviennent en 2 ou 3 ans sans infraction.', 'Stage : jusqu’à 4 points, une fois par an.'),
    ])
    L('documents', di, 'Papiers et contrôle technique', 4, ['controle-papiers', 'controle-amende', 'ct-periodicite', 'ct-defaillances', 'ct-amende'], [
        P('Lors d’un contrôle routier, les forces de l’ordre peuvent te demander tes papiers. Ta voiture, elle, doit passer régulièrement un contrôle technique.'),
        H('Les papiers à présenter'),
        UL('Ton permis de conduire, en papier ou sur l’application France Identité.', 'Le certificat d’immatriculation, la « carte grise ».'),
        EX('Depuis le 1er avril 2024, tu n’as plus à présenter l’attestation d’assurance : les forces de l’ordre vérifient l’assurance dans le fichier des véhicules assurés.', 'Bon à savoir'),
        P('Papiers non présentés : amende jusqu’à 38 €. Tu as alors 5 jours pour les présenter à la police ou à la gendarmerie ; sinon, l’amende peut aller jusqu’à 750 €.'),
        H('Le contrôle technique'),
        TABLE(['Quand ?', 'Quoi ?'],
              ['Dans les 6 mois avant le 4e anniversaire de la 1re immatriculation', 'Premier contrôle technique'],
              ['Ensuite', 'Un contrôle tous les 2 ans'],
              ['Défaillance majeure', 'Réparation et contre-visite dans les 2 mois'],
              ['Défaillance critique', 'Plus le droit de rouler après le jour du contrôle']),
        KEY('Contrôle routier : permis et carte grise.', 'Plus d’attestation d’assurance à montrer.', 'Contrôle technique avant les 4 ans, puis tous les 2 ans.', 'Sans contrôle technique valide : 135 € en général.'),
    ])
    L('constat', di, 'Le constat amiable', 3, ['constat-remplir', 'constat-refus', 'e-constat'], [
        P('Après un accident, le constat amiable décrit ce qui s’est passé. Il est destiné aux assureurs.'),
        UL('Remplis-le avec l’autre conducteur, et signez-le tous les deux.', 'Envoie-le à ton assureur dans les 5 jours ouvrés, ou dans le délai prévu par ton contrat.'),
        WARN('L’autre conducteur refuse ? Remplis le constat quand même, note sa plaque d’immatriculation et les coordonnées des témoins, et envoie-le à ton assureur. Tu peux aussi appeler la police ou la gendarmerie.', 'En cas de refus'),
        H('Le constat sur téléphone'),
        P('L’application e-constat auto remplace le papier seulement s’il n’y a aucun blessé, 2 véhicules au plus, assurés en France. S’il y a des blessés, appelle la police ou la gendarmerie et remplis un constat papier.'),
        KEY('Constat signé par les deux conducteurs.', 'À envoyer dans les 5 jours ouvrés.', 'e-constat : aucun blessé, 2 véhicules au plus, assurés en France.'),
    ])
    L('proteger-alerter', se, 'Protéger, alerter, secourir', 4, ['pas-ordre', 'gilet', 'triangle'], [
        P('Tu arrives le premier sur un accident ? Trois actions, toujours dans cet ordre : protéger, alerter, secourir.'),
        FIG('scene:pas'),
        H('1. Protéger'),
        UL('Allume tes feux de détresse.', 'Enfile ton gilet de haute visibilité avant de sortir du véhicule.', 'Si ton véhicule immobilisé est dangereux pour la circulation, place le triangle à 30 m au moins, sauf si cela met ta vie en danger.'),
        P('Le but : éviter un second accident, pour toi, pour les victimes et pour les autres usagers.'),
        H('2. Alerter'),
        P('Appelle le 15, le 17, le 18 ou le 112. La leçon suivante présente les numéros et ce qu’il faut dire.'),
        H('3. Secourir'),
        P('Ensuite seulement, aide les victimes en attendant l’arrivée des secours. La leçon « Les gestes qui sauvent » présente les gestes de base.'),
        KEY('Protéger, alerter, secourir : toujours dans cet ordre.', 'Feux de détresse, gilet, triangle à 30 m au moins.'),
    ])
    # La leçon « Alerter les secours » existe déjà (contenu de la version 1.0) : on la complète sans changer son identifiant.
    urg = next(l for l in g['LESSONS'] if l['id'] == 'urgence')
    urg['minutes'] = 4
    urg['rules'] = urg['rules'] + ['urgence-112', 'urgence-114', 'alerte-message']
    urg['blocks'] = [
        P('Face à un accident, alerter vite fait gagner de précieuses minutes. Garde ces numéros en tête.'),
        TABLE(['Numéro', 'Service'], ['15', 'SAMU (urgence médicale)'], ['17', 'Police ou gendarmerie'], ['18', 'Pompiers'],
              ['112', 'Numéro d’urgence européen, valable dans toute l’Union européenne'],
              ['114', 'Personnes sourdes, malentendantes, sourdaveugles ou aphasiques : SMS, application, visio, tchat']),
        P('Le 112 fonctionne depuis un fixe ou un portable, gratuitement, 24 h sur 24, dans tous les pays de l’Union européenne.'),
        H('Que dire au téléphone ?'),
        UL('Si tu es victime ou témoin.', 'Un numéro où l’on peut te rappeler.', 'L’adresse précise du lieu, surtout si tu n’es pas sur place.', 'Le motif de ton appel, la situation et l’état des victimes.'),
        P('Parle clairement, écoute les conseils donnés en attendant les secours et réponds à toutes les questions.'),
        KEY('15 SAMU, 17 police, 18 pompiers, 112 partout en Europe, 114 par SMS.', 'Qui tu es, où, ce qui se passe, l’état des victimes, un numéro de rappel.'),
    ]
    L('gestes', se, 'Les gestes qui sauvent', 4, ['pls', 'massage'], [
        P('Après avoir protégé et alerté, tu peux aider une victime en attendant les secours. Deux situations sont à connaître.'),
        H('La victime est inconsciente mais respire'),
        UL('Allonge-la sur le sol.', 'Retire ou desserre ses vêtements serrés.', 'Mets-la en position latérale de sécurité, sur le côté.', 'Surveille sa respiration jusqu’à l’arrivée des secours.'),
        H('La victime ne respire pas'),
        UL('Appelle le 15 ou le 112.', 'Pratique un massage cardiaque jusqu’à l’arrivée des secours.', 'S’il y a un défibrillateur, utilise-le.'),
        EX('Ces gestes s’apprennent vraiment lors d’une formation aux premiers secours : cette leçon ne la remplace pas.', 'Pour aller plus loin'),
        KEY('Inconsciente et respire : position latérale de sécurité, puis surveillance.', 'Ne respire pas : 15 ou 112, massage cardiaque, défibrillateur.'),
    ])

    # ---------- Questions ----------
    Q('bus-tram', 'bus-depart', 'En agglomération, un bus signale qu’il quitte son arrêt, juste devant toi. Que fais-tu ?', [
        G('Je ralentis et, si besoin, je m’arrête pour le laisser partir', 'En agglomération, tu dois laisser les véhicules de transport en commun quitter leurs arrêts signalés.'),
        B('J’accélère pour passer avant lui', 'Au contraire : tu dois ralentir et, au besoin, t’arrêter.'),
        B('Je klaxonne pour qu’il attende', 'C’est à toi de le laisser partir, pas à lui d’attendre.')], media='scene:bus-arret')
    Q('bus-tram', 'bus-depart', 'L’obligation de laisser un bus quitter son arrêt signalé s’applique :', [
        G('En agglomération', 'C’est en agglomération que le code impose de laisser partir les transports en commun.'),
        B('Seulement hors agglomération', 'C’est l’inverse : la règle vaut en agglomération.'),
        B('Seulement aux heures de pointe', 'Le code ne prévoit aucune condition d’horaire.')], d=2)
    Q('bus-tram', 'tram-depasser', 'Un tramway roule devant toi et l’espace libre à sa droite est suffisant. Pour le dépasser :', [
        G('Je le dépasse par la droite', 'Un tramway en marche se dépasse par la droite quand l’espace libre est suffisant.'),
        B('Je le dépasse toujours par la gauche', 'Pour un tramway, c’est en principe par la droite ; la gauche seulement dans des cas précis.'),
        B('Il est interdit de dépasser un tramway', 'Dépasser un tramway en marche est permis : par la droite si l’espace est suffisant.')], d=2, trap=True)
    Q('bus-tram', 'tram-arret', 'Un tramway est arrêté à une station et des voyageurs descendent du côté où tu circules. Peux-tu le dépasser de ce côté ?', [
        B('Oui, en roulant doucement', 'Non : dépasser un tramway arrêté du côté où les voyageurs montent ou descendent est interdit.'),
        G('Non, c’est interdit', 'Les voyageurs doivent pouvoir monter et descendre sans danger.'),
        B('Oui, si je klaxonne', 'Le klaxon ne change rien : ce dépassement est interdit.')], d=2)
    Q('bus-tram', 'tram-depasser', 'Peut-on dépasser un tramway en marche par la gauche ?', [
        G('Oui, dans certains cas, par exemple sur une chaussée à sens unique', 'La règle générale est la droite ; la gauche est permise dans des cas précis, dont le sens unique.'),
        B('Non, jamais', 'C’est possible dans certains cas, par exemple sur une chaussée à sens unique.'),
        B('Oui, toujours', 'En principe, c’est par la droite quand l’espace libre est suffisant.')], d=3, trap=True)
    Q('bus-tram', 'angle-mort', 'Pourquoi éviter de rester longtemps à côté d’un bus ou d’un poids lourd ?', [
        G('Son chauffeur peut ne pas te voir : ces véhicules ont de grands angles morts', 'Dans un angle mort, le chauffeur ne te voit ni dans ses rétroviseurs ni par ses vitres.'),
        B('Parce que le code l’interdit', 'Ce n’est pas une interdiction : c’est une question de visibilité.'),
        B('Parce que ces véhicules sont toujours prioritaires', 'Ils ne sont pas prioritaires en toutes circonstances.')])

    Q('edpm', 'edpm-base', 'Âge minimum pour conduire une trottinette électrique :', [
        G('14 ans', 'C’est l’âge minimum pour conduire un EDPM.'),
        B('12 ans', 'Trop jeune : il faut avoir au moins 14 ans.'),
        B('16 ans', 'Non : l’âge minimum est de 14 ans.')])
    Q('edpm', 'edpm-base', 'Une trottinette électrique ne doit pas dépasser :', [
        G('25 km/h', 'C’est la vitesse maximale d’un EDPM.'),
        B('30 km/h', 'Trop : le maximum est de 25 km/h.'),
        B('45 km/h', 'Bien au-delà : 25 km/h au maximum.')])
    Q('edpm', 'edpm-base', 'Deux personnes sur une même trottinette électrique :', [
        B('C’est permis si le passager est un enfant', 'Non : une seule personne à bord.'),
        G('C’est interdit : une seule personne à bord', 'Transporter un passager coûte 135 € d’amende.'),
        B('C’est permis en dessous de 10 km/h', 'La vitesse ne change rien : une seule personne à bord.')])
    Q('edpm', 'edpm-ou', 'En ville, une rue a une piste cyclable. La trottinette électrique doit rouler :', [
        G('Sur la piste cyclable', 'En agglomération, l’EDPM utilise les pistes ou bandes cyclables quand il y en a.'),
        B('Sur le trottoir', 'Le trottoir est interdit, sauf autorisation du maire.'),
        B('Au milieu de la chaussée', 'Pas quand il existe une piste cyclable : elle doit l’utiliser.')], media='scene:trottinette')
    Q('edpm', 'edpm-trottoir', 'Sauf autorisation du maire, rouler sur le trottoir en trottinette électrique est :', [
        G('Interdit', 'Seul le maire peut l’autoriser, et alors à 6 km/h au plus.'),
        B('Permis à 6 km/h', 'Seulement si le maire l’a autorisé. Sinon, c’est interdit.'),
        B('Permis la nuit', 'L’heure ne change rien : c’est interdit sans autorisation du maire.')], d=2, trap=True)
    Q('edpm', 'edpm-equipement', 'Quels équipements sont obligatoires sur une trottinette électrique ?', [
        G('Des freins', 'Obligatoires sur tout EDPM.'),
        G('Un avertisseur sonore', 'Obligatoire, pour signaler sa présence.'),
        G('Des feux de position avant et arrière', 'Obligatoires, avec des dispositifs réfléchissants.'),
        B('Un rétroviseur', 'Il ne fait pas partie des équipements obligatoires.')], d=2)
    Q('edpm', 'edpm-equipement', 'En trottinette électrique, porter des écouteurs est :', [
        G('Interdit', 'Comme au volant, les écouteurs sont interdits.'),
        B('Permis à faible volume', 'Non : ils sont interdits, quel que soit le volume.'),
        B('Permis sur une piste cyclable', 'Non : l’interdiction vaut aussi sur une piste cyclable.')])
    Q('edpm', 'edpm-hors', 'Hors agglomération, sur une route limitée à 80 km/h où les trottinettes sont autorisées, le conducteur doit :', [
        G('Porter un casque', 'Obligatoire dans ce cas.'),
        G('Porter un vêtement ou un équipement rétroréfléchissant', 'Obligatoire dans ce cas, pour être vu.'),
        G('Rouler feux allumés', 'Obligatoire dans ce cas.'),
        B('Rouler à 80 km/h', 'Une trottinette électrique ne dépasse jamais 25 km/h.')], d=3)

    Q('permis-points', 'points-recup-1', 'Une infraction t’a coûté 1 seul point. Sans nouvelle infraction, il revient au bout de :', [
        G('6 mois', 'Un point perdu seul revient au bout de 6 mois sans nouvelle infraction qui retire des points.'),
        B('1 mois', 'Trop court : il faut 6 mois.'),
        B('3 ans', 'Trop long pour 1 seul point : 6 mois suffisent.')])
    Q('permis-points', 'points-recup-tout', 'Ta dernière infraction était une contravention de 4e classe. Sans nouvelle infraction, tu récupères tous tes points au bout de :', [
        B('6 mois', 'C’est le délai pour une infraction qui n’a coûté qu’1 point.'),
        B('2 ans', 'C’est le délai après une contravention de 2e ou 3e classe.'),
        G('3 ans', 'Après une contravention de 4e ou 5e classe ou un délit, il faut 3 ans sans nouvelle infraction.')], d=3, trap=True)
    Q('permis-points', 'points-recup-tout', 'Après une contravention de 2e ou 3e classe, combien de temps sans nouvelle infraction pour récupérer tous tes points ?', [
        G('2 ans', 'C’est le délai prévu après une contravention de 2e ou 3e classe.'),
        B('3 ans', 'C’est le délai après une contravention de 4e ou 5e classe ou un délit.'),
        B('10 ans', 'Bien trop long : 2 ans suffisent ici.')], d=2)
    Q('permis-points', 'points-stage', 'Un stage de sensibilisation à la sécurité routière permet de récupérer :', [
        G('Jusqu’à 4 points', 'C’est le maximum, une fois par an au plus.'),
        B('Tous ses points', 'Non : jusqu’à 4 points seulement.'),
        B('Jusqu’à 6 points', 'Non : 4 points au maximum.')])
    Q('permis-points', 'points-stage', 'Peut-on faire un stage de récupération de points tous les 3 mois ?', [
        B('Oui, sans limite', 'Non : une fois par an au plus.'),
        G('Non, une fois par an au plus', 'Le stage de sensibilisation n’est possible qu’une fois par an.'),
        B('Oui, si le permis a encore des points', 'Même dans ce cas : une fois par an au plus.')], d=2)
    Q('permis-points', 'points-zero', 'Ton permis n’a plus aucun point. Que se passe-t-il ?', [
        G('Il est invalidé : je n’ai plus le droit de conduire', 'À 0 point, le permis n’est plus valable.'),
        G('Pour le retrouver, je dois repasser le code', 'Avec un examen médical, et l’examen de conduite si j’avais le permis depuis moins de 3 ans.'),
        B('Je peux conduire en attendant de faire un stage', 'Non : à 0 point, tu n’as plus le droit de conduire, et le stage n’est plus possible.')], d=3)
    Q('permis-points', 'points-probatoire-stage', 'Permis probatoire : une infraction te fait perdre 3 points d’un coup. Que dois-tu faire ?', [
        G('Suivre un stage de sensibilisation dans les 4 mois', 'En période probatoire, ce stage est obligatoire dès 3 points perdus en une fois (lettre 48N).'),
        B('Rien, puisque le permis a encore des points', 'En période probatoire, ce stage est obligatoire.'),
        B('Repasser le code', 'Non : c’est un stage qui est imposé, dans les 4 mois.')], d=2)

    Q('documents', 'controle-papiers', 'Lors d’un contrôle routier, quels papiers dois-tu présenter ?', [
        G('Mon permis de conduire', 'En papier ou sur l’application France Identité.'),
        G('Le certificat d’immatriculation (carte grise)', 'Il fait partie des papiers à présenter.'),
        B('L’attestation d’assurance', 'Plus depuis le 1er avril 2024 : l’assurance est vérifiée dans le fichier des véhicules assurés.')], d=2, trap=True)
    Q('documents', 'controle-papiers', 'Lors d’un contrôle, ton permis de conduire peut être présenté :', [
        G('En papier ou sur l’application France Identité', 'Les deux sont acceptés.'),
        B('Uniquement en papier', 'L’application France Identité permet aussi de le présenter.'),
        B('Uniquement sur l’application', 'Le permis en papier reste valable.')])
    Q('documents', 'controle-amende', 'Tu n’avais pas tes papiers lors d’un contrôle. De combien de jours disposes-tu pour les présenter ?', [
        G('5 jours', 'Tu dois les présenter à la police ou à la gendarmerie dans les 5 jours.'),
        B('48 heures', 'Non : tu disposes de 5 jours.'),
        B('1 mois', 'Trop long : 5 jours.')], d=2)
    Q('documents', 'ct-periodicite', 'Une voiture neuve passe son premier contrôle technique :', [
        G('Dans les 6 mois avant le 4e anniversaire de sa première immatriculation', 'Ensuite, elle le repasse tous les 2 ans.'),
        B('Au bout d’1 an', 'Trop tôt : le premier contrôle a lieu avant les 4 ans de la voiture.'),
        B('Au bout de 10 ans', 'Bien trop tard : avant les 4 ans de la voiture.')])
    Q('documents', 'ct-periodicite', 'Après son premier contrôle technique, une voiture le repasse :', [
        G('Tous les 2 ans', 'C’est la périodicité pour une voiture.'),
        B('Tous les ans', 'Non : tous les 2 ans pour une voiture.'),
        B('Tous les 4 ans', 'Non : les 4 ans, c’est seulement pour le premier contrôle.')])
    Q('documents', 'ct-defaillances', 'Le contrôle technique relève une défaillance critique. Ta voiture peut rouler :', [
        G('Seulement jusqu’à la fin du jour du contrôle', 'Après ce jour-là, elle ne doit plus circuler.'),
        B('Pendant 2 mois', 'Ça, c’est le délai de contre-visite pour une défaillance majeure.'),
        B('Normalement, jusqu’au prochain contrôle', 'Non : une défaillance critique interdit de rouler après le jour du contrôle.')], d=3, trap=True)
    Q('documents', 'ct-amende', 'Rouler sans contrôle technique valide, c’est en général une amende de :', [
        G('135 €', 'Elle peut aller jusqu’à 750 €.'),
        B('35 €', 'Non : 135 € en général.'),
        B('Aucune amende, juste un rappel', 'C’est bien une infraction : 135 € en général.')], d=2)

    Q('constat', 'constat-remplir', 'Après un accrochage, dans quel délai envoies-tu le constat amiable à ton assureur ?', [
        G('Dans les 5 jours ouvrés, ou le délai prévu par mon contrat', 'C’est le délai à respecter.'),
        B('Dans le mois', 'Trop long : 5 jours ouvrés, sauf délai différent prévu par le contrat.'),
        B('Seulement si l’autre conducteur est d’accord', 'Tu l’envoies dans tous les cas, même s’il refuse de le remplir.')])
    Q('constat', 'constat-remplir', 'Le constat amiable rempli avec l’autre conducteur doit être :', [
        G('Signé par les deux conducteurs', 'Chacun signe le constat.'),
        B('Signé par la police', 'Pas besoin de la police : il est signé par les deux conducteurs.'),
        B('Signé seulement par le conducteur fautif', 'Non : les deux conducteurs le signent.')])
    Q('constat', 'constat-refus', 'L’autre conducteur refuse de remplir le constat. Que fais-tu ?', [
        G('Je remplis le constat quand même et je l’envoie à mon assureur', 'Même rempli seul, il doit être envoyé.'),
        G('Je note sa plaque d’immatriculation et les coordonnées des témoins', 'Ces informations aideront ton assureur.'),
        B('Je le laisse partir sans rien noter', 'Note au moins sa plaque et les coordonnées des témoins.')], d=2)
    Q('constat', 'e-constat', 'Tu peux utiliser l’application e-constat auto si :', [
        G('Il n’y a aucun blessé', 'C’est une condition.'),
        G('L’accident concerne 2 véhicules au plus, assurés en France', 'Ce sont les autres conditions.'),
        B('Il y a un blessé léger', 'Dès qu’il y a un blessé, pas d’e-constat : appelle la police ou la gendarmerie et remplis un constat papier.')], d=2, trap=True)
    Q('constat', 'e-constat', 'Accident entre trois voitures, sans blessé. Le constat se fait :', [
        G('Sur papier', 'L’application e-constat est limitée à 2 véhicules.'),
        B('Avec l’application e-constat', 'Non : elle ne sert que pour 2 véhicules au plus.')], d=2)

    Q('proteger-alerter', 'pas-ordre', 'Tu arrives le premier sur un accident. Dans quel ordre agis-tu ?', [
        G('Protéger, alerter, secourir', 'C’est l’ordre à suivre face à un accident.'),
        B('Secourir, alerter, protéger', 'Secourir avant de protéger t’expose, toi et les victimes, à un second accident.'),
        B('Alerter, secourir, protéger', 'La protection vient en premier, avant même l’alerte.')])
    Q('proteger-alerter', 'pas-ordre', 'Face à un accident, ta toute première action est de :', [
        G('Protéger la zone pour éviter un second accident', 'Protéger vient en premier, avant d’alerter puis de secourir.'),
        B('Appeler les secours', 'C’est la deuxième étape, après avoir protégé.'),
        B('Sortir les blessés des véhicules', 'Ce n’est pas la première action : protéger d’abord.')], d=2, trap=True)
    Q('proteger-alerter', 'gilet', 'Tu t’arrêtes près d’un accident pour protéger la zone. Avant de sortir de ta voiture :', [
        G('J’enfile mon gilet de haute visibilité', 'Le gilet se porte dès que tu sors d’un véhicule immobilisé sur la chaussée ou ses abords.'),
        B('Je pose d’abord le triangle', 'Le gilet passe avant : enfile-le avant même de sortir.'),
        B('Rien de spécial', 'Le gilet est obligatoire dès que tu sors du véhicule immobilisé sur la chaussée ou ses abords.')])
    Q('proteger-alerter', 'triangle', 'Pour protéger la zone d’un accident, quels gestes sont utiles ?', [
        G('Allumer les feux de détresse', 'Ils préviennent les autres usagers du danger.'),
        G('Porter son gilet de haute visibilité', 'Pour être vu dès que tu sors du véhicule.'),
        B('Placer le triangle à 5 m du véhicule', 'Trop près : à 30 m au moins.')], d=2)

    Q('urgence', 'urgence-114', 'Le 114 est le numéro d’urgence :', [
        G('Des personnes sourdes, malentendantes, sourdaveugles ou aphasiques', 'Il est joignable par SMS, application, visio, tchat ou site internet.'),
        B('Des urgences en mer', 'Non : pour les urgences en mer, c’est le 196.'),
        B('Des dépanneuses sur autoroute', 'Non : le 114 est le numéro d’urgence des personnes sourdes, malentendantes, sourdaveugles ou aphasiques.')])
    Q('urgence', 'urgence-112', 'Le 112 :', [
        G('Est gratuit', 'Il est gratuit et fonctionne 24 h sur 24.'),
        G('Fonctionne dans tous les pays de l’Union européenne', 'C’est le numéro d’urgence européen.'),
        B('Ne fonctionne que depuis un téléphone fixe', 'Il fonctionne aussi depuis un portable.')], d=2)
    Q('urgence', 'alerte-message', 'Tu appelles les secours pour un accident. Que dois-tu leur dire ?', [
        G('L’adresse précise du lieu', 'Indispensable, surtout si tu n’es pas sur place.'),
        G('La situation et l’état des victimes', 'Avec le motif de ton appel.'),
        G('Un numéro où l’on peut te rappeler', 'Reste joignable sur ce numéro.'),
        B('Seulement ton nom : ils trouveront le reste', 'Il faut l’adresse, la situation, l’état des victimes et un numéro de rappel.')], d=2)
    Q('urgence', 'alerte-message', 'Au téléphone avec les secours, il faut :', [
        G('Répondre à toutes les questions et écouter les conseils', 'Les conseils donnés t’aident à agir en attendant les secours.'),
        B('Raccrocher vite pour libérer la ligne', 'Au contraire : réponds à toutes les questions.'),
        B('Parler vite, même si c’est confus', 'Il faut t’exprimer clairement.')])

    Q('gestes', 'pls', 'Une victime est inconsciente mais respire. Que fais-tu ?', [
        G('Je la mets en position latérale de sécurité et je surveille sa respiration', 'Sur le côté, après avoir desserré ses vêtements serrés.'),
        B('Je commence un massage cardiaque', 'Non : le massage cardiaque, c’est quand la victime ne respire pas.'),
        B('Je la laisse sur le dos sans la surveiller', 'Mets-la sur le côté, en position latérale de sécurité, et surveille sa respiration.')])
    Q('gestes', 'massage', 'Une victime ne respire pas. Que fais-tu ?', [
        G('J’appelle le 15 ou le 112', 'Les secours doivent être alertés tout de suite.'),
        G('Je pratique un massage cardiaque jusqu’à l’arrivée des secours', 'C’est le geste qui peut la maintenir en vie en attendant les secours.'),
        B('Je la mets en position latérale de sécurité', 'Non : c’est pour une victime inconsciente qui respire.')], d=2, trap=True)
    Q('gestes', 'massage', 'Un défibrillateur est disponible près d’une victime qui ne respire pas :', [
        G('Je l’utilise, en plus du massage cardiaque', 'S’il y en a un, il faut l’utiliser.'),
        B('Je n’y touche pas : c’est réservé aux médecins', 'Non : s’il est disponible, il faut l’utiliser.'),
        B('Je l’utilise au lieu d’appeler les secours', 'Non : appelle aussi le 15 ou le 112.')], d=2)
    Q('gestes', 'pls', 'Victime inconsciente qui respire : avant de la mettre sur le côté, tu :', [
        G('Desserres ses vêtements serrés', 'C’est l’un des gestes à faire, avant la position latérale de sécurité.'),
        B('La fais asseoir', 'Non : allonge-la sur le sol, puis mets-la en position latérale de sécurité.'),
        B('La secoues fort pour la réveiller', 'Non : allonge-la, desserre ses vêtements et mets-la sur le côté.')], d=2)
