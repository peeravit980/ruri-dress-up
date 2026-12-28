/* RuRi Dress Up Service Worker (build# ver 1.04) */
const CACHE_NAME = 'ruri-dress-up-v1.04';
const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest?v=1.00',
  './styles/main.css?v=1.01',
  './assets/icon.svg?v=1.00',
  './core/app.js?v=1.04',
  './core/version-manifest.js?v=1.04',
  './core/module-loader.js?v=1.04',
  './core/app-state.js?v=1.00',
  './core/chibi-rig.js?v=1.01',
  './core/export-png.js?v=1.01'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request)
        .then((response) => {
          if (response && response.status === 200 && event.request.url.startsWith(self.location.origin)) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          }
          return response;
        })
        .catch(() => caches.match('./index.html'));
    })
  );
});
