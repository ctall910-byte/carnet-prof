/* Verrou par code PIN (4 chiffres), demandé à chaque ouverture et au retour après plus d'une minute.
   Aide si on oublie : un indice (après 3 erreurs) et un code de secours qui permet de refaire un code sans perdre les données.
   C'est une barrière contre les curieux : les données ne sont pas chiffrées. */
const PIN_K='carnet_pin',PIN_F='carnet_pin_essais';
let PIN={c:'',o:null},NP=null;
const pinLu=()=>{try{return JSON.parse(localStorage.getItem(PIN_K))}catch(e){return null}};
const pinEssais=()=>{try{return JSON.parse(localStorage.getItem(PIN_F))||{n:0,t:0,jusqua:0}}catch(e){return{n:0,t:0,jusqua:0}}};
const norm=s=>String(s||'').toUpperCase().replace(/[^A-Z0-9]/g,'');
const sel=()=>Math.random().toString(36).slice(2)+Date.now().toString(36);
async function pinHash(code,s0){const s=s0+':'+code;
  if(window.crypto&&crypto.subtle&&window.TextEncoder){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s));return[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}
  let h=2166136261;for(const ch of s){h^=ch.charCodeAt(0);h=Math.imul(h,16777619)}return'f'+(h>>>0).toString(16)}
function secoursNouveau(){const A='ABCDEFGHJKLMNPQRSTUVWXYZ23456789',b=new Uint8Array(8);
  if(window.crypto&&crypto.getRandomValues)crypto.getRandomValues(b);else b.forEach((_,i)=>b[i]=Math.random()*256);
  const s=[...b].map(x=>A[x%A.length]).join('');return s.slice(0,4)+'-'+s.slice(4)}
async function pinVerifie(code){const e=pinEssais(),t=Date.now();
  if(e.jusqua>t)return{erreur:'Trop d’essais. Attendez '+Math.ceil((e.jusqua-t)/1000)+' secondes.'};
  const p=pinLu();if(p&&await pinHash(code,p.sel)==p.h){localStorage.removeItem(PIN_F);return{ok:true}}
  e.n=(e.n||0)+1;e.t=(e.t||0)+1;let m='Code incorrect.';if(e.n>=5){e.n=0;e.jusqua=t+60000;m='Trop d’essais. Attendez 60 secondes.'}
  try{localStorage.setItem(PIN_F,JSON.stringify(e))}catch(x){}return{erreur:m}}

/* o = {titre, sous, annuler: true|'verrou', oublie, principal, verifie(code) -> {ok}|{erreur}|{suite}} */
function pinEcran(){let d=document.getElementById('verrou');if(!d){d=document.createElement('div');d.id='verrou';document.body.appendChild(d)}return d}
function clavier(o,err){PIN={c:'',o};pinEcran();pinDessine(err)}
function pinPanneau(html){PIN={c:'',o:null};pinEcran().innerHTML=`<div class="verrou-boite">${html}</div>`}
function pinDessine(err){const o=PIN.o,c=PIN.c,p=pinLu(),ind=o.principal&&p&&p.indice&&(pinEssais().t||0)>=3;
  document.getElementById('verrou').innerHTML=`<div class="verrou-boite"><div class="verrou-logo">${LOGO}</div><h1>${esc(o.titre)}</h1><p class="verrou-sous${err?' err':''}" role="status">${err?'✗ '+esc(err):esc(o.sous||'')}</p>${ind?`<p class="indice">Indice : ${esc(p.indice)}</p>`:''}<div class="points" aria-label="${c.length} chiffres saisis">${[0,1,2,3].map(i=>`<i class="${i<c.length?'plein':''}"></i>`).join('')}</div><div class="pave">${[1,2,3,4,5,6,7,8,9].map(n=>`<button type="button" onclick="pinTouche('${n}')">${n}</button>`).join('')}<button class="sans" disabled aria-hidden="true"></button><button type="button" onclick="pinTouche('0')">0</button><button type="button" aria-label="Effacer le dernier chiffre" onclick="pinTouche('<')">${ic('gauche')}</button></div>${o.annuler?`<button type="button" class="btn" onclick="${o.annuler=='verrou'?'pinVerrouille()':'pinFerme()'}">Annuler</button>`:''}${o.principal&&bioActive()?'<button type="button" class="btn" onclick="bioEssayer()">Utiliser l’empreinte digitale</button>':''}${o.oublie?'<button type="button" class="texte-lien" onclick="pinOublie()">Code oublié ?</button>':''}</div>`}
async function pinTouche(k){const o=PIN.o;if(!o||PIN.occupe)return;
  if(k=='<')PIN.c=PIN.c.slice(0,-1);else if(PIN.c.length<4)PIN.c+=k;
  if(PIN.c.length<4){pinDessine();return}
  const code=PIN.c;PIN.occupe=true;const r=await o.verifie(code);PIN.occupe=false;if(PIN.o!==o)return;
  if(r&&r.erreur){PIN.c='';pinDessine(r.erreur);try{navigator.vibrate&&navigator.vibrate(120)}catch(e){}}
  else if(r&&r.ok)pinFerme()}
function pinFerme(){const d=document.getElementById('verrou');if(d)d.remove();PIN={c:'',o:null};NP=null}
function pinVerrouille(){if(!pinLu())return;clavier({titre:'Carnet du prof',sous:'Entrez votre code',oublie:true,principal:true,verifie:pinVerifie});setTimeout(bioEssayer,400)}
async function bioEssayer(){if(!bioActive())return;const o=PIN.o;if(!o||!o.principal)return;if(await Natif.bio.verifier()&&PIN.o===o){localStorage.removeItem(PIN_F);pinFerme()}}

