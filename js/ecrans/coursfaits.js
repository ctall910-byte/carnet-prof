/* Cours faits d'un établissement pour un mois : résumé, liste modifiable (durée, date, retrait), ajout, cours à confirmer.
   Les cours viennent de « Cours fait » (emploi du temps) et des événements « Cours supplémentaire » marqués Fait. */
let LCF=[];
function eCoursFaits(){const e=et(V.id);if(!e){V={n:'fin'};return eFin()}
  const m=mfin(),c=calc(e,m),l=coursDuMois(e,m),man=(S.heures[hk(m,e.id)]||{}).h||0,aconf=aConfirmerMois(e,m);LCF=l;
  const g={};l.forEach(k=>{const x=g[k.classe]||(g[k.classe]={n:0,h:0});x.n++;if(k.compte!='non')x.h+=k.h||0});
  const lignes=l.map((k,i)=>`<button class="carte carte-lien" onclick="actionCours(${i})"><span class="ligne"><span class="heure">${esc(dateCourte(k.date))}</span>${k.compte=='sup'?pastille('Heures sup.','attente'):k.compte=='non'?pastille('Non payé','alerte'):k.t=='s'?pastille('Supplémentaire','compo'):''}</span><span class="titre-carte">${esc(k.classe)}</span><span class="secondaire-texte">${k.heures?esc(k.heures)+' · ':''}${k.h?fh(k.h)+' h':'durée à renseigner'}</span></button>`).join('');
  return entete('Cours faits',{retour:['fin','','Finances'],sous:esc(e.nom),bas:navMois(m,'chFin')})
  +`<main class="contenu"><div class="carte pile"><div class="ligne"><span class="titre-carte">${nb(l.length,'cours')}</span><b>${fh(c.h+c.s)} h payées</b></div>${Object.keys(g).map(k=>`<div class="ligne"><span>${esc(k)}</span><span class="secondaire-texte">${nb(g[k].n,'cours')} · ${fh(g[k].h)} h</span></div>`).join('')}${c.s?`<div class="ligne"><span>Dont heures supplémentaires</span><b>${fh(c.s)} h</b></div>`:''}${c.extraNon?`<div class="ligne"><span>Non payé</span><b>${fh(c.extraNon)} h</b></div>`:''}${man?`<div class="ligne"><span>Heures ajoutées à la main</span><b>${fh(man)} h</b></div>`:''}</div>
<div class="grille2"><button class="btn principal" onclick="ajouterFait('${e.id}')">+ Cours fait</button><button class="btn" onclick="ajouterSupp('${e.id}')">+ Cours supplémentaire</button></div>
${lignes||vide('horloge','Aucun cours noté ce mois-ci.')}${aconf.length?aConfirmerCarte(aconf):''}</main>`}

function actionCours(i){const k=LCF[i];if(!k)return;
  if(k.t=='n')choix(dateCourte(k.date)+' · '+k.classe,'Que voulez-vous faire de ce cours ?',[['Modifier la durée',()=>dureeFait(k)],['Changer la date',()=>dateFait(k)],['Retirer ce cours',()=>retirerFait(k),'danger'],['Annuler',()=>{}]]);
  else choix(dateCourte(k.date)+' · '+k.classe,'Cours supplémentaire.',[['Modifier',()=>editEvt(k.id)],['Marquer « non fait »',()=>statutEvt(k.id,'nonfait')],['Retirer ce cours',()=>annulable('Cours retiré',()=>{S.evenements=S.evenements.filter(x=>x.id!=k.id)}),'danger'],['Annuler',()=>{}]])}
