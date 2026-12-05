/* Écran « Faire l'appel » : tous présents par défaut ; un tap change le statut : Présent > Absent > Absence justifiée > Malade > Présent.
   Sans barre du bas. V.d = un autre jour que aujourd'hui. Les données : absents = tous les non-présents, statuts = le détail. */
const CYCLE_APPEL=['pres','abs','just','mal'];
function appelTexte(a){const st=a.statuts||{},n={abs:0,just:0,mal:0};(a.absents||[]).forEach(id=>{n[st[id]||'abs']++});const p=[];
  if(n.abs)p.push(nb(n.abs,'absent'));if(n.mal)p.push(nb(n.mal,'malade'));if(n.just)p.push(nb(n.just,'justifiée'));return p.length?p.join(' · '):'tous présents'}
const compteur=c=>{const n={abs:0,just:0,mal:0};Object.values(V.st).forEach(s=>n[s]++);const p=c.eleves.length-Object.keys(V.st).length;
  return'<b>'+nb(p,'présent')+' · '+nb(n.abs,'absent')+(n.mal?' · '+nb(n.mal,'malade'):'')+(n.just?' · '+nb(n.just,'justifiée'):'')+'</b>'};
const btnPres=(id,s)=>{const x=s||'pres',cl=x=='pres'?'':x=='abs'?' absent':x=='mal'?' mal':' just',lib=x=='pres'?ic('coche',18)+' Présent':x=='abs'?ic('x',18)+' Absent':x=='mal'?ic('plus',18)+' Malade':ic('listecoche',18)+' Justifiée';
  return`<button class="presence${cl}" data-e="${id}" aria-label="Statut : ${LIB_APPEL[x]}" onclick="bascule(this)">${lib}</button>`};
const LIB_APPEL={pres:'Présent',abs:'Absent',just:'Absence justifiée',mal:'Malade'};

function eAppel(){const c=cl(V.id);if(!c){V={n:'auj'};return eAuj()}
  const k=V.d||cle();
  if(!V.st){const a=(c.appels||{})[k]||{absents:[]};V.st={};(a.absents||[]).filter(id=>c.eleves.some(x=>x.id==id)).forEach(id=>{V.st[id]=(a.statuts||{})[id]||'abs'})}
  const lignes=c.eleves.map((x,i)=>`<div class="eleve"><span class="nom">${i+1}. ${esc(x.nom)}</span>${btnPres(x.id,V.st[x.id])}</div>`).join('');
  return entete(c.nom,{retour:V.d?['appels',c.id,'Appels']:['auj','','Aujourd’hui'],sous:(V.d?esc(dateCourte(V.d))+' · ':'')+`<span id="compteur">${compteur(c)}</span>`})
  +`<main class="contenu">${lignes?`<div class="carte">${lignes}</div><p class="secondaire-texte">Touchez le statut pour changer : Présent, Absent, Absence justifiée, Malade.</p>`:vide('eleves','Ajoutez d’abord des élèves à la classe.')}</main><div class="bas-saisie"><button class="btn principal" onclick="validerAppel()">Valider l’appel</button></div>`}

function bascule(b){const id=b.dataset.e,cur=V.st[id]||'pres',nx=CYCLE_APPEL[(CYCLE_APPEL.indexOf(cur)+1)%CYCLE_APPEL.length];
  if(nx=='pres')delete V.st[id];else V.st[id]=nx;b.outerHTML=btnPres(id,nx);document.getElementById('compteur').innerHTML=compteur(cl(V.id))}
function validerAppel(){const c=cl(V.id),k=V.d||cle(),autre=!!V.d;c.appels=c.appels||{};c.appels[k]={absents:Object.keys(V.st),statuts:{...V.st}};marquerFait(c,k);save();
  if(autre)go('appels',c.id);else go('auj');message('Appel enregistré ✓')}
