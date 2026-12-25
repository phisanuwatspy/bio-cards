import json,re,random,os
random.seed(5)
meta=json.load(open('out/meta.json'));CH,S,CASES=meta['CH'],meta['STEMS'],meta['CASES']
import importlib,sys;sys.path.insert(0,'.')
from chapters import CH as CHP
J=lambda o:json.dumps(o,ensure_ascii=False)
R='/home/claude/ref/f2/'
ACC=J({c['id']:c['c'] for c in CH})
# ---- sim data
SD={}
for c,cp in zip(CH,CHP):
  tops=[]
  for t in cp['topics']:
    a=t['anim']
    tops.append(dict(t=t['t'].split(' · ')[0],nodes=a['nodes'],links=a['links'],el=a['el'],dr=[dict(n=d['n'],s=S[d['s']]['s'],at=[list(x) for x in d['at']],k=d['k'],fx=S[d['s']]['tg'][2],cls=S[d['s']]['cls']) for d in a['dr']]))
  mine={s for t in cp['topics'] for s in t['st']}
  others=[s for s in S.values() if s['id'] not in mine];random.shuffle(others)
  dec=[dict(n=s['ex'][0],s=s['s'],cls=s['cls']) for s in others[:4]]
  tid={t['id']:t['t'] for t in cp['topics']}
  cs=[dict(q=q,o=o,e=e,sec=tid[tp]) for tp,q,o,e in CASES[cp['id']]]
  SHORT={'kiren':'Renin inhibitor','sartan':'ARB','zolamide':'CA inhibitor','statin':'Statin','parin':'LMWH','xaban':'Factor Xa inhibitor','gatran':'Thrombin inhibitor','teplase':'tPA · ละลายลิ่ม','glutide':'GLP-1 agonist','prazole':'PPI','tidine':'H2 blocker','tropium':'Antimuscarinic สูด','lukast':'LTRA','ciclovir':'Anti-herpes','amivir':'Neuraminidase inh.','vudine':'NRTI','navir':'HIV protease inh.','bendazole':'Anthelmintic','triptyline':'TCA','peridol':'Antipsychotic รุ่นแรก','apine':'Antipsychotic รุ่นสอง','stigmine':'AChE inhibitor','coxib':'COX-2 inhibitor','curonium':'NMB','tecan':'Topo I inhibitor','tinib':'TKI','alol':'α1 + β blocker','dipine':'CCB (DHP)','afil':'PDE5 inhibitor','semide':'Loop diuretic','thiazide':'Thiazide','profen':'NSAID (ไม่เลือก)','glitazone':'PPAR-γ agonist','fibrate':'Fibrate','grel':'P2Y12 inhibitor','sone':'Corticosteroid','dronate':'Bisphosphonate'}
  GC=['#2F62AE','#0F766E','#6B4FA0','#9A5B12','#2E7D4F','#B03A6A','#3D5A80','#B0364A','#5B6B1E','#8A4B9A','#1F7A6E']
  cls=[]
  for t_ in cp['topics']:
    for sid in t_['st']:
      s=S[sid];cls.append(dict(s=s['s'],cls=s['cls'],th=s['th'],short=SHORT.get(sid,s['cls']),ms=s['ms'],tg=s['tg'],m=s['m'],pre=bool(s.get('pre')),ex=s['ex'],nov=s['nov'],trap=s['trap'].split(' · ')[0],col=GC[len(cls)%len(GC)]))
  SD[c['id']]=dict(no=c['no'],topics=tops,decoy=dec,cases=cs,classes=cls)
