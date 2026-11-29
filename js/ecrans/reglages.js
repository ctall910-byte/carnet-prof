/* Réglages : apparence (clair, sombre, automatique). Le choix est gardé dans le téléphone. */
const THEMES=[['auto','Automatique (selon le téléphone)'],['clair','Clair'],['sombre','Sombre']];
const theme=()=>{try{return localStorage.getItem('theme')||'auto'}catch(e){return'auto'}};
function appliqueTheme(){const t=theme(),h=document.documentElement;if(t=='auto')h.removeAttribute('data-theme');else h.setAttribute('data-theme',t)}
function choisirTheme(t){try{localStorage.setItem('theme',t)}catch(e){}appliqueTheme();render()}
function eReglages(){return entete('Réglages',{retour:['plus','','Plus']})
+`<main class="contenu"><h2 class="section">Apparence</h2>${THEMES.map(x=>`<button class="carte rang" aria-pressed="${theme()==x[0]}" onclick="choisirTheme('${x[0]}')"><span class="texte">${x[1]}</span>${theme()==x[0]?ic('coche'):''}</button>`).join('')}</main>`}
