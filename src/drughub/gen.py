#!/usr/bin/env python3
"""Generate chapter data for Drug Stems hub: dNN-1.js (CH, CXD, CRD, HLK, XK_BANK), anim-dh-1.js, mm-data-dh-1.js, cog-data-dh-1.js"""
import json, random, re, os, sys
sys.path.insert(0, os.path.dirname(__file__))
from stx import X
from chapters import CH
from extra import CASES, CXD, P0

def noparen(bank):
    """ตัวเลือกข้อสอบห้ามมีวงเล็บ (เป็นคำใบ้)"""
    def f(o):
        o = o.replace('แพ้ยา (ผื่น · anaphylaxis)', 'ผื่นแพ้ · anaphylaxis')
        return re.sub(r'\s{2,}', ' ', re.sub(r'\s*\([^)]*\)', '', o)).strip()
    for q in bank:
        q['o'] = [f(o) for o in q['o']]
        assert len(set(q['o'])) == 4, q
    return bank

OUT = os.path.join(os.path.dirname(__file__), 'out'); os.makedirs(OUT, exist_ok=True)
STEMS = {s['id']: s for s in json.load(open(os.path.join(os.path.dirname(__file__), 'stems.json')))}
for k, v in X.items(): STEMS[k].update(v)
ALL = list(STEMS.values())
J = lambda o: json.dumps(o, ensure_ascii=False, separators=(',', ':'))
random.seed(7)

def cid(c): return 'd' + c['no']
def short(t):  # first clause of a trap/adr
    return t.split(' · ')[0]
def toks(t): return {x.strip().lower() for x in re.split(r'[·,()/:]', t) if len(x.strip()) > 2}
DRUGS = None
def clean(txt, keep=None):
    """drop clauses about another named drug; strip the name when it is the asked drug"""
    global DRUGS
    if DRUGS is None: DRUGS = sorted({d for s in STEMS.values() for d in s['ex']}, key=len, reverse=True)
    out = []
    for cl in txt.split(' · '):
        m = re.match(r'([A-Z][a-z]+)(?::| )', cl) or re.search(r'\(([A-Z][a-z]+)[^)]*\)', cl)
        name = m.group(1) if m and m.group(1) in DRUGS else None
        if name and keep and name != keep: continue
        cl = re.sub(r'\s*\((?:[A-Z][a-z]+)[^)]*\)', '', cl)
        cl = re.sub(r'^[A-Z][a-z]+: ', '', cl)
        for d in DRUGS: cl = cl.replace(d + ' ', '')
        cl = cl.strip()
        if cl: out.append(cl)
    return ' · '.join(out)
QADR = {'ciclovir': 'Acyclovir', 'amivir': 'Oseltamivir', 'apine': 'Clozapine', 'tidine': 'Cimetidine', 'lukast': 'Montelukast', 'penem': 'Imipenem', 'caine': 'Bupivacaine', 'curonium': 'Atracurium', 'platin': 'Cisplatin', 'vudine': 'Zidovudine'}
def clash(a, b):
    A, B = toks(a), toks(b)
    if A & B: return True
    la, lb = a.lower(), b.lower()
    return any(x in lb for x in A) or any(x in la for x in B)

SRC = 'Drug Detective'
SUP = 'ข้อมูลเสริม'

# ---------------- exam ----------------
def opts_ok(cor, ds):
    L = [len(cor)] + [len(d) for d in ds]
    return len(set([cor] + ds)) == 4 and len(cor) <= 1.45 * max(len(d) for d in ds)

def pick_d(cands, n, avoid):
    out = []
    for c in cands:
        if c and c not in out and c not in avoid: out.append(c)
        if len(out) == n: break
    return out

GROUPS = [{'cillin','cef','penem'},{'micin','cycline'},{'olol','alol','osin'},{'azepam','barbital'},{'oxetine','triptyline'},{'peridol','apine'},{'xaban','gatran','parin'},{'profen','coxib'},{'semide','thiazide','zolamide'},{'gliptin','glutide','gli'}]
CLSCONF = [{'olol','alol'},{'osin','alol'}]
def same_grp(a, b):
    return any(a in g and b in g for g in GROUPS)
def cls_conf(a, b):
    return any(a in g and b in g for g in CLSCONF)
