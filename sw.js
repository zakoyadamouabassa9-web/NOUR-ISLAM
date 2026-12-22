self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open('ni-v4').then(c=>c.addAll(['./','./index.html','./manifest.json','./logo.jpg'])))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.map(k=>{if(k!=='ni-v4')return caches.delete(k)}))));self.clients.claim()});
self.addEventListener('fetch',e=>{e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(res=>{let c=res.clone();caches.open('ni-v4').then(ca=>ca.put(e.request,c));return res}).catch(()=>caches.match('./index.html'))))});
