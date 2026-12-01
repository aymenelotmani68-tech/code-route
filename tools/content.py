# Contenu de Feu vert : thèmes, sources, règles vérifiées, leçons et questions originales.
# Chaque règle renvoie à une source consultée (date indiquée). Chaque question renvoie à une règle.
# Ne jamais ajouter une question dont la règle n'a pas été vérifiée dans une source officielle.

CHECK = '01/12/2026'

SOURCES = {
    'sp-alcool': dict(name='Alcool au volant', publisher='Service-Public.fr', url='https://www.service-public.gouv.fr/particuliers/vosdroits/F2881', date=f'page à jour du 27/08/2026, vérifiée le {CHECK}'),
    'sp-vitesse': dict(name='Vitesse au volant', publisher='Service-Public.fr', url='https://www.service-public.gouv.fr/particuliers/vosdroits/F19460', date=f'page à jour du 29/12/2025, vérifiée le {CHECK}'),
    'sp-probatoire': dict(name='Qu’est-ce que le permis de conduire probatoire ?', publisher='Service-Public.fr', url='https://www.service-public.gouv.fr/particuliers/vosdroits/F2390', date=f'page à jour du 15/01/2026, vérifiée le {CHECK}'),
    'sp-etg': dict(name='Permis de conduire : comment passer le code (ETG) ?', publisher='Service-Public.fr', url='https://www.service-public.gouv.fr/particuliers/vosdroits/F33694', date=f'page à jour du 27/04/2026, vérifiée le {CHECK}'),
    'sp-points': dict(name='Barème des points retirés par infraction', publisher='Service-Public.fr', url='https://www.service-public.gouv.fr/particuliers/vosdroits/F31551', date=f'page à jour du 27/02/2026, vérifiée le {CHECK}'),
    'sp-equipements': dict(name='Équipements obligatoires dans la voiture : gilet, triangle…', publisher='Service-Public.fr', url='https://www.service-public.gouv.fr/particuliers/vosdroits/F19459', date=f'page à jour du 02/11/2026, vérifiée le {CHECK}'),
    'sp-ceinture': dict(name='Ceinture de sécurité et siège auto', publisher='Service-Public.fr', url='https://www.service-public.gouv.fr/particuliers/vosdroits/F628', date=f'page à jour du 02/11/2026, vérifiée le {CHECK}'),
    'sp-telephone': dict(name='Le téléphone au volant peut entraîner une suspension administrative du permis', publisher='Service-Public.fr (actualité)', url='https://www.service-public.gouv.fr/particuliers/actualites/A19086', date=f'publiée le 08/10/2026, vérifiée le {CHECK}'),
    'lf-r415': dict(name='Code de la route, articles R415-4 à R415-12 (intersections et priorité)', publisher='Légifrance', url='https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006074228/LEGISCTA000006159602/', date=f'version en vigueur, vérifiée le {CHECK}'),
    'lf-r413-2': dict(name='Code de la route, article R413-2 (vitesses hors agglomération)', publisher='Légifrance', url='https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000042240048', date=f'en vigueur depuis le 16/08/2020, vérifiée le {CHECK}'),
    'lf-r412-12': dict(name='Code de la route, article R412-12 (distances de sécurité)', publisher='Légifrance', url='https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000051682619', date=f'en vigueur depuis le 04/06/2025, vérifiée le {CHECK}'),
    'lf-r414-4': dict(name='Code de la route, article R414-4 (dépassement)', publisher='Légifrance', url='https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006842216', date=f'en vigueur depuis le 22/06/2003, vérifiée le {CHECK}'),
    'lf-r313-3': dict(name='Code de la route, article R313-3 (feux de croisement)', publisher='Légifrance', url='https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000042266177', date=f'en vigueur depuis le 27/08/2020, vérifiée le {CHECK}'),
    'lf-signal': dict(name='Arrêté du 24 novembre 1967 relatif à la signalisation des routes et des autoroutes', publisher='Légifrance', url='https://www.legifrance.gouv.fr/loda/id/LEGITEXT000006075080', date=f'version en vigueur, vérifiée le {CHECK}'),
    'sr-guide': dict(name='Le guide du bon conducteur en voiture', publisher='Sécurité routière', url='https://www.securite-routiere.gouv.fr/sites/default/files/2026-07/nv_guide_bon_conducteur-exe_bd.pdf', date=f'édition de septembre 2026, vérifiée le {CHECK}'),
    'sr-cafe': dict(name='« Boire un café permet d’accélérer l’élimination de l’alcool » : info ou intox ?', publisher='Sécurité routière', url='https://www.securite-routiere.gouv.fr/les-medias/info-intox/boire-un-cafe-permet-daccelerer-lelimination-de-lalcool-info-ou-intox', date=f'vérifiée le {CHECK}'),
    'ais-taux': dict(name='Taux d’alcool', publisher='Alcool Info Service (Santé publique France)', url='https://www.alcool-info-service.fr/questions-reponses/taux-d-alcool', date=f'publiée le 22/11/2024, vérifiée le {CHECK}'),
}

THEMES = [
    dict(id='circulation', name='Dispositions légales de circulation', short='Circulation', desc='Priorités, vitesses, intersections : les règles qui organisent la circulation.',
         planned=[]),
    dict(id='conducteur', name='Le conducteur', short='Conducteur', desc='Alcool, téléphone, fatigue : ce qui diminue tes capacités au volant.',
         planned=['Drogues et médicaments', 'Temps de réaction et distance d’arrêt', 'Champ de vision et vitesse']),
    dict(id='route', name='La route', short='Route', desc='Adapter sa conduite à la route : distances, visibilité, conditions difficiles.',
         planned=['Conduire de nuit', 'Pluie, neige et verglas', 'Tunnels', 'Passages à niveau']),
    dict(id='usagers', name='Les autres usagers de la route', short='Usagers', desc='Piétons, cyclistes, poids lourds, véhicules prioritaires : partager la route.',
         planned=['Bus et tramways', 'Motards et trottinettes']),
    dict(id='divers', name='Réglementation générale et divers', short='Réglementation', desc='Permis probatoire, points, examen : le cadre administratif.',
         planned=['Documents à présenter lors d’un contrôle', 'Assurance et constat amiable']),
    dict(id='secours', name='Les notions de premiers secours', short='Premiers secours', desc='Réagir face à un accident et alerter les secours.',
         planned=['Protéger la zone de l’accident', 'Les gestes qui sauvent']),
    dict(id='vehicule', name='Précautions en quittant le véhicule', short='Quitter le véhicule', desc='Panne, accident, stationnement : sortir du véhicule en sécurité.',
         planned=['Ouvrir sa portière sans danger', 'Stationner en sécurité']),
    dict(id='mecanique', name='Éléments mécaniques liés à la sécurité', short='Mécanique', desc='Pneus, freins, voyants : l’entretien qui compte pour ta sécurité.',
         planned=['Pneus et pression', 'Freinage', 'Voyants du tableau de bord', 'Entretien courant']),
    dict(id='environnement', name='Le véhicule et l’environnement', short='Environnement', desc='Éco-conduite, pollution et bruit.',
         planned=['Éco-conduite', 'Vignettes Crit’Air et zones à faibles émissions']),
    dict(id='securite', name='Équipements de sécurité des véhicules', short='Équipements', desc='Ceinture, sièges enfants, éclairage : les équipements qui protègent.',
         planned=['Airbags et appuie-têtes', 'Aides à la conduite']),
]

RULES = {}
def R(rid, theme, source, text, front=None):
    RULES[rid] = dict(theme=theme, source=source, text=text, **({'front': front} if front else {}))

# ---------- Circulation ----------
R('prio-droite', 'circulation', 'lf-r415', 'À une intersection sans panneau ni feu, tu cèdes le passage au véhicule qui arrive par ta droite.', 'Intersection sans panneau ni feu : qui passe en premier ?')
R('stop', 'circulation', 'lf-r415', 'Au stop, tu marques un temps d’arrêt à la limite de la chaussée, puis tu cèdes le passage aux véhicules de l’autre route et ne repars que sans danger.', 'Que t’impose un panneau stop ?')
R('cedez', 'circulation', 'lf-r415', 'Au cédez-le-passage, tu laisses passer les véhicules de l’autre route et ne t’engages que sans danger. L’arrêt n’est obligatoire que si quelqu’un arrive.', 'Cédez-le-passage : faut-il toujours s’arrêter ?')
R('giratoire', 'circulation', 'lf-r415', 'En entrant dans un carrefour à sens giratoire, tu cèdes le passage aux usagers qui circulent déjà sur l’anneau.', 'Carrefour à sens giratoire : à qui cèdes-tu le passage en entrant ?')
R('gauche', 'circulation', 'lf-r415', 'Pour tourner à gauche, tu cèdes le passage aux véhicules qui arrivent en face, ainsi qu’aux cyclistes et trottinettes de la piste cyclable que tu traverses.', 'Tourner à gauche : qui laisses-tu passer ?')
R('panneau-ab1', 'circulation', 'lf-signal', 'Triangle avec une croix (AB1) : intersection où tu cèdes le passage aux véhicules venant de ta droite.', 'Que signifie le triangle à bord rouge avec une croix noire ?')
R('panneau-ab2', 'circulation', 'lf-signal', 'Triangle avec une barre verticale épaisse (AB2) : intersection avec une route dont les usagers doivent te céder le passage.', 'Que signifie le triangle avec une grosse barre verticale ?')
R('panneau-ab6', 'circulation', 'lf-signal', 'Losange jaune (AB6) : tu circules sur une route à caractère prioritaire. Losange barré (AB7) : fin de ce caractère prioritaire.', 'Losange jaune, losange jaune barré : que signifient-ils ?')
R('panneau-b1', 'circulation', 'lf-signal', 'Disque rouge avec une barre blanche (B1) : sens interdit à tout véhicule.', 'Disque rouge barré de blanc : que signifie-t-il ?')
R('panneau-b14', 'circulation', 'lf-signal', 'Disque à bord rouge avec un nombre (B14) : interdiction de dépasser la vitesse indiquée.', 'Disque à bord rouge avec « 80 » : que signifie-t-il ?')
R('vitesse-base', 'circulation', 'sp-vitesse', 'Vitesses maximales : 50 km/h en agglomération, 80 km/h sur route à double sens sans séparateur (90 km/h sur certaines sections signalées), 110 km/h sur route à chaussées séparées par un terre-plein central, 130 km/h sur autoroute.', 'Les quatre vitesses maximales de base ?')
R('vitesse-pluie', 'circulation', 'lf-r413-2', 'Par pluie ou autres précipitations : 110 km/h sur autoroute (au lieu de 130), 100 km/h sur route à chaussées séparées, 80 km/h sur les autres routes.', 'Vitesses maximales par temps de pluie ?')
R('vitesse-probatoire', 'circulation', 'sp-vitesse', 'En permis probatoire : 110 km/h sur autoroute, 100 km/h sur route à chaussées séparées, 80 km/h sur les autres routes hors agglomération.', 'Vitesses maximales en permis probatoire ?')
R('vitesse-visibilite', 'circulation', 'sp-vitesse', 'Quand la visibilité est inférieure à 50 m, la vitesse est limitée à 50 km/h sur toutes les routes, autoroute comprise.', 'Visibilité inférieure à 50 m : quelle vitesse maximale ?')
R('exces-vitesse', 'circulation', 'sp-vitesse', 'Excès de vitesse : aucun point sous 5 km/h, 1 point de 5 à 19 km/h, 2 de 20 à 29, 3 de 30 à 39, 4 de 40 à 49, et 6 points à partir de 50 km/h, qui est un délit (jusqu’à 3 750 € et 3 mois de prison).', 'Excès de vitesse : combien de points selon le dépassement ?')

