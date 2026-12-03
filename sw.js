const CACHE = 'stellar-wishes-v13';
const ART_CACHE = 'stellar-wishes-art-v1';
const CORE = ['./', 'index.html', 'styles.css', 'manifest.webmanifest', 'assets/icon.svg', 'js/app.js', 'js/data.js', 'js/gacha.js', 'js/storage.js', 'js/editor.js', 'js/views.js', 'js/art.js', 'js/banners.js'];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(CORE.map(url => new Request(url, { cache: 'no-store' })));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith('stellar-wishes-') && ![CACHE, ART_CACHE].includes(key)).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET' || new URL(event.request.url).origin !== location.origin) return;
  if (event.request.destination === 'image') {
    event.respondWith((async () => {
      const cached = await caches.match(event.request, { ignoreSearch: true });
      if (cached) return cached;
      const response = await fetch(event.request);
      if (response.ok) {
        try {
          const cache = await caches.open(ART_CACHE);
          await cache.put(event.request, response.clone());
        } catch {}
      }
      return response;
    })());
    return;
  }
  const networkFirst = event.request.mode === 'navigate' || ['script', 'style', 'manifest'].includes(event.request.destination);
  event.respondWith((async () => {
    if (networkFirst) {
      try {
        const response = await fetch(event.request, { cache: 'no-store' });
        if (response.ok) {
          const cache = await caches.open(CACHE);
          cache.put(event.request, response.clone());
        }
        return response;
      } catch (error) {
        const cached = await caches.match(event.request, { ignoreSearch: true });
        if (cached) return cached;
        if (event.request.mode === 'navigate') return caches.match('index.html');
        throw error;
      }
    }
    const cached = await caches.match(event.request, { ignoreSearch: true });
    if (cached) return cached;
    try {
      const response = await fetch(event.request);
      if (response.ok) {
        const cache = await caches.open(CACHE);
        cache.put(event.request, response.clone());
      }
      return response;
    } catch (error) {
      if (event.request.mode === 'navigate') return caches.match('index.html');
      throw error;
    }
  })());
});
