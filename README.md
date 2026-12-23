# SenseAtlas 4.1

Atlas francophone de psychologie expérimentale, de psychophysique et de neurosciences sensorielles. Le volume 04 réunit 76 fiches et 334 références distinctes. Les quatre nouvelles fiches traitent de la mémoire du cadrage, de la profondeur de champ, des potentiels évoqués olfactifs et de la variabilité de l’effet McGurk.

![Interface de lecture de SenseAtlas](preview.webp)

Le thème sombre est activé à la première ouverture de cette édition. Le bouton soleil ou lune mémorise ensuite le thème choisi. Dans la liste et les fiches, chaque couleur est associée à un pictogramme et au nom de la modalité. Les motifs de points sont décoratifs. Ils ne représentent aucune mesure expérimentale.

Les polices Oxanium et Space Grotesk sont embarquées pour le fonctionnement hors connexion. Leurs licences figurent dans [FONTS.txt](FONTS.txt).

## Utilisation

Ouvrir index.html après extraction de l’archive complète. Un hébergement HTTPS ou localhost permet également la mise en cache hors connexion. Attendre la mention « Atlas disponible hors connexion » dans le pied de page. Le bouton Installer apparaît si le navigateur propose l’installation. Sur iOS, utiliser le menu de partage pour ajouter la page à l’écran d’accueil. Les articles externes nécessitent une connexion.

La recherche combine texte, auteurs, DOI, PMID, sens, dimension et édition. Les fiches s’ouvrent directement par leur numéro dans le lien, par exemple `#7`. La comparaison accepte jusqu’à trois fiches. La chronologie utilise l’année de la référence principale. La bibliographie et le fichier RIS suivent les filtres actifs ou la sélection du comparateur.

## Ateliers

- **BrainTime** situe 14 mesures avec leurs sources, unités et conditions. Le curseur modifie la borne supérieure de l’échelle. Les observations proviennent de tâches distinctes.
- **Perceptarium** rassemble dix démonstrations. Sélectionner une tâche, lire la consigne et choisir un essai libre ou une série. Le lien dans la barre d’adresse permet de partager la tâche, par exemple `#atelier-1-7` pour la mémoire du cadre.
- **Replicability** distingue une réplication préenregistrée de cinq rapprochements méthodologiques, tests de généralisation ou lectures critiques.
- **ScienceTree** organise les fiches en dix branches thématiques. L’ordre chronologique ne permet pas de déduire une influence directe entre publications.
- **OpenExperiment** permet de télécharger le HTML autonome de chaque démonstration et ses paramètres en JSON. Le fichier HTML fonctionne seul. Les propositions de protocoles passent par les issues GitHub.

## Données et interprétation

Les réponses restent dans l’onglet et sont perdues au rechargement. Exporter le CSV avant de quitter. Les favoris, le thème et le comparateur utilisent le stockage local si disponible. Les séries présentent chaque condition une fois par bloc, dans un ordre aléatoire, pour un ou trois blocs. « Arrêter » interrompt l’essai sans le compter. La condition reste à présenter. « Terminer la série » abandonne les essais restants et conserve les réponses enregistrées. Les réglages et la progression sont conservés au changement d’atelier dans le même onglet. Pour les tâches auditives, le bouton « Tester le son » permet de vérifier la sortie avant de commencer.

Chaque ligne du CSV contient la fiche, le numéro d’essai, la série (0 en mode libre), le paramètre manipulé, le stimulus ou la cible, la réponse, l’indicateur du bilan, le délai de réponse en ms et la version. Le délai démarre quand les choix sont disponibles. Pour le suivi multiple, il se termine à la validation du choix. Les indices des objets commencent à 0, les positions de la grille à 1. Les listes sont séparées par un trait de soulignement.

| Tâche | Indicateur valant 1 |
| --- | --- |
| Vision périphérique | Lettre médiane identifiée |
| Mémoire du cadre | Vue identique jugée plus serrée |
| Silence dans le bruit | Interruption rapportée |
| Simultanéité | Réponse « Ensemble » |
| Double flash | Deux flashs rapportés |
| Changement | Case correcte |
| Flux auditifs | Deux flux rapportés |
| Bouba et Kiki | Bouba avec la forme ronde ou Kiki avec la forme anguleuse |
| Objets en mouvement | Ensemble exact des cibles |
| Contraste | Orientation correcte |

Depuis la version 4.1.2, l’indicateur de Bouba et Kiki code l’association typique de chaque mot. Pour les anciens exports, recalculer cet indicateur à partir de mot et reponse. La valeur 1 correspond aux couples Bouba / ronde et Kiki / anguleuse, indépendamment du côté affiché.

Pour le cadrage, le stimulus code le rapport de zoom du test au premier dessin, la position horizontale de la maison et la teinte du toit. Un rapport différent de 1 laisse l’indicateur vide. Le bilan ne porte que sur les vues identiques. Chaque bloc de trois essais présente les trois rapports (0,84, 1 et 1,16) dans un ordre aléatoire. Sur trois blocs, chaque rapport est associé une fois à chaque zoom initial. En essai libre, le rapport est tiré au hasard avec une probabilité de 50 % pour le cadrage identique.

Les démonstrations sont des adaptations pédagogiques. L’affichage, la synchronisation audiovisuelle et les niveaux physiques des signaux ne sont pas calibrés. Le corpus résulte d’une sélection narrative, principalement à partir des résumés PubMed. Les lectures complémentaires ne sont pas toutes des réplications. Vérifier les métadonnées importées avant citation.

## Vérification

Exécuter `node check.cjs` pour contrôler les identifiants, les liens entre modules et les références. Lors d’une mise à jour des fichiers déployés, modifier la version du cache dans sw.js.
