self.addEventListener('install',e=>{e.waitUntil(caches.open('ni-v3').then(c=>c.addAll(['./','./index.html','./manifest.json'])))});
self.addEventListener('fetch',e=>{e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(res=>{let c=res.clone();caches.open('ni-v3').then(ca=>ca.put(e.request,c));return res}).catch(()=>caches.match('./index.html'))))});
