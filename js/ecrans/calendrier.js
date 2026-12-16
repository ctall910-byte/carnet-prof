/* Calendrier pédagogique : devoirs, compositions, réunions, congés. */
let moisCal=null,jourCal=null;
const TYPES=['Devoir','Devoir sur table','Composition','Cours supplémentaire','Réunion','Congé','Autre'];
const STATUTS={fait:['✓ Fait','ok'],nonfait:['✗ Non fait','alerte']};
/* Carte d'un événement : tap sur le titre = modifier ; « Fait » / « Non fait » pour les événements d'aujourd'hui ou passés. */
function carteEvt(e){const c=cl(e.classeId),s=STATUTS[e.statut],passe=e.date<=cle();
  return`<div class="carte pile"><button class="carte-lien" onclick="editEvt('${e.id}')"><span class="ligne"><span class="heure">${esc(dateCourte(e.date))}</span>${pastille(e.type,'compo')}</span><span class="titre-carte">${esc(e.titre)}</span>${e.heures?`<span class="secondaire-texte">${esc(e.heures)}${e.compte=='sup'?' · heures supplémentaires':e.compte=='non'?' · non payé':''}</span>`:''}${c?`<span class="secondaire-texte">${esc(c.nom)}</span>`:''}${e.note?`<span class="secondaire-texte">${esc(e.note)}</span>`:''}</button>${s?`<div>${pastille(s[0],s[1])}</div>`:''}${passe?`<div class="grille2"><button class="btn" aria-pressed="${e.statut=='fait'}" onclick="statutEvt('${e.id}','fait')">✓ Fait</button><button class="btn" aria-pressed="${e.statut=='nonfait'}" onclick="statutEvt('${e.id}','nonfait')">✗ Non fait</button></div>`:''}</div>`}
function statutEvt(id,s){const e=S.evenements.find(x=>x.id==id);if(!e)return;e.statut=e.statut==s?'':s;save();render()}
const chMois=d=>{moisCal=decaler(moisCal||cle().slice(0,7),d);jourCal=null;render()};

const coursCarte=(k,j)=>{const f=estFait(k,j),a=(k.appels||{})[j];
return`<div class="carte pile"><span class="heure">${esc(k.heures||'Heure à renseigner')}</span><span class="titre-carte">${esc(k.nom)}</span><span class="secondaire-texte">${esc((et(k.etabId)||{}).nom||'')} · ${nb(k.eleves.length,'élève')}</span>${f||a?`<div class="puces">${f?pastille('✓ Cours fait'+(k.faits[j]?' · '+fh(k.faits[j])+' h':''),'ok'):''}${a?pastille('✓ Appel fait · '+appelTexte(a),'ok'):''}</div>`:''}${j<=cle()?`<div class="grille2"><button class="btn" onclick="go('appel','${k.id}','${j}')">Faire l’appel</button><button class="btn" aria-pressed="${f}" onclick="basculeFait('${k.id}','${j}')">${f?'✓ Cours fait':'Cours fait'}</button></div>`:''}</div>`};
function eCal(){if(vueCal=='taches')return eTaches();if(!moisCal){moisCal=cle().slice(0,7);jourCal=cle()}const m=moisCal,p=m.split('-').map(Number);
const nbj=new Date(p[0],p[1],0).getDate(),dec=(new Date(p[0],p[1]-1,1).getDay()+6)%7;
const ev=S.evenements.filter(e=>e.date.startsWith(m)).sort((a,b)=>a.date.localeCompare(b.date));
const cases=Array(dec).fill('<span></span>').concat(Array.from({length:nbj},(_,i)=>{const d=m+'-'+String(i+1).padStart(2,'0'),n=ev.filter(e=>e.date==d).length+S.taches.filter(t=>t.statut!='fait'&&t.echeance&&t.echeance.date==d).length;
return`<button class="jour${d==cle()?' auj':''}${d==jourCal?' sel':''}" aria-label="${i+1}${n?', '+nb(n,'événement'):''}" onclick="jourCal=jourCal=='${d}'?null:'${d}';render()">${i+1}${n?'<i class="point"></i>':''}</button>`}));
const l=jourCal?ev.filter(e=>e.date==jourCal):ev;
const cours=jourCal?coursLe(new Date(...jourCal.split('-').map((x,i)=>i==1?x-1:+x))):[];
const coursHtml=jourCal?`<h2 class="section">Cours · ${esc(dateCourte(jourCal))}</h2>${cours.length?cours.map(k=>coursCarte(k,jourCal)).join(''):'<p class="secondaire-texte">Aucun cours ce jour-là. Les cours viennent des jours renseignés dans chaque classe.</p>'}${l.length?'<h2 class="section">Événements</h2>':''}`:'';
return entete('Calendrier',{bas:segCal()+navMois(m,'chMois')})
+`<main class="contenu"><div class="carte"><div class="grille-cal">${['L','M','M','J','V','S','D'].map(x=>`<span class="sem">${x}</span>`).join('')}${cases.join('')}</div></div>
${coursHtml}${l.length?l.map(carteEvt).join(''):(jourCal?'':vide('calendrier','Aucun événement ce mois-ci.'))}${jourCal?tachesDuJourHtml(jourCal):''}</main>
<button class="flottant" onclick="editEvt()">${ic('plus',20)} Événement</button>`}

function editEvt(id,preset){const ex=id?S.evenements.find(e=>e.id==id):null,v=ex||preset||{date:jourCal||cle()};
  form(ex?'Modifier l’événement':'Ajouter un événement',[['date','Date','type=date required'],['titre','Titre (ex. Rattrapage, Devoir 2, Composition)','required'],['type','Type','',TYPES],['classeId','Classe','',[['','Toutes les classes'],...S.classes.map(c=>[c.id,c.nom])]],['','','extra-debut'],['heures','','heures'],['compte','Comptage dans les finances','',[['normal','Heures normales'],['sup','Heures supplémentaires'],['non','Non payé']]],['','','extra-fin'],['statut','Statut','',[['','À faire'],['fait','Fait'],['nonfait','Non fait']]],['note','Remarque (facultatif)']],v,o=>{
    const sup=o.type=='Cours supplémentaire';
    if(sup){if(!o.classeId){message('Choisissez la classe du cours supplémentaire.');return false}if(!o.h1||!o.h2||o.h2<=o.h1){message('Indiquez l’heure de début et de fin (la fin après le début).');return false}}
    const r={date:o.date,titre:o.titre,type:o.type,classeId:o.classeId,statut:o.statut,note:o.note,heures:sup?heureTexte(o.h1,o.h2):'',compte:sup?(o.compte||'normal'):''};
    if(ex)Object.assign(ex,r);else S.evenements.push({id:uid(),...r});moisCal=o.date.slice(0,7);if(sup)moisFin=o.date.slice(0,7);save();render()},
    ex?()=>annulable('Événement supprimé',()=>{S.evenements=S.evenements.filter(e=>e.id!=id)}):null);
  const sel=document.querySelector('.feuille [name=type]'),bloc=document.getElementById('extraCours');
  if(sel&&bloc){const maj=()=>{bloc.hidden=sel.value!='Cours supplémentaire'};sel.onchange=maj;maj()}}
