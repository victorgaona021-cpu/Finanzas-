const C="finanzas-v1";
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(["./","./index.html"])).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  const r=e.request;if(r.method!=="GET")return;
  const u=new URL(r.url);if(u.origin!==location.origin)return;
  const nav=r.mode==="navigate";
  const upd=(async()=>{try{const res=await fetch(r);if(res&&res.ok){const c=await caches.open(C);await c.put(nav?"./index.html":r,res.clone())}return res}catch(_){return null}})();
  e.waitUntil(upd);
  e.respondWith((async()=>{
    const c=await caches.open(C);
    let m=await c.match(r,{ignoreSearch:true});
    if(!m&&nav)m=(await c.match("./index.html"))||(await c.match("./"));
    if(m)return m;
    const res=await upd;
    return res||new Response("Sin conexión",{status:503,headers:{"Content-Type":"text/plain; charset=utf-8"}});
  })());
});
