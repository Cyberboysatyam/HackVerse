const release='hackverse-2.0.1'
const assets=['./','./index.html','./styles.css','./academy.css','./content.js','./courses.js','./icons.js','./app.js','./city.webp','./icon192.png','./icon512.png','./manifest.webmanifest']
self.addEventListener('install',e=>e.waitUntil(caches.open(release).then(c=>c.addAll(assets)).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('hackverse-')&&k!==release).map(k=>caches.delete(k)))).then(()=>self.clients.claim())))
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url)
 if(e.request.method!=='GET'||u.origin!==location.origin||!u.href.startsWith(self.registration.scope))return
 e.respondWith(fetch(e.request).catch(async()=>await caches.match(e.request,{ignoreSearch:true})||new Response('Offline',{status:503})))
})
