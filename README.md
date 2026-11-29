# Mes classes

Application web installable (PWA) pour enseignants : établissements, classes, élèves, notes. Données enregistrées dans le téléphone (IndexedDB) avec sauvegarde en fichier.

## Mettre en ligne
1. GitHub : créer un dépôt, déposer tout le contenu de ce dossier à la racine.
2. Vercel : « Add New Project » → choisir le dépôt → Deploy (aucun réglage).
3. Sur le téléphone : ouvrir le lien dans Chrome → menu ⋮ → « Installer l'application ».

## Structure
- `index.html` : page unique · `css/style.css` : style · `js/app.js` : écrans · `js/storage.js` : enregistrement (seul fichier à changer pour Telegram puis cloud) · `vendor/` : SheetJS local · `sw.js` : fonctionnement hors ligne.
- Après chaque modification des fichiers, changer `V` dans `sw.js` (v2, v3…) pour que les téléphones se mettent à jour.
