/* DRUG CITY service worker · network-first so a reopen picks up new files */
const VERSION="dcity-1812-1441";const PREFIX="dcity-";
const FILES=["./", "anim-c01-1.js", "anim-c02-1.js", "anim-kit-2.js", "boss.html", "c01-1.js", "c01-art-1.js", "c01-drugs-1.js", "c01-x1.html", "c02-1.js", "c02-art-1.js", "c02-drugs-1.js", "c02-x1.html", "cine-1.js", "cog-data-dc-2.js", "cog.html", "connect-1.js", "cram-7.js", "dc-1.css", "dc-icon-192.png", "dc-kit-2.js", "dc-touch-180.png", "exam-kit-9.js", "gen-3.js", "hl-kit-3.js", "icon-512.png", "icon-maskable-512.png", "index.html", "manifest.webmanifest", "map/p1.html", "map/p2.html", "map/theme-2.css", "maptab.html", "mind.html", "mm-data-dc-2.js", "sim.html", "watch.html"];
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES)).catch(()=>{}));});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith(PREFIX)&&k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET"||new URL(r.url).origin!==location.origin)return;
  e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(VERSION).then(c=>c.put(r,cp)).catch(()=>{});return res;}).catch(()=>caches.match(r,{ignoreSearch:true})));});
