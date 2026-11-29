/* Couche d'enregistrement unique : l'écran appelle Store.load() / Store.save(data).
   Aujourd'hui : IndexedDB dans le téléphone. Plus tard : Telegram, puis cloud (Supabase),
   en remplaçant seulement ce fichier. */
const Store=(()=>{
  const DB='mes-classes',ST='kv',KEY='data',OLD='mes_classes_v1';
  let db=null,t=null;
  const open=()=>db?Promise.resolve(db):new Promise((ok,ko)=>{
    const r=indexedDB.open(DB,1);
    r.onupgradeneeded=()=>r.result.createObjectStore(ST);
    r.onsuccess=()=>ok(db=r.result);r.onerror=()=>ko(r.error)});
  const put=(d,k=KEY)=>open().then(x=>new Promise((ok,ko)=>{
    const q=x.transaction(ST,'readwrite');q.objectStore(ST).put(d,k);
    q.oncomplete=ok;q.onerror=()=>ko(q.error)}));
  return{
    ecrire:(k,v)=>put(v,k),
    async lire(k){const x=await open();return new Promise((ok,ko)=>{const r=x.transaction(ST).objectStore(ST).get(k);r.onsuccess=()=>ok(r.result);r.onerror=()=>ko(r.error)})},
    async load(){
      if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{});
      try{
        const x=await open();
        const d=await new Promise((ok,ko)=>{const r=x.transaction(ST).objectStore(ST).get(KEY);r.onsuccess=()=>ok(r.result);r.onerror=()=>ko(r.error)});
        if(d)return d;
        const old=localStorage.getItem(OLD);
        if(old){const o=JSON.parse(old);await put(o);return o}
      }catch(e){try{const old=localStorage.getItem(OLD);if(old)return JSON.parse(old)}catch(_){}}
      return null},
    save(d){clearTimeout(t);const s=JSON.parse(JSON.stringify(d));
      t=setTimeout(()=>put(s).catch(()=>{try{localStorage.setItem(OLD,JSON.stringify(s))}catch(e){}}),150)}
  }})();
