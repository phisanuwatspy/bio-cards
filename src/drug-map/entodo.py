import json,re,collections,html
E=json.load(open('exam-1.json')); U=collections.OrderedDict(); tot=0; noth=0
def split(s):
    s=re.sub(r'<b>.*?</b>|\([^()]*\)',lambda m:m[0].replace(' · ','‖'),s); return [x.strip().replace('‖',' · ') for x in s.split(' · ') if x.strip()]
for n,v in E.items():
    for e in v:
        for i in range(1,10):
            for p in split(e[i]):
                tot+=1
                if re.search('[ก-๛]',p): U.setdefault(p,(n,i,e[0]))
                else: noth+=1
if __name__=='__main__':
    print(tot,noth,len(U),sum(len(k) for k in U)); print(collections.Counter(v[1] for v in U.values()))
    P=collections.Counter(re.sub('</?b>','',k) for k in U); print(len(P))
