/* Hors ligne : on prend d'abord la version en ligne (les mises à jour s'affichent), sinon la copie gardée. */
const V='carnet-prof-v4',F=['./','index.html','manifest.webmanifest','css/variables.css','css/style.css','fonts/PlusJakartaSans.woff2','vendor/xlsx.full.min.js','js/storage.js','js/etat.js','js/ui.js','js/ecrans/classes.js','js/ecrans/notes.js','js/ecrans/etablissements.js','js/ecrans/plus.js','js/ecrans/aujourdhui.js','js/ecrans/appel.js','js/ecrans/cahier.js','js/ecrans/calendrier.js','js/ecrans/finances.js','js/app.js','icons/icon.svg','icons/icon-192.png','icons/icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(F)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!='GET')return;
e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{const c=r.clone();caches.open(V).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match('index.html'))))});
