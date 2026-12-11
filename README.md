# RestoGo — Gestion des commandes d'un restaurant

React + Vite · Redux Toolkit · Axios · React Router · json-server

## Installation
```bash
npm install
npm start        # lance json-server (port 3001) + Vite (port 5173)
```
Ou séparément : `npm run api` puis `npm run dev`.

## Fonctionnalités
- **Carte** : CRUD des plats, recherche, filtre par catégorie, marquer épuisé
- **Salle** : gestion des tables (ajout/suppression), état libre/occupée
- **Commande** : sélection des plats par table, quantités, remarques (useReducer)
- **Cuisine** : commandes en cours, passage à « prêt », rafraîchissement auto (setInterval)
- **Addition** : total, encaissement, libération de la table (thunk `closeOrder`)
- **Rapport** : recette du jour, ticket moyen, plats les plus vendus

## Structure
`src/api` (instance Axios) · `src/app/store.js` · `src/features/{dishes,tables,orders}` (slices + thunks) · `src/components` · `src/pages` · `src/hooks` (useInterval, useLoadAll)
