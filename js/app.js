const COL=['#0f766e','#1d4ed8','#b45309','#7e22cc','#be123c','#4d7c0f'];
let S={etabs:[],classes:[],saved:null},V={n:'home'};
const uid=()=>Math.random().toString(36).slice(2,9);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function save(){Store.save(S)}
const cl=id=>S.classes.find(c=>c.id==id),et=id=>S.etabs.find(e=>e.id==id);
function go(n,id,d){V={n,id,d};render();scrollTo(0,0)}
function tel(t){let d=String(t||'').replace(/\D/g,'');return d.length==8?'223'+d:d}
function contact(r,n,t){if(!n&&!t)return'';const d=tel(t);return`<div class="ct"><span>${r} : ${esc(n||'—')}</span>${d?`<a href="tel:+${d}">Appeler</a><a href="https://wa.me/${d}">WhatsApp</a>`:''}</div>`}
function form(t,f,v,ok){const d=document.createElement('div');d.className='ov';
d.innerHTML=`<form class="md"><h2>${t}</h2>${f.map(x=>`<label>${x[1]}${x[3]?`<select name="${x[0]}">${x[3].map(o=>`<option ${v&&v[x[0]]==o?'selected':''}>${o}</option>`).join('')}</select>`:x[2]=='area'?`<textarea name="${x[0]}" rows="8"></textarea>`:`<input name="${x[0]}" value="${esc(v&&v[x[0]]||'')}" ${x[2]||''}>`}</label>`).join('')}<div class="row"><button type="button" class="ghost">Annuler</button><button class="pri">Enregistrer</button></div></form>`;
document.body.appendChild(d);const fm=d.firstChild,close=()=>d.remove();
fm.querySelector('.ghost').onclick=close;d.onclick=e=>{if(e.target==d)close()};
fm.onsubmit=e=>{e.preventDefault();const o={};new FormData(fm).forEach((x,k)=>o[k]=String(x).trim());if(ok(o)!==false)close()};
const i=fm.querySelector('input,textarea');if(i)i.focus()}
function ask(m,ok){const d=document.createElement('div');d.className='ov';d.innerHTML=`<div class="md"><p>${m}</p><div class="row"><button class="ghost">Annuler</button><button class="pri">Confirmer</button></div></div>`;document.body.appendChild(d);
const b=d.querySelectorAll('button');b[0].onclick=()=>d.remove();b[1].onclick=()=>{d.remove();ok()}}
function editEtab(id){const v=id?et(id):null;form(v?'Modifier l’établissement':'Nouvel établissement',[['nom','Nom de l’établissement','required'],['proviseur','Proviseur (nom)'],['provTel','Téléphone du proviseur','type=tel'],['censeur','Censeur (nom)'],['censTel','Téléphone du censeur','type=tel']],v,o=>{if(v)Object.assign(v,o);else S.etabs.push({id:uid(),color:COL[S.etabs.length%6],...o});save();render()});
if(v){const b=document.querySelector('.md .row');const x=document.createElement('button');x.type='button';x.className='ghost';x.style.color='var(--bad)';x.textContent='Supprimer';x.onclick=()=>ask('Supprimer cet établissement et toutes ses classes ?',()=>{S.classes=S.classes.filter(c=>c.etabId!=id);S.etabs=S.etabs.filter(e=>e.id!=id);save();document.querySelector('.ov').remove();go('home')});b.prepend(x)}}
function editClasse(id,eid){const v=id?cl(id):null;form(v?'Modifier la classe':'Nouvelle classe',[['nom','Nom de la classe (ex. 10e Commune)','required'],['jours','Jour(s) de cours (ex. lundi, jeudi)'],['heures','Heure(s) (ex. 8h–10h)'],['resp','Responsable de la classe'],['respTel','Téléphone du responsable','type=tel']],v,o=>{if(v)Object.assign(v,o);else S.classes.push({id:uid(),etabId:eid,eleves:[],devoirs:[],...o});save();render()})}
function addEleve(cid){form('Ajouter un élève',[['nom','Nom et prénom','required']],null,o=>{cl(cid).eleves.push({id:uid(),nom:o.nom});save();render()})}
function addDevoir(cid){form('Nouvelle note',[['titre','Titre (ex. Devoir 1)','required'],['type','Type',null,['Note de classe','Note de compo']],['bareme','Barème (note maximale)','required inputmode=decimal value=20']],{bareme:20},o=>{const b=parseFloat(o.bareme.replace(',','.'));if(!(b>0)){alert('Barème invalide');return false}cl(cid).devoirs.push({id:uid(),titre:o.titre,type:o.type,bareme:b,notes:{}});save();render()})}
function parseNames(rows){const out=[];rows.forEach(r=>{const c=(Array.isArray(r)?r:[r]).map(x=>String(x==null?'':x).trim()).filter(Boolean);if(!c.length)return;let n=c.length>1&&/^\d+[.)]?$/.test(c[0])?c[1]:c[0];if(/^(n°|n|num|numéro|nom|noms|nom et prénom|liste)\b/i.test(n)&&out.length==0)return;out.push(n)});return out}
function addNames(cid,names){const c=cl(cid);names.forEach(n=>c.eleves.push({id:uid(),nom:n}));save();render()}
function importXls(cid,file){if(!file)return;if(typeof XLSX=='undefined'){alert('L’import Excel a besoin d’internet. Utilise « Coller une liste » en attendant.');return}
const r=new FileReader();r.onload=e=>{try{const w=XLSX.read(e.target.result,{type:'array'});const rows=XLSX.utils.sheet_to_json(w.Sheets[w.SheetNames[0]],{header:1});const n=parseNames(rows);if(!n.length){alert('Aucun nom trouvé dans le fichier.');return}ask(n.length+' élèves trouvés (premier : '+esc(n[0])+'). Les ajouter à la classe ?',()=>addNames(cid,n))}catch(x){alert('Fichier illisible.')}};r.readAsArrayBuffer(file)}
function pasteList(cid){form('Coller une liste',[['txt','Un élève par ligne (copié depuis Word ou Excel)','area']],null,o=>{const n=parseNames(o.txt.split(/\n/));if(!n.length)return false;addNames(cid,n)})}
function exportClasse(cid){const c=cl(cid);if(typeof XLSX=='undefined'){alert('Export indisponible.');return}
const a=[['N°','Nom et prénom',...c.devoirs.map(d=>d.titre+' (/'+d.bareme+')')]];c.eleves.forEach((e,i)=>a.push([i+1,e.nom,...c.devoirs.map(d=>d.notes[e.id]==null?'':d.notes[e.id])]));
const w=XLSX.utils.book_new();XLSX.utils.book_append_sheet(w,XLSX.utils.aoa_to_sheet(a),c.nom.replace(/[:\\\/?*\[\]]/g,' ').slice(0,31)||'Classe');
XLSX.writeFile(w,'notes-'+c.nom.replace(/[^\w-]+/g,'-')+'.xlsx')}
function setNote(i,cid,did){const d=cl(cid).devoirs.find(x=>x.id==did),v=i.value.trim().replace(',','.');
if(v===''){delete d.notes[i.dataset.e];i.classList.remove('bad');save();return}
const n=Number(v);if(isNaN(n)||n<0||n>d.bareme){i.classList.add('bad');return}i.classList.remove('bad');d.notes[i.dataset.e]=n;save()}
function nx(e){if(e.key!='Enter')return;e.preventDefault();const l=[...document.querySelectorAll('.sr input')],i=l.indexOf(e.target);(l[i+1]||e.target).focus()}
function vHome(){const old=!S.saved||Date.now()-S.saved>7*864e5;let h='<h1>Mes établissements</h1>';
if((S.etabs.length)&&old)h+='<div class="banner">Pense à faire une sauvegarde : tes données ne sont que dans ce téléphone.</div>';
if(!S.etabs.length)h+='<p class="empty">Commence par ajouter l’établissement où tu enseignes.</p>';
S.etabs.forEach(e=>{h+=`<section class="card" style="--c:${e.color}"><div class="row"><h2>${esc(e.nom)}</h2><button class="ghost" onclick="editEtab('${e.id}')">Modifier</button></div>${contact('Proviseur',e.proviseur,e.provTel)}${contact('Censeur',e.censeur,e.censTel)}${S.classes.filter(c=>c.etabId==e.id).map(c=>`<button class="cls" onclick="go('cl','${c.id}')"><b>${esc(c.nom)}</b><span>${esc([c.jours,c.heures].filter(Boolean).join(' · ')||'Jours et heures à renseigner')} — ${c.eleves.length} élèves</span></button>`).join('')}<button class="add" onclick="editClasse(null,'${e.id}')">+ Ajouter une classe</button></section>`});
return h+'<button class="big" onclick="editEtab()">+ Ajouter un établissement</button>'}
function vCl(){const c=cl(V.id),e=et(c.etabId);let h=`<button class="ghost" onclick="go('home')">‹ Retour</button><h1>${esc(c.nom)}</h1><section class="card" style="--c:${e.color}"><div class="row"><b>${esc(e.nom)}</b><button class="ghost" onclick="editClasse('${c.id}')">Modifier</button></div><div class="ct">${esc([c.jours,c.heures].filter(Boolean).join(' · '))}</div>${contact('Responsable',c.resp,c.respTel)}</section>`;
h+='<div class="row"><h3>Notes</h3><button class="ghost" onclick="addDevoir(\''+c.id+'\')">+ Note</button></div>';
if(!c.devoirs.length)h+='<p class="empty">Aucune note créée. Ajoute un devoir avec son barème.</p>';
c.devoirs.forEach(d=>{const k=Object.keys(d.notes).length;h+=`<button class="dv" onclick="go('sa','${c.id}','${d.id}')"><b>${esc(d.titre)} (/${d.bareme})</b><span>${k}/${c.eleves.length}</span></button>`});
h+=`<div class="row"><h3>Élèves (${c.eleves.length})</h3><button class="ghost" onclick="addEleve('${c.id}')">+ Élève</button></div><div class="row" style="justify-content:flex-start;flex-wrap:wrap"><label class="ghost" style="padding:10px;cursor:pointer;color:var(--pri)">Importer Excel<input type="file" accept=".xlsx,.xls,.csv" hidden onchange="importXls('${c.id}',this.files[0])"></label><button class="ghost" onclick="pasteList('${c.id}')">Coller une liste</button><button class="ghost" onclick="exportClasse('${c.id}')">Exporter Excel</button></div>`;
c.eleves.forEach((x,i)=>h+=`<div class="sr"><span>${i+1}. ${esc(x.nom)}</span><button class="ghost" aria-label="Retirer ${esc(x.nom)}" onclick="delEleve('${c.id}','${x.id}')">✕</button></div>`);
return h+`<button class="add" style="margin-top:20px;color:var(--bad)" onclick="delClasse('${c.id}')">Supprimer cette classe</button>`}
function delEleve(c,id){ask('Retirer cet élève et ses notes ?',()=>{const k=cl(c);k.eleves=k.eleves.filter(x=>x.id!=id);k.devoirs.forEach(d=>delete d.notes[id]);save();render()})}
function delClasse(id){ask('Supprimer cette classe, ses élèves et ses notes ?',()=>{S.classes=S.classes.filter(c=>c.id!=id);save();go('home')})}
function vSa(){const c=cl(V.id),d=c.devoirs.find(x=>x.id==V.d);let h=`<button class="ghost" onclick="go('cl','${c.id}')">‹ ${esc(c.nom)}</button><h1>${esc(d.titre)} (/${d.bareme})</h1><p class="msg">${esc(d.type)} — Entrée passe à l’élève suivant. Une case rouge dépasse le barème et n’est pas enregistrée.</p>`;
if(!c.eleves.length)h+='<p class="empty">Ajoute d’abord des élèves à la classe.</p>';
c.eleves.forEach((x,i)=>h+=`<label class="sr"><span>${i+1}. ${esc(x.nom)}</span><input inputmode="decimal" data-e="${x.id}" value="${d.notes[x.id]==null?'':d.notes[x.id]}" oninput="setNote(this,'${c.id}','${d.id}')" onkeydown="nx(event)"></label>`);
return h+`<button class="add" style="margin-top:20px;color:var(--bad)" onclick="delDevoir('${c.id}','${d.id}')">Supprimer cette note</button>`}
function delDevoir(c,id){ask('Supprimer ce devoir et toutes ses notes ?',()=>{const k=cl(c);k.devoirs=k.devoirs.filter(d=>d.id!=id);save();go('cl',c)})}
function vSave(){return`<h1>Sauvegarde</h1><p>Tes données sont enregistrées dans ce téléphone. Fais une sauvegarde régulière et garde le fichier dans ton Drive ou envoie-le sur WhatsApp.</p><p class="msg">Dernière sauvegarde : ${S.saved?new Date(S.saved).toLocaleDateString('fr-FR'):'jamais'}</p><button class="big" onclick="backup()">Enregistrer une sauvegarde</button><h3>Restaurer</h3><label class="add" style="display:block;text-align:center;padding:12px;border:1px dashed var(--line);border-radius:8px;color:var(--pri);cursor:pointer">Choisir un fichier de sauvegarde<input type="file" accept=".json" hidden onchange="restore(this.files[0])"></label>`}
function backup(){const d=new Date().toISOString().slice(0,10),a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(S)],{type:'application/json'}));a.download='sauvegarde-mes-classes-'+d+'.json';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000);S.saved=Date.now();save();render()}
function restore(f){if(!f)return;const r=new FileReader();r.onload=e=>{try{const o=JSON.parse(e.target.result);if(!Array.isArray(o.etabs)||!Array.isArray(o.classes))throw 0;ask('Remplacer toutes les données actuelles par cette sauvegarde ?',()=>{S=o;save();go('home')})}catch(x){alert('Ce fichier n’est pas une sauvegarde valide.')}};r.readAsText(f)}
function render(){document.getElementById('app').innerHTML=({home:vHome,cl:vCl,sa:vSa,save:vSave})[V.n]();
const s=V.n=='save';document.getElementById('n1').toggleAttribute('aria-current',!s);document.getElementById('n2').toggleAttribute('aria-current',s)}
Store.load().then(s=>{if(s)S=s;render()});
if('serviceWorker' in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
