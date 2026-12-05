/* Nouvelle année scolaire : archive les notes, appels, cahiers de texte et événements passés ; garde établissements, classes choisies et élèves. */
let selAnnee=null;
function eAnnee(){if(!selAnnee)selAnnee=S.classes.map(c=>c.id);
  return entete('Nouvelle année scolaire',{retour:['plus','','Plus']})
  +`<main class="contenu"><div class="carte pile"><p>Au début d’une nouvelle année, l’appli garde vos établissements, vos classes et vos élèves, et <b>archive</b> les notes, les appels, les cahiers de texte et les événements passés dans un fichier de sauvegarde.</p><p class="secondaire-texte">Vos heures et vos paiements sont gardés pour les finances. Vous pourrez ensuite retirer les élèves qui partent.</p></div>
<div class="carte pile"><h2>Classes à garder</h2>${S.classes.length?S.classes.map(c=>`<label class="case"><input type="checkbox" ${selAnnee.includes(c.id)?'checked':''} onchange="cocheAnnee('${c.id}',this.checked)"><span>${esc(c.nom)} · ${nb(c.eleves.length,'élève')}</span></label>`).join(''):'<p class="secondaire-texte">Aucune classe.</p>'}</div></main>
<div class="bas-saisie"><button class="btn principal" onclick="confirmeAnnee()">Commencer la nouvelle année</button></div>`}
function cocheAnnee(id,on){const i=selAnnee.indexOf(id);if(on&&i<0)selAnnee.push(id);if(!on&&i>=0)selAnnee.splice(i,1)}
function confirmeAnnee(){if(!S.classes.length){message('Aucune classe à garder.');return}
  choix('Commencer la nouvelle année ?','Un fichier d’archive est d’abord enregistré. Les notes, appels, cahiers de texte et événements passés sont ensuite retirés.',[['Commencer',faireAnnee,'danger'],['Annuler',()=>{}]])}
async function faireAnnee(){const ids=selAnnee.slice();
  const r=await sauverFichier(new Blob([JSON.stringify(S)],{type:'application/json'}),'archive-annee-'+cle()+'.json','Sauvegardes');if(!r)return;
  annulable('Nouvelle année commencée ✓',()=>{
    S.classes.forEach(c=>Object.keys(c.faits||{}).forEach(d=>{const k=d.slice(0,7)+'|'+c.etabId,x=S.heures[k]||(S.heures[k]={h:0,s:0});x.h=(x.h||0)+(c.faits[d]||0)}));
    S.classes=S.classes.filter(c=>ids.includes(c.id)).map(c=>({id:c.id,etabId:c.etabId,nom:c.nom,jours:c.jours,heures:c.heures,resp:c.resp,respTel:c.respTel,duree:c.duree,eleves:c.eleves,devoirs:[],appels:{},cahier:[],faits:{},nonfaits:{},creeLe:Date.now()}));
    S.evenements=S.evenements.filter(e=>e.date>=cle());selAnnee=null;V={n:'auj'}})}
