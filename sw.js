/* Hors ligne : changer V (v3, v4…) à chaque mise à jour des fichiers. */
const V='carnet-prof-v3',F=['./','index.html','manifest.webmanifest','css/variables.css','css/style.css','fonts/PlusJakartaSans.woff2','vendor/xlsx.full.min.js','js/storage.js','js/etat.js','js/ui.js','js/ecrans/classes.js','js/ecrans/notes.js','js/ecrans/etablissements.js','js/ecrans/plus.js','js/ecrans/bientot.js','js/ecrans/aujourdhui.js','js/ecrans/appel.js','js/app.js','icons/icon.svg','icons/icon-192.png','icons/icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(F)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!='GET')return;
e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).catch(()=>caches.match('index.html'))))});
