/* Pièces réutilisables : icônes Lucide, en-tête, pastille, contact, état vide, message, feuille de saisie. */
const IC={
phone:'<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
message:'<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
calendrier:'<path d="M8 2v4M16 2v4M3 10h18"/><rect width="18" height="18" x="3" y="4" rx="2"/>',
classes:'<path d="M21.42 10.92a1 1 0 0 0-.02-1.84L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.83l8.57 3.91a2 2 0 0 0 1.66 0z"/><path d="M22 10v6M6 12.5V16a6 3 0 0 0 12 0v-3.5"/>',
horloge:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
argent:'<rect width="20" height="12" x="2" y="6" rx="2"/><circle cx="12" cy="12" r="2"/><path d="M6 12h.01M18 12h.01"/>',
plus3:'<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',
loupe:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
gauche:'<path d="m15 18-6-6 6-6"/>',droite:'<path d="m9 18 6-6-6-6"/>',
monter:'<path d="m18 15-6-6-6 6"/>',descendre:'<path d="m6 9 6 6 6-6"/>',
plus:'<path d="M5 12h14M12 5v14"/>',coche:'<path d="M20 6 9 17l-5-5"/>',x:'<path d="M18 6 6 18M6 6l12 12"/>',
crayon:'<path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/>',
immeuble:'<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2M10 6h4M10 10h4M10 14h4M10 18h4"/>',
bas:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
soleil:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
cadenas:'<rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
actualiser:'<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',
livre:'<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>',
listecoche:'<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>',
presse:'<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/>',
eleveplus:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M19 8v6M22 11h-6"/>',
haut:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m17 8-5-5-5 5"/><path d="M12 3v12"/>',
cloche:'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
aide:'<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>',
archive:'<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"/><path d="M10 12h4"/>',
etoile:'<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
eleves:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>'};
const ic=(n,t=22)=>`<svg width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[n]}</svg>`;

/* retour = [écran, id, libellé] */
function entete(titre,o={}){const r=o.retour;
return`<header class="entete">${r?`<button class="retour" onclick="retour('${r[0]}','${r[1]||''}')">${ic('gauche')}${esc(r[2])}</button>`:''}<div class="ligne"><h1>${esc(titre)}</h1>${o.droite||''}</div>${o.sous?`<p class="sous">${o.sous}</p>`:''}${o.bas||''}</header>`}

const LOGO='<svg class="logo" aria-hidden="true" viewBox="0 0 512 512"><rect width="512" height="512" rx="112" fill="#1B6B57"/><rect x="132" y="92" width="268" height="328" rx="30" fill="#F7F4EE"/><g fill="#E0A030"><rect x="104" y="146" width="56" height="16" rx="8"/><rect x="104" y="204" width="56" height="16" rx="8"/><rect x="104" y="262" width="56" height="16" rx="8"/><rect x="104" y="320" width="56" height="16" rx="8"/></g><g stroke="#1B6B57" stroke-width="40" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M200 186H340"/><path d="M270 186V352"/></g><path d="M344 92h34v78l-17-16-17 16z" fill="#E0A030"/></svg>';
const pastille=(t,c='')=>`<span class="pastille ${c}">${esc(t)}</span>`;

function contact(role,nom,t){if(!nom&&!t)return'';const d=tel(t),q=esc(nom||role);
return`<div class="contact"><div><span class="secondaire-texte">${role}</span><b>${esc(nom||'—')}</b>${t?`<span class="tel">${ic('phone',14)} ${esc(t)}</span>`:''}</div>${d?`<a class="rond" href="tel:+${d}" aria-label="Appeler ${q}">${ic('phone')}</a><a class="rond wa" href="https://wa.me/${d}" aria-label="WhatsApp ${q}">${ic('message')}</a>`:''}</div>`}

const vide=(i,t,b='')=>`<div class="vide">${ic(i,48)}<p>${t}</p>${b}</div>`;

let tm;
function message(t,annuler,etiq){clearTimeout(tm);const o=document.querySelector('.message');if(o)o.remove();
const m=document.createElement('div');m.className='message';m.setAttribute('role','status');
m.innerHTML=`<span>${esc(t)}</span>${annuler?'<button>'+esc(etiq||'Annuler')+'</button>':''}`;document.body.appendChild(m);
if(annuler)m.querySelector('button').onclick=()=>{m.remove();annuler()};
tm=setTimeout(()=>m.remove(),annuler?7000:Math.max(2500,String(t).length*70))}

/* champs = [nom, libellé, attributs, options] ; options = ['texte'] ou [['valeur','texte']] */
const champBase=([n,l,a,o],v)=>`<label>${l}${o?`<select name="${n}">${o.map(p=>{const[k,t]=[].concat(p,p);return`<option value="${esc(k)}"${v&&v[n]==k?' selected':''}>${esc(t)}</option>`}).join('')}</select>`:a=='area'?`<textarea name="${n}" rows="8">${esc(v&&v[n]||'')}</textarea>`:`<input name="${n}" value="${esc(v&&v[n]!=null?v[n]:'')}" ${a||''}>`}</label>`;
function form(t,f,v,ok,sup){const d=document.createElement('div');d.className='fond-modal';
d.innerHTML=`<form class="feuille"><h2>${t}</h2>${f.map(x=>champ(x,v)).join('')}<button class="btn principal">Enregistrer</button>${sup?'<button type="button" class="btn danger" data-sup>Supprimer</button>':''}<button type="button" class="btn" data-ann>Annuler</button></form>`;
pousse({m:1});document.body.appendChild(d);const fm=d.firstChild,fermer=()=>{d.remove();if(history.state&&history.state.m)history.back()};
fm.querySelector('[data-ann]').onclick=fermer;d.onclick=e=>{if(e.target==d)fermer()};
if(sup)fm.querySelector('[data-sup]').onclick=()=>{fermer();sup()};
fm.onsubmit=e=>{e.preventDefault();const o={};new FormData(fm).forEach((x,k)=>o[k]=String(x).trim());if(ok(o)!==false)fermer()};
const i=fm.querySelector('input,textarea');if(i)i.focus()}

/* Petite fenêtre de choix : btns = [[texte, action, 'danger'?]] */
function choix(titre,texte,btns){pousse({m:1});const d=document.createElement('div');d.className='fond-modal';
  d.innerHTML=`<div class="feuille"><h2>${esc(titre)}</h2><p>${esc(texte)}</p>${btns.map((b,i)=>`<button class="btn ${b[2]||''}" data-i="${i}">${esc(b[0])}</button>`).join('')}</div>`;
  document.body.appendChild(d);d.querySelectorAll('button').forEach(x=>x.onclick=()=>{const f=btns[x.dataset.i][1];d.remove();
    /* Le retour arrière arrive en différé : on attend qu'il soit passé avant d'agir, sinon il ferme la fenêtre suivante. */
    if(history.state&&history.state.m){addEventListener('popstate',()=>setTimeout(f),{once:true});history.back()}else f()})}

/* Champs spéciaux d'une classe : jours (cases à cocher) et heures (début, fin). */
const JOURS_UI=[['lun','lundi','Lun'],['mar','mardi','Mar'],['mer','mercredi','Mer'],['jeu','jeudi','Jeu'],['ven','vendredi','Ven'],['sam','samedi','Sam'],['dim','dimanche','Dim']];
const champJours=v=>{const sel=joursDe(v&&v.jours||'');return`<fieldset class="jours"><legend>Jours de cours</legend><div class="jours-choix">${JOURS_UI.map(j=>`<label class="jc"><input type="checkbox" name="j_${j[0]}"${sel.includes(j[0])?' checked':''}><span>${j[2]}</span></label>`).join('')}</div></fieldset>`};
function parseHeures(h){const m=[...String(h||'').matchAll(/(\d{1,2})\s*h\s*(\d{2})?/gi)],f=x=>String(x[1]).padStart(2,'0')+':'+(x[2]||'00');return{d:m[0]?f(m[0]):'',f:m[1]?f(m[1]):''}}
const champHeures=v=>{const p=parseHeures(v&&v.heures);return`<div class="deux"><label>Début du cours<input type="time" name="h1" value="${p.d}"></label><label>Fin du cours<input type="time" name="h2" value="${p.f}"></label></div>`};
const champ=(f,v)=>f[2]=='extra-debut'?'<div id="extraCours" class="pile">':f[2]=='extra-fin'?'</div>':f[2]=='jours'?champJours(v):f[2]=='heures'?champHeures(v):champBase(f,v);
const joursTexte=o=>JOURS_UI.filter(j=>o['j_'+j[0]]).map(j=>j[1]).join(', ');
const heureTexte=(a,b)=>{const f=t=>{const m=String(t).match(/(\d{1,2}):(\d{2})/);return m?(+m[1])+'h'+(m[2]=='00'?'':m[2]):''};const x=f(a),y=f(b);return x&&y?x+'–'+y:x};
