/* Offline support.
 *
 * Navigations are network-first, so a deploy is picked up on the next load.
 * Static assets are stale-while-revalidate: the cached copy answers instantly
 * and the network copy replaces it in the background, so a visitor who loads
 * the site mid-deploy self-heals on the following visit instead of staying
 * pinned to a mixed old/new bundle. Only successful same-origin responses are
 * cached, and the cache is versioned per build.
 */
const VERSION = '__VERSION__';
const SHELL = __SHELL__;
const CACHE = 'annavaram-' + VERSION;
const SHELL_INDEX = new URL('index.html', self.registration.scope).href;
const OFFLINE = new URL('offline.html', self.registration.scope).href;

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches
      .open(CACHE)
      .then((c) => c.addAll(SHELL.map((u) => new URL(u, self.registration.scope).href)))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((ks) => Promise.all(ks.filter((k) => k.startsWith('annavaram-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

const isCacheable = (req, res) =>
  res && res.ok && res.type === 'basic' && req.method === 'GET';

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;

  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req)
        .then((res) => {
          if (isCacheable(req, res)) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(SHELL_INDEX, copy));
          }
          return res;
        })
        .catch(async () => {
          const cached = await caches.match(SHELL_INDEX);
          return cached || caches.match(OFFLINE) || Response.error();
        }),
    );
    return;
  }

  e.respondWith(
    caches.match(req).then((hit) => {
      const network = fetch(req)
        .then((res) => {
          if (isCacheable(req, res)) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(req, copy));
          }
          return res;
        })
        .catch(() => hit);
      return hit || network;
    }),
  );
});
