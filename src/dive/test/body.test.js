/* รัน: osascript -l JavaScript src/dive/test/body.test.js  (จากรากของ repo) */
ObjC.import("Foundation");
const rd=p=>ObjC.unwrap($.NSString.stringWithContentsOfFileEncodingError(p,4,null))||"";
const W={};new Function("window",rd("dive/hub.js"))(W);new Function("window",rd("src/dive/build/src/body.js"))(W);const T=W.HUBT,D=JSON.parse(rd("dive/h/body.json")||"{}"),B=W.BODY;
const R=[],t=(n,f)=>{try{f();R.push("ok   "+n)}catch(e){R.push("FAIL "+n+" : "+e.message)}},eq=(a,b)=>{a=JSON.stringify(a);b=JSON.stringify(b);if(a!==b)throw new Error("ได้ "+a+" ต้องเป็น "+b)};
const by=i=>T.find(t=>t.id===i);
t("ทุกบทที่อ้างถึงมีจริง",()=>eq(B.O.flatMap(o=>o.ap.concat(o.rx)).filter(i=>!by(i)),[]));
t("บท A&P ทั้ง 43 บทอยู่ในร่างกายครบ บทละจุดเดียว",()=>eq(B.O.flatMap(o=>o.ap).sort(),T.filter(t=>t.s===1).map(t=>t.id).sort()));
t("บทยาของ DRUG CITY ครบ 16 บท บทละจุดเดียว",()=>eq(B.O.flatMap(o=>o.rx).filter(i=>by(i).b==="dc").sort(),T.filter(t=>t.b==="dc").map(t=>t.id).sort()));
t("ข้อมูลยาครบ 16 หมวด หมวดละ 20 ตัว ไม่มีช่องว่าง",()=>{eq(Object.keys(D).length,16);Object.values(D).forEach(l=>{eq(l.length,20);l.forEach(d=>{if(d.length!==3||!d[0]||!d[1]||!d[2])throw new Error(JSON.stringify(d))})})});
t("ยาข้ามหมวดหาเจอทุกตัว",()=>B.O.forEach(o=>{const n=B.drugs(o,T,D).map(x=>x.d[0]);o.x.forEach(x=>{if(!n.includes(x[1]))throw new Error(o.id+" "+x[1])})}));
t("Furosemide อยู่ทั้งหัวใจและไต และเปิดบทหัวใจ",()=>["heart","kidney"].forEach(i=>eq(B.drugs(B.O.find(o=>o.id===i),T,D).find(x=>x.d[0]==="Furosemide").t,by("dc06").id)));
t("แตะใกล้ต่อมหมวกไตขวา",()=>eq(B.near(450,374),"adrenal"));
t("แตะแขนคือทั้งร่างกาย",()=>eq(B.near(520,330),"whole"));
R.push(R.some(x=>x.startsWith("FAIL"))?"มีเทสต์ไม่ผ่าน":"ผ่านทั้งหมด "+R.length);R.join("\n");
