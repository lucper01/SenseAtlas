const release='4.1.1';
const version='senseatlas-v'+release;
const assets=['./','index.html','cards.js','refs.js','volume4.js','tasks.js','lab.js','cockpit.js','space.woff2','oxanium.woff2','manifest.webmanifest','icon.svg','icon-192.png','icon-512.png'];
const paths=new Set(assets.map(path=>new URL(path,self.registration.scope).href));
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(version);
 await cache.addAll([...paths].map(url=>new Request(url,{cache:'reload'})));
 const page=await cache.match(self.registration.scope);
 if(!(await page.text()).includes('data-release="'+release+'"')){
  await caches.delete(version);
  throw Error('Publication incomplète');
 }
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 await self.clients.claim();
 for(const key of await caches.keys())if(key.startsWith('senseatlas-v')&&key!==version)await caches.delete(key)
})()));
self.addEventListener('message',event=>{
 if(event.data==='version')event.source?.postMessage({senseAtlas:release})
});
self.addEventListener('fetch',event=>{
 const request=event.request,url=new URL(request.url);
 url.hash='';
 const v=url.searchParams.get('v');
 if(v&&url.searchParams.size===1)url.search='';
 if(request.method!=='GET'||!paths.has(url.href))return;
 event.respondWith((async()=>{
  const cache=await caches.open(version);
  if(v&&v!==release){
   try{const response=await fetch(request,{cache:'reload'});if(response.ok)return response}catch{}
  }
  return (await cache.match(url.href))||fetch(request)
 })())
});
