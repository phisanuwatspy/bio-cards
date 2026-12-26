"""python3 ghbuild.py "27 ธ.ค."  -> bio-cards/drug-map (แอปบน GitHub Pages) + src/drug-map (ไฟล์ต้นฉบับ)"""
import sys,os,re,json,shutil,subprocess,hashlib,datetime
lab=sys.argv[1]; H=os.path.dirname(os.path.abspath(__file__)); R='/home/claude/phisanuwatspy/bio-cards'; D=R+'/drug-map'
subprocess.run([sys.executable,'build.py',lab],cwd=H,check=True); s=open(H+'/drug-body-map.html',encoding='utf8').read()
s=re.sub(r'<meta name="claude:[^>]*>\n','',s)
head='''<meta name="description" content="แผนที่ยาในร่างกาย 299 ตัวยา ร่างกาย 3 มิติ เสียงพากย์ไทยและอังกฤษ">
<meta name="theme-color" content="#050b14">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="apple-mobile-web-app-title" content="แผนที่ยา">
<link rel="apple-touch-icon" sizes="180x180" href="dmap-touch-180.png">
<link rel="icon" type="image/png" sizes="192x192" href="dmap-icon-192.png">
<link rel="manifest" href="manifest.webmanifest">
'''
assert s.count('</title>\n')==1; s=s.replace('</title>\n','</title>\n'+head)
sw='<script>if("serviceWorker" in navigator&&location.protocol==="https:"){addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}));}</script>\n'
i=s.rindex('</body>'); s=s[:i]+sw+s[i:]; open(D+'/index.html','w',encoding='utf8').write(s)
# ไฟล์เสียงและข้อมูล: ชุดเดียวกับ artifact
L=json.load(open(H+'/live_files.json')); n=0
for f in L:
    if f['path']=='index.html': continue
    b=open(f'{H}/{f["path"]}','rb').read(); assert hashlib.sha256(b).hexdigest()==f['sha256'],f['path']
    os.makedirs(os.path.dirname(f'{D}/{f["path"]}'),exist_ok=True); open(f'{D}/{f["path"]}','wb').write(b); n+=len(b)
json.dump({"name":"แผนที่ยาในร่างกาย","short_name":"แผนที่ยา","description":"299 ตัวยา ร่างกาย 3 มิติ เสียงพากย์ไทยและอังกฤษ","lang":"th","start_url":"./","scope":"./","display":"standalone","orientation":"any","background_color":"#050b14","theme_color":"#050b14","icons":[{"src":"dmap-icon-192.png","sizes":"192x192","type":"image/png"},{"src":"icon-512.png","sizes":"512x512","type":"image/png"},{"src":"icon-maskable-512.png","sizes":"512x512","type":"image/png","purpose":"maskable"}]},open(D+'/manifest.webmanifest','w',encoding='utf8'),ensure_ascii=False,indent=1)
k=datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=7))).strftime('%d%m%H%M')
open(D+'/sw.js','w',encoding='utf8').write('''/* แผนที่ยาในร่างกาย · หน้าเว็บ: network-first · เสียง: เก็บไว้เมื่อเคยฟัง (แก้เสียงแล้วต้องเปลี่ยนชื่อไฟล์) */
const VERSION="dmap-%s",VOICE="dmap-voice-1",PREFIX="dmap-";
const FILES=["./","exam-1.json","exam-en-1.json","manifest.webmanifest","dmap-icon-192.png","dmap-touch-180.png"];
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES)).catch(()=>{}));});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith(PREFIX)&&k!==VERSION&&k!==VOICE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener("fetch",e=>{const r=e.request,u=new URL(r.url);if(r.method!=="GET"||u.origin!==location.origin)return;
  if(u.pathname.endsWith(".mp3")){e.respondWith(caches.open(VOICE).then(c=>c.match(r).then(m=>m||fetch(r).then(res=>{if(res.status===200)c.put(r,res.clone()).catch(()=>{});return res;}))));return;}
  e.respondWith(fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(VERSION).then(c=>c.put(r,cp)).catch(()=>{});}return res;}).catch(()=>caches.match(r,{ignoreSearch:true})));});
'''%k)
SRC='src.html holo.css holo.js voice.js build.py ghbuild.py icon.js mech.py mech_en.py script.py script_en.py speech.py speech_en.py extra.py pron_en.py pron_x.py synth.py synth_en.py synth_x.py synth_xe.py presyn.py bundle.py bth.py bx.py bxe.py trimnav.py asr.py asr_en.py asrx.py asrxe.py exam.py exsay.py exterm.py exsay_en.py entodo.py entr.py enbuild.py h1.txt h2.txt h3.txt h4.txt h5.txt nav.json texts.json en.json dc.json cues.json cues_en.json cues_x.json cues_xe.json exam-1.json exam-en-1.json live_files.json val.js nav.js xv.js ex.js'.split()
for f in SRC: shutil.copy(f'{H}/{f}',f'{R}/src/drug-map/{f}')
print(len(L),round(n/1e6,1),'MB',re.findall(r'V\.\d+ [^ <]+(?: \d\d:\d\d)?',s)[:2])
