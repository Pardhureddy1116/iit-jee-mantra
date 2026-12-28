/* IIT-JEE MANTRA offline support.
   Cache only the public app shell and same-origin static assets.
   Firebase/auth/student data and cross-origin requests are never cached. */
const CACHE_NAME = "jee-mantra-shell-v3";
const APP_SHELL = new URL("./", self.registration.scope).href;
const SHELL_FILES = [
  APP_SHELL,
  new URL("./manifest.webmanifest", self.registration.scope).href,
  new URL("./icons/icon.svg", self.registration.scope).href
];
const STATIC_DESTINATIONS = new Set(["style", "script", "image", "font"]);

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(SHELL_FILES))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(names => Promise.all(
        names.filter(name => name.startsWith("jee-mantra-shell-") && name !== CACHE_NAME)
             .map(name => caches.delete(name))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;

  const requestUrl = new URL(request.url);
  const appUrl = new URL(self.registration.scope);
  if (requestUrl.origin !== appUrl.origin || !requestUrl.href.startsWith(appUrl.href)) return;

  if (request.mode === "navigate") {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);
      try {
        const response = await fetch(request);
        if (response && response.ok) await cache.put(APP_SHELL, response.clone());
        return response;
      } catch (error) {
        const cached = await cache.match(APP_SHELL);
        if (cached) return cached;
        return new Response(
          "<!doctype html><html lang=\"en\"><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"><title>Offline</title><body style=\"font-family:system-ui;padding:2rem;background:#08182a;color:#fff\"><h1>You're offline</h1><p>Connect to the internet and reopen IIT-JEE MANTRA.</p></body></html>",
          { headers: { "Content-Type": "text/html; charset=utf-8" }, status: 503 }
        );
      }
    })());
    return;
  }

  if (!STATIC_DESTINATIONS.has(request.destination)) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    try {
      const response = await fetch(request);
      if (response && response.ok) await cache.put(request, response.clone());
      return response;
    } catch (error) {
      const cached = await cache.match(request);
      if (cached) return cached;
      return Response.error();
    }
  })());
});
