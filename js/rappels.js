/* Rappels (notifications Android, appli APK) : une LISTE de rappels que l'utilisateur compose (résumé du matin, appel non fait, fin de cours,
   veille d'un devoir, tâche avant l'échéance, rappel libre). Boutons dans la notification (Fait, Pas encore…).
   Programmés pour les 21 prochains jours, recalculés à chaque ouverture et à chaque modification. */
const RAPPELS_K='carnet_rappels',RELANCES_K='carnet_relances',RELANCES_N='carnet_relances_n';
const NOMS_RAPPEL={matin:'Résumé du matin',appel:'Appel non fait',fincours:'Fin de cours : fait ?',veille:'Veille d’un devoir ou d’une composition',tache:'Tâche avant l’échéance',libre:'Rappel libre'};
const MOMENTS_APPEL=[['milieu','Au milieu du cours'],['fin','10 minutes avant la fin'],['debut','30 minutes après le début']];
/* Premiers rappels : reprend les anciens réglages (matin, appel, veille) et ajoute fin de cours et tâches. */
function reglesDefaut(){let o={};try{o=JSON.parse(localStorage.getItem(RAPPELS_K))||{}}catch(e){}const g=(k,d)=>o[k]!=null?o[k]:d;
  return[{id:uid(),type:'matin',actif:g('matin',true),h:g('hMatin','06:30')},{id:uid(),type:'appel',actif:g('appel',true),moment:g('moment','milieu')},{id:uid(),type:'fincours',actif:true,delai:'5'},
    {id:uid(),type:'veille',actif:g('veille',true),h:g('hVeille','18:00')},{id:uid(),type:'tache',actif:true,quand:'veille',h:'18:00'},{id:uid(),type:'tache',actif:true,quand:'jour',h:'07:00'}]}
function migreRappels(){if(!Array.isArray(S.rappels))S.rappels=reglesDefaut();if(!S.rappelsCfg)S.rappelsCfg={relance:'120'}}
function resumeRegle(r){const h=hLabel(r.h);
  if(r.type=='matin')return'Chaque jour à '+h;
  if(r.type=='appel')return(MOMENTS_APPEL.find(x=>x[0]==r.moment)||MOMENTS_APPEL[0])[1];
  if(r.type=='fincours')return+r.delai?r.delai+' minutes après la fin du cours':'À la fin du cours';
  if(r.type=='veille')return'La veille à '+h;
  if(r.type=='tache')return r.quand=='jour'?'Le jour de l’échéance à '+h:r.quand=='veille'?'La veille à '+h:(+r.min>=60?(r.min/60)+' h':r.min+' minutes')+' avant l’échéance (si une heure est indiquée)';
  return(r.titre||'')+' · '+(r.jours||'chaque jour')+' à '+h}
