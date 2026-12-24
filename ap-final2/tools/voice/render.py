"""อัดเสียงพากย์จากบท -> voice/<scene>.mp3 + ไฟล์คิว NARR
  python render.py script_x.py APP_DIR narr-x-1.js            ทุกฉาก
  python render.py script_x.py APP_DIR narr-x-1.js --only e30a,e31b   อัดใหม่เฉพาะฉาก
  python render.py script_x.py --check                         หาศัพท์ที่ยังไม่มีใน lexicon.py (ไม่อัด)"""
import sys,re,os,json,subprocess,importlib.util,warnings;warnings.filterwarnings('ignore')
import numpy as np,soundfile as sf
from lexicon import LEX
from pythaitts.pretrained.fastthaig2p.kokoro import ipa_to_kokoro
from pythaitts.pretrained.makham.paradee_tts import MakHamTTSParadee
SR=24000;GAP,LINE,HEAD=.26,.55,.25
TONE={'0':'→','1':'↓','2':'↘','3':'↑','4':'↗'};ONS=[('ch','ʨʰ'),('kh','kʰ'),('ph','pʰ'),('th','tʰ'),('ng','ŋ'),('c','ʨ'),("'",'ʔ'),('y','j')]
VOW={'aa':'aː','ii':'iː','uu':'uː','ee':'eː','EE':'ɛː','oo':'oː','OO':'ɔː','AA':'ɤː','UU':'ɯː','E':'ɛ','O':'ɔ','A':'ɤ','U':'ɯ'}
def syl(s):
    t=s[-1] if s[-1] in TONE else '0';b=s.rstrip('01234')
    m=re.match(r"^((?:ch|kh|ph|th|ng|[ckptbdfshmnrlwy'])*?)(aa|ii|uu|ee|EE|oo|OO|AA|UU|ia|ua|a|i|u|e|E|o|O|A|U)(ng|[ptkmnwyfsl]*)$",b);assert m,'พยางค์ผิดรูป: '+s
    o,v,c=m.groups()
    for a,z in ONS:o=o.replace(a,z)
    return o+VOW.get(v,v)+c.replace('ng','ŋ').replace('y','j')+TONE[t]
PH={k:' '.join('.'.join(syl(x) for x in w.split('.')) for w in v[1].split()) for k,v in LEX.items()}
KEYS=sorted(LEX,key=len,reverse=True);end=lambda k:'(?![A-Za-z])' if k[0].isascii() else ''
RX=re.compile('|'.join(re.escape(k)+end(k) for k in KEYS))
par=MakHamTTSParadee();g=par._g2p;V=par._vocab
disp=lambda t:re.sub(r'\{([^=]*)=[^}]*\}',r'\1',t).strip()
_rep='เล็ก|บาง|นาน|ขั้น|ต่าง|เรื่อย|ค่อย|ใกล้|ช้า|จริง|มาก|น้อย|เร็ว|ง่าย|สั้น|ยาว|หลาย|อื่น|พวก|ซ้ำ'
spoken=lambda t:re.sub('('+_rep+r') ?ๆ',r'\1\1',re.sub(r'\{[^=]*=([^}]*)\}',r'\1',t))
def phon(t):
    out=[];p=0
    for m in RX.finditer(t):
        if t[p:m.start()].strip():out.append(ipa_to_kokoro(g.convert(t[p:m.start()])))
        out.append(PH[m.group()]);p=m.end()
    if t[p:].strip():out.append(ipa_to_kokoro(g.convert(t[p:])))
    return ' '.join(out)
def trim(x):
    e=np.sqrt(np.convolve(x**2,np.ones(240)/240,'same'));q=np.where(e>.008)[0]
    a=max(0,q[0]-720);y=x[a:min(len(x),q[-1]+2160)].copy();y[:288]*=np.linspace(0,1,288);y[-1200:]*=np.linspace(1,0,1200);return y
def say(t,sp):
    ids=[0]+[V[c] for c in phon(spoken(t)) if c in V]+[0]
    return trim(par._session.run(None,{'input_ids':np.array([ids],dtype=np.int64),'speed':np.array([sp],dtype=np.float32)})[0][0])
def check(S):
    bad={}
    for k,L in S.items():
        for f,t in L:
            r=RX.sub(' ',spoken(t).replace('|',' '))
            for w in re.findall(r'[A-Za-z0-9][A-Za-z0-9\-\']*|[^\sก-๙A-Za-z0-9,.\-]',r):bad.setdefault(w,k)
            for w in g._tokenizer.tokenize(re.sub(r'[^ก-๙ ]',' ',r)):
                if w.strip() and w not in g._ipa:bad.setdefault(w,k)
    return bad
