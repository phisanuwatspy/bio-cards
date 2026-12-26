import sys,json,re,os,hashlib,difflib,time,numpy as np
from multiprocessing import Pool
import asr_en as A
from speech_en import mark
def one(t):
    x=np.load('wav_xe/'+hashlib.md5((t+mark(t)).encode()).hexdigest()+'.npy').astype(np.float32)/32767; m=int(len(x)*2/3); x=np.interp(np.arange(m)*1.5,np.arange(len(x)),x).astype(np.float32)
    s=A.R.create_stream(); s.accept_waveform(16000,np.concatenate([np.zeros(3200,np.float32),x,np.zeros(3200,np.float32)])); A.R.decode_stream(s); h=s.result.text
    return (round(difflib.SequenceMatcher(None,A.nm(t),A.nm(h),autojunk=False).ratio(),2),t,h)
if __name__=='__main__':
    import exsay_en
    T=list(dict.fromkeys(q for p in exsay_en.script().values() for c in p.values() for q in c)); D=json.load(open('asrxe.json')) if os.path.exists('asrxe.json') else {}
    t0=time.time()
    with Pool(2,A.init) as p:
        for r in p.imap_unordered(one,[t for t in T if t not in D]):
            D[r[1]]=[r[0],r[2]]
            if time.time()-t0>570: break
    json.dump(D,open('asrxe.json','w')); q=[v[0] for v in D.values()]; print(len(T),len(D),np.mean(q),sum(v<.8 for v in q))
