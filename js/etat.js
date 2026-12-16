/* État de l'appli et petites fonctions communes. La forme des données ne change pas. */
let S={etabs:[],classes:[],saved:null},V={n:'auj'};
const uid=()=>Math.random().toString(36).slice(2,9);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const cl=id=>S.classes.find(c=>c.id==id),et=id=>S.etabs.find(e=>e.id==id);
const nb=(n,m)=>n+' '+m+(n>1&&!/[sx]$/.test(m)?'s':'');
const tel=t=>{const d=String(t||'').replace(/\D/g,'');return d.length==8?'223'+d:d};
const dateFr=t=>new Date(t).toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'});
function save(){Store.save(S);if(typeof Fichier!='undefined')Fichier.planifier();if(typeof Natif!='undefined')Natif.planifier();if(typeof Rappels!='undefined')Rappels.planifier()}
/* Fait un changement, l'enregistre, et propose « Annuler » pendant 5 secondes. */
function annulable(msg,fait){const avant=JSON.stringify(S);fait();save();render();message(msg,()=>{S=JSON.parse(avant);save();render()})}
/* Étapes 2 et 3 : argent, mois, dates. */
const fcfa=n=>String(Math.round(n||0)).replace(/\B(?=(\d{3})+(?!\d))/g,'\u00a0')+'\u00a0FCFA';
const num=x=>{const n=parseFloat(String(x||'').replace(/\s/g,'').replace(',','.'));return isNaN(n)?0:n};
const MOIS=['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'];
const moisLib=m=>{const p=m.split('-');return MOIS[+p[1]-1]+' '+p[0]};
const deMois=m=>{const l=moisLib(m);return(/^[aeiouéh]/i.test(l)?'d’':'de ')+l};
const decaler=(m,d)=>{const p=m.split('-').map(Number),x=new Date(p[0],p[1]-1+d,1);return x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')};
const dateCourte=k=>{const p=k.split('-').map(Number);return new Date(p[0],p[1]-1,p[2]).toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'})};
const navMois=(m,f)=>`<div class="ligne nav-mois"><button class="texte-blanc" aria-label="Mois précédent" onclick="${f}(-1)">${ic('gauche')}</button><b>${moisLib(m)}</b><button class="texte-blanc" aria-label="Mois suivant" onclick="${f}(1)">${ic('droite')}</button></div>`;
const trier=c=>{c.eleves=(c.eleves||[]).sort((a,b)=>String(a.nom).localeCompare(String(b.nom),'fr',{sensitivity:'base'}))};
const ini=()=>{S.taches=S.taches||[];if(typeof migreRappels=='function')migreRappels();S.paiements=S.paiements||[];S.heures=S.heures||{};S.evenements=S.evenements||[];S.classes.forEach(trier)};
