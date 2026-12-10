// Film Diary PWA Service Worker
// Bump CACHE_NAME whenever any precached asset changes.
const CACHE_NAME = 'film-diary-cache-v7';

const PRECACHE_URLS = [
  './',
  './index.html',
  './app.js',
  './styles.css',
  './manifest.json',
  './icon.png',
  './icon-192.png',
  './icon-512.png',
  './vendor/jszip.min.js',
  './vendor/leaflet.js',
  './vendor/leaflet.css'
];

// All application assets are local. Fail installation if any are missing rather
// than leaving a seemingly installed but unusable offline application.
self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll(PRECACHE_URLS);
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  // Map tiles and external links use the network directly; do not cache them.
  if (url.origin !== self.location.origin) return;

  // Updates win while online; the cached application is the offline fallback.
  if (req.mode === 'navigate') {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);
      try {
        const fresh = await fetch(req);
        await cache.put('./index.html', fresh.clone());
        return fresh;
      } catch {
        const cached = await cache.match('./index.html');
        if (cached) return cached;
        return new Response('Offline. Please reconnect and reload once.', {
          headers: { 'Content-Type': 'text/plain; charset=utf-8' },
          status: 503
        });
      }
    })());
    return;
  }

  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(req);
    if (cached) return cached;
    const response = await fetch(req);
    if (response.ok) await cache.put(req, response.clone());
    return response;
  })());
});
