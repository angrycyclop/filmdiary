// Film Diary PWA Service Worker
// Bump CACHE_NAME on each deploy to force clients to pick up the newest UI.
const CACHE_NAME = 'film-diary-cache-v5';

const PRECACHE_URLS = [
  './',
  './index.html',
  './manifest.json',
  './icon.png'
];

// Install: pre-cache core assets and activate immediately.
// NOTE: we cache each URL individually and swallow failures, so a single
// missing/renamed asset can never abort the whole install (which is what
// silently broke offline mode when icon-192/512 didn't exist).
self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE_NAME);
      await Promise.all(
        PRECACHE_URLS.map(async (url) => {
          try {
            await cache.add(url);
          } catch (e) {
            console.warn('[sw] precache skipped:', url, e);
          }
        })
      );
      // Take control ASAP so updates show without needing a manual "close all tabs" dance.
      await self.skipWaiting();
    })()
  );
});

// Activate: cleanup old caches and claim clients immediately.
self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys.map((k) => (k === CACHE_NAME ? Promise.resolve() : caches.delete(k)))
      );
      await self.clients.claim();
    })()
  );
});

// Fetch strategy:
// - Navigation requests: cache-first for index.html (works offline)
// - Other requests: cache-first, then network; store successful responses in runtime cache
self.addEventListener('fetch', (event) => {
  const req = event.request;

  // Only handle GET
  if (req.method !== 'GET') return;

  // SPA-style navigation: NETWORK-FIRST so app updates are picked up immediately,
  // falling back to cache only when offline. (Cache-first here was serving stale
  // builds during development.)
  if (req.mode === 'navigate') {
    event.respondWith(
      (async () => {
        const cache = await caches.open(CACHE_NAME);
        try {
          const fresh = await fetch(req);
          cache.put('./index.html', fresh.clone());
          return fresh;
        } catch {
          const cached = await cache.match('./index.html');
          if (cached) return cached;
          return new Response('Offline. Please reconnect and reload once.', {
            headers: { 'Content-Type': 'text/plain; charset=utf-8' },
            status: 200
          });
        }
      })()
    );
    return;
  }

  event.respondWith(
    (async () => {
      const cache = await caches.open(CACHE_NAME);
      const cached = await cache.match(req);
      if (cached) return cached;

      try {
        const res = await fetch(req);
        // Cache successful responses (including opaque) so the app becomes "more offline" over time.
        if (res && (res.status === 200 || res.type === 'opaque')) {
          cache.put(req, res.clone());
        }
        return res;
      } catch {
        // Last resort: try again from cache (maybe it got populated earlier).
        const fallback = await cache.match(req);
        if (fallback) return fallback;
        throw new Error('Network error and no cache match');
      }
    })()
  );
});
