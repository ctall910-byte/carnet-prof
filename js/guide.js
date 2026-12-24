/* Guide d'utilisation (premier lancement) et nouveautés (après une mise à jour). */
const GUIDE_PAGES=[
 {t:'Bienvenue sur TeachNote',i:'classes',p:['TeachNote vous aide à suivre vos classes, vos appels, vos notes, vos cours et vos paiements.','Ce guide prend une minute. Vous pourrez le revoir dans Plus, Guide d’utilisation.']},
 {t:'1. Votre établissement',i:'immeuble',p:['Touchez Plus, puis Établissements, puis « + Établissement ».','Écrivez son nom, le proviseur et le censeur avec leurs téléphones, et le taux horaire en FCFA pour vos paiements.']},
 {t:'2. Vos classes',i:'classes',p:['Dans l’onglet Classes, touchez « + Classe ».','Choisissez l’établissement, cochez les jours de cours et réglez l’heure de début et de fin. Ces horaires servent à Aujourd’hui, aux rappels et au calcul de vos heures.']},
 {t:'3. Vos élèves',i:'eleves',p:['Ouvrez la classe, puis touchez « Importer Excel » ou « Coller une liste » : un nom par ligne.','Vous pouvez aussi ajouter un élève à la main.']},
 {t:'4. Chaque jour',i:'calendrier',p:['L’onglet Aujourd’hui montre vos cours du jour.','Touchez « Faire l’appel » : un tap change le statut d’un élève (absent, absence justifiée, malade). Le cours est alors compté dans vos heures. Le bouton « Cours fait » sert si vous n’avez pas fait l’appel.']},
 {t:'5. Les notes',i:'listecoche',p:['Dans la classe, touchez « + Note », choisissez le barème et notez chaque élève.','Le bouton ⋯ à droite d’un élève permet de choisir Absent ou Dispensé. Il n’y a jamais de moyenne, de rang ni d’appréciation.']},
 {t:'6. Vos paiements',i:'argent',p:['Dans l’onglet Finances, saisissez vos heures supplémentaires et notez chaque paiement reçu.','Dans la carte de l’établissement, « Cours faits » montre les cours comptés (vous pouvez les corriger). Touchez « Générer le relevé » pour obtenir un PDF à envoyer à l’établissement, par WhatsApp si vous voulez.']},
 {t:'7. Tâches et rappels',i:'listecoche',p:['Dans Calendrier, choisissez « Tâches » en haut pour noter ce que vous avez à faire (corriger les copies, préparer une interrogation) avec une échéance, par exemple « au prochain cours », et des étapes à cocher.','Dans Plus, Rappels, vous composez vos notifications. Elles ont des boutons : « Fait » ou « Pas encore ».']},
 {t:'8. Sauvegardez !',i:'bas',p:['Vos données sont dans votre téléphone. Faites une sauvegarde de temps en temps : Plus, Sauvegarde et restauration.','Dans l’application Android, une copie automatique est faite dans le dossier Documents, TeachNote.']}];
