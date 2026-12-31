// Offline cache for Orchem 01–08. Bump VERSION on every change.
// Lecture PDFs and slide images (docs/) are cached as you open them, not up front.
const VERSION = "orchem-01010602";
const PREFIX = "orchem-";
const FILES=["voice-host-1.js","world-kit-1.js","world-orchem-1.js","world-1.js","world-find-1.js", "lines-1.js", "hub-plus-1.css", "hub-plus-1.js", "search-1.js", "score-1.js", "skin-dark-1.css", "skin-page-1.css", "cog-data-1.js", "cog-data-2.js", "cog.html", "docs.html", "index.html", "learn/anx-s01.js", "learn/anx-s02.js", "learn/anx-s03.js", "learn/anx-s04.js", "learn/anx-s05.js", "learn/anx-s06.js", "learn/anx-s07.js", "learn/anx-s08.js", "learn/connect-data-1.js", "learn/hl-kit-3.js", "learn/kt-data-2.js", "learn/s01.html", "learn/s02.html", "learn/s03.html", "learn/s04.html", "learn/s05.html", "learn/s06.html", "learn/s07.html", "learn/s08.html", "learn/xk2-bank-s01.js", "learn/xk2-bank-s02.js", "learn/xk2-bank-s03.js", "learn/xk2-bank-s04.js", "learn/xk2-bank-s05.js", "learn/xk2-bank-s06.js", "learn/xk2-bank-s07.js", "learn/xk2-bank-s08.js", "manifest.webmanifest", "map/p0.html", "map/p1.html", "map/p2.html", "map/p3.html", "map/p4.html", "map/p5.html", "map/p6.html", "map/p7.html", "map/p8.html", "map/theme.css", "maptab.html", "mind.html", "mm-data-1.js", "oc-icon-192.png", "oc-icon-512.png", "oc-icon-maskable-512.png", "oc-touch-180.png", "watch.html", "narr-1.js", "boss.html", "sim-data-1.js", "sim-kit-1.js", "sim.html", "sort-1.js", "sort-data-1.js", "skin-hub-f2-1.css", "skin-sim-1.css", "cine-4.js", "learn/anx-2.js", "learn/connect-2.js", "learn/exam-kit-13.js", "learn/kt-4.js", "learn/orgo-kit-5.js", "learn/orgo-kit-6.js", "recall-1.js", "recall-step-1.js", "recall-oc-1.js", "review.html", "round-end-1.js", "hub-one-1.css", "hub-one-1.js", "night-page-1.js", "night-ink-1.js", "learn/intro-data-1.js"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(["./", ...FILES])).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith(PREFIX) && k!==VERSION&&!k.endsWith("voice")).map(k => caches.delete(k)))).then(() => self.clients.claim()));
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
    const copy = r.clone(); caches.open(/\/voice\//.test(req.url)?PREFIX+"voice":VERSION).then(c => c.put(req, copy)); return r;
  }).catch(() => caches.match(req, {ignoreSearch: true}).then(r => r || caches.match("index.html"))));
});
