# Auto Monitor

Application web (100 % statique, aucun build) pour monitorer et comparer des caractéristiques automobile :

- sélection ultra-simple façon tableau (Marque, Modèle, Version, Génération, Année Min, Année Max)
- bouton **OK** grisé par défaut, actif dès que **Marque** et **Modèle** sont renseignés (les autres champs sont facultatifs)
- à l'appui sur **OK**, recherche des versions correspondantes et proposition d'une liste cliquable
- fiche véhicule : **0-100 km/h, 1000 m DA, poids, longueur, largeur** (+ puissance), équipements, cote actuelle et courbe de tendance sur 5 ans, liens de recherche d'annonces (Le Bon Coin, AutoScout24, Cars in Cars Out)
- comparaison côte à côte de 2 à 3 versions (bouton « Comparer » sur chaque version)

## Lancement

L'application fonctionne connectée à Internet. Lancer un serveur statique à la racine du projet :

```bash
cd auto-monitor
python3 -m http.server 8000
```

puis ouvrir http://localhost:8000

## Structure

```
auto-monitor/
├── index.html          # page unique
├── styles.css          # mise en page
├── app.js              # logique (filtres, fiche, courbe de cote, comparaison, liens annonces)
└── data/
    └── vehicules.js    # base de données des versions (à enrichir / remplacer par une API)
```

## Enrichir la base

Chaque entrée de `data/vehicules.js` contient : `marque`, `modele`, `version`, `generation`, `anneeMin`, `anneeMax`, `caracteristiques` (0-100 km/h, 1000 m DA, poids, longueur, largeur, puissance), `equipements`, `coteActuelle` et `historiqueCote` (points annuels sur 5 ans pour la courbe de tendance).

Pour brancher une source en ligne (API de cotes, scraping d'annonces), remplacer le chargement de `data/vehicules.js` par un `fetch()` vers l'API dans `app.js` (`lancerRecherche`).
