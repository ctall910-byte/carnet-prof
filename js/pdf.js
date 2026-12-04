/* PDF fabriqués dans l'appli (jsPDF) : relevé de paiement et notes d'une classe. */
const PDF_VERT=[27,107,87],pdfT=s=>String(s==null?'':s).replace(/[\u00a0\u202f]/g,' ');
const pdfDoc=paysage=>new window.jspdf.jsPDF({orientation:paysage?'landscape':'portrait',unit:'mm',format:'a4'});
function pdfTitre(doc,titre,lignes){doc.setFont('helvetica','bold');doc.setFontSize(18);doc.setTextColor(...PDF_VERT);doc.text(pdfT(titre),14,18);
  doc.setFont('helvetica','normal');doc.setFontSize(11);doc.setTextColor(31,36,48);let y=27;for(const l of lignes){doc.text(pdfT(l),14,y);y+=6}return y+2}
function pdfNotes(x){const nd=x.entetes.length-2,doc=pdfDoc(nd>3);
  const y=pdfTitre(doc,'Notes de la classe',['Établissement : '+x.etab,'Classe : '+x.classe,'Exporté le : '+x.date]);
  const cs={0:{halign:'center',cellWidth:12}};for(let i=2;i<x.entetes.length;i++)cs[i]={halign:'center'};
  doc.autoTable({startY:y,head:[x.entetes.map(pdfT)],body:x.lignes.map(l=>l.map(pdfT)),styles:{fontSize:10,cellPadding:2,lineColor:[200,200,200],lineWidth:.2},headStyles:{fillColor:PDF_VERT,textColor:255},columnStyles:cs});
  return doc}
function pdfReleve(e,m,c,ps,cours,manuel){const doc=pdfDoc(false);
  let y=pdfTitre(doc,'Relevé de paiement',[e.nom,'Mois : '+moisLib(m)]);
  const droite={0:{cellWidth:120},1:{cellWidth:62,halign:'right',fontStyle:'bold'}},droiteSimple={0:{cellWidth:120},1:{cellWidth:62,halign:'right'}},tete=d=>{if(d.section=='head'&&d.column.index==1)d.cell.styles.halign='right'};
  doc.autoTable({startY:y,theme:'grid',body:[['Heures faites ('+fh(c.h)+' h x '+fcfa(c.t)+')',fcfa(c.h*c.t)],['Heures supplémentaires ('+fh(c.s)+' h x '+fcfa(c.ts)+')',fcfa(c.s*c.ts)],['Total dû',fcfa(c.du)]].map(l=>l.map(pdfT)),styles:{fontSize:11,cellPadding:3},columnStyles:droite});
  y=doc.lastAutoTable.finalY+10;doc.setFont('helvetica','bold');doc.setFontSize(13);doc.setTextColor(...PDF_VERT);doc.text('Cours faits ('+(cours||[]).length+')',14,y);
  doc.autoTable({startY:y+3,theme:'grid',head:[['Date','Classe','Durée']],body:((cours&&cours.length?cours.map(k=>[dateCourte(k.date),k.classe,k.h?fh(k.h)+' h':'-']).concat(manuel?[['Heures ajoutées à la main','',fh(manuel)+' h']]:[]):[['Aucun cours noté','','']])).map(l=>l.map(pdfT)),styles:{fontSize:10,cellPadding:2.5},headStyles:{fillColor:PDF_VERT,textColor:255},columnStyles:{0:{cellWidth:68},1:{cellWidth:72},2:{cellWidth:38,halign:'right'}},didParseCell:d=>{if(d.section=='head'&&d.column.index==2)d.cell.styles.halign='right'}});
  y=doc.lastAutoTable.finalY+10;doc.setFont('helvetica','bold');doc.setFontSize(13);doc.setTextColor(...PDF_VERT);doc.text('Paiements reçus',14,y);
  doc.autoTable({startY:y+3,theme:'grid',head:[['Date','Montant reçu']],body:(ps.length?ps.map(p=>[dateCourte(p.date),fcfa(p.montant)]):[['Aucun paiement noté','']]).map(l=>l.map(pdfT)),styles:{fontSize:11,cellPadding:3},headStyles:{fillColor:PDF_VERT,textColor:255},columnStyles:droiteSimple,didParseCell:tete});
  doc.autoTable({startY:doc.lastAutoTable.finalY+8,theme:'grid',body:[['Total reçu',fcfa(c.recu)],[c.reste>0?'Reste à payer':'A jour',fcfa(Math.max(0,c.reste))]].map(l=>l.map(pdfT)),styles:{fontSize:12,cellPadding:3,fontStyle:'bold'},columnStyles:droite});
  return doc}
