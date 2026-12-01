# Feu vert

Appli de révision du code de la route (examen théorique, permis B), installable sur iPhone et Android.

- **Cours** : un parcours ordonné de 47 leçons sur les 10 thèmes officiels, illustrées, chacune validée par un quiz.
- **Questions** : réponses A à D, une ou plusieurs bonnes réponses, explication pour chaque proposition, règle et source datée.
- **Carnet d'erreurs** : chaque erreur revient le lendemain, puis après 3, 7, 14 et 30 jours.
- **Examens blancs** : 40 questions, 20 secondes par question, réussite à 35, correction complète à la fin.
- **Statistiques** : préparation estimée, maîtrise par thème, activité, série de jours.
- **Hors connexion** et **sans compte** : la progression reste sur le téléphone (sauvegarde exportable).

## Installer sur iPhone

Ouvrir le lien dans Safari → bouton Partager → « Sur l'écran d'accueil » → « Ajouter ».

## Contenu vérifié

Le contenu est écrit dans `tools/content.py` et `tools/content_etape1.py` à `content_etape4.py` (plan du parcours : `tools/PLAN.md`). Chaque question renvoie à une règle, et chaque règle à une source officielle consultée à une date donnée (Service-Public.fr, Légifrance, Sécurité routière). `python3 tools/build.py` contrôle tout le contenu, puis génère `data/content.json` et `sw.js`.

Les questions sont originales : ce ne sont pas les questions officielles de l'examen. Les séries proposées sont des simulations.

## Pas encore disponible

- Notifications de rappel (sur iPhone, elles demandent un serveur d'envoi).
- Vraies vidéos de circulation : les situations sont dessinées.
- Deux leçons du programme : voyants du tableau de bord, airbags et appuie-têtes (en attente d'une source officielle vérifiable).
- Banque de questions complète : elle grandit thème par thème.
