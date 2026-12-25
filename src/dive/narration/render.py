import sys,json,os,time,pathlib,warnings;sys.path.insert(0,'/home/claude/nr/src/narration');warnings.filterwarnings('ignore')
import numpy as np,lameenc
from multiprocessing import Pool
SR=24000;HEAD,TAIL,PH,LN=.25,.35,.14,.40;SPD=.98
m=None
def init():
    global m
    from pythaitts.pretrained.makham.paradee_tts import MakHamTTSParadee
    m=MakHamTTSParadee(intra_op_threads=1)
def trim(a,th=.012,pad=.03):
    i=np.flatnonzero(np.abs(a)>th);p=int(pad*SR);return a[max(0,i[0]-p):i[-1]+p] if len(i) else a
def one(it):
    from say import phonemes;from sayx import sp
    k,s=it;f=pathlib.Path('w/a')/(k.replace('/','__')+'.mp3');sil=lambda t:np.zeros(int(t*SR),np.float32)
    buf,t,L=[sil(HEAD)],HEAD,[];drop=set();bad=[]
    for li,(row,phs) in enumerate(s['l']):
        ps=[]
        for pi,cap in enumerate(phs):
            q=phonemes(m,sp(cap));
            if not q.strip():
                if ps:ps[-1][1]+=' '+cap
                continue
            drop|={c for c in q if c not in m._vocab}
            if li or pi:
                g=PH if ps else LN;buf.append(sil(g));t+=g
            ids=[0]+[m._vocab[c] for c in q if c in m._vocab]+[0]
            if len(ids)>500:bad.append((k,cap,len(ids)));ids=ids[:500]+[0]
            a=trim(m._session.run(None,{"input_ids":np.array([ids],np.int64),"speed":np.array([SPD],np.float32)})[0].ravel())
            ps.append([round(t,2),cap]);buf.append(a);t+=len(a)/SR
        if ps:L.append([row,ps[0][0],ps])
    buf.append(sil(TAIL));x=np.concatenate(buf);x=np.clip(x*min(1.6,.89/max(1e-6,np.abs(x).max())),-1,1)
    e=lameenc.Encoder();e.set_bit_rate(32);e.set_in_sample_rate(SR);e.set_channels(1);e.set_quality(2);e.silence()
    f.write_bytes(bytes(e.encode((x*32767).astype('<i2').tobytes())+e.flush()))
    rec={'d':round(len(x)/SR,2),'l':L};R={}
    for r0,st,_ in L:
        if r0 is not None:R.setdefault(r0,st)
    if s['rows']>0:
        r=[R.get(i) for i in range(s['rows'])]
        if None not in r:rec['r']=r
    return k,rec,''.join(sorted(drop)),bad
if __name__=='__main__':
    D=json.load(open('w/script.json'));os.makedirs('w/a',exist_ok=True);C=json.load(open('w/cues.json')) if os.path.exists('w/cues.json') else {}
    H=json.load(open('w/h.json')) if os.path.exists('w/h.json') else {}
    import hashlib;src=open('src/narration/sayx.py').read()
    from sayx import sp
    hs={k:hashlib.md5(json.dumps([[l[0],[(c,sp(c)) for c in l[1]]] for l in s['l']]).encode()).hexdigest() for k,s in D.items()}
    todo=[(k,s) for k,s in D.items() if H.get(k)!=hs[k]]
    if len(sys.argv)>1 and sys.argv[1]:todo=[x for x in todo if x[0] in sys.argv[1].split(',')]
    t0=time.time();lim=float(sys.argv[2]) if len(sys.argv)>2 else 560;dr=set();n=0
    with Pool(2,init) as P:
        for k,rec,d,b in P.imap_unordered(one,todo):
            C[k]=rec;H[k]=hs[k];dr|=set(d);n+=1
            if b:print(b)
            if time.time()-t0>lim:P.terminate();break
    json.dump(C,open('w/cues.json','w'),ensure_ascii=False);json.dump(H,open('w/h.json','w'))
    print(n,'/',len(todo),'นาที',round(sum(c['d'] for c in C.values())/60,1),'ใช้',round(time.time()-t0),'วิ drop',dr)
