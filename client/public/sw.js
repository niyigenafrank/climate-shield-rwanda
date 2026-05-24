/* global clients */
const CACHE = "climate-v1";

self.addEventListener("install", () => self.skipWaiting());

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
    ).then(() => clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const { request } = e;

  // Navigation: serve app shell, cache it on first load
  if (request.mode === "navigate") {
    e.respondWith(
      fetch(request)
        .then((res) => {
          const clone = res.clone();
          caches.open(CACHE).then((c) => c.put("/shell", clone));
          return res;
        })
        .catch(() => caches.match("/shell").then((cached) => cached || new Response("", { status: 503 })))
    );
    return;
  }

  // Same-origin assets: cache-first
  if (request.url.startsWith(self.location.origin)) {
    e.respondWith(
      caches.match(request).then((cached) => cached ||
        fetch(request).then((res) => {
          if (res.ok && request.method === "GET") {
            const clone = res.clone();
            caches.open(CACHE).then((c) => c.put(request, clone));
          }
          return res;
        })
      )
    );
    return;
  }

  // Cross-origin: network-only
  e.respondWith(fetch(request).catch(() => new Response("", { status: 408 })));
});
