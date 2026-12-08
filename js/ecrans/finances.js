/* Finances : taux horaire par établissement, heures, paiements reçus, Dû, Impayé, relevé. */
let moisFin=null;
const nombre=n=>fcfa(n).replace('\u00a0FCFA','');
const mfin=()=>moisFin||(moisFin=cle().slice(0,7));
const chFin=d=>{moisFin=decaler(mfin(),d);render()};
const hk=(m,e)=>m+'|'+e;
const auto=(e,m)=>S.classes.filter(c=>c.etabId==e.id).reduce((a,c)=>a+Object.keys(c.faits||{}).filter(d=>d.startsWith(m)).reduce((b,d)=>b+(c.faits[d]||0),0),0);
const extrasMois=(e,m)=>S.evenements.filter(x=>x.type=='Cours supplémentaire'&&x.statut=='fait'&&x.date.startsWith(m)&&(cl(x.classeId)||{}).etabId==e.id);
function calc(e,m){const man=S.heures[hk(m,e.id)]||{h:0,s:0},au=auto(e,m);let en=0,es=0,eno=0;
  extrasMois(e,m).forEach(x=>{const h=dureeCours(x),k=x.compte||'normal';if(k=='sup')es+=h;else if(k=='non')eno+=h;else en+=h});
  const h={h:au+en+(man.h||0),s:es+(man.s||0)},t=num(e.taux),ts=e.tauxSup?num(e.tauxSup):t,du=h.h*t+h.s*ts;
  const recu=S.paiements.filter(p=>p.etabId==e.id&&p.mois==m).reduce((a,p)=>a+p.montant,0);
  return{h:h.h,s:h.s,auto:au,extraN:en,extraS:es,extraNon:eno,t,ts,du,recu,reste:du-recu}}
function totaux(m){let recu=0,du=0,imp=0;const ms=new Set([...Object.keys(S.heures).map(k=>k.split('|')[0]),...S.paiements.map(p=>p.mois),...S.classes.flatMap(c=>Object.keys(c.faits||{}).map(d=>d.slice(0,7))),...S.evenements.filter(x=>x.type=='Cours supplémentaire'&&x.statut=='fait').map(x=>x.date.slice(0,7))]);
S.etabs.forEach(e=>{const c=calc(e,m);recu+=c.recu;du+=Math.max(0,c.reste);ms.forEach(x=>{if(x<m)imp+=Math.max(0,calc(e,x).reste)})});return{recu,du,imp}}

function etat(c,m){if(!c.du&&!c.recu)return'';if(c.reste<=0)return pastille('✓ À jour','ok');return m<cle().slice(0,7)?pastille('✗ Impayé','alerte'):pastille('Dû','attente')}

function eFin(){const m=mfin(),t=totaux(m);
const cartes=S.etabs.map(e=>{const c=calc(e,m);
return`<div class="carte pile"><div class="ligne"><span class="titre-carte">${esc(e.nom)}</span>${etat(c,m)}</div>
${c.t?`<p class="secondaire-texte">Taux horaire : ${fcfa(c.t)} · ${fh(c.h)} h faites (dont ${fh(c.auto+c.extraN)} h de cours notés) · ${fh(c.s)} h supplémentaires</p><div class="ligne"><span>Dû</span><b>${fcfa(c.du)}</b></div><div class="ligne"><span>Reçu</span><b>${fcfa(c.recu)}</b></div>`:`<p class="secondaire-texte">Renseignez d’abord le taux horaire.</p><button class="btn" onclick="editEtab('${e.id}')">Modifier l’établissement</button>`}
${c.t?`<button class="btn" onclick="go('coursfaits','${e.id}')">Cours faits (${coursDuMois(e,m).length})</button><div class="grille2"><button class="btn" onclick="saisirHeures('${e.id}')">Saisir les heures</button><button class="btn" onclick="notePaiement('${e.id}')">Noter un paiement</button></div><button class="btn principal" onclick="go('releve','${e.id}')">Générer le relevé</button>`:''}</div>`}).join('');
return entete('Finances',{bas:navMois(m,'chFin')})
+`<main class="contenu">${S.etabs.length?`<div class="stats"><div class="stat ok"><span>✓ Reçu</span><b>${nombre(t.recu)}</b><small>FCFA</small></div><div class="stat du"><span>Dû</span><b>${nombre(t.du)}</b><small>FCFA</small></div><div class="stat imp"><span>✗ Impayé</span><b>${nombre(t.imp)}</b><small>FCFA</small></div></div><p class="secondaire-texte">Reçu et Dû : mois affiché. Impayé : mois précédents.</p>${cartes}`:vide('argent','Ajoutez d’abord un établissement avec son taux horaire.','<button class="btn principal" onclick="editEtab()">Ajouter un établissement</button>')}</main>`}

