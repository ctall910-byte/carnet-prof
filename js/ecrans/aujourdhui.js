/* Écran « Aujourd'hui » : les cours du jour, avec « Faire l'appel ». Les jours sont lus dans le champ « Jour(s) de cours ». */
const JOURS=['dim','lun','mar','mer','jeu','ven','sam'];
const cle=(d=new Date())=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const joursDe=t=>String(t||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').match(/\b(lun|mar|mer|jeu|ven|sam|dim)/g)||[];
const debut=h=>{const m=String(h||'').match(/(\d{1,2})\s*h\s*(\d{2})?/i);return m?+m[1]*60+(+m[2]||0):1e4};
const coursLe=d=>{const j=JOURS[d.getDay()];return S.classes.filter(c=>joursDe(c.jours).includes(j)).sort((a,b)=>debut(a.heures)-debut(b.heures))};
const coursDuJour=()=>coursLe(new Date());

function eAuj(){const l=coursDuJour(),k=cle(),sansJour=S.classes.some(c=>!joursDe(c.jours).length);
const cartes=l.map(c=>{const e=et(c.etabId)||{},a=(c.appels||{})[k],f=estFait(c,k),h=f?c.faits[k]:0;
return`<div class="carte"><span class="heure">${esc(c.heures||'Heure à renseigner')}</span><div class="titre-carte">${esc(c.nom)}</div><p class="secondaire-texte">${esc(e.nom||'')} · ${nb(c.eleves.length,'élève')}</p>${f||a?`<div class="puces" style="margin-top:8px">${f?pastille('✓ Cours fait'+(h?' · '+fh(h)+' h':''),'ok'):''}${a?pastille('✓ Appel fait · '+appelTexte(a),'ok'):''}</div>`:''}<button class="btn principal" style="margin-top:12px" onclick="go('appel','${c.id}')">Faire l’appel</button><div class="grille2" style="margin-top:8px"><button class="btn" onclick="go('lecon','${c.id}')">Cahier de texte</button><button class="btn" aria-pressed="${f}" onclick="basculeFait('${c.id}','${k}')">${f?'✓ Cours fait':'Cours fait'}</button></div></div>`}).join('');
const evs=S.evenements.filter(e=>e.date==k).map(carteEvt).join('');
return`<header class="entete"><div class="haut-date">${LOGO}<span>${esc(dateFr(Date.now()))}</span></div><h1 style="margin-top:6px">Bonjour</h1><p class="sous">${l.length?nb(l.length,'cours')+' aujourd’hui':'Pas de cours aujourd’hui'}</p></header>`
+`<main class="contenu">${evs}${cartes||(evs?'':vide('calendrier','Aucun cours prévu aujourd’hui.'))}${carteTachesAuj()}${aConfirmer()}${sansJour&&S.classes.length?'<p class="secondaire-texte">Pour voir vos cours ici, renseignez les jours de cours (ex. lundi, jeudi) dans la fiche de chaque classe.</p>':''}</main>`}

/* Cours prévus ces 14 derniers jours qui n'ont ni « Cours fait », ni appel, ni « Pas eu lieu ». */
const debutClasse=c=>{if(c.creeLe)return cle(new Date(c.creeLe));const ds=[...Object.keys(c.faits||{}),...Object.keys(c.appels||{}),...(c.cahier||[]).map(x=>x.date)].sort();return ds[0]||null};
function coursOublies(){const out=[],auj=new Date();
  for(let i=1;i<=14;i++){const dj=new Date(auj.getFullYear(),auj.getMonth(),auj.getDate()-i),k=cle(dj),jour=JOURS[dj.getDay()];
    S.classes.forEach(c=>{if(!joursDe(c.jours).includes(jour))return;const d0=debutClasse(c);if(!d0||k<d0)return;
      if((c.faits&&c.faits[k]!=null)||(c.appels&&c.appels[k])||(c.nonfaits&&c.nonfaits[k]))return;out.push({c,k})})}
  return out}
function aConfirmer(){const l=coursOublies();if(!l.length)return'';const aff=V.tout?l:l.slice(0,6);
  return`<div class="carte pile"><div class="ligne"><span class="titre-carte">Cours à confirmer</span>${pastille(String(l.length),'attente')}</div><p class="secondaire-texte">Ces cours étaient prévus. Étaient-ils faits ?</p>${aff.map(x=>`<div class="confirme"><span>${esc(dateCourte(x.k))} · ${esc(x.c.nom)}${x.c.heures?' · '+esc(x.c.heures):''}</span><div class="grille2"><button class="btn" onclick="basculeFait('${x.c.id}','${x.k}')">✓ Fait</button><button class="btn" onclick="pasEuLieu('${x.c.id}','${x.k}')">Pas eu lieu</button></div></div>`).join('')}${l.length>6?`<button class="btn" onclick="V.tout=!V.tout;render()">${V.tout?'Réduire':'+ '+(l.length-6)+' autres'}</button>`:''}</div>`}
function pasEuLieu(cid,k){annulable('Noté : pas eu lieu',()=>{const c=cl(cid);c.nonfaits=c.nonfaits||{};c.nonfaits[k]=true})}
