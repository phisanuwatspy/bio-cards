/* แผนที่ยาในร่างกาย · หน้าเว็บ: network-first · เสียง: เก็บไว้เมื่อเคยฟัง (แก้เสียงแล้วต้องเปลี่ยนชื่อไฟล์) */
const VERSION="dmap-27120206",VOICE="dmap-voice-1",PREFIX="dmap-";
const FILES=["./","exam-1.json","exam-en-1.json","manifest.webmanifest","dmap-icon-192.png","dmap-touch-180.png"];
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES)).catch(()=>{}));});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith(PREFIX)&&k!==VERSION&&k!==VOICE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener("fetch",e=>{const r=e.request,u=new URL(r.url);if(r.method!=="GET"||u.origin!==location.origin)return;
  if(u.pathname.endsWith(".mp3")){e.respondWith(caches.open(VOICE).then(c=>c.match(r).then(m=>m||fetch(r).then(res=>{if(res.status===200)c.put(r,res.clone()).catch(()=>{});return res;}))));return;}
  e.respondWith(fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(VERSION).then(c=>c.put(r,cp)).catch(()=>{});}return res;}).catch(()=>caches.match(r,{ignoreSearch:true})));});
