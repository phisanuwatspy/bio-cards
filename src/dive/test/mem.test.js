/* รัน: osascript -l JavaScript src/dive/test/mem.test.js  (จากรากของ repo) */
ObjC.import("Foundation");
const rd=p=>ObjC.unwrap($.NSString.stringWithContentsOfFileEncodingError(p,4,null))||"";
const W={};const ms=rd("src/dive/build/src/mem.js");if(ms)new Function("window",ms)(W);const mk=W.MEMF||(()=>({}));
const R=[],t=(n,f)=>{try{f();R.push("ok   "+n)}catch(e){R.push("FAIL "+n+" : "+e.message)}},eq=(a,b)=>{a=JSON.stringify(a);b=JSON.stringify(b);if(a!==b)throw new Error("ได้ "+a+" ต้องเป็น "+b)};
const DAY=Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5);
const box=o=>{const d=Object.assign({},o);return {d,get:k=>k in d?d[k]:null,set:(k,v)=>{d[k]=String(v)}}};
const T=[{id:"dc06",b:"dc",p:"c06",sh:"Cardiovascular"},{id:"ap01",b:"ap",p:"c01",sh:"Homeostasis"}];
const card=(o)=>Object.assign({q:"Digoxin ยับยั้งอะไร",o:["Na/K ATPase","HMG-CoA","ACE","COX"],e:"หัวใจบีบแรงขึ้น",c:"c06",s:"",b:0,due:DAY,n:1},o);
const M=(raw,srs)=>{const r=box(raw),d=box({"dive-srs":JSON.stringify(srs||{})});return {r,d,m:mk({raw:r,dive:d,T,day:()=>DAY})}};
t("ข้อผิดใน DRUG CITY เข้ากอง Dive ในบทที่ตรงกัน",()=>{const {m}=M({"dcity-rc":JSON.stringify({x1:card()})}),l=m.due();eq([l.length,l[0].c,l[0].q,l[0].o.length,l[0].d],[1,"dc06","Digoxin ยับยั้งอะไร",4,DAY])});
t("วิชาที่ไม่มีบทใน Dive ยังถามได้และมีชื่อวิชา",()=>{const {m}=M({"ocg-rc":JSON.stringify({z:card({c:"s02"})})}),l=m.due();eq([l.length,l[0].c,l[0].lab],[1,"","Orchem 01–07"])});
t("กล่องเสีย ว่าง หรือมีค่าแปลก ไม่พัง",()=>{eq(M({"dcity-rc":"{พัง","anp-rc":"null","apmg-rc":"[]","bcg-rc":'{"a":null,"b":{"q":""}}'}).m.list().length,0)});
t("ข้อเดียวกันอยู่สองกล่อง ถามครั้งเดียว",()=>{const {m}=M({"dcity-rc":JSON.stringify({x1:card()})},{"dc06|Digoxin ยับยั้งอะไร":{c:"dc06",q:"Digoxin ยับยั้งอะไร",a:"x",d:DAY,b:1}});eq(m.due().length,1)});
/* เทียบกับตัวจำจริงของ DRUG CITY: ผลที่เขียนกลับต้องเหมือนกันทุกตัวอักษร */
const orig=(raw,it,r)=>{const s=box(raw),w={RC_PRE:"dcity-"};new Function("window","localStorage","document","parent",rd("drug-city/recall-1.js"))(w,{getItem:s.get,setItem:s.set},{},{});w.RC.put(it,r);if(r==="ok")w.RC.xp(2);return s.d};
[["ok",0,0],["ok",1,-2],["ok",2,0],["no",1,0],["skip",0,0],["ok",0,3]].forEach(([r,b,off])=>t("เขียนกลับเหมือนแอปเดิม "+r+" กล่อง "+b+" กำหนด "+off,()=>{
  const w={RC_PRE:"dcity-"};new Function("window","localStorage","document","parent",rd("drug-city/recall-1.js"))(w,{getItem:()=>null,setItem(){}},{},{});
  let h=5381;const c=card({b,due:DAY+off}),s=c.c+"|"+c.q;for(let i=0;i<s.length;i++)h=((h<<5)+h^s.charCodeAt(i))>>>0;const id=h.toString(36),raw={"dcity-rc":JSON.stringify({[id]:c}),"dcity-rcday":JSON.stringify({d:DAY,n:3,ok:2})};
  const {r:rb,m}=M(raw);m.mark(m.list().find(x=>x.box),r==="ok"?2:r==="no"?0:1);const o=orig(raw,{q:c.q,o:c.o,e:c.e,c:c.c,s:c.s},r);
  ["dcity-rc","dcity-rcday","dcity-rcdone","dcity-rcxp"].forEach(k=>eq([k,JSON.parse(rb.d[k]||"null")],[k,JSON.parse(o[k]||"null")]));}));
t("จำครบรอบของแอปเดิมแล้ว Dive รับต่อที่ 14 วัน",()=>{const {m,d}=M({"dcity-rc":JSON.stringify({x1:card({b:2})})});m.mark(m.due()[0],2);const v=Object.values(JSON.parse(d.d["dive-srs"]));eq([v.length,v[0].c,v[0].d-DAY,v[0].b,v[0].o.length],[1,"dc06",14,3,4]);eq(m.due().length,0)});
t("Orchem จำครบแล้วไม่สร้างการ์ดที่ไม่มีบท",()=>{const {m,d}=M({"ocg-rc":JSON.stringify({x1:card({b:2,c:"s01"})})});m.mark(m.due()[0],2);eq(d.d["dive-srs"],"{}")});
t("ข้อที่ถูกแอปอื่นลบไปแล้วไม่ถูกปลุกกลับมาเมื่อตอบถูก",()=>{const {m,r}=M({"dcity-rc":JSON.stringify({x1:card()})}),x=m.due()[0];r.set("dcity-rc","{}");m.mark(x,2);eq(JSON.parse(r.d["dcity-rc"]),{})});
const P=W.planSet||(()=>null);
t("3 นาที มีใบค้างเยอะ",()=>eq(P(3,40),{min:3,cards:6,fill:0,learn:0}));
t("3 นาที ไม่มีใบค้าง สุ่มเติม 6",()=>eq(P(3,0),{min:3,cards:0,fill:6,learn:0}));
t("10 นาที ใบน้อย เหลือเวลาเรียนบท",()=>eq(P(10,6),{min:10,cards:6,fill:0,learn:7}));
t("10 นาที ไม่มีใบ เรียนบทเต็มเวลา",()=>eq(P(10,0),{min:10,cards:0,fill:0,learn:10}));
t("10 นาที เวลาเหลือไม่พอเรียนบท เติมใบ",()=>eq(P(10,14),{min:10,cards:14,fill:6,learn:0}));
t("25 นาที ใบเยอะ ยังเหลือเรียนบท",()=>eq(P(25,99),{min:25,cards:30,fill:0,learn:10}));
t("ค่าเวลาแปลกใช้ 10",()=>eq([P(NaN,0).min,P(7,0).min],[10,10]));
R.push(R.some(x=>x.startsWith("FAIL"))?"มีเทสต์ไม่ผ่าน":"ผ่านทั้งหมด "+R.length);R.join("\n");
