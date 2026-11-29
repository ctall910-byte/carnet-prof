/* Réglages : apparence (clair, sombre, automatique). Le choix est gardé dans le téléphone. */
const THEMES=[['auto','Automatique (selon le téléphone)'],['clair','Clair'],['sombre','Sombre']];
const theme=()=>{try{return localStorage.getItem('theme')||'auto'}catch(e){return'auto'}};
function appliqueTheme(){const t=theme(),h=document.documentElement;if(t=='auto')h.removeAttribute('data-theme');else h.setAttribute('data-theme',t)}
function choisirTheme(t){try{localStorage.setItem('theme',t)}catch(e){}appliqueTheme();render()}
function eReglages(){return entete('Réglages',{retour:['plus','','Plus']})
+`<main class="contenu"><h2 class="section">Apparence</h2>${THEMES.map(x=>`<button class="carte rang" aria-pressed="${theme()==x[0]}" onclick="choisirTheme('${x[0]}')"><span class="texte">${x[1]}</span>${theme()==x[0]?ic('coche'):''}</button>`).join('')}<h2 class="section">Application</h2><div class="carte pile"><p>Version ${VERSION}</p><p class="secondaire-texte">Si vous ne voyez pas une nouveauté, touchez le bouton. Vos données ne sont pas touchées.</p><button class="btn" onclick="majForcee()">Chercher la mise à jour</button></div></main>`}
async function majForcee(){message('Recherche de la mise à jour…');try{const rs=await navigator.serviceWorker.getRegistrations();await Promise.all(rs.map(r=>r.unregister()));const ks=await caches.keys();await Promise.all(ks.map(k=>caches.delete(k)))}catch(e){}location.href=location.pathname+'?maj='+Date.now()}
