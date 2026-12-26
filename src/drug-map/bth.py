import json
c=json.load(open('cues.json'));F={}
for i in range(299):
    p=f'd{i:03d}';b=open(f'voice/{p}.mp3','rb').read();assert len(b)==sum(x[2] for x in c[p]);F.setdefault(i//3,[]).append(b)
for f,bs in F.items(): open(f'voice/th/t{f:02d}.mp3','wb').write(b''.join(bs))
