const nameCache='cave-db35'
self.oninstall=e=>e.waitUntil(caches.open(nameCache).then(c=>c.addAll(['./','./index.html'])).then(()=>self.skipWaiting()))
self.onactivate=e=>e.waitUntil(self.clients.claim())
self.onfetch=e=>{if(e.request.mode==='navigate')e.respondWith(fetch(e.request).catch(()=>caches.open(nameCache).then(c=>c.match('./index.html'))))}
