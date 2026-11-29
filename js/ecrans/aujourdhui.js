/* Écran « Aujourd'hui » : les cours du jour, avec « Faire l'appel ». Les jours sont lus dans le champ « Jour(s) de cours ». */
const JOURS=['dim','lun','mar','mer','jeu','ven','sam'];
const cle=(d=new Date())=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const joursDe=t=>String(t||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').match(/\b(lun|mar|mer|jeu|ven|sam|dim)/g)||[];
const debut=h=>{const m=String(h||'').match(/(\d{1,2})\s*h\s*(\d{2})?/i);return m?+m[1]*60+(+m[2]||0):1e4};
const coursLe=d=>{const j=JOURS[d.getDay()];return S.classes.filter(c=>joursDe(c.jours).includes(j)).sort((a,b)=>debut(a.heures)-debut(b.heures))};
const coursDuJour=()=>coursLe(new Date());

function eAuj(){const l=coursDuJour(),k=cle(),sansJour=S.classes.some(c=>!joursDe(c.jours).length);
const cartes=l.map(c=>{const e=et(c.etabId)||{},a=(c.appels||{})[k];
return`<div class="carte"><div class="ligne"><span class="heure">${esc(c.heures||'Heure à renseigner')}</span>${a?pastille('✓ Appel fait · '+nb(a.absents.length,'absent'),'ok'):''}</div><span class="titre-carte">${esc(c.nom)}</span><p class="secondaire-texte">${esc(e.nom||'')} · ${nb(c.eleves.length,'élève')}</p><button class="btn principal" style="margin-top:12px" onclick="go('appel','${c.id}')">Faire l’appel</button><button class="btn" style="margin-top:8px" onclick="go('lecon','${c.id}')">Cahier de texte</button></div>`}).join('');
const evs=S.evenements.filter(e=>e.date==k).map(e=>`<div class="carte"><div class="ligne"><span class="titre-carte">${esc(e.titre)}</span>${pastille(e.type,'compo')}</div></div>`).join('');
return`<header class="entete"><div class="haut-date">${LOGO}<span>${esc(dateFr(Date.now()))}</span></div><h1 style="margin-top:12px">Bonjour</h1><p class="sous">${l.length?nb(l.length,'cours')+' aujourd’hui':'Pas de cours aujourd’hui'}</p></header>`
+`<main class="contenu">${evs}${cartes||(evs?'':vide('calendrier','Aucun cours prévu aujourd’hui.'))}${sansJour&&S.classes.length?'<p class="secondaire-texte">Pour voir vos cours ici, renseignez les jours de cours (ex. lundi, jeudi) dans la fiche de chaque classe.</p>':''}</main>`}
