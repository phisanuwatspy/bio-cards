import sys,os,json,subprocess,numpy as np,lameenc,hashlib
from multiprocessing import Pool
import synth_en as Y
from synth_en import SR,AF,sil
from speech_en import mark
os.makedirs('voice_xe_src',exist_ok=True); os.makedirs('wav_xe',exist_ok=True)
P=None
def init():
    global P; from exsay_en import script; P=script(); Y.init()
def spk(t):
    f='wav_xe/'+hashlib.md5((t+mark(t)).encode()).hexdigest()+'.npy'
    if os.path.exists(f): return np.load(f).astype(np.float32)/32767
    w=Y.speak(t); g=f+f'.{os.getpid()}.npy'; np.save(g,(np.clip(w,-1,1)*32767).astype(np.int16)); os.replace(g,f); return w
def pack(name):
    clips=[]
    for c,qs in P[name].items():
        out=[sil(.05)]
        for i,q in enumerate(qs): out+=[spk(q),sil(.3)]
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
    open(f'voice_xe_src/{name}.mp3','wb').write(blob); return name,cue
if __name__=='__main__':
    from exsay_en import script
    names=sys.argv[1:] or list(script()); cues=json.load(open('cues_xe.json')) if os.path.exists('cues_xe.json') else {}
    with Pool(2,init) as p:
        for i,(n,c) in enumerate(p.imap_unordered(pack,names)):
            cues[n]=c
            if i%20==0: print(i,round(sum(x[1] for v in cues.values() for x in v)/60,1),'min',flush=True)
    json.dump(cues,open('cues_xe.json','w')); print('DONE',len(cues),round(sum(x[1] for v in cues.values() for x in v)/60,1),'min',round(sum(x[2] for v in cues.values() for x in v)/1e6,1),'MB')