const NOUVEAUTES=[
 {v:'10.3',titre:'Notes, élèves et classes',points:[
  {t:'Modifier une note',c:'Sur l’écran de la note, « Modifier » : titre, type, trimestre et barème.'},
  {t:'Page Élèves',c:'Dans une classe, le bouton « Élèves » ouvre la liste avec recherche, ajout et import.'},
  {t:'Note de classe calculée',c:'Dans Notes, « Calculer la note de classe » : moyenne ou plus grande, sur 20.'},
  {t:'Classes rangées',c:'Plus, Réglages : regroupement par établissement et ordre des classes.',va:'reglages'}]},
 {v:'10.2',titre:'Correction des rappels',points:[
  {t:'Ajouter un rappel',c:'Le formulaire reste maintenant ouvert après le choix du modèle : vous pouvez enregistrer votre rappel.',va:'rappels'}]},
 {v:'10.1',titre:'Tâches et rappels interactifs',points:[
  {t:'Tâches dans le Calendrier',c:'Calendrier, bouton « Tâches » en haut : notez ce que vous avez à faire, avec une échéance (une date, ou « au prochain cours »), un niveau et des étapes à cocher. Les statuts : À faire, En cours, Fait.',va:'cal'},
  {t:'Rappels à composer',c:'Plus, Rappels : ajoutez autant de rappels que vous voulez à partir de modèles (résumé du matin, appel non fait, fin de cours, veille de devoir, tâche avant l’échéance, rappel libre).',va:'rappels'},
  {t:'Boutons dans les notifications',c:'Les notifications ont des boutons : « ✓ Fait » ou « Pas encore » (relance dans 2 heures, réglable). L’appli s’ouvre un instant puis revient à ce que vous faisiez.'},
  {t:'Fin de cours : fait ?',c:'À la fin de chaque cours, une notification demande « ✓ Cours fait » ou « Pas eu lieu ». Les heures partent dans les finances toutes seules.'}]},
 {v:'10.0',titre:'TeachNote : nouveau nom, nouveau logo et Cours faits',points:[
  {t:'Carnet du prof devient TeachNote',c:'Nouveau nom et nouveau logo. Vos données sont conservées. Les nouveaux fichiers sont rangés dans le dossier TeachNote (Documents).'},
  {t:'Cours faits dans Finances',c:'Finances, carte d’un établissement, « Cours faits » : le résumé des cours comptés, avec leurs dates et leurs heures. Touchez un cours pour changer la durée, la date, ou le retirer.',va:'fin'},
  {t:'Cours supplémentaire',c:'Calendrier, « + Événement », type « Cours supplémentaire » : une deuxième séance ou un cours exceptionnel, avec ses heures. Vous choisissez : heures normales, heures supplémentaires ou non payé.',va:'cal'},
  {t:'Ajouter un cours oublié',c:'Dans Cours faits, « + Cours fait » ajoute un cours d’une date passée. « Prévus mais non notés » liste les cours à confirmer.'}]},
 {v:'9.9',titre:'Nouveautés de la version 9.9',points:[
  {t:'Jours et heures en choix guidé',c:'Dans une classe, touchez Modifier : cochez les jours et réglez les heures, sans rien écrire.'},
  {t:'Cours à confirmer',c:'Sur Aujourd’hui, les cours prévus ces derniers jours qui n’ont pas été notés s’affichent : touchez « Fait » ou « Pas eu lieu ».'},
  {t:'Notes plus rapides',c:'En saisissant les notes, un compteur indique « 28 sur 47 saisis », et « Aller au prochain sans note » vous y emmène.'},
  {t:'Cahier de texte et absences en PDF',c:'Cahier de texte : « Exporter en PDF » (choisissez la période). Appels : « État des absences en PDF » (choisissez le mois).'},
  {t:'Relevé par WhatsApp',c:'Dans un relevé, touchez « Envoyer par WhatsApp » : le PDF et un message déjà écrit sont prêts.'},
  {t:'Empreinte digitale',c:'Plus, Sécurité : activez l’empreinte pour ouvrir l’appli sans taper le code (application Android).',va:'securite'},
  {t:'Nouvelle année scolaire',c:'Plus, Nouvelle année scolaire : garde vos classes et vos élèves, archive les notes de l’année passée.',va:'annee'},
  {t:'Taille du texte',c:'Plus, Apparence : choisissez Normal, Grand ou Très grand.',va:'reglages'},
  {t:'Guide d’utilisation',c:'Plus, Guide d’utilisation : le guide étape par étape, quand vous voulez.',va:'guide'}]}];
const verPlus=(a,b)=>{const x=String(a).split('.').map(Number),y=String(b||'0').split('.').map(Number);for(let i=0;i<3;i++){if((x[i]||0)!=(y[i]||0))return(x[i]||0)>(y[i]||0)}return false};
const Guide=(()=>{
  const lire=k=>{try{return localStorage.getItem(k)}catch(e){return null}},ecrire=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
  const aVoir=()=>NOUVEAUTES.filter(n=>verPlus(n.v,lire('carnet_version_vue')));
  return{aVoir,
    /* Au démarrage : nouveau (pas de données) = guide ; ancien utilisateur après une mise à jour = nouveautés. */
    demarrer(){const a=S.classes.length||S.etabs.length;
      if(!lire('carnet_guide_vu')){if(!a){go('guide',undefined,0);return}ecrire('carnet_guide_vu','1')}
      if(lire('carnet_version_vue')!=VERSION){if(aVoir().length&&a)go('nouveautes');else ecrire('carnet_version_vue',VERSION)}},
    termineGuide(){ecrire('carnet_guide_vu','1');ecrire('carnet_version_vue',VERSION);go('auj')},
    termineNouveautes(){ecrire('carnet_version_vue',VERSION);go('auj')}}
})();
