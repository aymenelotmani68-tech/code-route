# Étape 1 du parcours : signalisation et circulation (vérifié le 01/12/2026 sur Légifrance et Service-Public).
CHECK = '01/12/2026'
LF = 'https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006074228/'

def load(g):
    R, L, Q, G, B, SOURCES = g['R'], g['L'], g['Q'], g['G'], g['B'], g['SOURCES']
    P, H, UL, KEY, WARN, EX, FIG, TABLE = g['P'], g['H'], g['UL'], g['KEY'], g['WARN'], g['EX'], g['FIG'], g['TABLE']
    SIGNS = lambda *items: dict(t='signs', items=[list(i) for i in items])

    SOURCES.update({
        'lf-lignes': dict(name='Code de la route, articles R412-18 à R412-25 (lignes et voies)', publisher='Légifrance', url=LF + 'LEGISCTA000006177122/', date=f'version en vigueur, vérifiée le {CHECK}'),
        'lf-feux': dict(name='Code de la route, articles R412-29 à R412-33 (feux de signalisation)', publisher='Légifrance', url=LF + 'LEGISCTA000006177124/', date=f'version en vigueur, vérifiée le {CHECK}'),
        'lf-agents': dict(name='Code de la route, article R411-28 (agents de circulation)', publisher='Légifrance', url=LF + 'LEGISCTA000006177118/', date=f'version en vigueur, vérifiée le {CHECK}'),
        'lf-r414': dict(name='Code de la route, articles R414-1 à R414-17 (croisement et dépassement)', publisher='Légifrance', url=LF + 'LEGISCTA000006159601/', date=f'version en vigueur, vérifiée le {CHECK}'),
        'lf-r417': dict(name='Code de la route, articles R417-1 à R417-13 (arrêt et stationnement)', publisher='Légifrance', url=LF + 'LEGISCTA000006159604/', date=f'version en vigueur, vérifiée le {CHECK}'),
        'lf-r110-2': dict(name='Code de la route, article R110-2 (définitions)', publisher='Légifrance', url='https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000045650507', date=f'en vigueur depuis le 25/04/2022, vérifiée le {CHECK}'),
        'lf-r421': dict(name='Code de la route, articles R421-1 à R421-10 (autoroutes)', publisher='Légifrance', url=LF + 'LEGISCTA000006159606/', date=f'version en vigueur, vérifiée le {CHECK}'),
        'lf-r413': dict(name='Code de la route, articles R413-1 à R413-19 (vitesse)', publisher='Légifrance', url=LF + 'LEGISCTA000006159600/', date=f'version en vigueur, vérifiée le {CHECK}'),
        'lf-r412-gen': dict(name='Code de la route, articles R412-6 à R412-16 (principes généraux)', publisher='Légifrance', url=LF + 'LEGISCTA000006177121/', date=f'version en vigueur, vérifiée le {CHECK}'),
        'sp-amendes': dict(name='Contravention au code de la route : paiement de l’amende', publisher='Service-Public.fr', url='https://www.service-public.gouv.fr/particuliers/vosdroits/F18509', date=f'page à jour du 11/01/2025, vérifiée le {CHECK}'),
    })

    c = 'circulation'
    # ---------- Règles ----------
    R('forme-danger', c, 'lf-signal', 'Panneaux de danger : forme triangulaire, fond blanc, bordure rouge.', 'Triangle à bordure rouge : quelle famille de panneaux ?')
    R('forme-interdiction', c, 'lf-signal', 'Panneaux d’interdiction : forme circulaire, en général fond blanc et bordure rouge. Ceux du stationnement (B6) ont un fond bleu bordé de rouge.', 'Disque à bordure rouge : quelle famille ?')
    R('forme-obligation', c, 'lf-signal', 'Panneaux d’obligation : forme circulaire, fond bleu.', 'Disque bleu sans bordure rouge : quelle famille ?')
    R('forme-fin', c, 'lf-signal', 'Panneaux de fin d’interdiction : forme circulaire, fond blanc, fine bordure noire, barrés de noir.', 'Disque blanc barré de noir : que signifie-t-il ?')
    R('forme-indication', c, 'lf-signal', 'Panneaux d’indication (type C) : forme carrée, fond bleu (quelques-uns sont rectangulaires).', 'Carré bleu : quelle famille ?')
    R('pan-virages', c, 'lf-signal', 'A1a : virage à droite. A1b : virage à gauche. A1c : succession de virages dont le premier est à droite.', 'A1c : le premier virage est-il à droite ou à gauche ?')
    R('pan-a2-a3', c, 'lf-signal', 'A2b : ralentisseur de type dos-d’âne. A3 : chaussée rétrécie.', 'Triangle avec une bosse noire : que signale-t-il ?')
    R('pan-a13', c, 'lf-signal', 'A13a : endroit fréquenté par les enfants. A13b : passage pour piétons.', 'Triangle avec deux silhouettes : que signale-t-il ?')
    R('pan-a14', c, 'lf-signal', 'A14 (point d’exclamation) : autres dangers. Un panonceau peut préciser la nature du danger.', 'Triangle avec un point d’exclamation : que signale-t-il ?')
    R('pan-a17-a21', c, 'lf-signal', 'A17 : annonce de feux tricolores. A18 : circulation dans les deux sens. A21 : débouché de cyclistes venant de droite ou de gauche.', 'Triangle avec deux flèches opposées : que signale-t-il ?')
    R('pan-b0', c, 'lf-signal', 'B0 (disque blanc bordé de rouge, vide) : circulation interdite à tout véhicule dans les deux sens. B1 (disque rouge, barre blanche) : sens interdit.', 'Disque blanc vide bordé de rouge : que signifie-t-il ?')
    R('pan-b2', c, 'lf-signal', 'B2a : interdiction de tourner à gauche à la prochaine intersection. B2c : interdiction de faire demi-tour jusqu’à la prochaine intersection.', 'Flèche barrée de rouge qui tourne à gauche : que signifie-t-elle ?')
    R('pan-b3', c, 'lf-signal', 'B3 : interdiction de dépasser tous les véhicules à moteur, sauf les deux-roues sans side-car. B34 : fin de cette interdiction.', 'Panneau aux deux voitures (rouge et noire) : qui ne peut-on pas dépasser ?')
    R('pan-b6', c, 'lf-signal', 'B6a1 (une barre) : stationnement interdit, l’arrêt reste permis. B6d (une croix) : arrêt et stationnement interdits.', 'Fond bleu bordé de rouge : une barre ou une croix, quelle différence ?')
    R('pan-fin', c, 'lf-signal', 'B31 : fin de toutes les interdictions signalées aux véhicules en mouvement. B33 : fin de limitation de vitesse.', 'Disque blanc barré de noir sans dessin : que signifie-t-il ?')
    R('pan-b21', c, 'lf-signal', 'B21a1 : contournement obligatoire par la droite. B21c1 : direction obligatoire à droite à la prochaine intersection.', 'Disque bleu, flèche en diagonale vers la droite : que t’impose-t-il ?')
    R('pan-b25', c, 'lf-signal', 'B25 (disque bleu avec un nombre) : vitesse minimale obligatoire.', 'Disque bleu avec « 30 » : que t’impose-t-il ?')
    R('pan-c', c, 'lf-signal', 'C1a : lieu aménagé pour le stationnement. C12 : circulation à sens unique. C13a : impasse. C20a : passage pour piétons.', 'Carré bleu avec un T blanc et rouge : que signifie-t-il ?')
    R('pan-c207', c, 'lf-signal', 'C207 : début d’une section d’autoroute, où s’appliquent les règles de l’autoroute.', 'Panneau bleu avec une route et un pont : que signale-t-il ?')
    R('ligne-continue', c, 'lf-lignes', 'Une ligne continue ne se franchit pas et ne se chevauche pas. Exception : tu peux la chevaucher pour dépasser un cycle, un cyclomobile léger ou un engin de déplacement personnel motorisé.', 'Ligne continue : peut-on la chevaucher pour dépasser un vélo ?')
    R('ligne-mixte', c, 'lf-lignes', 'Ligne continue doublée d’une ligne discontinue : tu peux la franchir seulement si la ligne discontinue est de ton côté au début de la manœuvre, et tu dois avoir fini avant la fin de la ligne discontinue.', 'Ligne mixte : de quel côté peut-on la franchir ?')
    R('ligne-bau', c, 'lf-lignes', 'Les lignes de la bande d’arrêt d’urgence ne se chevauchent et ne se franchissent qu’en cas de nécessité absolue.', 'Bande d’arrêt d’urgence : quand peut-on franchir sa ligne ?')
    R('feu-rouge', c, 'lf-feux', 'Feu rouge, fixe ou clignotant : arrêt absolu. Arrête-toi à la ligne d’arrêt ; sans ligne, avant le passage piéton qui précède le feu, sinon au niveau du feu. Sinon : 4 points.', 'Feu rouge sans ligne d’arrêt, avec un passage piéton : où s’arrêter ?')
    R('feu-jaune', c, 'lf-feux', 'Feu jaune fixe : arrêt obligatoire, sauf si, quand il s’allume, tu ne peux plus t’arrêter dans des conditions de sécurité suffisantes.', 'Feu jaune fixe : faut-il s’arrêter ?')
    R('feu-jaune-clignotant', c, 'lf-feux', 'Feu jaune clignotant : il attire l’attention sur un danger. Le passage est autorisé, en respectant les règles de priorité.', 'Feu jaune clignotant : que faire ?')
    R('feu-vert', c, 'lf-feux', 'Feu vert : passage autorisé, mais ne t’engage pas dans l’intersection si tu risques d’y être immobilisé et de bloquer les voies transversales.', 'Feu vert et carrefour encombré : que faire ?')
    R('agents', c, 'lf-agents', 'Les indications des agents qui règlent la circulation priment sur tous les panneaux, les feux et les règles de circulation.', 'Agent ou feu : qui faut-il suivre ?')
    R('bord-droit', c, 'lf-r412-gen', 'En marche normale, maintiens ton véhicule près du bord droit de la chaussée, autant que son état le permet.', 'Où se placer sur la chaussée en marche normale ?')
    R('avertir', c, 'lf-r412-gen', 'Avant de changer de direction, de ralentir, de te porter à gauche, de traverser la chaussée ou de repartir après un arrêt, avertis les autres usagers de ton intention.', 'Quand faut-il avertir les autres usagers ?')
    R('giratoire-voies', c, 'lf-r412-gen', 'Dans un carrefour à sens giratoire à plusieurs voies, pour une sortie située sur ta gauche par rapport à ton entrée, tu peux serrer à gauche. Chaque changement de voie dans l’anneau se signale et respecte les priorités.', 'Giratoire à plusieurs voies, sortie à gauche : où se placer ?')
    R('gauche-placement', c, 'lf-r415', 'Pour quitter une route par la gauche, serre à gauche ; sur une route à double sens, sans dépasser l’axe médian.', 'Tourner à gauche : où se placer ?')
    R('croisement', c, 'lf-r414', 'Les croisements se font à droite : chacun serre à droite autant que le permettent les autres usagers.', 'De quel côté se font les croisements ?')
    R('depasser-conditions', c, 'lf-r414', 'Avant de dépasser : être sûr de le faire sans danger, pouvoir reprendre ta place sans gêner, dépasser en un temps suffisamment bref, ne pas être toi-même sur le point d’être dépassé, et avertir l’usager dépassé.', 'Les conditions pour commencer un dépassement ?')
    R('depasser-gauche', c, 'lf-r414', 'On dépasse par la gauche. On dépasse par la droite un véhicule dont le conducteur a signalé qu’il allait tourner à gauche.', 'Quand dépasse-t-on par la droite ?')
    R('depasser-interdit', c, 'lf-r414', 'Dépassement interdit sur route à double sens quand la visibilité vers l’avant est insuffisante (virage, sommet de côte), et aux intersections sauf pour dépasser un deux-roues, sauf si tu y es prioritaire ou si l’intersection est réglée par des feux.', 'Dépasser à une intersection : quand est-ce permis ?')
    R('depasser-pn', c, 'lf-r414', 'Dépassement interdit aux passages à niveau sans barrières ni demi-barrières.', 'Passage à niveau sans barrières : peut-on dépasser ?')
    R('etre-depasse', c, 'lf-r414', 'Quand tu es sur le point d’être dépassé : serre immédiatement à droite et n’accélère pas.', 'Être dépassé : que faire ?')
    R('arret-def', c, 'lf-r110-2', 'Arrêt : immobilisation momentanée pour faire monter ou descendre des personnes, charger ou décharger, le conducteur restant aux commandes ou à proximité. Stationnement : toute autre immobilisation.', 'Arrêt ou stationnement : quelle différence ?')
    R('stat-dangereux', c, 'lf-r417', 'Arrêt ou stationnement dangereux (près d’une intersection, d’un virage, d’un sommet de côte ou d’un passage à niveau quand la visibilité est insuffisante) : amende de 4e classe et 3 points.', 'Stationnement dangereux : quelle sanction ?')
    R('stat-genant', c, 'lf-r417', 'Un véhicule à l’arrêt ou en stationnement doit gêner le moins possible. Arrêt ou stationnement gênant : amende de 2e classe.', 'Stationnement gênant : quelle classe d’amende ?')
    R('stat-tres-genant', c, 'lf-r417', 'Très gênant (amende de 4e classe) : sur un passage piéton, une place réservée aux personnes handicapées, une voie réservée, un trottoir (sauf deux-roues motorisés), une piste ou bande cyclable, à moins de 5 m avant un passage piéton hors places marquées, devant une bouche d’incendie.', 'Stationner sur un trottoir : gênant ou très gênant ?')
    R('stat-abusif', c, 'lf-r417', 'Stationnement abusif : plus de 7 jours de suite au même endroit de la voie publique.', 'Au bout de combien de jours le stationnement devient-il abusif ?')
    R('amendes', 'divers', 'sp-amendes', 'Amendes forfaitaires : 11 € (1re classe), 35 € (2e), 68 € (3e), 135 € (4e). En 4e classe : 90 € si tu paies vite (minorée), 375 € en cas de retard (majorée).', 'Combien coûte une amende de 4e classe ?')
    R('auto-interdits', c, 'lf-r421', 'Interdits sur autoroute : piétons, animaux, véhicules sans moteur (vélos compris), cyclomoteurs et certains petits véhicules à moteur.', 'Qui n’a pas le droit de circuler sur autoroute ?')
    R('auto-insertion', c, 'lf-r421', 'Sur une bretelle d’entrée, tu cèdes le passage aux véhicules qui circulent sur l’autoroute.', 'Bretelle d’entrée : qui est prioritaire ?')
    R('auto-sortie', c, 'lf-r421', 'Dès qu’une sortie est annoncée, gagne la voie de droite si tu veux la prendre.', 'Sortie annoncée : où se placer ?')
    R('auto-demi-tour', c, 'lf-r421', 'Sur autoroute, demi-tour et marche arrière sont interdits en toutes circonstances, même par une interruption du terre-plein central : 4 points.', 'Sortie ratée sur autoroute : que faire ?')
    R('auto-arret', c, 'lf-r421', 'Sur autoroute, arrêt et stationnement interdits, bande d’arrêt d’urgence comprise, sauf nécessité absolue. Tu dois alors signaler le véhicule et le faire dégager d’urgence.', 'Bande d’arrêt d’urgence : quand peut-on s’y arrêter ?')
    R('auto-gauche', c, 'lf-r413', 'Sur autoroute, quand la circulation est fluide et la visibilité et l’adhérence suffisantes, sur la voie la plus à gauche tu roules à 80 km/h au moins.', 'Voie de gauche sur autoroute : quelle vitesse minimale ?')

    # ---------- Leçons ----------
    L('panneaux-formes', c, 'Les panneaux : formes et couleurs', 5, ['forme-danger', 'forme-interdiction', 'forme-obligation', 'forme-fin', 'forme-indication', 'pan-b6'], [
        P('Avant d’apprendre chaque panneau, apprends à reconnaître sa famille : la forme et la couleur suffisent souvent à comprendre ce qu’il te demande.'),
        SIGNS(['sign:a14', 'Triangle à bordure rouge : danger'], ['speed:80', 'Disque à bordure rouge : interdiction'], ['sign:b25', 'Disque bleu : obligation'], ['sign:b33', 'Disque blanc barré de noir : fin d’interdiction'], ['sign:c1a', 'Carré bleu : indication'], ['sign:b6a1', 'Fond bleu bordé de rouge : stationnement interdit']),
        TABLE(['Forme et couleur', 'Famille', 'Ce qu’il te dit'],
              ['Triangle, bordure rouge', 'Danger', 'Un danger arrive : attention.'],
              ['Disque, bordure rouge', 'Interdiction', 'Tu n’as pas le droit de…'],
              ['Disque bleu', 'Obligation', 'Tu dois…'],
              ['Disque blanc barré de noir', 'Fin d’interdiction', 'L’interdiction s’arrête.'],
              ['Carré bleu', 'Indication', 'Une information utile.']),
        WARN('Un disque bleu n’interdit pas : il oblige. Seuls les panneaux de stationnement ont un fond bleu bordé de rouge, et eux interdisent.', 'Piège classique'),
        KEY('Triangle = danger.', 'Disque bordé de rouge = interdiction.', 'Disque bleu = obligation.', 'Barré de noir = fin.', 'Carré bleu = indication.'),
    ])
    L('panneaux-danger', c, 'Les panneaux de danger', 5, ['forme-danger', 'pan-virages', 'pan-a2-a3', 'pan-a13', 'pan-a14', 'pan-a17-a21'], [
        P('Les panneaux de danger t’annoncent ce qui t’attend plus loin : adapte ta vitesse et ton attention avant d’y arriver.'),
        SIGNS(['sign:a1a', 'Virage à droite'], ['sign:a1b', 'Virage à gauche'], ['sign:a1c', 'Virages, le 1er à droite'], ['sign:a2b', 'Ralentisseur dos-d’âne'], ['sign:a3', 'Chaussée rétrécie'], ['sign:a13a', 'Enfants'], ['sign:a13b', 'Passage pour piétons'], ['sign:a17', 'Feux tricolores'], ['sign:a18', 'Circulation dans les deux sens'], ['sign:a21', 'Débouché de cyclistes'], ['sign:a14', 'Autres dangers']),
        WARN('Pour une succession de virages, c’est le premier virage qui compte : sur l’A1c, il est à droite.', 'Piège classique'),
        EX('Le point d’exclamation (A14) annonce un danger qui n’a pas de panneau à lui. Un panonceau en dessous peut préciser lequel.', 'Bon à savoir'),
        KEY('Triangle rouge = danger à venir.', 'Ralentis et regarde ce qui est annoncé.'),
    ])
    L('panneaux-interdiction', c, 'Interdiction et fin d’interdiction', 6, ['forme-interdiction', 'forme-fin', 'pan-b0', 'pan-b2', 'pan-b3', 'pan-b6', 'pan-fin', 'panneau-b1', 'panneau-b14'], [
        P('Un panneau d’interdiction t’impose une règle. Le panneau de fin, blanc et barré de noir, la lève.'),
        SIGNS(['sign:b0', 'Interdit à tout véhicule'], ['sign:sens-interdit', 'Sens interdit'], ['sign:b2a', 'Tourner à gauche interdit'], ['sign:b2c', 'Demi-tour interdit'], ['sign:b3', 'Dépasser interdit'], ['speed:80', 'Limitation à 80 km/h'], ['sign:b6a1', 'Stationnement interdit'], ['sign:b6d', 'Arrêt et stationnement interdits']),
        H('Les panneaux de fin'),
        SIGNS(['sign:b31', 'Fin de toutes les interdictions'], ['sign:b33', 'Fin de limitation de vitesse'], ['sign:b34', 'Fin d’interdiction de dépasser']),
        WARN('Une barre (B6a1) : tu peux t’arrêter, pas stationner. Une croix (B6d) : ni arrêt, ni stationnement.', 'Piège classique'),
        EX('Le panneau B3 interdit de dépasser les véhicules à moteur, mais pas les deux-roues sans side-car.', 'Bon à savoir'),
        KEY('Bordure rouge = interdiction.', 'Barré de noir = fin.', 'Barre = pas de stationnement ; croix = ni arrêt ni stationnement.'),
    ])
    L('panneaux-obligation', c, 'Obligation et indication', 5, ['forme-obligation', 'forme-indication', 'pan-b21', 'pan-b25', 'pan-c', 'pan-c207'], [
        P('Disque bleu : tu dois faire ce qu’il montre. Carré bleu : il t’informe.'),
        SIGNS(['sign:b21a1', 'Contournement par la droite'], ['sign:b21c1', 'À droite à la prochaine intersection'], ['sign:b25', 'Vitesse minimale 30 km/h']),
        SIGNS(['sign:c1a', 'Stationnement aménagé'], ['sign:c12', 'Sens unique'], ['sign:c13a', 'Impasse'], ['sign:c20a', 'Passage pour piétons'], ['sign:c207', 'Début d’autoroute']),
        WARN('Disque bleu avec un nombre (B25) : vitesse minimale. Disque bordé de rouge avec un nombre (B14) : vitesse maximale.', 'Piège classique'),
        KEY('Disque bleu = obligation.', 'Carré bleu = indication.', 'Le C207 marque le début des règles de l’autoroute.'),
    ])
    L('marquages', c, 'Les lignes au sol', 4, ['ligne-continue', 'ligne-mixte', 'ligne-bau', 'points'], [
        P('Les lignes tracées sur la chaussée sont des règles, au même titre que les panneaux.'),
        FIG('scene:ligne-continue'),
        P('Une ligne continue ne se franchit pas et ne se chevauche pas. Seule exception : tu peux la chevaucher pour dépasser un vélo, un cyclomobile léger ou une trottinette électrique, en respectant les règles du dépassement.'),
        FIG('scene:ligne-mixte', 'Ligne mixte : tu peux la franchir si la ligne discontinue est de ton côté, et tu dois avoir fini avant qu’elle s’arrête.'),
        UL('Lignes de la bande d’arrêt d’urgence : seulement en cas de nécessité absolue.', 'Franchir une ligne continue : 3 points. La chevaucher : 1 point.'),
        KEY('Continue : ni franchir, ni chevaucher.', 'Mixte : seulement du côté discontinu.', 'Exception : chevaucher pour dépasser un vélo ou une trottinette.'),
    ])
    L('feux-agents', c, 'Feux tricolores et agents', 4, ['feu-rouge', 'feu-jaune', 'feu-jaune-clignotant', 'feu-vert', 'agents', 'pan-a17-a21'], [
        P('Les feux règlent le passage aux intersections. Chaque couleur a sa règle précise.'),
        SIGNS(['sign:feu-rouge', 'Rouge : arrêt absolu'], ['sign:feu-jaune', 'Jaune fixe : arrêt, sauf impossible sans danger'], ['sign:feu-vert', 'Vert : passage, sans bloquer le carrefour'], ['sign:feu-jaune-clignotant', 'Jaune clignotant : prudence et priorités']),
        H('Où s’arrêter au rouge'),
        UL('À la ligne d’arrêt si elle est tracée.', 'Sans ligne : avant le passage piéton qui précède le feu.', 'Sinon : au niveau du feu.'),
        WARN('Un feu rouge clignotant impose lui aussi un arrêt absolu.', 'Piège classique'),
        EX('Un agent qui règle la circulation l’emporte sur tout : panneaux, feux et règles de priorité.', 'Les agents'),
        KEY('Rouge : arrêt absolu (4 points sinon).', 'Jaune fixe : arrêt, sauf si tu ne peux plus t’arrêter en sécurité.', 'Jaune clignotant : prudence, priorités ordinaires.', 'Vert : passe, sans rester bloqué au milieu.', 'Agent > feux > panneaux.'),
    ])
    L('placement', c, 'Placement et changements de direction', 4, ['bord-droit', 'avertir', 'gauche-placement', 'gauche', 'giratoire-voies'], [
        P('Bien se placer, c’est rendre ses intentions lisibles pour les autres.'),
        UL('En marche normale : près du bord droit de la chaussée.', 'Avant de tourner, ralentir, te porter à gauche ou repartir après un arrêt : avertis les autres usagers.', 'Pour tourner à gauche : serre à gauche, sans dépasser l’axe médian sur une route à double sens, et laisse passer ceux qui arrivent en face.'),
        EX('Dans un giratoire à plusieurs voies, pour une sortie située sur ta gauche par rapport à ton entrée, tu peux serrer à gauche. Chaque changement de voie se signale et respecte les priorités.', 'Giratoire à plusieurs voies'),
        KEY('Bord droit en marche normale.', 'Avertir avant chaque changement.', 'À gauche : serrer à gauche, sans franchir l’axe.'),
    ])
    L('depassement', c, 'Croisement et dépassement', 6, ['croisement', 'depasser-conditions', 'depasser-gauche', 'depasser-interdit', 'depasser-pn', 'etre-depasse', 'cycliste', 'points'], [
        P('Le dépassement est une des manœuvres les plus dangereuses : la loi encadre quand et comment le faire.'),
        FIG('scene:depassement'),
        H('Avant de dépasser'),
        UL('Être sûr de pouvoir le faire sans danger.', 'Pouvoir reprendre ta place sans gêner personne.', 'Dépasser en un temps suffisamment bref.', 'Ne pas être toi-même sur le point d’être dépassé.', 'Avertir l’usager que tu vas dépasser.'),
        H('Par où'),
        P('Toujours par la gauche, sauf pour un véhicule qui a signalé qu’il tournait à gauche : celui-là se dépasse par la droite. Pour un cycliste, un piéton ou un deux-roues : au moins 1 m d’écart en agglomération, 1,50 m hors agglomération.'),
        H('Où c’est interdit'),
        UL('Sur route à double sens, quand la visibilité vers l’avant est insuffisante : virage, sommet de côte.', 'Aux intersections (sauf pour dépasser un deux-roues), sauf si tu y es prioritaire ou si elles sont réglées par des feux.', 'Aux passages à niveau sans barrières ni demi-barrières.'),
        WARN('Quand on te dépasse : serre à droite et n’accélère surtout pas.', 'Être dépassé'),
        KEY('Croisement : à droite.', 'Dépassement : à gauche, sauf véhicule qui tourne à gauche.', 'Pas de dépassement sans visibilité.', 'Dépassement dangereux : 3 points.'),
    ])
    L('stationnement', c, 'Arrêt et stationnement', 6, ['arret-def', 'stat-dangereux', 'stat-genant', 'stat-tres-genant', 'stat-abusif', 'amendes', 'pan-b6'], [
        P('Arrêt ou stationnement ? La différence compte, car certains panneaux autorisent l’un et pas l’autre.'),
        TABLE(['', 'Arrêt', 'Stationnement'], ['Durée', 'Le temps de faire monter, descendre, charger ou décharger', 'Tout le reste'], ['Conducteur', 'Aux commandes ou tout près', 'Peut s’éloigner']),
        FIG('scene:stationnement-passage'),
        TABLE(['Catégorie', 'Exemples', 'Sanction'],
              ['Dangereux', 'Près d’un virage, d’un sommet de côte, d’une intersection ou d’un passage à niveau, sans visibilité', '4e classe + 3 points'],
              ['Très gênant', 'Passage piéton, trottoir, piste cyclable, place handicapée, 5 m avant un passage piéton, bouche d’incendie', '4e classe (135 €)'],
              ['Gênant', 'Arrêt ou stationnement qui gêne la circulation', '2e classe (35 €)'],
              ['Abusif', 'Plus de 7 jours au même endroit', 'Interdit']),
        P('Montant des amendes forfaitaires : 11 € (1re classe), 35 € (2e), 68 € (3e), 135 € (4e). En 4e classe, 90 € si tu paies rapidement, 375 € si tu paies en retard.'),
        KEY('Arrêt = momentané, conducteur à proximité.', 'Passage piéton, trottoir, piste cyclable : très gênant.', 'Sans visibilité près d’un virage ou d’un sommet : dangereux, 3 points.'),
    ])
    L('autoroute', c, 'Circuler sur autoroute', 6, ['pan-c207', 'auto-interdits', 'auto-insertion', 'auto-sortie', 'auto-demi-tour', 'auto-arret', 'auto-gauche', 'vitesse-base', 'vitesse-pluie', 'distance-traits'], [
        P('Dès le panneau C207, les règles particulières de l’autoroute s’appliquent.'),
        FIG('scene:insertion-autoroute', 'Sur la bretelle et la voie d’accélération, tu cèdes le passage à ceux qui sont déjà sur l’autoroute.'),
        UL('Interdits : piétons, animaux, vélos et autres véhicules sans moteur, cyclomoteurs et certains petits véhicules à moteur.', 'Voie de gauche : 80 km/h minimum quand la circulation est fluide et la visibilité bonne.', 'Sortie annoncée : gagne la voie de droite.'),
        WARN('Demi-tour et marche arrière : interdits en toutes circonstances, même si tu as raté ta sortie. Continue jusqu’à la suivante. Sinon : 4 points.', 'Interdit absolu'),
        P('La bande d’arrêt d’urgence ne sert qu’en cas de nécessité absolue. Tu dois alors signaler ton véhicule et le faire dégager au plus vite.'),
        KEY('Bretelle : tu cèdes le passage.', '130 km/h, 110 par pluie.', 'Pas de demi-tour ni de marche arrière.', 'Bande d’arrêt d’urgence : urgence seulement.'),
    ])

    # ---------- Questions ----------
    Q('panneaux-formes', 'forme-danger', 'À quelle famille appartient ce panneau ?', [
        G('Danger', 'Triangle, fond blanc, bordure rouge : c’est un panneau de danger.'),
        B('Interdiction', 'Les panneaux d’interdiction sont des disques.'),
        B('Indication', 'Les panneaux d’indication sont des carrés bleus.')], media='sign:a3')
    Q('panneaux-formes', 'forme-obligation', 'Ce panneau est un panneau :', [
        G('D’obligation', 'Disque bleu : c’est une obligation (ici, une vitesse minimale).'),
        B('D’interdiction', 'Un disque bleu sans bordure rouge n’interdit pas : il oblige.'),
        B('D’indication', 'Les panneaux d’indication sont carrés.')], media='sign:b25', trap=True)
    Q('panneaux-formes', 'forme-fin', 'Un disque blanc barré de noir signifie :', [
        G('La fin d’une interdiction', 'Fond blanc, fine bordure noire, barre noire : c’est un panneau de fin.'),
        B('Une interdiction renforcée', 'La barre noire lève l’interdiction, elle ne la renforce pas.'),
        B('Un danger', 'Les dangers sont signalés par des triangles.')], media='sign:b33')
    Q('panneaux-formes', 'forme-indication', 'Ce panneau carré à fond bleu est un panneau :', [
        G('D’indication', 'Carré à fond bleu : c’est une indication.'),
        B('D’obligation', 'Les obligations sont des disques bleus, pas des carrés.'),
        B('De danger', 'Les dangers sont des triangles.')], media='sign:c12')
    Q('panneaux-formes', 'pan-b6', 'Ce disque bleu bordé de rouge, avec une barre, signifie :', [
        G('Stationnement interdit', 'Les panneaux de stationnement sont à fond bleu bordé de rouge : ce sont des interdictions.'),
        B('Stationnement obligatoire', 'La bordure rouge en fait une interdiction.'),
        B('Parking', 'Le parking s’indique par un carré bleu avec un P.')], media='sign:b6a1', d=2, trap=True)
    Q('panneaux-formes', 'forme-interdiction', 'Un disque à bordure rouge est en général un panneau :', [
        G('D’interdiction', 'Forme circulaire et bordure rouge : interdiction.'),
        B('D’obligation', 'Les obligations sont des disques bleus.'),
        B('De danger', 'Les dangers sont des triangles.')])

    Q('panneaux-danger', 'pan-virages', 'Ce panneau annonce :', [
        G('Un virage à droite', 'La courbe part vers la droite : virage à droite (A1a).'),
        B('Un virage à gauche', 'Regarde le sens de la courbe : elle part vers la droite.'),
        B('Une route prioritaire', 'Une route prioritaire est un losange jaune.')], media='sign:a1a')
    Q('panneaux-danger', 'pan-virages', 'Ce panneau annonce :', [
        G('Une succession de virages, le premier à droite', 'C’est l’A1c : le premier virage est à droite.'),
        B('Une succession de virages, le premier à gauche', 'Le dessin commence vers la droite.'),
        B('Une chaussée glissante', 'La chaussée glissante a son propre panneau.')], media='sign:a1c', d=2, trap=True)
    Q('panneaux-danger', 'pan-a2-a3', 'Ce panneau annonce :', [
        G('Une chaussée rétrécie', 'Les deux bords qui se rapprochent : chaussée rétrécie (A3).'),
        B('Un pont', 'Ce panneau ne parle pas de pont.'),
        B('Une route à quatre voies', 'Au contraire, la route devient plus étroite.')], media='sign:a3')
    Q('panneaux-danger', 'pan-a2-a3', 'Ce panneau annonce :', [
        G('Un ralentisseur de type dos-d’âne', 'La bosse noire : ralentisseur dos-d’âne (A2b).'),
        B('Un tunnel', 'Ce n’est pas le dessin d’un tunnel.'),
        B('Une zone de travaux', 'Ce n’est pas un panneau de travaux.')], media='sign:a2b')
    Q('panneaux-danger', 'pan-a13', 'Ce panneau signale :', [
        G('Un endroit fréquenté par les enfants', 'C’est l’A13a : sois prêt à t’arrêter.'),
        B('Un passage pour piétons', 'Le passage pour piétons (A13b) montre une seule silhouette sur des bandes.'),
        B('Une rue interdite aux voitures', 'Une interdiction serait un disque bordé de rouge.')], media='sign:a13a', d=2)
    Q('panneaux-danger', 'pan-a17-a21', 'Ce panneau annonce :', [
        G('Des feux tricolores', 'C’est l’A17 : des feux t’attendent plus loin.'),
        B('Un passage à niveau', 'Le passage à niveau a d’autres panneaux.'),
        B('Une intersection où je suis prioritaire', 'Ce panneau annonce seulement des feux.')], media='sign:a17')
    Q('panneaux-danger', 'pan-a14', 'Ce panneau signale :', [
        G('Un danger, que peut préciser un panonceau', 'C’est l’A14, « autres dangers ».'),
        B('Une interdiction de passer', 'Une interdiction serait un disque.'),
        B('Un contrôle de police', 'Ce n’est pas ce que signifie l’A14.')], media='sign:a14', d=2)
    Q('panneaux-danger', 'pan-a17-a21', 'Ce panneau annonce :', [
        G('Une section où la circulation se fait dans les deux sens', 'C’est l’A18 : attention aux véhicules en face.'),
        B('Une route à sens unique', 'Le sens unique est un carré bleu avec une seule flèche (C12).'),
        B('Une voie réservée aux bus', 'Ce n’est pas ce que signifie ce panneau.')], media='sign:a18', d=2, trap=True)
    Q('panneaux-danger', 'pan-a17-a21', 'Ce panneau signale :', [
        G('Des cyclistes qui peuvent arriver de droite ou de gauche', 'C’est l’A21 : débouché de cyclistes.'),
        B('Une piste cyclable obligatoire', 'Une obligation serait un disque bleu.'),
        B('Une route interdite aux vélos', 'Une interdiction serait un disque à bordure rouge.')], media='sign:a21')

    Q('panneaux-interdiction', 'pan-b0', 'Ce panneau signifie :', [
        G('Circulation interdite à tout véhicule dans les deux sens', 'C’est le B0, disque blanc vide bordé de rouge.'),
        B('Sens interdit', 'Le sens interdit (B1) est un disque rouge avec une barre blanche.'),
        B('Fin de toutes les interdictions', 'La fin des interdictions est un disque blanc barré de noir.')], media='sign:b0', d=2, trap=True)
    Q('panneaux-interdiction', 'pan-b2', 'Ce panneau m’interdit :', [
        G('De tourner à gauche à la prochaine intersection', 'C’est le B2a.'),
        B('D’aller tout droit', 'La flèche barrée tourne à gauche.'),
        B('De dépasser', 'L’interdiction de dépasser montre deux voitures.')], media='sign:b2a')
    Q('panneaux-interdiction', 'pan-b2', 'Ce panneau m’interdit :', [
        G('De faire demi-tour jusqu’à la prochaine intersection', 'C’est le B2c.'),
        B('De tourner à droite', 'La flèche dessine un demi-tour.'),
        B('De stationner', 'Le stationnement interdit est un disque bleu bordé de rouge.')], media='sign:b2c')
    Q('panneaux-interdiction', 'pan-b3', 'À ce panneau, il m’est interdit de dépasser :', [
        G('Les véhicules à moteur, sauf les deux-roues sans side-car', 'C’est exactement ce que vise le B3.'),
        B('Tous les usagers, vélos compris', 'Le B3 ne vise que les véhicules à moteur, et pas les deux-roues sans side-car.'),
        B('Seulement les camions', 'Le B3 vise tous les véhicules à moteur, sauf les deux-roues sans side-car.')], media='sign:b3', d=3, trap=True)
    Q('panneaux-interdiction', 'pan-b6', 'À ce panneau, je peux :', [
        G('M’arrêter pour déposer un passager', 'Le B6a1 interdit le stationnement, pas l’arrêt.'),
        B('Stationner une heure', 'Le stationnement est interdit.'),
        B('Stationner avec les feux de détresse', 'Les feux de détresse ne rendent pas le stationnement autorisé.')], media='sign:b6a1', d=2, trap=True)
    Q('panneaux-interdiction', 'pan-b6', 'Ce panneau m’interdit :', [
        G('L’arrêt et le stationnement', 'La croix (B6d) interdit les deux.'),
        B('Seulement le stationnement', 'Une seule barre (B6a1) : stationnement interdit. La croix : arrêt et stationnement interdits.'),
        B('La circulation', 'Ce panneau concerne l’arrêt et le stationnement.')], media='sign:b6d')
    Q('panneaux-interdiction', 'pan-fin', 'Ce panneau signifie :', [
        G('Fin de toutes les interdictions signalées aux véhicules en mouvement', 'C’est le B31.'),
        B('Fin de la route prioritaire', 'C’est le losange jaune barré (AB7).'),
        B('Interdiction de dépasser', 'Elle se signale avec deux voitures sur un disque bordé de rouge.')], media='sign:b31', d=2)
    Q('panneaux-interdiction', 'pan-fin', 'Ce panneau signifie :', [
        G('Fin de la limitation à 70 km/h', 'C’est le B33 : fin de limitation de vitesse.'),
        B('Vitesse conseillée de 70 km/h', 'Barré de noir, ce panneau met fin à une limitation.'),
        B('Vitesse minimale de 70 km/h', 'Une vitesse minimale s’affiche sur un disque bleu.')], media='sign:b33')
    Q('panneaux-interdiction', 'pan-b3', 'Ce panneau signifie :', [
        G('Fin de l’interdiction de dépasser', 'C’est le B34, qui lève l’interdiction du B3.'),
        B('Interdiction de dépasser', 'L’interdiction est un disque bordé de rouge ; celui-ci est barré de noir.'),
        B('Fin de toutes les interdictions', 'Celui-là (B31) est barré sans dessin.')], media='sign:b34', d=2)

    Q('panneaux-obligation', 'pan-b21', 'Ce panneau m’impose :', [
        G('De contourner l’obstacle par la droite', 'C’est le B21a1.'),
        B('De tourner à droite à la prochaine intersection', 'C’est un autre panneau, avec une flèche qui tourne (B21c1).'),
        B('D’aller tout droit', 'La flèche pointe en diagonale vers la droite.')], media='sign:b21a1', d=2)
    Q('panneaux-obligation', 'pan-b21', 'À la prochaine intersection, ce panneau m’impose :', [
        G('D’aller à droite', 'C’est le B21c1 : direction obligatoire à droite.'),
        B('D’aller à gauche', 'La flèche tourne vers la droite.'),
        B('De céder le passage à droite', 'Ce panneau fixe une direction, pas une priorité.')], media='sign:b21c1')
    Q('panneaux-obligation', 'pan-b25', 'Ce panneau m’impose :', [
        G('De rouler à 30 km/h au minimum', 'Disque bleu avec un nombre : vitesse minimale (B25).'),
        B('De ne pas dépasser 30 km/h', 'La vitesse maximale est un disque à bordure rouge (B14).'),
        B('Une vitesse conseillée de 30 km/h', 'Un disque bleu est une obligation, pas un conseil.')], media='sign:b25', trap=True)
    Q('panneaux-obligation', 'pan-c', 'Ce panneau indique :', [
        G('Un lieu aménagé pour le stationnement', 'C’est le C1a.'),
        B('Un poste de police', 'Le P signifie parking.'),
        B('Un stationnement interdit', 'L’interdiction serait un disque bleu bordé de rouge.')], media='sign:c1a')
    Q('panneaux-obligation', 'pan-c', 'Ce panneau indique :', [
        G('Une circulation à sens unique', 'C’est le C12.'),
        B('L’obligation d’aller tout droit', 'Une obligation serait un disque bleu.'),
        B('Une voie réservée aux bus', 'Ce n’est pas ce que signifie ce panneau.')], media='sign:c12', d=2, trap=True)
    Q('panneaux-obligation', 'pan-c', 'Ce panneau indique :', [
        G('Une impasse', 'C’est le C13a : la route n’a pas d’issue.'),
        B('Une route barrée pour travaux', 'Ce n’est pas un panneau de travaux.'),
        B('Un stop', 'Le stop est octogonal et rouge.')], media='sign:c13a')
    Q('panneaux-obligation', 'pan-c', 'Ce panneau indique :', [
        G('Un passage pour piétons', 'C’est le C20a.'),
        B('Une rue réservée aux piétons', 'Ce panneau signale un passage, pas une rue piétonne.'),
        B('Un arrêt de bus', 'Ce n’est pas un panneau d’arrêt de bus.')], media='sign:c20a')
    Q('panneaux-obligation', 'pan-c207', 'Ce panneau signale :', [
        G('Le début d’une section d’autoroute', 'C’est le C207 : les règles de l’autoroute s’appliquent.'),
        B('Un pont à péage', 'Ce n’est pas ce que signifie ce panneau.'),
        B('La fin de l’autoroute', 'La fin d’autoroute a son propre panneau.')], media='sign:c207')

    Q('marquages', 'ligne-continue', 'Ligne continue au milieu de la route :', [
        G('Je ne la franchis pas et je ne la chevauche pas, sauf exception', 'C’est la règle de la ligne continue.'),
        B('Je peux la chevaucher, tant que je ne la franchis pas', 'Chevaucher est aussi interdit (1 point).'),
        B('Je peux la franchir pour doubler une voiture lente', 'L’exception ne concerne pas les voitures.')], media='scene:ligne-continue', trap=True)
    Q('marquages', 'ligne-continue', 'Je peux chevaucher une ligne continue pour dépasser :', [
        G('Un cycliste', 'C’est l’une des exceptions prévues.'),
        G('Une trottinette électrique', 'Les engins de déplacement personnel motorisés font partie de l’exception.'),
        B('Une voiture lente', 'L’exception ne vise pas les voitures.')], d=3)
    Q('marquages', 'ligne-mixte', 'La ligne discontinue est de mon côté.', [
        G('Je peux franchir pour dépasser, et je dois avoir fini avant la fin de la ligne discontinue', 'C’est la règle de la ligne mixte.'),
        B('Je ne peux jamais la franchir', 'Du côté discontinu, tu peux la franchir.'),
        B('Je peux la franchir à tout moment, même après la fin de la ligne discontinue', 'Ta manœuvre doit être finie avant la fin de la ligne discontinue.')], media='scene:ligne-mixte')
    Q('marquages', 'ligne-mixte', 'Ligne mixte : la ligne continue est de mon côté.', [
        G('Je ne la franchis pas', 'Seul le côté discontinu permet de franchir.'),
        B('Je peux la franchir si la route est dégagée', 'De ton côté, elle est continue : interdit.')], d=2, trap=True)
    Q('marquages', 'points', 'Franchir une ligne continue fait perdre :', [
        B('1 point', '1 point, c’est pour la chevaucher.'),
        G('3 points', 'La franchir : 3 points.'),
        B('6 points', 'C’est moins : 3 points.')], d=2)
    Q('marquages', 'ligne-bau', 'La ligne de la bande d’arrêt d’urgence peut être franchie :', [
        G('Seulement en cas de nécessité absolue', 'C’est la règle.'),
        B('Pour doubler par la droite dans un bouchon', 'C’est interdit.'),
        B('Pour atteindre la sortie plus vite', 'C’est interdit.')], trap=True)

    Q('feux-agents', 'feu-rouge', 'Feu rouge : pas de ligne d’arrêt, mais un passage piéton avant le feu. Je m’arrête :', [
        G('Avant le passage piéton', 'Sans ligne d’arrêt, tu t’arrêtes avant le passage piéton qui précède le feu.'),
        B('Au niveau du feu, sur le passage piéton', 'Tu bloquerais le passage des piétons.'),
        B('Où je veux, si personne ne traverse', 'La règle fixe l’endroit de l’arrêt.')], media='sign:feu-rouge', d=2)
    Q('feux-agents', 'feu-jaune', 'Le feu passe au jaune fixe. Je suis encore loin et je peux freiner sans danger.', [
        G('Je m’arrête', 'Le jaune fixe impose l’arrêt quand tu peux t’arrêter en sécurité.'),
        B('J’accélère pour passer avant le rouge', 'Le jaune fixe impose l’arrêt.')], media='sign:feu-jaune', trap=True)
    Q('feux-agents', 'feu-jaune', 'Le feu passe au jaune au moment où j’arrive dessus : freiner serait dangereux.', [
        G('Je passe prudemment', 'C’est l’exception prévue : l’arrêt ne peut plus se faire en sécurité.'),
        B('Je pile quoi qu’il arrive', 'La règle prévoit cette exception, pour éviter un freinage dangereux.')], d=2)
    Q('feux-agents', 'feu-jaune-clignotant', 'Feu jaune clignotant à une intersection :', [
        G('Je peux passer avec prudence, en respectant les priorités', 'Il signale un danger ; les règles de priorité s’appliquent.'),
        B('Je dois m’arrêter comme au rouge', 'Le jaune clignotant autorise le passage.'),
        B('Je suis prioritaire', 'Il ne donne aucune priorité.')], media='sign:feu-jaune-clignotant', trap=True)
    Q('feux-agents', 'feu-vert', 'Feu vert, mais le carrefour est encombré : si j’avance, je resterai bloqué au milieu.', [
        G('J’attends avant le carrefour', 'Tu ne t’engages pas si tu risques d’y être immobilisé.'),
        B('J’avance : le vert m’y autorise', 'Le vert autorise le passage, pas de bloquer le carrefour.')], media='sign:feu-vert', trap=True)
    Q('feux-agents', 'agents', 'Un agent me fait signe de passer alors que le feu est rouge.', [
        G('Je passe : l’agent prime sur le feu', 'Les indications des agents priment sur les feux et les panneaux.'),
        B('Je reste arrêté : le feu rouge prime', 'C’est l’inverse : l’agent l’emporte.')], d=2)
    Q('feux-agents', 'feu-rouge', 'Feu rouge clignotant :', [
        G('Arrêt absolu', 'Rouge fixe ou clignotant : arrêt absolu.'),
        B('Prudence, je peux passer', 'Ça, c’est le jaune clignotant.')], d=2, trap=True)

    Q('placement', 'bord-droit', 'En marche normale, je place mon véhicule :', [
        G('Près du bord droit de la chaussée', 'C’est la règle en marche normale.'),
        B('Au milieu de la chaussée', 'Tu dois te tenir près du bord droit.'),
        B('Contre la ligne médiane', 'Tu dois te tenir près du bord droit.')])
    Q('placement', 'avertir', 'Je vais ralentir pour tourner. Je dois :', [
        G('Avertir les autres usagers de mon intention', 'Avant de changer de direction ou de ralentir, tu avertis.'),
        B('Tourner d’abord, avertir ensuite', 'L’avertissement vient avant la manœuvre.'),
        B('Avertir seulement si quelqu’un me suit', 'L’obligation ne dépend pas de la présence d’un suiveur.')], trap=True)
    Q('placement', 'avertir', 'Je repars après un stationnement.', [
        G('J’avertis avant de reprendre ma place dans la circulation', 'C’est l’un des cas où avertir est obligatoire.'),
        B('Je pars vite pour profiter d’un trou', 'Tu dois d’abord avertir de ton intention.')])
    Q('placement', 'gauche-placement', 'Pour tourner à gauche sur une route à double sens :', [
        G('Je serre à gauche, sans dépasser l’axe médian', 'C’est la règle pour quitter une route par la gauche.'),
        B('Je reste à droite et je coupe toute la route', 'Tu dois serrer à gauche.'),
        B('Je me place sur la voie de gauche, en sens inverse', 'Tu ne dois pas dépasser l’axe médian.')], d=2)
    Q('placement', 'giratoire-voies', 'Giratoire à deux voies : je prends une sortie située sur ma gauche par rapport à mon entrée.', [
        G('Je peux serrer à gauche, en signalant chaque changement de voie', 'C’est permis dans un giratoire à plusieurs voies.'),
        B('Je dois rester tout à droite', 'Pour une sortie à gauche, tu peux serrer à gauche.')], d=3)

    Q('depassement', 'depasser-gauche', 'Je dépasse normalement :', [
        G('Par la gauche', 'Les dépassements s’effectuent à gauche.'),
        B('Par la droite', 'Seulement dans des cas précis.'),
        B('Du côté où il y a le plus de place', 'La règle fixe le côté : la gauche.')], media='scene:depassement')
    Q('depassement', 'depasser-gauche', 'La voiture devant moi a signalé qu’elle tourne à gauche et s’est décalée. Je la dépasse :', [
        G('Par la droite', 'C’est l’exception prévue pour un véhicule qui tourne à gauche.'),
        B('Par la gauche, en accélérant', 'Tu la croiserais au moment où elle tourne.')], d=2, trap=True)
    Q('depassement', 'depasser-conditions', 'Avant de dépasser, je dois être sûr :', [
        G('De pouvoir reprendre ma place sans gêner', 'C’est une condition du dépassement.'),
        G('De ne pas être moi-même sur le point d’être dépassé', 'C’est une condition du dépassement.'),
        B('Que le véhicule dépassé roule à moins de 50 km/h', 'La loi ne fixe pas de vitesse : le dépassement doit seulement être assez bref.')], d=2)
    Q('depassement', 'depasser-interdit', 'Route à double sens, dans un virage sans visibilité :', [
        G('Je ne dépasse pas', 'Sans visibilité suffisante vers l’avant, le dépassement est interdit.'),
        B('Je dépasse vite pour limiter le danger', 'C’est interdit.')])
    Q('depassement', 'depasser-interdit', 'J’arrive à une intersection où les autres ont un stop. Je peux dépasser une voiture :', [
        G('Oui, car j’y suis prioritaire', 'Exception : tu abordes une intersection où les autres doivent te céder le passage.'),
        B('Non, jamais à une intersection', 'Il existe des exceptions, dont celle-ci.')], d=3, trap=True)
    Q('depassement', 'etre-depasse', 'Une voiture va me dépasser. Je dois :', [
        G('Serrer à droite sans accélérer', 'C’est la règle quand on va être dépassé.'),
        B('Accélérer pour ne pas la gêner', 'Il ne faut surtout pas accélérer.'),
        B('Freiner fort', 'Un freinage brusque est dangereux ; serre à droite.')])
    Q('depassement', 'depasser-pn', 'Passage à niveau sans barrières ni demi-barrières :', [
        G('Le dépassement y est interdit', 'C’est la règle.'),
        B('Je peux dépasser si aucun train n’est visible', 'Le dépassement y est interdit, quoi qu’il arrive.')], d=2)
    Q('depassement', 'croisement', 'Les croisements se font :', [
        G('À droite', 'Chacun serre à droite autant que possible.'),
        B('À gauche', 'En France, on croise par la droite.')])

    Q('stationnement', 'arret-def', 'Je m’immobilise deux minutes pour déposer un ami, en restant au volant. C’est :', [
        G('Un arrêt', 'Immobilisation momentanée pour faire descendre quelqu’un, conducteur aux commandes.'),
        B('Un stationnement', 'Tant que tu restes aux commandes juste le temps de déposer, c’est un arrêt.')])
    Q('stationnement', 'arret-def', 'Je laisse ma voiture pour faire une course. C’est :', [
        G('Un stationnement', 'Tu n’es plus aux commandes : c’est un stationnement.'),
        B('Un arrêt', 'L’arrêt suppose de rester aux commandes ou à proximité, juste le temps de faire monter, descendre, charger ou décharger.')], trap=True)
    Q('stationnement', 'stat-tres-genant', 'Stationner sur un passage piéton est :', [
        G('Très gênant : amende de 4e classe', 'Soit 135 € d’amende forfaitaire.'),
        B('Seulement gênant', 'Sur un passage piéton, c’est très gênant.'),
        B('Autorisé moins de 5 minutes', 'Aucune durée ne le rend autorisé.')], media='scene:stationnement-passage')
    Q('stationnement', 'stat-tres-genant', 'Je stationne à 3 m avant un passage piéton, hors place marquée. C’est :', [
        G('Très gênant', 'À moins de 5 m en amont d’un passage piéton : très gênant.'),
        B('Autorisé', 'C’est interdit : moins de 5 m avant le passage.'),
        B('Gênant seulement la nuit', 'C’est très gênant, de jour comme de nuit.')], d=3)
    Q('stationnement', 'stat-dangereux', 'Je stationne juste après un virage, sans visibilité. C’est :', [
        G('Dangereux : amende de 4e classe et 3 points', 'C’est un stationnement dangereux.'),
        B('Seulement gênant', 'Sans visibilité près d’un virage, c’est dangereux.'),
        B('Autorisé hors agglomération', 'C’est dangereux partout.')], d=2)
    Q('stationnement', 'stat-abusif', 'Une voiture reste garée au même endroit de la rue plus de 7 jours de suite :', [
        G('C’est un stationnement abusif', 'Au-delà de 7 jours, le stationnement est abusif.'),
        B('C’est autorisé sans limite', 'La loi fixe une limite.')])
    Q('stationnement', 'amendes', 'Une amende forfaitaire de 4e classe coûte :', [
        G('135 €', 'C’est le montant normal en 4e classe.'),
        B('35 €', '35 €, c’est la 2e classe.'),
        B('68 €', '68 €, c’est la 3e classe.')], d=2)
    Q('stationnement', 'amendes', 'Je paie rapidement une amende de 4e classe (amende minorée). Je paie :', [
        G('90 €', 'L’amende minorée de 4e classe est de 90 €.'),
        B('135 €', '135 €, c’est le montant normal.'),
        B('45 €', '45 €, c’est la minorée de 3e classe.')], d=3)

    Q('autoroute', 'auto-insertion', 'Sur la bretelle d’entrée de l’autoroute :', [
        G('Je cède le passage aux véhicules déjà sur l’autoroute', 'C’est la règle de la bretelle.'),
        B('Je suis prioritaire : ils doivent me laisser entrer', 'C’est l’inverse.'),
        B('Je m’arrête obligatoirement au bout de la voie', 'Rien ne t’oblige à t’arrêter : tu dois céder le passage.')], media='scene:insertion-autoroute', trap=True)
    Q('autoroute', 'auto-demi-tour', 'J’ai raté ma sortie sur autoroute.', [
        G('Je continue jusqu’à la sortie suivante', 'Demi-tour et marche arrière sont interdits en toutes circonstances.'),
        B('Je recule sur la bande d’arrêt d’urgence', 'La marche arrière est interdite : 4 points.'),
        B('Je fais demi-tour par une interruption du terre-plein', 'Le demi-tour est interdit, même ainsi.')], trap=True)
    Q('autoroute', 'auto-demi-tour', 'Un demi-tour sur autoroute fait perdre :', [
        B('1 point', 'C’est plus : 4 points.'),
        B('2 points', 'C’est plus : 4 points.'),
        G('4 points', 'Demi-tour ou marche arrière sur autoroute : 4 points.')], d=2)
    Q('autoroute', 'auto-arret', 'Sur la bande d’arrêt d’urgence, je peux m’arrêter :', [
        G('Seulement en cas de nécessité absolue', 'C’est la règle.'),
        B('Pour téléphoner', 'Ce n’est pas une nécessité absolue.'),
        B('Pour faire une pause', 'Pour une pause, utilise une aire.')])
    Q('autoroute', 'auto-gauche', 'Autoroute, circulation fluide, bonne visibilité. Sur la voie la plus à gauche, je roule au moins à :', [
        G('80 km/h', 'C’est la vitesse minimale sur la voie de gauche dans ces conditions.'),
        B('60 km/h', 'C’est plus : 80 km/h.'),
        B('110 km/h', 'La règle fixe 80 km/h minimum.')], d=2)
    Q('autoroute', 'auto-interdits', 'Sont interdits sur autoroute :', [
        G('Les piétons', 'Ils sont interdits.'),
        G('Les vélos', 'Ce sont des véhicules sans moteur : interdits.'),
        B('Les motos', 'Les motos ne font pas partie des véhicules interdits.')], d=2)
    Q('autoroute', 'auto-sortie', 'Une sortie est annoncée et je veux la prendre :', [
        G('Je gagne la voie de droite dès qu’elle est annoncée', 'C’est la règle.'),
        B('Je reste à gauche et je coupe au dernier moment', 'Tu dois gagner la voie de droite dès l’annonce.')])
