/* Liste des notes (devoirs) d'une classe : on y voit les notes déjà créées. */
function eNotesListe(){const c=cl(V.id);if(!c){V={n:'classes'};return eClasses()}
const l=c.devoirs.map(d=>`<button class="carte carte-lien" onclick="go('notes','${c.id}','${d.id}')"><span class="ligne"><span class="titre-carte">${esc(d.titre)}</span>${pastille('/'+d.bareme)}</span><span class="ligne"><span class="secondaire-texte">${nbSaisies(d)}/${c.eleves.length} notes</span>${d.type=='Note de compo'?pastille('Note de compo','compo'):''}</span></button>`).join('');
return entete('Notes',{retour:['classe',c.id,c.nom],sous:esc(c.nom)})
+`<main class="contenu">${c.devoirs.length?`<button class="btn" onclick="ouvrirCalcul('${c.id}')">Calculer la note de classe</button>`:''}${l||vide('classes','Aucune note pour l’instant. Touchez « + Note » pour en créer une.')}</main><button class="flottant" onclick="addDevoir('${c.id}')">${ic('plus',20)} Note</button>`}
