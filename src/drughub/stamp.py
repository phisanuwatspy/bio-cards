"""site → dist: ป้ายเวอร์ชันจากนาฬิกาไทย + เลขกันแคช (?v=) ทุกไฟล์ในเครื่อง + sw.js
python3 stamp.py [time]   (time = ใส่เวลาในป้าย สำหรับอัปเดตครั้งที่ 2 ของวัน)"""
import os, re, shutil, json, sys, datetime
SRC, DST = 'site', 'dist'
n = datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=7)))
MON = 'ม.ค. ก.พ. มี.ค. เม.ย. พ.ค. มิ.ย. ก.ค. ส.ค. ก.ย. ต.ค. พ.ย. ธ.ค.'.split()
ver = f'V.{n.day} {MON[n.month-1]}' + (f' {n:%H:%M}' if len(sys.argv) > 1 and sys.argv[1] == 'time' else '')
key = f'{n:%d%m%H%M}'
shutil.rmtree(DST, ignore_errors=True)
shutil.copytree(SRC, DST, symlinks=False, ignore=shutil.ignore_patterns('*.tmp*'))
files = []
LOCAL = r'((?:src|href)=")(?!https?:|data:|#|mailto:)([\w./-]+\.(?:js|css))(?:\?v=\w+)?(")'
for r, _, fs in os.walk(DST):
    for f in fs:
        p = os.path.join(r, f); rel = os.path.relpath(p, DST)
        if rel == 'sw.js': continue
        if not rel.startswith('voice/'): files.append(rel)
        if f.endswith(('.html', '.js')):
            t = open(p, encoding='utf-8').read(); o = t
            t = t.replace('__VER__', ver)
            if f.endswith('.html'):
                t = re.sub(LOCAL, lambda m: f'{m[1]}{m[2]}?v={key}{m[3]}', t)
                t = re.sub(r'(\.html\?v=)\d+', rf'\g<1>{key}', t)          # iframe/page links
                t = re.sub(r'(CID\+"-1\.js)(?:\?v=\d+)?"', rf'\1?v={key}"', t)  # boss bank
                t = re.sub(r'FILE\(t\.id\)\+"\?v=\d+"', f'FILE(t.id)+"?v={key}"', t)
                t = re.sub(r'HP\.init\(\{v:"\d+"', f'HP.init({{v:"{key}"', t)
            if t != o: open(p, 'w', encoding='utf-8').write(t)
files.sort()
sw = f'''/* Drug Stems service worker · network-first so a reopen picks up new files · voice/ kept in its own cache */
const VERSION="dh-{key}";const PREFIX="dh-";
const FILES={json.dumps(['./'] + files, ensure_ascii=False)};
self.addEventListener("install",e=>{{self.skipWaiting();e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES)).catch(()=>{{}}));}});
self.addEventListener("activate",e=>{{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith(PREFIX)&&k!==VERSION&&!k.endsWith("voice")).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));}});
self.addEventListener("fetch",e=>{{const r=e.request;if(r.method!=="GET"||new URL(r.url).origin!==location.origin)return;
  e.respondWith(fetch(r).then(res=>{{const cp=res.clone();caches.open(/\\/voice\\//.test(r.url)?PREFIX+"voice":VERSION).then(c=>c.put(r,cp)).catch(()=>{{}});return res;}}).catch(()=>caches.match(r,{{ignoreSearch:true}})));}});
'''
open(os.path.join(DST, 'sw.js'), 'w').write(sw)
print(ver, key, len(files), 'files')
