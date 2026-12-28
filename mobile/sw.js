const cache='biseoa-mobile-999-4-header1-pair1'
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const r=await fetch('/mobile/',{cache:'reload'})
 if(!r.ok||r.redirected||!(await r.clone().text()).includes('수첩 사용 안내 · 0.999.4'))return
 await (await caches.open(cache)).put('/mobile/',r);await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url)
 if(e.request.mode!=='navigate'||u.origin!==location.origin||u.pathname!=='/mobile/'||u.search||e.request.method!=='GET')return
 e.respondWith(fetch(e.request).catch(async()=>await (await caches.open(cache)).match('/mobile/')||Response.error()))
})
