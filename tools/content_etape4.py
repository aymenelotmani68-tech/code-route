# Étape 4 du parcours : quitter le véhicule, mécanique, environnement, équipements (vérifié le 01/12/2026).
CHECK = '01/12/2026'

def load(g):
    R, L, Q, G, B, SOURCES = g['R'], g['L'], g['Q'], g['G'], g['B'], g['SOURCES']
    P, H, UL, KEY, WARN, EX, FIG, TABLE = g['P'], g['H'], g['UL'], g['KEY'], g['WARN'], g['EX'], g['FIG'], g['TABLE']

    SOURCES.update({
        'lf-pneus': dict(name='Arrêté du 18 juillet 2019 relatif aux pneumatiques (articles 3 et 5)', publisher='Légifrance', url='https://www.legifrance.gouv.fr/loda/id/JORFTEXT000038987822/', date=f'articles en vigueur depuis le 31/08/2019, vérifiés le {CHECK}'),
        'ademe-eco': dict(name='L’écoconduite : une solution pour consommer moins de carburant et limiter vos émissions de CO₂', publisher='ADEME', url='https://agirpourlatransition.ademe.fr/particuliers/economiser/carburant/ecoconduite-solution-consommer-moins-carburant-limiter-emissions-co2', date=f'page mise à jour le 25/08/2026, vérifiée le {CHECK}'),
        'sp-critair': dict(name='Vignette ou pastille Crit’Air (fiche F33371)', publisher='Service-Public.fr', url='https://www.service-public.gouv.fr/particuliers/vosdroits/F33371', date=f'page vérifiée le 01/01/2026, consultée le {CHECK}'),
        'sp-gsr2': dict(name='Voitures neuves : de nouveaux équipements d’assistance à la conduite obligatoires', publisher='Service-Public.fr (actualité)', url='https://www.service-public.gouv.fr/particuliers/actualites/A18954', date=f'publiée le 08/07/2026, vérifiée le {CHECK}'),
    })

    # ---------- Règles ----------
    ve, me, en, sc = 'vehicule', 'mecanique', 'environnement', 'securite'
    R('portiere', ve, 'lf-r417', 'Il est interdit à tout occupant d’un véhicule à l’arrêt ou en stationnement d’ouvrir une portière quand cela crée un danger pour lui-même ou pour les autres usagers (contravention de 1re classe).', 'Ouvrir sa portière : quand est-ce interdit ?')
    R('quitter-precautions', ve, 'lf-r417', 'Avant de s’éloigner de son véhicule stationné, le conducteur doit prendre les précautions utiles pour prévenir tout risque d’accident pendant son absence (contravention de 1re classe).', 'Avant de quitter ton véhicule stationné : que dois-tu faire ?')

    R('pneus-usure', me, 'lf-pneus', 'Les pneus d’une voiture doivent garder, dans les rainures principales de leur bande de roulement, une profondeur d’au moins 1,6 mm. Leurs témoins d’usure signalent quand il ne reste plus que 1,6 mm.', 'Profondeur minimale des rainures d’un pneu ?')
    R('pneus-essieu', me, 'lf-pneus', 'Tous les pneus montés sur un même essieu doivent être du même type, et tous les pneus du véhicule (sauf une roue de secours à usage temporaire) de la même structure.', 'Deux pneus d’un même essieu : peuvent-ils être de types différents ?')
    R('pneus-pression', me, 'sr-guide', 'Surveille la pression des pneus une fois par mois et avant chaque long trajet.', 'Pression des pneus : à quelle fréquence la surveiller ?')
    R('pneus-froid', me, 'ademe-eco', 'La pression se contrôle à froid, voiture arrêtée depuis plus de 2 heures. Un sous-gonflage fait consommer plus : +1,2 % avec 0,3 bar de moins, +2,4 % avec 0,5 bar de moins.', 'Pneus sous-gonflés : quel effet sur la consommation ?')
    R('entretien-niveaux', me, 'sr-guide', 'Niveau d’huile : à contrôler régulièrement, notamment avant un long trajet et tous les 2 500 km. Liquide de refroidissement et liquide de frein : niveaux à contrôler au moins une fois par trimestre.', 'Liquides de frein et de refroidissement : tous les combien contrôler les niveaux ?')
    R('liquide-frein', me, 'sr-guide', 'D’une manière générale, le liquide de frein se remplace tous les 50 000 km environ ou tous les 2 ans en moyenne.', 'Liquide de frein : quand le remplacer ?')
    R('entretien-visibilite', me, 'sr-guide', 'Nettoie régulièrement feux, phares et rétroviseurs. Complète le lave-glace sans attendre qu’il soit vide, et vérifie les balais d’essuie-glace avant un long trajet.', 'Lave-glace : quand le compléter ?')
    R('feux-etat', me, 'sr-guide', 'Le code de la route oblige à circuler avec des feux en état de marche : garde des ampoules et des fusibles de rechange. La plaque d’immatriculation arrière doit être éclairée de façon à être lisible à 20 m au moins.', 'Ampoule grillée : que prévoir dans la voiture ?')

    R('eco-def', en, 'ademe-eco', 'L’écoconduite rassemble les techniques de conduite qui réduisent la consommation de carburant, les émissions de CO₂ et les risques d’accident : conduite souple, anticipation des ralentissements, vitesse modérée.', 'L’écoconduite : qu’est-ce que ça apporte ?')
    R('eco-vitesse', en, 'ademe-eco', 'Rouler 10 km/h moins vite sur autoroute fait économiser 1 à 3 litres de carburant sur 500 km, selon la motorisation, pour quelques minutes de trajet en plus.', 'Rouler 10 km/h moins vite sur autoroute : quelle économie ?')
    R('eco-souple', en, 'ademe-eco', 'Une conduite agressive (accélérations brusques, freinages répétés) consomme jusqu’à 20 % de carburant en plus qu’une conduite souple. Change de rapport avant que le moteur tourne très vite : le sur-régime peut consommer jusqu’à 20 % de plus.', 'Conduite brusque : combien de carburant en plus ?')
    R('eco-moteur', en, 'ademe-eco', 'Coupe le moteur à chaque arrêt prolongé : arrêter puis redémarrer consomme moins que laisser tourner le moteur au ralenti plus de 10 secondes.', 'Arrêt prolongé : couper le moteur ou le laisser tourner ?')
    R('eco-charges', en, 'ademe-eco', 'Retire coffre de toit, galerie, porte-vélos ou porte-skis dès qu’ils ne servent plus : ils peuvent faire consommer 10 à 20 % de plus. Avec la climatisation, ne descends pas en dessous de 22 °C.', 'Coffre de toit inutile : quel effet sur la consommation ?')
    R('eco-trajets', en, 'sr-guide', 'Lève le pied, et pour les trajets courts, évite de prendre ta voiture.', 'Trajet court : quel conseil de la Sécurité routière ?')
    R('critair', en, 'sp-critair', 'La vignette Crit’Air classe les véhicules selon leurs émissions de polluants : Électrique (verte), puis 1 (violette), 2 (jaune), 3 (orange), 4 (bordeaux) et 5 (grise) ; les plus anciens ne sont pas classés. Elle est obligatoire pour circuler dans une zone à faibles émissions mobilité (ZFE-m), et quand le préfet impose la circulation différenciée lors d’un épisode de pollution.', 'Vignette Crit’Air : quand est-elle obligatoire ?')
    R('critair-pratique', en, 'sp-critair', 'La vignette se colle à l’intérieur, sur la partie inférieure droite du pare-brise, lisible de l’extérieur. Elle coûte 3,85 € et se commande sur certificat-air.gouv.fr, le seul site officiel (ou par courrier).', 'Vignette Crit’Air : où la commander, où la coller ?')
    R('critair-amende', en, 'sp-critair', 'Circuler dans une ZFE-m sans vignette valide, ou sans respecter la circulation différenciée : amende de 68 € en général pour une voiture, jusqu’à 450 €.', 'Pas de vignette Crit’Air en ZFE-m : quelle amende ?')

    R('conducteur-maitre', sc, 'lf-r412-gen', 'Tout conducteur doit se tenir constamment en état et en position d’exécuter commodément et sans délai toutes les manœuvres qui lui incombent.', 'Avec des aides à la conduite, le conducteur peut-il relâcher son attention ?')
    R('gsr2', sc, 'sp-gsr2', 'Les voitures neuves ont, depuis 2024, le freinage automatique d’urgence, le maintien dans la voie d’urgence et la détection des panneaux de signalisation. Depuis le 7 juillet 2026, leur freinage automatique d’urgence doit aussi détecter piétons et cyclistes.', 'Freinage automatique d’urgence : que doit-il détecter depuis juillet 2026 ?')
    R('addw', sc, 'sp-gsr2', 'Depuis le 7 juillet 2026, les voitures neuves surveillent l’attention du conducteur : entre 20 et 50 km/h, une alerte sonore retentit après plus de 6 secondes d’inattention. Le conducteur peut désactiver ce système manuellement pendant son trajet.', 'Surveillance de l’attention : au bout de combien de temps alerte-t-elle ?')
    R('gsr2-anciennes', sc, 'sp-gsr2', 'Ces équipements concernent les voitures neuves : les propriétaires de voitures déjà en circulation n’ont aucune obligation de mise à niveau.', 'Voiture ancienne sans ces aides : faut-il l’équiper ?')

    # ---------- Leçons ----------
    L('quitter-vehicule', ve, 'Descendre et stationner en sécurité', 3, ['portiere', 'quitter-precautions', 'gilet', 'stat-dangereux'], [
        P('Une fois garé, la sécurité continue : ouvrir une portière ou t’éloigner de ta voiture peut aussi provoquer un accident.'),
        FIG('scene:portiere'),
        H('Ouvrir sa portière'),
        P('Il est interdit à tout occupant, conducteur comme passager, d’ouvrir une portière quand cela crée un danger pour lui-même ou pour les autres usagers.'),
        UL('Avant d’ouvrir, vérifie qu’aucun cycliste, aucune trottinette ni aucun véhicule n’arrive.', 'Ouvre seulement quand la voie est libre.'),
        H('Avant de t’éloigner'),
        P('Avant de quitter ta voiture stationnée, prends les précautions utiles pour éviter tout risque d’accident pendant ton absence, par exemple en serrant le frein de stationnement.'),
        WARN('Véhicule immobilisé sur la chaussée ou ses abords : enfile ton gilet de haute visibilité avant d’en sortir.', 'Panne ou accident'),
        P('Choisis aussi ton emplacement : un arrêt ou un stationnement dangereux, près d’une intersection, d’un virage ou d’un sommet de côte sans visibilité, coûte 3 points.'),
        KEY('Portière : jamais quand cela crée un danger, passagers compris.', 'Avant de t’éloigner : précautions contre tout risque d’accident.', 'Gilet avant de sortir sur la chaussée.'),
    ])
    L('pneus', me, 'Les pneus', 4, ['pneus-usure', 'pneus-essieu', 'pneus-pression', 'pneus-froid', 'hiver-equipement'], [
        P('Les pneus sont le seul contact entre ta voiture et la route. Leur usure et leur pression se surveillent.'),
        H('L’usure'),
        FIG('scene:pneu-usure'),
        P('Dans les rainures principales, il faut au moins 1,6 mm de profondeur pendant toute la vie du pneu. Les témoins d’usure, placés dans les rainures, signalent ce seuil : quand la bande de roulement arrive à leur niveau, le pneu doit être changé.'),
        UL('Les pneus d’un même essieu doivent être du même type.', 'Tous les pneus du véhicule, sauf une roue de secours à usage temporaire, doivent avoir la même structure.'),
        H('La pression'),
        UL('Surveille-la une fois par mois et avant chaque long trajet.', 'Mesure-la à froid, voiture arrêtée depuis plus de 2 heures.', 'Pneu sous-gonflé : la voiture consomme plus (+2,4 % avec 0,5 bar de moins).'),
        EX('Du 1er novembre au 31 mars, dans les communes de montagne signalées, il faut des pneus hiver, ou des chaînes ou chaussettes. Voir la leçon « Pluie, brouillard, neige et verglas ».', 'L’hiver'),
        KEY('1,6 mm minimum dans les rainures principales.', 'Même type de pneus sur un même essieu.', 'Pression : une fois par mois, à froid, et avant un long trajet.'),
    ])
    L('entretien', me, 'Entretien : niveaux, freins, éclairage', 4, ['entretien-niveaux', 'liquide-frein', 'entretien-visibilite', 'feux-etat'], [
        P('Quelques vérifications régulières, faciles à faire toi-même, gardent ta voiture sûre.'),
        TABLE(['Quoi ?', 'Quand ?'],
              ['Niveau d’huile', 'Régulièrement, notamment avant un long trajet et tous les 2 500 km'],
              ['Liquides de frein et de refroidissement', 'Niveaux contrôlés au moins une fois par trimestre'],
              ['Liquide de frein', 'Remplacé tous les 50 000 km environ ou tous les 2 ans en moyenne'],
              ['Lave-glace', 'Complété régulièrement, sans attendre qu’il soit vide'],
              ['Balais d’essuie-glace', 'Vérifiés avant un long trajet'],
              ['Feux, phares, rétroviseurs', 'Nettoyés régulièrement']),
        H('L’éclairage'),
        UL('Le code de la route oblige à circuler avec des feux en état de marche.', 'Garde des ampoules et des fusibles de rechange dans la voiture.', 'La plaque d’immatriculation arrière doit être éclairée et lisible à 20 m au moins.'),
        EX('Présente aussi régulièrement ta voiture au contrôle technique : voir la leçon « Papiers et contrôle technique ».', 'Et le contrôle technique ?'),
        KEY('Huile : avant un long trajet et tous les 2 500 km.', 'Liquides de frein et de refroidissement : au moins une fois par trimestre.', 'Feux en état de marche : obligatoire.'),
    ])
    L('eco-conduite', en, 'L’éco-conduite', 4, ['eco-def', 'eco-vitesse', 'eco-souple', 'eco-moteur', 'eco-charges', 'eco-trajets'], [
        P('L’éco-conduite, c’est une conduite souple et économe : tu consommes moins, tu rejettes moins de CO₂ et tu réduis les risques d’accident.'),
        FIG('scene:eco'),
        TABLE(['Geste', 'Effet'],
              ['10 km/h de moins sur autoroute', '1 à 3 litres économisés sur 500 km, pour quelques minutes de trajet en plus'],
              ['Conduite souple, sans à-coups', 'Évite jusqu’à 20 % de surconsommation'],
              ['Changer de rapport avant le sur-régime', 'Évite jusqu’à 20 % de surconsommation'],
              ['Moteur coupé à chaque arrêt prolongé', 'Consomme moins que plus de 10 secondes au ralenti'],
              ['Coffre de toit, galerie, porte-vélos retirés', 'Évite 10 à 20 % de surconsommation']),
        UL('Anticipe les ralentissements.', 'Climatisation : pas en dessous de 22 °C.', 'Pression des pneus : vérifie-la chaque mois, à froid.', 'Trajet court : évite de prendre ta voiture.'),
        KEY('Souplesse et anticipation.', 'Moteur coupé à chaque arrêt prolongé.', 'Coffre de toit retiré dès qu’il ne sert plus.'),
    ])
    L('critair', en, 'Vignette Crit’Air et zones à faibles émissions', 3, ['critair', 'critair-pratique', 'critair-amende'], [
        P('La vignette Crit’Air classe les véhicules selon leurs émissions de polluants. Elle permet de limiter la circulation des plus polluants.'),
        FIG('scene:critair'),
        H('Quand est-elle obligatoire ?'),
        UL('Pour circuler dans une zone à faibles émissions mobilité (ZFE-m).', 'Quand le préfet impose la circulation différenciée lors d’un épisode de pollution.'),
        P('Une ZFE-m peut interdire certaines catégories de vignettes, et les règles changent d’une agglomération à l’autre : vérifie-les avant de partir.'),
        H('En pratique'),
        UL('Colle-la à l’intérieur, sur la partie inférieure droite du pare-brise, lisible de l’extérieur.', 'Prix : 3,85 €.', 'Commande-la sur certificat-air.gouv.fr, le seul site officiel, ou par courrier.'),
        WARN('Sans vignette valide en ZFE-m, ou si tu ne respectes pas la circulation différenciée : en général 68 € d’amende, jusqu’à 450 €.', 'Sanction'),
        KEY('6 vignettes : Électrique, puis 1 à 5.', 'Obligatoire en ZFE-m et en circulation différenciée.', 'Seul site officiel : certificat-air.gouv.fr, 3,85 €.'),
    ])
    L('aides-conduite', sc, 'Les aides à la conduite', 3, ['conducteur-maitre', 'gsr2', 'addw', 'gsr2-anciennes'], [
        P('Les voitures récentes ont des aides à la conduite : elles peuvent t’alerter, voire freiner à ta place. Mais c’est toujours toi qui conduis.'),
        P('Le code de la route l’impose : tout conducteur doit se tenir constamment en état et en position d’exécuter sans délai toutes les manœuvres qui lui incombent.'),
        H('Ce qui équipe les voitures neuves'),
        TABLE(['Depuis', 'Équipements'],
              ['2024', 'Freinage automatique d’urgence, maintien dans la voie d’urgence, détection des panneaux de signalisation'],
              ['7 juillet 2026', 'Freinage automatique d’urgence qui détecte aussi piétons et cyclistes ; surveillance active de l’attention du conducteur']),
        P('La surveillance de l’attention sonne, entre 20 et 50 km/h, après plus de 6 secondes d’inattention. Tu peux la désactiver manuellement pendant ton trajet.'),
        EX('Ces équipements concernent les voitures neuves : si ta voiture roule déjà, tu n’as aucune obligation de l’en équiper.', 'Bon à savoir'),
        KEY('Les aides t’assistent, elles ne conduisent pas à ta place.', 'Tu dois toujours pouvoir manœuvrer sans délai.'),
    ])

    # ---------- Questions ----------
    Q('quitter-vehicule', 'portiere', 'Tu es garé le long du trottoir et un cycliste arrive derrière toi. Tu peux ouvrir ta portière :', [
        G('Après son passage, quand plus personne n’arrive', 'Ouvrir devant lui créerait un danger : c’est interdit.'),
        B('Tout de suite : c’est à lui de m’éviter', 'Non : ouvrir une portière quand cela crée un danger est interdit.'),
        B('Tout de suite, si mes feux de détresse sont allumés', 'Les feux de détresse ne changent rien : attends que le cycliste soit passé.')], media='scene:portiere')
    Q('quitter-vehicule', 'portiere', 'L’interdiction d’ouvrir une portière quand cela crée un danger concerne :', [
        G('Tous les occupants du véhicule, passagers compris', 'Le code vise « tout occupant » d’un véhicule à l’arrêt ou en stationnement.'),
        B('Seulement le conducteur', 'Les passagers aussi : la règle vise tout occupant.'),
        B('Seulement les véhicules garés sur une place payante', 'Elle vaut pour tout véhicule à l’arrêt ou en stationnement.')], d=2, trap=True)
    Q('quitter-vehicule', 'quitter-precautions', 'Avant de t’éloigner de ta voiture stationnée, tu dois :', [
        G('Prendre les précautions utiles pour éviter tout risque d’accident pendant ton absence', 'C’est une obligation du code de la route.'),
        B('Rien, si tu reviens dans moins de 5 minutes', 'La durée ne change rien : prends les précautions utiles.'),
        B('Allumer les feux de détresse, cela suffit', 'Les feux de détresse ne remplacent pas les précautions contre tout risque d’accident.')])
    Q('quitter-vehicule', 'gilet', 'Ta voiture est immobilisée sur la bande d’arrêt d’urgence et tu dois en descendre. Ton gilet :', [
        G('Je l’enfile avant de sortir', 'Le gilet se porte dès que tu sors du véhicule immobilisé sur la chaussée ou ses abords.'),
        B('Je vais le chercher dans le coffre une fois dehors', 'Il doit être rangé à portée de main et enfilé avant de sortir.'),
        B('Seulement s’il fait nuit', 'De jour comme de nuit, dès que tu sors du véhicule immobilisé sur la chaussée ou ses abords.')])

    Q('pneus', 'pneus-usure', 'Profondeur minimale des rainures principales d’un pneu de voiture :', [
        G('1,6 mm', 'C’est le minimum légal, pendant toute l’utilisation du pneu.'),
        B('1 mm', 'Trop peu : il faut au moins 1,6 mm.'),
        B('3 mm', 'Non : le minimum légal est de 1,6 mm.')])
    Q('pneus', 'pneus-usure', 'La bande de roulement arrive au niveau des témoins d’usure. Cela signifie :', [
        G('Qu’il ne reste que 1,6 mm : le pneu doit être changé', 'Les témoins signalent que les rainures n’ont plus que 1,6 mm de profondeur.'),
        B('Que le pneu est neuf', 'Au contraire : il est usé jusqu’à la limite.'),
        B('Qu’il faut regonfler le pneu', 'Les témoins d’usure indiquent la profondeur des rainures, pas la pression.')], media='scene:pneu-usure', d=2)
    Q('pneus', 'pneus-essieu', 'Sur un même essieu, deux pneus de types différents :', [
        B('C’est autorisé', 'Non : les pneus d’un même essieu doivent être du même type.'),
        G('C’est interdit', 'Tous les pneus montés sur un même essieu doivent être du même type.'),
        B('C’est autorisé seulement à l’arrière', 'La règle vaut pour chaque essieu, à l’avant comme à l’arrière.')], d=2, trap=True)
    Q('pneus', 'pneus-pression', 'À quelle fréquence surveiller la pression des pneus ?', [
        G('Une fois par mois et avant chaque long trajet', 'C’est le conseil de la Sécurité routière.'),
        B('Une fois par an, au contrôle technique', 'Bien trop rare : une fois par mois et avant chaque long trajet.'),
        B('Seulement quand un pneu semble dégonflé', 'N’attends pas : surveille-la une fois par mois et avant chaque long trajet.')])
    Q('pneus', 'pneus-froid', 'Pour mesurer correctement la pression, les pneus doivent être :', [
        G('Froids, voiture arrêtée depuis plus de 2 heures', 'La pression se contrôle à froid.'),
        B('Chauds, juste après un long trajet', 'Non : la pression se contrôle à froid.'),
        B('Peu importe', 'Si : la pression se contrôle à froid, voiture arrêtée depuis plus de 2 heures.')], d=2)
    Q('pneus', 'pneus-froid', 'Des pneus sous-gonflés de 0,5 bar :', [
        G('Font consommer plus de carburant', 'Environ 2,4 % de plus, selon l’ADEME.'),
        B('Font consommer moins de carburant', 'C’est l’inverse : environ 2,4 % de plus.'),
        B('N’ont aucun effet sur la consommation', 'Si : la consommation augmente d’environ 2,4 %.')])

    Q('entretien', 'entretien-niveaux', 'Les niveaux de liquide de frein et de liquide de refroidissement se contrôlent :', [
        G('Au moins une fois par trimestre', 'C’est le conseil de la Sécurité routière.'),
        B('Une fois tous les 2 ans', 'Trop rare : au moins une fois par trimestre. Les 2 ans, c’est pour remplacer le liquide de frein.'),
        B('Jamais : seul le garagiste peut le faire', 'Ce contrôle simple est conseillé au conducteur, au moins une fois par trimestre.')], d=2)
    Q('entretien', 'entretien-niveaux', 'Quand vérifier le niveau d’huile ?', [
        G('Avant un long trajet', 'C’est l’un des moments conseillés.'),
        G('Tous les 2 500 km', 'C’est la fréquence conseillée par la Sécurité routière.'),
        B('Seulement quand le moteur fait un bruit anormal', 'Il faut le contrôler régulièrement, sans attendre un problème.')], d=2)
    Q('entretien', 'liquide-frein', 'Le liquide de frein se remplace en général :', [
        G('Tous les 50 000 km environ ou tous les 2 ans', 'C’est l’ordre de grandeur donné par la Sécurité routière.'),
        B('Jamais', 'Si : tous les 50 000 km environ ou tous les 2 ans en moyenne.'),
        B('À chaque plein de carburant', 'Bien trop souvent : tous les 50 000 km environ ou tous les 2 ans.')], d=2)
    Q('entretien', 'feux-etat', 'Une ampoule de ton feu de croisement est grillée :', [
        G('Je la remplace sans attendre : les feux doivent être en état de marche', 'Le code de la route l’impose, d’où l’intérêt d’avoir des ampoules de rechange.'),
        B('Ce n’est pas grave tant que l’autre fonctionne', 'Si : les feux doivent être en état de marche.'),
        B('J’attends le prochain contrôle technique', 'Non : les feux doivent être en état de marche dès maintenant.')])
    Q('entretien', 'feux-etat', 'La plaque d’immatriculation arrière doit être éclairée de façon à être lisible à :', [
        G('20 m au moins', 'C’est la distance minimale de lecture.'),
        B('5 m au moins', 'Trop près : 20 m au moins.'),
        B('100 m au moins', 'C’est trop : la règle est de 20 m au moins.')], d=2)
    Q('entretien', 'entretien-visibilite', 'Le réservoir de lave-glace est presque vide :', [
        G('Je le complète sans attendre qu’il soit vide', 'La Sécurité routière conseille de le compléter régulièrement.'),
        B('J’attends qu’il soit complètement vide', 'Non : n’attends pas qu’il soit vide pour le remplir.'),
        B('Je le remplis seulement en hiver', 'Complète-le régulièrement, quelle que soit la saison.')])

    Q('eco-conduite', 'eco-souple', 'Accélérations brusques et freinages répétés en ville peuvent faire consommer :', [
        G('Jusqu’à 20 % de carburant en plus', 'Par rapport à une conduite souple, selon l’ADEME.'),
        B('Exactement autant', 'Non : une conduite agressive consomme jusqu’à 20 % de plus.'),
        B('Moins de carburant', 'C’est l’inverse : jusqu’à 20 % de plus.')])
    Q('eco-conduite', 'eco-moteur', 'Tu attends quelqu’un, arrêté pour un long moment. Pour consommer moins :', [
        G('Je coupe le moteur', 'Arrêter puis redémarrer consomme moins que laisser tourner le moteur au ralenti plus de 10 secondes.'),
        B('Je laisse tourner le moteur au ralenti', 'Au-delà de 10 secondes, le ralenti consomme plus qu’un redémarrage.'),
        B('Je donne des petits coups d’accélérateur', 'Cela consomme du carburant inutilement.')])
    Q('eco-conduite', 'eco-vitesse', 'Rouler 10 km/h moins vite sur autoroute, sur 500 km :', [
        G('Fait économiser 1 à 3 litres de carburant', 'Selon la motorisation, pour quelques minutes de trajet en plus.'),
        B('Ne change rien à la consommation', 'Si : 1 à 3 litres économisés sur 500 km.'),
        B('Rallonge le trajet de plusieurs heures', 'Non : seulement de quelques minutes.')], d=2)
    Q('eco-conduite', 'eco-charges', 'Un coffre de toit vide, laissé sur la voiture :', [
        G('Peut faire consommer 10 à 20 % de plus', 'Retire-le dès qu’il ne sert plus.'),
        B('N’a aucun effet sur la consommation', 'Si : il peut entraîner 10 à 20 % de surconsommation.'),
        B('Fait consommer moins', 'C’est l’inverse.')])
    Q('eco-conduite', 'eco-souple', 'Pour consommer moins, tu changes de rapport :', [
        G('Avant que le moteur tourne à très haut régime', 'Le sur-régime peut faire consommer jusqu’à 20 % de plus.'),
        B('Le plus tard possible, moteur à fond', 'C’est le sur-régime : jusqu’à 20 % de consommation en plus.'),
        B('Jamais : je reste en 2e tout le trajet', 'Rester sur un rapport bas fait tourner le moteur trop vite.')], d=2)
    Q('eco-conduite', 'eco-def', 'L’éco-conduite permet :', [
        G('De consommer moins de carburant', 'C’est son premier effet.'),
        G('De limiter les émissions de CO₂', 'Moins de carburant brûlé, moins de CO₂.'),
        G('De réduire les risques d’accident', 'Une conduite souple et anticipée est aussi plus sûre.'),
        B('De rouler plus vite en ville', 'Non : elle repose sur une conduite souple et une vitesse modérée.')], d=2)
    Q('eco-conduite', 'eco-charges', 'Avec la climatisation, l’ADEME conseille de ne pas descendre en dessous de :', [
        G('22 °C', 'C’est la consigne conseillée pour limiter la surconsommation.'),
        B('16 °C', 'Trop froid : pas en dessous de 22 °C.'),
        B('Aucune limite, ça ne change rien', 'Si : l’ADEME conseille de ne pas descendre sous 22 °C.')], d=2)
    Q('eco-conduite', 'eco-trajets', 'Pour un trajet très court, la Sécurité routière conseille :', [
        G('D’éviter de prendre ta voiture', 'C’est le conseil donné pour les trajets courts.'),
        B('De rouler vite pour arriver plus tôt', 'Non : « Lève le pied ».'),
        B('De laisser chauffer le moteur avant de partir', 'Ce n’est pas le conseil donné : évite plutôt la voiture pour les trajets courts.')])

    Q('critair', 'critair', 'La vignette Crit’Air est obligatoire :', [
        G('Pour circuler dans une zone à faibles émissions mobilité (ZFE-m)', 'Elle permet de savoir si ton véhicule peut y circuler.'),
        G('Quand le préfet impose la circulation différenciée lors d’un pic de pollution', 'C’est le second cas où elle est obligatoire.'),
        B('Partout, sur toutes les routes de France', 'Non : seulement en ZFE-m et en cas de circulation différenciée.')], d=2)
    Q('critair', 'critair', 'Quelle vignette Crit’Air correspond aux voitures électriques ?', [
        G('La verte, « Électrique »', 'Elle concerne les véhicules électriques et à hydrogène.'),
        B('La violette, Crit’Air 1', 'La 1 concerne par exemple les véhicules au gaz et les hybrides rechargeables.'),
        B('La grise, Crit’Air 5', 'Non : la verte est réservée aux véhicules électriques et à hydrogène.')])
    Q('critair', 'critair-pratique', 'Où commander une vignette Crit’Air ?', [
        G('Sur certificat-air.gouv.fr, le seul site officiel', 'Elle coûte 3,85 €. Méfie-toi des autres sites.'),
        B('Sur n’importe quel site qui en vend', 'Attention : le seul site officiel est certificat-air.gouv.fr.'),
        B('Au bureau de tabac', 'Non : sur certificat-air.gouv.fr, ou par courrier.')])
    Q('critair', 'critair-pratique', 'Sur une voiture, la vignette Crit’Air se colle :', [
        G('À l’intérieur, en bas à droite du pare-brise', 'Elle doit être lisible de l’extérieur.'),
        B('Sur la plaque d’immatriculation', 'Non : sur la partie inférieure droite du pare-brise.'),
        B('Sur la lunette arrière', 'Non : à l’avant, sur la partie inférieure droite du pare-brise.')])
    Q('critair', 'critair-amende', 'Circuler en voiture dans une ZFE-m sans vignette valide, c’est en général une amende de :', [
        G('68 €', 'Elle peut aller jusqu’à 450 €.'),
        B('11 €', 'Non : 68 € en général.'),
        B('Aucune amende', 'Si : 68 € en général, jusqu’à 450 €.')], d=2)

    Q('aides-conduite', 'conducteur-maitre', 'Ta voiture a un freinage automatique d’urgence. Tu peux :', [
        G('Rester aussi attentif : c’est toi qui conduis', 'Tout conducteur doit pouvoir exécuter sans délai toutes les manœuvres qui lui incombent.'),
        B('Lire tes messages, la voiture freinera seule', 'Non : tu dois rester en état d’agir à tout moment, et le téléphone tenu en main est interdit.'),
        B('Réduire tes distances de sécurité', 'Non : les règles de distance restent les mêmes.')], d=2, trap=True)
    Q('aides-conduite', 'addw', 'Entre 20 et 50 km/h, la surveillance de l’attention des voitures neuves alerte après :', [
        G('Plus de 6 secondes d’inattention', 'Une alerte sonore retentit alors.'),
        B('1 minute d’inattention', 'Bien moins : plus de 6 secondes.'),
        B('Jamais : elle ne fait qu’enregistrer', 'Non : elle émet une alerte sonore après plus de 6 secondes d’inattention.')], d=3)
    Q('aides-conduite', 'addw', 'Peut-on désactiver la surveillance de l’attention pendant un trajet ?', [
        G('Oui, manuellement', 'Le conducteur garde la liberté de la désactiver pendant son trajet.'),
        B('Non, jamais', 'Si : le conducteur peut la désactiver manuellement.')], d=2)
    Q('aides-conduite', 'gsr2-anciennes', 'Ta voiture date de 2018 et n’a pas ces nouvelles aides. Tu dois :', [
        G('Rien : ces obligations concernent les voitures neuves', 'Les propriétaires de voitures déjà en circulation n’ont aucune obligation de mise à niveau.'),
        B('L’équiper avant le prochain contrôle technique', 'Non : aucune obligation de mise à niveau.'),
        B('Arrêter de l’utiliser', 'Non : ces règles ne concernent que les voitures neuves.')])
    Q('aides-conduite', 'gsr2', 'Depuis le 7 juillet 2026, le freinage automatique d’urgence des voitures neuves doit détecter :', [
        G('Les autres véhicules', 'C’était déjà exigé depuis 2024.'),
        G('Les piétons', 'C’est nouveau depuis le 7 juillet 2026.'),
        G('Les cyclistes', 'C’est nouveau depuis le 7 juillet 2026.'),
        B('Les nids-de-poule', 'Ce n’est pas prévu par ces règles.')], d=3)
