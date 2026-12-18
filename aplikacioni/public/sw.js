const CACHE = "rideshare-public-v2";
const SHELL = ["/offline.html", "/icons/icon-192.png", "/icons/icon-512.png"];
self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith("rideshare-public-") && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", event => {
  const url = new URL(event.request.url);
  if (event.request.method !== "GET" || url.origin !== self.location.origin) return;
  // Only the public trip list is cached. Sessions and mutations always use the network.
  if (url.pathname === "/api/udhetimet" && !url.search) {
    event.respondWith(fetch(event.request).then(async response => {
      if (response.ok) (await caches.open(CACHE)).put("/api/udhetimet", response.clone());
      return response;
    }).catch(async () => (await caches.match("/api/udhetimet")) || new Response('{"error":"Pa lidhje"}', { status: 503, headers: { "Content-Type": "application/json" } })));
  } else if (event.request.mode === "navigate") {
    event.respondWith(fetch(event.request).catch(() => caches.match("/offline.html")));
  }
});
