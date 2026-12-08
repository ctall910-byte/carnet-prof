# TeachNote
Application web installable (PWA) et APK Android pour enseignants : classes, appel, notes, cahier de texte, cours faits et paiements. Données gardées dans le téléphone (IndexedDB), sauvegarde en fichier.

## Mettre en ligne
Déposer tout le contenu de ce dossier à la racine du dépôt GitHub (pas dans un sous-dossier), puis rouvrir l’appli deux fois.

## À chaque mise à jour
Changer le numéro de version à 3 endroits : `VERSION` dans `js/app.js`, `V` dans `sw.js`, et les `?v=` dans `index.html`. L'APK se fabrique dans Actions > « Fabriquer l'APK ».
