// Biology Master G12 - Service Worker
const CACHE = 'bio-master-v1';
const ASSETS = ["assets/style.css", "assets/app.js", "data/chapters.js", "data/chapter-1.js", "chapter-1.html", "data/chapter-2.js", "chapter-2.html", "data/chapter-3.js", "chapter-3.html", "data/chapter-4.js", "chapter-4.html", "data/chapter-5.js", "chapter-5.html", "data/chapter-6.js", "chapter-6.html", "index.html", "manifest.json", "favicon.png", "icons/icon-192.png", "icons/icon-512.png", "icons/icon-192-maskable.png", "icons/icon-512-maskable.png"];

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).catch(()=>{}));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(
      keys.filter(k => k !== CACHE).map(k => caches.delete(k))
    )).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request).then(cached => {
      const fetchPromise = fetch(e.request).then(networkRes => {
        if (networkRes && networkRes.status === 200 && networkRes.type === 'basic') {
          const clone = networkRes.clone();
          caches.open(CACHE).then(c => c.put(e.request, clone)).catch(()=>{});
        }
        return networkRes;
      }).catch(() => cached);
      return cached || fetchPromise;
    })
  );
});
