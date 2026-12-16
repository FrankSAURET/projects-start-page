# À faire

1. ⬜ Refaire les captures d’écran du readme (nouvelle mise en page) avant publication.

# v0.1.0.13

1. ✅ Déplacer une carte tout juste désépinglée ne la réépingle plus : l’ordre périmé est refusé (remarque de relecture de la PR 3).
2. ✅ Branches des PR 2 et 3 à jour : épinglés toujours affichés (2 et 3), numérotation continue et ordre périmé (3).

# v0.1.0.12

1. ✅ Un épinglé ne sort plus de l’affichage : `recent.hideMissing` ne masque plus que les projets non épinglés (avant, un lecteur absent faisait disparaître la carte).
2. ✅ `pinnedUris` et `movePinTo` n’ont plus à tenir compte d’épinglés masqués : paramètre `hideMissing` retiré.
3. ℹ️ Ancienneté : déjà couverte, les épinglés sont enregistrés par l’extension et réinjectés quand VS Code les oublie (`buildProjectViews`).
4. ℹ️ Reporté sur les branches des PR au lot 13.

# v0.1.0.11

1. ✅ Numérotation des cartes continue d’une page à l’autre, au lieu de repartir à 1.
2. ✅ Touches `1` à `9` : ouvrent la carte portant ce numéro, depuis n’importe quelle page (avant : les neuf premières de la page affichée).
3. ℹ️ Reporté sur la branche de la PR 3 au lot 13.

# v0.1.0.10

1. ✅ Remarques de relecture des PR 1 et 2 traitées, reportées sur les trois branches.
2. ✅ Les deux filtres sortent de la liste de tri : deux boutons à bascule à côté. `showPicker()` est interdit dans une webview (origine croisée), les flèches de la liste étaient donc mortes au clavier.
3. ✅ Boutons de la carte active accessibles avec `Tab` ; `Entrée` et `Espace` actionnent le bouton au lieu d’ouvrir le projet.
4. ✅ Fenêtres ouvertes : fichier renouvelé toutes les 30 s, périmé après 2 min (plantage, numéro de processus réattribué). La page n’est mise à jour que si l’ensemble change.
5. ✅ Contraste d’au moins 4,5:1 sur toute couleur `iconBackground` ; repli noir ou blanc sur les tons moyens.
6. ✅ Disposition selon la largeur du conteneur (`@container`) et non de la fenêtre ; grille vide masquée.
7. ✅ État « Ouvert » lu par les lecteurs d’écran dans l’arborescence ; `lang` = `en` sans traduction chargée ; titre d’onglet traduit.
8. ℹ️ Une fenêtre qui tourne encore avec une version précédente ne renouvelle pas son fichier : la recharger.

# v0.1.0.9

1. ✅ Numéro saisissable sur toutes les cartes : sur un projet non épinglé, la position l’épingle à cet endroit (avant, le clic ouvrait le projet).
2. ✅ Le rang saisi ne compte plus les épinglés masqués par `recent.hideMissing` ; ils gardent leur place.

# v0.1.0.8

1. ✅ Position d’un épinglé saisie directement : clic sur le numéro de la carte ou touche `N`. Les autres se décalent (`movePinTo`) ; hors limites = premier ou dernier.
2. ℹ️ Le nombre saisi est le rang parmi tous les épinglés, pas le numéro affiché dans la page.

# v0.1.0.7

1. ✅ Ordre personnalisé des épinglés (`pinOrder`) : flèches sur les cartes ou `Alt` + `Maj` + flèche gauche/droite. Prioritaire sur le tri, effacé au désépinglage.
2. ✅ Toutes les cartes sont numérotées, plus seulement les neuf premières.

# v0.1.0.6

1. ✅ Bouton « maison » tout à gauche de la barre d’état (`src/statusBarButton.ts`), masquable par `statusBar.show` (`true` par défaut).
2. ℹ️ Seul l’indicateur distant de VS Code reste avant lui : sa priorité est infinie, hors de portée d’une extension.
3. ℹ️ Menu Aide impossible : VS Code ne l’ouvre pas aux extensions (vérifié dans la 1.151.0).

# v0.1.0.5

1. ✅ Paramètres `recent.hideMissing` et `recent.pinnedOnly` (`false` par défaut, portée utilisateur), basculables depuis la liste de tri (groupe « Filtre », cases ☐/☑). Un introuvable épinglé est masqué aussi.
2. ✅ Changer un filtre met à jour les cartes sans recharger la page.
3. ✅ Liste de tri fermée : les flèches l’ouvrent, pour ne pas basculer un filtre au passage.

# v0.1.0.4

1. ✅ Paramètre `iconBackground` : fond des icônes des cartes, `#ffffff` par défaut, `auto` pour la couleur du thème. Le texte et le dossier par défaut passent en sombre ou en clair selon ce fond (`src/iconBackground.ts`).

# v0.1.0.3

1. ✅ Paramètres `layout.marginLeft` et `layout.marginRight` (`auto` par défaut ; px ou %, plafonnés à 40 % de la fenêtre). Les deux définies : `layout.maxWidth` est ignoré.
2. ✅ `layout.maxWidth` revient à 1280 px par défaut (marges d’origine).
3. ✅ `grid.rows` : 7 lignes par défaut.
4. ℹ️ Réglages personnels de Frank : marges de 70 px, 5 lignes.

# v0.1.0.2

1. ✅ Lancement lent : activation `*` au lieu de `onStartupFinished`, qui attendait toutes les extensions prioritaires (2 à 23 s de plus relevées dans les journaux). Rendu de la page mesuré à environ 80 ms, hors de cause.
2. ✅ Page rechargée seulement quand elle redevient visible, plus à chaque changement de focus.
3. ℹ️ Construction du `.vsix` : `vsce` exige `--allow-star-activation`.

# v0.1.0.1

1. ✅ Colonne « Projets » : 333 px au lieu de 499 (2/3), bornée à 26,67 % de la page.
2. ✅ Largeur maximale 1732 px : marges de 70 px sur un éditeur plein écran en 1920, toujours calculées selon la fenêtre.
3. ✅ 5 lignes de projets par défaut, étirées sur la hauteur de l’arborescence (`layout.recentAlign` = `fill`).
4. ✅ Bouton punaise sur chaque carte.
5. ✅ Projets ouverts en surbrillance, grille et arborescence (`src/openWindows.ts` : un fichier par fenêtre dans le stockage global, surveillé).
6. ℹ️ `extensionKind` passe à `ui` d’abord : sans cela, les fenêtres distantes ne signalent pas leur projet.
