// Garde l'application dans le téléphone pour qu'elle s'ouvre sans réseau.
// La copie locale s'affiche tout de suite ; la nouvelle version, s'il y en a une, sert à l'ouverture suivante.
const CACHE='ma-cave-app';
const FICHIERS=['./','manifest.webmanifest','icone-180.png','icone-192.png','icone-512.png','titre-600.woff2','texte-400.woff2','texte-500.woff2','texte-600.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FICHIERS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);
 if(e.request.method!=='GET'||u.origin!==location.origin)return;
 const cle=e.request.mode==='navigate'?'./':e.request;
 const reseau=fetch(e.request.mode==='navigate'?'./':e.request,{cache:'no-cache'}).then(async r=>{if(r.ok)await(await caches.open(CACHE)).put(cle,r.clone());return r});
 e.waitUntil(reseau.catch(()=>{}));
 e.respondWith(caches.open(CACHE).then(c=>c.match(cle)).then(m=>m||reseau))});
