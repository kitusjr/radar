/* Guarda la app en el móvil: sin cobertura se abre igual, con lo último que vio. Primero la red; si no hay, lo guardado. */
const C="biblia-app-1",F=["./","icono-180.png","icono-192.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(L=>Promise.all(L.filter(k=>k.startsWith("biblia-app-")&&k!==C).map(k=>caches.delete(k)))).then(()=>clients.claim())));
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET"||u.origin!==location.origin||u.pathname.endsWith("datos.bin"))return;const k=e.request.mode==="navigate"?"./":e.request;e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(C).then(x=>x.put(k,c))}return r}).catch(()=>caches.match(k)))});
