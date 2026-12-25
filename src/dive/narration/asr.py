import sys,re,json,subprocess,time,collections;sys.path.insert(0,'src/narration')
import numpy as np,sherpa_onnx as so
from sayx import sp
from multiprocessing import Pool
A='/tmp/asr/sherpa-onnx-zipformer-thai-2024-06-20/'
C=json.load(open('w/cues.json'))
def lcs(a,b):
    d=[0]*(len(b)+1)
    for c in a:
        p=0
        for j,e in enumerate(b,1):p,d[j]=d[j],(p+1 if c==e else max(d[j],d[j-1]))
    return d[-1]
th=lambda t:re.sub(r'[^ก-๎]','',t).replace('ํา','ำ').replace('์','').replace('็','')
r=None
def init():
    global r
    r=so.OfflineRecognizer.from_transducer(encoder=A+'encoder-epoch-12-avg-5.int8.onnx',decoder=A+'decoder-epoch-12-avg-5.onnx',joiner=A+'joiner-epoch-12-avg-5.int8.onnx',tokens=A+'tokens.txt',num_threads=1)
def one(k):
    x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i','w/a/'+k.replace('/','__')+'.mp3','-ar','16000','-ac','1','-f','f32le','-'],capture_output=True).stdout,np.float32)
    P=[p for l in C[k]['l'] for p in l[2]];o=[]
    for i,(t,cap) in enumerate(P):
        e=P[i+1][0] if i+1<len(P) else C[k]['d'];s=r.create_stream();s.accept_waveform(16000,np.concatenate([np.zeros(3200,np.float32),x[int((t-.05)*16000):int(e*16000)],np.zeros(3200,np.float32)]));r.decode_stream(s)
        ref=th(sp(cap));h=th(s.result.text)
        if len(ref)>=4:o.append((round(lcs(ref,h)/len(ref),2),k,cap,sp(cap),s.result.text))
    return o
if __name__=='__main__':
    K=sorted(C)[::int(sys.argv[1])];t=time.time();O=[]
    with Pool(2,init) as p:
        for o in p.imap_unordered(one,K):
            O+=o
            if time.time()-t>float(sys.argv[2]):p.terminate();break
    json.dump(O,open('w/asr.json','w'),ensure_ascii=False)
    q=[o[0] for o in O];print(len(K),'ฉาก',len(O),'วลี เฉลี่ย',round(sum(q)/len(q),3),'ต่ำกว่า .75:',sum(v<.75 for v in q),'ต่ำกว่า .5:',sum(v<.5 for v in q),round(time.time()-t))
    for v in sorted(O)[:70]:print(v[0],v[1],'|',v[3],'|',v[4])
