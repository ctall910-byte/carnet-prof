/* Export des notes d'une classe : Excel, Word (.docx fabriqué ici, sans bibliothèque) et PDF (impression).
   En-tête : établissement, classe, date de l'export. Jamais de moyenne, de rang ni d'appréciation. */
const dateLongue=()=>new Date().toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
const nomFichier=c=>[(et(c.etabId)||{}).nom,c.nom,'Notes',cle()].filter(Boolean).join(' - ').replace(/[\\\/:*?"<>|]+/g,' ');
function donneesExport(c,ids){const ds=c.devoirs.filter(d=>ids.includes(d.id));
  return{etab:(et(c.etabId)||{}).nom||'',classe:c.nom,date:dateLongue(),
    entetes:['N°','Nom et prénom',...ds.map(d=>d.titre+' (/'+d.bareme+')'+(d.type=='Note de compo'?' – compo':''))],
    lignes:c.eleves.map((x,i)=>[i+1,x.nom,...ds.map(d=>d.notes[x.id]==null?'':d.notes[x.id])])}}
function telecharger(blob,nom){const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=nom;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000)}

function exportXlsx(x,nom){if(typeof XLSX=='undefined'){message('Export Excel indisponible.');return}
  const f=XLSX.utils.aoa_to_sheet([['Établissement',x.etab],['Classe',x.classe],['Exporté le',x.date],[],x.entetes,...x.lignes]);
  f['!cols']=[{wch:14},{wch:32},...x.entetes.slice(2).map(()=>({wch:20}))];
  const w=XLSX.utils.book_new();XLSX.utils.book_append_sheet(w,f,x.classe.replace(/[:\\\/?*\[\]]/g,' ').slice(0,31)||'Classe');
  XLSX.writeFile(w,nom+'.xlsx')}

/* --- Word : un fichier zip (sans compression) contenant 3 petits fichiers XML --- */
const CRC=(()=>{const t=[];for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[n]=c>>>0}return t})();
const crc32=b=>{let c=0xFFFFFFFF;for(let i=0;i<b.length;i++)c=CRC[(c^b[i])&255]^(c>>>8);return(c^0xFFFFFFFF)>>>0};
function zipSimple(fichiers,type){const enc=new TextEncoder(),corps=[],centre=[];let pos=0;
  for(const f of fichiers){const nom=enc.encode(f.nom),d=enc.encode(f.texte),crc=crc32(d);
    const l=new DataView(new ArrayBuffer(30));l.setUint32(0,0x04034b50,true);l.setUint16(4,20,true);l.setUint16(6,0x0800,true);l.setUint16(12,0x21,true);l.setUint32(14,crc,true);l.setUint32(18,d.length,true);l.setUint32(22,d.length,true);l.setUint16(26,nom.length,true);
    corps.push(new Uint8Array(l.buffer),nom,d);
    const c=new DataView(new ArrayBuffer(46));c.setUint32(0,0x02014b50,true);c.setUint16(4,20,true);c.setUint16(6,20,true);c.setUint16(8,0x0800,true);c.setUint16(14,0x21,true);c.setUint32(16,crc,true);c.setUint32(20,d.length,true);c.setUint32(24,d.length,true);c.setUint16(28,nom.length,true);c.setUint32(42,pos,true);
    centre.push(new Uint8Array(c.buffer),nom);pos+=30+nom.length+d.length}
  const taille=centre.reduce((a,b)=>a+b.length,0),e=new DataView(new ArrayBuffer(22));
  e.setUint32(0,0x06054b50,true);e.setUint16(8,fichiers.length,true);e.setUint16(10,fichiers.length,true);e.setUint32(12,taille,true);e.setUint32(16,pos,true);
  return new Blob([...corps,...centre,new Uint8Array(e.buffer)],{type})}
const xml=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function exportDocx(x,nom){
  const nd=x.entetes.length-2,paysage=nd>3,total=paysage?14570:9638,wn=Math.max(1100,Math.floor((total-4300)/Math.max(nd,1)));
  const largeurs=[700,3600,...Array(nd).fill(wn)];
  const para=(t,g,sz)=>`<w:p><w:r><w:rPr>${g?'<w:b/>':''}${sz?`<w:sz w:val="${sz}"/>`:''}</w:rPr><w:t xml:space="preserve">${xml(t)}</w:t></w:r></w:p>`;
  const cell=(t,i,g)=>`<w:tc><w:tcPr><w:tcW w:w="${largeurs[i]}" w:type="dxa"/>${g?'<w:shd w:val="clear" w:color="auto" w:fill="E3F1EC"/>':''}</w:tcPr><w:p><w:pPr><w:jc w:val="${i==1?'left':'center'}"/></w:pPr><w:r><w:rPr>${g?'<w:b/>':''}</w:rPr><w:t xml:space="preserve">${xml(t)}</w:t></w:r></w:p></w:tc>`;
  const b=n=>`<w:${n} w:val="single" w:sz="4" w:space="0" w:color="999999"/>`;
  const table=`<w:tbl><w:tblPr><w:tblW w:w="${largeurs.reduce((a,c)=>a+c,0)}" w:type="dxa"/><w:tblBorders>${['top','left','bottom','right','insideH','insideV'].map(b).join('')}</w:tblBorders></w:tblPr><w:tblGrid>${largeurs.map(w=>`<w:gridCol w:w="${w}"/>`).join('')}</w:tblGrid><w:tr><w:trPr><w:tblHeader/></w:trPr>${x.entetes.map((h,i)=>cell(h,i,true)).join('')}</w:tr>${x.lignes.map(l=>`<w:tr>${l.map((c,i)=>cell(c,i,false)).join('')}</w:tr>`).join('')}</w:tbl>`;
  const doc='<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>'
    +para('Notes de la classe',true,32)+para('Établissement : '+x.etab)+para('Classe : '+x.classe)+para('Exporté le : '+x.date)+'<w:p/>'+table
    +`<w:sectPr><w:pgSz w:w="${paysage?16838:11906}" w:h="${paysage?11906:16838}"${paysage?' w:orient="landscape"':''}/><w:pgMar w:top="1134" w:right="1134" w:bottom="1134" w:left="1134" w:header="708" w:footer="708" w:gutter="0"/></w:sectPr></w:body></w:document>`;
  const blob=zipSimple([
    {nom:'[Content_Types].xml',texte:'<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>'},
    {nom:'_rels/.rels',texte:'<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>'},
    {nom:'word/document.xml',texte:doc}],'application/vnd.openxmlformats-officedocument.wordprocessingml.document');
  telecharger(blob,nom+'.docx')}

/* --- PDF : page d'impression du tableau ; le nom proposé = titre de la page --- */
function exportPdf(x,nom){const ancien=document.getElementById('impression');if(ancien)ancien.remove();
  const d=document.createElement('div');d.id='impression';
  d.innerHTML=`${x.entetes.length>5?'<style>@page{size:landscape}</style>':''}<h1>Notes de la classe</h1><p><b>Établissement :</b> ${esc(x.etab)}<br><b>Classe :</b> ${esc(x.classe)}<br><b>Exporté le :</b> ${esc(x.date)}</p><table><thead><tr>${x.entetes.map(h=>`<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${x.lignes.map(l=>`<tr>${l.map((c,i)=>`<td${i==1?'':' class="c"'}>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  document.body.appendChild(d);const t0=document.title;document.title=nom;document.body.classList.add('imprime-notes');
  const fin=()=>{document.title=t0;document.body.classList.remove('imprime-notes');removeEventListener('afterprint',fin)};
  addEventListener('afterprint',fin);setTimeout(fin,300000);print()}
