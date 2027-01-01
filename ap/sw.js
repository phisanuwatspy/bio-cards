// Offline cache for A&P 01–09. Bump VERSION on every change.
const VERSION = "anp-01010730";
const PREFIX = "anp-";
const FILES=["voice-host-1.js","world-kit-1.js","world-ap-1.js","world-1.js","world-find-1.js", "lines-1.js", "hub-plus-1.css", "hub-plus-1.js", "search-1.js", "skin-dark-1.css", "skin-page-1.css", "anim-data-ap-1.js", "anim-data-ap-2.js", "anim-data-ap-3.js", "ap-4.css", "ap-icon-192.png", "ap-touch-180.png", "c01-2.js", "c01-add2.js", "c02-2.js", "c02-add2.js", "c03-2.js", "c03-add2.js", "c04-2.js", "c04-add2.js", "c05-2.js", "c05-add2.js", "c06-3.js", "c06-add2.js", "c07-2.js", "c07-add2.js", "c08-2.js", "c08-add2.js", "c09-2.js", "c09-add2.js", "cog-data-1.js", "cog-data-2.js", "cog-data-3.js", "cog.html", "connect-data-ap-1.js", "cram-data-ap-1.js", "hl-kit-3.js", "icon-512.png", "icon-maskable-512.png", "index.html", "intro-data-ap-1.js", "manifest.webmanifest", "map/p0.html", "map/p1.html", "map/p2.html", "map/p3.html", "map/p4.html", "map/p5.html", "map/p6.html", "map/p7.html", "map/p8.html", "map/p9.html", "map/theme-2.css", "maptab.html", "mind.html", "mm-data-ap-1.js", "mm-data-ap-2.js", "mm-data-ap-3.js", "watch.html", "narr-1.js", "boss.html", "sim-data-1.js", "sim-kit-1.js", "sim.html", "sort-1.js", "sort-data-1.js", "skin-hub-f2-1.css", "skin-sim-1.css", "anim-kit-3.js", "ap-kit-13.js", "c01-x13.html", "c02-x13.html", "c03-x13.html", "c04-x13.html", "c05-x13.html", "c06-x13.html", "c07-x13.html", "c08-x13.html", "c09-x13.html", "cine-4.js", "connect-2.js", "cram-4.js", "exam-kit-13.js", "recall-1.js", "recall-step-1.js", "recall-ap-1.js", "review.html", "round-end-1.js", "hub-one-1.css", "hub-one-1.js", "night-page-1.js", "night-ink-1.js"];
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
