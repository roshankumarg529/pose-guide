// Network first so updates show up; cached copy when offline (roaming / no signal).
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open('pose-v3').then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open('pose-v3').then(c=>c.addAll(['./','index.html','manifest.json','icon-180.png'])))});