def stem_order(s, chstems):
    """distractor stems: confusers, then same chapter, then all"""
    o = [STEMS[x] for x in s.get('cf', []) if x in STEMS]
    o += [x for x in chstems if x['id'] != s['id']]
    rest = [x for x in ALL if x['id'] != s['id']]; random.shuffle(rest)
    o += rest
    seen = set(); res = []
    for x in o:
        if x['id'] not in seen and x['id'] != s['id']: seen.add(x['id']); res.append(x)
    return res

def bank_for(c):
    tid = {t['id']: t for t in c['topics']}
    secof = {}
    for t in c['topics']:
        for sid in t['st']: secof.setdefault(sid, t['t'])
    chstems = [STEMS[sid] for t in c['topics'] for sid in t['st']]
    seen_ids = []
    [seen_ids.append(x) for x in chstems if x not in seen_ids]; chstems = seen_ids
    pools = {'rec': [], 'ana': [], 'app': []}
    used_q = set()
    def add(t, sec, q, cor, ds, e, s):
        if q in used_q or not opts_ok(cor, ds): return False
        used_q.add(q); pools[t].append(dict(sec=sec, q=q, o=[cor] + ds, a=0, e=re.sub('<[^>]+>', '', e), s=s, t=t)); return True
    for s in chstems:
        sec = secof[s['id']]; d = stem_order(s, chstems)
        ex = s['ex']
        # a) drug -> class
        drug = ex[0]
        dc = [x for x in d if not cls_conf(x['id'], s['id'])]
        dg = [x for x in d if not same_grp(x['id'], s['id'])]
        add('rec', sec, f'{drug} เป็นยากลุ่มใด', s['cls'], pick_d([x['cls'] for x in dc], 3, [s['cls']]),
            f'{drug} มี stem <b>{s["s"]}</b> = {s["cls"]} · {s["ms"]}', f'stem {s["s"]} · {SRC}')
        # b) class -> drug
        drug2 = ex[1] if len(ex) > 1 else ex[0]
        add('rec', sec, f'ยาใดเป็นกลุ่ม {s["cls"]}', drug2, pick_d([x['ex'][min(1, len(x['ex'])-1)] for x in dc], 3, ex),
            f'{drug2} ลงท้าย/ขึ้นต้นด้วย <b>{s["s"]}</b> · ตัวเลือกอื่นเป็นคนละ stem', f'stem {s["s"]} · {SRC}')
        # c) MOA (from ms)
        cand = [x['ms'] for x in dg if not clash(x['ms'], s['ms'])]
        add('rec', sec, f'ยากลุ่ม {s["s"]} ออกฤทธิ์อย่างไร', s['ms'], pick_d(cand, 3, [s['ms']]),
            f'{s["s"]} = {s["cls"]} · {s["moa"]}', f'stem {s["s"]} · {SRC}')
        # d) ADR
        cand = [clean(x['adr']) for x in dg if not clash(x['adr'], s['adr'])]
        ad = QADR.get(s['id'], ex[-1])
        add('rec', sec, f'ข้อใดเป็น ADR ที่ต้องระวังของ {ad}', clean(s['adr'], ad), pick_d(cand, 3, [clean(s['adr'], ad)]),
            f'{ad} ({s["cls"]}) · ADR: {s["adr"]}', f'stem {s["s"]} · {SUP}')
        # e) use (app)
        cand = [clean(x['use']) for x in dg if not clash(x['use'], s['use'])]
        ud = next((x for x in ex if x in s['use']), drug)
        uc = clean(s['use'], ud)
        add('app', sec, f'ข้อใดเป็นข้อบ่งใช้ของ {ud}', uc, pick_d(cand, 3, [uc]),
            f'{ud} ({s["cls"]}) ใช้: {s["use"]}', f'stem {s["s"]} · {SUP}')
        # f) novel name (ana)
        for nv in s['nov'][:1]:
            add('ana', sec, f'ยาชื่อ {nv} ที่ไม่เคยเห็น น่าจะเป็นยากลุ่มใด (อ่านจาก stem)', s['cls'], pick_d([x['cls'] for x in dc], 3, [s['cls']]),
                f'{nv} มี stem <b>{s["s"]}</b> → {s["cls"]}', f'stem {s["s"]} · {SUP}')
        # g) target -> stem (ana)
        kind, tgt, eff = s['tg']
        verb = 'ยับยั้ง/บล็อก' if kind == 'inhib' else 'กระตุ้น/เสริม'
        add('ana', sec, f'ยาที่{verb} {tgt} จนเกิดผล "{eff}" น่าจะมี stem ใด', s['s'], pick_d([x['s'] for x in dg if x['tg'][1] != tgt], 3, [s['s']]),
            f'{s["s"]} = {s["cls"]} · {s["ms"]}', f'stem {s["s"]} · {SUP}')
    for (tp, q, o, e) in CASES[c['id']]:
        add('app', tid[tp]['t'], q, o[0], o[1:], e, f'เคสหน้าร้าน · {SUP}')
    # select 40: all case items (6) + app extra to ~7, ana 7, rec rest
    random.shuffle(pools['ana']); random.shuffle(pools['rec'])
    cases = [q for q in pools['app'] if q['s'].startswith('เคส')]
    uses = [q for q in pools['app'] if not q['s'].startswith('เคส')]; random.shuffle(uses)
    sel = cases + uses[:1] + pools['ana'][:7]
    # rec: round-robin by stem to cover all
    rec = pools['rec']; need = 40 - len(sel)
    bystem = {}
    for q in rec: bystem.setdefault(q['s'], []).append(q)
    order = list(bystem.values()); i = 0; picked = []
    while len(picked) < need and any(order):
        g = order[i % len(order)]
        if g: picked.append(g.pop(0))
        i += 1
        if i > 1000: break
    sel += picked
    left = [q for q in pools['ana'] + uses + rec if q not in sel]
    sel += left[:max(0, 40 - len(sel))]
    # keep topic order for sections
    secs = [t['t'] for t in c['topics']]
    sel.sort(key=lambda q: secs.index(q['sec']))
    return sel, pools

