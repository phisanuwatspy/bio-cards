// Offline cache for Generative AI Study Hub. Bump VERSION when index.html changes.
const VERSION = "genai-26122046";
const SHELL = ["./", "ap-1.css", "ap-kit-13.js", "apple-touch-icon.png", "c01-1.js", "c01-add1.js", "c01-add2.js", "c01-add3.js", "c01-x6.html", "c02-1.js", "c02-add1.js", "c02-add2.js", "c02-add3.js", "c02-x6.html", "c03-1.js", "c03-add1.js", "c03-add2.js", "c03-add3.js", "c03-x6.html", "c04-1.js", "c04-add1.js", "c04-add2.js", "c04-x6.html", "cog-data-1.js", "cog.html", "exam.html", "fig-bulldog.png", "fig-pop.png", "fig-profit.png", "hl-kit-4.js", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "index.html", "manifest.webmanifest", "map/p0.html", "map/p1.html", "map/p2.html", "map/p3.html", "map/p4.html", "map/theme-2.css", "maptab.html", "mind.html", "mm-data-1.js", "real-bank-1.js", "real-kit-3.js", "rx-kit-2.js", "watch.html", "hub-one-1.css", "hub-one-1.js", "night-page-1.js", "night-ink-1.js", "intro-data-1.js"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith("genai-") && k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  // Google Fonts: serve from cache, refresh in background
  if (url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com") {
    e.respondWith(caches.open(VERSION).then(async c => {
      const hit = await c.match(req);
      const net = fetch(req).then(r => { c.put(req, r.clone()); return r; }).catch(() => hit);
      return hit || net;
    }));
    return;
  }
  if (url.origin !== location.origin) return;
  // App files: network first so updates arrive, cache when offline
  e.respondWith(fetch(req).then(r => {
    const copy = r.clone(); caches.open(VERSION).then(c => c.put(req, copy)); return r;
  }).catch(() => caches.match(req).then(r => r || caches.match("index.html"))));
});
