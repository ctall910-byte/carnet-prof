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
function eReglages(){return entete('Apparence',{retour:['plus','','Plus']})
+`<main class="contenu"><h2 class="section">Thème</h2>${THEMES.map(x=>choixCarte(x,theme()==x[0],'choisirTheme')).join('')}<h2 class="section">Taille du texte</h2>${TAILLES.map(x=>choixCarte(x,taille()==x[0],'choisirTaille')).join('')}</main>`}
