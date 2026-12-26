"""python synth_en.py [pack …] -> voice_en_src/<pack>.mp3 + cues_en.json"""
import sys,os,json,re,subprocess,hashlib,warnings,numpy as np,lameenc
warnings.filterwarnings('ignore')
from multiprocessing import Pool
from script_en import P
from speech_en import chunks,mark
SR=24000;SPD=.97;K='/home/claude/tts/k1/kokoro-multi-lang-v1_0/'
AF="highpass=f=70,acompressor=threshold=-20dB:ratio=2:attack=8:release=140:makeup=1.5"
os.makedirs('voice_en_src',exist_ok=True); os.makedirs('wav_en',exist_ok=True)
def init():
    global S,V,TK,G
    import onnxruntime as ort,espeakng_loader
    from phonemizer.backend.espeak.wrapper import EspeakWrapper
    EspeakWrapper.set_library(espeakng_loader.get_library_path()); EspeakWrapper.data_path=espeakng_loader.get_data_path()
    from misaki import en,espeak
    G=en.G2P(trf=False,british=False,fallback=espeak.EspeakFallback(british=False))
    o=ort.SessionOptions(); o.intra_op_num_threads=1; S=ort.InferenceSession(K+'model.onnx',o)
    V=np.fromfile(K+'voices.bin',np.float32).reshape(54,510,256)[3]
    TK={}
    for l in open(K+'tokens.txt',encoding='utf8').read().split('\n'):
        if l: a,b=l.rsplit(' ',1); TK[a]=int(b)
def speak(t):
    ph=G(mark(t))[0].replace('T','ɾ') if 'T' not in TK else G(mark(t))[0]
    miss={c for c in ph if c not in TK}
    if miss: print('MISS',miss,t[:60],flush=True)
    ids=[TK[c] for c in ph if c in TK][:509]
    x=S.run(None,{'tokens':np.array([[0]+ids+[0]],np.int64),'style':V[len(ids)-1][None],'speed':np.array([SPD],np.float32)})[0].ravel()
    a=np.abs(x);i=np.where(a>.012)[0]; return x[max(0,i[0]-900):i[-1]+1500]
sil=lambda s:np.zeros(int(s*SR),np.float32)
def pack(name):
    clips=[];pp={}
    for c,t in P[name].items():
        out=[sil(.04)]
        for i,s in enumerate(chunks(t)):
            f='wav_en/'+hashlib.md5((s+mark(s)+str(SPD)).encode()).hexdigest()+'.npy'
            if os.path.exists(f): w=np.load(f).astype(np.float32)/32768
            else: w=speak(s); np.save(f,(np.clip(w,-1,1)*32767).astype(np.int16))
            pp[f'{c}.{i}']=(s,f)
            if i: out.append(sil(.32))
            out.append(w)
        out.append(sil(.1)); clips.append((c,np.concatenate(out)))
    x=np.concatenate([a for _,a in clips]); x=x/np.abs(x).max()*.9
    r=subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-af',AF,'-f','f32le','-ar',str(SR),'-'],input=x.astype(np.float32).tobytes(),capture_output=True); assert not r.stderr,r.stderr
    y=np.frombuffer(r.stdout,np.float32).copy(); y=np.pad(y,(0,max(0,len(x)-len(y))))[:len(x)]
    e=np.sqrt(np.convolve(y*y,np.ones(960)/960,'same')); y=y*(.11/np.sqrt(np.mean(y[e>.02]**2)))
    k=np.abs(y)>.7; y[k]=np.sign(y[k])*(.7+.22*np.tanh((np.abs(y[k])-.7)/.22))
    blob=b'';cue=[];o=0
    for c,a in clips:
        z=(y[o:o+len(a)]*32767).astype(np.int16); o+=len(a)
        enc=lameenc.Encoder(); enc.set_bit_rate(40); enc.set_in_sample_rate(SR); enc.set_channels(1); enc.set_quality(2); enc.silence()
        b=bytes(enc.encode(z.tobytes())+enc.flush()); blob+=b; cue.append([c,round(len(a)/SR,2),len(b)])
    open(f'voice_en_src/{name}.mp3','wb').write(blob)
    json.dump({k:v for k,v in pp.items()},open(f'wav_en/{name}.json','w'))
    return name,cue
if __name__=='__main__':
    names=sys.argv[1:] or list(P)
    cues=json.load(open('cues_en.json')) if os.path.exists('cues_en.json') else {}
    with Pool(2,init) as p:
        for i,(n,c) in enumerate(p.imap_unordered(pack,names)):
            cues[n]=c
            if i%40==0: print(i,flush=True)
    json.dump(cues,open('cues_en.json','w'))
    print(len(names),'packs',round(sum(x[1] for v in cues.values() for x in v)/60,1),'min',round(sum(x[2] for v in cues.values() for x in v)/1e6,1),'MB')