# ---------- Conducteur ----------
R('alc-taux', 'conducteur', 'sp-alcool', 'Taux maximal : 0,5 g d’alcool par litre de sang, soit 0,25 mg par litre d’air expiré. En permis probatoire : 0,2 g/L de sang, soit 0,10 mg/L d’air.', 'Taux d’alcool maximal : conducteur confirmé et permis probatoire ?')
R('alc-sanction', 'conducteur', 'sp-alcool', 'Entre la limite et 0,8 g/L : contravention, en général 135 €, et 6 points. À partir de 0,8 g/L (0,4 mg/L d’air) : délit, jusqu’à 9 000 € et 3 ans de prison, 6 points, suspension ou annulation du permis possibles.', 'À partir de quel taux l’alcool au volant devient-il un délit ?')
R('alc-refus', 'conducteur', 'sp-alcool', 'Refuser le dépistage d’alcool est puni comme un délit : jusqu’à 3 ans de prison et 9 000 €, et 6 points.', 'Que risque-t-on en refusant de souffler ?')
R('alc-verre', 'conducteur', 'ais-taux', 'Un verre standard, comme ceux servis dans un bar, contient environ 10 g d’alcool pur, quelle que soit la boisson.', 'Combien d’alcool pur dans un verre standard ?')
R('alc-elimination', 'conducteur', 'sr-cafe', 'Seul le temps fait baisser le taux d’alcool : le foie en élimine environ 0,10 à 0,15 g/L par heure. Aucun produit, café compris, n’accélère l’élimination.', 'Comment faire baisser son taux d’alcool plus vite ?')
R('alc-pic', 'conducteur', 'ais-taux', 'Le taux d’alcool est au plus haut environ 45 minutes après le dernier verre à jeun, et 90 minutes s’il est bu pendant un repas. Personne ne peut calculer son taux précisément.', 'Quand le taux d’alcool est-il au plus haut ?')
R('tel', 'conducteur', 'sp-telephone', 'Tenir son téléphone en main en conduisant : 135 € et 3 points. Les écouteurs, oreillettes et casques audio sont aussi interdits au volant.', 'Téléphone au volant : qu’est-ce qui est interdit, et la sanction ?')
R('tel-suspension', 'conducteur', 'sp-telephone', 'Pour un téléphone tenu en main, le préfet peut suspendre le permis jusqu’à 6 mois, même sans autre infraction.', 'Téléphone tenu en main : le préfet peut-il suspendre le permis ?')
R('tel-kit', 'conducteur', 'sr-guide', 'Les dispositifs intégrés au véhicule (ou au casque moto) restent autorisés, mais déconseillés : téléphoner en conduisant multiplie par 3 le risque d’accident.', 'Kit intégré à la voiture : autorisé ?')
R('fatigue', 'conducteur', 'sr-guide', 'Sur un long trajet, fais une pause de 10 à 20 minutes toutes les 2 heures. Aux premiers signes de fatigue, arrête-toi et dors une vingtaine de minutes.', 'Long trajet : pause tous les combien, et combien de temps ?')

# ---------- Route ----------
R('distance', 'route', 'lf-r412-12', 'La distance de sécurité correspond à la distance parcourue en au moins 2 secondes : plus tu vas vite, plus elle est grande.', 'Distance de sécurité minimale ?')
R('distance-traits', 'route', 'sr-guide', 'Sur autoroute, les chevrons au sol servent de repère : 1 trait d’écart = danger, 2 traits = sécurité.', 'Chevrons sur l’autoroute : combien de traits pour être en sécurité ?')
R('distance-pl', 'route', 'lf-r412-12', 'Hors agglomération, les véhicules de plus de 3,5 t ou de plus de 7 m qui se suivent à la même vitesse gardent au moins 50 m entre eux.', 'Poids lourds qui se suivent hors agglomération : quelle distance ?')

# ---------- Usagers ----------
R('pieton', 'usagers', 'lf-r415', 'Tu cèdes le passage, au besoin en t’arrêtant, au piéton qui traverse régulièrement ou qui montre clairement qu’il va le faire, et aux piétons des aires piétonnes et zones de rencontre. Sinon : 6 points.', 'Piéton qui montre qu’il va traverser : que fais-tu ?')
R('cycliste', 'usagers', 'lf-r414-4', 'Pour dépasser un cycliste, un piéton, un cavalier, un deux-roues ou un animal, laisse au moins 1 m en agglomération et 1,50 m hors agglomération.', 'Dépasser un cycliste : quelle distance latérale minimale ?')
R('angle-mort', 'usagers', 'sr-guide', 'Les conducteurs de poids lourds, de bus et de camionnettes ont des angles morts : dans ces zones, ils ne te voient ni dans leurs rétroviseurs ni par leurs vitres.', 'Angles morts d’un poids lourd : pourquoi rester visible ?')
R('prioritaire', 'usagers', 'lf-r415', 'En toutes circonstances, tu cèdes le passage aux véhicules d’intérêt général prioritaires qui annoncent leur approche avec leurs avertisseurs spéciaux.', 'Véhicule prioritaire sirène en marche : que fais-tu ?')

# ---------- Réglementation ----------
R('probatoire', 'divers', 'sp-probatoire', 'Le permis probatoire démarre avec 6 points. Il dure 3 ans, ou 2 ans après la conduite accompagnée. Sans infraction, il gagne 2 points par an (3 après la conduite accompagnée) jusqu’à 12.', 'Permis probatoire : points de départ, durée, points gagnés par an ?')
R('probatoire-a', 'divers', 'sp-probatoire', 'Pendant toute la période probatoire, le signe « A » doit être apposé à l’arrière du véhicule.', 'Le signe « A » : quand est-il obligatoire ?')
R('etg', 'divers', 'sp-etg', 'L’examen du code compte 40 questions, et il faut au moins 35 bonnes réponses. Le code obtenu reste valable 5 ans. L’inscription coûte 30 €.', 'Examen du code : nombre de questions, seuil, validité ?')
R('points', 'divers', 'sp-points', 'Points retirés : téléphone tenu en main ou écouteurs 3, ceinture 3, distance de sécurité 3, ligne continue franchie 3 (chevauchée 1), bande d’arrêt d’urgence 3, feu rouge 4, stop 4, piéton 6, alcool 6.', 'Feu rouge, stop, piéton : combien de points ?')

# ---------- Secours, véhicule, équipements ----------
R('urgence', 'secours', 'sr-guide', 'Numéros d’urgence : 15 pour le SAMU, 17 pour la police ou la gendarmerie, 18 pour les pompiers, 112 pour le numéro d’urgence européen.', '15, 17, 18, 112 : qui joins-tu ?')
R('gilet', 'vehicule', 'sp-equipements', 'Gilet de haute visibilité et triangle sont obligatoires dans la voiture. Le gilet, rangé à portée de main, se porte dès que tu sors du véhicule immobilisé sur la chaussée ou ses abords.', 'Quand dois-tu porter le gilet ?')
R('triangle', 'vehicule', 'sp-equipements', 'Si ton véhicule immobilisé est dangereux pour la circulation, place le triangle à 30 m au moins et allume les feux de détresse. Tu n’es pas obligé de le poser si cela met ta vie en danger.', 'Triangle : à quelle distance, et avec quels feux ?')
R('gilet-amende', 'vehicule', 'sp-equipements', 'Ne pas porter le gilet, ou ne pas signaler un véhicule immobilisé dangereux : jusqu’à 750 €, en général 135 €.', 'Pas de gilet porté : quelle amende ?')
R('ceinture', 'securite', 'sp-ceinture', 'La ceinture est obligatoire à l’avant comme à l’arrière, pour chaque place équipée. Conducteur non attaché : en général 135 € et 3 points.', 'Ceinture : où est-elle obligatoire, et la sanction ?')
R('enfant', 'securite', 'sp-ceinture', 'Un enfant de moins de 10 ans voyage à l’arrière dans un dispositif homologué adapté à sa morphologie et à son poids, sauf exceptions. Un siège dos à la route à l’avant impose de désactiver l’airbag.', 'Enfant de moins de 10 ans : où et comment voyage-t-il ?')
R('enfant-conducteur', 'securite', 'sp-ceinture', 'Si un enfant n’est pas attaché ou installé comme la loi le prévoit, c’est le conducteur qui est sanctionné.', 'Enfant mal attaché : qui est sanctionné ?')
R('feux', 'securite', 'lf-r313-3', 'Les feux de croisement doivent éclairer la route sur au moins 30 m, la nuit par temps clair, sans éblouir les autres conducteurs.', 'Feux de croisement : quelle portée minimale ?')
R('feux-route', 'securite', 'sr-guide', 'Les feux de route éclairent jusqu’à environ 100 m, les feux de croisement environ 30 m.', 'Feux de route : jusqu’où éclairent-ils ?')

