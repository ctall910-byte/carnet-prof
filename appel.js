/* Écran « Faire l'appel » : tous présents par défaut, un tap passe en Absent. Sans barre du bas. V.d = un autre jour que aujourd'hui. */
const compteur=c=>{const a=V.abs.length;return'<b>'+nb(c.eleves.length-a,'présent')+' · '+nb(a,'absent')+'</b>'};
const btnPres=(id,abs)=>`<button class="presence${abs?' absent':''}" data-e="${id}" aria-pressed="${abs}" onclick="bascule(this)">${abs?ic('x',18)+' Absent':ic('coche',18)+' Présent'}</button>`;

function eAppel(){const c=cl(V.id);if(!c){V={n:'auj'};return eAuj()}
const k=V.d||cle();
if(!V.abs)V.abs=(((c.appels||{})[k]||{}).absents||[]).filter(id=>c.eleves.some(x=>x.id==id));
const lignes=c.eleves.map((x,i)=>`<div class="eleve"><span class="nom">${i+1}. ${esc(x.nom)}</span>${btnPres(x.id,V.abs.includes(x.id))}</div>`).join('');
return entete(c.nom,{retour:V.d?['appels',c.id,'Appels']:['auj','','Aujourd’hui'],sous:(V.d?esc(dateCourte(V.d))+' · ':'')+`<span id="compteur">${compteur(c)}</span>`})
+`<main class="contenu">${lignes?`<div class="carte">${lignes}</div>`:vide('eleves','Ajoutez d’abord des élèves à la classe.')}</main><div class="bas-saisie"><button class="btn principal" onclick="validerAppel()">Valider l’appel</button></div>`}

function bascule(b){const id=b.dataset.e,i=V.abs.indexOf(id);if(i<0)V.abs.push(id);else V.abs.splice(i,1);
b.outerHTML=btnPres(id,i<0);document.getElementById('compteur').innerHTML=compteur(cl(V.id))}
function validerAppel(){const c=cl(V.id),k=V.d||cle(),autre=!!V.d;c.appels=c.appels||{};c.appels[k]={absents:V.abs.slice()};marquerFait(c,k);save();
if(autre)go('appels',c.id);else go('auj');message('Appel enregistré ✓')}
