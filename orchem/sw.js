// Offline cache for Orchem 01–13. Bump VERSION on every change.
// Lecture PDFs and slide images (docs/) are cached as you open them, not up front.
const VERSION = "orchem-v2";
const PREFIX = "orchem-";
const FILES = ["cog-data-1.js", "cog-data-2.js", "cog-data-3.js", "cog.html", "docs.html", "index.html", "learn/connect-1.js", "learn/connect-data-1.js", "learn/connect-data-2.js", "learn/exam-kit-10.js", "learn/hl-kit-3.js", "learn/orgo-kit-1.js", "learn/orgo-kit-2.js", "learn/orgo-kit-3.js", "learn/s01.html", "learn/s02.html", "learn/s03.html", "learn/s04.html", "learn/s05.html", "learn/s06.html", "learn/s07.html", "learn/s08.html", "learn/s09.html", "learn/s10.html", "learn/s11.html", "learn/s12.html", "learn/s13.html", "learn/s14.html", "learn/xk2-bank-s01.js", "learn/xk2-bank-s02.js", "learn/xk2-bank-s03.js", "learn/xk2-bank-s04.js", "learn/xk2-bank-s05.js", "learn/xk2-bank-s06.js", "learn/xk2-bank-s07.js", "learn/xk2-bank-s08.js", "learn/xk2-bank-s09.js", "learn/xk2-bank-s10.js", "learn/xk2-bank-s11.js", "learn/xk2-bank-s12.js", "learn/xk2-bank-s13.js", "learn/xk2-bank-s14.js", "manifest.webmanifest", "map/p0.html", "map/p1.html", "map/p10.html", "map/p11.html", "map/p12.html", "map/p13.html", "map/p14.html", "map/p2.html", "map/p3.html", "map/p4.html", "map/p5.html", "map/p6.html", "map/p7.html", "map/p8.html", "map/p9.html", "map/theme.css", "maptab.html", "mind.html", "mm-data-1.js", "mm-data-2.js", "oc-icon-192.png", "oc-icon-512.png", "oc-icon-maskable-512.png", "oc-touch-180.png", "watch.html"];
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