# ---------- Leçons ----------
LESSONS = []
def L(lid, theme, title, minutes, rules, blocks):
    LESSONS.append(dict(id=lid, theme=theme, title=title, minutes=minutes, rules=rules, blocks=blocks))

P = lambda x: dict(t='p', x=x)
H = lambda x: dict(t='h', x=x)
UL = lambda *items: dict(t='ul', items=list(items))
KEY = lambda *items, title=None: dict(t='key', items=list(items), **({'title': title} if title else {}))
WARN = lambda x, title=None: dict(t='warn', x=x, **({'title': title} if title else {}))
EX = lambda x, title=None: dict(t='ex', x=x, **({'title': title} if title else {}))
FIG = lambda media, caption=None: dict(t='fig', media=media, **({'caption': caption} if caption else {}))
TABLE = lambda head, *rows: dict(t='table', head=head, rows=[list(r) for r in rows])

L('priorites', 'circulation', 'Les priorités aux intersections', 7, ['prio-droite', 'stop', 'cedez', 'giratoire', 'gauche', 'panneau-ab1', 'panneau-ab2', 'panneau-ab6', 'panneau-b1'], [
    P('À une intersection, la règle de base tient en une phrase : sans panneau ni feu, la priorité est à droite. Les panneaux, les feux et les agents viennent modifier cette règle.'),
    FIG('scene:priorite-droite', 'Aucun panneau : la voiture rouge arrive par ta droite, elle passe avant toi.'),
    H('Les panneaux qui changent la règle'),
    TABLE(['Panneau', 'Ce qu’il t’impose'],
          ['Triangle avec une croix (AB1)', 'Prochaine intersection : priorité à droite.'],
          ['Triangle avec une barre épaisse (AB2)', 'Prochaine intersection : les autres te cèdent le passage.'],
          ['Losange jaune (AB6)', 'Tu circules sur une route à caractère prioritaire.'],
          ['Losange jaune barré (AB7)', 'Fin de la route prioritaire.'],
          ['Triangle pointe en bas (AB3a)', 'Cédez le passage à l’intersection.'],
          ['Octogone STOP (AB4)', 'Arrêt à la limite de la chaussée, puis cédez le passage.'],
          ['Disque rouge à barre blanche (B1)', 'Sens interdit à tout véhicule : tu ne t’engages pas.']),
    FIG('scene:stop-carrefour', 'Stop : arrêt complet à la ligne, même si personne n’arrive, puis tu laisses passer la voiture grise.'),
    WARN('Le stop impose toujours un arrêt. Le cédez-le-passage, non : si la route est libre, tu peux passer sans t’arrêter.', 'Piège classique'),
    H('Giratoire et tourne-à-gauche'),
    P('En entrant dans un carrefour à sens giratoire, tu cèdes le passage à ceux qui circulent déjà sur l’anneau. Pour tourner à gauche, tu laisses passer les véhicules qui arrivent en face, et les cyclistes ou trottinettes de la piste cyclable que tu coupes, dans les deux sens.'),
    KEY('Sans panneau ni feu : priorité à droite.', 'Stop : arrêt obligatoire, puis cédez le passage.', 'Cédez le passage : arrêt seulement si quelqu’un arrive.', 'Giratoire : priorité à ceux qui sont sur l’anneau.', 'Tourner à gauche : tu laisses passer ceux d’en face.'),
])

L('vitesses', 'circulation', 'Les vitesses maximales', 6, ['vitesse-base', 'vitesse-pluie', 'vitesse-probatoire', 'vitesse-visibilite', 'exces-vitesse', 'panneau-b14'], [
    P('Sans panneau particulier, la vitesse maximale dépend du type de route, de la météo et de ton ancienneté de permis. Un panneau peut toujours imposer une vitesse plus basse.'),
    TABLE(['Route', 'Normal', 'Pluie', 'Permis probatoire'],
          ['Autoroute', '130', '110', '110'],
          ['Chaussées séparées par un terre-plein', '110', '100', '100'],
          ['Autres routes hors agglomération', '80', '80', '80'],
          ['Agglomération', '50', '50', '50']),
    P('Sur certaines sections, la limite des routes à 80 km/h peut être relevée à 90 km/h : un panneau te l’indique.'),
    WARN('Si la visibilité tombe sous 50 m (brouillard, fortes pluies), c’est 50 km/h maximum partout, même sur autoroute.', 'Visibilité réduite'),
    H('Ce que coûte un excès de vitesse'),
    TABLE(['Dépassement', 'Points retirés'], ['Moins de 5 km/h', '0 (amende seulement)'], ['5 à 19 km/h', '1'], ['20 à 29 km/h', '2'], ['30 à 39 km/h', '3'], ['40 à 49 km/h', '4'], ['50 km/h ou plus', '6 (délit)']),
    KEY('130, 110, 80, 50 : les quatre vitesses de base.', 'Pluie : 110 sur autoroute, 100 sur chaussées séparées, 80 ailleurs.', 'Visibilité sous 50 m : 50 km/h partout.', '50 km/h de trop ou plus : délit, 6 points.'),
])

L('alcool-taux', 'conducteur', 'Alcool : les taux et les sanctions', 6, ['alc-taux', 'alc-sanction', 'alc-refus'], [
    P('L’alcool se mesure dans le sang (en grammes par litre) ou dans l’air expiré (en milligrammes par litre). Les deux mesures disent la même chose : 0,5 g/L de sang correspond à 0,25 mg/L d’air.'),
    TABLE(['Conducteur', 'Sang', 'Air expiré'], ['Permis confirmé', '0,5 g/L', '0,25 mg/L'], ['Permis probatoire', '0,2 g/L', '0,10 mg/L']),
    H('Les sanctions'),
    UL('Entre la limite et 0,8 g/L : contravention, en général 135 €, 6 points, immobilisation du véhicule et suspension possibles.',
       'À partir de 0,8 g/L (0,4 mg/L d’air) : délit, jusqu’à 9 000 € d’amende et 3 ans de prison, 6 points, suspension jusqu’à 5 ans ou annulation du permis possibles.',
       'Refuser de souffler : délit, jusqu’à 9 000 € et 3 ans de prison, 6 points.'),
    WARN('En permis probatoire, la limite n’est pas zéro mais 0,2 g/L. Et dès qu’elle est dépassée, la sanction est la même : 6 points, soit tous les points d’un permis qui démarre.', 'À retenir'),
    KEY('0,5 g/L de sang = 0,25 mg/L d’air.', 'Probatoire : 0,2 g/L.', '0,8 g/L et plus : délit.', 'Refus de souffler : délit.'),
])

L('alcool-corps', 'conducteur', 'Alcool : verres et élimination', 5, ['alc-verre', 'alc-elimination', 'alc-pic'], [
    P('Bière, vin ou alcool fort : servis au bar, ces verres contiennent à peu près la même quantité d’alcool pur, environ 10 g. C’est ce qu’on appelle un verre standard.'),
    FIG('scene:verres', '25 cl de bière à 5 %, 10 cl de vin à 12 %, 3 cl d’alcool fort à 40 % : environ 10 g d’alcool pur chacun.'),
    H('Comment le taux monte puis descend'),
    UL('Le taux monte pendant environ 45 minutes après le dernier verre à jeun, et 90 minutes au cours d’un repas.',
       'Ensuite, le foie élimine environ 0,10 à 0,15 g/L par heure.',
       'Aucun produit n’accélère l’élimination, pas même le café. Seul le temps compte.'),
    WARN('Personne ne peut calculer son taux d’alcool de façon fiable : il dépend du poids, du sexe, de la fatigue, du repas… Se sentir bien ne prouve rien.', 'Piège classique'),
    KEY('1 verre standard ≈ 10 g d’alcool pur.', 'Pic : 45 min à jeun, 90 min avec un repas.', 'Élimination : 0,10 à 0,15 g/L par heure.', 'Café, eau : aucun effet sur le taux. Seul le temps compte.'),
])

L('telephone', 'conducteur', 'Téléphone au volant', 4, ['tel', 'tel-suspension', 'tel-kit'], [
    P('Tenir son téléphone en main en conduisant est interdit. Les écouteurs aussi : rien dans les oreilles au volant.'),
    FIG('scene:telephone'),
    UL('Téléphone tenu en main : 135 € et 3 points.', 'Écouteurs, oreillettes, casque audio : interdits aussi, même pour écouter de la musique.', 'Le préfet peut suspendre le permis jusqu’à 6 mois pour un téléphone tenu en main, même sans autre infraction.'),
    EX('Le système intégré à la voiture (appel par les haut-parleurs du véhicule) reste autorisé, mais il est déconseillé : téléphoner en conduisant multiplie par 3 le risque d’accident.', 'Ce qui reste autorisé'),
    KEY('Main ou oreilles : interdit.', '135 € et 3 points.', 'Suspension possible jusqu’à 6 mois.'),
])

L('fatigue', 'conducteur', 'Fatigue et somnolence', 3, ['fatigue'], [
    P('La fatigue est dangereuse au volant. Sur un long trajet, la Sécurité routière conseille de s’arrêter régulièrement, avant même de se sentir fatigué.'),
    FIG('scene:somnolence'),
    KEY('Une pause de 10 à 20 minutes toutes les 2 heures.', 'Aux premiers signes de fatigue : arrête-toi dans un endroit sûr et dors une vingtaine de minutes.'),
    WARN('Ouvrir la fenêtre ou monter le son ne fait pas disparaître la fatigue : la solution conseillée est de s’arrêter et de dormir.', 'Fausses solutions'),
])

