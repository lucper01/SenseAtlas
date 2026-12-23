const version='senseatlas-v4.1.0';
const assets=['./','index.html','cards.js','refs.js','volume4.js','tasks.js','lab.js','cockpit.js','space.woff2','oxanium.woff2','manifest.webmanifest','icon.svg','icon-192.png','icon-512.png'];
const paths=new Set(assets.map(path=>new URL(path,self.registration.scope).href));
self.addEventListener('install',event=>event.waitUntil(caches.open(version).then(cache=>cache.addAll(assets))));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith('senseatlas-')&&key!==version)await caches.delete(key);
 await self.clients.claim()
})()));
self.addEventListener('fetch',event=>{
 if(event.request.method==='GET'&&paths.has(event.request.url.split('#')[0]))event.respondWith(caches.open(version).then(async cache=>(await cache.match(event.request))||fetch(event.request)))
});
