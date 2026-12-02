/* Écran « Exporter les notes » : on choisit les notes, puis le format (Excel, Word, PDF). */
let selExp={cid:'',ids:[]};
function eExportNotes(){const c=cl(V.id);if(!c){V={n:'classes'};return eClasses()}
  if(selExp.cid!=c.id)selExp={cid:c.id,ids:c.devoirs.map(d=>d.id)};
  const e=et(c.etabId)||{};
  return entete('Exporter les notes',{retour:['classe',c.id,c.nom],sous:esc(c.nom)})
  +`<main class="contenu"><div class="carte pile"><h2>En-tête du fichier</h2><p><b>Établissement :</b> ${esc(e.nom||'—')}<br><b>Classe :</b> ${esc(c.nom)}<br><b>Exporté le :</b> ${esc(dateLongue())}</p></div>
<div class="carte pile"><h2>Notes à exporter</h2>${c.devoirs.length?c.devoirs.map(d=>`<label class="case"><input type="checkbox" ${selExp.ids.includes(d.id)?'checked':''} onchange="coche('${d.id}',this.checked)"><span>${esc(d.titre)} (/${d.bareme})${d.type=='Note de compo'?' · Note de compo':''}</span></label>`).join(''):'<p class="secondaire-texte">Aucune note créée dans cette classe : le fichier contiendra seulement la liste des élèves.</p>'}</div></main>
<div class="bas-saisie grille3"><button class="btn principal" onclick="exporterNotes('xlsx')">Excel</button><button class="btn principal" onclick="exporterNotes('docx')">Word</button><button class="btn principal" onclick="exporterNotes('pdf')">PDF</button></div>`}
function coche(id,on){const i=selExp.ids.indexOf(id);if(on&&i<0)selExp.ids.push(id);if(!on&&i>=0)selExp.ids.splice(i,1)}
function exporterNotes(f){const c=cl(V.id),ids=selExp.ids.filter(id=>c.devoirs.some(d=>d.id==id));
  if(c.devoirs.length&&!ids.length){message('Choisissez au moins une note.');return}
  const x=donneesExport(c,ids),nom=nomFichier(c);
  if(f=='xlsx'){exportXlsx(x,nom);message('Fichier Excel créé ✓')}else if(f=='docx'){exportDocx(x,nom);message('Fichier Word créé ✓')}else exportPdf(x,nom)}