# ---------------- explore topics ----------------
def topic_blocks(c, t):
    st = [STEMS[s] for s in t['st']]
    b = []
    b.append(dict(k='tap', t='แตะ stem ดูว่าเป็นยาอะไร', s=[[s['s'], f'<b>{s["cls"]}</b> · {s["th"]}<br>MOA: {s["moa"]}<br>ตัวอย่าง: {", ".join(s["ex"])}' + (f'<br>จำง่าย: {s["hook"]}' if s.get('hook') else '')] for s in st]))
    if t.get('sort'): b.append(dict(k='sort', t=t['sortT'], s=t['sort']))
    cats = list(st)
    if len(cats) < 2:
        for x in st[0].get('cf', []):
            if len(cats) >= 3: break
            if x in STEMS: cats.append(STEMS[x])
    items = []
    for s in cats:
        for d in s['ex'][:3]: items.append([d, s['id'], f'มี {s["s"]} → {s["cls"]}'])
    random.shuffle(items)
    b.append(dict(k='cls', t='ชื่อยานี้อยู่กลุ่มไหน', c=[[s['id'], f'{s["s"]} · {s["cls"]}'] for s in cats], s=items))
    b.append(dict(k='tbl', t=f'ตารางเทียบ (ใช้รักษา · ADR = {SUP})', h=['Stem', 'กลไก', 'ใช้รักษา', 'ADR / ระวัง'], r=[[s['s'], s['ms'], s['use'], s['adr']] for s in st]))
    b.append(dict(k='warn', b=' · '.join(f'<b>{s["s"]}</b>: {s["trap"]}' for s in st)))
    b.append(dict(k='an', t='จำง่าย ๆ', b=t['an']))
    return dict(id=t['id'], t=t['t'], src='ที่มา: ' + SRC + ' · stem ' + ' '.join(s['s'] for s in st), ix=t['ix'], b=b)

