"""ร่างของการ์ด (variant) ใบละ 3 ร่าง มีความสามารถและคำถามของตัวเอง -> card-game/var.json  (เรียกจาก build.py)
A&P, orchem, biochem: ร่างละหัวข้อย่อยหนึ่งเรื่อง อ่านจาก var-fact.txt บรรทัดละการ์ด  รหัส|เรื่อง|ข้อเท็จจริง|เรื่อง|ข้อเท็จจริง|เรื่อง|ข้อเท็จจริง
ยา: ร่าง 1 กลไก  ร่าง 2 ข้อบ่งใช้  ร่าง 3 ผลข้างเคียง ใช้ข้อเท็จจริง 6 หัวข้อที่อยู่ใน drug.json อยู่แล้ว
var-q.txt คือข้อสอบเขียนมือที่เกมยังไม่ใช้ บรรทัดละข้อ  รหัสร่าง|โจทย์|ข้อถูก|ลวง|ลวง|ลวงหรือว่าง|คำอธิบาย
ความสามารถมาจากคำในข้อเท็จจริง (TH) เช่น ยับยั้ง -> ลดแรงศัตรู  คำถามเก็บเป็นเลขอ้างอิง game.js ประกอบเป็นประโยคเอง"""
import os,re,json,collections
from abil import EFF,PAS,TR,BUD,WORD
H=os.path.dirname(os.path.abspath(__file__))+'/'
# รหัสใน var-th.txt, คำบนหน้าการ์ด, คำในกลไกยาที่ทำให้เข้าเรื่องนี้ (None = ใช้กับร่างที่เขียนรหัสไว้เท่านั้น), ผล (ตัวแรกคือผลหลัก), ติดตัว, ชื่อความสามารถ
TH=[
 ('ps','พิษ',r'cyanide|พิษ|toxin|sarin|DIPF|\bDNP\b|strychnine|tetrodo|oligomycin|CO poison',['po','vu','st'],['pz'],'พิษของ {}'),
 ('im','ภูมิคุ้มกัน',r'antibody|immun|ภูมิคุ้มกัน|phagocyt|macrophage|NK cell|neutrophil|eosinophil|monocyte|\bIg[GEMA]\b|MHC|Langerhans|microglia|Kupffer|thymosin|antigen',['dm','th','bk'],['th','ar'],'ปราบเชื้อด้วย {}'),
 ('cl','ห้ามเลือด',r'clot|platelet|fibrin|thrombin|Factor X|ห้ามเลือด|vWF|thromboxane|แข็งตัว|GPII',['bk','he','b1'],['ar','gd'],'ห้ามเลือดด้วย {}'),
 ('rv','ชุบชีวิต',r'regenerat|salvage|กู้ ',['rv','he','ha'],['rg'],'คืนชีพด้วย {}'),
 ('en','พลังงาน',r'\bATP\b|NADH|FADH|พลังงาน|kcal|creatine phosphate|\bBMR\b|TDEE',['at','di','bf'],['gr'],'พลังจาก {}'),
 ('ds','ความผิดปกติ',r'disease|syndrome|lesion|โรค|ขาด |บกพร่อง|เสื่อม|\bgout|\w{3}emia\b|arthritis|plegi|aphasia|amnesia|palsy|anopsia|chorea|ชัก|deficien|intolerance|\bPKU\b|MSUD|shock|clonus|Babinski|burn|acidosis|alkalosis|ascites|pneumothorax|acromegaly|insipidus|cretinism|atrophy|spastic|fascicul|anosmia|ageusia|opia|achalasia|uria\b|kwashior|marasmus|SIADH|ผอมแห้ง|อาการ|ectopic|referred',['po','vu','wk'],['pz'],'อาการของ {}'),
 ('nb','ยับยั้ง',r'ยับยั้ง|inhibit|block|antagonist|ปิด|กด |ต้าน|hyperpolar|หยุด|repress|GABA|glycine|คุมกำเนิด|feedback',['wk','st','si'],['ar'],'ยับยั้งด้วย {}'),
 ('mm','ความจำ',r'memory|ความจำ|learn|conditioning|hippocamp|จดจำ|ภาษา|คิดและ|วางแผน|อ่านเขียน|พูด|stereognosis',['hi','dr','nx'],['rg'],'จำได้เพราะ {}'),
 ('se','ตรวจจับ',r'receptor|sensor|ตัวรับ|รับรู้|รับเสียง|รับแสง|รับกลิ่น|รับสาร|ตรวจ|\btest\b|วัด|จับว่า|\brod\b|\bcone\b|เห็น|กราฟ|plot|ฉลาก|ทดสอบ|threshold|ไวแสง|คัดกรอง|รับสัมผัส|touch|pain|ปวด',['hi','nx','dr'],['pi'],'ตรวจจับด้วย {}'),
 ('ct','บีบตัว',r'หด|บีบ|contract|myosin|power stroke|recruit|systole|motor unit|เหยียด|กระตุก',['dm','b1','rl'],['gr'],'บีบแรงด้วย {}'),
 ('rx','ผ่อนคลาย',r'คลาย|ขยาย|หลับ|sleep|relax|dilat|NREM|\bREM\b|สงบ|melatonin',['hf','ha','wk'],['rg'],'ผ่อนคลายด้วย {}'),
 ('br','ทำลาย',r'ย่อย|สลาย|ตัด|ฆ่า|ทำลาย|แตก|lysis|cleav|oxidat|oxidiz|hydrolysis|ไหม้|resorp|osteoclast|ละลายหิน',['dm','ak','ex'],['pi','pz'],'ทำลายด้วย {}'),
 ('xp','ระเบิดพลัง',r'radical|แสงหรือ|ความร้อน|ร้อน|เผา|combust|Br•',['ex','dc','dm'],['gr'],'ระเบิดพลัง {}'),
 ('st','กระตุ้น',r'กระตุ้น|เพิ่ม|agonist|activat|stimulat|↑|เร่ง|depolar|promot|epinephrine|stress',['b1','bf','nx'],['au','gr'],'กระตุ้นด้วย {}'),
 ('tr','ขนส่ง',r'transport|พา|ขนส่ง|ขนด้วย|ขนจาก|channel|ลำเลียง|GLUT|SGLT|carrier|ผ่านเข้าออก|ส่ง|tract|shuttle|vesicle|secret|หลั่ง|duct|ท่อ|sinus|artery|เลือดจาก|ไหล|แพร่|symport|pore|→.*→',['dr','di','nx'],['pi','im'],'ลำเลียงทาง {}'),
 ('fa','เร็ว',r'เร็ว|ทันที|fast|rapid|m/s|ความเร็ว',['nx','dr','rl'],['by','im'],'ไวแบบ {}'),
 ('sl','ช้าลง',r'ช้า|rate-limiting|หน่วง|delay|latent|refractory|คุมความเร็ว|committed',['wk','st','vu'],['ar'],'ถ่วงเวลาด้วย {}'),
 ('bl','สมดุล',r'สมดุล|คงที่|buffer|\bpI\b|คุม|set point|equilib|neutral|ปกติ|แปรผกผัน|7\.4|optimum',['bk','he','cl'],['rg'],'สมดุลของ {}'),
 ('mk','สร้าง',r'สร้าง|สังเคราะห์|synth|ซ่อม|เจริญ|growth|genesis|แบ่งเซลล์|ต่อสาย|primer|polymerase|ต้นทาง|สารตั้งต้น|precursor',['he','bh','ha'],['rg','gr'],'สร้างด้วย {}'),
 ('pr','ปกป้อง',r'หุ้ม|กั้น|กัน|ป้องกัน|ค้ำ|แข็งแรง|แข็ง|เหนียว|membrane|กระดูก|โครงสร้าง|collagen|ligament|cartilage|joint|suture|\bbone\b|layer|mater|ชั้น|matrix|compact|filament',['bk','bh','th'],['gd','ar','by'],'เกราะจาก {}'),
 ('at','พุ่งเข้าหา',r'nucleophile|electrophile|เข้าหา|attack|E⁺|Nu⁻|Grignard|acylium',['dm','nx','ak'],['pi'],'พุ่งเข้าหาแบบ {}'),
 ('sb','เข้าแทนที่',r'แทนที่|substitution|nitration|halogen|SN[12]|acylation|alkylation|ester|amide',['rd','dm','di'],['im'],'แทนที่แบบ {}'),
 ('ad','เติมเข้า',r'addition|เติม|hydration|hydrogenat|Markovnikov|adduct|hydrin',['dr','at','b1'],['gr'],'เติมแบบ {}'),
 ('el','ขจัดออก',r'ขจัด|elimination|หลุด|Zaitsev|E[12]\b|dehydrat|ดึงน้ำ|ดึง H',['ak','rd','dm'],['pi'],'ขจัดแบบ {}'),
 ('sw','สลับร่าง',r'isomer|กระจก|สลับ|flip|chiral|meso|enantio|conform|staggered|eclipsed|\bcis\b|\btrans\b|epimer|Fischer|หมุน|Newman|projection|diastereo|axial|equatorial|anomer|D/L|priority|rotation|wedge',['rd','di','dh'],['im'],'สลับร่างแบบ {}'),
 ('sf','มั่นคง',r'เสถียร|resonance|aromatic|เฉื่อย|stable|delocal|σ|π|sp[²³]?\b|tetrahedral',['bk','bh','he'],['ar'],'มั่นคงแบบ {}'),
 ('ac','กรด',r'กรด|H⁺|acid|COOH',['ak','dm','vu'],['pz'],'ฤทธิ์กรด {}'),
 ('bs','เบส',r'เบส|\bbase\b|OH⁻|amine|alkal|HCO₃',['cl','dm','bk'],['rg'],'ฤทธิ์เบส {}'),
 ('di','ละลาย',r'ละลาย|น้ำ|osmo|tonic|solvent|hydrophob|micelle',['ak','he','cl'],['rg'],'ละลายด้วย {}'),
 ('fs','สะสม',r'เก็บ|สะสม|ไขมัน|glycogen|lipid|store|TAG|\bfat\b',['bk','di','bh'],['gr'],'คลังของ {}'),
 ('un','รวมพลัง',r'รวม|ต่อกัน|ต่อกับ|polymer|คู่|summation|เชื่อม|bond|ligase|ร่วมกัน|พันธะ',['dc','dh','da'],['au'],'รวมพลัง {}'),
 ('vt','บำรุง',r'vitamin|วิตามิน|omega|coenzyme|อาหารหลัก|micronutrient|fiber ย่อย|น้ำดื่ม|ไฟเบอร์',['cl','he','bh'],['rg'],'บำรุงด้วย {}'),
 ('cv','แปรสภาพ',r'เปลี่ยน|ย้ายหมู่|\w{3}ase\b|ใช้สร้าง|กลายเป็น|→',['rd','di','nx'],['gr'],'แปรสภาพด้วย {}',1.5),
 ('zp','กระแสไฟ',r'\bAP\b|\bmV\b|Eₘ|e⁻|nerve|neuron|cortex|synap|\bRMP\b|\bion\b|Na⁺|K⁺|Ca²⁺|Cl⁻|ACh|myelin|cord|\bCN\b|medulla|spindle|dipole|ไขว้|สมอง|wave|brain',['dm','nx','dr'],['pi'],'กระแสจาก {}',1.5),
 ('mv','เคลื่อนไหว',r'เคลื่อนไหว|movable|ขยับ|เดิน|กลอก|อัตโนมัติ|movement|\bCMC\b|\bMCP\b|ข้อต่อ|ตั้งใจ|ทรงตัว|ataxia|วิ่ง',['di','dm','nx'],['im'],'ขยับด้วย {}',1.2),
 ('hr','ฮอร์โมน',r'hormone|estrogen|insulin|\bTSH\b|\bT[34]\b|cortisol|steroid|gland|thyroid|pituitary|somatomedin|progesterone',['bf','b1','ha'],['au'],'พลังฮอร์โมน {}',1.2),
 ('gn','ถอดรหัส',r'\bDNA\b|RNA|gene|ยีน|codon|protein|peptide|ribosome|base\b.*=|cDNA',['b1','dr','he'],['gr'],'ถอดรหัสด้วย {}',1.5),
 ('bd','จับแน่น',r'affinity|จับ|substrate|ยึด|เกาะ|ออกฤทธิ์',['b1','bk','wk'],['ar'],'จับแน่นแบบ {}',1.5),
 ('vs','สองทาง',None,['dh','rd','di'],['by'],'เทียบสองฝั่ง {}'),
 ('ca','คำนวณ',None,['dc','nx','hi'],['gr'],'คำนวณด้วย {}'),
 ('or','สั่งการ',None,['rl','b1','nx'],['au'],'สั่งการด้วย {}'),
 ('id','จำแนก',r'',['hi','rd','dr'],['rg'],'รู้จัก {}')]
