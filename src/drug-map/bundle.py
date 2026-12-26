import json,os,glob
c=json.load(open('cues_en.json')); os.makedirs('voice/en',exist_ok=True); F={}
for p in sorted(c):
    b=open(f'voice_en_src/{p}.mp3','rb').read(); assert len(b)==sum(x[2] for x in c[p]),p
    f='e%02d'%(int(p[1:])//3) if p[0]=='d' and p[1].isdigit() else p
    F.setdefault(f,[]).append(b)
for f,bs in F.items(): open(f'voice/en/{f}.mp3','wb').write(b''.join(bs))
print(len(F),'files',round(sum(len(b) for v in F.values() for b in v)/1e6,1),'MB')
