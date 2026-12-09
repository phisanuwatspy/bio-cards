/* Genbio Lab · network-first cache */
const VERSION="gbl-v4";
const FILES=["./", "c01-1.js", "c01-b1.js", "c01-x1.html", "c04-1.js", "c04-b1.js", "c04-x1.html", "c05-1.js", "c05-b1.js", "c05-x1.html", "c06-1.js", "c06-b1.js", "c06-x1.html", "c07-1.js", "c07-b1.js", "c07-x1.html", "c08-1.js", "c08-b1.js", "c08-x1.html", "cog-data-gb1.js", "cog.html", "connect-2.js", "connect-data-gb2.js", "exam-kit-8.js", "gb-1.css", "gb-icon-192.png", "gb-kit-4.js", "gb-touch-180.png", "hl-kit-3.js", "kt-data-gb1.js", "icon-512.png", "icon-maskable-512.png", "index.html", "manifest.webmanifest", "map/p0.html", "map/p1.html", "map/p2.html", "map/p3.html", "map/p4.html", "map/p5.html", "map/p6.html", "map/theme-gb1.css", "maptab.html", "mind.html", "mm-data-gb1.js", "watch.html"];
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES).catch(()=>{})));});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith("gbl-")&&k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET"||new URL(r.url).origin!==location.origin)return;
 e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(VERSION).then(c=>c.put(r,cp));return res;}).catch(()=>caches.match(r,{ignoreSearch:true})));});
