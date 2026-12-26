import json,os
c=json.load(open('cues_xe.json')); F={}
for p in sorted(c):
    b=open(f'voice_xe_src/{p}.mp3','rb').read(); assert len(b)==sum(x[2] for x in c[p]),p
    F.setdefault(int(p[1:])//5,[]).append(b)
for f,bs in F.items(): open(f'voice/xe/x{f:02d}.mp3','wb').write(b''.join(bs))
z=[os.path.getsize(f'voice/xe/x{f:02d}.mp3') for f in F]; print(len(F),sum(z)/2**20,max(z)/1e6)
