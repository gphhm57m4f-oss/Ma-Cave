const nameCache='ma-cave-accueil-4'
const root=new URL('./',self.location.href)
self.oninstall=e=>e.waitUntil((async()=>{
 const c=await caches.open(nameCache)
 await c.addAll(['./','./index.html','./apple-touch-icon.png'].map(f=>new Request(new URL(f,root),{cache:'reload'})))
 await self.skipWaiting()
})())
self.onactivate=e=>e.waitUntil(self.clients.claim())
self.onfetch=e=>{
 const u=new URL(e.request.url)
 if(e.request.mode==='navigate'&&u.origin===root.origin&&[root.pathname,root.pathname+'index.html'].includes(u.pathname)){
 e.respondWith(fetch(e.request,{cache:'no-cache'}).catch(()=>caches.open(nameCache).then(c=>c.match('./index.html'))))
 }
}
