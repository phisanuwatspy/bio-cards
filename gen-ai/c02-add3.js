/* บท 02 · ข้อสอบจริงชุด 3 (เฉลยข้อ 41 · 2.3.i มาสคอต) */
(function(){
const {t,tag}=RQ;const D="Domain 2";
const FIG='<pre class="xpre"><b>Prompt (Canva Magic Media)</b>friendly bulldog at school</pre><img src="fig-bulldog.png" alt="ผลลัพธ์จาก prompt แรก: บูลด็อกสะพายกระเป๋านั่งบนโต๊ะในห้องเรียน">';
const real=[
{sec:"Image prompts",t:"app",s:"ข้อสอบจริง 2.3.i",fig:FIG,
 q:tag("2.3.i",D)+t("You need an image of your school mascot, The Bulldogs, for the newsletter about the Friday night band concert, and the mascot should represent a band performer. You receive the image shown. Which two prompts could you use to make the illustration into a better school mascot? Choose two.","จดหมายข่าวเรื่องคอนเสิร์ตวงดนตรี ต้องการให้มาสคอตบูลด็อกเป็นนักแสดงในวง prompt ใดสองข้อช่วยให้ภาพดีขึ้น · เลือก 2 ข้อ"),
 o:[t("Illustrate the friendly bulldog playing a musical instrument, such as a trumpet or saxophone, in a school band uniform.","วาดบูลด็อกเล่นเครื่องดนตรีในชุดวงดนตรีของโรงเรียน"),
    t("Dress the friendly bulldog in a band conductor outfit, complete with a conductor's hat and baton.","แต่งบูลด็อกเป็นวาทยกร พร้อมหมวกและไม้บาตอง"),
    t("Transform the friendly bulldog sitting in the audience with a band uniform.","บูลด็อกนั่งอยู่ในกลุ่มผู้ชมพร้อมชุดวงดนตรี"),
    t("Illustrate the friendly bulldog dressed in the school uniform standing in front of the school.","บูลด็อกใส่ชุดนักเรียนยืนหน้าโรงเรียน")],a:[0,1],fixed:true,
 e:"• มาสคอตต้อง<b>เป็นนักแสดงในวง</b>: เล่นเครื่องดนตรี หรือเป็นวาทยกร<br>• นั่งเป็นผู้ชม (แม้ใส่ชุดวง) หรือใส่ชุดนักเรียน ไม่ได้สื่อว่าเป็นนักดนตรี"}
];
window.XK_BANK.push(...real);
RQ.labTop(host=>{
  RQ.card(host,{code:"2.3.i",dom:D,title:"ทำให้บูลด็อกเป็นมาสคอตวงดนตรี",fig:FIG,
    lead:"The mascot should represent a band performer. Which prompts would make the bulldog a better school mascot?",leadTh:"เลือก Yes ถ้า prompt ทำให้บูลด็อกเป็นนักแสดงในวง",
    items:[{t:"Illustrate the friendly bulldog playing a musical instrument, such as a trumpet or saxophone, in a school band uniform.",th:"เล่นเครื่องดนตรีในชุดวง",k:"y",e:"เป็นนักแสดงในวง"},
      {t:"Dress the friendly bulldog in a band conductor outfit, complete with a conductor's hat and baton.",th:"เป็นวาทยกร",k:"y",e:"วาทยกร = ส่วนหนึ่งของการแสดง"},
      {t:"Transform the friendly bulldog sitting in the audience with a band uniform.",th:"นั่งในกลุ่มผู้ชม",k:"n",e:"ใส่ชุดวงแต่เป็นผู้ชม = ไม่ใช่นักแสดง"},
      {t:"Illustrate the friendly bulldog dressed in the school uniform standing in front of the school.",th:"ชุดนักเรียนหน้าโรงเรียน",k:"n",e:"ไม่เกี่ยวกับวงดนตรี"}],
    cats:[{k:"y",l:"Yes"},{k:"n",l:"No"}]});
});
})();
