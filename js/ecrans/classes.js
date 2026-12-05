/* Écran « Classes » (liste), fiche d'une classe, élèves, import et export Excel. */
const horaire=c=>esc([c.jours,c.heures].filter(Boolean).join(' · ')||'Jours et heures à renseigner');

function carteClasse(c){const e=et(c.etabId)||{};
return`<div class="carte"><button class="carte-lien" onclick="go('classe','${c.id}')"><span class="ligne"><span class="titre-carte">${esc(c.nom)}</span>${pastille(nb(c.eleves.length,'élève'))}</span><span class="secondaire-texte">${esc(e.nom||'')}</span><span class="horaire">${horaire(c)}</span></button>${contact('Responsable',c.resp,c.respTel)}</div>`}

function listeClasses(){const q=(V.q||'').trim().toLowerCase();
if(!S.etabs.length)return vide('classes','Aucun établissement pour l’instant. Commençons par le premier.','<button class="btn principal" onclick="editEtab()">Ajouter un établissement</button><label class="btn">Restaurer une sauvegarde<input type="file" hidden onchange="restore(this.files[0])"></label>');
if(!S.classes.length)return vide('classes','Aucune classe pour l’instant. Créons la première.');
const l=S.classes.filter(c=>!q||(c.nom+' '+((et(c.etabId)||{}).nom||'')).toLowerCase().includes(q));
return l.length?l.map(carteClasse).join(''):'<p class="secondaire-texte">Aucune classe trouvée.</p>'}

function eClasses(){const vieux=S.etabs.length&&(!S.saved||Date.now()-S.saved>7*864e5);
return entete('Classes',{bas:`<label class="recherche">${ic('loupe',20)}<input type="search" placeholder="Rechercher une classe" aria-label="Rechercher une classe" value="${esc(V.q||'')}" oninput="V.q=this.value;document.getElementById('liste').innerHTML=listeClasses()"></label>`})
+`<main class="contenu">${bandeauMaj()}${vieux?`<div class="carte"><div class="ligne"><div>${pastille('Sauvegarde conseillée','attente')}<p class="secondaire-texte">Vos données sont seulement dans ce téléphone.</p></div><button class="btn petit" onclick="go('sauve')">Sauvegarder</button></div></div>`:''}<div id="liste" class="pile">${listeClasses()}</div></main>`
+(S.etabs.length?`<button class="flottant" onclick="editClasse()">${ic('plus',20)} Classe</button>`:'')}

function editClasse(id){const v=id?cl(id):null;
  form(v?'Modifier la classe':'Ajouter une classe',[['etabId','Établissement','',S.etabs.map(e=>[e.id,e.nom])],['nom','Nom de la classe (ex. 10e Commune)','required'],['jours','','jours'],['heures','','heures'],['resp','Responsable de la classe'],['respTel','Téléphone du responsable','type=tel'],['duree','Durée d’un cours en heures (facultatif, sinon calculée avec les heures)','inputmode=decimal']],v,o=>{
    const h1=o.h1||'',h2=o.h2||'';if(h1&&h2&&h2<=h1){message('L’heure de fin doit être après le début.');return false}
    const r={etabId:o.etabId,nom:o.nom,jours:joursTexte(o),heures:heureTexte(h1,h2),resp:o.resp,respTel:o.respTel,duree:o.duree};
    if(v)Object.assign(v,r);else S.classes.push({id:uid(),eleves:[],devoirs:[],creeLe:Date.now(),...r});save();render()})}