t=open(R+'sim.html').read()
a=t.index('/* ================= SIMS ================= */');b=t.index('/* ================= shell ================= */')
body=open('sim_body.js').read().replace('/*SIMDATA*/',J(SD))
t=t[:a]+body+'\n'+t[b:]
CSS='''.qs-q,.qs-a{position:relative;min-height:inherit;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:50px 18px 20px;color:#fff;text-align:center}
.qs-q span{font-size:clamp(70px,16vw,120px);font-weight:700;color:rgba(255,255,255,.22);line-height:1}.qs-q small{color:#aeb4da;font-size:15px}
.qs-a{background:radial-gradient(120% 120% at 50% 0%,rgba(255,255,255,.06),transparent)}.qs-a.ok{box-shadow:inset 0 0 0 4px rgba(61,220,151,.6)}.qs-a.bad{box-shadow:inset 0 0 0 4px rgba(255,107,107,.6)}
.qs-h{font-weight:700;font-size:16px}.qs-a.ok .qs-h{color:#3DDC97}.qs-a.bad .qs-h{color:#FF8C8C}.qs-h em{font-style:normal;font-weight:500;font-size:12px;color:#FFD36A;margin-left:6px}
.qs-n{font-size:clamp(26px,5vw,40px);font-weight:700;line-height:1.15;word-break:break-word}.qs-n mark{background:none;color:#FFD36A;text-decoration:underline 3px;text-underline-offset:5px}
.qs-c{font-size:clamp(15px,2.4vw,18px)}.qs-c b{color:#FFD36A}.qs-c span{color:#cdd3f5}
.qs-ch{display:flex;align-items:center;justify-content:center;gap:8px;flex-wrap:wrap;max-width:100%}.qs-ch.v{flex-direction:column;gap:4px}
.qs-b{background:#1f2a5c;border:2px solid #8f9bd8;border-radius:12px;padding:6px 12px;font-size:14px;font-weight:600;max-width:100%;overflow-wrap:break-word}.qs-b.k{background:#FFD36A;color:#141a36;border-color:#FFD36A}.qs-b.e{border-color:#3DDC97}
.qs-ch i{font-style:normal;font-weight:700;font-size:18px;color:#cdd3f5}.qs-ch i.inh{color:#FF8C8C}.qs-ch.v i{transform:rotate(90deg)}
.qs-m{font-size:14px;color:#cdd3f5;max-width:560px}
.qs-name{text-align:center;font-size:clamp(30px,6vw,46px);font-weight:700;margin:14px 0 12px;line-height:1.15;word-break:break-word}
.qs-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(185px,1fr));gap:8px}
.qs-btn{display:flex;align-items:center;gap:10px;min-height:52px;padding:8px 12px;border:1.5px solid var(--line);border-radius:14px;background:var(--surface);font:inherit;font-size:15px;font-weight:600;color:var(--ink);text-align:left;cursor:pointer;transition:transform .12s var(--ease),border-color .15s}
.qs-btn:hover:not(:disabled){border-color:var(--c)}.qs-btn:active{transform:scale(.97)}
.qs-btn b{flex:0 0 30px;height:30px;border-radius:9px;background:var(--c);color:#fff;display:flex;align-items:center;justify-content:center;font-size:14px}
.qs-btn span{min-width:0;overflow-wrap:break-word;hyphens:auto;line-height:1.25}.qs-btn.r{border-color:var(--ok);background:var(--okBg)}.qs-btn.w{border-color:var(--bad);background:var(--badBg)}.qs-btn:disabled{cursor:default}
.qs-st{text-align:center;color:var(--muted);margin:12px 0 4px;display:flex;gap:8px;align-items:center;justify-content:center;flex-wrap:wrap}.qs-st b{color:var(--ink)}
@media (max-width:520px){.qs-grid{grid-template-columns:1fr 1fr}.qs-btn{font-size:14px}}
'''
t=t.replace('</style>',CSS+'</style>',1)
t=t.replace('<title>A&amp;P Final 2 · Sim Lab</title>','<title>Drug Stems · Sim Lab</title>')
t=t.replace('const CID=(q.get("c")||"c26").toLowerCase();','const CID=(q.get("c")||"d01").toLowerCase();')
t=re.sub(r'const ACC=\{c26:[^}]*\};','const ACC='+ACC+';',t)
t=t.replace('const sims=SIMS[CID]||SIMS.c26;','const sims=SIMS[CID]||SIMS.d01;')
t=re.sub(r'const TT=\{c26:[^}]*\};','const TT='+J({c['id']:f"บท {c['no']} · {c['sh']}" for c in CH})+';',t)
t=re.sub(r'<span class="ver" id="ver">[^<]*</span>','<span class="ver" id="ver">__VER__</span>',t)
t=t.replace('"ap2-','"dh-')
t=t.replace('<script src="recall-f2-1.js"></script>','<script src="recall-dh-1.js"></script>')
assert t.count('((window.RQ||{}).sim||{})[curSim.id]')==2
t=t.replace('((window.RQ||{}).sim||{})[curSim.id]','(((window.RQ||{}).sim||{})[CID+"-"+curSim.id]||((window.RQ||{}).sim||{})[curSim.id])')
for bad in ['c26','ap2','A&amp;P','สไลด์','f2-']:
  if bad in t: print('sim leftover',bad,[m.start() for m in re.finditer(bad,t)][:5])
