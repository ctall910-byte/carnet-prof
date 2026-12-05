/* Cahier de texte : liste des leçons d'une classe, et saisie d'une leçon (sans barre du bas). */
const PHRASES=['Rappel du cours précédent','Cours magistral','Exercices d’application','Correction des exercices','Devoir à faire à la maison','Devoir sur table','Interrogation écrite'];

function eCahier(){const c=cl(V.id);if(!c){V={n:'classes'};return eClasses()}
const l=(c.cahier||[]).slice().sort((a,b)=>b.date.localeCompare(a.date));
return entete('Cahier de texte',{retour:['classe',c.id,c.nom],sous:esc(c.nom)})
+`<main class="contenu">${l.length?l.map(x=>`<button class="carte carte-lien" onclick="go('lecon','${c.id}','${x.id}')"><span class="heure">${esc(dateCourte(x.date))}</span><span class="titre-carte">${esc(x.titre)}</span><span class="secondaire-texte">${esc((x.contenu||'').slice(0,90))}</span></button>`).join(''):vide('classes','Aucune leçon notée pour l’instant.')}${l.length?`<button class="btn" onclick="go('cahierpdf','${c.id}')">Exporter en PDF</button>`:''}</main><button class="flottant" onclick="go('lecon','${c.id}')">${ic('plus',20)} Leçon</button>`}

function eLecon(){const c=cl(V.id);if(!c){V={n:'classes'};return eClasses()}
const x=(c.cahier||[]).find(y=>y.id==V.d)||{date:cle(),titre:'',contenu:''};
return entete(V.d?'Modifier la leçon':'Cahier de texte',{retour:['cahier',c.id,'Cahier de texte'],sous:esc(c.nom)})
+`<main class="contenu"><div class="carte pile champs"><label>Date<input type="date" id="l-date" value="${x.date}"></label><label>Titre de la leçon<input id="l-titre" value="${esc(x.titre)}" placeholder="Ex. La facture"></label><label>Contenu<textarea id="l-contenu" rows="6">${esc(x.contenu)}</textarea></label><div class="puces">${PHRASES.map((p,i)=>`<button type="button" class="chip" onclick="ajoutPhrase(${i})">${esc(p)}</button>`).join('')}</div></div>${V.d?'<button class="btn danger" onclick="delLecon()">Supprimer cette leçon</button>':''}</main><div class="bas-saisie"><button class="btn principal" onclick="saveLecon()">Enregistrer dans le cahier</button></div>`}

function ajoutPhrase(i){const t=document.getElementById('l-contenu');t.value+=(t.value&&!/\n$/.test(t.value)?'\n':'')+PHRASES[i]+'.\n'}
function saveLecon(){const c=cl(V.id),t=document.getElementById('l-titre').value.trim();if(!t){message('Écrivez le titre de la leçon.');return}
const o={date:document.getElementById('l-date').value||cle(),titre:t,contenu:document.getElementById('l-contenu').value.trim()};
c.cahier=c.cahier||[];const x=c.cahier.find(y=>y.id==V.d);if(x)Object.assign(x,o);else c.cahier.push({id:uid(),...o});
marquerLecon(c,o.date);save();const id=c.id;go('cahier',id);message('Leçon enregistrée ✓')}
function delLecon(){const id=V.id,d=V.d;annulable('Leçon supprimée',()=>{const c=cl(id);c.cahier=c.cahier.filter(y=>y.id!=d);V={n:'cahier',id}})}
