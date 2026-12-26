// Offline cache for the "today" page. Bump VERSION on every change (src/skin/release.py does it).
const VERSION = "today-26122046";
const FILES = ["index.html", "today-1.css", "today-1.js", "data-1.js", "recall-all-1.js", "lines-1.js", "manifest.webmanifest", "today-icon-192.png", "today-icon-512.png", "today-touch-180.png", "hub-one-1.css", "hub-one-1.js", "night-page-1.js", "night-ink-1.js"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(["./", ...FILES])).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith("today-") && k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url), font = url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com";
  if (font) {
    e.respondWith(caches.open(VERSION).then(async c => {
      const hit = await c.match(req);
      const net = fetch(req).then(r => { c.put(req, r.clone()); return r; }).catch(() => hit);
      return hit || net;
    }));
    return;
  }
  if (url.origin !== location.origin) return;
  // Network first. Question banks of the other subjects are kept as they are used.
  e.respondWith(fetch(req).then(r => {
    if (r.ok) { const copy = r.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
    return r;
  }).catch(() => caches.match(req, {ignoreSearch: true}).then(r => r || (req.mode === "navigate" ? caches.match("index.html") : Response.error()))));
});
