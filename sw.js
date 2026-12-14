const prefix='orbit-'+self.registration.scope+'-',version=prefix+'923cb763a94e'
const url=x=>new URL(x,self.registration.scope).href
const files=['index.html','geography.js','hktiles.js','manifest.webmanifest','orbit180.png','orbit192.png','orbit512.png'].map(url)
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(version);await c.addAll(files.map(f=>new Request(f,{cache:'reload'})));await self.skipWaiting()})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith(prefix)&&k!==version)await caches.delete(k);await self.clients.claim()})()))
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return
 const u=new URL(e.request.url);u.search='';const key=u.href===url('./')?files[0]:u.href
 if(files.includes(key))e.respondWith(caches.open(version).then(c=>c.match(key)).then(r=>r||fetch(e.request)))
})