L('distances', 'route', 'Les distances de sécurité', 5, ['distance', 'distance-traits', 'distance-pl', 'points'], [
    P('La distance de sécurité te laisse le temps de réagir si le véhicule devant freine brusquement. Elle se mesure en temps : au moins 2 secondes. Plus tu vas vite, plus ces 2 secondes représentent de mètres.'),
    FIG('scene:distance-2s'),
    EX('Repère un poteau ou un panneau. Quand la voiture devant le dépasse, compte deux secondes : tu ne dois pas l’atteindre avant la fin.', 'Comment vérifier'),
    FIG('scene:autoroute-traits', 'Sur autoroute, les chevrons au sol : 1 trait d’écart = danger, 2 traits = sécurité.'),
    P('Hors agglomération, les véhicules de plus de 3,5 t ou de plus de 7 m qui se suivent à la même vitesse doivent garder au moins 50 m entre eux.'),
    KEY('Au moins 2 secondes.', 'La distance augmente avec la vitesse.', 'Sur autoroute : 2 traits.', 'Ne pas la respecter : 3 points.'),
])

L('pietons', 'usagers', 'Les piétons', 4, ['pieton'], [
    P('Le piéton est l’usager le plus vulnérable. Tu dois lui céder le passage, au besoin en t’arrêtant, dès qu’il traverse régulièrement la chaussée, mais aussi dès qu’il montre clairement son intention de traverser.'),
    UL('Piéton engagé sur la chaussée : tu t’arrêtes.', 'Piéton au bord du passage qui montre qu’il va traverser : tu t’arrêtes aussi.', 'Aire piétonne et zone de rencontre : le piéton est prioritaire.'),
    WARN('Ne pas céder le passage à un piéton coûte 6 points, autant que l’alcool au volant.', 'À retenir'),
])

L('deux-roues', 'usagers', 'Cyclistes, deux-roues et angles morts', 5, ['cycliste', 'angle-mort'], [
    P('Pour dépasser un cycliste, il faut te déporter franchement. La loi fixe un minimum : 1 m en agglomération, 1,50 m hors agglomération.'),
    FIG('scene:cycliste'),
    P('Le même écart minimal vaut pour dépasser un piéton, un cavalier, un deux-roues ou trois-roues, un animal ou un véhicule à traction animale.'),
    FIG('scene:angle-mort', 'Dans les zones rouges, le chauffeur ne te voit pas, ni dans ses rétroviseurs ni par ses vitres.'),
    KEY('1 m en ville, 1,50 m hors agglomération.', 'Dans les angles morts, le chauffeur ne te voit pas : ne t’y attarde pas.'),
])

L('prioritaires', 'usagers', 'Les véhicules prioritaires', 3, ['prioritaire'], [
    P('Police, gendarmerie, pompiers, SAMU… Quand un véhicule d’intérêt général prioritaire annonce son approche avec ses avertisseurs spéciaux, tu dois lui céder le passage en toutes circonstances.'),
    FIG('scene:vehicule-prioritaire'),
    UL('Facilite son passage dès que possible : serre à droite, ralentis.', 'Ne fais pas de manœuvre brusque qui mettrait d’autres usagers en danger.'),
    WARN('Sans ses avertisseurs spéciaux en marche, ce véhicule n’est pas prioritaire : il suit les règles ordinaires.', 'Piège classique'),
])

L('probatoire', 'divers', 'Le permis probatoire', 5, ['probatoire', 'probatoire-a', 'vitesse-probatoire', 'alc-taux'], [
    P('Après l’examen, ton permis est probatoire : il démarre avec 6 points sur 12 et gagne des points chaque année sans infraction.'),
    TABLE(['', 'Parcours classique', 'Après conduite accompagnée'],
          ['Points au départ', '6', '6'],
          ['Durée', '3 ans', '2 ans'],
          ['Points gagnés par an sans infraction', '+2', '+3'],
          ['Durée avec formation complémentaire', '2 ans', '1 an et 6 mois']),
    FIG('sign:disque-a', 'Le signe « A » à l’arrière du véhicule, obligatoire pendant toute la période probatoire.'),
    UL('Alcool : 0,2 g/L de sang au maximum.', 'Vitesses : 110 km/h sur autoroute, 100 sur chaussées séparées, 80 sur les autres routes hors agglomération.'),
    KEY('6 points au départ.', '3 ans, ou 2 ans après la conduite accompagnée.', '+2 points par an, ou +3 après la conduite accompagnée.'),
])

L('examen', 'divers', 'L’examen du code', 3, ['etg'], [
    P('L’examen théorique du code compte 40 questions à choix multiples.'),
    KEY('40 questions.', 'Réussite à partir de 35 bonnes réponses.', 'Code valable 5 ans.', 'Inscription : 30 €.'),
    EX('Les examens blancs de Feu vert reprennent ce format (40 questions, réussite à 35). Les questions sont originales, écrites à partir des textes officiels : ce ne sont pas celles de l’examen.', 'Dans l’appli'),
])

L('sanctions', 'divers', 'Points et sanctions', 4, ['points', 'exces-vitesse'], [
    P('Un permis confirmé compte 12 points. Chaque infraction en retire un nombre fixé par la loi.'),
    TABLE(['Infraction', 'Points'],
          ['Téléphone tenu en main, écouteurs', '3'], ['Ceinture non attachée', '3'], ['Distance de sécurité non respectée', '3'],
          ['Ligne continue franchie (chevauchée : 1)', '3'], ['Circulation sur la bande d’arrêt d’urgence', '3'],
          ['Feu rouge', '4'], ['Stop', '4'], ['Refus de priorité à un piéton', '6'], ['Alcool (0,5 g/L ou plus)', '6']),
    KEY('3 points : téléphone, ceinture, distance, ligne continue.', '4 points : feu rouge, stop.', '6 points : piéton, alcool, 50 km/h de trop.'),
])

L('urgence', 'secours', 'Alerter les secours', 3, ['urgence'], [
    P('Face à un accident, alerter vite fait gagner de précieuses minutes. Garde ces numéros en tête.'),
    TABLE(['Numéro', 'Service'], ['15', 'SAMU (urgence médicale)'], ['17', 'Police ou gendarmerie'], ['18', 'Pompiers'], ['112', 'Numéro d’urgence européen, valable dans toute l’Union européenne']),
    KEY('15 SAMU, 17 police, 18 pompiers, 112 partout en Europe.'),
])

L('panne', 'vehicule', 'Panne ou accident : gilet et triangle', 4, ['gilet', 'triangle', 'gilet-amende'], [
    P('Gilet de haute visibilité et triangle de présignalisation doivent toujours être dans la voiture. Le gilet se range à portée de main, pas dans le coffre.'),
    FIG('scene:gilet-triangle'),
    UL('Enfile le gilet avant de sortir du véhicule immobilisé sur la chaussée ou ses abords.', 'Si le véhicule gêne dangereusement la circulation (virage, sommet de côte, intersection…), place le triangle à 30 m au moins et allume les feux de détresse.', 'Si poser le triangle te met en danger, tu n’es pas obligé de le faire.'),
    KEY('Gilet d’abord, à portée de main.', 'Triangle à 30 m au moins + feux de détresse.', 'Pas de gilet porté : en général 135 €.'),
])

L('ceinture', 'securite', 'Ceinture et sièges enfants', 4, ['ceinture', 'enfant', 'enfant-conducteur'], [
    P('La ceinture est obligatoire à toutes les places équipées, à l’avant comme à l’arrière.'),
    FIG('scene:ceinture'),
    UL('Conducteur non attaché : en général 135 € et 3 points.', 'Enfant de moins de 10 ans : à l’arrière, dans un dispositif homologué adapté à sa taille et à son poids (sauf exceptions, par exemple une voiture sans places arrière).', 'Siège dos à la route à l’avant : l’airbag passager doit être désactivé.', 'Enfant mal attaché : c’est le conducteur qui est sanctionné.'),
])

L('feux', 'securite', 'Les feux : croisement et route', 3, ['feux', 'feux-route'], [
    P('La nuit, tes feux doivent te permettre de voir sans éblouir les autres.'),
    FIG('scene:feux-portee'),
    TABLE(['Feux', 'Portée'], ['Croisement', 'Au moins 30 m, sans éblouir'], ['Route (pleins phares)', 'Environ 100 m']),
    KEY('Croisement : 30 m minimum.', 'Route : environ 100 m.'),
])

# ---------- Questions ----------
QUESTIONS = []
def G(text, why): return (True, text, why)
def B(text, why): return (False, text, why)
def Q(chapter, rule, text, answers, media=None, d=1, trap=False):
    QUESTIONS.append(dict(chapter=chapter, rule=rule, text=text, answers=answers, media=media, difficulty=d, trap=trap))

# Priorités
Q('priorites', 'prio-droite', 'Il n’y a ni panneau ni feu à cette intersection. Qui passe en premier ?', [
    G('La voiture rouge, qui arrive par ma droite', 'Sans panneau ni feu, la priorité est à droite : la voiture rouge vient de ta droite.'),
    B('Moi, car je vais tout droit', 'Aller tout droit ne donne aucune priorité.'),
    B('Le premier arrivé à l’intersection', 'Ce n’est pas une règle du code : sans panneau ni feu, c’est la priorité à droite.')], media='scene:priorite-droite')
Q('priorites', 'panneau-ab1', 'Ce panneau annonce :', [
    G('Une intersection où je cède le passage aux véhicules venant de ma droite', 'C’est le panneau AB1 : priorité à droite à la prochaine intersection.'),
    B('Une intersection où je suis prioritaire', 'Pour annoncer que tu es prioritaire à la prochaine intersection, c’est le triangle avec une barre verticale épaisse (AB2).'),
    B('Une route à caractère prioritaire', 'La route prioritaire est indiquée par le losange jaune (AB6).')], media='sign:ab1', d=2)
Q('priorites', 'panneau-ab2', 'Ce panneau annonce :', [
    G('Une intersection où les usagers de l’autre route doivent me céder le passage', 'C’est le panneau AB2 : à la prochaine intersection, tu es prioritaire.'),
    B('Une intersection avec priorité à droite', 'La priorité à droite est annoncée par le triangle avec une croix (AB1).'),
    B('Un passage pour piétons', 'Ce panneau concerne une intersection, pas un passage pour piétons.')], media='sign:ab2', d=2, trap=True)