NEG=[('na',r'ง่วง|เวียน|มึน|สับสน|sedat|drows|อ่อนเพลีย|dizz|ซึม|ฝันร้าย|CNS|ชัก|seizure|กดการหายใจ|ล้า|นอนไม่หลับ|ประสาทหลอน|syncope|เป็นลม|หน้ามืด|ataxia|เดินเซ|ความคิด'),
     ('nd',r'คลื่นไส้|อาเจียน|ท้อง(?!ถิ่น)|ปวดหัว|ปวดศีรษะ|\bGI\b|diarr|nausea|ปากแห้ง|ขม|เบื่ออาหาร|แน่น|ตาพร่า|ตาแห้ง|แสบ|ระคาย|เสียงแหบ|คัดจมูก'),
     ('lo',r'')]
CAP={'dr':2,'at':2,'st':1,'vu':2,'ak':1,'bf':2,'bh':4,'b1':4,'nx':6,'hi':2,'di':2,'da':4,'dc':4,'dh':3,'ex':16,'si':1,'rv':1,'mx':2,'px':2,'rl':1,'tt':1,'cl':1,'th':2,'po':5,'wk':8,'ha':4,'dm':14,'bk':12,'he':12,'hf':8,'rd':10}
CAPT={'dr':1,'b1':1,'bh':1,'po':1,'wk':2,'he':3,'dm':4,'bk':3,'hf':2,'ha':1,'hi':1,'nx':4,'di':1,'ak':1,'vu':1,'ex':4}
ALL=set(EFF);OK={'s':ALL,'c':ALL,'t':set(CAPT)-{'vu','ex'},'r':{'dm','bk','he','ha','hf','po','wk','b1','dr','nx','hi','di','ak','bh'},'h':{'dm','bk','he','hf','wk','po','vu','b1'},'w':{'bk','he','hi','nx','dr','dm','wk','ha'},'d':{'dm','bk','he','ha','po','wk','dr','at','bf','b1','vu','st','di','ex','bh'}}
ADJ=('dm','bk','he','hf','ha','rd','ex','wk','dh','dc','da')
PN={'gd':1,'th':2,'ar':1,'au':1,'pi':1,'im':1,'pz':1,'gr':1,'rg':2,'by':1}
EQ,EF,EO={},{},{}  # คำอธิบายจาก exp-q.txt exp-fact.txt กับ exp-opt.txt ที่ build.py อ่านมาให้
def hh(s):
    v=5381
    for c in s: v=((v<<5)+v^ord(c))&0xffffffff
    return v
