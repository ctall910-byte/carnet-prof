/* Historique des appels d'une classe : revoir et corriger un appel, voir les absents. */
function eAppels(){const c=cl(V.id);if(!c){V={n:'classes'};return eClasses()}
const dates=[...new Set([...Object.keys(c.appels||{}),...Object.keys(c.faits||{})])].sort().reverse();
const carte=d=>{const a=(c.appels||{})[d],f=estFait(c,d),n=a?a.absents.filter(id=>c.eleves.some(x=>x.id==id)):[];
return`<button class="carte carte-lien" onclick="go('appel','${c.id}','${d}')"><span class="heure">${esc(dateCourte(d))}</span><span class="ligne"><span class="titre-carte">${a?nb(c.eleves.length-n.length,'présent')+' · '+nb(n.length,'absent'):'Appel non fait'}</span>${f?pastille('✓ Cours fait'+(c.faits[d]?' · '+fh(c.faits[d])+' h':''),'ok'):''}</span>${n.length?`<span class="secondaire-texte">Absents : ${esc(n.map(id=>c.eleves.find(x=>x.id==id).nom).join(', '))}</span>`:''}</button>`};
return entete('Appels',{retour:['classe',c.id,c.nom],sous:esc(c.nom)})
+`<main class="contenu">${dates.length?dates.map(carte).join(''):vide('classes','Aucun appel pour l’instant. Faites le premier depuis Aujourd’hui.')}<p class="secondaire-texte">Pour faire l’appel d’un autre jour, ouvrez ce jour dans Calendrier.</p></main>`}
