"""English narration script: {pack:{clip:text}} with the same pack and clip names as the Thai set"""
import json,re
from mech_en import mech
from mech import mech as _th
D=json.load(open('en.json')); T=json.load(open('texts.json'))['drugs']; P={}
DET=dict(l.split('|') for l in """Aspirin|One low dose acetylates COX-1 permanently, so platelets stay blocked for their whole life of 7 to 10 days
Atorvastatin|The liver makes less cholesterol, so it grows more LDL receptors and blood LDL falls; myopathy risk rises with CYP3A4 inhibitors such as clarithromycin
Bupropion|It has no serotonin effect, so sexual side effects are rare; helps smoking cessation; lowers the seizure threshold
Colchicine|It stops neutrophils from migrating in gout; the therapeutic index is narrow, and diarrhea is the first warning sign
Cyclophosphamide|Its metabolite acrolein causes hemorrhagic cystitis, so give mesna and fluids
Domperidone|It doesn't cross the blood-brain barrier, so there is no EPS, but it can prolong QT; watch out for CYP3A4 inhibitors
Etoricoxib|More selective than celecoxib, and it raises blood pressure more
Lithium|Narrow therapeutic index, 0.6 to 1.2 milliequivalents per liter; the kidney handles it like sodium, so thiazides, ACE inhibitors, NSAIDs and dehydration cause toxicity
Mitotane|Toxic to the adrenal cortex, so it lowers cortisol in adrenocortical carcinoma; needs glucocorticoid replacement; strong CYP3A4 inducer
Naloxone|Give it IV or by nose; it wears off before many opioids, so the patient can become sedated again; keep watching
Paracetamol|Weak COX inhibition only in the brain; relieves fever and pain, has almost no anti-inflammatory effect, and spares the stomach
Timolol|Lowers aqueous humour; absorption through the nose skips the liver, so bronchospasm is possible
Topiramate|An antiepileptic that also weakly blocks carbonic anhydrase, so it can cause stones, tingling and acidosis
Venlafaxine|Like an SSRI at low doses; high doses also block noradrenaline reuptake, so blood pressure rises; withdrawal is harsh
Vitamin A|It becomes retinoic acid; too little causes night blindness, and too much causes liver toxicity and high intracranial pressure
Vitamin B12|Deficiency causes megaloblastic anemia with nerve signs; metformin and PPIs can cause it
Fluticasone|Potent; ritonavir blocks CYP3A4, and together they can cause Cushing's
Fluticasone propionate|Potent; ritonavir blocks CYP3A4, and together they can cause Cushing's
Allopurinol|Its active form, oxypurinol, is cleared by the kidney, so dose by kidney function; HLA-B*5801 raises the risk of SJS and TEN, so screen Thai patients
Carbamazepine|It induces its own metabolism and that of other drugs; HLA-B*1502 raises the risk of SJS, so screen Thai patients; low sodium; also used for trigeminal neuralgia
Tobramycin|Good against Pseudomonas
Cloxacillin|Used for MSSA, a common staph""".split('\n'))
for i,(n,x) in enumerate(D['drugs'].items()):
    m=mech(n,T[n])+'.'
    P[f'd{i:03d}']={'i':f"Let's follow {n} into the body.",'q':f"Which system does {n} treat?",'m':m,'d':'Key points. '+DET.get(n,x['det'])+'.'}
assert list(T)==list(D['drugs'])
for s in D['stories']:
    P['s-'+s['id']]={'t':s['t']+('.' if s['t'].startswith('How') else '?') if 0 else s['t']+'.',**{str(k):c+'.' for k,c in enumerate(s['s'])},'a':'Aha! '+s['a']+'.'}
C=dict(l.split('|') for l in """arr|We've reached the target.
swallow|It starts with a swallow, and the pill slides down the esophagus.
stom|In the stomach, the tablet breaks up and dissolves.
si|Next is the small intestine, where most of the drug is absorbed.
liver|Then the liver, the first pass, where some of the drug is changed.
lymph|The drug rides with fat through the lymph, so it skips the liver's first pass.
heart|Blood carries it through the lungs, and the heart pumps it around the body.
iv|Injected into a vein, it enters the blood at once, with no stop in the gut.
sc|Injected under the skin or into muscle, it seeps slowly into the blood.
inh|Breathed into the lungs, it goes straight to the airways, so the dose is lower than swallowing.
eye|As an eye drop, it works right in the eye.
skin|On the skin, it soaks in where it is applied.
loc|Given locally, it is delivered right to the organ.
lumen|It works inside the gut, and barely enters the blood.
all|The blood carries it to every organ in the body.
zorg|Let's zoom into the organ.
zsite|This is the spot where the drug works.
zchem|And this is what the drug looks like, atom by atom.
ok|Correct!
ok2|Both right, well done!
no|Not quite.
also|That works too, but in this set it's filed somewhere else.
how|And what does it do to its target?
guess|So what happens next? Take a guess first.
test|Hi! The voice guide is on.
gate|What does this drug do to its target? Take a guess first.""".split('\n'))
SAY={'EYE':'the eye system','END':'the endocrine system','GI':'the digestive system','STEROID':'the steroid group','NEURO':'the nervous system','PSY':'psychiatry','RESP':'the respiratory system','CVS':'the cardiovascular system','URO':'the urinary system','REPRO':'the reproductive system','MSK':'the musculoskeletal system','DERM':'the skin','INF':'infections','ONC':'cancer','NUT':'nutrition','EM':'emergencies'}
for k in D['sys']: C['y-'+k]=f"It's used for {SAY[k]}."
P['common']=C
LC=lambda s:s if re.match(r'[A-Zα-ωµ₀-₉]*[A-Z0-9₀-₉⁺]{2}|[A-Z][₀-₉]|[A-Z]\b',s) or 'α' in s[:2] or 'β' in s[:2] or 'μ' in s[:2] else s[0].lower()+s[1:]
P['site']={k:f"We've reached the target: {LC(v)}." for k,v in D['sites'].items()}
ORGT={'thyroid':'The thyroid and endocrine glands','lungs':'The lungs and airways','heart':'The heart and blood vessels','gut':'The liver, stomach and gut','adrenal':'The adrenal cortex','kidney':'The kidneys and bladder','repro':'The reproductive organs','joint':'The joints and bones','skin':'The skin','brain':'The brain','eyes':'The eyes','whole':'The whole body'}
for k,o in D['nav'].items():
    p={}   # ไม่ประกาศว่าอยู่ส่วนไหน
    if o['m']:
        p['in']=o['m']['s']+'.'
        for i,t,d in o['m']['k']: p[i]=d[0].upper()+d[1:].replace('(MR)','at its receptor,').replace('on MR ','on its receptor ')+'.'
    if p: P['n-'+k]=p
