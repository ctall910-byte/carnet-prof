/* Navigation et démarrage. Un écran = un fichier dans js/ecrans/. */
const VERSION='10.3'; /* À changer à chaque mise à jour : ici, dans sw.js et dans les ?v= de index.html */
const ECR={eleves:eEleves,calcul:eCalcul,auj:eAuj,appel:eAppel,appels:eAppels,notesliste:eNotesListe,reglages:eReglages,securite:eSecurite,tache:eTache,coursfaits:eCoursFaits,rappels:eRappels,guide:eGuide,nouveautes:eNouveautes,annee:eAnnee,cahierpdf:eCahierPdf,absencespdf:eAbsencesPdf,exportnotes:eExportNotes,maj:eMaj,cahier:eCahier,lecon:eLecon,releve:eReleve,classes:eClasses,classe:eClasse,notes:eNotes,cal:eCal,fin:eFin,plus:ePlus,etabs:eEtabs,sauve:eSauve,export:eExport};
const ONGLET={eleves:'classes',calcul:'classes',auj:'auj',appel:'auj',appels:'classes',notesliste:'classes',reglages:'plus',securite:'plus',tache:'cal',coursfaits:'fin',rappels:'plus',guide:'plus',nouveautes:'plus',annee:'plus',cahierpdf:'classes',absencespdf:'classes',exportnotes:'classes',maj:'plus',cahier:'classes',lecon:'classes',releve:'fin',classes:'classes',classe:'classes',cal:'cal',fin:'fin',plus:'plus',etabs:'plus',sauve:'plus',export:'plus'};
const TABS=[['auj','Aujourd’hui','calendrier'],['classes','Classes','classes'],['cal','Calendrier','horloge'],['fin','Finances','argent'],['plus','Plus','plus3']];
/* Bouton « retour » du téléphone : chaque écran est une page de l'historique. */
let pile=0;
const garde=()=>({n:V.n,id:V.id,d:V.d});
const pousse=(s,r)=>{try{r?history.replaceState(s,''):history.pushState(s,'')}catch(e){}};
function go(n,id,d){V={n,id,d};pousse(garde());pile++;render();scrollTo(0,0)}
function retour(n,id){if(pile>0)history.back();else go(n,id||undefined)}
addEventListener('popstate',e=>{const m=document.querySelector('.fond-modal'),s=e.state;if(m){m.remove();return}
if(!s)return;if(s.m){history.back();return}
if(s.n==V.n&&s.id==V.id&&s.d==V.d)return;
pile=Math.max(0,pile-1);V={n:s.n,id:s.id,d:s.d};render();scrollTo(0,0)});
function render(){ini();document.getElementById('app').innerHTML=ECR[V.n]();
const b=document.getElementById('barre'),o=ONGLET[V.n];
const plein=V.n=='notes'||V.n=='calcul'||V.n=='appel'||V.n=='lecon'||V.n=='exportnotes'||['guide','nouveautes','annee','cahierpdf','absencespdf'].includes(V.n);document.body.classList.toggle('saisie',plein);b.hidden=plein;
b.innerHTML=TABS.map(t=>`<button class="onglet"${o==t[0]?' aria-current="page"':''} onclick="go('${t[0]}')"><span class="puce">${ic(t[2])}</span>${t[1]}</button>`).join('')}
appliqueTheme();appliqueTaille();pinVerrouille();pousse(garde(),true);
{const d=document.getElementById('demarrage');if(d){document.getElementById('ver').textContent='Version '+VERSION;document.getElementById('logo-gr').innerHTML=LOGO;setTimeout(()=>{d.style.opacity=0;setTimeout(()=>d.remove(),260)},900)}}
Store.load().then(s=>{if(s)S=s;render();Fichier.init().then(()=>{if(V.n=='sauve')render()});Rappels.demarrer();MajApk.auto();Guide.demarrer()});
/* Mise à jour automatique : on cherche une nouvelle version à chaque ouverture, et on recharge une fois quand elle est prête. */
if('serviceWorker' in navigator){let rech=false;
navigator.serviceWorker.addEventListener('controllerchange',()=>{if(rech)return;rech=true;location.reload()});
addEventListener('load',()=>navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(r=>{r.update();document.addEventListener('visibilitychange',()=>{if(!document.hidden)r.update()})}).catch(()=>{}))}
