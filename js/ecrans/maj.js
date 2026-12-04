/* Mise à jour. Dans l'APK : cherche la dernière version sur GitHub (Releases), la télécharge et ouvre l'installateur d'Android (une confirmation à toucher).
   Dans un navigateur : version affichée + bouton qui efface la copie gardée de l'appli. */
const DEPOT='ctall910-byte/carnet-prof';
const MajApk=(()=>{
  const K='carnet_maj';let inst='',busy=false;
  const lire=()=>{try{return JSON.parse(localStorage.getItem(K))||{}}catch(e){return{}}};
  const ecrire=o=>{try{localStorage.setItem(K,JSON.stringify(o))}catch(e){}};
  const P=n=>window.Capacitor.Plugins[n];
  const num=v=>String(v).split('.').map(x=>parseInt(x)||0);
  const plusRecent=(a,b)=>{const x=num(a),y=num(b);for(let i=0;i<3;i++){if((x[i]||0)!=(y[i]||0))return(x[i]||0)>(y[i]||0)}return false};
  async function installee(){if(!inst){try{inst=(await P('App').getInfo()).version||''}catch(e){}}return inst}
  async function verifier(manuel){if(busy)return;busy=true;
    try{await installee();const r=await fetch('https://api.github.com/repos/'+DEPOT+'/releases/latest',{headers:{Accept:'application/vnd.github+json'}});if(!r.ok)throw new Error('GitHub '+r.status);
      const j=await r.json(),a=(j.assets||[]).find(x=>/\.apk$/i.test(x.name));ecrire({derniere:Date.now(),version:String(j.tag_name||'').replace(/^apk-/,''),url:a&&a.browser_download_url});
      if(manuel)message(MajApk.dispo()?'Nouvelle version trouvée ✓':'Vous avez la dernière version ✓')}
    catch(e){if(manuel)message('Impossible de vérifier : '+String(e&&e.message||e))}
    busy=false;render()}
  async function installer(){const d=lire();if(!d.url){message('Aucun fichier APK dans la dernière version.');return}
    try{message('Téléchargement en cours…');const FS=P('Filesystem');
      await FS.downloadFile({url:d.url,path:'maj/carnet-prof.apk',directory:'CACHE',recursive:true});
      const u=await FS.getUri({directory:'CACHE',path:'maj/carnet-prof.apk'});
      await P('FileOpener').open({filePath:u.uri,contentType:'application/vnd.android.package-archive'})}
    catch(e){message('Installation impossible : '+String(e&&e.message||e));try{window.open(d.url,'_blank')}catch(x){}}}
  return{plusRecent,verifier,installer,installee:()=>inst,etat:lire,
    dispo(){const d=lire();return d.version&&inst&&plusRecent(d.version,inst)?d:null},
    async auto(){if(!Natif.actif())return;await installee();if(Date.now()-(lire().derniere||0)>12*3600*1000)await verifier(false);else render()}}
})();
const bandeauMaj=()=>{const d=Natif.actif()&&MajApk.dispo();return d?`<div class="carte"><div class="ligne"><div>${pastille('Mise à jour '+d.version+' disponible','attente')}<p class="secondaire-texte">Vos données sont gardées.</p></div><button class="btn petit" onclick="go('maj')">Installer</button></div></div>`:''};

function eMaj(){const tete=entete('Mise à jour',{retour:['plus','','Plus']});
  if(!Natif.actif())return tete+`<main class="contenu"><div class="carte pile"><p>Version ${VERSION}</p><p class="secondaire-texte">Si vous ne voyez pas une nouveauté, touchez le bouton. Vos données ne sont pas touchées.</p><button class="btn principal" onclick="majForcee()">Chercher une mise à jour</button></div></main>`;
  const d=MajApk.etat(),nouv=MajApk.dispo(),h=d.derniere?new Date(d.derniere).toLocaleString('fr-FR',{day:'numeric',month:'long',hour:'2-digit',minute:'2-digit'}):'';
  return tete+`<main class="contenu"><div class="carte pile"><p>Version de l’appli (APK) : <b>${esc(MajApk.installee()||'…')}</b></p><p class="secondaire-texte">Contenu de l’appli : ${esc(VERSION)}</p>${nouv?`<p><b>Nouvelle version ${esc(nouv.version)} disponible</b></p><p class="secondaire-texte">Android va demander une confirmation, et peut demander d’autoriser l’installation depuis cette appli. Vos données sont gardées.</p><button class="btn principal" onclick="MajApk.installer()">Télécharger et installer</button>`:`<p class="secondaire-texte">${h?'✓ Vous avez la dernière version (vérifié le '+esc(h)+')':'Pas encore vérifié.'}</p>`}<button class="btn" onclick="MajApk.verifier(true)">Vérifier maintenant</button></div></main>`}
async function majForcee(){message('Recherche de la mise à jour…');try{const rs=await navigator.serviceWorker.getRegistrations();await Promise.all(rs.map(r=>r.unregister()));const ks=await caches.keys();await Promise.all(ks.map(k=>caches.delete(k)))}catch(e){}location.href=location.pathname+'?maj='+Date.now()}
