// Offline cache for A&P 01–09. Bump VERSION on every change.
const VERSION = "anp-25120330";
const PREFIX = "anp-";
const FILES = ["skin-hub-1.css", "skin-page-1.css", "anim-data-ap-1.js", "anim-data-ap-2.js", "anim-data-ap-3.js", "anim-kit-1.js", "ap-4.css", "ap-icon-192.png", "ap-kit-12.js", "ap-touch-180.png", "c01-2.js", "c01-add2.js", "c01-x12.html", "c02-2.js", "c02-add2.js", "c02-x12.html", "c03-2.js", "c03-add2.js", "c03-x12.html", "c04-2.js", "c04-add2.js", "c04-x12.html", "c05-2.js", "c05-add2.js", "c05-x12.html", "c06-3.js", "c06-add2.js", "c06-x12.html", "c07-2.js", "c07-add2.js", "c07-x12.html", "c08-2.js", "c08-add2.js", "c08-x12.html", "c09-2.js", "c09-add2.js", "c09-x12.html", "cog-data-1.js", "cog-data-2.js", "cog-data-3.js", "cog.html", "connect-1.js", "connect-data-ap-1.js", "cram-3.js", "cram-data-ap-1.js", "exam-kit-9.js", "hl-kit-3.js", "icon-512.png", "icon-maskable-512.png", "index.html", "intro-data-ap-1.js", "manifest.webmanifest", "map/p0.html", "map/p1.html", "map/p2.html", "map/p3.html", "map/p4.html", "map/p5.html", "map/p6.html", "map/p7.html", "map/p8.html", "map/p9.html", "map/theme-2.css", "maptab.html", "mind.html", "mm-data-ap-1.js", "mm-data-ap-2.js", "mm-data-ap-3.js", "watch.html", "cine-3.js", "narr-1.js"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(["./", ...FILES])).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith(PREFIX) && k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com") {
    e.respondWith(caches.open(VERSION).then(async c => {
      const hit = await c.match(req);
      const net = fetch(req).then(r => { c.put(req, r.clone()); return r; }).catch(() => hit);
      return hit || net;
    }));
    return;
  }
  if (url.origin !== location.origin) return;
  e.respondWith(fetch(req).then(r => {
    const copy = r.clone(); caches.open(VERSION).then(c => c.put(req, copy)); return r;
  }).catch(() => caches.match(req, {ignoreSearch: true}).then(r => r || caches.match("index.html"))));
});
