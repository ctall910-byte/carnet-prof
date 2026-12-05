/* Sécurité : code PIN (créer, changer, supprimer) et empreinte digitale (application Android). Le verrou lui-même est dans js/verrou.js. */
async function activerBio(){if(!await Natif.bio.dispo()){message('Aucune empreinte digitale n’est enregistrée sur ce téléphone.');return}
  if(!await Natif.bio.verifier()){message('Empreinte non reconnue : activation annulée.');return}
  try{localStorage.setItem('carnet_bio','1')}catch(e){}message('Empreinte digitale activée ✓');render()}
function desactiverBio(){try{localStorage.removeItem('carnet_bio')}catch(e){}message('Empreinte digitale désactivée.');render()}
function eSecurite(){const p=pinLu();
return entete('Sécurité',{retour:['plus','','Plus']})+'<main class="contenu"><div class="carte pile">'+(p
 ?'<p>✓ Code PIN actif</p><p class="secondaire-texte">Demandé à chaque ouverture, et au retour après plus d’une minute.</p><p class="secondaire-texte">'+(p.sh?'✓ Code de secours créé':'✗ Pas de code de secours : touchez « Changer le code » pour en créer un.')+'</p>'+(p.indice?'<p class="secondaire-texte">Indice : '+esc(p.indice)+'</p>':'')+'<button class="btn" onclick="changerPin()">Changer le code</button><button class="btn danger" onclick="supprimerPin()">Supprimer le code</button>'
 :'<p class="secondaire-texte">Protégez l’appli : un code à 4 chiffres sera demandé à chaque ouverture.</p><button class="btn principal" onclick="creerPin()">Créer un code PIN</button>')+'</div>'
 +(p&&Natif.actif()?'<div class="carte pile"><h2>Empreinte digitale</h2>'+(bioActive()?'<p>✓ Activée</p><p class="secondaire-texte">L’appli s’ouvre avec votre empreinte. Le code PIN reste disponible.</p><button class="btn danger" onclick="desactiverBio()">Désactiver l’empreinte</button>':'<p class="secondaire-texte">Ouvrez l’appli avec votre empreinte, sans taper le code. Le code PIN reste disponible.</p><button class="btn principal" onclick="activerBio()">Activer l’empreinte digitale</button>')+'</div>':'')
 +'</main>'}
