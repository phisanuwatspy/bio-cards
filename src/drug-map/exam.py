import json,re
DC=json.load(open('dc.json')); T=json.load(open('texts.json'))['drugs']
nm=lambda s:re.sub(r'[^a-z0-9]','',s.lower()); A={nm(n):n for n in T}
CAT=dict(c01='MSK',c02='INF',c03='PSY',c04='END',c05='RESP',c06='CVS',c07='GI',c08='REPRO',c09='STEROID',c10='NEURO',c11='EYE',c12='EM',c13='URO',c14='NUT',c15='DERM',c16='ONC')
M={('c07','erythromycin'):'Erythromycin',('c08','medroxyprogesterone'):'Medroxyprogesterone',('c08','coc'):'Combined OC',('c11','fq_drops'):'Fluoroquinolone drops',('c11','ketorolac_drops'):'Ketorolac drops',('c12','atropine_iv'):'Atropine',('c12','ethanol_c'):'Ethanol',('c12','salbutamol'):'Salbutamol',('c12','hydrocortisone'):'Hydrocortisone',('c13','desmopressin'):'Desmopressin',('c13','nac_bladder'):'NAC bladder',('c15','tacrolimus_oint'):'Tacrolimus oint.',('c15','keto_top'):'Ketoconazole',('c11','erythro_oint'):'Erythromycin oint.'}
E={}; notes=[]
for k,v in DC.items():
    seen={}
    for d in v['l']:
        n=M.get((k,d['k'])) or A[nm(d['n'])]
        if n in seen: 
            alt={'Levonorgestrel':'LNG emergency pill','Tamsulosin':'Tamsulosin (stone)'}[n]; notes.append((k,d['k'],d['n'],alt,seen[n]))
            n=alt
        seen[n]=d['k']
        if CAT[k] not in T[n]['cats']: notes.append(('CAT?',n,CAT[k],T[n]['cats'],d['k']))
        E.setdefault(n,[]).append([CAT[k]]+[d[x].replace('  ',' ') for x in ('c','u','a','ci','x','pk','d','nm','b')])
for e in E['Finasteride']: e[6]=e[6].replace('t½ 5–6 h','t½ 5–6 h (ผู้สูงอายุ ~8 h)')
import html
for v in E.values():
    for e in v:
        for i in range(1,10): e[i]=re.sub(r'&lt;(/?)b&gt;',r'<\1b>',html.escape(html.unescape(re.sub(r'</?(?!b>)[a-z]+[^>]*>','',e[i])),quote=False)).strip(' ·')
        assert all(e[1:]),(e,)
json.dump(E,open('exam-1.json','w'),ensure_ascii=False,separators=(',',':'))
if __name__=='__main__':
    print(len(E),[n for n in T if n not in E]); print(notes)
    print({n:(T[n]['cats'],[e[0] for e in E[n]]) for n in E if set(T[n]['cats'])!=set(e[0] for e in E[n])})
    print(sum(e[i].count('<b>')!=e[i].count('</b>') for v in E.values() for e in v for i in range(1,10)))
