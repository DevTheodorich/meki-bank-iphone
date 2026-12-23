const C="meki-f22fc0db",BASE=["./","index.html","manifest.webmanifest","icons/icon-180.png","icons/icon-192.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(BASE.map(u=>new Request(u,{cache:"reload"})))).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("meki-")&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
/* com internet pega a versão nova; sem internet, ou se o site sair do ar, abre a última guardada */
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET")return;const u=new URL(e.request.url),f=/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);if(u.origin!==location.origin&&!f)return;
  e.respondWith((async()=>{const c=await caches.open(C);if(f){const h=await c.match(e.request);if(h)return h}
    const copia=async()=>await c.match(e.request,{ignoreSearch:true})||(e.request.mode==="navigate"?await c.match("./"):null);
    try{const r=await fetch(e.request);if(f||(r.ok&&!r.redirected)){if(r.ok||r.type==="opaque")c.put(e.request,r.clone());return r}return await copia()||r}
    catch(x){return await copia()||Response.error()}})())});
