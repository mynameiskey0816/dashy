/* KIHOON OS — lightweight service worker stub
   The full Workbox service worker could not be generated in the build environment,
   so this stub only claims control. It caches nothing and never blocks requests. */
self.addEventListener('install', () => { self.skipWaiting(); });
self.addEventListener('activate', (event) => { event.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', () => { /* network only: no caching */ });