def num(k,tr,sh):
    """ตัวเลขของผล k จากงบ sh ที่จังหวะ tr  0 = แพงเกินงบ"""
    u=EFF[k]*TR.get(tr,1);n=int(sh/u+.45);cap=CAP[k] if tr in('s','c','d') else min(CAP[k],CAPT.get(k,1))
    if k=='nx': n=min(cap,max(2,n))
    if k=='mx': n=2 if n else 0
    return min(cap,n)
val=lambda x:sum((PAS[k] if t=='p' else EFF[k]*TR.get(t,1))*n for t,l in x for k,n in l if k in EFF or k in PAS)
sig=lambda x:str(sorted((t,sorted(map(tuple,l))) for t,l in x))
def cand(ks,ps,cost,spell,seed,tg):
    """ไล่แบบที่เป็นไปได้ ผลหลัก ks[0] มาก่อน"""
    out=[];a=ks[0];rest=ks[1:]
    if spell:
        for b in rest+[None]:
            for p in(.62,.45,.8):
                l=[(a,num(a,'c',tg*(p if b else 1)))]
                if b: l.append((b,num(b,'c',tg-EFF[a]*l[0][1])))
                out.append([['c',[list(z) for z in l if z[1]>0]]])
        for b in rest:
            for c in('dm','bk','he','hf'):
                if c in(a,b): continue
                l=[[a,num(a,'c',tg*.5)],[b,num(b,'c',tg*.3)],[c,num(c,'c',tg*.25)]];out.append([['c',[z for z in l if z[1]>0]]])
    else:
        R=['s','t','r','h','w','d'];r=seed%6;R=R[r:]+R[:r]
        if cost==1:
            for t in R:
                if a in OK[t]: out.append([[t,[[a,num(a,t,tg)]]]])
            for b in rest: out.append([['s',[[a,num(a,'s',tg*.6)],[b,num(b,'s',tg*.45)]]]])
            for p in ps: out.append([['p',[[p,1]]],['s',[[a,num(a,'s',max(1.2,tg-PAS[p]))]]]])
            for t in R:
                for b in rest+['bk','dm','he','hf']:
                    for t2 in R:
                        if a in OK[t] and b!=a and t2!=t and b in OK[t2]: out.append([[t,[[a,num(a,t,tg*.6)]]],[t2,[[b,num(b,t2,tg*.45)]]]])
        else:
            for t in R:
                if a not in OK[t]: continue
                for b in rest+['dm','bk','he']:
                    for t2 in R[1:]+R[:1]:
                        if t2==t or b==a or b not in OK[t2]: continue
                        out.append([[t,[[a,num(a,t,tg*.62)]]],[t2,[[b,num(b,t2,tg*.42)]]]])
            for p in ps:
                for t in R:
                    if a in OK[t]: out.append([['p',[[p,PN[p] if cost>1 else 1]]],[t,[[a,num(a,t,max(1.6,tg-PAS[p]*PN[p]))]]]])
            n=len(out);k=seed%max(1,n);out=out[k:]+out[:k]
    res=[]
    for x in out:
        x=[[t,[z for z in l if z[1]>0]] for t,l in x]
        if any(not l for t,l in x) or not any(k==a for t,l in x for k,n in l): continue
        if spell:   # เวทที่อ่อนกว่างบ เติมตัวเลขให้ผลที่ปรับได้
            l=x[0][1];up=[e for e in l if e[0] in ADJ];j=0
            while up and val(x)<tg-.5 and j<40: e=up[j%len(up)];e[1]+=1 if e[1]<CAP[e[0]]+4 else 0;j+=1
            if val(x)<tg*.7 or val(x)>tg*1.45: continue
        elif val(x)>BUD[cost]*.72 or val(x)<tg*.5: continue
        res.append(x)
    return res
