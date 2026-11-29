/* État de l'appli et petites fonctions communes. La forme des données ne change pas. */
let S={etabs:[],classes:[],saved:null},V={n:'classes'};
const uid=()=>Math.random().toString(36).slice(2,9);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const cl=id=>S.classes.find(c=>c.id==id),et=id=>S.etabs.find(e=>e.id==id);
const nb=(n,m)=>n+' '+m+(n>1?'s':'');
const tel=t=>{const d=String(t||'').replace(/\D/g,'');return d.length==8?'223'+d:d};
const dateFr=t=>new Date(t).toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'});
function save(){Store.save(S)}
/* Fait un changement, l'enregistre, et propose « Annuler » pendant 5 secondes. */
function annulable(msg,fait){const avant=JSON.stringify(S);fait();save();render();message(msg,()=>{S=JSON.parse(avant);save();render()})}