function eClasse(){const c=cl(V.id);if(!c){V={n:'classes'};return eClasses()}
const e=et(c.etabId)||{};
const eleves=c.eleves.map((x,i)=>`<div class="eleve"><span class="nom">${i+1}. ${esc(x.nom)}</span><button class="x" aria-label="Modifier ${esc(x.nom)}" onclick="editEleve('${c.id}','${x.id}')">${ic('crayon',20)}</button><button class="x" aria-label="Retirer ${esc(x.nom)}" onclick="delEleve('${c.id}','${x.id}')">${ic('x',20)}</button></div>`).join('');
return entete(c.nom,{retour:['classes','','Classes'],droite:`<button class="texte-blanc" onclick="editClasse('${c.id}')">${ic('crayon',20)} Modifier</button>`,sous:`${esc(e.nom||'')} · ${horaire(c)}`})
+`<main class="contenu"><div class="outils"><button class="tuile" onclick="go('cahier','${c.id}')">${ic('livre',22)}<span>Cahier de texte (${(c.cahier||[]).length})</span></button><button class="tuile" onclick="go('appels','${c.id}')">${ic('listecoche',22)}<span>Appels (${Object.keys(c.appels||{}).length})</span></button><button class="tuile" onclick="addEleve('${c.id}')">${ic('eleveplus',22)}<span>Ajouter un élève</span></button><label class="tuile">${ic('haut',22)}<span>Importer Excel</span><input type="file" accept=".xlsx,.xls,.csv" hidden onchange="importXls('${c.id}',this.files[0])"></label><button class="tuile" onclick="pasteList('${c.id}')">${ic('presse',22)}<span>Coller une liste</span></button><button class="tuile" onclick="go('exportnotes','${c.id}')">${ic('bas',22)}<span>Exporter les notes</span></button></div>
${c.resp||c.respTel?`<div class="carte">${contact('Responsable',c.resp,c.respTel)}</div>`:''}
<button class="btn" onclick="go('notesliste','${c.id}')">Notes (${c.devoirs.length})</button>
<h2 class="section">Élèves (${c.eleves.length})</h2>${eleves?`<div class="carte">${eleves}</div>`:'<p class="secondaire-texte">Aucun élève. Importez un fichier Excel ou collez une liste.</p>'}
<button class="btn danger" onclick="delClasse('${c.id}')">Supprimer cette classe</button></main>
<button class="flottant" onclick="addDevoir('${c.id}')">${ic('plus',20)} Note</button>`}

function addEleve(cid){form('Ajouter un élève',[['nom','Nom et prénom','required']],null,o=>{cl(cid).eleves.push({id:uid(),nom:o.nom});save();render()})}
function editEleve(cid,id){const x=cl(cid).eleves.find(e=>e.id==id);if(!x)return;
form('Modifier l’élève',[['nom','Nom et prénom','required']],x,o=>{x.nom=o.nom;save();render()})}
function delEleve(cid,id){annulable('Élève retiré',()=>{const k=cl(cid);k.eleves=k.eleves.filter(x=>x.id!=id);k.devoirs.forEach(d=>delete d.notes[id])})}
function delClasse(id){annulable('Classe supprimée',()=>{S.classes=S.classes.filter(c=>c.id!=id);V={n:'classes'}})}

function parseNames(rows){const out=[];rows.forEach(r=>{const c=(Array.isArray(r)?r:[r]).map(x=>String(x==null?'':x).trim()).filter(Boolean);if(!c.length)return;const n=c.length>1&&/^\d+[.)]?$/.test(c[0])?c[1]:c[0];if(/^(n°|n|num|numéro|nom|noms|nom et prénom|liste)\b/i.test(n)&&out.length==0)return;out.push(n)});return out}
function addNames(cid,names){annulable(nb(names.length,'élève')+' ajouté'+(names.length>1?'s':'')+' ✓',()=>{const c=cl(cid);names.forEach(n=>c.eleves.push({id:uid(),nom:n}))})}
function importXls(cid,file){if(!file)return;if(typeof XLSX=='undefined'){message('L’import Excel a besoin d’internet. Utilisez « Coller une liste ».');return}
const r=new FileReader();r.onload=e=>{try{const w=XLSX.read(e.target.result,{type:'array'});const n=parseNames(XLSX.utils.sheet_to_json(w.Sheets[w.SheetNames[0]],{header:1}));if(!n.length){message('Aucun nom trouvé dans le fichier.');return}addNames(cid,n)}catch(x){message('Fichier illisible.')}};r.readAsArrayBuffer(file)}
function pasteList(cid){form('Coller une liste',[['txt','Un élève par ligne (copié depuis Word ou Excel)','area']],null,o=>{const n=parseNames(o.txt.split(/\n/));if(!n.length)return false;addNames(cid,n)})}
function exportClasse(cid){const c=cl(cid);if(typeof XLSX=='undefined'){message('Export indisponible.');return}
const a=[['N°','Nom et prénom',...c.devoirs.map(d=>d.titre+' (/'+d.bareme+')')]];c.eleves.forEach((e,i)=>a.push([i+1,e.nom,...c.devoirs.map(d=>d.notes[e.id]==null?'':d.notes[e.id])]));
const w=XLSX.utils.book_new();XLSX.utils.book_append_sheet(w,XLSX.utils.aoa_to_sheet(a),c.nom.replace(/[:\\\/?*\[\]]/g,' ').slice(0,31)||'Classe');
XLSX.writeFile(w,'notes-'+c.nom.replace(/[^\w-]+/g,'-')+'.xlsx')}
