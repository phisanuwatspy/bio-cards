import json,re,sys
d=json.load(open('w/sc.json'))
rel=json.load(open('w/rel.json'))
V=set("""แปลงเป็น|หามาตรฐาน|titrate|ชะสารที่ต้องการ|วัด|ตรวจ|ต้องมี|หา|แยกได้|จับสารด่าง|ให้|เห็นที่|ต้องใช้|ตัดสิน|เทียบ|สังเคราะห์|กระตุ้น|ส่งสัญญาณเข้า|เข้าทาง dorsal|สั่ง|หลั่ง|สร้าง|บันทึก|เกี่ยวข้องกับ|ส่งต่อ|เร่ง|สอน|ประกอบเป็น|วาง|ต่อจาก primer|เชื่อม|เริ่ม|จ่ายให้|เติม phosphate|ใช้สร้าง|ย้อม|แปลว่า|ใช้|ได้|ดึง|เป็น|คล้าย aldosterone|ปล่อย|บำรุง|เปลี่ยน|ทดสอบ|แยก|บอก|แสดง|แก้|ช่วย|กัด|ระวัง|กำหนด|สั่งเก็บ|เปิด|นำทาง|เท่ากับ|เสี่ยง|ทำให้|จำเป็น|เพิ่ม|จับ|เหนี่ยวนำ|จับ ergosterol|ต้องพิสูจน์|ขับ|ติดป้าย|เรียกพวก|สั่งสร้าง|กระตุ้นดีสุด|ตัด|ฆ่า|ผ่าน|ถึง|เปลี่ยนเป็น|ประเมิน|คุม|สร้างจังหวะ|ดัน|กรอง|ต่อไป|รับส่ง|ปกป้องก่อน|พยุง|รวมเป็น|จับในสมอง|เกาะ|พา|เสีย|ใช้กับ|กินแก้|ต่อ|ปรับความไว|ทาแก้|สร้างเพิ่ม|ขึ้นทาง|รับเข้า|ทำลายผู้รับ|ข้ามรก|ส่งให้|พาอาหารและยา|ละลาย|ยับยั้ง""".split('|'))
X=set("""รบกวน|ลด|เบี่ยงเบน|ดูดหมด|ทำให้หาย|ชดเชย|แก้|กัน|หยุด|ทำลาย|เก็บกลับ|ปิด|เบรก|ยับยั้ง|ลดการสร้าง|จับ operator|หยุด ETC|ล็อก|ปิดการหมุนเวียน|ต้าน|ห้าม|ทำให้หมด|ลดด้วยความร้อน|เลี่ยง|ทำให้เสีย|ดื้อ|เป็นพิษ|ฆ่า|ละลาย|ห้ามมี|ทำลายยา|ปิดประตู|ซ่อน|ห้ามใช้|ไม่มี|เสีย|บล็อก|ปั๊มออก|กั้น|ทำให้สั้น|จับยา|กด|ลดการดูดซึม|จับ|ไล่ออก|ปิดปลายทาง|จับไว้|ผลัก|เจือจาง|ดันออก|ปิด xanthine oxidase|ไม่ให้โต""".split('|'))
E_=set("""คือ|ต่างจาก|ใช้เมื่อ|แปลว่า|วัด|ดู|หลีกเลี่ยง|บอก|ใช้กับ|คำนวณ|วัดด้วย|ตรวจพบ|ใช้|รับ|ถือ|ให้|ไม่ใช่ลำต้น|เหมาะกับ|เรียก|เป็น|รวม|เก็บเมื่อ|เช่น|ระวัง|ตรวจ|ทนร้อน|ขึ้นกับความเข้มข้น|ขึ้นกับเวลา|อยู่ที่|กำหนด|ทำลาย|กำจัด|ห้ามกินทุกวัน|แลกกัน|ดูดซึม|ใช้แก้ shock|ไวแสง""".split('|'))
def relsay(r):
    A,o,B,l,c=(r+['',''])[:5]; l=(l or '').strip()
    if l=='แล้ว' and o=='>': h=[f'{A} แล้วจึง {B}']
    elif o=='>': h=[f'{A} {l} {B}'] if l in V else [f'{A} นำไปสู่ {B}'] if not l else [A+(' ผ่าน ' if re.match('[A-Za-z(α-ω]',l) else ' · ')+l,f'นำไปสู่ {B}']
    elif o=='x': h=[f'{A} {l} {B}'] if l in X else [f'{A} ยับยั้ง {B}'] if not l else [f'{A} ยับยั้ง {B}',l]
    elif o=='<': h=[f'{A} ประกอบด้วย {B}']
    else: h=[f'{A} {l} {B}'] if l in E_ and l!='คือ' else [f'{A} คือ {B}'] if l in ('','คือ') else [f'{A} · {l}',f'คือ {B}']
    return h+([c] if c and c!=B else [])
