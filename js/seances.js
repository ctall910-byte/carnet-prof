/* Séances : durée d'un cours, « cours fait », heures envoyées aux finances. */
const fh=h=>String(Math.round(h*100)/100).replace('.',',');
function dureeCours(c){const d=num(c.duree);if(d>0)return d;
const m=[...String(c.heures||'').matchAll(/(\d{1,2})\s*h\s*(\d{2})?/gi)];if(m.length<2)return 0;
const a=+m[0][1]*60+(+m[0][2]||0),b=+m[1][1]*60+(+m[1][2]||0);return b>a?(b-a)/60:0}
const estFait=(c,d)=>!!(c.faits&&c.faits[d]!=null);
function marquerFait(c,d){c.faits=c.faits||{};if(c.faits[d]==null)c.faits[d]=dureeCours(c)}
/* Une leçon écrite un jour de cours compte comme cours fait. */
function marquerLecon(c,d){const p=d.split('-').map(Number);if(joursDe(c.jours).includes(JOURS[new Date(p[0],p[1]-1,p[2]).getDay()]))marquerFait(c,d)}
function basculeFait(cid,d){const c=cl(cid);
if(estFait(c,d))annulable('Cours retiré des heures',()=>{delete c.faits[d]});
else{const h=dureeCours(c);annulable(h?'Cours noté : '+fh(h)+' h ajoutées aux finances ✓':'Cours noté. Ajoutez l’heure (ex. 8h–10h) dans la classe pour compter les heures.',()=>{c.faits=c.faits||{};c.faits[d]=h})}}
