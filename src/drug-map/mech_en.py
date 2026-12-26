"""One spoken/on-screen mechanism sentence per drug, in English. {n} = drug name"""
import mech as TH
F=dict(zip(TH.F.keys(),"""{n} blocks an enzyme that makes DNA building blocks, so fast-dividing cells stall
{n} blocks carbonic anhydrase, so the body makes less bicarbonate
{n} activates retinoid receptors in the nucleus, so skin cells turn over normally
{n} blocks α₁ receptors, so smooth muscle relaxes
{n} blocks xanthine oxidase, so the body makes less uric acid
{n} boosts GABA at the GABA-A receptor, so neurons calm down
{n} activates prostaglandin receptors, and the effect depends on which organ it reaches
{n} blocks Na⁺ channels, so cells that fire too fast calm down
{n} blocks the transporter that takes transmitter back up, so more stays in the synapse
{n} blocks Ca²⁺ channels, so less calcium enters and the muscle relaxes
{n} binds PBP, so bacteria can't finish their cell wall, and they burst
{n} activates α₂ receptors, so the eye makes less fluid and eye pressure falls
{n} partly activates D₂ receptors, like a dimmer rather than an off switch
{n} blocks COX enzymes, so fewer prostaglandins are made, and pain and inflammation ease
{n} blocks β₁ receptors, so the heart beats slower and softer
{n} blocks muscarinic receptors, so acetylcholine can't deliver its signal
{n} blocks the bacterial ribosome, so bacteria can't make protein
{n} activates steroid receptors in the airways, so they become less inflamed
{n} binds the steroid receptor, enters the nucleus, and switches off inflammatory genes
{n} activates steroid receptors right where it is applied, so inflammation settles
{n} binds SV2A on transmitter vesicles, so neurons don't release a sudden flood of transmitter
{n} activates D₂ receptors in the pituitary, the natural brake on prolactin, so prolactin falls
{n} activates the vitamin D receptor in the nucleus, which adjusts gene activity
{n} blocks SGLT2 in the kidney, so glucose leaves in the urine
{n} blocks thyroid peroxidase, so the thyroid makes less hormone
{n} cross-links DNA, so cancer cells can't unwind it or divide
{n} blocks topoisomerase, the enzyme that untwists DNA, so the strands break and can't be repaired
{n} activates μ-opioid receptors, so pain fades, but the gut slows down too
{n} disrupts microtubules, so cells can't divide or move
{n} activates sex hormone receptors, so the brain never sends the LH surge that triggers ovulation
{n} blocks D₂ receptors, so the dopamine signal drops
{n} takes aldosterone's place, so the kidney lets sodium out but keeps potassium
{n} blocks 5α-reductase, so less testosterone becomes DHT
{n} blocks ACE, so angiotensin II falls and blood vessels relax
{n} activates β₂ receptors, which raises cAMP, so the airways relax
{n} shuts the proton pump permanently, so the stomach makes less acid
{n} keeps alcohol dehydrogenase busy, so methanol is not turned into a toxic acid
{n} replaces a mineral, absorbed in the gut and stored for the body to use
{n} blocks the enzyme that makes ergosterol, so the fungal membrane leaks
{n} stands in for aldosterone, so the kidney keeps sodium and loses potassium
{n} takes the benzodiazepine site on the GABA-A receptor, so the patient wakes up
{n} closes K-ATP channels in the pancreas, so β-cells release insulin
{n} activates the insulin receptor, so glucose moves from the blood into cells
{n} opens ion channels in the parasite's nerves, so the mite is paralyzed
{n} blocks overactive NMDA receptors, so brain cells are disturbed less
{n} is turned into free radicals by anaerobic microbes, and those radicals wreck the microbe's own DNA
{n} blocks progesterone receptors, so the uterine lining can't be maintained
{n} blocks leukotriene receptors, so the airways tighten less
{n} takes the opioid's place on μ receptors without switching them on, so the opioid effect disappears
{n} blocks calcineurin, so T-cells can't make IL-2 and inflammation falls
{n} blocks PDE5, so cGMP lasts longer and blood vessels relax
{n} blocks DPP-4, so GLP-1 lasts longer and helps insulin rise with meals
{n} activates androgen receptors and acts like the natural male hormone
{n} partly activates progesterone receptors, which delays ovulation""".split('\n')))
assert len(F)==len(TH.F)
N={}
for ln in """Calcipotriol-betamethasone|{n} pairs a vitamin D analogue with a steroid, so skin cells grow slower and inflammation eases
Budesonide/Formoterol|{n} puts an anti-inflammatory steroid and a bronchodilator in one inhaler
Amoxicillin-clavulanate|Amoxicillin destroys the bacterial wall, while clavulanate is bait that disables the resistance enzyme
Desmopressin|{n} activates V₂ receptors in the collecting duct, so the kidney keeps water and urine falls
Vasopressin|{n} activates V₁ receptors, so blood vessels constrict and blood pressure rises
Norepinephrine|{n} mainly activates α₁ receptors, so vessels constrict and blood pressure rises
Phenylephrine|{n} activates α₁ receptors, so the iris muscle contracts and the pupil widens
Dopamine|{n} acts by dose: D₁ at low doses, β₁ at medium doses, and α₁ at high doses
Epinephrine|{n} activates both α and β receptors: vessels constrict, the heart beats harder, and the airways open
Mirabegron|{n} activates β₃ receptors, so the bladder muscle relaxes and holds more urine
Vibegron|{n} activates β₃ receptors, so the bladder muscle relaxes and holds more urine
Donepezil|{n} blocks the enzyme that destroys acetylcholine, so the brain keeps more of this memory transmitter
Pilocarpine|{n} activates muscarinic receptors, so the pupil shrinks and eye fluid drains more easily
Racecadotril|{n} blocks the enzyme that destroys enkephalins, so the gut secretes less water
Loperamide|{n} activates μ-opioid receptors in the gut, so it moves slower and reabsorbs more water
Tramadol|{n} activates μ-opioid receptors and blocks reuptake of 5-HT and NE, so pain eases
Codeine|{n} is turned into morphine by the liver, then activates μ-opioid receptors to ease pain and cough
Dextromethorphan|{n} quiets the cough centre in the brain, but not through μ-opioid receptors like morphine
Paracetamol|{n} blocks COX mainly in the brain, so it eases fever and pain but barely touches inflammation
Aspirin|{n} blocks COX-1 permanently, so platelets can't clump together
Celecoxib|{n} selectively blocks COX-2, so inflammation falls with less harm to the stomach
Etoricoxib|{n} selectively blocks COX-2, so inflammation falls with less harm to the stomach
Gabapentin|{n} binds the α₂δ part of Ca²⁺ channels, so nerve endings release less transmitter
Pregabalin|{n} binds the α₂δ part of Ca²⁺ channels, so nerve endings release less transmitter
Magnesium sulfate|{n} competes with calcium, so muscles and nerves are less excitable
Verapamil|{n} blocks Ca²⁺ channels in the heart, so the AV node conducts slower and the heart rate falls
Diltiazem|{n} blocks Ca²⁺ channels in both the heart and the vessels, so the heart rate falls
Amiodarone|{n} mainly blocks K⁺ channels, so the heart rests longer and returns to a regular rhythm
Adenosine|{n} activates A₁ receptors at the AV node, so conduction pauses for a moment
Lidocaine|{n} blocks Na⁺ channels in the ventricles, so abnormal rhythms settle
Atorvastatin|{n} blocks HMG-CoA reductase, so the liver makes less cholesterol and pulls more LDL from the blood
Losartan|{n} blocks AT₁ receptors, so angiotensin II can't tighten blood vessels
Telmisartan|{n} blocks AT₁ receptors, so angiotensin II can't tighten blood vessels
Valsartan|{n} blocks AT₁ receptors, so angiotensin II can't tighten blood vessels
Metformin|{n} makes the liver release less glucose, so blood sugar falls
Pioglitazone|{n} activates PPAR-γ, so muscle and fat respond better to insulin
Regular insulin|{n} activates the insulin receptor, so glucose moves from the blood into cells
Dextrose 50%|{n} puts glucose straight into the blood to correct low blood sugar
Insulin-dextrose|Insulin pushes K⁺ into cells, while dextrose prevents low blood sugar
Calcium gluconate|{n} steadies the heart cell membrane when blood potassium is high
Sodium bicarbonate|{n} corrects acidic blood and helps push K⁺ into cells
Levothyroxine|{n} is synthetic thyroid hormone, T4, replacing what the body lacks
Octreotide|{n} mimics somatostatin, so it suppresses several hormones at once
Cinacalcet|{n} makes the calcium receptor more sensitive, so the parathyroid releases less PTH
Alendronate|{n} binds to bone and stops osteoclasts, so bone breaks down more slowly
Teriparatide|{n} mimics PTH in short bursts, which stimulates new bone
Calcium carbonate|{n} supplies calcium for bone, but it needs stomach acid to be absorbed
Calcium citrate|{n} supplies calcium for bone, and it does not need stomach acid
Aluminum hydroxide|{n} is a base that neutralizes stomach acid
Magnesium hydroxide|{n} is a base that neutralizes stomach acid
Sucralfate|{n} turns into a sticky gel that covers the ulcer like a bandage
Famotidine|{n} blocks H₂ receptors, so histamine triggers less acid
Misoprostol|{n} mimics PGE₁, so the stomach makes more mucus and less acid
Ondansetron|{n} blocks 5-HT₃ receptors, so the vomiting signal fades
Domperidone|{n} blocks D₂ receptors outside the brain, so the stomach empties faster and nausea eases
Metoclopramide|{n} blocks D₂ receptors, so the stomach empties faster and nausea eases
Bisacodyl|{n} stimulates nerves in the colon, so the bowel contracts
Senna|{n} is activated by bacteria in the colon, then makes the bowel contract
Lactulose|{n} is a sugar the body can't absorb, so it draws water into the bowel and softens stool
Macrogol / PEG|{n} holds water in the bowel without being fermented, so stool softens
Probiotics|{n} are live microbes that help rebalance the gut
Ambroxol|{n} makes mucus more watery, so it clears more easily
Carbocisteine|{n} rebalances the types of mucus, so it becomes less sticky
N-acetylcysteine|{n} uses its thiol group to cut bonds in mucus, and it is raw material for glutathione, which reverses paracetamol poisoning
NAC bladder|{n} uses its thiol group to cut bonds in mucus, so mucus in the bladder thins out
Theophylline|{n} blocks phosphodiesterase and adenosine receptors, so the airways open
Chlorthalidone|{n} blocks NCC in the distal tubule, so the kidney removes sodium and water
Hydrochlorothiazide|{n} blocks NCC in the distal tubule, so the kidney removes sodium and water
Furosemide|{n} blocks NKCC2 in the loop of Henle, so the kidney strongly removes sodium and water
Mannitol|{n} holds water in the vessels and the tubule, so water is drawn out of tissue and removed
Potassium citrate|{n} makes urine alkaline and binds calcium, so stones form less easily
Ferrous fumarate|{n} supplies iron to build red blood cells
Ferrous sulfate|{n} supplies iron to build red blood cells
Iron polysaccharide|{n} supplies iron to build red blood cells
Alprostadil|{n} mimics PGE₁, so vessels widen and more blood flows in
Bimatoprost|{n} mimics prostaglandin and opens the eye's drainage route, so eye pressure falls
Latanoprost|{n} activates FP receptors and opens the eye's drainage route, so eye pressure falls
Travoprost|{n} activates FP receptors and opens the eye's drainage route, so eye pressure falls
Carboprost|{n} activates prostaglandin receptors, so the uterus contracts and bleeding after birth stops
Timolol|{n} blocks β receptors in the eye, so it makes less fluid and eye pressure falls
Clomiphene|{n} blocks estrogen receptors in the brain, so the brain sends more FSH and ovulation follows
Letrozole|{n} blocks aromatase, estrogen falls, and the brain sends more FSH to trigger ovulation
Follitropin alfa|{n} is recombinant FSH that makes ovarian follicles grow directly
hCG|{n} mimics the LH surge, so it triggers ovulation
Oxytocin|{n} activates oxytocin receptors, so the uterus contracts
Ergometrine|{n} activates 5-HT₂ and α receptors, so the uterus contracts hard and stays tight
Medroxyprogesterone|{n} acts as a progestin, so it suppresses ovulation
Entacapone|{n} blocks COMT outside the brain, so more levodopa gets in
Selegiline|{n} blocks MAO-B, so dopamine in the brain breaks down more slowly
Pramipexole|{n} activates D₂ and D₃ receptors in place of the missing dopamine
Levodopa-carbidopa|Levodopa enters the brain and becomes dopamine, while carbidopa stops it converting too early
Sumatriptan|{n} activates 5-HT₁B and 5-HT₁D receptors, so vessels in the head constrict and migraine eases
Lithium|{n} tunes signalling inside neurons, so mood stays steadier
Mirtazapine|{n} blocks the α₂ brake, so neurons release more NE and 5-HT
Permethrin|{n} jams the mite's Na⁺ channels open, so the mite is paralyzed
Benzoyl peroxide|{n} releases free radicals that kill acne bacteria without building resistance
Vitamin A|{n} becomes retinoic acid, which activates receptors in the nucleus for healthy skin and vision
Vitamin D3|{n} must pass the liver and kidney first, then it activates its receptor and helps absorb calcium
Calcipotriol|{n} activates vitamin D receptors in the skin, so skin cells grow more slowly
Vitamin B1|{n} becomes TPP, a helper for enzymes that turn sugar into energy
Vitamin B12|{n} helps build DNA and the myelin that wraps nerves
Vitamin B6|{n} becomes PLP, a helper for enzymes that make neurotransmitters
Vitamin C|{n} helps build collagen and fights free radicals
Vitamin E|{n} protects cell membranes from free radicals
Vitamin K1|{n} helps the liver make clotting factors
Folic acid|{n} is raw material that cells use to build DNA
CoQ10|{n} passes electrons along in the mitochondria to make energy
Omega-3|{n} is fish-oil fatty acid that makes the liver produce fewer triglycerides
Leflunomide|{n} blocks pyrimidine synthesis, so the T-cells that inflame joints multiply more slowly
Methotrexate|{n} at low doses raises anti-inflammatory adenosine, so joints become less inflamed
Hydroxychloroquine|{n} disturbs lysosomes in immune cells, so the immune system calms down
Sulfasalazine|{n} is split by gut bacteria into active parts that reduce inflammation
Mesalazine|{n} reduces inflammation right at the lining of the colon
Colchicine|{n} disrupts microtubules, so neutrophils can't travel into the inflamed joint
Isoniazid|{n} blocks mycolic acid synthesis, so the wall of the tuberculosis bacterium fails
Oseltamivir|{n} blocks neuraminidase, so new flu viruses can't break free from the cell
TMP-SMX|{n} blocks two steps in a row of bacterial folate synthesis, so bacteria can't build DNA
Imatinib|{n} blocks BCR-ABL, the enzyme that keeps telling cancer cells to divide
Trastuzumab|{n} is an antibody that binds HER2 on cancer cells and cuts their growth signal
Mitotane|{n} destroys the adrenal cortex, so cortisol falls
Acetazolamide|{n} blocks carbonic anhydrase, so the eye makes less fluid and eye pressure falls
Brinzolamide|{n} blocks carbonic anhydrase in the eye, so it makes less fluid and eye pressure falls
Dorzolamide|{n} blocks carbonic anhydrase in the eye, so it makes less fluid and eye pressure falls
Topiramate|{n} calms neuron firing in several ways, and it also weakly blocks carbonic anhydrase
Tamsulosin|{n} blocks α₁A receptors in the prostate, so urine flows more easily
Tamsulosin (stone)|{n} relaxes the ureter, so the stone passes more easily
Morphine|{n} activates μ-opioid receptors, so fewer pain signals reach the brain
Cyclopentolate|{n} blocks muscarinic receptors in the iris, so the pupil widens and the eye can't focus for a while
Tropicamide|{n} blocks muscarinic receptors in the iris, so the pupil widens for an eye exam
Atropine|{n} blocks muscarinic receptors, so the pupil widens and the eye can't focus
Ipratropium|{n} blocks M₃ receptors in the airways, so they relax
Tiotropium|{n} blocks M₃ receptors in the airways for a long time, so they stay relaxed all day
Solifenacin|{n} blocks M₃ receptors in the bladder, so the urge to urinate eases
Oxybutynin|{n} blocks M₃ receptors in the bladder, so the urge to urinate eases
Tolterodine|{n} blocks muscarinic receptors in the bladder, so the urge to urinate eases
Fesoterodine|{n} blocks muscarinic receptors in the bladder, so the urge to urinate eases
Doxazosin|{n} blocks α₁ receptors, so the prostate and blood vessels relax
Terazosin|{n} blocks α₁ receptors, so the prostate and blood vessels relax
Magnesium oxide|{n} supplies magnesium to the body
Potassium chloride|{n} supplies potassium to the body
Zinc sulfate|{n} supplies zinc to the body
Haloperidol|{n} strongly blocks D₂ receptors in the brain, so psychosis eases
Olanzapine|{n} blocks both D₂ and 5-HT₂A receptors, so psychosis eases
Quetiapine|{n} loosely blocks D₂ and also blocks 5-HT₂A receptors, so psychosis eases
Risperidone|{n} blocks both D₂ and 5-HT₂A receptors, so psychosis eases
Prednisone|{n} must first be turned into prednisolone by the liver, then it switches off inflammatory genes""".split('\n'):
    a,b=ln.split('|',1); N[a]=b
def mech(n,x):
    return (N.get(n) or F[x['m'],x['tgt']]).replace('{n}',n)
if __name__=='__main__':
    import json
    D=json.load(open('texts.json'))['drugs']
    print('missing',[n for n in TH.N if n not in N],'extra',[n for n in N if n not in TH.N]); print(len([mech(n,x) for n,x in D.items()]))
    for k in list(F)[:3]+list(F)[25:30]+list(F)[45:50]: print(k,F[k])
