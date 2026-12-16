/* Tâches dans l'onglet Calendrier : liste par échéance, fiche avec étapes et avancement, formulaire. */
let vueCal='cal',montrerFaites=false;
const nbOuvertes=()=>S.taches.filter(t=>t.statut!='fait').length;
const segCal=()=>`<div class="seg" role="group" aria-label="Vue"><button aria-pressed="${vueCal=='cal'}" onclick="vueCal='cal';render()">Calendrier</button><button aria-pressed="${vueCal=='taches'}" onclick="vueCal='taches';render()">Tâches${nbOuvertes()?' ('+nbOuvertes()+')':''}</button></div>`;
const ordreT=t=>(t.echeance&&t.echeance.date||'9999-99-99')+(t.prio=='importante'?'0':'1')+(t.echeance&&t.echeance.heure||'99:99');
function metaTache(t){const c=cl(t.classeId),p=progression(t);return[c?esc(c.nom):'',(enRetard(t)?'✗ En retard · ':'')+esc(labelEch(t)),p.total?p.n+' sur '+nb(p.total,'étape'):''].filter(Boolean).join(' · ')}
function tacheHtml(t,carte){const f=t.statut=='fait';
  return`<div class="${carte?'carte ':''}tache${f?' fait':''}"><button class="coche" aria-pressed="${f}" aria-label="${f?'Rouvrir':'Marquer fait'} : ${esc(t.titre)}" onclick="basculeTache('${t.id}')">${f?ic('coche',22):''}</button><button class="carte-lien" onclick="go('tache','${t.id}')"><span class="titre-carte">${esc(t.titre)}</span><span class="secondaire-texte">${metaTache(t)}</span>${t.statut=='encours'||t.prio=='importante'?`<span class="ligne" style="justify-content:flex-start;gap:6px">${t.statut=='encours'?pastille('En cours','attente'):''}${t.prio=='importante'?pastille('Importante','alerte'):''}</span>`:''}</button></div>`}
const carteTache=t=>tacheHtml(t,true);

function eTaches(){const k=cle(),sem=addJ(k,7),ouv=S.taches.filter(t=>t.statut!='fait').sort((a,b)=>ordreT(a).localeCompare(ordreT(b)));
  const g={retard:[],auj:[],sem:[],plus:[],sans:[]};
  ouv.forEach(t=>{const e=t.echeance;if(!e||!e.date)g.sans.push(t);else if(enRetard(t))g.retard.push(t);else if(e.date==k)g.auj.push(t);else if(e.date<=sem)g.sem.push(t);else g.plus.push(t)});
  const fai=S.taches.filter(t=>t.statut=='fait').sort((a,b)=>(b.faitLe||0)-(a.faitLe||0));
  const bloc=(titre,l)=>l.length?`<h2 class="section">${titre} (${l.length})</h2>${l.map(carteTache).join('')}`:'';
  return entete('Calendrier',{bas:segCal()})
  +`<main class="contenu">${ouv.length?bloc('En retard',g.retard)+bloc('Aujourd’hui',g.auj)+bloc('Cette semaine',g.sem)+bloc('Plus tard',g.plus)+bloc('Sans date',g.sans):vide('listecoche','Aucune tâche à faire. Touchez « + Tâche » pour en ajouter une.')}${fai.length?`<button class="btn" onclick="montrerFaites=!montrerFaites;render()">${montrerFaites?'Masquer':'Voir'} les tâches faites (${fai.length})</button>${montrerFaites?fai.slice(0,30).map(carteTache).join(''):''}`:''}</main><button class="flottant" onclick="editTache()">${ic('plus',20)} Tâche</button>`}

const tachesDuJourHtml=k=>{const l=S.taches.filter(t=>t.statut!='fait'&&t.echeance&&t.echeance.date==k);return l.length?'<h2 class="section">Tâches · '+esc(dateCourte(k))+'</h2>'+l.map(carteTache).join(''):''};
function carteTachesAuj(){const k=cle(),l=S.taches.filter(t=>t.statut!='fait'&&t.echeance&&t.echeance.date&&t.echeance.date<=k).sort((a,b)=>ordreT(a).localeCompare(ordreT(b)));if(!l.length)return'';
  return`<div class="carte pile"><div class="ligne"><span class="titre-carte">Tâches</span>${pastille(String(l.length),l.some(enRetard)?'alerte':'attente')}</div>${l.slice(0,5).map(t=>tacheHtml(t,false)).join('')}${l.length>5?`<p class="secondaire-texte">+ ${l.length-5} autres</p>`:''}<button class="btn" onclick="vueCal='taches';go('cal')">Voir toutes les tâches</button></div>`}

