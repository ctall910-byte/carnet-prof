/* Écrans « Guide d'utilisation » (page par page) et « Nouveautés ». Sans barre du bas. */
function guidePage(i){V.d=i;render();scrollTo(0,0)}
function eGuide(){const i=Math.max(0,Math.min(GUIDE_PAGES.length-1,parseInt(V.d)||0)),p=GUIDE_PAGES[i],dern=i==GUIDE_PAGES.length-1;
  return`<header class="entete"><div class="ligne"><h1>Guide d’utilisation</h1><button class="texte-blanc" onclick="Guide.termineGuide()">Passer</button></div><p class="sous">Étape ${i+1} sur ${GUIDE_PAGES.length}</p></header>
<main class="contenu"><div class="carte pile guide-carte">${ic(p.i,48)}<h2>${esc(p.t)}</h2>${p.p.map(x=>`<p>${esc(x)}</p>`).join('')}</div><div class="points guide-points" aria-hidden="true">${GUIDE_PAGES.map((_,k)=>`<i class="${k==i?'plein':''}"></i>`).join('')}</div></main>
<div class="bas-saisie grille2">${i?`<button class="btn" onclick="guidePage(${i-1})">Précédent</button>`:'<span></span>'}${dern?'<button class="btn principal" onclick="Guide.termineGuide()">Terminer</button>':`<button class="btn principal" onclick="guidePage(${i+1})">Suivant</button>`}</div>`}
function eNouveautes(){const l=Guide.aVoir(),toutes=l.length?l:NOUVEAUTES;
  return`<header class="entete"><div class="ligne"><h1>Nouveautés</h1></div><p class="sous">Version ${esc(VERSION)}</p></header>
<main class="contenu">${toutes.map(n=>`<h2 class="section">${esc(n.titre)}</h2>`+n.points.map(x=>`<div class="carte pile"><span class="titre-carte">${esc(x.t)}</span><p>${esc(x.c)}</p>${x.va?`<button class="btn petit" onclick="Guide.termineNouveautes();go('${x.va}')">Voir</button>`:''}</div>`).join('')).join('')}</main>
<div class="bas-saisie"><button class="btn principal" onclick="Guide.termineNouveautes()">J’ai compris</button></div>`}