open('site/sim.html','w').write(t)
# ---- boss
t=open(R+'boss.html').read()
m=re.search(r'const BOSS=\{\n(.*?)\}\};\n',t,re.S);lines=(m.group(1)+'}').split('\n')
svgs={}
for ln in lines:
  k=re.match(r'\s*(c\d\d):',ln).group(1);svgs[k]=re.search(r'svg:`(.*)`\}',ln).group(1)
base=['c28','c29','c26','c27','c28','c27','c26','c29']
orig={'c26':['#fff6e2','#d9c08e','#b8975e'],'c27':['#2C9D8A','#7ad7c8','#9ae6d8'],'c28':['#e46a7b','#9e2f43'],'c29':['#a83a6c']}
def recol(svg,b,col):
  for i,h in enumerate(orig[b]):
    svg=svg.replace(h,col[min(i,len(col)-1)])
  return svg
PAL={'d01':['#e46a7b','#9e2f43'],'d02':['#a83a6c'],'d03':['#fff1d6','#e0b45c','#a8792a'],'d04':['#2C9D8A','#7ad7c8','#9ae6d8'],'d05':['#6a9be4','#2f5fae'],'d06':['#8a6cc8','#b9a2ea','#d3c4f5'],'d07':['#dfe7f3','#8ea6c8','#5f7aa0'],'d08':['#3d9a62']}
B=[]
for c,cp,bb in zip(CH,CHP,base):
  B.append(f' {c["id"]}:{{n:{J(cp["boss"][0])},t:{J(cp["boss"][1])},svg:`{recol(svgs[bb],bb,PAL[c["id"]])}`}}')
t=t[:m.start()]+'const BOSS={\n'+',\n'.join(B)+'\n};\n'+t[m.end():]
t=t.replace('<title>A&amp;P Final 2 · Boss Battle</title>','<title>Drug Stems · Boss Battle</title>')
t=t.replace('CID=(q.get("c")||"c26").toLowerCase();','CID=(q.get("c")||"d01").toLowerCase();')
t=re.sub(r'const ACC=\{c26:[^}]*\};','const ACC='+ACC+';',t)
t=t.replace('const B=BOSS[CID]||BOSS.c26;','const B=BOSS[CID]||BOSS.d01;')
t=re.sub(r'<span class="ver">[^<]*</span>','<span class="ver">__VER__</span>',t)
t=t.replace('"ap2-','"dh-')
for bad in ['c26','ap2','A&amp;P','สไลด์','f2-']:
  if bad in t: print('boss leftover',bad,[t[m.start()-40:m.start()+40] for m in re.finditer(bad,t)][:3])
open('site/boss.html','w').write(t)
print('ok')
