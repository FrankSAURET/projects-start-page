# Historique des modifications

## 0.2.0 (prochaine publication)

### Nouveauté

- Extension traduisible : page d’accueil, menus, boîtes de saisie, commandes et paramètres suivent la langue d’affichage de VS Code. L’anglais reste la langue par défaut.
- Traduction française complète de l’interface et du fichier readme.
- Bouton punaise sur chaque carte pour épingler ou désépingler le projet en un clic.
- Les projets ouverts dans une fenêtre de VS Code sont en surbrillance, dans la grille et dans l’arborescence, et annoncés aux lecteurs d’écran. La page se met à jour quand une fenêtre s’ouvre ou se ferme, et en deux minutes environ après un plantage.
- Nouveaux paramètres `layout.marginLeft` et `layout.marginRight` : marges gauche et droite de la page, en pixels ou en pourcentage. Par défaut (`auto`), la page reste centrée comme avant.
- Nouvelle valeur `fill` (par défaut) de `layout.recentAlign` : les cartes s’étirent sur la hauteur du dossier de projets.
- Nouveau paramètre `iconBackground` : couleur sous les icônes des cartes. Blanc par défaut, pour que les icônes sombres restent visibles ; `auto` rétablit la couleur du thème.
- Deux boutons de filtre à côté de la liste de tri des projets récents : « Masquer les introuvables » et « Épinglés seulement ». Ils correspondent aux nouveaux paramètres `recent.hideMissing` et `recent.pinnedOnly`, désactivés par défaut. Un projet épinglé reste toujours affiché, même si son dossier est introuvable (lecteur débranché, par exemple) ou s’il n’a pas été ouvert depuis longtemps.
- Bouton « maison » à gauche de la barre d’état : ouvre la page d’accueil à tout moment, même avec un projet ouvert. Le nouveau paramètre `statusBar.show` permet de le masquer.
- Projets épinglés réorganisables, avec les flèches de chaque carte ou `Alt` + `Maj` + flèche gauche ou droite. Un clic sur le numéro de la carte (ou la touche `N`) permet de saisir directement la nouvelle position ; les autres projets se décalent, et un projet non épinglé le devient. L’ordre choisi est conservé et passe avant le tri.

### Modification

- Toutes les cartes sont numérotées, en continu d’une page à l’autre ; les touches 1 à 9 ouvrent les cartes portant ces numéros, depuis n’importe quelle page.
- Colonne du dossier de projets réduite d’un tiers ; la place gagnée revient aux cartes.
- La grille affiche sept lignes de projets par défaut. La valeur `auto` de `grid.rows` rétablit l’ancien comportement.
- Dans une fenêtre distante (SSH, WSL, conteneur), l’extension s’exécute sur votre machine et non plus sur l’hôte distant.
- Les boutons de la carte active sont accessibles avec `Tab` et `Entrée` ou `Espace`.

### Correction

- La page passe sur une seule colonne selon sa largeur réelle, et non plus celle de la fenêtre : de grandes marges n’écrasent plus les cartes.
- La page d’accueil s’affiche plus tôt au lancement : elle n’attend plus le démarrage de toutes les autres extensions.
- La page ne se recharge plus à chaque fois qu’elle prend ou perd le focus.
- Les paramètres de largeur et de hauteur de la page n’affichent plus d’erreur pour des tailles valides comme `1280px` ou `90%`.

## 0.1.0

Première version.

- Page d’accueil affichée au démarrage de VS Code sans dossier ouvert.
- Dossier de projets sous forme d’arborescence : les groupes se déplient, les projets s’ouvrent en un clic et les sous-dossiers sont chargés à la demande.
- Projets récents dans une grille qui s’adapte à la hauteur du dossier de projets, avec recherche, tri, épingles, notes, couleurs et icônes personnalisées.
- Navigation au clavier : 1-9 pour ouvrir, flèches pour se déplacer, / pour rechercher.
- Les projets distants, WSL et multi-racines sont rouverts comme auparavant.
- Paramètres de la grille, de la largeur et de la hauteur de la page (px ou %), du texte d’en-tête et des options d’ouverture dans une nouvelle fenêtre.
