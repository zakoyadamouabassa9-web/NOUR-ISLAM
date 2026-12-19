const CACHE = 'nour-islam-v1';
const FILES = ['./', './index.html', './logo.jpg', './manifest.json'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)));
});
self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(r => r || fetch(e.request).then(res => {
      return res;
    }).catch(() => caches.match('./index.html')))
  );
});
