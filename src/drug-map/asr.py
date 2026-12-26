"""ถอดเสียงทุกวลีกลับเป็นข้อความ แล้วเทียบกับบท"""
import sys,json,glob,re,numpy as np
from multiprocessing import Pool
A='/home/claude/asr/sherpa-onnx-zipformer-thai-2024-06-20/'
R=None
def init():
    global R; import sherpa_onnx as so
    R=so.OfflineRecognizer.from_transducer(encoder=A+'encoder-epoch-12-avg-5.int8.onnx',decoder=A+'decoder-epoch-12-avg-5.onnx',joiner=A+'joiner-epoch-12-avg-5.int8.onnx',tokens=A+'tokens.txt',num_threads=1)
th=lambda t:re.sub(r'[^ก-๎]','',t).replace('ํา','ำ')
def lcs(a,b):
    d=[0]*(len(b)+1)
    for c in a:
        p=0
        for j,e in enumerate(b,1): p,d[j]=d[j],(p+1 if c==e else max(d[j],d[j-1]))
    return d[-1]
def one(n):
    z=np.load(f'wav/{n}.npz'); T=json.load(open(f'wav/{n}.json')); out=[]
    for k,t in T.items():
        x=z[k].astype(np.float32)/32768; m=int(len(x)*2/3); x=np.interp(np.arange(m)*1.5,np.arange(len(x)),x).astype(np.float32)
        s=R.create_stream(); s.accept_waveform(16000,np.concatenate([np.zeros(3200,np.float32),x,np.zeros(3200,np.float32)])); R.decode_stream(s); h=s.result.text
        r=th(t)
        if re.search('[๐-๙0-9]',h): r=re.sub('หนึ่ง|สอง|สาม|สี่|ห้า|หก|เจ็ด|แปด|เก้า|ยี่สิบ|สิบ|เอ็ด|จุด|ถึง|ร้อย|พัน','',r)
        if len(r)>=3: out.append((round(lcs(r,th(h))/len(r),2),n,k,t,h))
    return out
if __name__=='__main__':
    names=sys.argv[1:] or [f[4:-4] for f in glob.glob('wav/*.npz')]
    with Pool(2,init) as p: L=sorted(x for r in p.imap_unordered(one,names,4) for x in r)
    json.dump(L,open('asr.json','w'),ensure_ascii=False)
    q=[x[0] for x in L]; print(len(L),'วลี เฉลี่ย',round(np.mean(q),3),'<.75:',sum(v<.75 for v in q),'<.6:',sum(v<.6 for v in q))