def lessons(c, bank):
    L = []
    for t in c['topics']:
        st = [STEMS[s] for s in t['st']]
        pts = []
        for s in st:
            pts.append(f'{s["s"]} = <b>{s["cls"]}</b> ({s["th"]}) · {s["moa"]}')
            pts.append(f'ตัวอย่าง: {", ".join(s["ex"])} · ใช้: {s["use"]} · ADR: <b>{s["adr"]}</b> <span class="muted">({SUP})</span>')
            if s.get('hook'): pts.append(f'จำง่าย: {s["hook"]}')
            pts.append(f'⚠ {s["trap"]}')
        qs = [q for q in bank if q['sec'] == t['t'] and q['t'] == 'rec'][:2]
        L.append(dict(t=t['t'], s='stem ' + ' '.join(s['s'] for s in st), pts=pts,
                      q=[dict(q=q['q'], o=q['o'], a=0, e=re.sub('<[^>]+>', '', q['e'])) for q in qs],
                      an=dict(t='นึกภาพแบบนี้', b=t['ix'][1] + '<br>' + t['an'])))
    return L

def cram(c):
    G = []
    for t in c['topics']:
        it = []
        for sid in t['st']:
            s = STEMS[sid]
            it.append(['n', s['s'], f'<b>{s["cls"]}</b> · {s["th"]}', 'stem'])
            it.append(['m', f'{s["s"]} ออกฤทธิ์', s['ms'].replace('→', '→ <b>', 1) + ('</b>' if '→' in s['ms'] else ''), ''])
            it.append(['d', f'{s["s"]} ใช้ · ADR', f'ใช้ <b>{short(s["use"])}</b> · ADR <b>{short(s["adr"])}</b>', ''])
        G.append(dict(t=t['t'].split(' · ')[0], i=it))
    hooks = [['c', STEMS[s]['s'], STEMS[s]['hook'], ''] for t in c['topics'] for s in t['st'] if STEMS[s].get('hook')][:6]
    if hooks: G.append(dict(t='จำง่าย · เทียบกัน', i=hooks))
    traps = [['x', STEMS[s]['s'], short(STEMS[s]['trap']), ''] for t in c['topics'] for s in t['st']][:6]
    G.append(dict(t='จุดหลอก', i=traps))
    return dict(g=G)

def hlk(c):
    en = []
    for t in c['topics']:
        for sid in t['st']:
            s = STEMS[sid]; en += [s['cls'], s['tg'][1]]
    en = sorted({e for e in en if len(e) > 3}, key=len, reverse=True)
    return dict(en=en, th=[])

# ---------------- mind map / cog ----------------
def mm(c):
    b = []
    for t in c['topics']:
        g = []
        for sid in t['st']:
            s = STEMS[sid]
            g.append([f'{s["s"]} · {s["cls"]}', [['Class', s['th']], ['MOA', s['ms']], ['ตัวอย่าง', ', '.join(s['ex'][:3])], ['ใช้', s['use']], ['ADR', s['adr']], ['ระวัง', short(s['trap'])]]])
        b.append([t['t'], 'stem ' + ' '.join(STEMS[s]['s'] for s in t['st']), g])
    return dict(root=c['title'], b=b)

def cog(c):
    places = []
    for t in c['topics']:
        ic, pl, role = t['cog']
        places.append([ic, pl, role, [[f'{STEMS[s]["ex"][0]} ({STEMS[s]["s"]})', STEMS[s]['per'], STEMS[s]['ms']] for s in t['st']]])
    world = dict(t='world', n=f'เมืองยา บท {c["no"]}', s=SRC + ' + ' + SUP,
                 why='กลไกยามองไม่เห็น จึงให้ตัวละครแสดงแทนยาแต่ละ stem', setting=f'เมืองที่ยาแต่ละ stem มีบทบาทของตัวเอง · {c["title"]}', places=places)
    allst = [STEMS[s] for t in c['topics'] for s in t['st']]
    pick = allst[:4] if len(allst) <= 4 else [allst[i] for i in sorted(random.sample(range(len(allst)), 4))]
    canvas = dict(t='canvas', n=f'เทียบ 4 stem ของบท {c["no"]}', s=SRC + ' + ' + SUP,
                  why='วางของที่ต้องเทียบไว้คนละมุมของหน้า สมองจำตำแหน่งได้ดีกว่ารายการยาว',
                  q=[[[s['s'], s['ms']] for s in pick], [[s['s'], short(s['use'])] for s in pick], [[s['s'], short(s['trap'])] for s in pick], [[s['s'], short(s['adr'])] for s in pick]])
    # palace from a topic with a sort sequence
    tps = [t for t in c['topics'] if t.get('sort')]
    sc = [world, canvas]
    if False:
        t = tps[0]; icons = ['door', 'road', 'gate', 'station', 'flag', 'home']
        sc.append(dict(t='palace', n=t['sortT'], s=SRC + ' + ' + SUP, why='ลำดับขั้นจำง่ายเมื่อเดินผ่านเป็นจุด ๆ', intro=f'เดินตาม{t["ft"]}ทีละจุด',
                       stops=[[icons[i % len(icons)], f'จุดที่ {i+1}', x, x] for i, x in enumerate(t['sort'])]))
    return sc

