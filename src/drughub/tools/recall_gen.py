"""สร้าง site/recall-dh-1.js (window.RQ) จากข้อมูลแอนิเมชัน ฉากในแท็บดู และ Sim
anim.<บท>.<หัวข้อ>[ขั้นที่กำลังจะเปิด] = [คำถาม,[ถูก,ลวง,ลวง]] หรือ {q,tap,of,a}
film.<ฉาก> = [คำถาม, เฉลย] · sim.<บท-sim> = {q,o,m,e}"""
import json, re, random, sys, os
sys.path.insert(0, '/home/claude/dh')
D = '/home/claude/dh/'
random.seed(26)
A = open(D + 'out/anim-dh-1.js').read()
SPECS = json.loads(A[A.index('const SPECS=') + 12:A.index(';\nconst COL')])
meta = json.load(open(D + 'out/meta.json')); CH, S = meta['CH'], meta['STEMS']
t = open(D + 'site/sim.html').read(); SD = json.JSONDecoder().raw_decode(t[t.index('const SD=') + 9:])[0]
strip = lambda x: re.sub(r'<[^>]+>', '', x)
warn = []

def pos_sel(sp, a):
    k, i = a
    if k == 'n': return f'#n{i}'
    return f'#e{i}' if sp['el'][i] else f'#a{i}'

def pos_name(sp, a):
    k, i = a
    if k == 'n':
        n = sp['nodes'][i]; return n[0] + (f' ({n[1]})' if n[1] else '')
    if sp['el'][i]: return f'ขั้น {sp["el"][i]} ({sp["nodes"][i][0]} → {sp["nodes"][i+1][0]})'
    return f'ลูกศร {sp["nodes"][i][0]} → {sp["nodes"][i+1][0]}'

TOK = lambda x: {t.strip() for t in re.split(r'[·,+]', strip(x)) if t.strip()}
def pick(right, pool, n=2):
    pool = [p for p in dict.fromkeys(pool) if p and p != right and right not in p and p not in right and not (TOK(p) & TOK(right))]
    random.shuffle(pool)
    pool.sort(key=lambda p: abs(len(p) - len(right)) > max(8, len(right) * .45))   # ยาวใกล้เคียงก่อน
    return pool[:n]
SID = {v['s']: k for k, v in S.items()}
CLSCONF = [{'olol', 'alol'}, {'osin', 'alol'}]
GROUPS = [{'cillin','cef','penem'},{'micin','cycline'},{'olol','alol','osin'},{'azepam','barbital'},{'oxetine','triptyline'},{'peridol','apine'},{'xaban','gatran','parin'},{'profen','coxib'},{'semide','thiazide','zolamide'},{'gliptin','glutide','gli'}]
same = lambda a, b: any(SID.get(a) in g and SID.get(b) in g for g in GROUPS)
conf = lambda a, b: any(SID.get(a) in g and SID.get(b) in g for g in CLSCONF)