Q('priorites', 'stop', 'À ce panneau, je dois :', [
    G('Marquer un temps d’arrêt à la limite de la chaussée', 'Le stop impose un arrêt, même si personne n’arrive.'),
    G('Céder le passage aux véhicules de l’autre route', 'Après l’arrêt, tu ne repars que si tu peux le faire sans danger.'),
    B('M’arrêter seulement si un véhicule arrive', 'C’est la règle du cédez-le-passage. Au stop, l’arrêt est toujours obligatoire.')], media='sign:stop')
Q('priorites', 'cedez', 'À ce panneau, la route est entièrement dégagée à gauche comme à droite. Je peux :', [
    G('Passer sans m’arrêter', 'Au cédez-le-passage, l’arrêt n’est obligatoire que si un véhicule arrive.'),
    B('Je dois obligatoirement m’arrêter', 'C’est le stop qui impose l’arrêt, pas le cédez-le-passage.'),
    B('Passer sans regarder', 'Tu dois toujours vérifier que tu peux t’engager sans danger.')], media='sign:cedez', trap=True)
Q('priorites', 'stop', 'Le stop impose un arrêt complet. Où dois-je m’arrêter ?', [
    G('À la limite de la chaussée que j’aborde', 'C’est la règle : temps d’arrêt à la limite de la chaussée abordée.'),
    B('À n’importe quel endroit avant le panneau', 'L’arrêt doit se faire à la limite de la chaussée, pas n’importe où.'),
    B('Au milieu de l’intersection', 'Ce serait dangereux : tu t’arrêtes avant de t’engager.')], d=2)
Q('priorites', 'giratoire', 'J’entre dans un carrefour à sens giratoire. Je cède le passage :', [
    G('Aux véhicules qui circulent déjà sur l’anneau', 'Règle du carrefour à sens giratoire : ceux qui sont déjà engagés sur l’anneau passent.'),
    B('Aux véhicules qui veulent entrer sur ma droite', 'En entrant, tu cèdes à ceux qui sont déjà sur l’anneau, pas à ceux qui entrent.'),
    B('À personne : je suis prioritaire en entrant', 'C’est l’inverse : celui qui entre cède le passage.')])
Q('priorites', 'gauche', 'Je veux tourner à gauche. Une voiture arrive en face et va tout droit.', [
    G('Je la laisse passer avant de tourner', 'Pour quitter une route par la gauche, tu cèdes le passage aux véhicules qui viennent en sens inverse.'),
    B('Je passe avant elle car j’ai mis mon clignotant', 'Le clignotant annonce ta manœuvre ; il ne donne aucune priorité.'),
    B('Je passe avant elle car elle vient de ma droite', 'Elle vient d’en face, pas de ta droite. Et en tournant à gauche, tu lui cèdes le passage.')], d=2)
Q('priorites', 'gauche', 'En tournant à gauche, je vais couper une piste cyclable à double sens. Je laisse passer :', [
    G('Les cyclistes qui arrivent dans les deux sens', 'Tu cèdes le passage aux cycles, cyclomoteurs et trottinettes qui circulent dans les deux sens sur la piste.'),
    B('Seulement les cyclistes venant de ma droite', 'La piste est à double sens : tu cèdes le passage dans les deux sens.'),
    B('Personne : les cyclistes doivent s’arrêter', 'C’est toi qui cèdes le passage en quittant la route.')], d=3, trap=True)
Q('priorites', 'panneau-ab6', 'Je roule sur une route signalée par ce panneau. Aux intersections suivantes :', [
    G('Je suis prioritaire, jusqu’au panneau de fin de route prioritaire', 'Le losange jaune (AB6) indique une route à caractère prioritaire : ceux qui la croisent te cèdent le passage, sauf signalisation contraire.'),
    B('Je dois céder le passage à droite', 'Non : sur une route à caractère prioritaire, ce sont les autres qui te cèdent le passage.'),
    B('Je suis prioritaire seulement à la prochaine intersection', 'Ça, c’est le triangle avec une barre épaisse (AB2). Le losange vaut jusqu’au losange barré.')], media='sign:ab6', d=2)
Q('priorites', 'panneau-ab6', 'Ce panneau signifie :', [
    G('Fin de la route à caractère prioritaire', 'Le losange jaune barré (AB7) met fin au caractère prioritaire de la route.'),
    B('Route prioritaire', 'La route prioritaire est le losange jaune sans barres (AB6).'),
    B('Chaussée glissante', 'Ce panneau concerne la priorité, pas l’état de la chaussée.')], media='sign:ab7', d=2)
Q('priorites', 'panneau-b1', 'Ce panneau signifie :', [
    G('Sens interdit à tout véhicule', 'C’est le panneau B1 : tu ne peux pas t’engager dans cette voie.'),
    B('Stationnement interdit', 'Ce panneau (B1) interdit d’entrer dans la voie, il ne concerne pas le stationnement.'),
    B('Arrêt obligatoire', 'L’arrêt obligatoire à une intersection, c’est le panneau STOP.')], media='sign:sens-interdit')

# Vitesses
Q('vitesses', 'vitesse-base', 'Sur autoroute, par temps sec, sans panneau particulier, ma vitesse maximale (permis confirmé) est :', [
    G('130 km/h', 'C’est la limite de base sur autoroute.'),
    B('110 km/h', '110 km/h, c’est sur autoroute par temps de pluie ou en permis probatoire.'),
    B('150 km/h', 'Aucune route française n’autorise 150 km/h.')])
Q('vitesses', 'vitesse-pluie', 'Il pleut. Sur autoroute, je roule au maximum à :', [
    G('110 km/h', 'Par pluie ou autres précipitations, 130 devient 110 km/h.'),
    B('130 km/h', 'La pluie abaisse la limite : 110 km/h.'),
    B('90 km/h', 'C’est trop bas pour la règle générale : la limite est 110 km/h, sauf panneau.')])
Q('vitesses', 'vitesse-pluie', 'Il pleut. Sur une route à deux chaussées séparées par un terre-plein central, la limite est :', [
    G('100 km/h', 'Par temps de pluie, 110 devient 100 km/h sur ces routes.'),
    B('110 km/h', '110 km/h, c’est par temps sec.'),
    B('80 km/h', '80 km/h par pluie, c’est sur les autres routes hors agglomération.')], d=2)
Q('vitesses', 'vitesse-probatoire', 'Je suis en permis probatoire. Sur autoroute, par temps sec, ma vitesse maximale est :', [
    G('110 km/h', 'En permis probatoire, la limite sur autoroute est 110 km/h.'),
    B('130 km/h', '130 km/h, c’est pour les permis confirmés.'),
    B('90 km/h', 'Ce serait trop bas : la limite est 110 km/h.')])
Q('vitesses', 'vitesse-visibilite', 'Brouillard épais : je vois à moins de 50 m. Sur autoroute, je roule au maximum à :', [
    G('50 km/h', 'Visibilité inférieure à 50 m : 50 km/h maximum, sur toutes les routes.'),
    B('110 km/h', '110 km/h, c’est la limite par pluie, pas par visibilité inférieure à 50 m.'),
    B('80 km/h', 'La règle est plus stricte : 50 km/h.'),
    B('70 km/h', 'La règle est plus stricte : 50 km/h.')], d=2, trap=True)
Q('vitesses', 'vitesse-base', 'En agglomération, sauf panneau contraire, la vitesse est limitée à :', [
    G('50 km/h', 'C’est la limite de base en agglomération.'),
    B('30 km/h', '30 km/h n’existe que là où un panneau ou une zone l’impose.'),
    B('70 km/h', '70 km/h n’est possible que sur panneau.')])
Q('vitesses', 'vitesse-base', 'Hors agglomération, sur une route à double sens sans séparateur central et sans panneau, la limite est :', [
    G('80 km/h', 'C’est la limite de base sur ces routes. Elle peut être relevée à 90 km/h sur certaines sections, mais un panneau te l’indique.'),
    B('90 km/h', '90 km/h n’est possible que sur les sections signalées.'),
    B('110 km/h', '110 km/h, c’est sur route à chaussées séparées par un terre-plein.')], d=2)
Q('vitesses', 'exces-vitesse', 'Limite 80 km/h : je suis contrôlé à 105 km/h (vitesse retenue). Combien de points je perds ?', [
    B('1 point', '1 point, c’est pour un excès de 5 à 19 km/h.'),
    G('2 points', 'Excès de 25 km/h : entre 20 et 29 km/h, c’est 2 points.'),
    B('3 points', '3 points, c’est pour un excès de 30 à 39 km/h.'),
    B('4 points', '4 points, c’est pour un excès de 40 à 49 km/h.')], d=3)
Q('vitesses', 'exces-vitesse', 'Rouler 50 km/h ou plus au-dessus de la limite, c’est :', [
    G('Un délit', 'Le grand excès de vitesse est un délit : jusqu’à 3 750 € et 3 mois de prison, 6 points.'),
    G('Le retrait de 6 points', 'C’est le maximum de points retirés pour une seule infraction.'),
    B('Une simple amende sans retrait de points', 'C’est au contraire l’excès le plus lourdement sanctionné.')], d=2)
Q('vitesses', 'exces-vitesse', 'Un excès de vitesse de moins de 5 km/h fait perdre :', [
    G('Aucun point : seulement une amende', 'Sous 5 km/h de dépassement, il n’y a pas de retrait de point, mais l’amende reste due.'),
    B('1 point', '1 point, c’est à partir de 5 km/h de dépassement.'),
    B('2 points', '2 points, c’est de 20 à 29 km/h de dépassement.')], d=3, trap=True)
Q('vitesses', 'panneau-b14', 'Ce panneau signifie :', [
    G('Il est interdit de dépasser 80 km/h', 'Le disque à bord rouge (B14) interdit de dépasser la vitesse indiquée.'),
    B('Vitesse conseillée de 80 km/h', 'Le disque à bord rouge est une interdiction : ne pas dépasser 80 km/h.'),
    B('Vitesse minimale de 80 km/h', 'C’est l’inverse : ce panneau fixe un maximum, pas un minimum.')], media='speed:80')

