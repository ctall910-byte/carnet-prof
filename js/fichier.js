/* Fichier automatique (facultatif) : on choisit un fichier une fois, puis l'appli y réécrit toutes les données
   après chaque modification. Chrome sur Android ou ordinateur. Sans ce fichier, tout marche comme avant. */
const Fichier=(()=>{
  let h=null,perm='aucun',der=null,t=null;
  const dispo=()=>typeof window.showSaveFilePicker=='function';
  async function verifier(demande){if(!h){perm='aucun';return}
    try{let p=await h.queryPermission({mode:'readwrite'});if(p!='granted'&&demande)p=await h.requestPermission({mode:'readwrite'});perm=p=='granted'?'ok':'demande'}catch(e){perm='demande'}}
  async function ecrire(){if(!h||perm!='ok')return;
    try{const w=await h.createWritable();await w.write(JSON.stringify(S));await w.close();der=Date.now();return true}catch(e){perm='demande'}}
  return{dispo,nom:()=>h?h.name:'',perm:()=>perm,der:()=>der,
    async init(){if(!dispo())return;try{h=(await Store.lire('fichier'))||null}catch(e){h=null}await verifier(false)},
    async choisir(){let x;try{x=await window.showSaveFilePicker({suggestedName:'carnet-prof-sauvegarde.json',types:[{description:'Sauvegarde',accept:{'application/json':['.json']}}]})}catch(e){return e&&e.name=='AbortError'?'annule':'erreur'}
      h=x;try{await Store.ecrire('fichier',x)}catch(e){}await verifier(true);return await ecrire()?'ok':'erreur'},
    async reactiver(){await verifier(true);return await ecrire()?'ok':'erreur'},
    async arreter(){h=null;perm='aucun';try{await Store.ecrire('fichier',null)}catch(e){}},
    planifier(){clearTimeout(t);if(h&&perm=='ok')t=setTimeout(ecrire,1500)}}
})();
async function choisirFichier(){const r=await Fichier.choisir();
  message(r=='ok'?'Fichier automatique activé ✓':r=='annule'?'Aucun fichier choisi.':'Ce téléphone ne permet pas d’écrire dans ce fichier. Gardez la sauvegarde ci-dessus.');render()}
async function reactiverFichier(){const r=await Fichier.reactiver();message(r=='ok'?'Fichier automatique réactivé ✓':'Impossible de réactiver. Choisissez le fichier de nouveau.');render()}
async function arreterFichier(){await Fichier.arreter();message('Fichier automatique arrêté.');render()}
function carteFichier(){if(Natif.actif())return carteNatif();
  if(!Fichier.dispo())return'<div class="carte"><h2>Fichier automatique</h2><p class="secondaire-texte">Pas disponible sur ce navigateur. Utilisez la sauvegarde ci-dessus.</p></div>';
  const ok=Fichier.perm()=='ok',hh=Fichier.der()?new Date(Fichier.der()).toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'}):'';
  return`<div class="carte pile"><h2>Fichier automatique</h2>${Fichier.nom()
   ?`<p>${esc(Fichier.nom())}</p><p class="secondaire-texte">${ok?'✓ Actif'+(hh?' · dernière écriture à '+hh:''):'✗ En pause : touchez Réactiver'}</p>${ok?'':'<button class="btn principal" onclick="reactiverFichier()">Réactiver</button>'}<button class="btn" onclick="choisirFichier()">Changer de fichier</button><button class="btn danger" onclick="arreterFichier()">Arrêter</button>`
   :'<p class="secondaire-texte">Choisissez un fichier une seule fois : l’appli y réécrit toutes vos données après chaque modification, même sans internet.</p><button class="btn principal" onclick="choisirFichier()">Choisir le fichier</button>'}</div>`}
