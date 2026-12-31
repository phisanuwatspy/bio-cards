"""ติดตั้งตัวเล่นเสียงกลาง (voice-host-1.js) และแก้ตัวเล่นหนังทุกชุด · รันซ้ำได้ · รันอีกครั้งหลัง build Dive ใหม่"""
import os,re,shutil,glob
R=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))+'/'
APPS='ap ap-mid2 ap-final1 ap-final2 biochem biochem-final orchem orchem-final drug-hub drug-city'.split()
V='voice-host-1.js';KEY='1'
rd=lambda p:open(p,encoding='utf-8',newline='').read()
def wr(p,s): open(p,'w',encoding='utf-8',newline='').write(s)
MARK='/* voice-host */'
OPT=[ # มีเฉพาะรุ่นที่หยุดถามท้ายฉาก
("function speak(k){if(!cfg.voice||blocked||!N[k])return;const my=sid;load(k).then(u=>{if(my!==sid||!box)return;",
 "let sn=0;function speak(k){const n=++sn;if(!cfg.voice||blocked||!N[k])return;const my=sid;load(k).then(u=>{if(my!==sid||!box||n!==sn)return;"),
("  if(stage.contains(e.target))eatClick=true;},true);","  if(stage.contains(e.target)&&!box)eatClick=true;},true);"),
]
REQ=[
("const aud=new Audio();aud.preload='auto';aud.playsInline=true;try{aud.preservesPitch=aud.webkitPreservesPitch=true}catch(e){}",
 MARK+"const VH=window.__VH,ME={},AL=new AbortController();VH.own=ME;const aud=VH.a;   // ตัวเล่นของ hub ใช้ร่วมกันทุกบท ไม่ถูกล็อกใหม่"),
("function note(m){toast.textContent=m;toast.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>toast.classList.remove('on'),3200);}",
 "function note(m,stay){toast.textContent=m;toast.classList.add('on');clearTimeout(tt);if(!stay)tt=setTimeout(()=>toast.classList.remove('on'),3200);}"),
("note('แตะที่ภาพหนึ่งครั้งเพื่อเปิดเสียงพากย์');","note('แตะที่ภาพหนึ่งครั้งเพื่อเปิดเสียงพากย์',1);"),
("if(mode==='audio'){at(aud.currentTime);}else","if(mode==='audio'){at(aud.currentTime);stall(dt);}else"),
("aud.addEventListener('ended',()=>{if(mode==='audio'&&!done){at(cue.d);finish();}});",
 """aud.addEventListener('ended',()=>{if(VH.own===ME&&mode==='audio'&&!done&&aud.ended){at(cue.d);finish();}},{signal:AL.signal});
/* ระบบหยุดเสียงเอง (สายเข้า ถอดหูฟัง แอปอื่นแย่งเสียง): เพิ่งเริ่มฉากให้ลองเล่นต่อ 1 ครั้ง ไม่งั้นหยุดภาพตาม จะได้ไม่เล่นต่อแบบไม่มีเสียง */
let tries=0,still=0,seen=-1;
function halt(){note('เสียงถูกหยุด กดเล่นเพื่อฟังต่อ',1);if(window.__pause)window.__pause();}
function outside(){const my=sid;setTimeout(()=>{if(VH.own!==ME||my!==sid||mode!=='audio'||done||aud.ended)return;
  if(playing&&aud.paused){if(aud.currentTime<1.5&&!tries++)aud.play().catch(halt);else halt();}
  else if(!playing&&!aud.paused){const b=document.getElementById('play');if(b)b.click();}},300);}
aud.addEventListener('pause',outside,{signal:AL.signal});aud.addEventListener('play',outside,{signal:AL.signal});
/* เสียงค้าง (บอกว่าเล่นอยู่แต่เวลาไม่เดิน 3 วินาที): โหลดใหม่จากจุดเดิม 1 ครั้ง */
function stall(dt){if(aud.paused||aud.ended||aud.currentTime!==seen){seen=aud.currentTime;still=0;return;}
  still+=dt;if(still<3)return;still=0;if(tries>1){halt();return;}tries=2;vt=aud.currentTime;blobs.delete(key);try{aud.pause()}catch(e){}begin();}"""),
("if(!playing){mode='audio';return;}","if(!playing){mode='hold';return;}"),
("function reset(){sid++;","function reset(){sid++;tries=0;still=0;seen=-1;"),
("else if(mode==='audio'){aud.play().catch(()=>{vt=aud.currentTime;mode='clock';});}});",
 "else if(mode==='hold')begin();\n  else if(mode==='audio'){toast.classList.remove('on');const my=sid;aud.play().catch(e=>{if(my!==sid||(e&&e.name==='AbortError'))return;vt=aud.currentTime;mode='clock';if(e&&e.name==='NotAllowedError'){blocked=true;note('แตะที่ภาพหนึ่งครั้งเพื่อเปิดเสียงพากย์',1);}});}});"),
("addEventListener('pagehide',()=>{try{aud.pause()}catch(e){}});",
 "addEventListener('pagehide',e=>{if(VH.own===ME)try{aud.pause()}catch(x){}if(!e.persisted)AL.abort();});"),
]
def cine(p):
    s=rd(p)
    if MARK in s: return 'มีแล้ว'
    for a,b in REQ:
        if s.count(a)!=1: raise SystemExit(f'{p}: พบ {s.count(a)} ครั้ง: {a[:70]}')
        s=s.replace(a,b)
    k=0
    for a,b in OPT:
        if s.count(a)==1: s=s.replace(a,b);k+=1
    wr(p,s);return f'แก้แล้ว (+{k})'
def before(p,pat,src):
    s=rd(p)
    if V in s: return
    m=re.search(pat,s)
    if not m: raise SystemExit(f'{p}: ไม่พบ {pat}')
    wr(p,s[:m.start()]+f'<script src="{src}?v={KEY}"></script>'+s[m.start():])
def sw(p,f):
    s=rd(p)
    if V not in s: wr(p,re.sub(r'(const FILES *= *\[)',lambda m:m[1]+f'"{f}", ',s,count=1))
M=os.path.dirname(os.path.abspath(__file__))+'/'+V
for a in APPS:
    d=R+a+'/';shutil.copy(M,d+V);print(a,cine(d+'cine-4.js'))
    before(d+'watch.html',r'</head>',V);before(d+'index.html',r'<script src="night-ink-1\.js',V);sw(d+'sw.js',V)
d=R+'dive/';shutil.copy(M,d+'h/'+V);before(d+'index.html',r'<script src="h/night-ink-1\.js',f'h/{V}');sw(d+'sw.js',f'h/{V}')
for p in sorted(glob.glob(d+'h/*/watch.html')):
    x=os.path.dirname(p)+'/cine-4.js';print(p[len(R):],cine(x if os.path.exists(x) else p));before(p,r'</head>',f'../{V}')
print('src/dive',cine(R+'src/dive/build/src/cine-v.js'))
d=R+'src/drughub/site/';shutil.copy(M,d+V);print('src/drughub',cine(d+'cine-4.js'));before(d+'watch.html',r'</head>',V)
