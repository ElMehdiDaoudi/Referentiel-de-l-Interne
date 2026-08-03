const CACHE_NAME = 'ordonnances-v2';
const urlsToCache = [
  './',
  './index.html',
  './medicaments.html',
  './ordonnances.html',
  './pathologies.html',
  './css/style.css',
  './js/app.js',
  './js/data-medicaments.js',
  './js/data-ordonnances.js',
  './logo.png',
  './manifest.json'
];

// Install event: cache all resources
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Opened cache');
        return cache.addAll(urlsToCache);
      })
  );
});

// Fetch event: Network falling back to cache
self.addEventListener('fetch', event => {
  event.respondWith(
    fetch(event.request).catch(() => {
      return caches.match(event.request);
    })
  );
});

// Activate event: clean up old caches
self.addEventListener('activate', event => {
  const cacheWhitelist = [CACHE_NAME];
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheWhitelist.indexOf(cacheName) === -1) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});
