/* Écran « Note de classe » : moyenne ou plus grande des notes choisies, sur 20, élève par élève. */
let CALC={};
const sources=c=>c.devoirs.filter(d=>d.type=='Note de classe'&&!d.calc);
const cocher=c=>sources(c).filter(d=>d.trim==CALC.trim).map(d=>d.id);
function ouvrirCalcul(cid){CALC={trim:cfg().trim,meth:cfg().methode};CALC.sel=cocher(cl(cid));go('calcul',cid)}
function calculer(c){const ds=sources(c).filter(d=>CALC.sel.includes(d.id)),notes={},statuts={};let manque=0;
  c.eleves.forEach(e=>{let vide=false;const v=[];ds.forEach(d=>{const st=(d.statuts||{})[e.id];if(st=='disp')return;const n=d.notes[e.id];if(n==null)vide=true;v.push(n==null?0:n*20/d.bareme)});
    if(vide)manque++;if(!v.length){statuts[e.id]='disp';return}
    const r=CALC.meth=='max'?Math.max(...v):v.reduce((a,b)=>a+b,0)/v.length;notes[e.id]=Math.round(r*100)/100});
  return{notes,statuts,manque,nb:ds.length}}
function choisirTrim(t,cid){CALC.trim=t;CALC.sel=cocher(cl(cid));render()}
function choisirNote(id,on){CALC.sel=CALC.sel.filter(x=>x!=id);if(on)CALC.sel.push(id);render()}
function eCalcul(){const c=cl(V.id);if(!c||!CALC.sel){V={n:'classes'};return eClasses()}
const r=calculer(c),opt=(l,v)=>l.map(o=>`<option value="${o[0]}"${o[0]==v?' selected':''}>${o[1]}</option>`).join('');
return entete('Note de classe',{retour:['notesliste',c.id,'Notes'],sous:esc(c.nom)})
+`<main class="contenu"><div class="carte pile champs"><label>Trimestre<select onchange="choisirTrim(this.value,'${c.id}')">${opt(TRIMS,CALC.trim)}</select></label><label>Calcul<select onchange="CALC.meth=this.value;render()">${opt([['moy','Moyenne'],['max','La plus grande']],CALC.meth)}</select></label></div>
<div class="carte pile"><h2>Notes à utiliser</h2>${sources(c).map(d=>`<label class="case"><input type="checkbox"${CALC.sel.includes(d.id)?' checked':''} onchange="choisirNote('${d.id}',this.checked)"><span><b>${esc(d.titre)}</b> /${d.bareme}<br><span class="secondaire-texte">${trimLib(d.trim)||'Trimestre non précisé'}</span></span></label>`).join('')||'<p class="secondaire-texte">Aucune note de classe.</p>'}</div>
<p class="secondaire-texte">Résultat sur 20. Une note vide ou « Absent » compte 0. « Dispensé » est ignoré.</p>${r.nb&&r.manque?`<p>${pastille('✗ '+nb(r.manque,'élève')+' avec une note manquante, comptée 0','attente')}</p>`:''}</main>
<div class="bas-saisie"><button class="btn principal" onclick="enregistrerCalcul('${c.id}')">Enregistrer</button></div>`}
function enregistrerCalcul(cid){const c=cl(cid),r=calculer(c);if(!r.nb){message('Cochez au moins une note.');return}
  const vieux=c.devoirs.find(d=>d.calc&&d.trim==CALC.trim),id=vieux?vieux.id:uid();
  const faire=()=>{const d={id,titre:'Note de classe – '+trimLib(CALC.trim),type:'Note de classe',trim:CALC.trim,bareme:20,calc:true,notes:r.notes,statuts:r.statuts};
    const k=cl(cid),i=k.devoirs.findIndex(x=>x.id==id);if(i<0)k.devoirs.push(d);else k.devoirs[i]=d;S.cfg={...cfg(),trim:CALC.trim};save();go('notes',cid,id);message('Note de classe calculée ✓')};
  if(vieux)choix('Remplacer la note ?','La note de classe de ce trimestre existe déjà.',[['Remplacer',faire],['Annuler',()=>{}]]);else faire()}