class ASR:
    def __init__(s):
        import sherpa_onnx as so
        A=os.environ.get('VOICE_HOME','/home/claude/tts')+'/m/sherpa-onnx-zipformer-thai-2024-06-20/'
        s.r=so.OfflineRecognizer.from_transducer(encoder=A+'encoder-epoch-12-avg-5.int8.onnx',decoder=A+'decoder-epoch-12-avg-5.onnx',joiner=A+'joiner-epoch-12-avg-5.int8.onnx',tokens=A+'tokens.txt',num_threads=2)
    def __call__(s,x):
        st=s.r.create_stream();x=np.concatenate([np.zeros(4800),x,np.zeros(4800)]);st.accept_waveform(16000,np.interp(np.arange(0,len(x),1.5),np.arange(len(x)),x).astype(np.float32));s.r.decode_stream(st);return st.result.text
_n=lambda t:re.sub(r'[^ก-๙]','',t).replace('ํา','ำ')
def cer(a,b):
    a,b=_n(a),_n(b);d=list(range(len(b)+1))
    for i,c in enumerate(a,1):
        p,d[0]=d[0],i
        for j,e in enumerate(b,1):p,d[j]=d[j],min(d[j]+1,d[j-1]+1,p+(c!=e))
    return d[-1]/max(1,len(a))
AF="highpass=f=75,equalizer=f=220:t=q:w=1:g=1.5,equalizer=f=3200:t=q:w=1.2:g=1.5,deesser=i=0.25,acompressor=threshold=-20dB:ratio=2.2:attack=8:release=140:makeup=2,loudnorm=I=-16:TP=-1.5:LRA=7,aresample=24000"
def main():
    sp=importlib.util.spec_from_file_location('scr',sys.argv[1]);M=importlib.util.module_from_spec(sp);sp.loader.exec_module(M);S=M.S;ROWS=getattr(M,'ROWS',{})
    bad=check(S)
    if '--check' in sys.argv:print('ต้องเพิ่มใน lexicon.py หรือเขียน {แสดง=อ่าน}:',bad or 'ไม่มี');return
    if any(re.search('[A-Za-z0-9]',w) for w in bad):sys.exit('ยังมีศัพท์ไม่มีคำอ่าน: '+str(bad))
    app,js=sys.argv[2],os.path.join(sys.argv[2],sys.argv[3]);only=sys.argv[sys.argv.index('--only')+1].split(',') if '--only' in sys.argv else list(S)
    old={}
    if os.path.exists(js):old=json.loads(re.search(r'window\.NARR=(\{.*\});',open(js).read(),re.S).group(1))
    os.makedirs(app+'/voice',exist_ok=True);asr=ASR();C={};errs=[];warn=[]
    for key,L in S.items():
        if key not in only and key in old:C[key]=old[key];continue
        buf=[np.zeros(int(HEAD*SR))];t=HEAD;lines=[]
        for f,txt in L:
            P=[]
            for j,q in enumerate(txt.split('|')):
                ref=RX.sub(lambda m:LEX[m.group()][0],spoken(q));best=None
                for s in (.88,.93,.84):
                    x=say(q,s);h=asr(x);e=cer(ref,h)
                    if best is None or e<best[0]-.03:best=(e,x,h)
                    if e<=.12:break
                e,x,h=best;errs.append(e)
                if e>.25:warn.append((round(e,2),key,ref.strip(),h))
                if j:buf.append(np.zeros(int(GAP*SR)));t+=GAP
                P.append([round(t,2),disp(q)]);buf.append(x);t+=len(x)/SR
            lines.append([f,P[0][0],P]);buf.append(np.zeros(int(LINE*SR)));t+=LINE
        y=np.concatenate(buf).astype(np.float32);sf.write('/tmp/_v.wav',y,SR)
        subprocess.run(['ffmpeg','-v','error','-y','-i','/tmp/_v.wav','-af',AF,'-ac','1','-b:a','56k',f'{app}/voice/{key}.mp3'],check=True)
        C[key]={'d':round(len(y)/SR,2),'l':lines}
        if key in ROWS:
            r=[]
            for z in ROWS[key]:
                pp=lines[int(z)][2];a=pp[min(round((z-int(z))*10),len(pp)-1)][0]
                while a in r:a=round(a+.7,2)
                r.append(a)
            C[key]['r']=r
    open(js,'w').write('/* บทพากย์ · NARR.<scene>={d:วินาที, l:[[แถวการ์ด|null, เริ่ม, [[เริ่ม, ข้อความ],…]],…], r:[เวลาที่แถวในภาพโผล่]} · เสียง voice/<scene>.mp3 · สร้างด้วย render.py */\nwindow.NARR={\n'+',\n'.join(json.dumps(k)+':'+json.dumps(v,ensure_ascii=False,separators=(',',':')) for k,v in C.items())+'\n};\n')
    print('ฉาก',len(C),'· รวม',round(sum(v['d'] for v in C.values())),'วินาที · CER',round(float(np.mean(errs)),3) if errs else '-')
    print('ฟังไม่ตรง (เลขไทย/อารบิกไม่นับ):');[print(' ',w) for w in warn]
main()
