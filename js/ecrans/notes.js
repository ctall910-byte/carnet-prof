const TRIMS=[['1','1er trimestre'],['2','2e trimestre'],['3','3e trimestre']];
const trimLib=t=>(TRIMS.find(x=>x[0]==t)||[,''])[1];
const cfg=()=>({grouper:false,ordre:'auto',methode:'moy',trim:'1',...(S.cfg||{})});
const regler=(k,v)=>{S.cfg={...cfg(),[k]:v};save()};
function editDevoir(cid,did){const d=cl(cid).devoirs.find(x=>x.id==did);
  form('Modifier la note',[['titre','Titre','required'],['type','Type','',['Note de classe','Note de compo']],['trim','Trimestre','',[['','Non précisé'],...TRIMS]],['bareme','Barème (note maximale)','required inputmode=decimal']],{...d,trim:d.trim||''},o=>{
    const b=num(o.bareme),max=Math.max(0,...Object.values(d.notes));
    if(!(b>0)){message('Barème invalide');return false}
    if(b<max){message('Une note vaut '+max+' : le barème ne peut pas être plus petit.');return false}
    Object.assign(d,{titre:o.titre,type:o.type,trim:o.trim,bareme:b});save();render();message('Note modifiée ✓')})}
/* Écran de saisie des notes (sans barre du bas, un gros bouton en bas). */
function addDevoir(cid){const c=cl(cid),dernier=(c.devoirs[c.devoirs.length-1]||{}).bareme||20;
form('Ajouter une note',[['titre','Titre (ex. Devoir 1)','required'],['type','Type','',['Note de classe','Note de compo']],['trim','Trimestre','',TRIMS],['bareme','Barème (note maximale : 5, 10, 20…)','required inputmode=decimal']],{bareme:dernier,trim:cfg().trim},o=>{const b=parseFloat(o.bareme.replace(',','.'));if(!(b>0)){message('Barème invalide');return false}
const d={id:uid(),titre:o.titre,type:o.type,trim:o.trim,bareme:b,notes:{}};c.devoirs.push(d);regler('trim',o.trim);save();go('notes',cid,d.id)})}

function eNotes(){const c=cl(V.id),d=c&&c.devoirs.find(x=>x.id==V.d);if(!d){V={n:'classes'};return eClasses()}
const lignes=c.eleves.map((x,i)=>{const st=(d.statuts||{})[x.id];
    return`<div class="eleve"><span class="nom">${i+1}. ${esc(x.nom)}</span>${st?`<span class="pastille ${st=='abs'?'alerte':'attente'}">${st=='abs'?'✗ Absent':'Dispensé'}</span>`:`<span class="err" aria-live="polite"></span><input class="note" inputmode="decimal" enterkeyhint="next" aria-label="Note de ${esc(x.nom)}" data-e="${x.id}" value="${d.notes[x.id]==null?'':d.notes[x.id]}" oninput="setNote(this,'${c.id}','${d.id}');majCompteur('${c.id}','${d.id}')" onkeydown="suiv(event)">`}<button class="x" aria-label="Statut de ${esc(x.nom)}" onclick="statutNote('${c.id}','${d.id}','${x.id}')">${ic('plus3',20)}</button></div>`}).join('');
return entete(d.titre,{retour:['classe',c.id,c.nom],droite:`<button class="texte-blanc" onclick="editDevoir('${c.id}','${d.id}')">${ic('crayon',20)} Modifier</button>`,sous:pastille('Barème /'+d.bareme,'blanc')+(d.type=='Note de compo'?' '+pastille('Note de compo','compo'):'')})
+`<main class="contenu"><p class="secondaire-texte">Entrée passe à l’élève suivant. Une note ne peut pas dépasser ${d.bareme}.</p><div class="ligne"><span class="secondaire-texte" id="cptNotes">${nbSaisies(d)} sur ${c.eleves.length} saisis</span><button class="btn petit" onclick="prochainSansNote()">Aller au prochain sans note</button></div>${lignes?`<div class="carte">${lignes}</div>`:vide('eleves','Ajoutez d’abord des élèves à la classe.')}</main>
<div class="bas-saisie grille2"><button class="btn principal" onclick="finNotes()">Enregistrer</button><button class="btn danger" onclick="delDevoir('${c.id}','${d.id}')">Supprimer</button></div>`}

function setNote(i,cid,did){const d=cl(cid).devoirs.find(x=>x.id==did),v=i.value.trim().replace(',','.'),err=i.parentNode.querySelector('.err');
if(v===''){delete d.notes[i.dataset.e];i.classList.remove('refus');err.textContent='';save();return}
const n=Number(v);if(isNaN(n)||n<0||n>d.bareme){i.classList.add('refus');err.textContent='✗ max '+d.bareme;return}
i.classList.remove('refus');err.textContent='';d.notes[i.dataset.e]=n;save()}
function suiv(e){if(e.key!='Enter')return;e.preventDefault();const l=[...document.querySelectorAll('input.note')],i=l.indexOf(e.target);(l[i+1]||e.target).focus()}
function finNotes(){const id=V.id;go('classe',id);message('Notes enregistrées ✓')}
function delDevoir(cid,id){annulable('Note supprimée',()=>{const k=cl(cid);k.devoirs=k.devoirs.filter(d=>d.id!=id);V={n:'classe',id:cid}})}

const nbSaisies=d=>Object.keys(d.notes).length+Object.keys(d.statuts||{}).length;
/* Statut d'un élève pour cette note : note normale, absent ou dispensé. */
function statutNote(cid,did,eid){const c=cl(cid),x=c.eleves.find(y=>y.id==eid);
  const fixe=s=>()=>annulable('Statut enregistré ✓',()=>{const d=cl(cid).devoirs.find(y=>y.id==did);d.statuts=d.statuts||{};if(!s)delete d.statuts[eid];else{d.statuts[eid]=s;delete d.notes[eid]}});
  choix('Statut de '+x.nom,'Pour cette note.',[['Note normale',fixe('')],['Absent',fixe('abs')],['Dispensé',fixe('disp')],['Annuler',()=>{}]])}

function majCompteur(cid,did){const c=cl(cid),d=c.devoirs.find(x=>x.id==did),e=document.getElementById('cptNotes');if(e)e.textContent=nbSaisies(d)+' sur '+c.eleves.length+' saisis'}
function prochainSansNote(){const l=[...document.querySelectorAll('input.note')],a=l.indexOf(document.activeElement),o=l.slice(a+1).concat(l.slice(0,a+1)),x=o.find(i=>i.value.trim()==='');
  if(x){x.scrollIntoView({block:'center',behavior:'smooth'});x.focus()}else message('Toutes les notes sont saisies ✓')}
