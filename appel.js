/* Écran « Faire l'appel » : tous présents par défaut, un tap passe en Absent. Sans barre du bas. */
const compteur=c=>{const a=V.abs.length;return'<b>'+nb(c.eleves.length-a,'présent')+' · '+nb(a,'absent')+'</b>'};
const btnPres=(id,abs)=>`<button class="presence${abs?' absent':''}" data-e="${id}" aria-pressed="${abs}" onclick="bascule(this)">${abs?ic('x',18)+' Absent':ic('coche',18)+' Présent'}</button>`;

function eAppel(){const c=cl(V.id);if(!c){V={n:'auj'};return eAuj()}
if(!V.abs)V.abs=(((c.appels||{})[cle()]||{}).absents||[]).filter(id=>c.eleves.some(x=>x.id==id));
const lignes=c.eleves.map((x,i)=>`<div class="eleve"><span class="nom">${i+1}. ${esc(x.nom)}</span>${btnPres(x.id,V.abs.includes(x.id))}</div>`).join('');
return entete(c.nom,{retour:['auj','','Aujourd’hui'],sous:`<span id="compteur">${compteur(c)}</span>`})
+`<main class="contenu">${lignes?`<div class="carte">${lignes}</div>`:vide('eleves','Ajoutez d’abord des élèves à la classe.')}</main><div class="bas-saisie"><button class="btn principal" onclick="validerAppel()">Valider l’appel</button></div>`}

function bascule(b){const id=b.dataset.e,i=V.abs.indexOf(id);if(i<0)V.abs.push(id);else V.abs.splice(i,1);
b.outerHTML=btnPres(id,i<0);document.getElementById('compteur').innerHTML=compteur(cl(V.id))}
function validerAppel(){const c=cl(V.id);c.appels=c.appels||{};c.appels[cle()]={absents:V.abs.slice()};save();go('auj');message('Appel enregistré ✓')}
