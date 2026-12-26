import json,os
c=json.load(open('cues_x.json')); F={}
for p in sorted(c):
    b=open(f'voice_x_src/{p}.mp3','rb').read(); assert len(b)==sum(x[2] for x in c[p]),p
    F.setdefault(int(p[1:])//2,[]).append(b)
for f,bs in F.items(): open(f'voice/x/x{f:03d}.mp3','wb').write(b''.join(bs))
print(len(F),sum(os.path.getsize(f'voice/x/x{f:03d}.mp3') for f in F)/1e6)
