/* Navigation et démarrage. Un écran = un fichier dans js/ecrans/. */
const ECR={auj:eAuj,appel:eAppel,classes:eClasses,classe:eClasse,notes:eNotes,cal:()=>bientot('Calendrier',2),fin:()=>bientot('Finances',3),plus:ePlus,etabs:eEtabs,sauve:eSauve,export:eExport};
const ONGLET={auj:'auj',appel:'auj',classes:'classes',classe:'classes',cal:'cal',fin:'fin',plus:'plus',etabs:'plus',sauve:'plus',export:'plus'};
const TABS=[['auj','Aujourd’hui','calendrier'],['classes','Classes','classes'],['cal','Calendrier','horloge'],['fin','Finances','argent'],['plus','Plus','plus3']];
function go(n,id,d){V={n,id,d};render();scrollTo(0,0)}
function render(){document.getElementById('app').innerHTML=ECR[V.n]();
const b=document.getElementById('barre'),o=ONGLET[V.n];
const plein=V.n=='notes'||V.n=='appel';document.body.classList.toggle('saisie',plein);b.hidden=plein;
b.innerHTML=TABS.map(t=>`<button class="onglet"${o==t[0]?' aria-current="page"':''} onclick="go('${t[0]}')"><span class="puce">${ic(t[2])}</span>${t[1]}</button>`).join('')}
Store.load().then(s=>{if(s)S=s;render()});
if('serviceWorker' in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
