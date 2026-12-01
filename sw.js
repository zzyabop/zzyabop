importScripts('assets-manifest.js');
const CACHE = 'stellar-wishes-v12';
const CORE = ['./', 'index.html', 'styles.css', 'manifest.webmanifest', 'assets/icon.svg', 'js/app.js', 'js/data.js', 'js/gacha.js', 'js/storage.js', 'js/editor.js', 'js/views.js', 'js/art.js', 'js/banners.js'];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(CORE.map(url => new Request(url, { cache: 'no-store' })));
    for (let index = 0; index < LOCAL_ASSETS.length; index += 35) {
      await Promise.allSettled(LOCAL_ASSETS.slice(index, index + 35).map(url => cache.add(url)));
    }
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith('stellar-wishes-') && key !== CACHE).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET' || new URL(event.request.url).origin !== location.origin) return;
  const networkFirst = event.request.mode === 'navigate' || ['script', 'style', 'manifest', 'image'].includes(event.request.destination);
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
