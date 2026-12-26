import re,json,html
import entr
from entr import E,U,K,AUTO,LEFT,key
H={}
for f in '12345':
    for l in open(f'h{f}.txt',encoding='utf8').read().split('\n'):
        if l: i,t=l.split('|',1); assert int(i) not in H,(f,i); H[int(i)]=t
FIX=[(r'older adultsstart','older adults start'),(r'pregnancy prevention programme','pregnancy prevention program'),(r'^(\*?)high Warfarin INR(\*?)',r'\1high INR with Warfarin\2'),(r'^(\*?)high warfarin INR',r'\1high INR with warfarin'),(r'^\*high Warfarin\* INR','*high INR* with Warfarin'),(r'^Warfarin bleeds easily','Warfarin → more bleeding'),(r'blocks the effect antiplatelet','blocks the antiplatelet effect'),
 (r'^gout acute$','acute gout'),(r'^Gout acute$','acute Gout'),(r'^Gout chronic$','chronic Gout'),(r'heart failure severe$','severe heart failure'),(r'^stones uric acid$','uric acid stones'),(r'^stones Ca$','Ca stones'),(r'^asthma/COPD severe','severe asthma/COPD'),(r'^autoimmune severe$','severe autoimmune disease'),(r'^C\. difficile mild$','mild C. difficile'),(r'^aortic stenosis severe$','severe aortic stenosis'),(r'^GERD mild$','mild GERD'),(r'diarrhea mild$','diarrhea, mild'),(r'^VTE mild','mild VTE'),(r'^weight gain metabolic$','weight gain, metabolic effects'),
 (r'^UTI pregnancy ','UTI in pregnancy '),(r'^edema kidney injury$','edema, kidney injury'),(r'^TB active','active TB'),(r'^anxiety agitation$','anxiety, agitation')]
ADJ='diarrhea|nausea|vomiting|constipation|headache|dizziness|confusion|drowsiness|insomnia|psychosis|agitation|tremor|hirsutism|acne|cramps|bloating|edema|glaucoma|cataract|rash|fatigue|nightmares|urinary retention|weight gain|hair loss|dry mouth|metallic taste|seizures|ileus|palpitations|tachycardia|bradycardia|heart block|photosensitivity|bleeding|gastric ulcer|infection|rosacea|osteoporosis|fracture|hypertension|striae|hypotension|dehydration|hypoglycemia|ataxia'
OV=dict(l.split('=>') for l in '''severe asthma attack (add-on SABA)=>severe asthma attack (with a SABA)
*Septic shock* (add-on norepinephrine)=>*Septic shock* (added to norepinephrine)
add-on donepezil=>added to donepezil
add-on depression 2–5 mg=>depression add-on 2–5 mg
K⁺ add-on=>K⁺ supplements
K⁺ add-on → high K⁺=>K⁺ supplements → high K⁺
hypertension HF=>hypertension, HF
hypertension angina=>hypertension, angina
angina hypertension=>angina, hypertension
hypertension arrhythmia=>hypertension, arrhythmia
hypotension flushing=>hypotension, flushing
headache flushing=>headache, flushing
vesicant hair loss=>vesicant, hair loss
anaphylaxis severe asthma (add-on)=>anaphylaxis, severe asthma (add-on)
asthma COPD=>asthma, COPD
*pulmonary edema heart failure*=>*pulmonary edema, heart failure*
*contraindicatedchildren < 2 years*=>*contraindicated in children < 2 years*
*long termmax ~100 mg/day*=>*long term max ~100 mg/day*
scalp2 times weekly=>scalp 2 times weekly
400 mg once daily*with food*=>400 mg once daily *with food*
antacid Al/Mg → less absorbed 20%=>antacid Al/Mg → 20% less absorbed
*low Metabolic acidosis K⁺*=>*Metabolic acidosis, low K⁺*
*topiramate → stones acidosis*=>*topiramate → stones, acidosis*
*clarithromycin erythromycin → toxicity CBZ*=>*clarithromycin erythromycin → CBZ toxicity*
toxicity CCB or Mg²⁺=>CCB or Mg²⁺ toxicity
toxicity digoxin (caution)=>digoxin toxicity (caution)
CAI oral → additive effect avoid=>oral CAI → additive effect, avoid
CAI oral → avoid=>oral CAI → avoid
β-blocker oral → additive effect=>oral β-blocker → additive effect
*asthma* COPD severe=>*asthma*, severe COPD
*Pethidine → serotonin syndrome fatal*=>*Pethidine → fatal serotonin syndrome*
dyskinesia more=>more dyskinesia
*Migraine acute*=>*acute Migraine*
conjunctivitis mild=>mild conjunctivitis
Neuropathy severe=>severe Neuropathy
Heart block severe=>severe Heart block
*Eclampsia* pre-eclampsia severe=>*Eclampsia*, severe pre-eclampsia
*Azole (itraconazole) → neurotoxicity severe*=>*Azole (itraconazole) → severe neurotoxicity*
severe hypertension infants (10%)=>severe hypertension, infants (10%)
Carbamazepine → antidiuresis rises=>Carbamazepine → stronger antidiuresis
Antacid calcium → less absorbed=>Calcium antacid → less absorbed
*stones oxalate (high dose)*=>*oxalate stones (high dose)*
stones oxalate=>oxalate stones
stones calcium (caution)=>calcium stones (caution)
once daily start 1 mg=>once daily, start 1 mg
CYP3A4 inducer → metabolite more toxicity=>CYP3A4 inducer → more toxic metabolite
conditioning high dose=>high-dose conditioning
*breast cancer HER2+*=>*HER2+ breast cancer*
psoriasis scalp (gel)=>scalp psoriasis (gel)
seborrheic dermatitis scalp=>scalp seborrheic dermatitis
CKD liver injury max 25 mg=>CKD or liver disease max 25 mg
myasthenia gravis UC severe=>myasthenia gravis, severe UC
AV block level 2/3=>AV block, degree 2/3
AV block level 2/3 sick sinus=>AV block, degree 2/3, sick sinus
insulin → edema HF=>insulin → edema, HF
nephros = kidney injury (adrenal)=>nephros = kidney (adrenal)
Corticosteroid → ulcer more=>Corticosteroid → more ulcers
SSRI → GI bleeding more=>SSRI → more GI bleeding
*Type 2 diabetes first-line drug*=>*first-line for Type 2 diabetes*
*Anaphylaxis first-line drug*=>*first-line for Anaphylaxis*
women children=>women, children
LVEF < 50% heart failure=>LVEF < 50%, heart failure
nausea loss of appetite=>nausea, loss of appetite
bradycardia AV block=>bradycardia, AV block
*bradycardia AV block*=>*bradycardia, AV block*
TCA → seizures arrhythmia=>TCA → seizures, arrhythmia
GAD focal seizures=>GAD, focal seizures
constipation, nausea *black stools*=>constipation, nausea, *black stools*
constipation black stools=>constipation, black stools
renal failure (reduce dose)=>renal failure (reduce dose)
chronic QID=>chronic use QID
*Anaphylactoid* (flushing rash)=>*Anaphylactoid* (flushing, rash)
*raised intracranial pressure headache* (toxicity)=>*raised intracranial pressure, headache* (toxicity)
confusion (older adults renal impairment)=>confusion (older adults, renal impairment)
*confusion* (older adults renal impairment)=>*confusion* (older adults, renal impairment)
ketoconazole → high steroid=>ketoconazole → high steroid levels
Ketoconazole → high steroid=>Ketoconazole → high steroid levels
ritonavir → high steroid=>ritonavir → high steroid levels'''.split('\n'))
def tidy(t):
    t=OV.get(t,t); t=re.sub(r'\bstart (?=[\d–]+ min$)','onset ',t); t=re.sub(r'(mg|mg/kg|g/kg|g/kg IV|mL IV|g IV|IV \d-\d g/kg|IV .*g/kg|IV .*mg) within (?=[\d–]+ min)',r'\1 over ',t); t=re.sub(r'→ 20 mg within 4 weeks','→ 20 mg over 4 weeks',t); t=re.sub(r'^caution (?=\w)','caution: ',t); t=re.sub(r'(?<=[a-z])(?=\d+ times)',' ',t)
    for a,b in FIX: t=re.sub(a,b,t)
    t=OV.get(t,t)
    if '→' not in t: 
        for _ in range(3): t=re.sub(rf'\b({ADJ})(\*?) (?=(?:severe |chronic |acute )?(?:{ADJ})\b)',r'\1\2, ',t)
    return t
