"""ข้อมูลใช้สอบ -> บทพากย์ (ไทย)"""
import json,re,html
from speech import say as say0
try: from exterm import T as XT
except ImportError: XT={}
E=json.load(open('exam-1.json'))
FREQ={'OD':'วันละหนึ่งครั้ง','BID':'วันละสองครั้ง','TID':'วันละสามครั้ง','QID':'วันละสี่ครั้ง','HS':'ก่อนนอน','PRN':'เมื่อมีอาการ'}
RO=dict(I=1,II=2,III=3,IV=4,V=5)
def item(t,row=0):
    t=html.unescape(re.sub(r'</?b>','',t)).replace('’',"'")
    t=re.sub(r"\bSt\.? John's wort\b",'เซนต์จอห์นเวิร์ต',t); t=re.sub(r"(\w)'s\b",r'\1s',t)
    t=re.sub(r'\b(OD|BID|TID|QID)\s*[–/-]\s*(OD|BID|TID|QID)\b',lambda m:' '+FREQ[m[1]].replace('ครั้ง','')+'ถึง'+FREQ[m[2]].replace('วันละ','')+' ',t)
    t=re.sub(r'(?<![A-Za-z])(\d) ครั้ง/',r'\1 ครั้งต่อ',t); t=re.sub(r'(ครั้ง|วัน|หยด|พัฟ|เม็ด|ชั่วโมง|นาที|unit)/(?=[ก-๙])',r'\1ต่อ',t)
    t=re.sub(r'\b[qQ](\d+)(?:\s*[–-]\s*(\d+))?\s*(h|min|wk|d)\b',lambda m:'ทุก '+m[1]+(f'–{m[2]}' if m[2] else '')+' '+dict(h='ชั่วโมง',min='นาที',wk='สัปดาห์',d='วัน')[m[3]],t)
    t=re.sub(r'\b(OD|BID|TID|QID|HS|PRN)\b(?!\))',lambda m:' '+FREQ[m[1]]+' ',t)
    t=re.sub(r'\b(NYHA|class|Class|stage|CKD|grade)\s+([IV]+)\s*[–-]\s*([IV]+)',lambda m:f'{m[1]} {RO[m[2]]}–{RO[m[3]]}',t)
    t=re.sub(r'\s*[×x]\s*(?=\d[\d–.-]*\s*(?:วัน|สัปดาห์|เดือน|day|wk|ครั้ง|ชั่วโมง|h\b|dose|ปี))',' นาน ',t); t=re.sub(r'นาน (?=[\d–-]+\s*(?:ครั้ง|dose))','จำนวน ',t)
    t=re.sub(r'<\s*(?=\d)',' น้อยกว่า ',t); t=re.sub(r'>\s*(?=\d)',' มากกว่า ',t); t=t.replace('⅔','สองในสาม').replace('⅓','หนึ่งในสาม').replace('¼','หนึ่งในสี่').replace('ö','o')
    t=re.sub(r'\b(HER2|KIT|Ph|ER|PR|HR|ALK|HBsAg|EGFR|CD20|BRCA|RAS|PSA|Gram)\+',r'\1 บวก ',t); t=re.sub(r'(?<=ครั้ง )\s*→',' แล้วเป็น ',t); t=re.sub(r'(mg|mcg|ครั้ง|วัน|IV|units?|%)\s*→\s*(?=\d)',r'\1 แล้วเป็น ',t)
    t=re.sub(r'(?<=[ก-๙])\+',' และ ',t)
    t=re.sub(r'mg/m²','มิลลิกรัมต่อตารางเมตร',t); t=re.sub(r'g/m²','กรัมต่อตารางเมตร',t); t=re.sub(r'/m²','ต่อตารางเมตร',t)
    t=re.sub(r'(?<=[mµc ]g)/วัน',' ต่อวัน',t); t=re.sub(r'/kg/h\b','ต่อกิโลกรัมต่อชั่วโมง',t); t=re.sub(r'(?<=mg)/(\d+) h\b',r' ใน \1 ชั่วโมง',t)
    t=re.sub(r'(\d)\s*× (?=[A-Za-z])',r'\1 เท่าของ ',t); t=t.replace('AUC × (GFR + 25)','AUC คูณด้วยผลบวกของ GFR กับ 25').replace('±',' อาจให้ร่วมกับ ')
    t=re.sub(r'(mg/kg|kg)/(\d+) h\b',r'\1 ใน \2 ชั่วโมง',t)
    t=re.sub(r'\s*×\s*(\d)(?=\s*(?:$|ห่าง|แล้ว|,|\)))',r' จำนวน \1 ครั้ง ',t)
    if row in (6,7): t=re.sub(r'\s*→\s*(?=\d|max|~|≤)',' แล้วเป็น ',t); t=re.sub(r'\s*→\s*(?=เปลี่ยน)',' ให้',t)
    t=re.sub(r'\s*→\s*(?=เว้น|แยก|หยุด|ลดขนาด|เปลี่ยน|ตรวจ|รอ |งด|คูณ|ใช้แทน)',' ให้',t)
    t=re.sub(r'1–3/5\b','1–3 หรือ 5',t)
    if not re.search('ระดับ|CYP',t): t=re.sub(r'(\d(?:[\d.]*))/(?=\d)',r'\1 ต่อ ',t)
    for k in XK: 
        t=XR[k].sub(' '+XT[k]+' ',t)
    s=re.sub(r'\s+',' ',say0(t)).strip().replace('เมแทบอไล','เมทาโบไล')
    if s.startswith('หนึ่ง หยด'): s='ครั้งละ '+s
    elif re.match('หนึ่ง (เปอร์เซ็นต์|เอฟทียู)',s): s='ขนาด '+s
    return s
