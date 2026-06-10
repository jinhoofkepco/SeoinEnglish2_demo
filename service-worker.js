const CACHE_NAME = 'emoji-english-demo-v2-voice-panel-actions';
const ASSETS = [
  './',
  './index.html',
  './style.css?v=voice-panel-actions',
  './app.js?v=voice-panel-actions',
  './manifest.json',
  './manifest.webmanifest',
  './assets/icon.svg',
  './lessons/u01_restaurant.json',
  './lessons/u02_school.json'
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const request = event.request;
  const networkFirst = request.mode === 'navigate' || ['script', 'style'].includes(request.destination);

  if (networkFirst) {
    event.respondWith(
      fetch(request)
        .then(response => {
          const copy = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(request, copy));
          return response;
        })
        .catch(() => caches.match(request))
    );
    return;
  }

  event.respondWith(caches.match(request).then(cached => cached || fetch(request)));
});
