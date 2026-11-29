const C="rukn-v5",A=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png","quran.json","uthmanic-hafs.woff2"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>Promise.allSettled(A.map(u=>c.add(new Request(u,{cache:"reload"}))))).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
 const r=e.request;if(r.method!=="GET")return;
 const u=new URL(r.url);
 if(u.origin!==location.origin&&!/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))return;
 if(r.mode==="navigate"||(u.origin===location.origin&&/\.(html|webmanifest)$/.test(u.pathname))){
  e.respondWith(fetch(r,{cache:"no-cache"}).then(x=>{if(x&&x.ok){const cp=x.clone();caches.open(C).then(c=>c.put(r,cp))}return x}).catch(()=>caches.match(r).then(h=>h||caches.match("index.html"))));
  return}
 e.respondWith(caches.match(r).then(h=>h||fetch(r).then(x=>{
  if(x&&(x.ok||x.type==="opaque")){const cp=x.clone();caches.open(C).then(c=>c.put(r,cp))}
  return x})))});