ANIM = {}
for cid, specs in SPECS.items():
    allfx = [d['fx'] for sp in specs for d in sp['dr']]
    alldr = [d for sp in specs for d in sp['dr']]
    for sp in specs:
        Q = {}; D_ = sp['dr']
        targets = [tuple(map(tuple, d['at'])) for d in D_]
        used = set(pos_sel(sp, a) for d in D_ for a in d['at'])
        of = [f'#n{i}' for i in range(len(sp['nodes']))] + sorted(s for s in used if not s.startswith('#n'))
        for j, d in enumerate(D_):
            prev = set(targets[j - 1]) if j else set()
            T = [tuple(a) for a in d['at']]; new = [a for a in T if a not in prev]
            nm = f'<b>{d["n"]}</b> ({d["s"]})'
            if len(T) == 1 and new:
                Q[j + 1] = {'q': f'{nm} ออกฤทธิ์ที่จุดไหน · แตะในภาพ', 'tap': pos_sel(sp, T[0]), 'of': of, 'a': pos_name(sp, T[0])}
            elif len(T) > 1 and len(new) == 1 and len(prev & set(T)) == len(T) - 1:
                old = ' และ '.join(pos_name(sp, a).split(' (')[0] for a in T if a != new[0])
                Q[j + 1] = {'q': f'{nm} ออกฤทธิ์ที่ {old} และอีกหนึ่งจุด · แตะจุดนั้นในภาพ', 'tap': pos_sel(sp, new[0]), 'of': of, 'a': pos_name(sp, new[0])}
            else:
                w = pick(d['fx'], [x['fx'] for x in D_ + alldr if not same(x['s'], d['s'])])
                if len(w) < 2: warn.append((cid, sp['tp'], j, 'fx')); continue
                Q[j + 1] = [f'{nm} ทำให้เกิดผลอะไร', [d['fx']] + w]
        # ขั้นสุดท้าย: จับคู่ stem กับกลุ่มยา
        last = len(D_) + 1
        x = D_[len(D_) // 2]
        wrong = []
        for y in D_ + [z for s2 in specs for z in s2['dr']]:
            if y['s'] != x['s'] and y['cls'] != x['cls'] and not conf(x['s'], y['s']):
                cand = f'{x["s"]} → {y["cls"]}'
                if cand not in wrong: wrong.append(cand)
        random.shuffle(wrong)
        Q[last] = ['ข้อใดจับคู่ stem กับกลุ่มยาได้ถูก', [f'{x["s"]} → {x["cls"]}'] + wrong[:2]]
        ANIM.setdefault(cid, {})[sp['tp']] = Q

# ฉากในแท็บดู: หนึ่งคำถามต่อฉาก (ตรงกับลำดับหัวข้อ)
FILM = {}
for c in CH:
    for ti, tp in enumerate(c['topics']):
        key = c['id'] + 'abcdefgh'[ti]
        st = [S[s] for s in tp['st']]
        x = st[ti % len(st)]
        FILM[key] = [f'ยาที่มี stem {x["s"]} อยู่กลุ่มไหน และออกฤทธิ์อย่างไร', f'{x["cls"]} · {strip(x["ms"])}']

# Sim: ทายก่อนว่ายาตัวไหนไม่เกี่ยวกับสายแรก แล้วภารกิจที่ 2 (หายาหลอก) เป็นคนเฉลย
SIM = {}
for cid, d in SD.items():
    t0 = d['topics'][0]; dec = d['decoy'][0]
    real = [x['n'] for x in t0['dr']][:2]
    SIM[f'{cid}-tgt'] = {'q': f'ในสาย {t0["t"]} มียาหลอกปนอยู่ 1 ตัว คิดว่าตัวไหน', 'o': [dec['n']] + real, 'm': 1,
                         'e': f'{dec["n"]} มี {dec["s"]} เป็น {dec["cls"]} จึงไม่ได้ออกฤทธิ์ในสาย {t0["t"]}'}

RQ = {'anim': ANIM, 'film': FILM, 'sim': SIM}
js = ('/* คำถามดึงความจำ · Drug Stems · ตัวเลือกแรก = คำตอบที่ถูก (สลับตอนแสดง) · สร้างจาก tools/recall_gen.py\n'
      '   anim.<บท>.<หัวข้อ>[ขั้นที่กำลังจะเปิด] · film.<ฉาก> = [คำถาม, เฉลย] · sim.<บท-sim> = {q,o,m,e} */\n'
      'window.RQ=' + json.dumps(RQ, ensure_ascii=False, separators=(',', ':')) + ';\n')
open(D + 'site/recall-dh-1.js', 'w').write(js)
json.dump(RQ, open(D + 'out/rq.json', 'w'), ensure_ascii=False, indent=1)
n = sum(len(q) for c in ANIM.values() for q in c.values())
taps = sum(isinstance(v, dict) for c in ANIM.values() for q in c.values() for v in q.values())
print('anim', n, 'tap', taps, 'film', len(FILM), 'sim', len(SIM), 'warn', warn)
