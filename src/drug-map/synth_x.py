"""python synth_x.py [pack …] -> voice_x_src/xNNN.mp3 + cues_x.json"""
import sys,os,json,subprocess,hashlib,numpy as np,lameenc
from multiprocessing import Pool
import synth as Y
from synth import SR,AF,sil,rms
os.makedirs('voice_x_src',exist_ok=True); os.makedirs('wav_x',exist_ok=True)
P=None
def init():
    from pythaitts.pretrained.makham.paradee_tts import MakHamTTSParadee
    Y.M=MakHamTTSParadee(intra_op_threads=1)
    global P
    from exsay import script; P=script()
    from say import phonemes
def spk(t):
    f='wav_x/'+hashlib.md5(t.encode()).hexdigest()+'.npy'
    if os.path.exists(f):
        try: return np.load(f).astype(np.float32)/32767
        except Exception: pass
    w=Y.speak(t); np.save(f+f'.{os.getpid()}.npy',(np.clip(w,-1,1)*32767).astype(np.int16)); os.replace(f+f'.{os.getpid()}.npy',f); return w
def pack(name):
    clips=[]
    for c,its in P[name].items():
        out=[sil(.05)]
        for i,it in enumerate(its):
            for j,p in enumerate(it):
                w=spk(p); w=w*(.1/rms(w)) if len(w)>4800 else w; out+= [w,sil(.12 if j<len(it)-1 else .22 if i==0 else .36 if i<len(its)-1 else .3)]
        clips.append((c,np.concatenate(out)))
    x=np.concatenate([a for _,a in clips]).astype(np.float32); x=x/np.abs(x).max()*.9
    r=subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-af',AF,'-f','f32le','-ar',str(SR),'-'],input=x.tobytes(),capture_output=True); assert not r.stderr,r.stderr
    y=np.frombuffer(r.stdout,np.float32).copy(); y=np.pad(y,(0,max(0,len(x)-len(y))))[:len(x)]
    e=np.sqrt(np.convolve(y*y,np.ones(960)/960,'same')); y=y*(.11/np.sqrt(np.mean(y[e>.02]**2)))
    k=np.abs(y)>.7; y[k]=np.sign(y[k])*(.7+.22*np.tanh((np.abs(y[k])-.7)/.22))
    blob=b'';cue=[];o=0
    for c,a in clips:
        z=(y[o:o+len(a)]*32767).astype(np.int16); o+=len(a)
        enc=lameenc.Encoder(); enc.set_bit_rate(32); enc.set_in_sample_rate(SR); enc.set_channels(1); enc.set_quality(2); enc.silence()
        b=bytes(enc.encode(z.tobytes())+enc.flush()); blob+=b; cue.append([c,round(len(a)/SR,2),len(b)])
    open(f'voice_x_src/{name}.mp3','wb').write(blob); return name,cue
if __name__=='__main__':
    from exsay import script
    names=sys.argv[1:] or list(script()); cues=json.load(open('cues_x.json')) if os.path.exists('cues_x.json') else {}
    with Pool(2,init) as p:
        for i,(n,c) in enumerate(p.imap_unordered(pack,names)):
            cues[n]=c
            if i%20==0: print(i,round(sum(x[1] for v in cues.values() for x in v)/60,1),'min',flush=True)
    json.dump(cues,open('cues_x.json','w')); print('DONE',len(cues),round(sum(x[1] for v in cues.values() for x in v)/60,1),'min',round(sum(x[2] for v in cues.values() for x in v)/1e6,1),'MB')
