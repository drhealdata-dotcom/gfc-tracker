const C='gfc-v1';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{
  const u=e.request.url;
  if(e.request.method!=='GET'||u.includes('script.google')||u.includes('googleusercontent'))return;
  e.respondWith(caches.open(C).then(async c=>{
    try{const r=await fetch(e.request);if(r.ok||r.type==='opaque')c.put(e.request,r.clone());return r}
    catch(_){return (await c.match(e.request))||Response.error()}}));
});
