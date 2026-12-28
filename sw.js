const C='kids-v2',F=['./','index.html','data.js','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F))));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(hit=>{const net=fetch(e.request).then(r=>{if(r.ok&&e.request.url.startsWith(self.location.origin)){const x=r.clone();caches.open(C).then(c=>c.put(e.request,x))}return r});if(hit){net.catch(()=>{});return hit}return net}))});
