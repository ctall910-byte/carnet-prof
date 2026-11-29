# Carnet du prof
Application web installable (PWA) pour enseignants du Mali. Données gardées dans le téléphone (IndexedDB), sauvegarde en fichier.

## Mettre en ligne
GitHub : déposer tout le contenu de ce dossier à la racine du dépôt. Vercel : « Add New Project », choisir le dépôt, Deploy.

## Fichiers
- `css/variables.css` : toutes les valeurs de style · `css/style.css` : composants
- `js/etat.js` : données · `js/ui.js` : pièces communes · `js/storage.js` : enregistrement
- `js/ecrans/` : un fichier par écran · `js/app.js` : navigation
- `sw.js` : hors ligne (changer `V` à chaque mise à jour)