const Rappels=(()=>{
  let t=null,nb_=0,perm={display:'prompt',exact:'granted'},erreur='',tVisible=Date.now(),ecoute=false;
  const LN=()=>window.Capacitor.Plugins.LocalNotifications;
  const dispo=()=>Natif.actif()&&!!(window.Capacitor.Plugins&&window.Capacitor.Plugins.LocalNotifications);
  const minutes=h=>{const m=String(h||'').match(/(\d{1,2}):(\d{2})/);return m?+m[1]*60+ +m[2]:null};
  function horaires(c){const m=[...String(c.heures||'').matchAll(/(\d{1,2})\s*h\s*(\d{2})?/gi)];if(!m.length)return null;
    const a=+m[0][1]*60+(+m[0][2]||0),b=m.length>1?+m[1][1]*60+(+m[1][2]||0):0;return{debut:a,fin:b>a?b:0}}
  const dateAt=(k,min)=>{const p=k.split('-').map(Number);return new Date(p[0],p[1]-1,p[2],Math.floor(min/60),min%60,0)};
  const idDe=s=>{let h=7;for(const ch of s)h=(h*31+ch.charCodeAt(0))>>>0;return h%2000000000+1};
  const etabDe=c=>{const e=et(c.etabId);return e?' ('+e.nom+')':''};
  const ACTIONS={TACHE:[['fait','✓ Fait'],['pasencore','Pas encore']],APPEL:[['appel','Faire l’appel'],['pasencore','Dans 15 min']],FINCOURS:[['fait','✓ Cours fait'],['pas','Pas eu lieu']],VEILLE:[['fait','✓ Préparé'],['pasencore','Pas encore']],LIBRE:[['fait','✓ Fait'],['pasencore','Pas encore']]};
  const lireRel=()=>{try{return JSON.parse(localStorage.getItem(RELANCES_K))||[]}catch(e){return[]}};
  const ecrireRel=l=>{try{localStorage.setItem(RELANCES_K,JSON.stringify(l))}catch(e){}};
  const relanceValide=z=>{const x=z.extra||{};
    if(x.k=='tache'){const y=S.taches.find(a=>a.id==x.id);return!!y&&y.statut!='fait'}
    if(x.k=='fincours'){const c=cl(x.cid);return!!c&&!(c.faits&&c.faits[x.date]!=null)&&!(c.nonfaits&&c.nonfaits[x.date])}
    if(x.k=='appel'){const c=cl(x.cid);return!!c&&!(c.appels&&c.appels[x.date])}
    if(x.k=='veille'){const e=S.evenements.find(a=>a.id==x.id);return!!e&&!e.prepare&&e.statut!='fait'}
    return true};
  /* La liste des notifications à programmer, d'après les données et les rappels du moment. */
  function liste(){const now=Date.now(),out=[],auj=new Date(),R=(S.rappels||[]).filter(r=>r.actif);
    const push=o=>{if(o.at.getTime()>now)out.push(o)},jourDe=n=>new Date(auj.getFullYear(),auj.getMonth(),auj.getDate()+n);
    for(let i=0;i<21;i++){const dj=jourDe(i),k=cle(dj),jour=JOURS[dj.getDay()],demain=cle(jourDe(i+1));
      const cours=S.classes.filter(c=>joursDe(c.jours).includes(jour)).sort((a,b)=>debut(a.heures)-debut(b.heures));
      const evs=S.evenements.filter(e=>e.date==k&&e.statut!='fait');
      R.forEach(r=>{
        if(r.type=='matin'){const tl=S.taches.filter(x=>x.statut!='fait'&&x.echeance&&x.echeance.date&&(x.echeance.date==k||(i==0&&x.echeance.date<k)));
          if(!cours.length&&!evs.length&&!tl.length)return;
          const lignes=[...cours.map(c=>(c.heures?c.heures+' · ':'')+c.nom+etabDe(c)),...evs.map(e=>e.type+' : '+(e.heures?e.heures+' · ':'')+e.titre+(cl(e.classeId)?' ('+cl(e.classeId).nom+')':'')),...tl.map(x=>(x.echeance.date<k?'En retard':'Tâche')+' : '+x.titre+(cl(x.classeId)?' ('+cl(x.classeId).nom+')':''))];
          push({id:idDe('m'+r.id+k),title:cours.length?'Aujourd’hui : '+nb(cours.length,'cours'):'Aujourd’hui',body:lignes[0]+(lignes.length>1?' (+'+(lignes.length-1)+')':''),largeBody:lignes.join('\n'),at:dateAt(k,minutes(r.h)==null?390:minutes(r.h)),extra:{k:'matin'}})}
        if(r.type=='appel')cours.forEach(c=>{if((c.appels||{})[k])return;const h=horaires(c);if(!h)return;
          const min=r.moment=='fin'&&h.fin?h.fin-10:r.moment=='debut'?h.debut+30:h.fin?Math.round((h.debut+h.fin)/2):h.debut+30;
          push({id:idDe('a'+r.id+c.id+k),title:'L’appel n’est pas encore fait',body:'Vous êtes en cours avec '+c.nom+etabDe(c)+'. Pensez à faire l’appel.',at:dateAt(k,min),type:'APPEL',extra:{k:'appel',cid:c.id,date:k,key:'appel'+c.id+k}})});
        if(r.type=='fincours')cours.forEach(c=>{if((c.faits&&c.faits[k]!=null)||(c.nonfaits&&c.nonfaits[k]))return;const h=horaires(c);if(!h||!h.fin)return;
          push({id:idDe('f'+r.id+c.id+k),title:'Le cours est terminé : fait ?',body:c.nom+etabDe(c)+(c.heures?' · '+c.heures:''),at:dateAt(k,h.fin+(+r.delai||0)),type:'FINCOURS',extra:{k:'fincours',cid:c.id,date:k,key:'fincours'+c.id+k}})});
        if(r.type=='veille')S.evenements.filter(e=>e.date==demain&&['Devoir','Devoir sur table','Composition'].includes(e.type)&&e.statut!='fait'&&!e.prepare).forEach(e=>
          push({id:idDe('v'+r.id+e.id),title:'Demain : '+e.type.toLowerCase(),body:e.titre+(cl(e.classeId)?' ('+cl(e.classeId).nom+')':''),at:dateAt(k,minutes(r.h)==null?1080:minutes(r.h)),type:'VEILLE',extra:{k:'veille',id:e.id,key:'veille'+e.id}}));
        if(r.type=='libre'&&(!r.jours||joursDe(r.jours).includes(jour)))push({id:idDe('l'+r.id+k),title:'Rappel',body:r.titre||'',at:dateAt(k,minutes(r.h)==null?1080:minutes(r.h)),type:'LIBRE',extra:{k:'libre',rid:r.id,key:'libre'+r.id+k}})})}
    R.filter(r=>r.type=='tache').forEach(r=>S.taches.filter(x=>x.statut!='fait'&&x.echeance&&x.echeance.date).forEach(x=>{const d=x.echeance.date,he=x.echeance.heure;let at=null;
      if(r.quand=='jour')at=dateAt(d,minutes(r.h)==null?420:minutes(r.h));else if(r.quand=='veille')at=dateAt(addJ(d,-1),minutes(r.h)==null?1080:minutes(r.h));
      else if(r.quand=='avant'&&minutes(he)!=null)at=new Date(dateAt(d,minutes(he)).getTime()-(+r.min||60)*60000);
      if(!at||at.getTime()>now+22*864e5)return;const p=progression(x);
      push({id:idDe('t'+r.id+x.id),title:'Tâche : '+x.titre,body:(cl(x.classeId)?cl(x.classeId).nom+' · ':'')+(r.quand=='jour'?'à faire aujourd’hui':r.quand=='veille'?'à faire pour demain':'bientôt')+(p.total?' · '+p.n+' sur '+nb(p.total,'étape'):''),at,type:'TACHE',extra:{k:'tache',id:x.id,key:'tache'+x.id}})}));
    lireRel().forEach(z=>{if(z.at>now&&relanceValide(z))out.push({id:z.id,title:z.title,body:z.body,at:new Date(z.at),type:z.type,extra:z.extra})});
    return out}
  const payload=n=>{const o={id:n.id,title:n.title,body:n.body,schedule:{at:n.at,allowWhileIdle:true}};if(n.largeBody)o.largeBody=n.largeBody;if(n.type)o.actionTypeId=n.type;if(n.extra)o.extra=n.extra;return o};
  async function rafraichir(){if(!dispo())return;try{const p=await LN().checkPermissions();let ex='granted';try{ex=(await LN().checkExactNotificationSetting()).exact_alarm}catch(e){}
    const n={display:p.display,exact:ex};if(n.display!=perm.display||n.exact!=perm.exact){perm=n;if(V.n=='rappels')render()}}catch(e){}}
  async function appliquer(){if(!dispo())return;await rafraichir();
    try{const en=await LN().getPending();if(en.notifications.length)await LN().cancel({notifications:en.notifications.map(n=>({id:n.id}))});
      if(perm.display!=='granted'){nb_=0;return}
      const l=liste();if(l.length)await LN().schedule({notifications:l.map(payload)});
      nb_=l.length;erreur='';if(V.n=='rappels')render()}catch(e){erreur=String(e&&e.message||e);if(V.n=='rappels')render()}}
  /* « Pas encore » : une nouvelle notification plus tard, 3 fois par jour au plus. */
  const relanceMin=()=>{const v=S.rappelsCfg&&S.rappelsCfg.relance;if(v=='matin'){const d=new Date(),m=new Date(d.getFullYear(),d.getMonth(),d.getDate()+1,7,0);return Math.max(30,Math.round((m-d)/60000))}return+v||120};
  function relancer(n,x,min){const key=x.key||x.k,jour=cle();let c={};try{c=JSON.parse(localStorage.getItem(RELANCES_N))||{}}catch(e){}const kk=key+'|'+jour;if((c[kk]||0)>=3)return false;
    c[kk]=(c[kk]||0)+1;try{localStorage.setItem(RELANCES_N,JSON.stringify(c))}catch(e){}
    const l=lireRel().filter(z=>z.at>Date.now());l.push({id:idDe('z'+key+Date.now()),at:Date.now()+min*60000,title:n.title,body:n.body,type:n.actionTypeId,extra:x});ecrireRel(l);return true}
  function ouvrir(x){if(x.k=='tache'){vueCal='taches';go('tache',x.id)}else if(x.k=='appel')go('appel',x.cid,x.date==cle()?undefined:x.date);else if(x.k=='veille'){vueCal='cal';go('cal')}else go('auj')}
  async function action(ev){const a=ev.actionId,n=ev.notification||{},x=n.extra||{};if(!x.k)return;
    if(a=='tap'||(x.k=='appel'&&a=='appel')){ouvrir(x);return}
    const recent=Date.now()-tVisible<4000,purge=()=>ecrireRel(lireRel().filter(z=>(z.extra||{}).key!=x.key));let chg=false;
    if(x.k=='tache'){const y=S.taches.find(z=>z.id==x.id);if(a=='fait'&&y){y.statut='fait';y.faitLe=Date.now();purge();chg=true}else if(a=='pasencore')relancer(n,x,relanceMin())}
    else if(x.k=='appel'){if(a=='pasencore')relancer(n,x,15)}
    else if(x.k=='fincours'){const c=cl(x.cid);if(c&&a=='fait'){marquerFait(c,x.date);purge();chg=true}else if(c&&a=='pas'){c.nonfaits=c.nonfaits||{};c.nonfaits[x.date]=true;purge();chg=true}}
    else if(x.k=='veille'){const e=S.evenements.find(z=>z.id==x.id);if(a=='fait'&&e){e.prepare=true;purge();chg=true}else if(a=='pasencore')relancer(n,x,relanceMin())}
    else if(x.k=='libre'){if(a=='fait')purge();else if(a=='pasencore')relancer(n,x,relanceMin())}
    if(chg)save();await appliquer();
    if(recent)try{await window.Capacitor.Plugins.App.minimizeApp()}catch(e){}}
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)tVisible=Date.now()});
  return{dispo,liste,perm:()=>perm,appliquer,rafraichir,action,
    planifier(){if(!dispo())return;clearTimeout(t);t=setTimeout(appliquer,4000)},
    etat:()=>erreur?'✗ '+erreur:perm.display!=='granted'?'Aucun rappel programmé : les notifications ne sont pas autorisées.':nb_+' notification'+(nb_>1?'s':'')+' programmée'+(nb_>1?'s':'')+' pour les 21 prochains jours. Ouvrez l’appli au moins une fois toutes les 3 semaines.',
    async autoriser(){try{await LN().requestPermissions()}catch(e){}await appliquer()},
    async exact(){try{await LN().changeExactNotificationSetting()}catch(e){}setTimeout(rafraichir,1500)},
    async tester(){try{await LN().schedule({notifications:[{id:1999999999,title:'TeachNote',body:'Test : touchez « ✓ Fait » ou « Pas encore »',actionTypeId:'LIBRE',extra:{k:'libre',rid:'test',key:'test'},schedule:{at:new Date(Date.now()+5000),allowWhileIdle:true}}]});message('Notification de test dans 5 secondes…')}catch(e){message('Test impossible : '+String(e&&e.message||e))}},
    async demarrer(){if(!dispo())return;migreRappels();
      try{await LN().registerActionTypes({types:Object.keys(ACTIONS).map(id=>({id,actions:ACTIONS[id].map(a=>({id:a[0],title:a[1]}))}))})}catch(e){}
      if(!ecoute){ecoute=true;try{LN().addListener('localNotificationActionPerformed',action)}catch(e){}}
      try{if(!localStorage.getItem('carnet_rappels_demande')){localStorage.setItem('carnet_rappels_demande','1');await LN().requestPermissions()}}catch(e){}
      await appliquer();document.addEventListener('visibilitychange',()=>{if(!document.hidden)Rappels.planifier()})}}
})();