# Alcool : taux et sanctions
Q('alcool-taux', 'alc-taux', 'J’ai mon permis depuis 10 ans. Le taux d’alcool maximal autorisé est :', [
    G('0,5 g par litre de sang', 'C’est la limite générale, soit 0,25 mg par litre d’air expiré.'),
    B('0,8 g par litre de sang', 'À 0,8 g/L, ce n’est plus une contravention mais un délit.'),
    B('0,2 g par litre de sang', 'C’est la limite des permis probatoires.')])
Q('alcool-taux', 'alc-taux', 'En permis probatoire, le taux d’alcool maximal est :', [
    G('0,2 g par litre de sang', 'Soit 0,10 mg par litre d’air expiré.'),
    B('0,5 g par litre de sang', 'C’est la limite des permis confirmés.'),
    B('0 g par litre de sang', 'Sur le papier, la limite n’est pas zéro mais 0,2 g/L.')], trap=True)
Q('alcool-taux', 'alc-taux', '0,25 mg d’alcool par litre d’air expiré correspond à :', [
    G('0,5 g par litre de sang', 'Les deux mesures se correspondent : 0,25 mg/L d’air = 0,5 g/L de sang.'),
    B('0,25 g par litre de sang', 'Les deux unités ne sont pas égales : la valeur dans le sang est le double.'),
    B('0,8 g par litre de sang', '0,8 g/L de sang correspond à 0,4 mg/L d’air.')], d=2)
Q('alcool-taux', 'alc-sanction', 'Permis confirmé, contrôlé à 0,6 g/L de sang. Je risque :', [
    G('Une amende, en général 135 €', 'Entre 0,5 et 0,8 g/L, c’est une contravention : en général 135 €.'),
    G('Le retrait de 6 points', 'Dès la limite dépassée, c’est 6 points.'),
    B('3 ans de prison', 'La prison est encourue à partir de 0,8 g/L, quand l’alcool au volant devient un délit.')], d=2)
Q('alcool-taux', 'alc-sanction', 'À partir de quel taux l’alcool au volant devient-il un délit ?', [
    G('0,8 g par litre de sang', 'Soit 0,4 mg par litre d’air expiré : jusqu’à 9 000 € et 3 ans de prison.'),
    B('0,5 g par litre de sang', 'À 0,5 g/L, c’est une contravention, pas encore un délit.'),
    B('1,2 g par litre de sang', 'Le délit commence bien avant : dès 0,8 g/L.')])
Q('alcool-taux', 'alc-refus', 'Lors d’un contrôle, je refuse de souffler dans l’éthylotest :', [
    G('C’est un délit : jusqu’à 3 ans de prison et 9 000 €', 'Le refus est puni comme la conduite à 0,8 g/L ou plus, avec 6 points.'),
    B('Je n’encours rien tant que je n’ai pas soufflé', 'Le refus est lui-même une infraction grave.'),
    B('Je perds seulement 1 point', 'Le refus fait perdre 6 points.')], d=2, trap=True)
Q('alcool-taux', 'alc-sanction', 'Pour l’alcool au volant à 0,8 g/L ou plus, l’amende peut aller jusqu’à :', [
    G('9 000 €', 'C’est le maximum prévu pour ce délit, avec jusqu’à 3 ans de prison.'),
    B('135 €', '135 €, c’est l’amende habituelle entre la limite et 0,8 g/L.'),
    B('750 €', '750 €, c’est le maximum de la contravention, sous 0,8 g/L.')], d=3)

# Alcool : verres et élimination
Q('alcool-corps', 'alc-verre', 'Servis au bar, un demi de bière, un verre de vin et un petit verre de whisky contiennent :', [
    G('À peu près la même quantité d’alcool pur', 'Chacun est un verre standard : environ 10 g d’alcool pur.'),
    B('Beaucoup plus d’alcool pour le whisky', 'Le whisky est plus fort, mais servi en plus petite quantité : environ 10 g aussi.'),
    B('Presque pas d’alcool pour la bière', 'Un demi de bière contient lui aussi environ 10 g d’alcool pur.')], media='scene:verres', trap=True)
Q('alcool-corps', 'alc-elimination', 'Pour faire baisser plus vite mon taux d’alcool, je peux :', [
    B('Boire un café serré', 'Le café n’a aucun effet sur l’élimination de l’alcool.'),
    B('Boire beaucoup d’eau', 'L’eau ne fait pas baisser le taux d’alcool.'),
    G('Rien : seul le temps fait baisser le taux', 'Le foie élimine l’alcool à son rythme, environ 0,10 à 0,15 g/L par heure.')], trap=True)
Q('alcool-corps', 'alc-elimination', 'En moyenne, le foie élimine par heure :', [
    G('0,10 à 0,15 g d’alcool par litre de sang', 'C’est un rythme lent, qu’aucun produit ne peut accélérer.'),
    B('0,5 g d’alcool par litre de sang', 'C’est bien plus que la réalité : 0,10 à 0,15 g/L par heure.'),
    B('Tout l’alcool en une heure', 'Il faut souvent plusieurs heures pour éliminer quelques verres.')], d=2)
Q('alcool-corps', 'alc-pic', 'J’ai bu mon dernier verre à jeun. Mon taux d’alcool sera au plus haut :', [
    B('Immédiatement', 'L’alcool passe dans le sang progressivement : le taux continue de monter après le dernier verre.'),
    G('Environ 45 minutes après', 'À jeun, le taux atteint son maximum environ 45 minutes après le dernier verre.'),
    B('Le lendemain matin', 'Le maximum arrive bien avant : environ 45 minutes après le dernier verre, à jeun.')], d=2)
Q('alcool-corps', 'alc-pic', 'J’ai bu pendant un repas. Mon taux d’alcool sera au plus haut environ :', [
    G('90 minutes après le dernier verre', 'Au cours d’un repas, le taux monte plus lentement : maximum vers 90 minutes.'),
    B('15 minutes après le dernier verre', 'Avec un repas, le pic arrive plus tard, vers 90 minutes.'),
    B('Jamais : le repas empêche l’alcool de passer dans le sang', 'Le repas ralentit le passage de l’alcool, il ne l’empêche pas.')], d=3, trap=True)
Q('alcool-corps', 'alc-pic', 'Après deux verres, je me sens parfaitement bien. Cela prouve que je suis sous la limite.', [
    B('Vrai', 'Se sentir bien ne dit rien du taux réel.'),
    G('Faux', 'Personne ne peut calculer ni ressentir son taux de façon fiable : seul un éthylotest le mesure.')], trap=True)

# Téléphone
Q('telephone', 'tel', 'Je tiens mon téléphone en main en conduisant. Je risque :', [
    G('135 € d’amende', 'C’est l’amende forfaitaire pour un téléphone tenu en main.'),
    G('Le retrait de 3 points', 'Téléphone tenu en main : 3 points.'),
    B('Le retrait de 6 points', '6 points, c’est par exemple pour l’alcool ou un refus de priorité à un piéton.')])
Q('telephone', 'tel', 'Je conduis avec des écouteurs dans les oreilles pour téléphoner :', [
    G('C’est interdit', 'Écouteurs, oreillettes et casques audio sont interdits au volant.'),
    B('C’est autorisé si je ne tiens pas le téléphone', 'Les écouteurs sont interdits même sans tenir le téléphone.'),
    B('C’est autorisé avec une seule oreillette', 'Une seule oreillette est aussi interdite.')], trap=True)
Q('telephone', 'tel-kit', 'J’appelle grâce au système intégré à ma voiture, par ses haut-parleurs. C’est :', [
    G('Autorisé, mais déconseillé', 'Les dispositifs intégrés au véhicule restent autorisés, mais téléphoner multiplie par 3 le risque d’accident.'),
    B('Interdit', 'Ce qui est interdit : le téléphone tenu en main et les écouteurs ou casques.'),
    B('Recommandé pour rester joignable', 'La Sécurité routière le déconseille : l’attention reste détournée de la route.')], d=2)
Q('telephone', 'tel-suspension', 'Contrôlé avec mon téléphone en main, sans autre infraction. Le préfet peut-il suspendre mon permis ?', [
    G('Oui, jusqu’à 6 mois', 'Le préfet peut suspendre le permis jusqu’à 6 mois pour un téléphone tenu en main, même sans autre infraction.'),
    B('Non, seulement si je commets une autre infraction en même temps', 'Une autre infraction n’est pas nécessaire.'),
    B('Non, seul un juge le peut', 'Le préfet peut agir sans attendre la décision d’un juge.')], d=3)
Q('telephone', 'tel-kit', 'Téléphoner en conduisant multiplie le risque d’accident par :', [
    G('3', 'C’est le chiffre donné par la Sécurité routière.'),
    B('1,1', 'Le risque est bien plus élevé : il est multiplié par 3.'),
    B('Il ne change rien si je suis prudent', 'Même attentif, tu es distrait : le risque est multiplié par 3.')], d=2)

# Fatigue
Q('fatigue', 'fatigue', 'Sur un long trajet, il est conseillé de faire une pause :', [
    G('Toutes les 2 heures', 'Une pause toutes les 2 heures, même si tu ne te sens pas fatigué.'),
    B('Toutes les 4 heures', 'C’est trop espacé : une pause toutes les 2 heures.'),
    B('Seulement quand je me sens fatigué', 'Le conseil est une pause toutes les 2 heures, même sans te sentir fatigué.')], media='scene:somnolence')
Q('fatigue', 'fatigue', 'Une pause conseillée sur un long trajet dure :', [
    G('10 à 20 minutes', 'C’est la durée conseillée, toutes les 2 heures.'),
    B('1 à 2 minutes', 'Trop court pour récupérer.'),
    B('Au moins 2 heures', 'Pas nécessaire : 10 à 20 minutes suffisent, toutes les 2 heures.')])
Q('fatigue', 'fatigue', 'Je commence à somnoler au volant. Le mieux est de :', [
    B('Ouvrir la fenêtre et monter le son', 'Ça ne fait pas disparaître la fatigue.'),
    G('M’arrêter dans un endroit sûr et dormir une vingtaine de minutes', 'Aux premiers signes de fatigue, la seule vraie solution est de s’arrêter et de dormir.'),
    B('Accélérer pour arriver plus vite', 'Tu augmenterais le danger.')], trap=True)