# ---------------- animation specs ----------------
def anim(c):
    out = []
    for t in c['topics']:
        a = t['anim']
        dr = [dict(n=d['n'], s=STEMS[d['s']]['s'], at=[list(x) for x in d['at']], k=d['k'], c=d['c'], fx=STEMS[d['s']]['tg'][2], cls=STEMS[d['s']]['cls']) for d in a['dr']]
        out.append(dict(tp=t['id'], t=t['ft'], nodes=a['nodes'], links=a['links'], el=a['el'], intro=a['intro'], end=a['end'], ctl=a.get('ctl', 0), dr=dr))
    return out

def main():
    allb = {}; anims = {}; MM = {}; COG = {}
    for c in CH:
        i = cid(c)
        bank, pools = bank_for(c); noparen(bank)
        allb[i] = bank
        topics = [topic_blocks(c, t) for t in c['topics']]
        chd = dict(id=i, no=c['no'], title=c['title'], sub=c['sub'], labTitle=c['title'] + ' · แกะ stem ถึงกลไก',
                   labSub='เลือกหัวข้อด้านบน แต่ละหัวข้อมีแอนิเมชันกลไก ของให้แตะ จัดกลุ่ม และเรียงลำดับ · เนื้อหาหลักจาก Drug Detective ส่วนข้อบ่งใช้และ ADR เป็นข้อมูลเสริม',
                   topics=topics, lessons=lessons(c, bank))
        cx = CXD[c['id']]
        js = ['/* Drug Stems hub · บท ' + c['no'] + ' · ' + c['title'] + ' (generated by gen.py) */',
              'window.CH=' + J(chd) + ';',
              'window.CXD=window.CXD||{};CXD.' + i + '=' + J(cx) + ';',
              'window.CRD=window.CRD||{};CRD.' + i + '=' + J(cram(c)) + ';',
              'window.HLK=' + J(hlk(c)) + ';',
              'window.XK_BANK=' + J(bank) + ';']
        open(os.path.join(OUT, i + '-1.js'), 'w').write('\n'.join(js) + '\n')
        anims[i] = anim(c); MM[i] = mm(c); COG[i] = cog(c)
        cnt = {}
        for q in bank: cnt[q['t']] = cnt.get(q['t'], 0) + 1
        print(i, len(bank), cnt, {k: len(v) for k, v in pools.items()})
    builder = open(os.path.join(os.path.dirname(__file__), 'anim_builder.js')).read()
    open(os.path.join(OUT, 'anim-dh-1.js'), 'w').write('/* Drug Stems hub · Explore animations (spec → scene) */\n' + builder.replace('/*SPECS*/', J(anims)))
    open(os.path.join(OUT, 'mm-data-dh-1.js'), 'w').write('/* Mind map data · Drug Stems 01–08 */\nwindow.MM=window.MM||{};\n' + '\n'.join(f'MM.{k}={J(v)};' for k, v in MM.items()) + '\n')
    open(os.path.join(OUT, 'cog-data-dh-1.js'), 'w').write('/* Cognitive-map scenes · Drug Stems 01–08 */\nwindow.COG=window.COG||{};\n' + '\n'.join(f'COG.{k}={J(v)};' for k, v in COG.items()) + '\n')
    json.dump(dict(CH=[dict(id=cid(c), **{k: c[k] for k in ('no', 'c', 'e', 'sh', 'th', 'title', 'sub', 'boss')}, topics=[dict(id=t['id'], t=t['t'], ft=t['ft'], fs=t['fs'], st=t['st'], sort=t.get('sort'), sortT=t.get('sortT')) for t in c['topics']]) for c in CH],
                   STEMS=STEMS, CASES=CASES, P0=P0, BANK=allb), open(os.path.join(OUT, 'meta.json'), 'w'), ensure_ascii=False)

if __name__ == '__main__': main()
