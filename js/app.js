/* Navigation et démarrage. Un écran = un fichier dans js/ecrans/. */
const ECR={auj:eAuj,appel:eAppel,cahier:eCahier,lecon:eLecon,releve:eReleve,classes:eClasses,classe:eClasse,notes:eNotes,cal:eCal,fin:eFin,plus:ePlus,etabs:eEtabs,sauve:eSauve,export:eExport};
const ONGLET={auj:'auj',appel:'auj',cahier:'classes',lecon:'classes',releve:'fin',classes:'classes',classe:'classes',cal:'cal',fin:'fin',plus:'plus',etabs:'plus',sauve:'plus',export:'plus'};
const TABS=[['auj','Aujourd’hui','calendrier'],['classes','Classes','classes'],['cal','Calendrier','horloge'],['fin','Finances','argent'],['plus','Plus','plus3']];
function go(n,id,d){V={n,id,d};render();scrollTo(0,0)}
function render(){ini();document.getElementById('app').innerHTML=ECR[V.n]();
const b=document.getElementById('barre'),o=ONGLET[V.n];
const plein=V.n=='notes'||V.n=='appel'||V.n=='lecon';document.body.classList.toggle('saisie',plein);b.hidden=plein;
b.innerHTML=TABS.map(t=>`<button class="onglet"${o==t[0]?' aria-current="page"':''} onclick="go('${t[0]}')"><span class="puce">${ic(t[2])}</span>${t[1]}</button>`).join('')}
Store.load().then(s=>{if(s)S=s;render()});
/* Mise à jour automatique : on cherche une nouvelle version à chaque ouverture, et on recharge une fois quand elle est prête. */
if('serviceWorker' in navigator){let rech=false;
navigator.serviceWorker.addEventListener('controllerchange',()=>{if(rech)return;rech=true;location.reload()});
addEventListener('load',()=>navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(r=>{r.update();document.addEventListener('visibilitychange',()=>{if(!document.hidden)r.update()})}).catch(()=>{}))}