function eTache(){const t=S.taches.find(x=>x.id==V.id);if(!t){V={n:'cal'};return eCal()}
  const p=progression(t),c=cl(t.classeId);
  return entete('Tâche',{retour:['cal','','Calendrier'],sous:esc(t.titre)})
  +`<main class="contenu"><div class="carte pile"><span class="titre-carte">${esc(t.titre)}</span>${c?`<span class="secondaire-texte">${esc(c.nom)}</span>`:''}<div class="ligne"><span>${enRetard(t)?'✗ En retard · ':''}${esc(labelEch(t))}</span>${t.prio=='importante'?pastille('Importante','alerte'):''}</div>${t.note?`<p>${esc(t.note)}</p>`:''}</div>
<div class="carte pile"><h2>Avancement</h2><div class="grille3">${['afaire','encours','fait'].map(s=>`<button class="btn" aria-pressed="${t.statut==s}" onclick="fixeStatut('${t.id}','${s}')">${STATUT_T[s]}</button>`).join('')}</div>${p.total?`<p class="secondaire-texte">${p.n} sur ${nb(p.total,'étape')}</p>${t.etapes.map(e=>`<button class="etape" aria-pressed="${e.fait}" onclick="basculeEtape('${t.id}','${e.id}')"><span class="coche mini">${e.fait?ic('coche',16):''}</span><span>${esc(e.t)}</span></button>`).join('')}`:'<p class="secondaire-texte">Aucune étape. Ajoutez-en pour suivre l’avancement.</p>'}<button class="btn" onclick="ajouterEtape('${t.id}')">+ Étape</button></div>
<div class="grille3"><button class="btn" onclick="editTache('${t.id}')">Modifier</button><button class="btn" onclick="reporterTache('${t.id}')">Reporter</button><button class="btn danger" onclick="supprimerTache('${t.id}')">Supprimer</button></div></main>`}

function editTache(id){const ex=id?S.taches.find(x=>x.id==id):null,e=ex&&ex.echeance;
  const v=ex?{titre:ex.titre,classeId:ex.classeId||'',ech:e?(e.prochain?'prochain':'date'):'aucune',date:e&&e.date||'',heure:e&&e.heure||'',prio:ex.prio||'normale',etapes:(ex.etapes||[]).map(x=>x.t).join('\n'),note:ex.note||''}:{ech:'date',date:jourCal||addJ(cle(),1),prio:'normale',classeId:''};
  form(ex?'Modifier la tâche':'Ajouter une tâche',[['titre','Titre (ex. Corriger les copies de la 11eme SES2)','required'],['classeId','Classe (facultatif)','',[['','Aucune'],...S.classes.map(c=>[c.id,c.nom])]],['ech','Échéance','',[['date','Une date'],['prochain','Au prochain cours de la classe'],['aucune','Sans date']]],['','','extra-debut'],['date','Date','type=date'],['heure','Heure (facultatif)','type=time'],['','','extra-fin'],['prio','Niveau','',[['normale','Normale'],['importante','Importante']]],['etapes','Étapes (une par ligne, facultatif)','area'],['note','Remarque (facultatif)']],v,o=>{
    let ech=null;
    if(o.ech=='date'){if(!o.date){message('Choisissez une date.');return false}ech={date:o.date,heure:o.heure||''}}
    else if(o.ech=='prochain'){const c=cl(o.classeId);if(!c){message('Choisissez la classe pour « au prochain cours ».');return false}const pc=prochainCours(c);if(!pc){message('Cette classe n’a pas de jours de cours : choisissez une date.');return false}ech={date:pc.date,heure:pc.heure||'',prochain:true}}
    const anc=ex?ex.etapes||[]:[],etapes=String(o.etapes||'').split('\n').map(x=>x.trim()).filter(Boolean).map(tx=>{const a=anc.find(y=>y.t==tx);return{id:a?a.id:uid(),t:tx,fait:a?a.fait:false}});
    const r={titre:o.titre,classeId:o.classeId,echeance:ech,prio:o.prio,etapes,note:o.note};
    if(ex)Object.assign(ex,r);else S.taches.push({id:uid(),statut:'afaire',creeLe:Date.now(),...r});save();render()},
    ex?()=>supprimerTache(id):null);
  const sel=document.querySelector('.feuille [name=ech]'),bloc=document.getElementById('extraCours');
  if(sel&&bloc){const maj=()=>{bloc.hidden=sel.value!='date'};sel.onchange=maj;maj()}}
