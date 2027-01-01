// Offline cache for Orchem Final 08–13. Bump VERSION on every change.
const VERSION = "ocf-01010730";
const PREFIX = "ocf-";
const FILES=["voice-host-1.js","world-kit-1.js","world-orchem-final-1.js","world-1.js","world-find-1.js", "lines-1.js", "hub-plus-1.css", "hub-plus-1.js", "search-1.js", "score-1.js", "skin-dark-1.css", "skin-page-1.css", "cog-data-3.js", "cog.html", "index.html", "learn/connect-data-2.js", "learn/hl-kit-3.js", "learn/play-1.js", "learn/s09.html", "learn/s10.html", "learn/s11.html", "learn/s12.html", "learn/s13.html", "learn/s14.html", "learn/xk2-bank-s09.js", "learn/xk2-bank-s10.js", "learn/xk2-bank-s11.js", "learn/xk2-bank-s12.js", "learn/xk2-bank-s13.js", "learn/xk2-bank-s14.js", "manifest.webmanifest", "map/p0.html", "map/p10.html", "map/p11.html", "map/p12.html", "map/p13.html", "map/p14.html", "map/p9.html", "map/theme.css", "maptab.html", "mind.html", "mm-data-2.js", "ocf-icon-192.png", "ocf-icon-512.png", "ocf-icon-maskable-512.png", "ocf-touch-180.png", "watch.html", "narr-1.js", "boss.html", "sim-data-1.js", "sim-kit-1.js", "sim.html", "sort-1.js", "sort-data-1.js", "skin-hub-f2-1.css", "skin-sim-1.css", "cine-4.js", "learn/connect-2.js", "learn/exam-kit-13.js", "learn/must-4.js", "learn/orgo-kit-7.js", "recall-1.js", "recall-step-1.js", "recall-ocf-1.js", "review.html", "round-end-1.js", "hub-one-1.css", "hub-one-1.js", "night-page-1.js", "night-ink-1.js", "learn/intro-data-1.js"];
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
