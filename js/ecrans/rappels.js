/* Écran « Rappels » (Plus) : une liste de rappels que l'on compose, avec ajout, modification, suppression. */
const regle=id=>(S.rappels||[]).find(r=>r.id==id);
function regleActif(id,on){const r=regle(id);if(r){r.actif=on;save();Rappels.appliquer();render()}}
function supprRegle(id){annulable('Rappel supprimé',()=>{S.rappels=S.rappels.filter(r=>r.id!=id)});Rappels.appliquer()}
function choisirRelance(v){S.rappelsCfg={...(S.rappelsCfg||{}),relance:v};save();render()}
const rappelsAutoriser=()=>Rappels.autoriser(),rappelsExact=()=>Rappels.exact(),rappelsTest=()=>Rappels.tester();
function ajouterRegle(){choix('Ajouter un rappel','Choisissez un modèle :',Object.keys(NOMS_RAPPEL).map(k=>[NOMS_RAPPEL[k],()=>editRegle(null,k)]).concat([['Annuler',()=>{}]]))}
function editRegle(id,type){const r=id?regle(id):null,ty=r?r.type:type,v=r||{actif:true,type:ty,h:ty=='matin'?'06:30':ty=='tache'?'18:00':'18:00',moment:'milieu',delai:'5',quand:'veille',min:'60',jours:''};
  const H=['h','Heure','type=time required'],champs={matin:[H],appel:[['moment','Moment du rappel','',MOMENTS_APPEL]],
    fincours:[['delai','Rappel après la fin du cours','',[['0','À la fin'],['5','5 minutes après'],['10','10 minutes après'],['15','15 minutes après'],['30','30 minutes après']]]],veille:[['h','Heure (la veille)','type=time required']],
    tache:[['quand','Quand ?','',[['jour','Le jour de l’échéance'],['veille','La veille'],['avant','Avant l’échéance (si une heure est indiquée)']]],['h','Heure (jour ou veille)','type=time'],['min','Combien de temps avant ? (« avant l’échéance »)','',[['30','30 minutes'],['60','1 heure'],['120','2 heures'],['180','3 heures']]]],
    libre:[['titre','Message du rappel (ex. Préparer les cours de demain)','required'],['jours','','jours'],H]}[ty];
  form(r?'Modifier : '+NOMS_RAPPEL[ty]:'Nouveau : '+NOMS_RAPPEL[ty],champs,v,o=>{
    const n={...(r||{id:uid(),actif:true,type:ty})};
    if(ty=='matin'||ty=='veille')n.h=o.h||'';if(ty=='appel')n.moment=o.moment;if(ty=='fincours')n.delai=o.delai;
    if(ty=='tache'){n.quand=o.quand;n.h=o.h||(o.quand=='jour'?'07:00':'18:00');n.min=o.min}
    if(ty=='libre'){n.titre=o.titre;n.jours=joursTexte(o);n.h=o.h}
    if(r)Object.assign(r,n);else S.rappels.push(n);save();Rappels.appliquer();render()},
    r?()=>supprRegle(id):null)}
function eRappels(){const tete=entete('Rappels',{retour:['plus','','Plus']});
  if(!Rappels.dispo())return tete+'<main class="contenu"><div class="carte pile"><p>Les rappels (notifications) fonctionnent dans l’application Android (APK). Ils ne sont pas disponibles dans le navigateur.</p></div></main>';
  Rappels.rafraichir();const p=Rappels.perm(),ok=p.display=='granted',cfg=S.rappelsCfg||{relance:'120'};
  const relances=[['60','1 heure'],['120','2 heures'],['180','3 heures'],['matin','Demain matin']];
  return tete+`<main class="contenu">
<div class="carte pile"><h2>Autorisation</h2><p>${ok?'✓ Notifications autorisées':'✗ Notifications non autorisées'}</p>${ok?'':'<button class="btn principal" onclick="rappelsAutoriser()">Autoriser les notifications</button>'}${p.exact&&p.exact!='granted'?'<p class="secondaire-texte">Pour que les rappels arrivent à l’heure exacte, autorisez aussi les alarmes précises.</p><button class="btn" onclick="rappelsExact()">Autoriser les alarmes précises</button>':''}</div>
<button class="btn principal" onclick="ajouterRegle()">+ Ajouter un rappel</button>
${(S.rappels||[]).map(r=>`<div class="carte pile"><label class="case"><input type="checkbox" ${r.actif?'checked':''} onchange="regleActif('${r.id}',this.checked)"><span><b>${esc(NOMS_RAPPEL[r.type])}</b><br><span class="secondaire-texte">${esc(resumeRegle(r))}</span></span></label><button class="btn" onclick="editRegle('${r.id}')">Modifier</button></div>`).join('')||'<p class="secondaire-texte">Aucun rappel. Touchez « + Ajouter un rappel ».</p>'}
<div class="carte pile champs"><h2>Bouton « Pas encore »</h2><label>Me rappeler dans<select onchange="choisirRelance(this.value)">${relances.map(o=>`<option value="${o[0]}"${String(cfg.relance)==o[0]?' selected':''}>${o[1]}</option>`).join('')}</select></label><p class="secondaire-texte">Au plus 3 relances par jour pour chaque rappel.</p></div>
<button class="btn" onclick="rappelsTest()">Envoyer une notification de test</button><p class="secondaire-texte">${esc(Rappels.etat())}</p></main>`}
