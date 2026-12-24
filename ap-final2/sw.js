/* A&P Final 2 service worker · network-first so a reopen picks up new files */
const VERSION="ap2-2412-2204";const PREFIX="ap2-";
const FILES=["./", "ap-3.css", "ap2-icon-192.png", "ap2-kit-1.js", "ap2-touch-180.png", "boss.html", "c26-1.js", "c26-x2.html", "c27-1.js", "c27-x2.html", "c28-1.js", "c28-x2.html", "c29-1.js", "c29-x2.html", "cine-3.js", "narr-f2-3.js", "cog-data-f2-1.js", "cog.html", "connect-1.js", "cram-7.js", "exam-kit-9.js", "gen-2.js", "anim-kit-2.js", "anim-f2-1.js", "anim-f2-2.js", "hl-kit-3.js", "icon-512.png", "icon-maskable-512.png", "index.html", "manifest.webmanifest", "map/p0.html", "map/p1.html", "map/p2.html", "map/p3.html", "map/p4.html", "map/theme-2.css", "maptab.html", "mind.html", "mm-data-f2-1.js", "sim.html", "watch.html"];
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES)).catch(()=>{}));});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith(PREFIX)&&k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET"||new URL(r.url).origin!==location.origin)return;
  e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(VERSION).then(c=>c.put(r,cp)).catch(()=>{});return res;}).catch(()=>caches.match(r,{ignoreSearch:true})));});
