import time,os,hashlib
from multiprocessing import Pool
import synth_xe as S
def one(t): S.spk(t); return len(t)
if __name__=='__main__':
    from exsay_en import script
    from speech_en import mark
    T=list(dict.fromkeys(q for p in script().values() for c in p.values() for q in c))
    todo=[t for t in T if not os.path.exists('wav_xe/'+hashlib.md5((t+mark(t)).encode()).hexdigest()+'.npy')]
    print(len(T),'todo',len(todo),sum(map(len,todo)),flush=True); t0=time.time(); n=0
    if todo:
        p=Pool(2,S.init)
        for i,k in enumerate(p.imap_unordered(one,todo)):
            n+=k
            if time.time()-t0>570: break
        print('done',i+1,n,round(time.time()-t0),flush=True); p.terminate()
