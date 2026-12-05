/* Pont avec Android (appli APK, Capacitor) : enregistrer les fichiers dans Documents/Carnet du prof.
   Dans un navigateur, Natif.actif() est faux et l'appli télécharge les fichiers normalement. */
const Natif=(()=>{
  const cap=()=>window.Capacitor,actif=()=>!!(cap()&&typeof cap().isNativePlatform=='function'&&cap().isNativePlatform());
  const FS=()=>cap().Plugins.Filesystem,SH=()=>cap().Plugins.Share;
  let permis=false,der=null,lieuAuto='',erreur='',t=null;
  const LIEUX={DOCUMENTS:'Documents/Carnet du prof',EXTERNAL:'Android/data/ml.carnetprof.app/files/Carnet du prof',DATA:'dossier privé de l’appli (effacé si l’appli est désinstallée)'};
  const b64=blob=>new Promise((ok,ko)=>{const r=new FileReader();r.onload=()=>ok(String(r.result).split(',')[1]);r.onerror=()=>ko(new Error('lecture du fichier'));r.readAsDataURL(blob)});
  async function droits(){if(permis)return;permis=true;try{const p=await FS().checkPermissions();if(p.publicStorage!=='granted')await FS().requestPermissions()}catch(e){}}
  /* Essaie Documents, puis le dossier de l'appli visible dans Android/data, puis le dossier privé. */
  async function ecrireDans(dossier,nom,data,encoding){await droits();let derniere;
    for(const dir of['DOCUMENTS','EXTERNAL','DATA']){
      try{const o={path:'Carnet du prof/'+dossier+'/'+nom,directory:dir,data,recursive:true};if(encoding)o.encoding=encoding;
        const r=await FS().writeFile(o);return{uri:r.uri,dir,lieu:LIEUX[dir]+'/'+dossier}}catch(e){derniere=e}}
    throw derniere||new Error('écriture impossible')}
  const vide=()=>!S.etabs.length&&!S.classes.length;
  const NB=()=>window.Capacitor.Plugins.NativeBiometric;
  return{actif,
    bio:{async dispo(){try{return!!(await NB().isAvailable()).isAvailable}catch(e){return false}},
      async verifier(){try{await NB().verifyIdentity({reason:'Ouvrir Carnet du prof',title:'Carnet du prof',subtitle:'Posez votre doigt sur le capteur',useFallback:false,maxAttempts:3});return true}catch(e){return false}}},
    async partagerTexte(uri,titre,texte){try{await SH().share({title:titre,text:texte,url:uri,dialogTitle:'Envoyer le fichier'})}catch(e){}},
    async enregistrer(dossier,nom,blob){return await ecrireDans(dossier,nom,await b64(blob))},
    async partager(uri,titre){try{await SH().share({title:titre,url:uri,dialogTitle:'Partager le fichier'})}catch(e){}},
    etat:()=>({derniere:der,lieu:lieuAuto,erreur}),
    /* Copie automatique : un fichier « dernier » + un fichier par jour de la semaine (7 au maximum). Jamais d'écriture si l'appli est vide. */
    planifier(){if(!actif())return;clearTimeout(t);
      t=setTimeout(async()=>{if(vide())return;try{const txt=JSON.stringify(S);
        const r=await ecrireDans('Sauvegardes','auto-sauvegarde.json',txt,'utf8');await ecrireDans('Sauvegardes','auto-jour-'+(new Date().getDay()||7)+'.json',txt,'utf8');
        der=Date.now();lieuAuto=r.lieu;erreur='';if(V.n=='sauve')render()}catch(e){erreur=String(e&&e.message||e);if(V.n=='sauve')render()}},3000)}}
})();
function carteNatif(){const e=Natif.etat(),h=e.derniere?new Date(e.derniere).toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'}):'';
  return`<div class="carte pile"><h2>Copie automatique</h2><p class="secondaire-texte">Après chaque modification, l’appli copie vos données dans le dossier « Carnet du prof » du téléphone (sous-dossier Sauvegardes). Si vous réinstallez l’appli, restaurez d’abord une sauvegarde.</p>${e.erreur?`<p class="err">✗ ${esc(e.erreur)}</p>`:`<p class="secondaire-texte">${h?'✓ Dernière copie à '+h+' · '+esc(e.lieu):'Pas encore de copie depuis l’ouverture : elle se fait au premier changement.'}</p>`}</div>`}
/* Enregistre un fichier : dans Documents/Carnet du prof/<dossier> sur Android, ou télécharge dans un navigateur. */
async function sauverFichier(blob,nom,dossier){
  if(Natif.actif()){try{const r=await Natif.enregistrer(dossier,nom,blob);message('Enregistré : '+r.lieu+'/'+nom,()=>Natif.partager(r.uri,nom),'Partager');return r}
    catch(e){message('Enregistrement impossible ('+String(e&&e.message||e)+')');return null}}
  telecharger(blob,nom);return{}}

const bioActive=()=>Natif.actif()&&(()=>{try{return localStorage.getItem('carnet_bio')=='1'}catch(e){return false}})();
/* Partage un fichier avec un message : feuille de partage d'Android (WhatsApp...) ou, dans un navigateur, partage de fichier ou lien WhatsApp avec le message. */
async function partagerFichier(blob,nom,dossier,texte,telDest){
  if(Natif.actif()){try{const r=await Natif.enregistrer(dossier,nom,blob);await Natif.partagerTexte(r.uri,nom,texte)}catch(e){message('Envoi impossible ('+String(e&&e.message||e)+')')}return}
  try{const f=new File([blob],nom,{type:blob.type});if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],text:texte,title:nom});return}}catch(e){if(e&&e.name=='AbortError')return}
  telecharger(blob,nom);window.open('https://wa.me/'+(tel(telDest)||'')+'?text='+encodeURIComponent(texte),'_blank')}
