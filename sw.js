const C="nil-v9",A=["./","index.html","privacy.html","assets/site.css","assets/site.js","assets/fonts/dm-sans.woff2","assets/fonts/bricolage.woff2","assets/logo.png","assets/qr.svg","assets/screens/hero-stream.jpg","assets/screens/hero-search.jpg","favicon.ico"];
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(A)).catch(()=>{}))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET"||new URL(r.url).origin!==location.origin)return;
e.respondWith(fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res}).catch(()=>caches.match(r).then(x=>x||caches.match("index.html"))))});
