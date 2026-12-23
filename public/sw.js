/* A versioned, project-scoped shell for the static Pages export. */
const CACHE = "orbital-lab-v2.3.0-local-build";
const ASSETS = [];
const SCOPE = self.registration.scope;
const SHELL = ["", "manifest.webmanifest", "favicon.svg", "icon-192.png", "icon-512.png",
  "icon-maskable-512.png", "apple-touch-icon.png", "tmQM-LICENSE.txt", ...ASSETS].map(path => new URL(path, SCOPE).href);

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE)
    .then(cache => cache.addAll(SHELL.map(url => new Request(url, { cache: "reload" }))))
    .then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith("orbital-lab-v") && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET" || !req.url.startsWith(SCOPE)) return;

  if (req.mode === "navigate") {
    const path = new URL(req.url).pathname;
    if (path === new URL(SCOPE).pathname || path === new URL("index.html",SCOPE).pathname) {
      // Prefer a fresh document and fall back to the installed app offline.
      event.respondWith(fetch(req).catch(async () => (await caches.open(CACHE)).match(SCOPE)));
      return;
    }
    // A link to a cached text resource (e.g. the licence) is also a navigation.
  }
  if (!SHELL.includes(req.url)) return;
  event.respondWith(caches.open(CACHE).then(async cache => (await cache.match(req)) || fetch(req)));
});
