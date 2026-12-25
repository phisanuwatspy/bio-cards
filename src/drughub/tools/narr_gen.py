"""เขียนบทพากย์ src/narration/drug-hub.txt จากข้อมูลฉาก (การ์ดเดียวกับในแท็บดู)
ซับ = ข้อความบนการ์ด · คำอ่าน = sayx.sp() + คำอ่านชื่อยาใน TERMS ด้านล่าง (ใส่เป็น {แสดง=อ่าน} ทีละวลี)
python3 tools/narr_gen.py [--terms]   (--terms = แสดงคำอังกฤษที่ยังไม่มีคำอ่าน)"""
import json, re, sys, os
sys.path.insert(0, '/home/claude/dh'); sys.path.insert(0, '/home/claude/bio-cards/src/narration')
import chapters
from traps import clauses
from sayx import sp, W
from say import ALL
from terms_dh import TERMS, STEM
D = '/home/claude/dh/'
meta = json.load(open(D + 'out/meta.json')); CH, S = meta['CH'], meta['STEMS']
RQ = json.load(open(D + 'out/rq.json'))
CHP = {m['id']: c for m, c in zip(CH, chapters.CH)}
strip = lambda x: re.sub(r'<[^>]+>', '', x)
W.update({k: v for k, v in TERMS.items()})
for k, v in TERMS.items(): W[k.lower()] = v

def say_stem(s):
    """'-alol / -dilol' -> 'อะลอล หรือ ดิลอล'"""
    out = []
    for p in re.split(r'\s*/\s*', s):
        k = p.strip('- ')
        v = STEM.get(k, k)
        if v not in out: out.append(v)
    return ' หรือ '.join(out)

FIX = [('โปรตอน หรือ โพแทสเซียม', 'โปรตอน โพแทสเซียม'), ('เบต้า ลบ หนึ่ง สาม', 'เบต้า หนึ่ง สาม'), ('หนึ่ง บี หรือ หนึ่ง ดี', 'หนึ่ง บี กับ หนึ่ง ดี'),
       ('แล้ว คู่ ', 'จึงให้คู่กับ '), ('แล้ว ต้องฉีด', 'จึงต้องฉีด'), ('เข้าได้ แล้ว แก้พิษ', 'เข้าได้ จึงใช้แก้พิษ')]
def spoken(t):
    t = strip(t)
    t = re.sub(r'(?<![A-Za-z])(-[a-z]+|[a-z]+-)(?![A-Za-z])', lambda m: ' ' + say_stem(m[1]) + ' ', t)
    r = sp(t)
    for a, b in FIX: r = r.replace(a, b)
    return r

def ph(t):
    """วลีเดียว: {แสดง=อ่าน} เมื่อต่างกัน"""
    t = strip(t).replace('{', '(').replace('}', ')').replace('|', ' ').replace(' / ', ' · ').strip()
    s = spoken(t)
    return t if s == t else '{' + re.sub(r'\s*=\s*', ' คือ ', t) + '=' + s + '}'

def line(row, *phrases):
    return f'{row}|' + ' / '.join(ph(p) if not p.startswith('@') else p.split(' ', 1)[0] + ' ' + ph(p.split(' ', 1)[1]) for p in phrases if p)

def short(t, n=60):
    t = strip(t)
    return t if len(t) <= n else re.split(r'\s+·\s+', t)[0]

L = ['# บทพากย์ Drug Stems 01–08 · สร้างจาก tools/narr_gen.py (ข้อมูลเดียวกับการ์ดในแท็บดู) · {แสดง=อ่าน}']
L += ['#start', line('-', 'สวัสดีค่ะ', 'วันนี้เราจะมาแกะชื่อยากัน'), line('-', 'ท้ายชื่อยามักมีคำลงท้ายที่เรียกว่า stem', 'บอกได้เลยว่ายาอยู่กลุ่มไหน')]
for i, c in enumerate(CH):
    L.append(line(i, f'บทที่ {int(c["no"])} {c["sh"]}', c['th']))
for li, c in enumerate(CH, 1):
    n = len(c['topics'])
    L += [f'#cover{li}', line('-', f'บทที่ {int(c["no"])}', c['sh']), line(0, f'บทนี้มี {n} ฉาก', 'ตามไปทีละ stem นะคะ')]
    for ti, tp in enumerate(c['topics']):
        key = c['id'] + 'abcdefgh'[ti]
        st = [S[s] for s in tp['st']]
        P = CHP[c['id']]['topics'][ti]
        L.append('#' + key)
        pic = [x for x in re.split(r'\s*[:·]\s*', strip(P['ix'][1])) if x][:4]
        cut = len(pic) if sum(map(len, pic)) <= 95 else len(pic) - 1      # ซับยาวเกินกล่องบนมือถือ → แยกเป็น 2 ประโยค
        L.append(line('-', 'นึกภาพแบบนี้นะคะ', *pic[:cut]))
        if pic[cut:]: L.append(line('-', *pic[cut:]))
        for i, x in enumerate(st):
            L.append(line(i, f'@{i} {x["s"]} คือ{x["per"]}', f'เป็นยากลุ่ม {x["cls"]}'))
            L.append(line(i, short(x['ms']), f'ตัวอย่างเช่น {x["ex"][0]}'))
        L.append(line(len(st), 'ระวังนะคะ', *clauses(st[0])[:2]))
L += ['#end', line('-', 'ครบแปดบทแล้วค่ะ'), line(0, 'ชื่อคล้ายกันอาจเป็นคนละยา', 'ดูจุดเชื่อมได้ในแผนที่รวม'),
      line(1, 'ต่อไปลองเป็นเภสัชหน้าร้านในแท็บ Sim', 'แล้วไปปราบบอสในแท็บ Boss นะคะ')]
L.append('\n# คำถามท้ายฉาก (สร้างจาก RQ.film)')
for k, (q, a) in RQ['film'].items():
    L += [f'#q-{k}', line('-', q), f'#a-{k}', line('-', *[p for p in re.split(r'\s+·\s+', a)][:3])]
txt = '\n'.join(L) + '\n'
if '--terms' in sys.argv:
    left = {}
    for m in re.finditer(r'=([^}]*)\}', txt):
        for w in re.findall(r'[A-Za-z][A-Za-z0-9-]*', m[1]):
            left[w] = left.get(w, 0) + 1
    for m in re.finditer(r'\|(.*)', txt):
        for w in re.findall(r'(?<![{=A-Za-z])[A-Za-z][A-Za-z0-9-]*', re.sub(r'\{[^}]*\}', '', m[1])):
            left[w] = left.get(w, 0) + 1
    print(len(left), 'คำที่ยังไม่มีคำอ่าน'); print(' '.join(f'{k}' for k, v in sorted(left.items())))
else:
    open('/home/claude/bio-cards/src/narration/drug-hub.txt', 'w').write(txt)
    print('scenes', sum(1 for l in L if l.startswith('#') and not l.startswith('# ')), 'lines', len(L))
