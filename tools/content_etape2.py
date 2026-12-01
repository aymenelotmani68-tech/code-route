# Étape 2 du parcours : le conducteur et la route (vérifié le 01/12/2026).
CHECK = '01/12/2026'
LF = 'https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006074228/'

def load(g):
    R, L, Q, G, B, SOURCES = g['R'], g['L'], g['Q'], g['G'], g['B'], g['SOURCES']
    P, H, UL, KEY, WARN, EX, FIG, TABLE = g['P'], g['H'], g['UL'], g['KEY'], g['WARN'], g['EX'], g['FIG'], g['TABLE']
    SIGNS = lambda *items: dict(t='signs', items=[list(i) for i in items])

    SOURCES.update({
        'sp-drogue': dict(name='Drogue au volant', publisher='Service-Public.fr', url='https://www.service-public.gouv.fr/particuliers/vosdroits/F2886', date=f'page à jour du 27/08/2026, vérifiée le {CHECK}'),
        'lf-medicaments': dict(name='Arrêté du 8 août 2008 relatif au pictogramme des médicaments', publisher='Légifrance', url='https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000019563838', date=f'vérifiée le {CHECK}'),
        'ansm-medicaments': dict(name='Médicaments et conduite', publisher='ANSM', url='https://ansm.sante.fr/dossiers-thematiques/medicaments-et-conduite', date=f'publiée le 06/06/2023, vérifiée le {CHECK}'),
        'sr-vitesse': dict(name='La vitesse : connaissez-vous ses effets et ses risques ?', publisher='Sécurité routière', url='https://www.securite-routiere.gouv.fr/sites/default/files/2024-01/sr_vitesse_depliant_2023_bd.pdf', date=f'édition de mars 2023, vérifiée le {CHECK}'),
        'lf-eclairage': dict(name='Code de la route, articles R416-4 à R416-16 (éclairage)', publisher='Légifrance', url=LF + 'LEGISCTA000006177133/', date=f'version en vigueur, vérifiée le {CHECK}'),
        'sp-hiver': dict(name='Pneus hiver, chaînes : quelles obligations jusqu’au 31 mars 2027 ?', publisher='Service-Public.fr (actualité)', url='https://www.service-public.gouv.fr/particuliers/actualites/A14389', date=f'publiée le 20/10/2026, vérifiée le {CHECK}'),
        'lf-pn': dict(name='Code de la route, articles R422-1 à R422-5 (passages à niveau)', publisher='Légifrance', url=LF + 'LEGISCTA000006143860/', date=f'version en vigueur, vérifiée le {CHECK}'),
        'sr-tunnel': dict(name='Conduire dans un tunnel', publisher='Sécurité routière', url='https://www.securite-routiere.gouv.fr/chaque-situation-sa-conduite/conduire-sur-routes-specifiques/conduire-dans-un-tunnel', date=f'vérifiée le {CHECK}'),
    })

    # ---------- Règles ----------
    co, ro = 'conducteur', 'route'
    R('drogue', co, 'sp-drogue', 'Conduire après avoir consommé des stupéfiants est interdit, quelle que soit la quantité : jusqu’à 3 ans de prison et 9 000 €, 6 points, suspension ou annulation du permis possibles.', 'Drogue au volant : quelle quantité est tolérée ?')
    R('drogue-alcool', co, 'sp-drogue', 'Drogue et alcool en même temps : jusqu’à 5 ans de prison et 15 000 €, et confiscation du véhicule.', 'Drogue et alcool ensemble : quelle peine maximale ?')
    R('drogue-depistage', co, 'sp-drogue', 'Le dépistage des drogues se fait par un test salivaire. Il est obligatoire après un accident corporel. Le refuser : jusqu’à 3 ans de prison, 9 000 € et 6 points.', 'Comment se fait le dépistage des drogues ?')
    R('medicaments', co, 'lf-medicaments', 'Sur les boîtes de médicaments, un triangle avec une voiture signale le risque pour la conduite. Niveau 1 (jaune) : « Soyez prudent. Ne pas conduire sans avoir lu la notice. » Niveau 2 (orange) : « Soyez très prudent. Ne pas conduire sans l’avis d’un professionnel de santé. » Niveau 3 (rouge) : « Attention, danger : ne pas conduire. »', 'Pictogramme rouge « niveau 3 » sur une boîte : que faire ?')
    R('medicaments-n3', co, 'ansm-medicaments', 'Les somnifères et de nombreux tranquillisants font partie des médicaments de niveau 3. Avant de reprendre le volant, il faut l’avis d’un médecin.', 'Somnifère : peut-on conduire après en avoir pris ?')
    R('reaction', co, 'sr-vitesse', 'Le temps de réaction d’un conducteur va de 1 à 2 secondes. Pendant ce temps, la voiture avance sans freiner.', 'Temps de réaction d’un conducteur ?')
    R('distance-arret', co, 'sr-vitesse', 'Distance d’arrêt = distance parcourue pendant le temps de réaction + distance de freinage. Avec 1 seconde de réaction : environ 28 m à 50 km/h, 57 m à 80 km/h, 97 m à 110 km/h, 129 m à 130 km/h. Le freinage dépend aussi de l’état de la chaussée.', 'Distance d’arrêt à 50 km/h, environ ?')
    R('champ-visuel', co, 'sr-vitesse', 'Plus la vitesse augmente, plus le champ visuel se rétrécit : à grande vitesse, on ne voit plus que le centre de la route.', 'Que devient le champ visuel quand la vitesse augmente ?')
    R('nuit-feux', ro, 'lf-eclairage', 'La nuit, les feux de route sont la règle. Passe en feux de croisement quand tu croises un véhicule, quand tu en suis un de près (sauf pour le dépasser), en agglomération éclairée, sur route éclairée en continu, et quand la visibilité est réduite par le temps. À l’arrêt ou en stationnement, feux de route interdits.', 'La nuit, quand faut-il passer en feux de croisement ?')
    R('nuit-arret', ro, 'lf-eclairage', 'La nuit, un véhicule à l’arrêt ou en stationnement sur la chaussée se signale en général avec ses feux de position à l’avant, ses feux rouges et l’éclairage de sa plaque à l’arrière.', 'Stationné la nuit sur la chaussée : quels feux ?')
    R('brouillard-feux', ro, 'lf-eclairage', 'Feux de brouillard avant : par brouillard, chute de neige ou forte pluie. Feu de brouillard arrière : seulement par brouillard ou chute de neige, jamais pour la pluie.', 'Feu de brouillard arrière : peut-on l’allumer sous la pluie ?')
    R('hiver-equipement', ro, 'sp-hiver', 'Du 1er novembre au 31 mars, dans les communes de montagne signalées par des panneaux, les véhicules à 4 roues et plus doivent avoir 4 pneus hiver, ou des chaînes ou chaussettes pour au moins deux roues motrices. Seuls les pneus marqués 3PMSF (montagne à trois pics et flocon) dispensent des chaînes.', 'Obligation hiver en montagne : quelle période ?')
    R('neige-depasser', ro, 'lf-r414', 'Sur une voie couverte de neige ou de verglas : dépasser un engin de service hivernal en action est interdit à tous ; les véhicules de plus de 3,5 t ne peuvent ni dépasser ni changer de file.', 'Chasse-neige en action : peut-on le dépasser ?')
    R('montagne', ro, 'lf-r414', 'En montagne, quand le croisement est difficile, le véhicule qui descend s’arrête le premier. S’il faut reculer : le véhicule seul face à un ensemble, le plus léger des deux, le camion de plus de 3,5 t face à un car. Entre véhicules de même catégorie, c’est celui qui descend, sauf si c’est plus facile pour celui qui monte.', 'Route de montagne étroite : qui s’arrête le premier ?')
    R('tunnel-feux', ro, 'sr-tunnel', 'Dans un tunnel : feux de croisement allumés, même s’il est éclairé ; limitation de vitesse et distances de sécurité respectées, même à l’arrêt (70 à 150 m).', 'Tunnel éclairé : faut-il allumer ses feux ?')
    R('tunnel-panne', ro, 'sr-tunnel', 'Panne dans un tunnel : feux de détresse ; sors du tunnel si c’est possible sans danger, sinon gagne l’emplacement d’arrêt d’urgence le plus proche, gare-toi au plus près du bord droit et alerte avec les téléphones du tunnel.', 'Panne dans un tunnel : que faire ?')
    R('tunnel-incendie', ro, 'sr-tunnel', 'Incendie dans un tunnel : si la sortie est proche, sors avec ton véhicule ; sinon alerte avec les téléphones de secours du tunnel (ton portable ne permet pas de te localiser). S’il y a de la fumée : coupe le moteur en laissant la clé, et pars à pied avec tous les passagers par une issue de secours (tous les 200 à 300 m, signalées en vert).', 'Fumée dans un tunnel : que faire ?')
    R('pn-priorite', ro, 'lf-pn', 'Au passage à niveau, le train est prioritaire. Ne t’engage pas si tu risques d’y rester immobilisé, ni quand les barrières sont fermées ou en train de se fermer ou de s’ouvrir. Sans barrières ni signal lumineux, assure-toi qu’aucun train n’arrive.', 'Passage à niveau : quand ne faut-il pas s’engager ?')
    R('pn-panneaux', ro, 'lf-signal', 'A7 : passage à niveau muni de barrières ou de demi-barrières. A8 : passage à niveau sans barrière ni demi-barrière.', 'Triangle avec une locomotive : que signale-t-il ?')

    # ---------- Leçons ----------
    L('drogues', co, 'Drogues et médicaments', 5, ['drogue', 'drogue-alcool', 'drogue-depistage', 'medicaments', 'medicaments-n3'], [
        P('Les drogues et certains médicaments ralentissent les réflexes, troublent la vision ou endorment. La loi est stricte.'),
        H('Les drogues'),
        UL('Aucune quantité tolérée : dès qu’il y a eu consommation, conduire est interdit.', 'Jusqu’à 3 ans de prison, 9 000 € d’amende, 6 points, suspension ou annulation du permis.', 'Avec de l’alcool en plus : jusqu’à 5 ans de prison et 15 000 €, et confiscation du véhicule.', 'Dépistage par test salivaire, obligatoire après un accident corporel. Le refuser est puni comme la conduite sous drogue.'),
        H('Les médicaments'),
        SIGNS(['sign:med1', 'Soyez prudent : lis la notice'], ['sign:med2', 'Soyez très prudent : avis d’un professionnel de santé'], ['sign:med3', 'Danger : ne pas conduire']),
        P('Les somnifères et de nombreux tranquillisants sont de niveau 3 : ne conduis pas, et demande l’avis d’un médecin avant de reprendre le volant.'),
        WARN('Ne change jamais de toi-même un traitement pour pouvoir conduire : parles-en à ton médecin ou à ton pharmacien.', 'À savoir'),
        KEY('Drogue : tolérance zéro.', 'Niveau 1 jaune, 2 orange, 3 rouge.', 'Niveau 3 : ne pas conduire.'),
    ])
    L('reaction', co, 'Temps de réaction et distance d’arrêt', 4, ['reaction', 'distance-arret', 'champ-visuel'], [
        P('Entre le moment où tu vois un danger et celui où tu appuies sur le frein, il se passe 1 à 2 secondes : c’est le temps de réaction. Pendant ce temps, la voiture avance sans freiner.'),
        FIG('scene:distance-arret', 'Ordres de grandeur de la distance d’arrêt, avec 1 seconde de réaction.'),
        KEY('Distance d’arrêt = distance de réaction + distance de freinage.', 'Environ 28 m à 50 km/h, 57 m à 80 km/h, 97 m à 110 km/h, 129 m à 130 km/h.', 'Temps de réaction : 1 à 2 secondes.', 'Chaussée mouillée : le freinage s’allonge.'),
        P('Plus tu vas vite, plus ton champ visuel se rétrécit : à grande vitesse, tu ne vois plus que le centre de la route.'),
        WARN('La distance de freinage n’augmente pas comme la vitesse : de 50 à 130 km/h, la vitesse est multipliée par 2,6, mais le freinage par plus de 6 (14 m contre 93 m).', 'Piège classique'),
    ])
    L('nuit', ro, 'Conduire de nuit', 4, ['nuit-feux', 'nuit-arret', 'feux', 'feux-route'], [
        P('La nuit, tu vois moins loin et tu peux éblouir les autres. Les règles d’éclairage sont précises.'),
        FIG('scene:feux-portee'),
        H('Feux de route ou de croisement ?'),
        UL('Les feux de route sont la règle la nuit.', 'Feux de croisement quand tu croises quelqu’un, quand tu suis un véhicule de près (sauf pour le dépasser), en agglomération éclairée, sur route éclairée en continu, et quand la visibilité est réduite par le temps.', 'À l’arrêt ou en stationnement : feux de route interdits.'),
        P('Garé la nuit sur la chaussée, ton véhicule se signale en général avec ses feux de position à l’avant, ses feux rouges et l’éclairage de plaque à l’arrière.'),
        KEY('Croisement : 30 m sans éblouir. Route : environ 100 m.', 'Tu croises ou suis quelqu’un : feux de croisement.'),
    ])
    L('meteo', ro, 'Pluie, brouillard, neige et verglas', 5, ['vitesse-pluie', 'vitesse-visibilite', 'brouillard-feux', 'hiver-equipement', 'neige-depasser'], [
        P('Quand la météo se dégrade, les vitesses baissent, les distances s’allongent et l’éclairage change.'),
        TABLE(['Situation', 'Ce qui change'], ['Pluie', '130 → 110 sur autoroute, 110 → 100 sur chaussées séparées, 80 ailleurs'], ['Visibilité sous 50 m', '50 km/h maximum partout'], ['Brouillard, neige', 'Feux de brouillard avant et arrière possibles'], ['Forte pluie', 'Feux de brouillard avant possibles, pas l’arrière']),
        WARN('Le feu de brouillard arrière ne s’allume que par brouillard ou chute de neige, jamais pour la pluie.', 'Piège classique'),
        H('L’hiver en montagne'),
        P('Du 1er novembre au 31 mars, dans les communes de montagne signalées par des panneaux, il faut 4 pneus hiver, ou des chaînes ou chaussettes pour au moins deux roues motrices. Seuls les pneus marqués 3PMSF dispensent des chaînes.'),
        UL('Sur neige ou verglas : interdit de dépasser un engin de déneigement en action.', 'Les véhicules de plus de 3,5 t ne peuvent alors ni dépasser ni changer de file.'),
        KEY('Pluie : 110 / 100 / 80.', 'Sous 50 m de visibilité : 50 km/h.', 'Brouillard arrière : brouillard ou neige seulement.'),
    ])
    L('montagne', ro, 'Conduire en montagne', 3, ['montagne', 'hiver-equipement'], [
        P('Sur les routes de montagne étroites, le croisement peut être difficile. La loi dit qui doit s’arrêter et qui doit reculer.'),
        FIG('scene:montagne'),
        UL('Le véhicule qui descend s’arrête le premier.', 'S’il faut reculer : le véhicule seul face à un ensemble (voiture + caravane, par exemple), le plus léger des deux, le camion de plus de 3,5 t face à un car.', 'Entre deux véhicules de même catégorie : celui qui descend recule, sauf si c’est plus facile pour celui qui monte, notamment s’il est près d’une place d’évitement.'),
        KEY('Celui qui descend s’arrête le premier.', 'Le plus léger recule.'),
    ])
    L('tunnels', ro, 'Les tunnels', 4, ['tunnel-feux', 'tunnel-panne', 'tunnel-incendie', 'feu-rouge'], [
        P('Dans un tunnel, la visibilité est réduite et l’espace confiné : un incident peut vite devenir grave.'),
        FIG('scene:tunnel'),
        UL('Feux de croisement allumés, même si le tunnel est éclairé.', 'Limitation de vitesse et distances de sécurité respectées, même à l’arrêt (70 à 150 m).', 'Feu rouge, fixe ou clignotant : arrêt absolu.'),
        H('En cas de panne'),
        P('Feux de détresse. Sors du tunnel si tu peux le faire sans danger ; sinon, gagne l’emplacement d’arrêt d’urgence le plus proche, gare-toi au plus près du bord droit et alerte avec les téléphones du tunnel.'),
        H('En cas d’incendie'),
        UL('Sortie proche : sors avec ton véhicule.', 'Sinon : alerte avec les téléphones de secours du tunnel, car ton portable ne permet pas de te localiser.', 'Fumée : coupe le moteur en laissant la clé, et pars à pied avec tous les passagers vers une issue de secours (tous les 200 à 300 m, signalées en vert).'),
        KEY('Feux de croisement toujours.', 'Alerte par les téléphones du tunnel.', 'Fumée : à pied, vers une issue de secours.'),
    ])
    L('passages-niveau', ro, 'Les passages à niveau', 3, ['pn-priorite', 'pn-panneaux', 'depasser-pn', 'stat-dangereux'], [
        P('Un train ne peut ni s’arrêter vite, ni se dévier : au passage à niveau, il est toujours prioritaire.'),
        SIGNS(['sign:a7', 'Avec barrières ou demi-barrières'], ['sign:a8', 'Sans barrière ni demi-barrière']),
        FIG('scene:passage-niveau'),
        UL('Ne t’engage pas si tu risques d’y rester bloqué (bouchon de l’autre côté).', 'Ne t’engage pas quand les barrières sont fermées, se ferment ou s’ouvrent.', 'Sans barrières ni feux : assure-toi qu’aucun train n’arrive.', 'Dépassement interdit aux passages à niveau sans barrières.'),
        KEY('Le train est toujours prioritaire.', 'Jamais s’engager sans pouvoir dégager.'),
    ])

    # ---------- Questions ----------
    Q('drogues', 'drogue', 'Après avoir fumé du cannabis la veille, j’ai encore des traces. Je peux conduire :', [
        B('Oui, si je me sens bien', 'La loi interdit de conduire après usage de stupéfiants, quelle que soit la quantité.'),
        G('Non : aucune quantité n’est tolérée', 'Pour les drogues, c’est tolérance zéro.'),
        B('Oui, si c’était moins d’un joint', 'Aucune quantité n’est tolérée.')], trap=True)
    Q('drogues', 'drogue', 'Conduire après usage de drogue fait perdre :', [
        B('3 points', 'C’est plus : 6 points.'),
        G('6 points', 'Et jusqu’à 3 ans de prison et 9 000 €.'),
        B('Aucun point, seulement une amende', 'C’est un délit, avec retrait de 6 points.')], d=2)
    Q('drogues', 'drogue-depistage', 'Le dépistage des drogues au bord de la route se fait :', [
        G('Par un test salivaire', 'C’est la méthode utilisée par les forces de l’ordre.'),
        B('Par un éthylotest', 'L’éthylotest mesure l’alcool, pas les drogues.'),
        B('Par une prise de sang sur place', 'Une prise de sang peut servir à vérifier ensuite, mais le dépistage est salivaire.')])
    Q('drogues', 'medicaments', 'Ce pictogramme sur une boîte de médicament signifie :', [
        G('Attention, danger : ne pas conduire', 'Niveau 3 (rouge) : ne pas conduire, et demander l’avis d’un médecin avant de reprendre le volant.'),
        B('Soyez prudent, lisez la notice', 'C’est le niveau 1 (jaune).'),
        B('Ne pas conduire de nuit seulement', 'Le niveau 3 interdit de conduire, de jour comme de nuit.')], media='sign:med3')
    Q('drogues', 'medicaments', 'Pictogramme jaune de niveau 1 sur la boîte :', [
        G('Je peux conduire, mais avec prudence, après avoir lu la notice', 'C’est le message du niveau 1.'),
        B('Je ne dois pas conduire du tout', 'C’est le niveau 3.'),
        B('Je dois demander l’avis d’un médecin', 'L’avis d’un professionnel de santé concerne le niveau 2.')], media='sign:med1', d=2)
    Q('drogues', 'medicaments-n3', 'J’ai pris un somnifère hier soir et je dois conduire ce matin.', [
        G('Je demande d’abord l’avis d’un médecin', 'Les somnifères sont de niveau 3 : avis médical avant de reprendre le volant.'),
        B('Je bois un café et je pars', 'Pour un médicament de niveau 3, il faut l’avis d’un médecin avant de reprendre le volant.')], d=2, trap=True)

    Q('reaction', 'reaction', 'Le temps de réaction d’un conducteur est en général de :', [
        G('1 à 2 secondes', 'C’est le temps entre la perception du danger et l’action sur le frein.'),
        B('0,1 seconde', 'C’est bien plus long : 1 à 2 secondes.'),
        B('5 secondes', 'C’est moins : 1 à 2 secondes.')])
    Q('reaction', 'distance-arret', 'La distance d’arrêt, c’est :', [
        G('La distance de réaction plus la distance de freinage', 'Les deux s’additionnent.'),
        B('Seulement la distance de freinage', 'Il faut ajouter la distance parcourue pendant le temps de réaction.'),
        B('La distance de sécurité de 2 secondes', 'C’est une autre notion.')], media='scene:distance-arret')
    Q('reaction', 'distance-arret', 'À 50 km/h, avec 1 seconde de réaction, la distance d’arrêt est d’environ :', [
        G('28 m', 'Environ 14 m de réaction et 14 m de freinage.'),
        B('10 m', 'C’est bien plus : environ 28 m.'),
        B('57 m', '57 m, c’est à 80 km/h.')], d=2)
    Q('reaction', 'distance-arret', 'À 130 km/h, la distance d’arrêt est d’environ :', [
        G('129 m', 'Environ 36 m de réaction et 93 m de freinage.'),
        B('65 m', 'C’est bien plus : environ 129 m.'),
        B('300 m', 'C’est moins : environ 129 m.')], d=3)
    Q('reaction', 'distance-arret', 'Sur chaussée mouillée, la distance de freinage :', [
        G('Augmente', 'Le freinage dépend de l’état de la chaussée.'),
        B('Reste la même', 'L’état de la chaussée change le freinage.')], trap=True)
    Q('reaction', 'champ-visuel', 'Quand ma vitesse augmente, mon champ visuel :', [
        G('Se rétrécit', 'À grande vitesse, on ne voit plus que le centre de la route.'),
        B('S’élargit', 'C’est l’inverse.'),
        B('Ne change pas', 'Il se rétrécit.')])

    Q('nuit', 'nuit-feux', 'De nuit, hors agglomération, sur une route sans éclairage, sans personne devant ni en face :', [
        G('Je roule en feux de route', 'C’est la règle quand tu ne risques d’éblouir personne.'),
        B('Je roule en feux de position', 'Les feux de position ne suffisent pas pour circuler.'),
        B('Je roule en feux de brouillard', 'Ils ne s’utilisent que par brouillard, neige ou forte pluie.')], media='scene:feux-portee')
    Q('nuit', 'nuit-feux', 'De nuit, une voiture arrive en face. Je passe en :', [
        G('Feux de croisement', 'Pour ne pas l’éblouir.'),
        B('Feux de route', 'Tu l’éblouirais.'),
        B('Feux de détresse', 'Ils servent à signaler un danger ou un arrêt.')])
    Q('nuit', 'nuit-feux', 'De nuit, je suis une voiture à faible distance, sans la dépasser :', [
        G('Feux de croisement', 'Tu éblouirais le conducteur par ses rétroviseurs.'),
        B('Feux de route', 'Ils sont interdits quand tu suis de près.')], d=2)
    Q('nuit', 'nuit-feux', 'En agglomération, sur une rue bien éclairée, la nuit :', [
        G('Feux de croisement', 'Les feux de route sont interdits en agglomération éclairée.'),
        B('Feux de route', 'Ils éblouiraient les autres.')], d=2)
    Q('nuit', 'nuit-feux', 'Je suis à l’arrêt, la nuit. Les feux de route sont :', [
        G('Interdits', 'À l’arrêt ou en stationnement, l’usage des feux de route est interdit.'),
        B('Conseillés pour être vu', 'Ils sont interdits à l’arrêt.')], d=3, trap=True)

    Q('meteo', 'brouillard-feux', 'Il pleut fort. Je peux allumer :', [
        G('Les feux de brouillard avant', 'Ils sont autorisés par forte pluie.'),
        B('Le feu de brouillard arrière', 'Il n’est autorisé que par brouillard ou chute de neige.'),
        B('Les feux de route en agglomération', 'Ce n’est pas autorisé.')], trap=True)
    Q('meteo', 'brouillard-feux', 'Le feu de brouillard arrière s’utilise :', [
        G('Par brouillard ou chute de neige', 'Seulement dans ces deux cas.'),
        G('Jamais pour la pluie', 'La règle le réserve au brouillard et à la chute de neige.'),
        B('Dès qu’il fait nuit', 'Il n’a rien à voir avec la nuit.')], d=2)
    Q('meteo', 'vitesse-visibilite', 'Brouillard : je vois à moins de 50 m. Sur une route limitée à 80 km/h, je roule au maximum à :', [
        G('50 km/h', 'Sous 50 m de visibilité : 50 km/h partout.'),
        B('70 km/h', 'C’est trop : 50 km/h.'),
        B('80 km/h', 'La limite tombe à 50 km/h.')])
    Q('meteo', 'hiver-equipement', 'L’obligation d’équipement hiver dans les communes de montagne s’applique :', [
        G('Du 1er novembre au 31 mars', 'C’est la période fixée.'),
        B('Seulement quand il neige', 'Elle s’applique toute la période, neige ou pas.'),
        B('Du 1er décembre au 28 février', 'C’est du 1er novembre au 31 mars.')], d=2)
    Q('meteo', 'hiver-equipement', 'Dans une commune de montagne soumise à l’obligation, en hiver, je peux avoir :', [
        G('4 pneus hiver', 'C’est l’une des deux solutions.'),
        G('Des chaînes ou des chaussettes dans le coffre', 'Pour au moins deux roues motrices.'),
        B('Rien, si je roule doucement', 'L’équipement est obligatoire.')], d=2)
    Q('meteo', 'neige-depasser', 'Sur une route enneigée, un chasse-neige est en action devant moi :', [
        G('Je ne le dépasse pas', 'Le dépassement d’un engin de service hivernal en action est interdit.'),
        B('Je le dépasse prudemment', 'C’est interdit.')], trap=True)

    Q('montagne', 'montagne', 'Route de montagne étroite, le croisement est difficile. Qui s’arrête le premier ?', [
        G('Le véhicule qui descend', 'C’est la règle.'),
        B('Le véhicule qui monte', 'C’est celui qui descend.'),
        B('Le plus gros', 'La règle concerne d’abord celui qui descend.')], media='scene:montagne')
    Q('montagne', 'montagne', 'Il faut que l’un recule : une voiture seule face à une voiture avec caravane.', [
        G('La voiture seule recule', 'Le véhicule unique recule face à un ensemble de véhicules.'),
        B('La voiture avec caravane recule', 'C’est l’inverse.')], d=3)
    Q('montagne', 'montagne', 'Deux voitures se croisent difficilement en montagne ; il faut que l’une recule. En principe, c’est :', [
        G('Celle qui descend', 'Sauf si c’est manifestement plus facile pour celle qui monte.'),
        B('Celle qui monte', 'En principe, c’est celle qui descend.')], d=3, trap=True)
    Q('montagne', 'montagne', 'Il faut que l’un recule : un camion de plus de 3,5 t face à un autocar.', [
        G('Le camion recule', 'Le transport de marchandises de plus de 3,5 t recule face à un transport en commun.'),
        B('L’autocar recule', 'C’est l’inverse.')], d=3)

    Q('tunnels', 'tunnel-feux', 'J’entre dans un tunnel bien éclairé :', [
        G('J’allume mes feux de croisement', 'Même si le tunnel est éclairé.'),
        B('Je reste sans feux, il fait clair', 'Les feux de croisement sont nécessaires dans un tunnel.'),
        B('J’allume mes feux de route', 'Tu éblouirais les autres.')], media='scene:tunnel', trap=True)
    Q('tunnels', 'tunnel-feux', 'Dans un tunnel, la distance de sécurité à respecter, même à l’arrêt, est de :', [
        G('70 à 150 m', 'Cette distance permet aussi l’intervention des secours.'),
        B('2 à 5 m', 'Bien trop court.'),
        B('Aucune à l’arrêt', 'La distance se respecte même à l’arrêt.')], d=2)
    Q('tunnels', 'tunnel-panne', 'Ma voiture tombe en panne dans un tunnel, je ne peux pas en sortir :', [
        G('Feux de détresse, emplacement d’arrêt d’urgence le plus proche, alerte par les téléphones du tunnel', 'C’est la bonne réaction.'),
        B('Je m’arrête là où je suis et j’attends dans la voiture', 'Gagne l’emplacement d’arrêt d’urgence et alerte.'),
        B('Je fais demi-tour pour ressortir', 'C’est dangereux et ce n’est pas la conduite à tenir.')], d=2)
    Q('tunnels', 'tunnel-incendie', 'Pour donner l’alerte dans un tunnel, j’utilise de préférence :', [
        G('Les téléphones de secours du tunnel', 'Ils permettent de te localiser précisément.'),
        B('Mon téléphone portable', 'Il ne permet pas de te localiser dans le tunnel.')], d=2, trap=True)
    Q('tunnels', 'tunnel-incendie', 'De la fumée envahit le tunnel. Je dois :', [
        G('Couper le moteur en laissant la clé, et partir à pied vers une issue de secours', 'Avec tous les passagers.'),
        B('Rester dans la voiture, vitres fermées', 'Quitte le véhicule et rejoins une issue de secours.'),
        B('Emporter la clé pour éviter un vol', 'La consigne est de laisser la clé sur le contact.')], d=2)

    Q('passages-niveau', 'pn-priorite', 'Les barrières du passage à niveau commencent à se baisser :', [
        G('Je m’arrête', 'On ne s’engage pas quand les barrières se ferment.'),
        B('J’accélère pour passer avant la fermeture', 'C’est interdit et très dangereux.')], media='scene:passage-niveau')
    Q('passages-niveau', 'pn-priorite', 'Il y a un bouchon juste après le passage à niveau :', [
        G('Je ne m’engage pas tant que je ne peux pas dégager', 'Ne t’engage pas si tu risques d’y rester immobilisé.'),
        B('Je m’engage, le feu est éteint', 'Tu risquerais d’être bloqué sur les voies.')], d=2, trap=True)
    Q('passages-niveau', 'pn-panneaux', 'Ce panneau annonce :', [
        G('Un passage à niveau sans barrière ni demi-barrière', 'C’est l’A8.'),
        B('Un passage à niveau avec barrières', 'C’est l’A7, avec un dessin de barrière.'),
        B('Une gare', 'Ce panneau signale un passage à niveau.')], media='sign:a8', d=2)
    Q('passages-niveau', 'pn-priorite', 'Passage à niveau sans barrières ni feux :', [
        G('Je m’assure qu’aucun train n’arrive avant de traverser', 'C’est la règle.'),
        B('Je traverse sans regarder, puisqu’il n’y a pas de feu', 'Tu dois toi-même vérifier qu’aucun train n’approche.')])
    Q('passages-niveau', 'stat-dangereux', 'Stationner tout près d’un passage à niveau, sans visibilité, est :', [
        G('Dangereux : amende de 4e classe et 3 points', 'C’est un des cas de stationnement dangereux.'),
        B('Autorisé', 'C’est dangereux.')], d=3)
