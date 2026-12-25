#!/usr/bin/env python3
"""Build map/p1..p8.html (chapter TPAT1 step maps) and map/p0.html (overview) from the A&P Final 2 engine template."""
import json, re, random, os
D = os.path.dirname(__file__)
meta = json.load(open(os.path.join(D, 'out/meta.json')))
CH, S, P0, BANK = meta['CH'], meta['STEMS'], meta['P0'], meta['BANK']
TPL = open('/home/claude/ref/f2/map/p1.html').read()
random.seed(11)
J = lambda o: json.dumps(o, ensure_ascii=False)
MAPCLS = {'sartan': 'ARB · AT1 blocker', 'gatran': 'Thrombin inhibitor', 'parin': 'LMWH', 'zolamide': 'CA inhibitor', 'tinib': 'TKI', 'vudine': 'NRTI', 'lukast': 'LTRA'}

def cls_short(s):
    return MAPCLS.get(s['id']) or min([s['cls'], s['th']], key=len)
def split_lab(t):
    m = re.match(r'(.+?)\s*\((.+)\)$', t)
    return (m.group(1), m.group(2)) if m else (t, None)
def eff_short(t):
    return t.split(' · ')[0] if len(t) > 22 else t

def jsnode(i, x, y, lab, o):
    return f'  N({J(i)},{x},{y},{J(lab)},{J(o)});'
def jsedge(a, b, ty, lab, s, o=None):
    return f'  E({J(a)},{J(b)},{J(ty)},{J(lab)},{s}' + (f',{J(o)});' if o else ');')

def build_chapter(c, k):
    fns, chs = [], []
    for ti, t in enumerate(c['topics']):
        L, steps, tgt = [], [], {}
        ys = [110, 330, 540]
        for i, sid in enumerate(t['st']):
            s = S[sid]; kind, target, eff = s['tg']; y = ys[i]; st = i + 1
            L.append(jsnode(f's{i}', 150, y, s['s'], {'s': st, 'kind': 'key', 'sub': cls_short(s)}))
            tl, tsub = split_lab(target)
            if target in tgt:
                tid = tgt[target]
                L.append(jsedge(f's{i}', tid, kind, 'ยับยั้ง' if kind == 'inhib' else 'กระตุ้น', st, {'d': 300}))
                chain = [s['s'], '⊣' if kind == 'inhib' else '→', tl]
            else:
                tid = f't{i}'; tgt[target] = tid
                o = {'s': st, 'd': 200}
                if tsub: o['sub'] = tsub
                L.append(jsnode(tid, 480, y, tl, o))
                L.append(jsnode(f'f{i}', 830, y, eff_short(eff), {'s': st, 'd': 400}))
                L.append(jsedge(f's{i}', tid, kind, 'ยับยั้ง' if kind == 'inhib' else 'กระตุ้น', st, {'d': 300}))
                L.append(jsedge(tid, f'f{i}', 'cause', 'ผล', st, {'d': 500}))
                chain = [s['s'], '⊣' if kind == 'inhib' else '→', tl, '→', eff_short(eff)]
            steps.append({'t': f'{s["s"]} · {cls_short(s)}', 'p': f'{s["cls"]}: {s["ms"]} → {eff}', 'c': chain})
        fns.append(f'function b{ti+1}(){{\n' + '\n'.join(L) + '\n}')
        chs.append(f' {{tab:{J(t["t"].split(" · ")[0])},kick:{J(str(ti+1)+" · "+" ".join(S[x]["s"] for x in t["st"]))},build:b{ti+1},steps:{J(steps)}}}')
    chs.append(' {tab:"แบบฝึก TPAT1",kick:"ทบทวนทั้งบท",quiz:true,steps:[]}')
    # quiz PA: [left,right,code,why]; code 0 cause 1 part 2 inhib 3 pair 4 none
    allst = [S[x] for t in c['topics'] for x in t['st']]
    PA = []
    for s in allst[:3]:
        kind, target, eff = s['tg']; tl = split_lab(target)[0]
        PA.append([s['s'], tl, 2 if kind == 'inhib' else 0, f'{s["s"]} {"ยับยั้ง" if kind=="inhib" else "กระตุ้น"} {tl}'])
    for t in c['topics'][:2]:
        g = t['t'].split(' · ')[0]; s = S[t['st'][0]]
        PA.append([s['s'], g, 1, f'{g} มี {s["s"]} เป็นชนิดย่อย'])
    s = allst[-1]; PA.append([s['s'], s['cls'], 3, f'{s["s"]} คู่กับกลุ่ม {s["cls"]}'])
    s = allst[1]; kind, target, eff = s['tg']; tl = split_lab(target)[0]
    PA.append([tl, eff_short(eff), 0, f'{tl} ถูกปรับ → {eff_short(eff)}'])
    other = [x for x in S.values() if x['id'] not in {y['id'] for y in allst}]
    o = random.choice(other); PA.append([allst[0]['s'], split_lab(o['tg'][1])[0], 4, f'{allst[0]["s"]} ไม่ได้ออกฤทธิ์ที่ {split_lab(o["tg"][1])[0]}'])
    PB = []
    for q in [q for q in BANK[c['id']] if q['t'] == 'rec'][:5]:
        o = q['o'][:]; cor = o[0]; random.shuffle(o)
        PB.append([q['q'], o, o.index(cor), re.sub('<[^>]+>', '', q['e'])[:80]])
    meta_t = f'{c["sh"]}|eyebrow=บท {c["no"]} · {c["title"]}|h1={c["topics"][0]["ft"]} และอีก {len(c["topics"])-1} หัวข้อ'
    return fns, chs, PA, PB, c['sh'], f'บท {c["no"]} · {c["title"]}', f'{c["sh"]} เชื่อมกันอย่างไร'