function dureeFait(k){form('Durée du cours',[['h','Durée en heures (ex. 2 ou 1,5)','required inputmode=decimal']],{h:k.h},o=>{const h=num(o.h);if(!(h>0)){message('Durée invalide.');return false}annulable('Durée modifiée ✓',()=>{cl(k.cid).faits[k.date]=h})})}
function dateFait(k){form('Changer la date',[['date','Nouvelle date','type=date required']],{date:k.date},o=>{const c=cl(k.cid);
  if(o.date>cle()){message('La date doit être aujourd’hui ou avant.');return false}
  if(o.date==k.date)return;if(c.faits[o.date]!=null){message('Un cours est déjà noté ce jour-là pour cette classe.');return false}
  annulable('Date modifiée ✓',()=>{c.faits[o.date]=c.faits[k.date];delete c.faits[k.date]})})}
function retirerFait(k){annulable('Cours retiré',()=>{delete cl(k.cid).faits[k.date]})}
function ajouterFait(eid){const cls=S.classes.filter(c=>c.etabId==eid);if(!cls.length){message('Aucune classe dans cet établissement.');return}
  const m=mfin(),aj=cle(),fin=m+'-'+String(new Date(+m.slice(0,4),+m.slice(5,7),0).getDate()).padStart(2,'0'),d0=fin>aj?aj:fin;
  form('Ajouter un cours fait',[['classeId','Classe','',cls.map(c=>[c.id,c.nom])],['date','Date du cours','type=date required'],['h','Durée en heures (ex. 2 ou 1,5)','required inputmode=decimal']],{classeId:cls[0].id,date:d0,h:dureeCours(cls[0])||''},o=>{
    const c=cl(o.classeId),h=num(o.h);if(!c||!(h>0)){message('Indiquez une durée valide.');return false}
    if(o.date>cle()){message('La date doit être aujourd’hui ou avant.');return false}
    if(c.faits&&c.faits[o.date]!=null){message('Un cours est déjà noté ce jour-là pour cette classe. Pour une deuxième séance, utilisez « + Cours supplémentaire ».');return false}
    annulable('Cours ajouté ✓',()=>{c.faits=c.faits||{};c.faits[o.date]=h;if(c.nonfaits)delete c.nonfaits[o.date]})})}
function ajouterSupp(eid){const cls=S.classes.filter(c=>c.etabId==eid);if(!cls.length){message('Aucune classe dans cet établissement.');return}
  editEvt(null,{type:'Cours supplémentaire',statut:'fait',date:cle(),classeId:cls[0].id,compte:'normal'})}

/* Cours prévus ce mois-là (jusqu'à hier) qui n'ont ni « fait », ni appel, ni « pas eu lieu ». */
function aConfirmerMois(e,m){const out=[],auj=cle(),p=m.split('-').map(Number),n=new Date(p[0],p[1],0).getDate();
  for(let d=1;d<=n;d++){const k=m+'-'+String(d).padStart(2,'0');if(k>=auj)break;const jour=JOURS[new Date(p[0],p[1]-1,d).getDay()];
    S.classes.filter(c=>c.etabId==e.id&&joursDe(c.jours).includes(jour)).forEach(c=>{const d0=debutClasse(c);if(!d0||k<d0)return;
      if((c.faits&&c.faits[k]!=null)||(c.appels&&c.appels[k])||(c.nonfaits&&c.nonfaits[k]))return;out.push({c,k})})}
  return out}
function aConfirmerCarte(l){const aff=l.slice(0,8);
  return`<div class="carte pile"><div class="ligne"><span class="titre-carte">Prévus mais non notés</span>${pastille(String(l.length),'attente')}</div><p class="secondaire-texte">Ces cours étaient prévus. Étaient-ils faits ?</p>${aff.map(x=>`<div class="confirme"><span>${esc(dateCourte(x.k))} · ${esc(x.c.nom)}${x.c.heures?' · '+esc(x.c.heures):''}</span><div class="grille2"><button class="btn" onclick="basculeFait('${x.c.id}','${x.k}')">✓ Fait</button><button class="btn" onclick="pasEuLieu('${x.c.id}','${x.k}')">Pas eu lieu</button></div></div>`).join('')}${l.length>aff.length?`<p class="secondaire-texte">+ ${l.length-aff.length} autres</p>`:''}</div>`}
