import sys,json,glob,re,numpy as np,difflib
from multiprocessing import Pool
A='/home/claude/tts/pk/sherpa-onnx-nemo-parakeet-tdt-0.6b-v2-int8/'
R=None;import os;FILT=os.environ.get('FILT','')
def init():
    global R; import sherpa_onnx as so
    R=so.OfflineRecognizer.from_transducer(encoder=A+'encoder.int8.onnx',decoder=A+'decoder.int8.onnx',joiner=A+'joiner.int8.onnx',tokens=A+'tokens.txt',num_threads=1,model_type='nemo_transducer')
nm=lambda t:re.sub(r'[^a-z0-9]','',t.lower())
def one(n):
    out=[]
    F=re.compile(FILT) if FILT else None
    for k,(t,f) in json.load(open(f'wav_en/{n}.json')).items():
        if F and not F.search(t): continue
        x=np.load(f).astype(np.float32)/32768; m=int(len(x)*2/3); x=np.interp(np.arange(m)*1.5,np.arange(len(x)),x).astype(np.float32)
        s=R.create_stream(); s.accept_waveform(16000,np.concatenate([np.zeros(3200,np.float32),x,np.zeros(3200,np.float32)])); R.decode_stream(s); h=s.result.text
        a,b=nm(t),nm(h); out.append((round(difflib.SequenceMatcher(None,a,b,autojunk=False).ratio(),2),n,k,t,h))
    return out
if __name__=='__main__':
    names=sys.argv[1:] or [f[7:-5] for f in glob.glob('wav_en/*.json')]
    init(); L=sorted(x for n in names for x in one(n))
    json.dump(L,open('asr_en.json','w')); q=[x[0] for x in L]; print(len(L),'clips mean',round(np.mean(q),3),'<.85:',sum(v<.85 for v in q))
