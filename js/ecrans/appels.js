/* Historique des appels d'une classe : revoir et corriger un appel, voir qui était absent, malade ou justifié. */
function eAppels(){const c=cl(V.id);if(!c){V={n:'classes'};return eClasses()}
  const dates=[...new Set([...Object.keys(c.appels||{}),...Object.keys(c.faits||{})])].sort().reverse();
  const noms=(ids,st,s)=>ids.filter(id=>(st[id]||'abs')==s).map(id=>(c.eleves.find(x=>x.id==id)||{}).nom).filter(Boolean).join(', ');
  const carte=d=>{const a=(c.appels||{})[d],f=estFait(c,d),ids=a?a.absents.filter(id=>c.eleves.some(x=>x.id==id)):[],st=a?a.statuts||{}:{};
    const det=[['abs','Absents'],['mal','Malades'],['just','Absence justifiée']].map(x=>{const n=noms(ids,st,x[0]);return n?x[1]+' : '+n:''}).filter(Boolean).join(' · ');
    return`<button class="carte carte-lien" onclick="go('appel','${c.id}','${d}')"><span class="heure">${esc(dateCourte(d))}</span><span class="ligne"><span class="titre-carte">${a?nb(c.eleves.length-ids.length,'présent')+' · '+esc(appelTexte({absents:ids,statuts:st})):'Appel non fait'}</span>${f?pastille('✓ Cours fait'+(c.faits[d]?' · '+fh(c.faits[d])+' h':''),'ok'):''}</span>${det?`<span class="secondaire-texte">${esc(det)}</span>`:''}</button>`};
  return entete('Appels',{retour:['classe',c.id,c.nom],sous:esc(c.nom)})
  +`<main class="contenu">${dates.length?dates.map(carte).join(''):vide('classes','Aucun appel pour l’instant. Faites le premier depuis Aujourd’hui.')}<button class="btn" onclick="go('absencespdf','${c.id}')">État des absences en PDF</button><p class="secondaire-texte">Pour faire l’appel d’un autre jour, ouvrez ce jour dans Calendrier.</p></main>`}
