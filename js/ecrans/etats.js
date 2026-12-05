/* Deux états en PDF : le cahier de texte d'une classe (période au choix) et ses absences (mois au choix). */
let perCahier={cid:'',d1:'',d2:''},moisAbs='';
const leconsPeriode=c=>(c.cahier||[]).filter(x=>x.date>=perCahier.d1&&x.date<=perCahier.d2).sort((a,b)=>a.date.localeCompare(b.date));
function majPeriode(){const c=cl(perCahier.cid),e=document.getElementById('nbLecons');if(e&&c)e.textContent=nb(leconsPeriode(c).length,'leçon')+' dans cette période'}
function eCahierPdf(){const c=cl(V.id);if(!c){V={n:'classes'};return eClasses()}
  if(perCahier.cid!=c.id){const l=(c.cahier||[]).map(x=>x.date).sort();perCahier={cid:c.id,d1:l[0]||cle().slice(0,8)+'01',d2:cle()}}
  return entete('Cahier de texte en PDF',{retour:['cahier',c.id,'Cahier de texte'],sous:esc(c.nom)})
  +`<main class="contenu"><div class="carte pile champs"><label>Du<input type="date" value="${perCahier.d1}" onchange="perCahier.d1=this.value;majPeriode()"></label><label>Au<input type="date" value="${perCahier.d2}" onchange="perCahier.d2=this.value;majPeriode()"></label><p class="secondaire-texte" id="nbLecons">${nb(leconsPeriode(c).length,'leçon')} dans cette période</p></div></main><div class="bas-saisie"><button class="btn principal" onclick="exporterCahier()">Enregistrer en PDF</button></div>`}
function exporterCahier(){const c=cl(perCahier.cid),l=leconsPeriode(c);if(!l.length){message('Aucune leçon dans cette période.');return}
  const e=et(c.etabId)||{},nom=[e.nom,c.nom,'Cahier de texte',perCahier.d1+' au '+perCahier.d2].filter(Boolean).join(' - ').replace(/[\\\/:*?"<>|]+/g,' ');
  sauverFichier(pdfCahier({etab:e.nom||'',classe:c.nom,periode:'du '+dateCourte(perCahier.d1)+' au '+dateCourte(perCahier.d2),lecons:l,date:dateLongue()}).output('blob'),nom+'.pdf','Exports')}

function absencesMois(c,m){const st={};c.eleves.forEach(x=>st[x.id]={abs:0,mal:0,just:0,dates:[]});let appels=0;
  Object.keys(c.appels||{}).filter(d=>d.startsWith(m)).sort().forEach(d=>{appels++;const a=c.appels[d],s=a.statuts||{};
    (a.absents||[]).forEach(id=>{if(!st[id])return;const k=s[id]||'abs';st[id][k]++;st[id].dates.push(d.slice(8)+'/'+d.slice(5,7)+' '+({abs:'A',mal:'M',just:'J'}[k]))})});
  return{appels,lignes:c.eleves.map((x,i)=>({n:i+1,nom:x.nom,...st[x.id]}))}}
function eAbsencesPdf(){const c=cl(V.id);if(!c){V={n:'classes'};return eClasses()}
  if(!moisAbs)moisAbs=cle().slice(0,7);const r=absencesMois(c,moisAbs);
  return entete('État des absences',{retour:['appels',c.id,'Appels'],sous:esc(c.nom)})
  +`<main class="contenu"><div class="carte pile champs"><label>Mois<input type="month" value="${moisAbs}" onchange="moisAbs=this.value;render()"></label><p class="secondaire-texte">${nb(r.appels,'appel')} fait${r.appels>1?'s':''} en ${esc(moisLib(moisAbs))}. A = absent, M = malade, J = absence justifiée.</p></div></main><div class="bas-saisie"><button class="btn principal" onclick="exporterAbsences()">Enregistrer en PDF</button></div>`}
function exporterAbsences(){const c=cl(V.id),r=absencesMois(c,moisAbs);if(!r.appels){message('Aucun appel fait ce mois-là.');return}
  const e=et(c.etabId)||{},nom=[e.nom,c.nom,'Absences',moisAbs].filter(Boolean).join(' - ').replace(/[\\\/:*?"<>|]+/g,' ');
  sauverFichier(pdfAbsences({etab:e.nom||'',classe:c.nom,mois:moisLib(moisAbs),appels:r.appels,lignes:r.lignes,date:dateLongue()}).output('blob'),nom+'.pdf','Exports')}