T={}
for k,v in AUTO.items(): T[k]=tidy(v)
miss=[i for i in range(len(LEFT)) if i not in H]; assert not miss,miss[:20]
for i,k in enumerate(LEFT): T[k]=H[i]
# กลับเป็น HTML: ดาวใน HLA-B*15:02 กับ UGT1A1*28 ไม่ใช่ตัวหนา
def tohtml(t):
    t=re.sub(r'(B|1A1)\*(\d)',r'\1★\2',t); assert t.count('*')%2==0,t
    t=html.escape(t,quote=False); t=re.sub(r'\*(.+?)\*',r'<b>\1</b>',t); return t.replace('★','*')
def en(p):
    if not re.search('[ก-๛]',p): return p
    return tohtml(T[key(p)])
if __name__=='__main__':
    O={}
    from entodo import split
    for n,v in E.items(): O[n]=[[e[0]]+[' · '.join(en(p) for p in split(e[i])) for i in range(1,10)] for e in v]
    json.dump(O,open('exam-en-1.json','w'),ensure_ascii=False,separators=(',',':'))
    s=json.dumps(O,ensure_ascii=False); print('thai left',len(re.findall('[ก-๛]',s)),len(s))
    # ตัวเลข ศัพท์อังกฤษ และตัวหนาต้องครบเท่าเดิม
    num=lambda t:sorted(re.findall(r'\d+(?:[.,]\d+)*',t)); bad=0
    for k,t in T.items():
        a,b=num(k),num(t); A=set(re.findall(r'[A-Za-z][A-Za-z0-9-]{2,}',k.lower())); B=t.lower()
        lost=[w for w in A if w not in B]
        if a!=b or lost or (k.count('*')>1)!=(t.count('*')>1): bad+=1; print(k,'=>',t,'|',[x for x in a if x not in b],[x for x in b if x not in a],lost)
    print(bad)
    ar=[(k,t) for k,t in T.items() if k.count('→')!=t.count('→')]; print('arrow',len(ar)); [print('  ',*x,sep=' | ') for x in ar]
