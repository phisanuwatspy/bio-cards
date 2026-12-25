#!/usr/bin/env python3
from traps import clauses
import json, re, os
D = os.path.dirname(__file__)
meta = json.load(open(os.path.join(D, 'out/meta.json'))); CH, S = meta['CH'], meta['STEMS']
t = open('/home/claude/ref/f2/watch.html').read()
J = lambda o: json.dumps(o, ensure_ascii=False)
a = t.index('/* ================= 26 Skeletal')
b = t.index('/* ---------- app embed: one lecture only ---------- */')
BR = ['Y', 'RD', 'PK', 'OR', 'GR', 'BL', 'PU', 'TE', 'GR']
RC = ['GR', 'BL', 'RD', 'Y']
HERO = ['cap', 'tab', 'ab', 'blob']
L = ['/* ================= Drug Stems scenes (generated) ================= */']
SC = ['L.start']; CHN = ['เริ่ม']; LEC = [[0]]
k = 0
for li, c in enumerate(CH):
    col = BR[li % len(BR)]
    tps = c['topics']; half = (len(tps) + 1) // 2
    groups = [tps[:half], tps[half:]]
    ids = []
    for gi, g in enumerate(groups):
        chn = 2 * li + 1 + gi
        CHN.append(' · '.join(x['t'].split(' · ')[0] for x in g))
        for x in g:
            x_i = tps.index(x)
            k += 1; name = f"L.{c['id']}{'abcdefgh'[x_i]}"
            rows = [[f'{S[s]["s"]} = {S[s]["per"]}', S[s]['cls'], RC[i % 4]] for i, s in enumerate(x['st'])]
            facts = [[S[s]['s'], f'{S[s]["cls"]} · {S[s]["ms"]} · ตัวอย่าง {S[s]["ex"][0]}'] for s in x['st']]
            facts.append(['ระวัง', ' · '.join(clauses(S[x['st'][0]]))])
            hk = HERO[k % 4]
            hero = f"hero('{hk}',{col},200,270,1,{{m:'grin'}})" if hk != 'blob' else f"hero('blob',{col})"
            L.append(f"{name}=rowsS({{ch:{chn},tag:{J(c['no']+' · '+x['t'].split(' · ')[0])},color:{col},seed:{k*7},title:{J(x['ft'])},sub:{J(x['fs'])},hero:{hero},"
                     f"facts:{J(facts)},rows:[{','.join('['+J(r[0])+','+J(r[1])+','+r[2]+']' for r in rows)}],cap:{J(' · '.join(S[s]['s'] for s in x['st']))}}});")
            SC.append(name)
    LEC.append([2 * li + 1, 2 * li + 2])
CHN.append('จบ'); LEC.append([2 * len(CH) + 1]); SC.append('L.end')
endch = 2 * len(CH) + 1
facts0 = J([[c['no'], c['sh'] + ' · ' + c['th']] for c in CH])
L.append(f"""/* ---------- start / end ---------- */
L.start={{ch:0,tag:'เริ่มต้น',color:Y,dur:8500,title:'Drug Stems',sub:'แกะชื่อยา 8 บท · หนังสั้นตัวละคร',
facts:{facts0},
svg(){{return `${{ambient(1)}}<text class="big" x="400" y="180" text-anchor="middle" style="font-family:var(--display);font-size:80px;font-weight:700;fill:${{Y}}">DRUG STEMS</text><g class="st">${{tx(400,230,'อ่านท้ายชื่อยา รู้กลไก',26,'middle',W,600)}}${{tx(400,262,'กด 🔊 เปิดเสียงบรรยาย · หรือดูต่อไปเรื่อย ๆ',16,'middle',MU,400)}}</g>${{P(150,385,`<g transform="scale(.7)">${{capsule(RD,W,{{m:'grin'}})}}</g>`,'cv')}}${{P(330,390,`<g transform="scale(.7)">${{tablet(Y,'',{{m:'grin'}})}}</g>`,'cv')}}${{P(510,388,`<g transform="scale(.7)">${{antibody(BL,0,{{m:'grin'}})}}</g>`,'cv')}}${{P(680,385,`<g transform="scale(.7)">${{capsule(GR,W,{{m:'grin'}})}}</g>`,'cv')}}`}},
play(H){{H.pop('.big',200);H.fade('.st',800);H.pop('.cv',900,{{st:220}});H.hop('.cv',2200,3)}}}};
L.end={{ch:{endch},tag:'จบ',color:Y,dur:9000,title:'ครบ 8 บท',sub:'ไปลอง Sim และสู้ Boss ต่อ',
facts:[['เชื่อมกัน','ชื่อคล้ายคนละยา · CYP3A4 และ QT · K⁺ Ca²⁺ น้ำตาล ดูได้ในแผนที่รวม'],['ต่อไป','แท็บ Sim ลองเป็นเภสัชหน้าร้าน · แท็บ Boss ตอบให้ถูกเพื่อปราบบอส']],
svg(){{return `${{ambient(99)}}<text class="big" x="400" y="210" text-anchor="middle" style="font-family:var(--display);font-size:96px;font-weight:700;fill:${{Y}}">THE END</text>${{P(220,385,`<g transform="scale(.75)">${{capsule(RD,W,{{m:'grin'}})}}</g>`,'cv')}}${{P(400,388,`<g transform="scale(.75)">${{tablet(Y,'',{{m:'grin'}})}}</g>`,'cv')}}${{P(580,385,`<g transform="scale(.75)">${{antibody(BL,0,{{m:'grin'}})}}</g>`,'cv')}}`}},
play(H){{H.pop('.big',200);H.pop('.cv',700,{{st:200}});H.hop('.cv',1400,3)}}}};

for(const k in L)L[k].key=k;
const SC=[{','.join(SC)}];
const CHN={J(CHN)};
const CHF=CHN;
const LEC={J(LEC)};
const LN={J(['เริ่ม'] + [c['no'] for c in CH] + ['จบ'])};
const LS={J([''] + [c['sh'] for c in CH] + [''])};
const LT={J([''] + [c['title'] for c in CH] + [''])};
const LC=['#ffcf4a','#ff6b6b','#ff7eb6','#ff9f43','#3ddc97','#5aa9ff','#c86bff','#7ad7f0','#3ddc97','#ffcf4a'];
""")
# keep the cover-card generator block from the template (between "const lecOf" and app embed)
cov = t[t.index('const lecOf='):b]
out = t[:a] + '\n'.join(L) + '\n' + cov + t[b:]
out = out.replace('<title>A&amp;P Final 2 · ดู</title>', '<title>Drug Stems · ดู</title>')
out = out.replace('<script src="recall-f2-1.js"></script><script src="narr-f2-3.js"></script>', '<script src="recall-dh-1.js"></script><script src="narr-dh-1.js"></script>')
assert 'narr-dh-1.js' in out
for bad in ('A&P', 'Body Builders', 'BODY BUILDERS', 'e26a', 'Skeletal'):
    assert bad not in out[a:a + 200000], bad
open(os.path.join(D, 'site/watch.html'), 'w').write(out)
print('watch ok', len(SC), 'scenes')