# Distances
Q('distances', 'distance', 'La distance de sécurité minimale avec le véhicule qui me précède correspond à :', [
    G('La distance parcourue en au moins 2 secondes', 'C’est la règle du code de la route.'),
    B('10 mètres, quelle que soit la vitesse', 'La distance dépend de la vitesse : elle se mesure en temps.'),
    B('La distance parcourue en 1 seconde', 'C’est trop court : au moins 2 secondes.')], media='scene:distance-2s')
Q('distances', 'distance', 'Quand ma vitesse augmente, la distance de sécurité :', [
    G('Augmente', 'En 2 secondes, tu parcours plus de mètres quand tu vas plus vite.'),
    B('Reste la même', 'Le temps reste 2 secondes, mais les mètres parcourus augmentent avec la vitesse.'),
    B('Diminue', 'C’est l’inverse.')], trap=True)
Q('distances', 'distance-traits', 'Sur autoroute, il n’y a qu’un seul chevron (trait) entre moi et la voiture de devant :', [
    G('Je suis trop près : je ralentis', '1 trait = danger. Il en faut 2 pour être en sécurité.'),
    B('Je suis à bonne distance', 'Il faut 2 traits pour être en sécurité.'),
    B('Je la dépasse au plus vite', 'Le problème est la distance : ralentis.')], media='scene:autoroute-traits')
Q('distances', 'points', 'Ne pas respecter les distances de sécurité fait perdre :', [
    B('1 point', 'C’est plus : 3 points.'),
    G('3 points', 'Non-respect des distances de sécurité : 3 points.'),
    B('6 points', '6 points, c’est pour les infractions les plus graves, comme l’alcool.')], d=2)
Q('distances', 'distance-pl', 'Hors agglomération, deux poids lourds de plus de 3,5 t se suivent à la même vitesse. Ils doivent garder au moins :', [
    G('50 m', 'C’est la règle pour les véhicules de plus de 3,5 t ou de plus de 7 m qui se suivent.'),
    B('20 m', 'C’est trop court : au moins 50 m.'),
    B('10 m', 'C’est trop court : au moins 50 m.')], d=3)

# Piétons
Q('pietons', 'pieton', 'Un piéton attend au bord du passage et montre clairement qu’il va traverser.', [
    G('Je m’arrête pour le laisser traverser', 'Tu dois céder le passage au piéton qui manifeste clairement son intention de traverser.'),
    B('Je passe : il n’est pas encore sur la chaussée', 'L’intention claire de traverser suffit : tu dois t’arrêter.'),
    B('Je klaxonne pour le prévenir', 'Le klaxon ne donne aucune priorité : tu dois lui céder le passage.')], trap=True)
Q('pietons', 'pieton', 'Ne pas céder le passage à un piéton fait perdre :', [
    B('3 points', 'C’est plus grave : 6 points.'),
    B('4 points', 'C’est plus grave : 6 points.'),
    G('6 points', 'Refus de priorité à un piéton : 6 points.')], d=2)
Q('pietons', 'pieton', 'Dans une zone de rencontre, face à un piéton :', [
    G('Je lui cède le passage', 'Dans une aire piétonne ou une zone de rencontre, tu cèdes le passage aux piétons.'),
    B('Il doit me laisser passer', 'C’est l’inverse : le piéton est prioritaire.'),
    B('Il n’est prioritaire que sur un passage piéton', 'Dans une zone de rencontre, il est prioritaire partout.')], d=3)

# Deux-roues et angles morts
Q('deux-roues', 'cycliste', 'En agglomération, pour dépasser un cycliste, je laisse au minimum :', [
    G('1 mètre', 'C’est le minimum en agglomération.'),
    B('50 centimètres', 'C’est trop peu : 1 m minimum en agglomération.'),
    B('2 mètres', 'Plus est mieux, mais le minimum légal est 1 m en agglomération.')], media='scene:cycliste')
Q('deux-roues', 'cycliste', 'Hors agglomération, pour dépasser un cycliste, je laisse au minimum :', [
    G('1,50 mètre', 'C’est le minimum hors agglomération.'),
    B('1 mètre', '1 m, c’est en agglomération.'),
    B('50 centimètres', 'Beaucoup trop peu.')])
Q('deux-roues', 'cycliste', 'Cet écart minimal (1 m en agglomération, 1,50 m hors agglomération) vaut aussi pour dépasser :', [
    G('Un piéton', 'La règle cite les piétons.'),
    G('Un cavalier', 'La règle cite les cavaliers.'),
    B('Une voiture', 'La règle ne fixe pas cet écart pour les voitures : tu dois seulement te déporter suffisamment.')], d=3)
Q('deux-roues', 'angle-mort', 'Je roule à côté d’un poids lourd, dans la zone rouge du dessin.', [
    G('Le chauffeur ne peut pas me voir', 'Dans les angles morts, il ne te voit ni dans ses rétroviseurs ni par ses vitres.'),
    B('Le chauffeur me voit forcément grâce à ses rétroviseurs', 'Les rétroviseurs ne couvrent pas les angles morts.'),
    B('Je suis à l’abri : il roule moins vite', 'S’il tourne ou change de voie, il peut te heurter sans t’avoir vu.')], media='scene:angle-mort')

# Véhicules prioritaires
Q('prioritaires', 'prioritaire', 'Une ambulance arrive derrière moi avec sirène et feux spéciaux.', [
    G('Je lui facilite le passage dès que possible, sans danger', 'Tu dois céder le passage aux véhicules prioritaires qui annoncent leur approche.'),
    B('Je l’ignore : elle me dépassera comme les autres', 'Tu dois lui faciliter le passage.'),
    B('Je pile sur place', 'Un freinage brusque peut provoquer un accident : dégage-lui le passage calmement.')], media='scene:vehicule-prioritaire')
Q('prioritaires', 'prioritaire', 'Je cède le passage à un véhicule d’intérêt général prioritaire :', [
    G('Quand il annonce son approche avec ses avertisseurs spéciaux', 'C’est ce qui le rend prioritaire, en toutes circonstances.'),
    B('Toujours, même sirène et gyrophare éteints', 'Sans avertisseurs en marche, il suit les règles ordinaires.'),
    B('Jamais si mon feu est vert', 'Le feu vert ne change rien : tu lui cèdes le passage en toutes circonstances.')], d=2, trap=True)
Q('prioritaires', 'prioritaire', 'À une intersection sans panneau, une voiture de police arrive par ma gauche, sirène et feux spéciaux en marche.', [
    G('Je lui cède le passage', 'Un véhicule prioritaire qui annonce son approche passe en toutes circonstances, même s’il vient de ta gauche.'),
    B('Je passe : elle vient de ma gauche, j’ai la priorité à droite', 'La priorité à droite ne s’applique pas face à un véhicule prioritaire qui utilise ses avertisseurs.')], d=2, trap=True)

# Permis probatoire
Q('probatoire', 'probatoire', 'Un permis probatoire démarre avec :', [
    G('6 points', 'Le permis probatoire démarre avec 6 points sur 12.'),
    B('12 points', '12 points, c’est à la fin de la période probatoire, sans infraction.'),
    B('0 point', 'Il démarre avec 6 points.')])
Q('probatoire', 'probatoire', 'Parcours classique, sans formation complémentaire : la période probatoire dure :', [
    G('3 ans', 'C’est la durée pour le parcours classique.'),
    B('2 ans', '2 ans, c’est après la conduite accompagnée.'),
    B('1 an', 'C’est plus long : 3 ans.')])
Q('probatoire', 'probatoire', 'Après la conduite accompagnée (sans formation complémentaire), la période probatoire dure :', [
    G('2 ans', 'La conduite accompagnée raccourcit la période probatoire à 2 ans.'),
    B('3 ans', '3 ans, c’est le parcours classique.'),
    B('6 mois', 'C’est plus long : 2 ans.')], d=2)
Q('probatoire', 'probatoire', 'Parcours classique, aucune infraction : à la fin de la première année, mon permis compte :', [
    G('8 points', '6 points au départ, plus 2 points au bout d’un an sans infraction.'),
    B('12 points', 'Les 12 points arrivent à la fin de la période probatoire.'),
    B('9 points', '+3 par an, c’est après la conduite accompagnée.')], d=3)
Q('probatoire', 'probatoire-a', 'Le signe « A » à l’arrière de la voiture est :', [
    G('Obligatoire pendant toute la période probatoire', 'Il doit être apposé pendant toute la période probatoire.'),
    B('Simplement conseillé', 'Il est obligatoire.'),
    B('Obligatoire seulement la première année', 'Il est obligatoire pendant toute la période probatoire.')], media='sign:disque-a', trap=True)
Q('probatoire', 'vitesse-probatoire', 'Permis probatoire, temps sec, route à deux chaussées séparées par un terre-plein : ma vitesse maximale est :', [
    G('100 km/h', 'En permis probatoire, 110 km/h devient 100 km/h sur ces routes.'),
    B('110 km/h', '110 km/h, c’est pour les permis confirmés.'),
    B('90 km/h', 'La limite est 100 km/h.')], d=2)

# Examen
Q('examen', 'etg', 'L’examen du code compte :', [
    G('40 questions', 'L’épreuve compte 40 questions à choix multiples.'),
    B('30 questions', 'Il y en a 40.'),
    B('50 questions', 'Il y en a 40.')])
Q('examen', 'etg', 'Pour réussir l’examen du code, il faut au moins :', [
    G('35 bonnes réponses sur 40', 'C’est le seuil de réussite.'),
    B('30 bonnes réponses sur 40', 'Il en faut 35.'),
    B('38 bonnes réponses sur 40', 'Il en faut 35.')])
Q('examen', 'etg', 'Une fois réussi, le code reste valable :', [
    G('5 ans', 'Le résultat est valable 5 ans.'),
    B('3 ans', 'Il est valable 5 ans.'),
    B('À vie', 'Il est valable 5 ans.')], d=2)
