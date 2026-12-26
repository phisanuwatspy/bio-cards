"""ตัดคำประกาศตำแหน่งออกจากเสียง n-*: ไม่มีคลิป o, คลิปจุดเหลือเฉพาะคำอธิบาย (ใช้วลีที่อัดไว้แล้ว)"""
import json,re,os,numpy as np,script,synth
from collections import defaultdict
cues=json.load(open('cues.json')); keep={}
for p in [k for k in script.P if k.startswith('n-')]:
    J=json.load(open(f'wav/{p}.json')); W=np.load(f'wav/{p}.npz'); T={}
    for c in script.P[p]:
        if c=='o': continue
        s=defaultdict(list)
        for k in J:
            a,i,j=k.rsplit('.',2)
            if a==c and (c=='in' or int(i)>0): s[int(i)].append((int(j),J[k],W[k].astype(np.float32)/32767))
        T[c]=[[(x[1],x[2]) for x in sorted(s[i],key=lambda x:x[0])] for i in sorted(s)]; assert T[c],(p,c)
    if not T: cues.pop(p,None); continue
    keep[p]={c:[[t for t,_ in s] for s in v] for c,v in T.items()}
    # ป้อนวลีเดิมกลับเข้าสายประกอบเสียงเดิม
    P0=synth.P[p]; synth.P[p]={c:c for c in T}; synth.phrases=lambda t:[[(t,i,j) for j in range(len(s))] for i,s in enumerate(T[t])]
    synth.speak=lambda k:T[k[0]][k[1]][k[2]][1]; sv=synth.np.savez_compressed; dj=synth.json.dump; synth.np.savez_compressed=lambda *a,**k:None; synth.json.dump=lambda *a,**k:None
    n,c=synth.pack(p); synth.np.savez_compressed=sv; synth.json.dump=dj; synth.P[p]=P0; os.replace(f'voice/{p}.mp3',f'voice/{p}-2.mp3'); cues[p]=c
cues.pop('site',None)
if 'common' in cues: pass
json.dump(cues,open('cues.json','w')); json.dump(keep,open('keep_th.json','w'),ensure_ascii=False)
for p in list(keep)[:3]: print(p,cues[p]); 
for c,v in keep['n-heart'].items(): print(c,v)
