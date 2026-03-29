const CACHE_NAME = 'nervous-system-quiz-v1';
const ASSETS = [
  '/nervous-system-quiz/',
  '/nervous-system-quiz/index.html',
  '/nervous-system-quiz/js/i18n.js',
  '/nervous-system-quiz/js/locales/en.json',
  '/nervous-system-quiz/js/locales/ko.json',
  '/nervous-system-quiz/manifest.json',
  '/nervous-system-quiz/icon-192.svg',
  '/nervous-system-quiz/icon-512.svg',
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(cached => cached || fetch(event.request))
  );
});