Q('examen', 'etg', 'L’inscription à l’examen du code coûte :', [
    G('30 €', 'C’est le prix de l’épreuve, hors frais de formation.'),
    B('Rien, elle est gratuite', 'Elle coûte 30 €.'),
    B('90 €', 'Elle coûte 30 €.')], d=3)

# Points et sanctions
Q('sanctions', 'points', 'Griller un feu rouge fait perdre :', [
    B('3 points', 'C’est plus : 4 points.'),
    G('4 points', 'Feu rouge : 4 points.'),
    B('6 points', 'C’est moins : 4 points.')])
Q('sanctions', 'points', 'Chevaucher une ligne continue, sans la franchir, fait perdre :', [
    G('1 point', 'Chevaucher : 1 point. La franchir : 3 points.'),
    B('3 points', '3 points, c’est quand tu la franchis.'),
    B('Aucun point', 'Le chevauchement est sanctionné : 1 point.')], d=3, trap=True)
Q('sanctions', 'points', 'Rouler sur la bande d’arrêt d’urgence fait perdre :', [
    G('3 points', 'Circulation sur la bande d’arrêt d’urgence : 3 points.'),
    B('1 point', 'C’est plus : 3 points.'),
    B('6 points', 'C’est moins : 3 points.')], d=2)
Q('sanctions', 'exces-vitesse', 'Limite 50 km/h : je suis contrôlé avec 35 km/h de trop. Je perds :', [
    B('2 points', '2 points, c’est de 20 à 29 km/h de trop.'),
    G('3 points', 'De 30 à 39 km/h de trop : 3 points.'),
    B('4 points', '4 points, c’est de 40 à 49 km/h de trop.')], d=2)
Q('sanctions', 'points', 'Ne pas marquer l’arrêt à un stop fait perdre :', [
    B('1 point', 'C’est plus grave : 4 points.'),
    G('4 points', 'Stop non respecté : 4 points, comme le feu rouge.'),
    B('6 points', 'C’est moins : 4 points.')], d=2)

# Urgence
Q('urgence', 'urgence', 'Le numéro d’urgence européen, valable dans toute l’Union européenne, est le :', [
    G('112', 'Le 112 fonctionne dans toute l’Union européenne.'),
    B('911', 'Ce n’est ni un numéro d’urgence français, ni le numéro européen.'),
    B('17', 'Le 17, c’est la police ou la gendarmerie en France.')])
Q('urgence', 'urgence', 'Pour une urgence médicale, j’appelle le SAMU au :', [
    G('15', 'Le 15, c’est le SAMU.'),
    B('17', 'Le 17, c’est la police ou la gendarmerie.'),
    B('18', 'Le 18, ce sont les pompiers.')])
Q('urgence', 'urgence', 'Les pompiers se joignent au :', [
    G('18', 'Le 18, ce sont les pompiers.'),
    B('15', 'Le 15, c’est le SAMU.'),
    B('17', 'Le 17, c’est la police ou la gendarmerie.')])
Q('urgence', 'urgence', 'Police ou gendarmerie se joignent au :', [
    G('17', 'Le 17, c’est la police ou la gendarmerie.'),
    B('18', 'Le 18, ce sont les pompiers.'),
    B('115', 'Ce n’est pas le numéro de la police ni de la gendarmerie.')], d=2)

# Panne
Q('panne', 'gilet', 'Ma voiture est immobilisée sur la chaussée. Avant de sortir, je dois :', [
    G('Enfiler mon gilet de haute visibilité', 'Le gilet se porte dès que tu sors du véhicule immobilisé sur la chaussée ou ses abords.'),
    B('Aller poser le triangle d’abord, sans gilet', 'Le gilet d’abord : il te rend visible.'),
    B('Allumer mes feux de route', 'Ce sont les feux de détresse qu’il faut allumer.')], media='scene:gilet-triangle')
Q('panne', 'triangle', 'Le triangle de présignalisation se place à au moins :', [
    G('30 m du véhicule', 'C’est la distance minimale.'),
    B('5 m du véhicule', 'Trop près pour prévenir à temps.'),
    B('200 m du véhicule', 'La règle fixe un minimum de 30 m.')])
Q('panne', 'triangle', 'En plus du triangle, je signale mon véhicule immobilisé avec :', [
    G('Les feux de détresse', 'Triangle et feux de détresse vont ensemble.'),
    B('Les feux de brouillard arrière', 'Ce ne sont pas les feux prévus pour signaler un véhicule immobilisé.'),
    B('Les feux de route', 'Ils éblouiraient les autres conducteurs.')], d=2)
Q('panne', 'gilet', 'Le gilet de haute visibilité doit être rangé :', [
    G('À portée de main', 'Tu dois pouvoir l’enfiler avant de sortir.'),
    B('Dans le coffre', 'Il faudrait sortir sans gilet pour aller le chercher.'),
    B('N’importe où, s’il est dans la voiture', 'Il doit être à portée de main.')], d=2, trap=True)
Q('panne', 'triangle', 'Poser le triangle me ferait courir un grave danger (trafic intense, aucune visibilité).', [
    G('Je peux ne pas le poser', 'Tu n’es pas obligé de poser le triangle si cela met ta vie en danger.'),
    B('Je dois le poser quoi qu’il arrive', 'La règle prévoit une exception quand ta vie serait en danger.')], d=3, trap=True)
Q('panne', 'gilet-amende', 'Je sors de ma voiture en panne sur la chaussée sans porter mon gilet. Je risque une amende de :', [
    G('135 € en général', 'C’est l’amende forfaitaire habituelle (jusqu’à 750 €).'),
    B('Aucune : le gilet est juste conseillé', 'Le porter est obligatoire dans cette situation.'),
    B('1 500 €', 'C’est beaucoup moins : en général 135 €, jusqu’à 750 €.')], d=3)

# Ceinture
Q('ceinture', 'ceinture', 'La ceinture de sécurité est obligatoire :', [
    G('À l’avant et à l’arrière', 'Elle est obligatoire à chaque place équipée.'),
    B('Seulement à l’avant', 'Elle est obligatoire aussi à l’arrière.'),
    B('Seulement hors agglomération', 'Elle est obligatoire partout.')], media='scene:ceinture')
Q('ceinture', 'ceinture', 'Je conduis sans ceinture. Je risque :', [
    G('135 € d’amende en général', 'C’est l’amende forfaitaire habituelle.'),
    G('Le retrait de 3 points', 'Conducteur non attaché : 3 points.'),
    B('Le retrait de 6 points', 'C’est moins : 3 points.')])
Q('ceinture', 'enfant', 'J’emmène un enfant de 6 ans. Il voyage :', [
    G('À l’arrière, dans un siège adapté à sa taille et à son poids', 'Avant 10 ans, un dispositif homologué adapté est obligatoire, à l’arrière sauf exceptions.'),
    B('À l’avant, avec la ceinture adulte', 'Avant 10 ans, il voyage à l’arrière dans un dispositif adapté, sauf exceptions.'),
    B('Sur les genoux d’un adulte à l’arrière', 'C’est interdit et très dangereux.')])
Q('ceinture', 'enfant', 'J’installe un siège bébé dos à la route à l’avant. Je dois :', [
    G('Désactiver l’airbag passager', 'C’est obligatoire pour un siège dos à la route à l’avant.'),
    B('Laisser l’airbag activé pour plus de protection', 'La règle impose de le désactiver avec un siège dos à la route.'),
    B('Tourner le siège face à la route', 'La question porte sur l’airbag : avec un siège dos à la route à l’avant, il doit être désactivé.')], d=2, trap=True)
Q('ceinture', 'enfant-conducteur', 'Mon passager de 12 ans n’a pas attaché sa ceinture. Qui est sanctionné ?', [
    G('Moi, le conducteur', 'Le conducteur est sanctionné quand un enfant n’est pas attaché.'),
    B('Personne, c’est un enfant', 'Le conducteur est sanctionné.'),
    B('Ses parents, même absents', 'C’est le conducteur qui est sanctionné.')], d=2)

# Feux
Q('feux', 'feux', 'Les feux de croisement doivent éclairer la route sur au moins :', [
    G('30 m', 'C’est la portée minimale, sans éblouir les autres conducteurs.'),
    B('100 m', '100 m environ, c’est la portée des feux de route.'),
    B('10 m', 'C’est trop peu : au moins 30 m.')], media='scene:feux-portee')
Q('feux', 'feux-route', 'Les feux de route (pleins phares) éclairent jusqu’à environ :', [
    G('100 m', 'C’est la portée des feux de route.'),
    B('30 m', '30 m, c’est la portée des feux de croisement.'),
    B('300 m', 'C’est beaucoup plus que leur portée réelle.')])
Q('feux', 'feux', 'Les feux de croisement doivent éclairer la route :', [
    G('Sans éblouir les autres conducteurs', 'C’est ce qui les distingue des feux de route.'),
    B('Le plus loin possible, même si les autres sont éblouis', 'Les feux de croisement ne doivent jamais éblouir : c’est leur raison d’être.'),
    B('Uniquement en agglomération', 'La règle vaut partout : éclairer au moins 30 m sans éblouir.')], d=2)

META = dict(assistantUrl='https://claude.ai/artifact/SdgxZJYr29RvhmV1dVbBYP')

# ---------- Étapes du parcours complet ----------
import content_etape1
content_etape1.load(globals())

# Ordre du parcours (comme un cours suivi de A à Z) ; les leçons non listées vont à la fin de leur thème
PARCOURS = ['panneaux-formes', 'panneaux-danger', 'panneaux-interdiction', 'panneaux-obligation', 'marquages', 'feux-agents',
            'priorites', 'vitesses', 'placement', 'depassement', 'stationnement', 'autoroute',
            'alcool-taux', 'alcool-corps', 'telephone', 'fatigue',
            'distances',
            'pietons', 'deux-roues', 'prioritaires',
            'probatoire', 'sanctions', 'examen',
            'urgence',
            'panne',
            'ceinture', 'feux']
_theme_order = [t['id'] for t in THEMES]
LESSONS.sort(key=lambda l: (_theme_order.index(l['theme']), PARCOURS.index(l['id']) if l['id'] in PARCOURS else 999))

