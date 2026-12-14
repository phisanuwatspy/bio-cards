/* A&P Final 1 service worker · network-first so a reopen picks up new files */
const VERSION="apf-141439";const PREFIX="apf-";
const FILES=["./", "ap-3.css", "apf-icon-192.png", "apf-kit-1.js", "apf-touch-180.png", "c20-1.js", "c20-x1.html", "c21-1.js", "c21-x1.html", "c22-1.js", "c22-x1.html", "c23-1.js", "c23-x1.html", "c24-1.js", "c24-x1.html", "c25-1.js", "c25-x1.html", "cog-data-f-1.js", "cog.html", "connect-1.js", "cram-7.js", "exam-kit-9.js", "gen-1.js", "hl-kit-3.js", "icon-512.png", "icon-maskable-512.png", "index.html", "manifest.webmanifest", "map/p0.html", "map/p1.html", "map/p2.html", "map/p3.html", "map/p4.html", "map/p5.html", "map/p6.html", "map/theme-2.css", "maptab.html", "mind.html", "mm-data-f-1.js", "watch.html"];
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES)).catch(()=>{}));});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith(PREFIX)&&k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET"||new URL(r.url).origin!==location.origin)return;
  e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(VERSION).then(c=>c.put(r,cp)).catch(()=>{});return res;}).catch(()=>caches.match(r,{ignoreSearch:true})));});
