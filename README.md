# Carnet du prof
Application web installable (PWA) pour enseignants du Mali. Données gardées dans le téléphone (IndexedDB), sauvegarde en fichier.

## Mettre en ligne
GitHub : déposer tout le contenu de ce dossier à la racine du dépôt. Vercel : « Add New Project », choisir le dépôt, Deploy.

## Fichiers
- `css/variables.css` : toutes les valeurs de style · `css/style.css` : composants
- `js/etat.js` : données · `js/ui.js` : pièces communes · `js/storage.js` : enregistrement
- `js/ecrans/` : un fichier par écran · `js/app.js` : navigation
- `sw.js` : hors ligne. La version en ligne passe toujours en premier ; changer `V` à chaque mise à jour reste conseillé

## Si une page ne se met pas à jour
Vérifier sur GitHub que les fichiers sont à la **racine** du dépôt (pas dans un sous-dossier `carnet-prof/`), puis rouvrir l’appli deux fois.

## À chaque mise à jour
Changer le numéro de version à 3 endroits : `VERSION` dans `js/app.js`, `V` dans `sw.js`, et les `?v=` dans `index.html`. Le numéro s'affiche au démarrage et dans Plus > Réglages.

## Code PIN
Plus > Réglages > Sécurité. Le code (haché) est gardé dans le téléphone ; les données ne sont pas chiffrées.