def body(a,i,extra=0):
    """พลังโจมตีและเลือดจากงบที่เหลือ สูตรเดียวกับ abil.py"""
    left=max(4,BUD[a['c']]-val(a['x'])+extra);g=any(k=='gd' for t,l in a['x'] for k,n in l if t=='p');r=.22 if g else(.34,.44,.54)[sum(map(ord,i))%3]
    a['k']=max(1,round(left*r/1.9));a['h']=max(2,round(left-a['k']*1.9))
TG={True:{1:5,2:11.5,3:18},False:{1:3.3,2:6.8,3:11.5}}
def theme(t,d):
    """กลไกของยาตรงกับเรื่องไหน: คำในชื่อ แล้วคำต้นประโยค แล้วลำดับในตาราง"""
    l=[]
    for n,(_,w,r,_,_,_,*g) in enumerate(TH[:-1]):
        if not r: continue
        m=re.search(r,t,re.I);k=re.search(r,d,re.I);g=g[0] if g else 0
        if m: l.append((g*.6,n))
        elif k: l.append((1+g+k.start()/45,n))
    return [TH[n] for _,n in sorted(l)]+[TH[-1]]
def pick(C,used,base,mine):
    bk={k for t,l in base for k,n in l}
    for lim in(1,0):
        for x in C:
            g=sig(x)
            if g in used or g==sig(base) or g in mine: continue
            if lim and {k for t,l in x for k,n in l}==bk: continue
            return x
cut=lambda s,n:s if len(s)<=n else s[:n].rsplit(' ',1)[0].rstrip(' ,+และ')
code=lambda x:';'.join(t+' '+' '.join(f'{k}{n}' for k,n in l) for t,l in x)
# ---------- คำถาม ----------
NB=str.maketrans('','','()[]“”"')
def toks(s):
    o=set()
    for w in re.findall(r'[a-z0-9α-ωΔ⁺⁻²₂₃₄]+|[ก-๙]+',s.lower()):
        if re.match('[ก-๙]',w): o|={w[i:i+4] for i in range(max(1,len(w)-3))}
        elif len(w)>1: o.add(w)
    return o
def alike(a,b):
    x,y=toks(a),toks(b);return len(x&y)/max(1,min(len(x),len(y)))
kw=lambda s:[w for w in re.split(r'[\s/,()–-]+|(?: vs )|กับ|และ',s.lower()) if len(w)>2]
def tell(t,d):
    """ข้อเท็จจริง d มีคำของเรื่อง t โผล่อยู่ เห็นแล้วเดาได้"""
    d=d.lower();return any(re.search(r'(?<![a-z])'+re.escape(w)+r'(?![a-z])' if re.match('[a-z]',w) else re.escape(w),d) for w in kw(t))
def swaps():
    """ตัวลวงที่เขียนมือของโจทย์ "ข้อใดถูกเกี่ยวกับ" (ข้อเท็จจริง -> ตัวลวง)"""
    o={}
    for l in open(H+'var-swap.txt',encoding='utf-8'):
        if l[0]=='#': continue
        a=l.rstrip('\n').split('|');assert len(a)==4 and len(set(a))==4 and a[0] not in o,l;o[a[0]]=a[1:]
    return o
def nears(SP,F,ids):
    """ตัวลวงใกล้เคียงของข้อเท็จจริงทุกข้อ -> [ชื่อ, ข้อเท็จจริง, จุดเริ่ม, ความยาวที่ถูกแทน, ลวง, ลวง, ลวง]  ลวง = ข้อเท็จจริงเดิมที่เปลี่ยนเฉพาะช่วงนั้น"""
    N={}
    for l in open(H+'var-near.txt',encoding='utf-8'):
        if l[0]=='#': continue
        a=l.rstrip('\n').split('|');assert len(a)==5 and a[0] not in N and len(set(a[2:]))==3 and all(a[2:]),l;N[a[0]]=a[1:]
    o=[]
    for i,(t,d) in zip(ids,F):
        if d in SP: assert i not in N,i;o.append([t,d,0,len(d),*SP[d]]);continue
        assert i in N,('ไม่มีตัวลวงของ',i,t,d);old,*w=N.pop(i);assert old in d and old not in w,(i,old,d);o.append([t,d,d.index(old),len(old) or len(d),*w])
    assert not N,('var-near.txt มีรหัสที่ไม่พบ',list(N)[:5]);return o
def gap(x):
    """1 = ถามแบบเติมช่องว่างได้ (ช่วงที่แทนสั้นพอ และคำในเฉลยไม่โผล่อยู่ในโจทย์ข้างเดียว)"""
    t,d,p,n,*w=x;r=(t+' '+d[:p]+' '+d[p+n:]).lower();tk=lambda y:[z for z in re.findall(r'[a-zα-ω0-9]{3,}|[ก-๙]{4,}',y.lower()) if z in r]
    return int(n<.7*len(d) and not(tk(d[p:p+n]) and not any(map(tk,w))))
def rows(f,n):
    o={}
    for l in open(H+f,encoding='utf-8'):
        if l[0]=='#': continue
        a=l.rstrip('\n').split('|');assert len(a)==n and a[0] not in o,(f,l);o[a[0]]=a[1:]
    return o
def four(o,w): assert len(o)==4 and len(set(o))==4 and all(o),w;return o
KT={x[0]:x for x in TH}
def whats():
    W={a[0]:a[1:] for a in(l.split() for l in open(H+'var-th.txt',encoding='utf-8') if l[0]!='#')};assert all(len(v)==3 and all(k in KT for k in v) for v in W.values()),[k for k,v in W.items() if len(v)!=3 or any(z not in KT for z in v)];return W
def facts():
    F={}
    for l in open(H+'var-fact.txt',encoding='utf-8'):
        a=l.rstrip('\n').split('|');assert len(a)==7 and all(a),l;F[a[0]]=[(a[i],a[i+1]) for i in(1,3,5)]
    return F
