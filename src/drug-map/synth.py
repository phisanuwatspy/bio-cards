"""python synth.py [pack …]  -> voice/<pack>.mp3 + cues.json  (wav ต่อวลีเก็บใน wav/ เพื่อตรวจ)"""
import sys,os,json,re,subprocess,numpy as np,lameenc
from multiprocessing import Pool
from script import P
from speech import phrases,phonemes
SR=24000; SPD,PH,SE=.9,.2,.42
AF="highpass=f=75,equalizer=f=220:t=q:w=1:g=1.5,equalizer=f=3200:t=q:w=1.2:g=1.5,deesser=i=0.3,acompressor=threshold=-20dB:ratio=2.5:attack=8:release=120:makeup=2"
os.makedirs('voice',exist_ok=True); os.makedirs('wav',exist_ok=True)
M=None
def init():
    global M
    from pythaitts.pretrained.makham.paradee_tts import MakHamTTSParadee
    M=MakHamTTSParadee(intra_op_threads=1)
    import synth_en as EN; global E; E=EN; EN.init()
def trim(x,th=.012,pad=.03):
    a=np.abs(x); i=np.where(a>th)[0]
    if not len(i): return x[:0]
    p=int(pad*SR); return x[max(0,i[0]-p):i[-1]+p]
def speak(t):
    ph=phonemes(M,t); ids=[0]+[M._vocab[c] for c in ph if c in M._vocab]+[0]
    return trim(M._session.run(None,{"input_ids":np.array([ids],np.int64),"speed":np.array([SPD],np.float32)})[0].ravel())
def rms(x):
    e=np.sqrt(np.convolve(x*x,np.ones(960)/960,'same')); return np.sqrt(np.mean(x[e>.02]**2))
def name_en(t):
    from speech_en import norm,mark
    t=norm(t).strip(' ,').replace('the combined','The combined').replace('the levon','The levon')+'.'
    if t=='5 FU.': t='Five F U.'
    ph=E.G(mark(t))[0]; ph=ph if 'T' in E.TK else ph.replace('T','ɾ'); ids=[E.TK[c] for c in ph if c in E.TK]
    x=E.S.run(None,{'tokens':np.array([[0]+ids+[0]],np.int64),'style':E.V[len(ids)-1][None],'speed':np.array([.9],np.float32)})[0].ravel()
    return t,trim(x,.012,.04)
def sil(s): return np.zeros(int(s*SR),np.float32)
def pack(name):
    clips=[];pp={}
    for c,t in P[name].items():
        if t[0]=='*':
            tx,w=name_en(t[1:]); pp[c]=(tx,w); clips.append((c,np.concatenate([sil(.06),w*(.1/rms(w)),sil(.38)]).astype(np.float32))); continue
        out=[sil(.06)]; ps=phrases(t)
        for i,s in enumerate(ps):
            for j,p in enumerate(s):
                w=speak(p); w=w*(.1/rms(w)) if name[0]=='d' and len(w)>9600 else w; pp[f'{c}.{i}.{j}']=(p,w)
                out.append(w); out.append(sil(PH if j<len(s)-1 else SE if i<len(ps)-1 else .12))
        clips.append((c,np.concatenate(out)))
    x=np.concatenate([a for _,a in clips]).astype(np.float32)
    x=x/max(1e-6,np.abs(x).max())*.9
    r=subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-af',AF,'-f','f32le','-ar',str(SR),'-'],input=x.tobytes(),capture_output=True); assert not r.stderr,r.stderr
    y=np.frombuffer(r.stdout,np.float32).copy(); y=np.pad(y,(0,max(0,len(x)-len(y))))[:len(x)]
    e=np.sqrt(np.convolve(y*y,np.ones(960)/960,'same')); act=np.sqrt(np.mean(y[e>.02]**2)); y=y*(.11/act)   # ความดังเท่ากันทุกไฟล์
    k=np.abs(y)>.7; y[k]=np.sign(y[k])*(.7+.22*np.tanh((np.abs(y[k])-.7)/.22))
    blob=b'';cue=[];o=0
    for c,a in clips:
        z=(y[o:o+len(a)]*32767).astype(np.int16); o+=len(a)
        enc=lameenc.Encoder(); enc.set_bit_rate(40); enc.set_in_sample_rate(SR); enc.set_channels(1); enc.set_quality(2); enc.silence()
        b=bytes(enc.encode(z.tobytes())+enc.flush()); blob+=b; cue.append([c,round(len(a)/SR,2),len(b)])
    open(f'voice/{name}.mp3','wb').write(blob)
    np.savez_compressed(f'wav/{name}.npz',**{k:(np.clip(w,-1,1)*32767).astype(np.int16) for k,(p,w) in pp.items()})
    json.dump({k:p for k,(p,w) in pp.items()},open(f'wav/{name}.json','w'),ensure_ascii=False)
    return name,cue
if __name__=='__main__':
    names=sys.argv[1:] or list(P)
    cues=json.load(open('cues.json')) if os.path.exists('cues.json') else {}
    with Pool(2,init) as p:
        for i,(n,c) in enumerate(p.imap_unordered(pack,names)): cues[n]=c
    json.dump(cues,open('cues.json','w'))
    print(len(names),'packs',round(sum(x[1] for v in cues.values() for x in v)/60,1),'min',round(sum(x[2] for v in cues.values() for x in v)/1e6,1),'MB')
