/* Apparence : thème (clair, sombre, automatique) et taille du texte. Les choix sont gardés dans le téléphone. */
const THEMES=[['auto','Automatique (selon le téléphone)'],['clair','Clair'],['sombre','Sombre']];
const TAILLES=[['1','Normal'],['1.15','Grand'],['1.3','Très grand']];
const theme=()=>{try{return localStorage.getItem('theme')||'auto'}catch(e){return'auto'}};
const taille=()=>{try{return localStorage.getItem('carnet_zoom')||'1'}catch(e){return'1'}};
function appliqueTheme(){const t=theme(),h=document.documentElement;if(t=='auto')h.removeAttribute('data-theme');else h.setAttribute('data-theme',t)}
function appliqueTaille(){const z=taille(),h=document.documentElement;h.style.zoom=z=='1'?'':z;h.dataset.zoom=z}
function choisirTheme(t){try{localStorage.setItem('theme',t)}catch(e){}appliqueTheme();render()}
function choisirTaille(z){try{localStorage.setItem('carnet_zoom',z)}catch(e){}appliqueTaille();render()}
const choixCarte=(x,actif,fn)=>`<button class="carte rang" aria-pressed="${actif}" onclick="${fn}('${x[0]}')"><span class="texte">${x[1]}</span>${actif?ic('coche'):''}</button>`;
function changerReglage(k,v){regler(k,v);render()}
function reglagesClasses(){const g=cfg().grouper,l=S.classes,b=(c,s,n,t)=>`<button class="x" aria-label="${t} ${esc(c.nom)}" onclick="deplacer('${c.id}',${s})">${ic(n,20)}</button>`;
  const ligne=c=>`<div class="eleve"><span class="nom">${esc(c.nom)}</span>${b(c,-1,'monter','Monter')}${b(c,1,'descendre','Descendre')}</div>`;
  const liste=g?S.etabs.map(e=>{const x=l.filter(c=>c.etabId==e.id);return x.length?`<h2 class="section">${esc(e.nom)}</h2><div class="carte">${x.map(ligne).join('')}</div>`:''}).join(''):`<div class="carte">${l.map(ligne).join('')}</div>`;
  const o=(k,v,t)=>choixCarte([v,t],String(cfg()[k])==v,k=='grouper'?'choisirGroupe':k=='ordre'?'choisirOrdre':'choisirMethode');
  return`<h2 class="section">Regrouper les classes par établissement</h2>${o('grouper','true','Oui')}${o('grouper','false','Non')}<h2 class="section">Ordre des classes</h2>${o('ordre','auto','Automatique (alphabet et numéros)')}${o('ordre','manuel','Mon ordre')}${cfg().ordre=='manuel'&&l.length?liste:''}<h2 class="section">Note de classe : calcul habituel</h2>${o('methode','moy','Moyenne')}${o('methode','max','La plus grande')}`}
const choisirGroupe=v=>changerReglage('grouper',v=='true'),choisirOrdre=v=>changerReglage('ordre',v),choisirMethode=v=>changerReglage('methode',v);
function eReglages(){return entete('Réglages',{retour:['plus','','Plus']})
+`<main class="contenu"><h2 class="section">Thème</h2>${THEMES.map(x=>choixCarte(x,theme()==x[0],'choisirTheme')).join('')}<h2 class="section">Taille du texte</h2>${TAILLES.map(x=>choixCarte(x,taille()==x[0],'choisirTaille')).join('')}${reglagesClasses()}</main>`}
