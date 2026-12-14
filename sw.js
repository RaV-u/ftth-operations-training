"use strict";

const CACHE = "ftth-workbench-v2.1.4";
const files = ["./", "./index.html", "./assets/workbench.css", "./data/sources.js", "./data/cases.js",
  "./data/registry.js", "./data/audit-rules.js", "./data/coverage.js", "./data/visual-review.js", "./data/audit-summary.js", "./assets/store.js", "./assets/views.js", "./assets/local-sources.js", "./assets/app.js"];

self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(files)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", event => {
  event.waitUntil(caches.keys().then(names => Promise.all(names
    .filter(name => name.startsWith("ftth-workbench-") && name !== CACHE)
    .map(name => caches.delete(name)))).then(() => self.clients.claim()));
});

self.addEventListener("fetch", event => {
  if (event.request.method !== "GET" || new URL(event.request.url).origin !== self.location.origin) return;
  if (event.request.mode === "navigate") {
    event.respondWith(fetch(event.request).catch(() => caches.match("./index.html")));
    return;
  }
  event.respondWith(caches.match(event.request).then(cached => cached || fetch(event.request)));
});
