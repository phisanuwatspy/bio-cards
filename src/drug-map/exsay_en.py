"""exam facts (English) -> narration"""
import json,re,html
import pron_x
from entodo import split
E=json.load(open('exam-en-1.json'))
W=lambda k:r'(?<![A-Za-z0-9])'+re.escape(k)+r'(?![A-Za-z0-9])'
AB=[(k,v) for k,v in (l.split('=',1) for l in '''t½=half-life
Na⁺=sodium
K⁺=potassium
Ca²⁺=calcium
Mg²⁺=magnesium
HCO₃⁻=bicarbonate
NaHCO₃=sodium bicarbonate
MgSO₄=magnesium sulfate
Ca=calcium
Mg=magnesium
Fe=iron
Zn=zinc
Al=aluminum
Cu=copper
Cl=chlorine
BP=blood pressure
HF=heart failure
GI=GI
AF=atrial fibrillation
SU=sulfonylurea
CKD=chronic kidney disease
CNS=central nervous system
BBB=blood-brain barrier
CSF=C S F
MI=MI
VTE=V T E
ED=erectile dysfunction
TG=triglycerides
Hb=hemoglobin
Hct=hematocrit
OAB=overactive bladder
BZD=benzodiazepine
BPO=benzoyl peroxide
CAI=carbonic anhydrase inhibitor
ICS=inhaled steroid
SABA=short-acting beta agonist
LABA=long-acting beta agonist
FQ=fluoroquinolone
MTX=methotrexate
INH=isoniazid
CBZ=carbamazepine
COC=combined pill
POP=progestin-only pill
EE=ethinylestradiol
LNG=levonorgestrel
BV=bacterial vaginosis
RLS=restless legs
PD=Parkinson's
DI=diabetes insipidus
NTD=neural tube defect
F=bioavailability
Vd=volume of distribution
TI=therapeutic index
IR=immediate release
ER=extended release
SR=sustained release
XL=extended release
MR=modified release
LA=long acting
SC=subcutaneous
IN=intranasal
SL=sublingual
PPH=postpartum hemorrhage
LAST=local anesthetic systemic toxicity
RIF=rifampicin
EMB=ethambutol
PZA=pyrazinamide
TEN=toxic epidermal necrolysis
SJS=S J S
OA=osteoarthritis
RA=rheumatoid arthritis
AS=ankylosing spondylitis
UC=ulcerative colitis
HE=hepatic encephalopathy
AC=A C
NSS=normal saline
D5W=D 5 W
D50=D 50
D10=D 10
AUB=abnormal uterine bleeding
NMS=neuroleptic malignant syndrome
AUC=A U C
Pen=penicillin
gen=generation
OTC=over the counter
vit=vitamin
alfa=alpha
rec=recombinant
max=maximum
mod=moderate
topo=topoisomerase
NET=N E T
MART=MART
NASH=NASH
MASH=MASH
ALL=A L L
CAP=C A P
HOPE=HOPE
IDA=I D A
MAP=mean arterial pressure
LAR=L A R
LAI=long-acting injection
SPF=S P F
P-gp=P G P
OCT2=O C T 2
HFrEF=heart failure with reduced ejection fraction
HFpEF=heart failure with preserved ejection fraction
CrCl=creatinine clearance
ALT=A L T
NAT=N A T
PAD=P A D
GAD=G A D
PAH=P A H
WHO=W H O
PEA=P E A
ARB=A R B
IgA=I G A
PsA=psoriatic arthritis
Ib=1 B
sartan=sartan
ULN=the upper limit of normal
BAK=B A K
MET=medical expulsive therapy
RR=respiratory rate
des-CIC=des ciclesonide
MU=million units
IU=units
BPH=B P H
PCC=P C C
Ph=Philadelphia chromosome
St=Saint
C. difficile=C diff
H. pylori=H pylori
C. acnes=C acnes
S. boulardii=S boulardii
q=every'''.split('\n'))]
U=[('mmol/kg','millimoles per kilogram'),('ms','milliseconds'),('µmol/L','micromoles per liter'),('mmol/L','millimoles per liter'),('mmol/h','millimoles per hour'),('mmHg','millimeters of mercury'),('mg/dL','milligrams per deciliter'),('mg/L','milligrams per liter'),('mg/mL','milligrams per milliliter'),('IU/L','units per liter'),('mEq/kg','milliequivalents per kilogram'),('mg/m²','milligrams per square meter'),('g/m²','grams per square meter'),('g/kg','grams per kilogram'),('mg/kg','milligrams per kilogram'),('µg/kg','micrograms per kilogram'),('mL/kg','milliliters per kilogram'),('unit/kg','units per kilogram'),('unit/min','units per minute'),('U/min','units per minute'),('U','units'),('mg','milligrams'),('µg','micrograms'),('mL','milliliters'),('mEq','milliequivalents'),('mmol','millimoles'),('kg','kilograms'),('mm','millimeters'),('g','grams'),('L','liters'),('h','hours'),('min','minutes'),('wk','weeks')]
UR=re.compile(r'(?<=\d )('+'|'.join(re.escape(a) for a,_ in U)+r')(?![A-Za-z²])'); UD=dict(U)
FR=dict(OD='once daily',BID='twice daily',TID='three times daily',QID='four times daily')
RO=dict(I='1',II='2',III='3',IV='4',V='5',VII='7')
def item(t,row):
    t=html.unescape(re.sub('</?b>','',t)).replace(' · ',', ')
    t=re.sub(r'HLA-B\*15:02','HLA B fifteen oh two',t); t=t.replace('HLA-B*5801','HLA B fifty-eight oh one').replace('HLA-B*58:01','HLA B fifty-eight oh one').replace('UGT1A1*28','UGT 1 A 1 star twenty-eight')
    t=t.replace('all-trans RA','all-trans retinoic acid').replace('Prostaglandin F₂α','Prostaglandin F-2-alpha').replace('H₂RA','H2 blocker').replace('ö','o').replace('100 mg/kg/2 h','100 mg/kg over 2 hours').replace('200 mg/kg/10 h','200 mg/kg over 10 hours').replace('(mg)','in milligrams').replace(';','.')
    t=t.replace('AUC × (GFR + 25)','A U C times the sum of GFR and 25')
    t=re.sub(r'\b(HER2|KIT|Ph|ER)\+',lambda m:{'HER2':'HER 2','KIT':'kit','Ph':'Philadelphia','ER':'E R'}[m[1]]+' positive',t)
    if row==5 and '→' in t:
        a,b=re.split(r'\s*→\s*',t,maxsplit=1); a=re.sub(r'^(.*)$',r'with \1',a) if not re.match(r'(high|low|abrupt|stopping|other|another|with) ',a) else a
        b=b.replace('→','leading to'); t=f'{a}, {b}'
    t=re.sub(r'→\s*(?=[~\d]|max)',', then ',t) if row in (6,7) else t
    t=re.sub(r'\s*→\s*',', ' if row==4 else ', giving ' if row==6 else ', then ' if row==7 else ', leading to ',t)
    t=re.sub(r'\b(OD|BID|TID|QID)\s*[–/-]\s*(OD|BID|TID|QID)\b',lambda m:FR[m[1]].replace(' daily','')+' to '+FR[m[2]],t); t=re.sub(r'\b(OD|BID|TID|QID)\b',lambda m:FR[m[1]],t)
    t=re.sub(r'\bq(\d+)(?:–(\d+))?\s?(h|min)\b',lambda m:'every '+m[1]+(' to '+m[2] if m[2] else '')+(' hours' if m[3]=='h' else ' minutes'),t).replace('every 1 hours','every hour')
    t=re.sub(r'\b(NYHA|class|type|Type|bipolar|Class)\s+([IV]+)\b(?:\s*([–+,/])\s*([IV]+)\b)?',lambda m:m[1]+' '+RO.get(m[2],m[2])+({'–':' to ','+':' and '}.get(m[3],' and ')+RO.get(m[4],m[4]) if m[3] else ''),t)
    t=re.sub(r'(\d)\s?× ULN',r'\1 times the upper limit of normal',t)
    t=re.sub(r'\s*×\s*(?=\d[\d–]* (?:day|week|month|year))',' for ',t); t=re.sub(r'\s*×\s*(\d)(?= with)',r' times \1',t); t=re.sub(r'\s*×\s*(\d)\b',r', \1 doses',t)
    t=re.sub(r'\bday 1–3 or 5\b','day 1 to 3, or 5',t); t=re.sub(r'degree 2/3','degree 2 or 3',t); t=re.sub(r'180/110','180 over 110',t); t=re.sub(r'(?<![A-Z])(\d[\d.]*)/(\d[\d.]*)(?=\s|\)|$)',r'\1 and \2',t)
    t=t.replace('21/7','21 active and 7 off').replace('24/4','24 active and 4 off'); t=re.sub(r'(\d):(\d)',r'\1 to \2',t); t=re.sub(r'(?<=\d)\s*–\s*(?=\d)',' to ',t); t=re.sub(r'(?<=[a-z])\s*–\s*(?=[a-z])',' to ',t); t=t.replace('–',' ')
    t=re.sub(r'≥ ?','at least ',t); t=re.sub(r'≤ ?','up to ',t); t=t.replace('> ULN','above the upper limit of normal').replace('α₁ > β₁','α₁ more than β₁'); t=re.sub(r'(?<=h) × 72 h',' for 72 hours',t); t=re.sub(r'> ?(?=\d)','over ',t); t=re.sub(r'< ?(?=\d)','under ',t); t=t.replace('≈','about').replace('±','with or without').replace('~','about ').replace('⅔','two thirds').replace('¼','one quarter').replace(' one quarter⅓','').replace('⅓','one third').replace('↑',' increases')
    t=re.sub(r'(\d(?:[\d,.]*)) (mg|µg|g|mL|units?|mEq)/(24 h|kg/day|kg/h|kg/min|m²/day|day|dose|week|wk|month|h|min)(?![A-Za-z])',lambda m:m[1]+' '+UD.get(m[2],m[2])+' per '+{'h':'hour','wk':'week','min':'minute','24 h':'24 hours','kg/day':'kilogram per day','kg/h':'kilogram per hour','kg/min':'kilogram per minute','m²/day':'square meter per day'}.get(m[3],m[3]),t)
    t=UR.sub(lambda m:UD[m[1]],t); t=re.sub(r'(?<=kilogram)/(\d+) h(?:ours?)?',r' over \1 hours',t); t=re.sub(r'(?<=kilogram)/(day|dose|min)',lambda m:' per '+m[1].replace('min','minute'),t); t=re.sub(r'µg/kg/min','micrograms per kilogram per minute',t); t=re.sub(r'(?<=meter)/day',' per day',t); t=re.sub(r'/(day|week|month|year|dose|min)\b',lambda m:' per '+m[1].replace('min','minute'),t)
    t=re.sub(r'(?<![\d.,])1 (milligram|gram|hour|minute|week|milliliter)s\b',r'1 \1',t)
    t=re.sub(r'\bACEi\b(?= (use|or|and))','ACE inhibitor',t); t=re.sub(r'\bACEi\b','ACE inhibitors',t); t=t.replace('5α-','5 alpha '); t=re.sub(r'5-HT₃','5 H T 3',t)
    for a,b in AB: t=re.sub(W(a),b,t)
    t=re.sub(r'CYP(\d)([A-Z])(\d+)',r'CYP \1 \2 \3',t); t=re.sub(r'(?<=/)(\d)([A-Z])(\d+)',r'\1 \2 \3',t); t=re.sub(r'\bUGT(\d)([A-Z])(\d)',r'UGT \1 \2 \3',t); t=re.sub(r'\b(COX|DPP|MAO|SGLT|PDE|NK|SN|NAT|AT|GLP|BCR|Gram|GABA)(?:-(?=\d|[A-Z])|(?=\d))',r'\1 ',t)
    for a,b in (('α','alpha '),('β','beta '),('γ','gamma '),('μ','mu '),('₁','1'),('₂','2'),('₃','3')): t=t.replace(a,b)
    t=re.sub(r'(alpha|beta) -',r'\1 ',t)
    t=re.sub(r'\s*\+\s*',' plus ',t); t=re.sub(r'\s*=\s*',' equals ',t); t=re.sub(r'\s*/\s*',' or ',t); t=t.replace('“','').replace('”','')
    t=re.sub(r'\s*\(\s*',', ',t); t=re.sub(r'\s*\)',',',t); t=re.sub(r'\s*:\s*',', ',t); t=re.sub(r'\s+',' ',t); t=re.sub(r'(\s*,)+',',',t).strip(' ,')
    t=t.replace('over 1 hours','over 1 hour')
    return t[0].upper()+t[1:]
LEAD={1:'Class.',2:'Used for.',3:'Side effects.',4:'Avoid, or use with caution.',5:'Interactions.',6:'Pharmacokinetics.',7:'Dose.'}
CL={1:'c',2:'u',3:'a',4:'i',5:'x',6:'k',7:'d'}
def script(mx=300):
    P={};i=0
    for n,v in E.items():
        for e in v:
            p={}
            for r in range(1,8):
                out=[LEAD[r]]
                for x in split(e[r]):
                    s=item(x,r)+'.'
                    if len(out[-1])+len(s)>mx: out.append(s)
                    else: out[-1]+=' '+s
                p[CL[r]]=out
            P[f'x{i:03d}']=p; i+=1
    return P
