/* Rappels (notifications Android, appli APK) : résumé du matin, appel non fait pendant le cours, veille d'un devoir ou d'une composition.
   Les notifications sont programmées pour les 21 prochains jours, et recalculées à chaque ouverture et à chaque modification. */
const RAPPELS_K='carnet_rappels';
const RAPPELS_DEFAUT={matin:true,hMatin:'06:30',appel:true,moment:'milieu',veille:true,hVeille:'18:00'};
const rappelsLire=()=>{try{return{...RAPPELS_DEFAUT,...(JSON.parse(localStorage.getItem(RAPPELS_K))||{})}}catch(e){return{...RAPPELS_DEFAUT}}};
const Rappels=(()=>{
  let t=null,nb_=0,perm={display:'prompt',exact:'granted'},erreur='';
  const LN=()=>window.Capacitor.Plugins.LocalNotifications;
  const dispo=()=>Natif.actif()&&!!(window.Capacitor.Plugins&&window.Capacitor.Plugins.LocalNotifications);
  const minutes=h=>{const m=String(h||'').match(/(\d{1,2}):(\d{2})/);return m?+m[1]*60+ +m[2]:null};
  function horaires(c){const m=[...String(c.heures||'').matchAll(/(\d{1,2})\s*h\s*(\d{2})?/gi)];if(!m.length)return null;
    const a=+m[0][1]*60+(+m[0][2]||0),b=m.length>1?+m[1][1]*60+(+m[1][2]||0):0;return{debut:a,fin:b>a?b:0}}
  const dateAt=(k,min)=>{const p=k.split('-').map(Number);return new Date(p[0],p[1]-1,p[2],Math.floor(min/60),min%60,0)};
  const idDe=s=>{let h=7;for(const ch of s)h=(h*31+ch.charCodeAt(0))>>>0;return h%2000000000+1};
  const etabDe=c=>{const e=et(c.etabId);return e?' ('+e.nom+')':''};
  /* La liste des notifications à programmer, d'après les données du moment. */
  function liste(){const r=rappelsLire(),now=Date.now(),out=[],auj=new Date();
    for(let i=0;i<21;i++){const dj=new Date(auj.getFullYear(),auj.getMonth(),auj.getDate()+i),k=cle(dj),jour=JOURS[dj.getDay()],demain=cle(new Date(auj.getFullYear(),auj.getMonth(),auj.getDate()+i+1));
      const cours=S.classes.filter(c=>joursDe(c.jours).includes(jour)).sort((a,b)=>debut(a.heures)-debut(b.heures));
      const evs=S.evenements.filter(e=>e.date==k&&e.statut!='fait');
      if(r.matin&&(cours.length||evs.length)){const at=dateAt(k,minutes(r.hMatin)==null?390:minutes(r.hMatin));
        const lignes=[...cours.map(c=>(c.heures?c.heures+' · ':'')+c.nom+etabDe(c)),...evs.map(e=>e.type+' : '+(e.heures?e.heures+' · ':'')+e.titre+(cl(e.classeId)?' ('+cl(e.classeId).nom+')':''))];
        if(at>now)out.push({id:idDe('m'+k),title:cours.length?'Aujourd’hui : '+nb(cours.length,'cours'):'Aujourd’hui',body:lignes[0]+(lignes.length>1?' (+'+(lignes.length-1)+')':''),largeBody:lignes.join('\n'),at})}
      if(r.appel)cours.forEach(c=>{if((c.appels||{})[k])return;const h=horaires(c);if(!h)return;
        const min=r.moment=='fin'&&h.fin?h.fin-10:r.moment=='debut'?h.debut+30:h.fin?Math.round((h.debut+h.fin)/2):h.debut+30,at=dateAt(k,min);
        if(at>now)out.push({id:idDe('a'+c.id+k),title:'L’appel n’est pas encore fait',body:'Vous êtes en cours avec '+c.nom+etabDe(c)+'. Pensez à faire l’appel.',at})});
      if(r.veille)S.evenements.filter(e=>e.date==demain&&['Devoir','Devoir sur table','Composition'].includes(e.type)&&e.statut!='fait').forEach(e=>{
        const at=dateAt(k,minutes(r.hVeille)==null?1080:minutes(r.hVeille));if(at>now)out.push({id:idDe('v'+e.id),title:'Demain : '+e.type.toLowerCase(),body:e.titre+(cl(e.classeId)?' ('+cl(e.classeId).nom+')':''),at})})}
    return out}
  async function rafraichir(){if(!dispo())return;try{const p=await LN().checkPermissions();let ex='granted';try{ex=(await LN().checkExactNotificationSetting()).exact_alarm}catch(e){}
    const n={display:p.display,exact:ex};if(n.display!=perm.display||n.exact!=perm.exact){perm=n;if(V.n=='rappels')render()}}catch(e){}}
  async function appliquer(){if(!dispo())return;await rafraichir();
    try{const en=await LN().getPending();if(en.notifications.length)await LN().cancel({notifications:en.notifications.map(n=>({id:n.id}))});
      if(perm.display!=='granted'){nb_=0;return}
      const l=liste();if(l.length)await LN().schedule({notifications:l.map(n=>({id:n.id,title:n.title,body:n.body,largeBody:n.largeBody,schedule:{at:n.at,allowWhileIdle:true}}))});
      nb_=l.length;erreur='';if(V.n=='rappels')render()}catch(e){erreur=String(e&&e.message||e);if(V.n=='rappels')render()}}
  return{dispo,liste,perm:()=>perm,appliquer,rafraichir,
    planifier(){if(!dispo())return;clearTimeout(t);t=setTimeout(appliquer,4000)},
    etat:()=>erreur?'✗ '+erreur:perm.display!=='granted'?'Aucun rappel programmé : les notifications ne sont pas autorisées.':nb_+' rappel'+(nb_>1?'s':'')+' programmé'+(nb_>1?'s':'')+' pour les 21 prochains jours. Ouvrez l’appli au moins une fois toutes les 3 semaines.',
    async autoriser(){try{await LN().requestPermissions()}catch(e){}await appliquer()},
    async exact(){try{await LN().changeExactNotificationSetting()}catch(e){}setTimeout(rafraichir,1500)},
    async tester(){try{await LN().schedule({notifications:[{id:1999999999,title:'TeachNote',body:'Test : les rappels fonctionnent ✓',schedule:{at:new Date(Date.now()+5000),allowWhileIdle:true}}]});message('Notification de test dans 5 secondes…')}catch(e){message('Test impossible : '+String(e&&e.message||e))}},
    async demarrer(){if(!dispo())return;try{if(!localStorage.getItem('carnet_rappels_demande')){localStorage.setItem('carnet_rappels_demande','1');await LN().requestPermissions()}}catch(e){}
      await appliquer();document.addEventListener('visibilitychange',()=>{if(!document.hidden)Rappels.planifier()})}}
})();
