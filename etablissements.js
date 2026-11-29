/* Écran « Établissements » (dans Plus). */
function carteEtab(e){const n=S.classes.filter(c=>c.etabId==e.id).length;
return`<div class="carte"><div class="ligne"><span class="titre-carte">${esc(e.nom)}</span>${pastille(nb(n,'classe'))}</div>${contact('Proviseur',e.proviseur,e.provTel)}${contact('Censeur',e.censeur,e.censTel)}<button class="btn petit" style="margin-top:12px" onclick="editEtab('${e.id}')">Modifier</button></div>`}

function eEtabs(){return entete('Établissements',{retour:['plus','','Plus']})
+`<main class="contenu">${S.etabs.length?S.etabs.map(carteEtab).join(''):vide('immeuble','Aucun établissement pour l’instant. Créons le premier.')}</main><button class="flottant" onclick="editEtab()">${ic('plus',20)} Établissement</button>`}

function editEtab(id){const v=id?et(id):null;
form(v?'Modifier l’établissement':'Ajouter un établissement',[['nom','Nom de l’établissement','required'],['proviseur','Proviseur (nom)'],['provTel','Téléphone du proviseur','type=tel'],['censeur','Censeur (nom)'],['censTel','Téléphone du censeur','type=tel'],['taux','Taux horaire (FCFA par heure)','inputmode=numeric'],['tauxSup','Taux heure supplémentaire (facultatif)','inputmode=numeric']],v,o=>{if(v)Object.assign(v,o);else S.etabs.push({id:uid(),...o});save();render()},
v?()=>annulable('Établissement supprimé',()=>{S.classes=S.classes.filter(c=>c.etabId!=id);S.etabs=S.etabs.filter(e=>e.id!=id)}):null)}
