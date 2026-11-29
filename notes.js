/* Écran de saisie des notes (sans barre du bas, un gros bouton en bas). */
function addDevoir(cid){const c=cl(cid),dernier=(c.devoirs[c.devoirs.length-1]||{}).bareme||20;
form('Ajouter une note',[['titre','Titre (ex. Devoir 1)','required'],['type','Type','',['Note de classe','Note de compo']],['bareme','Barème (note maximale : 5, 10, 20…)','required inputmode=decimal']],{bareme:dernier},o=>{const b=parseFloat(o.bareme.replace(',','.'));if(!(b>0)){message('Barème invalide');return false}
const d={id:uid(),titre:o.titre,type:o.type,bareme:b,notes:{}};c.devoirs.push(d);save();go('notes',cid,d.id)})}

function eNotes(){const c=cl(V.id),d=c&&c.devoirs.find(x=>x.id==V.d);if(!d){V={n:'classes'};return eClasses()}
const lignes=c.eleves.map((x,i)=>`<label class="eleve"><span class="nom">${i+1}. ${esc(x.nom)}</span><span class="err" aria-live="polite"></span><input class="note" inputmode="decimal" enterkeyhint="next" aria-label="Note de ${esc(x.nom)}" data-e="${x.id}" value="${d.notes[x.id]==null?'':d.notes[x.id]}" oninput="setNote(this,'${c.id}','${d.id}')" onkeydown="suiv(event)"></label>`).join('');
return entete(d.titre,{retour:['classe',c.id,c.nom],sous:pastille('Barème /'+d.bareme,'blanc')+(d.type=='Note de compo'?' '+pastille('Note de compo','compo'):'')})
+`<main class="contenu"><p class="secondaire-texte">Entrée passe à l’élève suivant. Une note ne peut pas dépasser ${d.bareme}.</p>${lignes?`<div class="carte">${lignes}</div>`:vide('eleves','Ajoutez d’abord des élèves à la classe.')}<button class="btn danger" onclick="delDevoir('${c.id}','${d.id}')">Supprimer cette note</button></main>
<div class="bas-saisie"><button class="btn principal" onclick="finNotes()">Enregistrer les notes</button></div>`}

function setNote(i,cid,did){const d=cl(cid).devoirs.find(x=>x.id==did),v=i.value.trim().replace(',','.'),err=i.parentNode.querySelector('.err');
if(v===''){delete d.notes[i.dataset.e];i.classList.remove('refus');err.textContent='';save();return}
const n=Number(v);if(isNaN(n)||n<0||n>d.bareme){i.classList.add('refus');err.textContent='✗ max '+d.bareme;return}
i.classList.remove('refus');err.textContent='';d.notes[i.dataset.e]=n;save()}
function suiv(e){if(e.key!='Enter')return;e.preventDefault();const l=[...document.querySelectorAll('input.note')],i=l.indexOf(e.target);(l[i+1]||e.target).focus()}
function finNotes(){const id=V.id;go('classe',id);message('Notes enregistrées ✓')}
function delDevoir(cid,id){annulable('Note supprimée',()=>{const k=cl(cid);k.devoirs=k.devoirs.filter(d=>d.id!=id);V={n:'classe',id:cid}})}
