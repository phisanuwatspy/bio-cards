import sys,json,re,hashlib,numpy as np
from multiprocessing import Pool
import asr as A
def one(t):
    x=np.load('wav_x/'+hashlib.md5(t.encode()).hexdigest()+'.npy').astype(np.float32)/32767; m=int(len(x)*2/3); x=np.interp(np.arange(m)*1.5,np.arange(len(x)),x).astype(np.float32)
    s=A.R.create_stream(); s.accept_waveform(16000,np.concatenate([np.zeros(3200,np.float32),x,np.zeros(3200,np.float32)])); A.R.decode_stream(s); h=s.result.text; r=A.th(t)
    return (round(A.lcs(r,A.th(h))/max(1,len(r)),2),t,h)
if __name__=='__main__':
    from exsay import script
    T=sorted({q for p in script().values() for c in p.values() for i in c for q in i})
    with Pool(2,A.init) as p: L=sorted(p.imap_unordered(one,T,16))
    json.dump(L,open('asrx.json','w'),ensure_ascii=False); q=[x[0] for x in L]; print(len(L),np.mean(q),sum(v<.75 for v in q),sum(v<.6 for v in q))
