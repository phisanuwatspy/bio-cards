"""ข้อความบนจอ -> วลีที่ให้เสียงอ่าน"""
import sys,re,json
sys.path.insert(0,'/home/claude/phisanuwatspy/bio-cards/src/narration')
from sayx import sp
from say import phonemes
from extra import X,RAW   # คำอ่านเพิ่มของแอปนี้
PRE=[('Na⁺/K⁺-ATPase','โซเดียมโพแทสเซียมเอทีพีเอส'),('H⁺/K⁺-ATPase','โปรตอนโพแทสเซียมเอทีพีเอส'),('t½','ครึ่งชีวิต'),('มก./ตร.ม.','มิลลิกรัมต่อตารางเมตร'),('มก.','มิลลิกรัม'),('ชม.','ชั่วโมง'),('≈','เท่ากับประมาณ'),('~','ประมาณ '),('≥','ตั้งแต่ '),('≤','ไม่เกิน '),
 ('→',' ทำให้ '),('↓',' ลดลง '),('↑',' เพิ่มขึ้น '),('−OH','หมู่ไฮดรอกซิล'),('−NH−C=O','หมู่เอไมด์'),('−NH₂','หมู่อะมิโน'),('−SH','หมู่ไทออล'),('−CH₃','หมู่เมทิล'),('C=O','หมู่คาร์บอนิล'),('CH₃CH₂OH',''),('CH₃OH',''),(' + ',' และ '),('+',' และ '),('&',' และ ')]
PRE_RX=[(r'\(CH₃CH₂OH\)|\(CH₃OH\)',''),(r'หมู่ (?=หมู่)','')]
XR=re.compile('|'.join(r'(?<![A-Za-z0-9])'+re.escape(k)+r'(?![A-Za-z0-9₀-₉⁺⁻²³])' for k in sorted(X,key=len,reverse=True)))
XL={k:v for k,v in X.items()}
def say(t):
    t=re.sub(r'\s*→\s*(?=ปรับ|กิน|ห้าม|ใช้|เลี่ยง|ควร|วันละ|ครอบคลุม|ต้อง|ปลอดภัย|เป็นยา|ฆ่า)',' จึง',t)
    for a,b in PRE_RX[:1]: t=re.sub(a,b,t)
    t=re.sub(r'(?<=[A-Za-z⁺⁻₀-₉])\+(?=\s|$)','',t)
    t=XR.sub(lambda m:' '+XL[m[0]]+' ',t)
    for a,b in PRE: t=t.replace(a,b if b[:1]==' ' else ' '+b if re.match('[ก-๙]',b) else b)
    t=re.sub(PRE_RX[1][0],'',t)
    t=sp(t)
    return re.sub(r'\s+',' ',t).strip()
CONN=re.compile(r'^(แต่|จึง|เพราะ|ถ้า|เมื่อ|ส่วน|โดย|ซึ่ง|ทำให้|→|ระวัง|ห้าม|ใช้กับ|เสี่ยง|และ|แล้ว|หรือ|เช่น|ต้อง|ควร|พบ|ช่วย)')
def phrases(t,lo=34,mx=88):
    """[[วลี,…],…] ประโยค -> วลี ตัดหน้าคำเชื่อมก่อน ไม่ตัดกลางตัวเลขกับหน่วย"""
    out=[]
    for a,b in RAW: t=t.replace(a,b)
    t=re.sub(r'\s*\(ไฮไลต์\)|,?\s*ไฮไลต์(?=\))','',t).replace('ที่ไฮไลต์','ที่เรืองแสงอยู่').replace('‘','').replace('’','').replace('−SH (thiol)','−SH').replace('(C=O และ −OH','(C=O กับ −OH')
    for s in re.split(r'\s*;\s*|\s+—\s+|\n',t):
        w=[]; cur=''
        for c in s.split():
            conn=CONN.match(c) and not re.match(r'^(และ|หรือ)$',c) and not (c[:3] in('จึง','โดย') and re.search(r'[A-Za-z0-9]$',cur)); comma=cur.endswith(',') or cur.endswith(')')
            if cur and ((len(cur)>=lo and (conn or comma or c.startswith('('))) or (len(cur)+len(c)>mx and not re.search(r'[0-9A-Za-z₀-₉⁺]$',cur))): w.append(cur); cur=c
            else: cur=(cur+' '+c).strip()
        if cur:
            if w and len(cur)<9: w[-1]+=' '+cur
            else: w.append(cur)
        w=[say(x) for x in w]; w=[x for x in w if x]
        if w: out.append(w)
    return out
