const C="charades-v3";
const FILES=["./","index.html","manifest.json","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:"reload"})))))});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith("charades-")&&n!==C).map(n=>caches.delete(n)))).then(()=>clients.claim())));
// saved copy first; refresh it in the background when online
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;
 const c=caches.open(C);
 const net=c.then(c=>fetch(e.request).then(r=>{if(r.ok||r.type==="opaque")return c.put(e.request,r.clone()).then(()=>r);return r}));
 e.waitUntil(net.catch(()=>{}));
 e.respondWith(c.then(c=>c.match(e.request,{ignoreSearch:e.request.mode==="navigate"})).then(hit=>hit||net));
});
