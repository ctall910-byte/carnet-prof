/* Tâches : modèle, statuts, étapes, échéance (dont « au prochain cours »). Une tâche = un travail à faire avant une date ; un événement = quelque chose qui a lieu à une date. */
const STATUT_T={afaire:'À faire',encours:'En cours',fait:'Fait'};
const addJ=(k,n)=>{const p=k.split('-').map(Number);return cle(new Date(p[0],p[1]-1,p[2]+n))};
const hmMaintenant=()=>{const d=new Date();return String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')};
const hLabel=h=>{const m=String(h||'').match(/(\d{1,2}):(\d{2})/);return m?(+m[1])+'h'+(m[2]=='00'?'':m[2]):''};
const progression=t=>({n:(t.etapes||[]).filter(e=>e.fait).length,total:(t.etapes||[]).length});
const enRetard=t=>t.statut!='fait'&&!!t.echeance&&!!t.echeance.date&&(t.echeance.date<cle()||(t.echeance.date==cle()&&!!t.echeance.heure&&t.echeance.heure<hmMaintenant()));
function labelEch(t){const e=t.echeance;if(!e||!e.date)return'Sans date';const k=cle();
  let s=e.date==k?'Aujourd’hui':e.date==addJ(k,1)?'Demain':dateCourte(e.date);if(e.heure)s+=' à '+hLabel(e.heure);return(e.prochain?'Prochain cours · ':'')+s}
function prochainCours(c){const jours=joursDe(c.jours);if(!jours.length)return null;const st=parseHeures(c.heures).d,auj=new Date();
  for(let i=0;i<15;i++){const dj=new Date(auj.getFullYear(),auj.getMonth(),auj.getDate()+i);if(!jours.includes(JOURS[dj.getDay()]))continue;if(i==0&&st&&st<=hmMaintenant())continue;return{date:cle(dj),heure:st}}return null}
function lundiProchain(){const d=new Date(),n=(8-d.getDay())%7||7;return cle(new Date(d.getFullYear(),d.getMonth(),d.getDate()+n))}
/* Changements avec « Annuler » */
function basculeTache(id){const t=S.taches.find(x=>x.id==id);if(!t)return;
  annulable(t.statut=='fait'?'Tâche rouverte':'Tâche faite ✓',()=>{if(t.statut=='fait'){t.statut=progression(t).n?'encours':'afaire';t.faitLe=null}else{t.statut='fait';t.faitLe=Date.now()}})}
function fixeStatut(id,s){const t=S.taches.find(x=>x.id==id);if(!t)return;annulable('Tâche : '+STATUT_T[s].toLowerCase(),()=>{t.statut=s;t.faitLe=s=='fait'?Date.now():null})}
function basculeEtape(tid,eid){const t=S.taches.find(x=>x.id==tid),e=t&&(t.etapes||[]).find(x=>x.id==eid);if(!e)return;
  annulable(e.fait?'Étape décochée':'Étape cochée ✓',()=>{e.fait=!e.fait;const p=progression(t);
    if(p.total&&p.n==p.total){t.statut='fait';t.faitLe=Date.now()}else if(t.statut=='fait'){t.statut='encours';t.faitLe=null}else if(p.n>0&&t.statut=='afaire')t.statut='encours'})}
function ajouterEtape(tid){form('Ajouter une étape',[['t','Étape','required']],null,o=>{const t=S.taches.find(x=>x.id==tid);t.etapes=t.etapes||[];t.etapes.push({id:uid(),t:o.t,fait:false});if(t.statut=='fait'){t.statut='encours';t.faitLe=null}save();render()})}
function supprimerTache(id){annulable('Tâche supprimée',()=>{S.taches=S.taches.filter(x=>x.id!=id);V={n:'cal'}})}
function reporterTache(id){const t=S.taches.find(x=>x.id==id);if(!t)return;const k=cle();
  const maj=d=>annulable('Tâche reportée ✓',()=>{t.echeance={...(t.echeance||{}),date:d,prochain:false};if(t.statut=='fait'){t.statut='encours';t.faitLe=null}});
  choix('Reporter la tâche','Nouvelle échéance :',[['Demain',()=>maj(addJ(k,1))],['Lundi prochain',()=>maj(lundiProchain())],['Dans une semaine',()=>maj(addJ(k,7))],['Choisir une date',()=>form('Reporter à…',[['date','Nouvelle date','type=date required']],{date:addJ(k,1)},o=>maj(o.date))],['Annuler',()=>{}]])}