def build_p0():
    fns, chs = [], []
    for ti, tb in enumerate(P0):
        L = []
        for n in tb['nodes']:
            o = {'s': n[5]}
            if n[4]: o['sub'] = n[4]
            if len(n) > 6: o['kind'] = n[6]
            L.append(jsnode(n[0], n[1], n[2], n[3], o))
        for e in tb['edges']:
            L.append(jsedge(e[0], e[1], e[2], e[3] or 'ทำให้', e[4]))
        fns.append(f'function b{ti+1}(){{\n' + '\n'.join(L) + '\n}')
        chs.append(f' {{tab:{J(tb["tab"])},kick:{J(tb["kick"])},build:b{ti+1},steps:{J(tb["steps"])}}}')
    chs.append(' {tab:"แบบฝึก TPAT1",kick:"ทบทวนข้ามบท",quiz:true,steps:[]}')
    PA = [['-tidine', '-tadine', 3, 'ชื่อคล้ายกัน H2 คู่กับ H1'], ['-conazole', 'CYP3A4', 2, 'azole ยับยั้ง CYP3A4'], ['Ritonavir', 'CYP3A4', 2, 'ritonavir ยับยั้ง CYP3A4'],
          ['-semide', 'K⁺ ต่ำ', 0, 'loop ทำ K⁺ ต่ำ'], ['-pril', 'K⁺ สูง', 0, 'ACEI ลด aldosterone'], ['-thromycin', 'QT ยาว', 0, 'macrolide ทำ QT ยาว'],
          ['-sone · -olone', 'น้ำตาลสูง', 0, 'steroid ทำน้ำตาลสูง'], ['Nystatin', 'HMG-CoA reductase', 4, 'Nystatin เป็นยาเชื้อรา ไม่เกี่ยวกับ statin']]
    PB = [['ยาใดไม่ใช่ antihistamine แม้ลงท้าย -tadine', ['Amantadine', 'Loratadine', 'Desloratadine', 'Olopatadine'], 0, 'Amantadine เป็นยาต้านไวรัส / Parkinson'],
          ['คู่ยาใดเสี่ยง myopathy จาก CYP3A4', ['Ketoconazole + Simvastatin', 'Famotidine + Loratadine', 'Metformin + Empagliflozin', 'Lidocaine + Ibuprofen'], 0, 'azole ยับยั้ง CYP3A4 → statin ค้าง'],
          ['ยาใดทำให้ K⁺ ในเลือดสูง', ['Losartan', 'Furosemide', 'Hydrochlorothiazide', 'Salmeterol'], 0, 'ARB ลด aldosterone'],
          ['Aripiprazole เป็นยากลุ่มใด', ['Atypical antipsychotic', 'Proton pump inhibitor', 'Azole antifungal', 'H2 receptor antagonist'], 0, '-piprazole ไม่ใช่ -prazole'],
          ['ยาใดช่วยขับ glucose ทางไต', ['Empagliflozin', 'Prednisolone', 'Glipizide', 'Pioglitazone'], 0, 'บล็อก SGLT2']]
    for q in PB:
        o = q[1][:]; cor = o[0]; random.shuffle(o); q[1] = o; q[2] = o.index(cor)
    return fns, chs, PA, PB, 'ภาพรวม 8 บท', 'Drug Stems · ภาพรวม 01–08', 'เส้นเชื่อมข้ามบท'

def render(fns, chs, PA, PB, title, eyebrow, h1):
    t = TPL
    a = t.index('function b1(){'); b = t.index('/* ---------- player ---------- */')
    t = t[:a] + '\n'.join(fns) + '\n\nconst CH=[\n' + ',\n'.join(chs) + '];\n\n\n' + t[b:]
    t = re.sub(r'const PA=\[.*?\];\nconst PB=\[.*?\];', lambda m: 'const PA=' + J(PA) + ';\nconst PB=' + J(PB) + ';', t, flags=re.S)
    t = t.replace('<title>Skeletal System · TPAT1 เชื่อมโยง</title>', f'<title>{title} · TPAT1 เชื่อมโยง</title>')
    t = t.replace('<p class="eyebrow">บท 26 · The Skeletal System</p>', f'<p class="eyebrow">{eyebrow}</p>')
    t = t.replace('<h1>จาก matrix ถึงธนาคาร Ca²⁺ <em>TPAT1 เชื่อมโยง</em></h1>', f'<h1>{h1} <em>TPAT1 เชื่อมโยง</em></h1>')
    t = re.sub(r'/\*META [^*]*\*/', f'/*META title={title}|eyebrow={eyebrow}|h1={h1}*/', t)
    assert 'Skeletal' not in t and 'ธนาคาร Ca' not in t, title
    return t

os.makedirs(os.path.join(D, 'site/map'), exist_ok=True)
for k, c in enumerate(CH):
    open(os.path.join(D, f'site/map/p{k+1}.html'), 'w').write(render(*build_chapter(c, k)))
open(os.path.join(D, 'site/map/p0.html'), 'w').write(render(*build_p0()))
print('maps ok')
