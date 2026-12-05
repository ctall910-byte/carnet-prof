/* Onglet « Plus » : établissements, sauvegarde et restauration, export Excel. */
const rang=(i,t,a)=>`<button class="carte rang" onclick="${a}"><span class="icone">${ic(i)}</span><span class="texte">${t}</span>${ic('droite',20)}</button>`;

function ePlus(){return entete('Plus')+`<main class="contenu">${rang('immeuble','Établissements',"go('etabs')")}${rang('bas','Sauvegarde et restauration',"go('sauve')")}${rang('bas','Exporter les notes',"go('export')")}${rang('soleil','Apparence',"go('reglages')")}${rang('cadenas','Sécurité',"go('securite')")}${rang('cloche','Rappels',"go('rappels')")}${rang('archive','Nouvelle année scolaire',"go('annee')")}${rang('etoile','Nouveautés',"go('nouveautes')")}${rang('aide','Guide d’utilisation',"go('guide',undefined,0)")}${rang('actualiser','Chercher une mise à jour (version '+VERSION+')',"go('maj')")}</main>`}

function eSauve(){return entete('Sauvegarde et restauration',{retour:['plus','','Plus']})
+`<main class="contenu"><div class="carte"><p>Vos données sont enregistrées dans ce téléphone. Faites une sauvegarde régulière et gardez le fichier dans votre Drive ou envoyez-le sur WhatsApp.</p><p class="secondaire-texte" style="margin-top:8px">Dernière sauvegarde : ${S.saved?dateFr(S.saved):'jamais'}</p></div><button class="btn principal" onclick="backup()">Enregistrer une sauvegarde</button><label class="btn">Restaurer une sauvegarde<input type="file" hidden onchange="restore(this.files[0])"></label>${carteFichier()}</main>`}

function eExport(){return entete('Exporter les notes',{retour:['plus','','Plus']})
+`<main class="contenu">${S.classes.length?S.classes.map(c=>`<div class="carte"><div class="ligne"><span class="titre-carte">${esc(c.nom)}</span>${pastille(nb(c.eleves.length,'élève'))}</div><button class="btn" style="margin-top:12px" onclick="go('exportnotes','${c.id}')">Exporter les notes</button></div>`).join(''):vide('classes','Aucune classe à exporter pour l’instant.')}</main>`}

async function backup(){const blob=new Blob([JSON.stringify(S)],{type:'application/json'});
  const r=await sauverFichier(blob,'sauvegarde-carnet-prof-'+cle()+'.json','Sauvegardes');if(!r)return;
  S.saved=Date.now();save();render();if(!Natif.actif())message('Sauvegarde enregistrée ✓')}
function restore(f){if(!f)return;const r=new FileReader();
r.onload=e=>{let o;try{o=JSON.parse(String(e.target.result).replace(/^\uFEFF/,''));if(!Array.isArray(o.etabs)||!Array.isArray(o.classes))throw 0}catch(x){message('Ce fichier n’est pas une sauvegarde valide.');return}
annulable('Sauvegarde restaurée ✓',()=>{S=o})};r.readAsText(f)}