XK=sorted(XT,key=len,reverse=True); XR={k:re.compile(r'(?<![A-Za-z0-9])'+re.escape(k)+r'(?![A-Za-z0-9₀-₉])',0 if k.isupper() or k[0].isupper() and len(k)<5 else re.I) for k in XK}
def parts(s):
    s=re.sub(r'<b>.*?</b>|\([^()]*\)',lambda m:m[0].replace('·',','),s); return [x.strip() for x in s.split('·') if x.strip()]

LEAD={1:'เป็นยากลุ่ม',2:'ใช้รักษา',3:'ผลข้างเคียงที่ต้องจำ',4:'ห้ามใช้ หรือต้องระวัง',5:'ยาที่ตีกัน',6:'เภสัชจลนศาสตร์',7:'ขนาดยา'}
CL={1:'c',2:'u',3:'a',4:'i',5:'x',6:'k',7:'d'}
def phr(p,row):
    """หนึ่งข้อ -> วลี แบ่งที่วงเล็บและจุลภาคเมื่อยาว"""
    p=re.sub('</?b>','',p); s=[x.strip(' ,;') for x in re.split(r'[()]|, | ; ',p)]; s=[x for x in s if x]
    o=[]
    for x in s:
        y=item(x,row)
        if not y: continue
        if len(y)>95:
            w=y.split(' '); c=''
            for t in w:
                if len(c)>55 and re.match('ทำให้|แล้ว|หรือ|และ|แต่|ให้',t): o.append(c.strip()); c=''
                c+=' '+t
            y=c.strip()
        o.append(y)
    return o
def script():
    P={};i=0
    for n,v in E.items():
        for e in v:
            P[f'x{i:03d}']={CL[r]:[[LEAD[r]]]+[q for q in (phr(p,r) for p in parts(e[r])) if q] for r in range(1,8)}; i+=1
    for p in P.values():
        for k,c in p.items():      # คำเดี่ยวสั้นมากฟังไม่ชัด รวมกับข้อข้างเคียง
            if k not in 'uai': continue
            i=1
            while i<len(c) and len(c)>2:
                if len(c[i])==1 and len(c[i][0])<=6:
                    if i==len(c)-1: c[i-1][-1]+=' และ '+c[i][0]; del c[i]
                    else: c[i+1][0]=c[i][0]+' '+c[i+1][0]; del c[i]
                else: i+=1
    return P
