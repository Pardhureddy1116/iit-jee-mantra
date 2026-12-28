/* IIT-JEE MANTRA: conservative offline support.
   Only the public app shell is cached; Firebase/auth/student data is never cached. */
const CACHE_NAME = "jee-mantra-shell-v1";
const APP_SHELL = new URL("./", self.registration.scope).href;
const SHELL_FILES = [
  APP_SHELL,
  new URL("./manifest.webmanifest", self.registration.scope).href,
  new URL("./icons/icon.svg", self.registration.scope).href
];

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
  if (request.method !== "GET" || request.mode !== "navigate") return;

  const requestUrl = new URL(request.url);
  const appUrl = new URL(self.registration.scope);
  if (requestUrl.origin !== appUrl.origin) return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    try {
      const response = await fetch(request);
      if (response && response.ok) {
        await cache.put(APP_SHELL, response.clone());
      }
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
});
