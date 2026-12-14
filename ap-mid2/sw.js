/* A&P Mid2 service worker · network-first so a reopen picks up new files */
const VERSION="apm-2";const PREFIX="apm-";
const FILES=["./", "ap-3.css", "apm-icon-192.png", "apm-kit-1.js", "apm-touch-180.png", "c10-1.js", "c10-x1.html", "c11-1.js", "c11-x1.html", "c12-1.js", "c12-x1.html", "c13-1.js", "c13-x1.html", "c14-1.js", "c14-x1.html", "c15-1.js", "c15-x1.html", "c16-1.js", "c16-x1.html", "c17-1.js", "c17-x1.html", "c18-1.js", "c18-x1.html", "c19-1.js", "c19-x1.html", "connect-1.js", "cram-4.js", "exam-kit-8.js", "gen-1.js", "hl-kit-3.js", "icon-512.png", "icon-maskable-512.png", "index.html", "manifest.webmanifest"];
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES)).catch(()=>{}));});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith(PREFIX)&&k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET"||new URL(r.url).origin!==location.origin)return;
  e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(VERSION).then(c=>c.put(r,cp)).catch(()=>{});return res;}).catch(()=>caches.match(r,{ignoreSearch:true})));});