/* Création d'un code : code, confirmation, indice, code de secours. Rien n'est enregistré avant la dernière étape. */
function creerPin(err,depuisOubli){const an=depuisOubli?'verrou':true;
  clavier({titre:'Choisissez un code',sous:'4 chiffres',annuler:an,verifie:async c1=>{
    clavier({titre:'Confirmez le code',sous:'Saisissez-le encore une fois',annuler:an,verifie:async c2=>{
      if(c1!=c2){creerPin('Les deux codes ne sont pas pareils. Recommencez.',depuisOubli);return{suite:true}}
      NP={code:c1,dep:!!depuisOubli};pinIndice();return{suite:true}}});
    return{suite:true}}},err)}
function pinIndice(){pinPanneau(`<h1>Indice</h1><p>Écrivez un indice qui vous aidera à retrouver le code. <b>N’écrivez pas le code lui-même.</b> Il s’affichera sur l’écran de verrouillage après 3 essais ratés.</p><div class="champs" style="width:100%"><label>Indice (facultatif)<input id="indice" maxlength="60" autocomplete="off" placeholder="Ex. année de naissance de ma fille"></label></div><button type="button" class="btn principal" onclick="pinSecours()">Continuer</button>`)}
function pinSecours(){NP.indice=document.getElementById('indice').value.trim();NP.sec=secoursNouveau();
  pinPanneau(`<h1>Code de secours</h1><p>Si vous oubliez votre code, ce code de secours vous laisse en créer un nouveau, <b>sans perdre vos données</b>.</p><div class="secours" aria-label="Code de secours">${NP.sec}</div><p class="secondaire-texte">Notez-le sur papier ou envoyez-le vous par message. Il ne sera plus affiché.</p><button type="button" class="btn principal" onclick="pinFin()">J’ai noté mon code de secours</button>`)}
async function pinFin(){const a=sel(),b=sel(),dep=NP.dep;
  localStorage.setItem(PIN_K,JSON.stringify({sel:a,h:await pinHash(NP.code,a),indice:NP.indice,sel2:b,sh:await pinHash(norm(NP.sec),b)}));
  localStorage.removeItem(PIN_F);pinFerme();message(dep?'Nouveau code PIN enregistré ✓':'Code PIN activé ✓');render()}
function changerPin(){clavier({titre:'Code actuel',sous:'Entrez votre code actuel',annuler:true,verifie:async c=>{const r=await pinVerifie(c);if(r.ok){creerPin();return{suite:true}}return r}})}
function supprimerPin(){clavier({titre:'Supprimer le code',sous:'Entrez votre code actuel',annuler:true,verifie:async c=>{const r=await pinVerifie(c);if(r.ok){localStorage.removeItem(PIN_K);localStorage.removeItem(PIN_F);message('Code PIN supprimé');render()}return r}})}

/* Code oublié : d'abord le code de secours (données gardées), en dernier recours effacer l'appli. */
function pinOublie(){const p=pinLu();
  pinPanneau(`<h1>Code oublié</h1>${p&&p.sh?'<p>Entrez votre <b>code de secours</b> pour créer un nouveau code. Vos données sont conservées.</p><div class="champs" style="width:100%"><label>Code de secours<input id="secours" autocapitalize="characters" autocomplete="off" placeholder="XXXX-XXXX"></label></div><p class="err" id="sec-err" role="status"></p><button type="button" class="btn principal" onclick="pinSecoursVerifie()">Valider</button>':'<p>Aucun code de secours n’a été créé pour ce code.</p>'}<button type="button" class="btn" onclick="pinVerrouille()">Retour</button><button type="button" class="texte-lien" onclick="pinEffacerPanneau()">Pas de code de secours ? Effacer l’appli</button>`)}
async function pinSecoursVerifie(){const p=pinLu(),v=norm(document.getElementById('secours').value);
  if(p&&p.sh&&v&&await pinHash(v,p.sel2)==p.sh)creerPin(null,true);else document.getElementById('sec-err').textContent='✗ Code de secours incorrect.'}
function pinEffacerPanneau(){pinPanneau(`<h1>Effacer l’appli</h1><p>C’est le dernier recours. <b>Vos données seront perdues</b>, sauf si vous avez un fichier de sauvegarde (.json) à restaurer ensuite.</p><div class="champs" style="width:100%"><label>Pour confirmer, écrivez EFFACER<input id="efface" autocomplete="off"></label></div><p class="err" id="efface-err" role="status"></p><button type="button" class="btn danger" onclick="pinEfface()">Effacer et recommencer</button><button type="button" class="btn" onclick="pinOublie()">Retour</button>`)}
async function pinEfface(){if(document.getElementById('efface').value.trim().toUpperCase()!='EFFACER'){document.getElementById('efface-err').textContent='✗ Écrivez EFFACER pour confirmer.';return}
  try{await Fichier.arreter()}catch(e){}
  try{await Store.ecrire('data',{etabs:[],classes:[],saved:null})}catch(e){}
  try{localStorage.removeItem(PIN_K);localStorage.removeItem(PIN_F);localStorage.removeItem('mes_classes_v1')}catch(e){}
  location.reload()}

let ailleurs=0;
document.addEventListener('visibilitychange',()=>{if(document.hidden)ailleurs=Date.now();else if(pinLu()&&ailleurs&&Date.now()-ailleurs>60000)pinVerrouille()});
