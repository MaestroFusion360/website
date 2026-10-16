import { version } from '$app/env';
import { assets, immutable, prerendered } from '$app/manifest';
import { self } from '$app/service-worker';

const cachePrefix = 'maestro-website-';
const cacheName = `${cachePrefix}${version}`;
const files = [
  ...assets.filter((file) => !file.path.startsWith('.')),
  ...immutable,
  ...prerendered
].map((file) => new URL(file.path, self.registration.scope).pathname);

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(cacheName).then(async (cache) => {
      await cache.addAll(files);
      await self.skipWaiting();
    })
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      for (const key of await caches.keys()) {
        if (key.startsWith(cachePrefix) && key !== cacheName) await caches.delete(key);
      }
      await self.clients.claim();
    })()
  );
});

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  // Only cache our build files and pages; external videos stay on the network.
  if (
    event.request.method !== 'GET' ||
    url.origin !== self.location.origin ||
    !files.includes(url.pathname)
  )
    return;

  event.respondWith(
    (async () => {
      const cache = await caches.open(cacheName);
      const cached = await cache.match(url.pathname);
      if (cached && event.request.mode !== 'navigate') return cached;

      try {
        const response = await fetch(event.request);
        if (response.ok) await cache.put(url.pathname, response.clone());
        return response;
      } catch (error) {
        if (cached) return cached;
        throw error;
      }
    })()
  );
});
