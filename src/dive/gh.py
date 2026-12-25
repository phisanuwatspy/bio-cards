"""สร้างแอป Dive สำหรับ GitHub Pages: python3 src/dive/gh.py <โฟลเดอร์ out ของ Dive>  ->  dive/
- แยกพื้นที่เก็บคะแนนจากแอปอื่นใน repo (ทุกคีย์ localStorage ขึ้นต้นด้วย dive:)
- เติม manifest, ไอคอน, service worker และป้ายเวอร์ชันจากนาฬิกา (เวลาไทย)"""
import os, re, sys, shutil, json, datetime, pathlib
SRC = pathlib.Path(sys.argv[1]).resolve(); HERE = pathlib.Path(__file__).resolve().parent; OUT = HERE.parent.parent / "dive"
MON = "ม.ค. ก.พ. มี.ค. เม.ย. พ.ค. มิ.ย. ก.ค. ส.ค. ก.ย. ต.ค. พ.ย. ธ.ค.".split()
n = datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=7))); LAB = f"V.{n.day} {MON[n.month-1]} {n:%H:%M}"; KEY = f"dive-{n:%d%m%y%H%M}"; LAB = os.environ.get("DIVE_LAB") or LAB
VER = re.compile(r"V\.\d{1,2} (?:" + "|".join(map(re.escape, MON)) + r")(?: \d\d:\d\d)?")
SHIM = '<script>(function(){try{var P=Storage.prototype,L=window.localStorage;if(P.__dive)return;P.__dive=1;["getItem","setItem","removeItem"].forEach(function(m){var o=P[m];P[m]=function(k,v){if(this===L)k="dive:"+k;return m==="setItem"?o.call(this,k,v):o.call(this,k)}})}catch(e){}})()</script>'
HEAD = """<meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-status-bar-style" content="default"><meta name="apple-mobile-web-app-title" content="Dive">
<link rel="apple-touch-icon" sizes="180x180" href="dive-touch-180.png?v=2"><link rel="icon" type="image/png" href="dive-icon-192.png?v=2"><link rel="manifest" href="manifest.webmanifest">
<meta property="og:type" content="website"><meta property="og:title" content="Dive · เภสัช 6 วิชา"><meta property="og:description" content="141 บท เรียนแบบดึงความจำ พร้อมเสียงพากย์และข้อสอบ"><meta property="og:url" content="https://phisanuwatspy.github.io/bio-cards/dive/"><meta property="og:image" content="https://phisanuwatspy.github.io/bio-cards/dive/dive-cover.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">"""
REG = '<script>if("serviceWorker" in navigator&&location.protocol==="https:")addEventListener("load",function(){navigator.serviceWorker.register("sw.js").catch(function(){})})</script>'
if OUT.exists(): shutil.rmtree(OUT)
shutil.copytree(SRC, OUT); c = 0
for p in OUT.rglob("*"):
    if p.suffix not in (".html", ".js"): continue
    s = p.read_text("utf8"); t = VER.sub(LAB, s)
    if p.suffix == ".html":   # ลิงก์ไปหน้า Claude ส่วนตัว: คนอื่นเปิดไม่ได้และพาออกนอกแอป จึงเหลือแค่ข้อความ
        t = re.sub(r'<a class="(?:lk|labLink)" href="https://claude\.ai/artifact/[^"]*"[^>]*>.*?</a>', "", t, flags=re.S)
        t = re.sub(r'<a href="https://claude\.ai/artifact/[^"]*"[^>]*>(.*?)</a>', r"\1", t, flags=re.S)
        t, k = re.subn(r"<head[^>]*>", lambda m: m[0] + SHIM, t, count=1); assert k == 1, p; c += 1
    if t != s: p.write_text(t, "utf8")
i = OUT / "index.html"; s = i.read_text("utf8"); assert "</head>" in s and "</body>" in s
s = s.replace("</head>", HEAD + "\n</head>", 1); j = s.rindex("</body>"); i.write_text(s[:j] + REG + "\n" + s[j:], "utf8")
for f in HERE.glob("dive-*.png"): shutil.copy(f, OUT / f.name)
(OUT / "manifest.webmanifest").write_text(json.dumps({"name": "Dive · เภสัช 6 วิชา", "short_name": "Dive", "description": "A&P · Biochem · Micro · Pharmacology · Pharmacognosy · Analysis 141 บท เรียนแบบดึงความจำ", "lang": "th", "id": "/bio-cards/dive/", "start_url": "./", "scope": "./", "display": "standalone", "orientation": "any", "background_color": "#F4F2EE", "theme_color": "#F4F2EE", "icons": [{"src": "dive-icon-192.png?v=2", "sizes": "192x192", "type": "image/png"}, {"src": "dive-icon-512.png?v=2", "sizes": "512x512", "type": "image/png"}, {"src": "dive-maskable-512.png?v=2", "sizes": "512x512", "type": "image/png", "purpose": "maskable"}]}, ensure_ascii=False, indent=1), "utf8")
core = [str(p.relative_to(OUT)) for p in sorted(OUT.rglob("*")) if p.is_file() and p.suffix != ".mp3" and p.name not in ("sw.js",) and (len(p.relative_to(OUT).parts) < 3 or p.relative_to(OUT).parts[1] == "x")]
(OUT / "sw.js").write_text('/* Dive service worker · network-first · หน้าบทและเสียงเก็บไว้เมื่อเคยเปิด */\nconst VERSION="%s";const PREFIX="dive-";\nconst FILES=%s;\n' % (KEY, json.dumps(["./"] + core, ensure_ascii=False)) + '''self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(VERSION).then(c=>Promise.all(FILES.map(f=>c.add(f).catch(()=>{})))));});
/* ย้ายไฟล์ที่เคยเปิดไว้มาชุดใหม่ก่อนลบชุดเก่า เพื่อให้บทเดิมยังเปิดได้ตอนออฟไลน์ */
self.addEventListener("activate",e=>{e.waitUntil((async()=>{const n=await caches.open(VERSION);for(const k of (await caches.keys()).filter(k=>k.startsWith(PREFIX)&&k!==VERSION)){const o=await caches.open(k);for(const r of await o.keys())if(!await n.match(r,{ignoreSearch:true})){const x=await o.match(r);if(x)await n.put(r,x).catch(()=>{});}await caches.delete(k);}await self.clients.claim();})());});
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET"||new URL(r.url).origin!==location.origin)return;
  e.respondWith(fetch(r).then(res=>{if(res.status===200){const cp=res.clone();caches.open(VERSION).then(c=>c.put(r,cp)).catch(()=>{});}return res;}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||Response.error())));});
''', "utf8")
left = [str(p) for p in OUT.rglob("*.html") if "claude.ai/artifact" in p.read_text("utf8")]; assert not left, left[:3]
print(LAB, KEY, "html", c, "ไฟล์", sum(1 for p in OUT.rglob("*") if p.is_file()), "เก็บล่วงหน้า", len(core), "รายการ", round(sum((OUT / f).stat().st_size for f in core) / 1e6, 1), "MB")