def add(out,hid,seen,chs):
    """คืนข้อมูล var.json: f ข้อเท็จจริงเรียงตามลำดับการ์ด, v {รหัสการ์ด:[ร่าง 1,2,3]}"""
    F=facts();SP=swaps();OP=rows('var-opt.txt',4);WH=whats();assert set(WH)==set(F),set(WH)^set(F);AQ=collections.defaultdict(list);log=collections.Counter()
    for l in open(H+'var-q.txt',encoding='utf-8'): a=l.rstrip('\n').split('|');assert len(a)==7,l;AQ[a[0]].append(a[1:])
    L=[(c['i'],c['c'],n,*f) for s in('ap','orchem','biochem') for c in out[s] for n,f in enumerate(F[c['i']])];assert len(L)==3*len(F),'var-fact.txt ไม่ตรงกับการ์ด'
    NR=nears(SP,[(t,d) for _,_,_,t,d in L],[f'{i}_{n+1}' for i,_,n,_,_ in L])
    at={(i,n):k for k,(i,_,n,*_) in enumerate(L)};by=collections.defaultdict(list)
    for k,x in enumerate(L): by[x[1]].append(k)
    near={}
    for s in('ap','orchem','biochem'):
        cs=[c['c'] for c in chs if c['s']==s]
        for j,c in enumerate(cs): near[c]=[k for d in(1,-1,2,-2) if 0<=j+d<len(cs) for k in by[cs[j+d]]]
    def qid(*a):
        i=hid('v|'+'|'.join(map(str,a)),6);assert i not in seen,('รหัสคำถามซ้ำ',a);seen.add(i);return i
    def hand(i,a):
        """ข้อเขียนมือใน var-q.txt รหัสคิดจากข้อความเดิม แล้วค่อยใช้โจทย์กับตัวเลือกที่แก้ใน var-opt.txt"""
        o=[z for z in a[1:5] if z];e=[z.strip() for z in re.split(r'\s+·\s+',a[5]) if z.strip()];x=qid(i,4,a[0],o[0]);s,w,y=OP.pop(x,['','','']);s=s or a[0];e=y.split('¦') if y else e
        return [4,x,1 if len(a[0])>70 else 0,s,four(w.split('~') if w else o,(x,a)),EQ.pop(x,'\n'.join(e))]
    V={};NM=collections.Counter();used=collections.defaultdict(set)
    for s in('ap','orchem','biochem'):
        sp=s!='ap'
        for c in out[s]:
            b=c['a']['c'];H0=hh(c['i']);cs=[b,{1:2,2:1,3:2}[b],{1:1,2:3 if H0%3==0 else 2,3:3}[b]];mine=[];vs=[]
            for n,(t,d) in enumerate(F[c['i']]):
                i=f"{c['i']}_{n+1}";k=at[c['i'],n];th=[KT[WH[c['i']][n]]]+theme(t,d);x=None
                for _,w,_,ks,ps,nm,*_ in th:
                    o=[z for h in th if h[1]!=w for z in h[3][:1]];K=ks+[z for z in o if z not in ks][:2]
                    for co in(cs[n],b):
                        x=pick(cand(K,ps,co,sp,hh(i),TG[sp][co]),used[c['c']],c['a']['x'],mine)
                        if x: break
                    if x: break
                assert x,(i,t,d);a={'c':co,'x':x,'w':w,'n':nm.format(t)};g=sig(x);used[c['c']].add(g);mine.append(g);log['เรื่อง '+w]+=1
                if not sp: body(a,i)
                # โจทย์: ตรง, ย้อน (ถามของร่างพี่น้อง คำตอบจึงไม่ใช่ชื่อบนการ์ด), จับคู่ผิด, รายละเอียด, เขียนมือ
                q=[];sib=[at[c['i'],m] for m in range(3) if m!=n];R=hh(i+'q')
                pool=[z for z in by[c['c']] if z!=k and z not in sib]+near[c['c']]
                order=sib+sorted(by[c['c']],key=lambda z:hh(f'{i}{z}'))+sorted(near[c['c']],key=lambda z:hh(f'{i}{z}'))
                ok=lambda z,me,got:z!=me and L[z][3].lower()!=L[me][3].lower() and alike(L[z][3],L[me][3])<.5 and alike(L[z][4],L[me][4])<.45 and not tell(L[me][3],L[z][4]) and not tell(L[z][3],L[me][4]) and all(L[z][4]!=L[g][4] and L[z][3].lower()!=L[g][3].lower() and alike(L[z][4],L[g][4])<.6 for g in got)
                def pickd(me,lenfit=1):
                    g=[]
                    for tight in(1,0):
                        for z in order:
                            if z in g or not ok(z,me,g): continue
                            if tight and lenfit and not .45<len(L[z][4])/len(L[me][4])<2.2: continue
                            g.append(z)
                            if len(g)==3: return g
                    return g
                if not tell(t,d):
                    g=pickd(k)
                    if len(g)==3: q.append([0,qid(i,0,t,d),0]+([g[R%3],*[[z,(R//7+j)%3] for j,z in enumerate([k]+[z for z in g if z!=g[R%3]])]] if d in SP else []))
                    else: log['ไม่มีตัวลวงพอ']+=1
                nt=lambda z:not tell(L[z][3],L[z][4]) and t.lower() not in L[z][3].lower() and L[z][3].lower() not in t.lower()
                f=sib[n%2] if nt(sib[n%2]) else sib[1-n%2]
                if nt(f):
                    g=[]
                    for z in [k]+order:
                        if z not in g and ok(z,f,g): g.append(z)
                        if len(g)==3: break
                    if len(g)==3: q.append([1,qid(i,1,L[f][3],L[f][4]),0,f,*([1] if gap(NR[f]) else [0,*[[z,(R//3+j)%3] for j,z in enumerate(g)]])])
                # จับคู่ผิด: a คู่กับข้อเท็จจริงของ b ส่วนอีกสามคู่ถูก
                sh=[z for z in order if len(L[z][3])+len(L[z][4])<92 and z!=k];done=0
                for a_ in ([k]+sh if R%4==0 else sh+[k]):
                    if done or len(L[a_][3])+20>92: continue
                    for b_ in (([sib[R%2],sib[1-R%2]]+sh) if a_==k or R%3 else sh[R%5:]+sh)+[k]:
                        if b_!=a_ and len(L[b_][4])+len(L[a_][3])<100 and ok(b_,a_,[]):
                            rest=[]
                            for z in([k] if a_!=k and len(t)+len(d)<110 else [])+sh:
                                if z not in(a_,b_) and z not in rest and L[z][3].lower() not in [L[y][3].lower() for y in rest+[a_,b_]]: rest.append(z)
                                if len(rest)==3: break
                            if len(rest)==3: q.append([2,qid(i,2,a_,b_,L[a_][3],L[b_][3]),1,a_,R//5%3,*rest]);done=1;break
                fl=SP.pop(d,None)
                if fl: q.append([3,qid(i,3,t,d),0])
                for a_ in AQ.pop(i,[]):
                    q.append(hand(i,a_))
                assert len(q)>=2,(i,t,d,q);vs.append([a['n'],a['w'],a['c'],code(a['x']),a.get('k',0),a.get('h',0),q]);log[f'ข้อ {len(q)}']+=1
                for z in q: log['ชนิด %d'%z[0]]+=1
            V[c['i']]=vs
    M=drugs(out,V,AQ,qid,used,log,hand);assert not OP,('var-opt.txt มีรหัสที่ไม่พบ',list(OP)[:9]);assert not SP,('var-swap.txt มีข้อเท็จจริงที่ไม่พบ',list(SP)[:9]);assert not AQ,('var-q.txt มีรหัสที่ไม่พบ',list(AQ)[:5])
    for k,x in enumerate(L): NR[k]=[*NR[k][:7],*[z for z in EF.get(x[0],['']*3)[x[2]:x[2]+1] if z]]
    # โน้ตของลวงที่เปลี่ยนทั้งข้อความ ต่อท้ายเป็นช่องที่ 8
    for k,x in enumerate(L):
        o=EO.pop((x[0],x[2]),0)
        if o: assert len(NR[k])==8 and NR[k][2]==0 and NR[k][3]==len(NR[k][1]),x;NR[k].append(o)
    for x in L: EF.pop(x[0],0)
    return {'f':NR,'m':M,'v':V},log
# ---------- ยา ----------
# ยาตระกูลเดียวกันมีกลไก ข้อบ่งใช้ และผลข้างเคียงร่วมกัน ห้ามเอามาเป็นตัวลวงของกัน
FAM=[r'cortico|steroid|glucocort|mineralocort',r'NSAID|COX|salicyl',r'opioid',r'β[₁-₃1-3]?[- ]?(?:selective )?(?:blocker|adrenergic ant)|-olol|α/β',r'statin|HMG',r'azole|CYP51',r'\bACE|\bARB|AT₁|ARNI|renin',r'benzodiaz|GABA|Z-drug|barbit',r'muscarin|anticholin|antichol',r'H₁|histamin',r'SSRI|SNRI|TCA|MAO|depress|5-HT',r'psychotic|D₂',r'estrogen|progest|contracep|SERM|aromatase|gonad|GnRH',r'insulin|sulfonyl|glinide|GLP|DPP|SGLT|biguan|glucosid|PPAR|thiazolid',r'penicill|ceph|β-lactam|lactam|carbapen',r'aminoglyc',r'macrol|lincos',r'quinol',r'tetracyc',r'retino|vitamin A',r'diuret|thiazide|loop|carbonic',r'calcium channel|CCB|dihydrop',r'α₁|α1',r'prostagl',r'coagul|platelet|P2Y|Xa|thrombin|heparin|fibrinol|vitamin K',r'triptan|ergot|CGRP',r'dopamin|levodopa|COMT',r'cholinest',r'β₂|LABA|SABA',r'nitrate|NO donor|vasodil',r'sodium channel|Na⁺ channel|anticonv|antiepil|epilep',r'virus|viral|nucleoside|NNRTI|NRTI|protease|integrase',r'immunosup|calcineurin|mTOR|antimetab|JAK|TNF|interleuk|IL-|monoclon',r'laxat|ระบาย',r'antacid|PPI|proton|H₂',r'thyro|ไทรอยด์',r'bisphos|กระดูก|PTH|RANK',r'digox|glycoside',r'antiarr|class I|K⁺ channel']
fam=lambda c:{n for n,r in enumerate(FAM) if re.search(r,c['k']+' '+c['n'],re.I)}
# ข้อที่ยาแทบทุกตัวมีเหมือนกัน ใช้ตัดสินถูกผิดไม่ได้
GEN=re.compile(r'(?:แพ้|ตั้งครรภ์|คนท้อง|ท้อง|โรคตับ|ตับ|ไต|เด็ก|ให้นม|ปวดหัว|ปวดศีรษะ|ปวดท้อง|คลื่นไส้|อาเจียน|GI|ง่วง|เวียน|มึน|อ่อนเพลีย|ผื่น|ปากแห้ง|แสบ|ระคาย|พิษต่อตับ|เอนไซม์ตับ|นอนไม่หลับ|ไข้|ความดันตก|ผู้สูงอายุ|สูงอายุ|น้ำหนัก)')
clear=lambda row:any(not GEN.match(x) for x in row)
LAB=['กลไก','ใช้เมื่อ','ผลข้างเคียง','ห้ามหรือระวัง','ขนาดยา','ที่มาของชื่อ']
STEM=set('-oxicam -coxib -xostat -trexate -cillin -penem -cycline -conazole -flozin -gliptin -azone -dronate -reotide -eterol -tropium -sonide -casone -lukast -vastatin -pril -sartan -olol -dipine -tiazem -pamil -prazole -tidine -prost- -prost -setron -gestrel -trozole -cort -pezil -pexole -giline -capone -triptan -triptyline -racetam -zolamide -nidine -floxacin -caine -loxone -osin -steride -afil -fenacin -begron -olone -methasone -limus -arotene -nidazole -thrin -afine -phosphamide -platin -rubicin -taxel -poside -tecan -citabine -tinib -mab -opram -zepam -zolam'.split())
def stem(c):
    for l,x in c['f']:
        for z in x if l==LAB[5] else []:
            m=re.fullmatch(r'(-[a-z]+-?) = (.+)',z)
            if m and m[1] in STEM: return m[1],re.sub(r'\s*\(.*?\)|(?<=pine) 3-hydroxy','',m[2])
def brief(r):
    """ตัวเลือกบนจอ: เอาข้อมูลมาต่อกันไม่เกิน 80 ตัวอักษร (game.js ทำแบบเดียวกันใน brief)"""
    o=r[0] if r else ''
    for x in r[1:]:
        if len(o)+2+len(x)>80: break
        o+=', '+x
    return o
NICE=(1,1.2,1.5,2,2.5,3,4,5,6,7.5,8,10)
def scale(s,f):
    """คูณขนาดยาทุกตัวในข้อความด้วย f แล้วปัดเป็นเลขที่พบในขนาดยาจริง ไม่แตะเวลา ความถี่ ผลตรวจ และอายุ"""
    U=r'(?:mcg|µg|mg|g|units?|IU|mmol|mEq|mL|%)(?![A-Za-z])(?!/dL|/mL|/min/1|/min\b(?=.*GFR)| ?(?:น้ำ|ของน้ำหนัก))';n=r'\d[\d,]*(?:\.\d+)?'
    def one(x):
        v=float(x.replace(',',''))*f
        if not v: return x
        e=0
        while v>=10: v/=10;e+=1
        while v<1: v*=10;e-=1
        v=min(NICE,key=lambda k:abs(k-v))*10.0**e;t=f'{v:.6f}'.rstrip('0').rstrip('.');i,_,d=t.partition('.');return f'{int(i):,}'+('.'+d if d else '')
    def rep(m):
        if re.search(r'(?:[<>≤≥=]|CrCl|GFR|น้ำหนัก|ไม่เกินอายุ)\s*$',s[:m.start()]) and not re.search(r'(?:max|ไม่เกิน|สูงสุด)\s*[<≤]?\s*$',s[:m.start()]): return m[0]
        return re.sub(r'(?<![\d.,])(\d[\d,.]*)\s?[–-]\s?\1(?![\d.,])',r'\1',re.sub(n,lambda z:one(z[0]),m[1]))+m[2]
    s=re.sub(rf'((?:max|สูงสุด|ไม่เกิน) )({n})(?=\)|,(?!\d)|$)',lambda m:m[1]+one(m[2]),s)   # เพดานที่เขียนไม่มีหน่วย เช่น (max 30)
    return re.sub(rf'((?<![\d.A-Za-z:×-]){n}(?:\s?[–-]\s?{n})?(?:\s?→\s?{n}(?:\s?[–-]\s?{n})?)*)(\s?{U})',rep,s)
def doses(t,R):
    """ตัวลวงของขนาดยา: ขนาดจริงอยู่ได้ทุกลำดับ จึงเลือกจากความคุ้นเคยหรือเลือกตัวกลางไม่ได้"""
    o=[scale(t,f) for f in((.1,.25,4),(.25,4,10),(.1,4,10),(.1,.25,10))[R%4]];return o if len({t,*o})==4 else None
def drugs(out,V,AQ,qid,used,log,hand):
    D=out['drug'];row=lambda c,l:next((z[1] for z in c['f'] if z[0]==LAB[l]),[]);full=lambda c,l:', '.join(row(c,l))
    idx={c['i']:n for n,c in enumerate(D)};by=collections.defaultdict(list);W=rows('var-drug.txt',6);DS=rows('var-dose.txt',2);assert set(W)==set(idx),set(W)^set(idx)
    M=[[*four(W[c['i']][2].split('~'),c['n']),W[c['i']][3],W[c['i']][4]] for c in D]
    for c in D: by[c['c']].append(c)
    cls=lambda c:toks(c['k'])
    for c in D:
        i0=c['i'];b=c['a']['c'];vs=[];mine=[];H0=hh(i0);base=c['a']['x'];wk=sorted(WORD[c['a']['w']],key=lambda k:hh(i0+k)) if c['a'].get('w') else ['dm']
        wk=[k for k in wk if k in EFF];own=[k for t,l in base if t!='p' for k,n in l];ks0=list(dict.fromkeys([k for k in own if k in wk]+wk+own)) or ['dm'];own_p=[k for t,l in base if t=='p' for k,n in l]
        others=sorted([z for z in by[c['c']] if z is not c],key=lambda z:hh(i0+z['i']))+sorted([z for z in D if z['c']!=c['c']],key=lambda z:hh(i0+z['i']))[:120]
        FM=fam(c)
        def dis(l,maxl=110):
            me=full(c,l);g=[];bm=brief(row(c,l))
            if len(bm)>maxl: return None
            if l in(2,3) and not clear(row(c,l)): return None
            for lim in(.2,.34,.5):
                for z in others:
                    f=full(z,l);bf=brief(row(z,l))
                    if z in g or not f or len(bf)>maxl or bf==bm or FM&fam(z) or l in(2,3) and not clear(row(z,l)) or (cls(z)&cls(c) and lim<.5) or alike(f,me)>lim or any(alike(f,full(y,l))>.5 for y in g): continue
                    if lim<.5 and not .4<len(bf)/max(1,len(bm))<2.5: continue
                    if c['n'].lower() in f.lower(): continue
                    g.append(z)
                    if len(g)==3: return [idx[y['i']] for y in g]
            return None
        def dis2(l,me,g0,R):
            """ตัวลวงจากยาอื่นในบทเดียวกันก่อน ยาวใกล้เคียงกัน และเฉลยมีโอกาสยาวเป็นลำดับใดก็ได้ ถ้าไม่พอใช้ชุดเดิม"""
            bm=brief(row(c,l));C=[]
            for z in others:
                f=full(z,l);bf=brief(row(z,l))
                if not f or bf==bm or FM&fam(z) or cls(z)&cls(c) or l in(2,3) and not clear(row(z,l)) or not .55<len(bf)/max(1,len(bm))<1.8 or alike(f,me)>.25 or c['n'].lower() in f.lower() or any(alike(f,full(y,l))>.4 or brief(row(y,l))==bf for y in C): continue
                C.append(z)
                if len(C)==10: break
            up=[z for z in C if len(brief(row(z,l)))>=len(bm)];dn=[z for z in C if z not in up];k=1+R%3;g=up[:k];g+=dn[:3-len(g)];g+=[z for z in up if z not in g][:3-len(g)]
            return [idx[z['i']] for z in g] if len(g)==3 else g0
        def wrong(l,i):
            """ยา a ไม่ได้มีข้อเท็จจริงของ b"""
            s=lambda z:row(z,l)[0] if row(z,l) else '';G=[z for z in others if s(z) and len(s(z))<70]
            m=hh(i)%4==0
            for a_ in(([c] if m and s(c) else [])+G):
                for b_ in G:
                    if b_ is a_ or GEN.match(s(b_)) or fam(a_)&fam(b_) or cls(a_)&cls(b_) or alike(s(b_),full(a_,l))>.15 or alike(full(a_,l),full(b_,l))>.3: continue
                    rest=[]
                    for z in([c] if a_ is not c and s(c) and len(s(c))<90 else [])+G:
                        if z is a_ or z is b_ or z in rest or any(s(z)==s(y) for y in rest+[b_]): continue
                        rest.append(z)
                        if len(rest)==3: return [idx[y['i']] for y in(a_,b_,*rest)]
        mech=full(c,0);se=row(c,2)
        for n in(1,2,3):
            i=f'{i0}_{n}';q=[];neg=None
            if n==1:
                th=theme('',mech);x=None
                for _,w,_,ks,ps,nm,*_ in th:
                    K=ks+[k for k in ks0 if k not in ks][:2]
                    for co in(b,max(1,b-1)):
                        x=pick(cand(K,ps,co,False,hh(i),TG[False][co]),used[c['c']],base,mine)
                        if x: break
                    if x: break
                a={'n':'กลไก '+cut(re.split(r' → |, |; ',row(c,0)[0])[0],44),'w':w,'c':co,'x':x};F_=(0,)
            elif n==2:
                co=b;x=pick([[['p',[['fi',1]]]]+y for y in cand(ks0+[k for k in('dm','bk','he') if k not in ks0],[p for p in own_p if p!='gd'],co,False,hh(i),TG[False][co])],used[c['c']],base,mine)
                a={'n':'ใช้กับ '+cut(re.sub(r'\s*\(.*?\)','',row(c,1)[0]),40),'w':c['a'].get('w',''),'c':co,'x':x};F_=(1,4)
            else:
                co=min(3,b+(H0%4==0));x0=next((z for z in se if re.search(NEG[0][1],z)),None) if H0%2 else next((z for z in se if re.search(NEG[1][1],z)),None)
                x0=x0 or se[H0%len(se)];k=next(k for k,r in NEG if re.search(r,x0));neg=['s',[[k,1 if k!='lo' else co+1]]]
                B=TG[False][co];C=[[['s',[[z,num(z,'s',B*p)]]+([[y,num(y,'s',B*r)]] if y else [])]] for p,r in((1.5,.55),(1.25,.7),(1.05,.95),(1.7,.4)) for z in ks0 for y in ([None] if co==1 and p>1.4 else [])+ks0+['dm','bk','he','b1','hf','dr','nx','bh','po'] if y!=z]
                C=[[[t,[e for e in l if e[1]>0]] for t,l in y]+[neg] for y in C if any(e[1]>0 for t,l in y for e in l)]
                x=pick([y for y in C if k!='lo' or not any(e[0] in('he','cl','rv') for t,l in y[:-1] for e in l)],used[c['c']],base,mine)
                if not x: neg=['s',[['nd',1]]];x=pick([y[:-1]+[neg] for y in C],used[c['c']],base,mine)   # drawback must not cancel the healing
                a={'n':'ระวัง '+cut(re.sub(r'\s*\(.*?\)','',x0),40),'w':c['a'].get('w',''),'c':co,'x':x};F_=(2,3)
            assert x,(i,c['n'],ks0,co);g=sig(x);used[c['c']].add(g);mine.append(g);log['จ่าย '+(neg[1][0][0] if neg else '-')]+=1
            body(a,i,{'na':3,'nd':2.5,'lo':(co+1)*.9}[neg[1][0][0]]*.5 if neg else 0)
            for l in F_:
                me=full(c,l)
                if not me or c['n'].lower() in me.lower(): continue
                g=dis(l)
                if g:
                    x=qid(i,5,l,me);R=hh(x);q.append([5,x,0,l,*([] if l==0 else l==4 and (DS.pop(x,[''])[0].split('~') if x in DS else doses(brief(row(c,l)),R)) or dis2(l,me,g,R))])
            w=wrong((0,1,2)[n-1],i)
            if w:   # หนึ่งข้อผิดกับสามข้อถูกของยาตัวนี้เอง หัวข้อที่ผิดสลับกันในแต่ละร่าง เดาจากร่างไม่ได้
                x=qid(i,6,*w);R=hh(x);l=(n+H0)%3;l=3 if l==2 and M[idx[i0]][5][0]=='C' else l
                FL=len(M[idx[i0]][1+R%3] if l==0 else M[idx[i0]][3+l][2:] if l==2 else M[idx[i0]][4] if l==1 else M[idx[i0]][5][2:])   # ข้อถูกที่ยาวใกล้ข้อผิด จะได้เดาจากความยาวไม่ได้
                def pk(y,j): v=sorted(range(len(row(c,y))),key=lambda m:abs(len(row(c,y)[m])-FL-(4 if R>>j&1 else -2)));return v[0]
                q.append([6,x,1,l,1+R%3,*[pk(y,j) if y else 0 for j,y in enumerate((0,1,2,4)) if j!=l]])
            if n==1:   # ท้ายชื่อบอกอะไร ใช้เฉพาะคำลงท้ายที่บอกกลุ่มยาจริง
                P=stem(c)
                if P:
                    g=[]
                    for z in others:
                        r=stem(z)
                        if r and r[0]!=P[0] and not fam(z)&FM and alike(r[1],P[1])<.2 and alike(r[1],c['k'])<.25 and all(alike(r[1],u)<.3 for u in g): g.append(r[1])
                        if len(g)==3: break
                    if len(g)==3: x=qid(i,7,*P);q.append([4,x,0,f"“{P[0]}” ในชื่อ {c['n']} บอกอะไร",[P[1],*g],EQ.pop(x,'\n'.join(row(c,5)))])
            for a_ in AQ.pop(i,[]):
                q.append(hand(i,a_))
            if len(q)<2: log['ยาข้อน้อย']+=1;print('ข้อน้อย',i,c['n'],len(q))
            for z in q: log['ชนิด %d'%z[0]]+=1
            vs.append([a['n'],a['w'],a['c'],code(a['x']),a['k'],a['h'],q])
        V[i0]=vs
    assert not DS,('var-dose.txt มีรหัสที่ไม่พบ',list(DS)[:5])
    return M