function saisirHeures(id){const m=mfin(),v=S.heures[hk(m,id)]||{h:'',s:''};
form('Heures '+deMois(m),[['h','Autres heures faites (en plus des cours notés)','inputmode=decimal'],['s','Heures supplémentaires','inputmode=decimal']],v,o=>{S.heures[hk(m,id)]={h:num(o.h),s:num(o.s)};save();render()})}
function notePaiement(id){const m=mfin();
form('Noter un paiement ('+moisLib(m)+')',[['montant','Montant reçu (FCFA)','required inputmode=numeric'],['date','Date de réception','type=date']],{date:cle()},o=>{const n=num(o.montant);if(!(n>0)){message('Montant invalide');return false}
S.paiements.push({id:uid(),etabId:id,mois:m,date:o.date||cle(),montant:n});save();render();message('Paiement noté ✓')})}
function editPaiement(id){const p=S.paiements.find(x=>x.id==id);if(!p)return;const avant=p.mois;
form('Modifier le paiement',[['montant','Montant reçu (FCFA)','required inputmode=numeric'],['date','Date de réception','type=date'],['mois','Mois concerné','type=month required']],{montant:p.montant,date:p.date,mois:p.mois},o=>{const n=num(o.montant);if(!(n>0)){message('Montant invalide');return false}
p.montant=n;p.date=o.date||p.date;p.mois=o.mois||p.mois;save();render();message(p.mois!=avant?'Paiement déplacé en '+moisLib(p.mois)+' ✓':'Paiement modifié ✓')},()=>delPaiement(id))}
/* Relevé en PDF : fabriqué dans l'appli, nom = « Établissement - Relevé de paiement du mois … ». */
function imprimerReleve(){const e=et(V.id);if(!e)return;const m=mfin(),c=calc(e,m),ps=S.paiements.filter(p=>p.etabId==e.id&&p.mois==m).sort((a,b)=>a.date.localeCompare(b.date));
  const nom=(e.nom+' - Relevé de paiement du mois '+deMois(m)).replace(/[\\\/:*?"<>|]+/g,' ');
  sauverFichier(pdfReleve(e,m,c,ps,coursDuMois(e,m),(S.heures[hk(m,e.id)]||{}).h||0).output('blob'),nom+'.pdf','Relevés')}
function delPaiement(id){annulable('Paiement supprimé',()=>{S.paiements=S.paiements.filter(p=>p.id!=id)})}

function eReleve(){const e=et(V.id);if(!e){V={n:'fin'};return eFin()}
const m=mfin(),c=calc(e,m),ps=S.paiements.filter(p=>p.etabId==e.id&&p.mois==m).sort((a,b)=>a.date.localeCompare(b.date));
const L=(a,b)=>`<div class="ligne"><span>${a}</span><b>${b}</b></div>`;
return entete('Relevé',{retour:['fin','','Finances'],sous:esc(e.nom)+' · '+moisLib(m)})
+`<main class="contenu"><div class="carte pile"><h2>${esc(e.nom)}</h2><p class="secondaire-texte">Relevé ${deMois(m)}</p>
${L('Heures faites ('+fh(c.h)+' h × '+fcfa(c.t)+')',fcfa(c.h*c.t))}${L('Heures supplémentaires ('+fh(c.s)+' h × '+fcfa(c.ts)+')',fcfa(c.s*c.ts))}${L('Total dû',fcfa(c.du))}
${detailCours(e,m)}<h2>Paiements reçus</h2>${ps.length?ps.map(p=>`<button class="ligne ligne-bouton" aria-label="Modifier ce paiement" onclick="editPaiement('${p.id}')"><span>${esc(dateCourte(p.date))}</span><span><b>${fcfa(p.montant)}</b> ${ic('crayon',16)}</span></button>`).join(''):'<p class="secondaire-texte">Aucun paiement noté.</p>'}
${L('Total reçu',fcfa(c.recu))}${L(c.reste>0?'✗ Reste à payer':'✓ À jour',fcfa(Math.max(0,c.reste)))}</div>
<button class="btn principal noprint" onclick="imprimerReleve()">Enregistrer en PDF</button><button class="btn noprint" onclick="envoyerReleve()">Envoyer par WhatsApp</button></main>`}

/* Les cours faits dans le mois pour un établissement (venus du bouton « Cours fait », de l'appel ou du cahier de texte). */
const etiqCours=k=>k.compte=='sup'?' · heures sup.':k.compte=='non'?' · non payé':k.t=='s'?' · supplémentaire':'';
function coursDuMois(e,m){const l=[];
  S.classes.filter(c=>c.etabId==e.id).forEach(c=>Object.keys(c.faits||{}).filter(d=>d.startsWith(m)).forEach(d=>l.push({t:'n',date:d,classe:c.nom,cid:c.id,h:c.faits[d]||0,compte:'normal'})));
  extrasMois(e,m).forEach(x=>l.push({t:'s',date:x.date,classe:(cl(x.classeId)||{}).nom||'',cid:x.classeId,h:dureeCours(x),compte:x.compte||'normal',id:x.id,heures:x.heures}));
  return l.sort((a,b)=>a.date.localeCompare(b.date)||a.classe.localeCompare(b.classe))}
function detailCours(e,m){const l=coursDuMois(e,m),man=(S.heures[hk(m,e.id)]||{}).h||0;if(!l.length&&!man)return'';
  return'<h2>Cours faits ('+l.length+')</h2>'+l.map(k=>`<div class="ligne"><span>${esc(dateCourte(k.date))} · ${esc(k.classe)}${etiqCours(k)}</span><b>${k.h?fh(k.h)+' h':'—'}</b></div>`).join('')+(man?`<div class="ligne"><span>Heures ajoutées à la main</span><b>${fh(man)} h</b></div>`:'')+`<button class="btn petit noprint" onclick="go('coursfaits','${e.id}')">Voir et modifier les cours</button>`}

/* Relevé par WhatsApp : le PDF et un message déjà écrit sont prêts à partager. */
async function envoyerReleve(){const e=et(V.id);if(!e)return;const m=mfin(),c=calc(e,m),ps=S.paiements.filter(p=>p.etabId==e.id&&p.mois==m);
  const nom=(e.nom+' - Relevé de paiement du mois '+deMois(m)).replace(/[\\\/:*?"<>|]+/g,' ');
  const texte='Bonjour'+(e.proviseur?' '+e.proviseur:'')+',\nVoici mon relevé de paiement du mois '+deMois(m)+' ('+e.nom+') :\n- Heures faites : '+fh(c.h)+' h\n- Heures supplémentaires : '+fh(c.s)+' h\n- Total dû : '+fcfa(c.du)+'\n- Reçu : '+fcfa(c.recu)+'\n- Reste à payer : '+fcfa(Math.max(0,c.reste))+'\nCordialement.';
  await partagerFichier(pdfReleve(e,m,c,ps,coursDuMois(e,m),(S.heures[hk(m,e.id)]||{}).h||0).output('blob'),nom+'.pdf','Relevés',texte,e.provTel)}
