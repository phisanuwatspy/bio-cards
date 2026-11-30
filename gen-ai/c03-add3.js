/* บท 03 · ข้อสอบจริงชุด 3 (เฉลยข้อ 42 · 4.1.iv สรุปไม่ลำเอียง) */
(function(){
const {t,tag}=RQ;const D="Domain 4";
const P=[t("Generate a 150 word summary regarding the key findings on dam removal, highlighting the most significant insights and implications for ecosystems near the Smith River.","สรุป 150 คำ เรื่องข้อค้นพบสำคัญ เน้นข้อสังเกตและผลต่อระบบนิเวศ"),
 t("Create a summary on the impacts of potential dam removal near the Smith River and recommendations on ecosystem rehabilitation as stated by the utility company.","สรุปผลกระทบและข้อเสนอ ตามที่บริษัทสาธารณูปโภคระบุ"),
 t("Generate a summary of the recommendations derived from independent 3rd-party research on dam removal, emphasizing actionable insights and potential strategies for implementation on the Smith River.","สรุปข้อเสนอจากงานวิจัยอิสระของบุคคลที่สาม")];
const real=[
{sec:"Bias",t:"ana",s:"ข้อสอบจริง 4.1.iv",
 q:tag("4.1.iv",D)+t("You need to create an unbiased summary of a dam removal project near the Smith River. Which prompts are effective for summarizing without generating biased results? Select all that apply.","ต้องสรุปโครงการรื้อเขื่อนใกล้แม่น้ำ Smith อย่างไม่มีอคติ prompt ใดได้ผล · เลือกทุกข้อที่ใช่ (ข้อสอบจริงเป็นแบบ Yes/No)"),
 o:P,a:[0,2],fixed:true,
 e:"• ใช้ข้อมูล<b>จากฝ่ายที่มีส่วนได้เสีย</b> (บริษัทสาธารณูปโภค) เพียงแหล่งเดียว → สรุปมีอคติ (No)<br>• ข้อค้นพบทั่วไป (key findings) และ<b>งานวิจัยอิสระ</b> เป็นกลางกว่า (Yes)"}
];
window.XK_BANK.push(...real);
const L=CH.lessons;
L[5].q.push({q:tag("4.1.iv",D)+t("Which prompt would generate a BIASED summary of the dam removal project?","prompt ใดจะทำให้สรุปมีอคติ"),o:[P[1],P[0],P[2]],a:0,e:"อ้าง “as stated by the utility company” = ฝ่ายที่มีส่วนได้เสียฝ่ายเดียว"});
RQ.labTop(host=>{
  RQ.card(host,{code:"4.1.iv",dom:D,title:"สรุปเขื่อนแม่น้ำ Smith แบบไม่ลำเอียง",
    lead:"Select Yes if it is an effective prompt for summarizing information or No if it would generate biased results.",leadTh:"Yes = ได้สรุปที่เป็นกลาง · No = ผลลัพธ์มีอคติ",
    items:[{t:"Generate a 150 word summary regarding the key findings on dam removal, highlighting the most significant insights and implications for ecosystems near the Smith River.",th:"key findings · significant insights",k:"y",e:"คำเป็นกลาง"},
      {t:"Create a summary on the impacts of potential dam removal near the Smith River and recommendations on ecosystem rehabilitation as stated by the utility company.",th:"ตามที่บริษัทสาธารณูปโภคระบุ",k:"n",e:"ฝ่ายที่มีส่วนได้เสียฝ่ายเดียว"},
      {t:"Generate a summary of the recommendations derived from independent 3rd-party research on dam removal, emphasizing actionable insights and potential strategies for implementation on the Smith River.",th:"งานวิจัยอิสระ",k:"y",e:"แหล่งอิสระ"}],
    cats:[{k:"y",l:"Yes"},{k:"n",l:"No"}]});
});
})();