def cut(t,n=62):
    """แบ่งวลีให้ซับพอดีกล่อง"""
    out=[]
    for q,a in enumerate(re.split(r'\s+·\s+|;\s+|\n',t.strip())):
        a=a.strip(' ·')
        if q and a:a='· '+a
        while len(a)>n:
            k=max([m.start() for m in re.finditer(r'(?:,\s| → | \(|\) )',a[:n])]+[0]) or a.rfind(' ',18,n)
            if k<12:break
            b=a[:k+1].strip(' ');
            if a[k]==')':b=a[:k+1]
            out.append(b);a=a[len(a[:k+1]):].strip()
        if a:out.append(a)
    return out
def lines(row,ph,m=78):
    L=[];cur=[];n=0
    for p in ph:
        if cur and n+len(p)>m:L.append([row,cur]);cur=[];n=0
        cur.append(p);n+=len(p)+1
    if cur:L.append([row,cur])
    return L
def lim(ph,n):
    o=[];k=0
    for p in ph:
        if o and k+len(p)>n:break
        o.append(p);k+=len(p)
    return o
clean=lambda t:re.sub(r'\s*⭐(#\d+)?','',t).strip()
OPEN=['มาต่อกันที่ {} ค่ะ','{} ค่ะ','ฉากนี้ชื่อว่า {} ค่ะ']
out={}
def scene(hub,s,j,X_=None):
    T,S,F=clean(s['title']),clean(s['sub']),[[clean(a) for a in f] for f in s['facts']]
    L=[]
    if s['cover']:
        m=re.match(r'(บท|หมวด)\s*0*(\d+)\s*·\s*(.+)',T);h=[f'บทที่ {m[2]}' if m[1]=='บท' else f'หมวดที่ {m[2]}',m[3]] if m else cut(T)
        L+=lines(None,h);L+=lines(None,cut(S))
        tp=[f[0] for f in F[1:] if f[0] not in T]
        if len(tp)>1:
            for i,f in enumerate(F):
                if i and f[0] in tp:L+=lines(i,(['เริ่มจาก '+f[0]] if i==1 else [f[0]]))
        return L
    L+=lines(None,[OPEN[1 if j<2 or j%2 else 0 if j%4 else 2].format(T) if len(T)<42 else T+' ค่ะ']+[])
    if S and S!=T:L+=lines(None,cut(S))
    if X_ is not None:
        for i,r in enumerate(X_):L+=lines(i,[q for h in relsay(r) for q in cut(h)])
        L+=lines(len(F)-1,['ลองนึกภาพนะคะ']+cut(F[-1][1]))
        return L
    if s['key']=='x99':
        for i,f in enumerate(F[:-1]):L+=lines(i,[['เริ่มจาก','ต่อมา','จากนั้น','แล้ว','ถัดไป','สุดท้าย'][min(i,5)] if i<len(F)-2 or i==0 else 'สุดท้าย']+cut(f[1]))
        L+=lines(len(F)-1,['สรุปแล้ว']+cut(F[-1][1]));L+=lines(None,['ลองหลับตา แล้วเล่าทั้งบทในคำของตัวเองดูนะคะ']);return [l for l in L if not(l[0] is None and l[1]==cut(S))]
    for i,(a,b) in enumerate([f[:2] for f in F]):
        a2=re.sub(r'^\d+\s*·\s*','',a);ph=cut(a2)+lim(cut(b),150 if hub=='bi' else 220)
        L+=lines(i,ph)
    return L
for k in d:
    hub=k.split(':')[0];cid=k[2:] if hub=='x' else ''
    for j,s in enumerate(d[k]):
        if hub=='n' and s['key']=='start':continue
        key=(cid+'_'+s['key']) if hub=='x' else s['key'] or f"s{s['i']}"
        R=None
        if hub=='x' and re.fullmatch(r'x\d\d',s['key']) and s['key']!='x99':R=rel[cid][int(s['key'][1:])-1]
        out[hub+'/'+key]={'l':scene(hub,s,j,R),'rows':s['rows'],'nf':len(s['facts'])}
json.dump(out,open('w/script.json','w'),ensure_ascii=False)
print(len(out),'ฉาก',sum(len(p) for s in out.values() for l in s['l'] for p in l[1]),'ตัวอักษร')
for q in ['x/ph03_x01','x/mi03_x01','x/ph03_x99','dc/s1','dc/s3','bi/s2','n/c30b','x/an05_x01']:
    print('##',q);[print('  ',l[0],' / '.join(l[1])) for l in out[q]['l']]
