/* โหมดมืดกรมท่า: อ่านสีจากสไตล์ของหน้าแล้วจับคู่สีใหม่ตามหน้าที่ (พื้น ตัวหนังสือ เส้น เงา รูปวาด) ไม่กลับสีทั้งหน้า
   window.NIGHTINK(doc,on) · สไตล์เดิมไม่ถูกแก้ ปิดแล้วกลับเป็นหน้าสว่างเดิมทุกจุด */
(function(){
"use strict";
const H=250,cl=(x,a,b)=>Math.min(b,Math.max(a,x));
/* ---------- sRGB <-> OKLCH ---------- */
const lin=x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4,gam=x=>x<=.0031308?12.92*x:1.055*x**(1/2.4)-.055;
function toLch([r,g,b]){r=lin(r);g=lin(g);b=lin(b);const l=Math.cbrt(.4122214708*r+.5363325363*g+.0514459929*b),m=Math.cbrt(.2119034982*r+.6806995451*g+.1073969566*b),s=Math.cbrt(.0883024619*r+.2817188376*g+.6299787005*b);
  const L=.2104542553*l+.793617785*m-.0040720468*s,A=1.9779984951*l-2.428592205*m+.4505937099*s,B=.0259040371*l+.7827717662*m-.808675766*s;return[L,Math.hypot(A,B),(Math.atan2(B,A)*180/Math.PI+360)%360];}
function toRgb([L,c,h]){for(;;){const A=c*Math.cos(h*Math.PI/180),B=c*Math.sin(h*Math.PI/180),l=(L+.3963377774*A+.2158037573*B)**3,m=(L-.1055613458*A-.0638541728*B)**3,s=(L-.0894841775*A-1.291485548*B)**3;
  const v=[4.0767416621*l-3.3077115913*m+.2309699292*s,-1.2684380046*l+2.6097574011*m-.3413193965*s,-.0041960863*l-.7034186147*m+1.707614701*s];if(c<.004||v.every(x=>x>-.002&&x<1.002))return v.map(x=>Math.round(cl(gam(cl(x,0,1)),0,1)*255));c*=.93;}}
/* ---------- สีใหม่ตามหน้าที่ ---------- */
const PAGE=[.183,.018,H],SURF=.222;
const ROLE={
  b([L,c,h]){if(L<.4)return[L,Math.max(c,.02),c<.01?H:h];if(c<.032)return [Math.min(SURF+(1-L)*.85,.37),.018,H];
    if(L>.84)return[SURF+.022+(1-L)*.5,Math.min(.024,c*.5+.012),h>70&&h<112?72:h];if(L>.64)return[.415,Math.min(c,.09),h>70&&h<112?70:h];return[cl(L,.44,.53),Math.min(c,.13),h];},
  t([L,c,h]){if(c<.045)return L<.74?[cl(.972-Math.max(0,L-.25)*.42,.78,.972),.007,H]:[L,c,h];return L<.8?[cl(.81+(L-.5)*.12,.8,.86),Math.min(c*.9,.12),h]:[L,c,h];},
  l([L,c,h]){if(c<.045)return L>.6?[.325+(1-L)*.45,.018,H]:L<.3?[.62,.03,H]:[.5,.03,H];return L>.8?[.44,Math.min(c,.06),h]:[cl(L,.6,.7),Math.min(c,.12),h];},
  s([L,c,h]){return c<.05&&L<.5?[0,0,0]:L>.8?[.325+(1-L)*.45,.018,H]:[L*.6,c*.6,h];},
  /* f = พื้นรูปทรง (ต้องรับตัวหนังสือขาวได้) k = เส้นของรูป */
  f(x){const[L,c,h]=x;if(c<.045)return L<.35?ROLE.t(x):L<.62?[.555,.02,H]:ROLE.b(x);return L>.84?ROLE.b(x):[h>60&&h<115?.42:cl(L-.04,.44,.51),Math.min(c,.13),h];},
  /* u = ตัวหนังสือที่ระบุสีในรูปเอง (สีเข้มจัดมักวางบนพื้นสี) r = กล่องหรือวงกลมใหญ่ที่เข้มจัด มักมีตัวหนังสือขาวอยู่ข้างใน */
  u(x){const[L,c,h]=x;return c>=.045&&L<.41?[.94,Math.min(c*.4,.045),h]:ROLE.t(x);},
  r(x){return x[1]<.045&&x[0]<.35?[.42,.02,H]:ROLE.f(x);},
  k(x){const[L,c,h]=x;if(c<.045)return L<.62?ROLE.t(x):ROLE.b(x);return L>.84?ROLE.b(x):[cl(L,.6,.74),Math.min(c,.13),h];}};
const NAMED={white:[1,1,1],black:[0,0,0],red:[1,0,0],gold:[1,.843,0]};
function parse(s){s=s.toLowerCase();if(NAMED[s])return[...NAMED[s],1];if(s[0]==="#"){let h=s.slice(1);if(h.length<5)h=[...h].map(x=>x+x).join("");return[0,2,4,6].map(i=>i<h.length?parseInt(h.substr(i,2),16)/255:1);}
  const m=s.match(/-?[\d.]+%?/g);if(!m||m.length<3)return null;const n=(x,k)=>x.endsWith("%")?parseFloat(x)/100:parseFloat(x)/k,a=m[3]===undefined?1:n(m[3],1);
  if(s.startsWith("rgb"))return[n(m[0],255),n(m[1],255),n(m[2],255),a];if(s.startsWith("color(srgb"))return[+m[0],+m[1],+m[2],a];
  if(s.startsWith("hsl")){const h=parseFloat(m[0])/30,S=n(m[1],100),l=n(m[2],100),q=S*Math.min(l,1-l),k=i=>{const t=(i+h)%12;return l-q*Math.max(-1,Math.min(t-3,9-t,1));};return[k(0),k(8),k(4),a];}return null;}
const TOK=/#[0-9a-f]{3,8}\b|(?:rgba?|hsla?)\([^()]*\)|color\(srgb [^()]*\)|(?<![\w-])(?:white|black|red|gold)(?![\w-])/gi;
function engine(pg){const memo={};
  const one=(s,r)=>{const k=r+s;if(memo[k])return memo[k];const p=parse(s);if(!p)return s;let o;
    const lc=toLch(p);if(r==="b"&&pg&&p[3]>.5&&Math.abs(p[0]-pg[0])+Math.abs(p[1]-pg[1])+Math.abs(p[2]-pg[2])<.012)o=PAGE;
    else if(r==="b"&&p[3]<.35&&lc[1]<.04)o=lc[0]<.5?[.95,.01,H]:lc;else o=ROLE[r](lc);
    const v=toRgb(o);return memo[k]=p[3]<1?`rgba(${v},${+p[3].toFixed(3)})`:`rgb(${v})`;};
  const val=(s,r)=>{if(/url\(/.test(s))return s;let o="",i=0;s=s.replace(TOK,m=>one(m,r));
    /* var(--x) → ชุดของหน้าที่นั้น ถ้าไม่มีก็ใช้ตัวเดิม */
    for(;;){const j=s.indexOf("var(",i);if(j<0){o+=s.slice(i);break;}let d=0,k=j+3;for(;k<s.length;k++){if(s[k]==="(")d++;else if(s[k]===")"&&!--d)break;}const x=s.slice(j+4,k),c=x.indexOf(","),nm=(c<0?x:x.slice(0,c)).trim(),fb=c<0?"":x.slice(c+1);
      o+=s.slice(i,j)+(/^--n[btlsfk]-/.test(nm)?s.slice(j,k+1):`var(--n${r==="u"?"t":r==="r"?"f":r}-${nm.slice(2)},var(${nm}${c<0?"":","+val(fb,r)}))`);i=k+1;}
    return o;};
  return{val};}
const PROP=/^(?:--|background|color$|border(?!-(?:radius|collapse|spacing|top-left|top-right|bottom-left|bottom-right|start|end))|outline|box-shadow|text-shadow|fill$|stroke$|caret-color|accent-color|text-decoration|-webkit-text-fill-color|stop-color|column-rule)/;
const roleOf=(p,sel)=>/^background/.test(p)?"b":/^(color|caret|-webkit-text-fill|text-decoration)/.test(p)?"t":/^(border|outline|column|accent)/.test(p)?"l":/shadow/.test(p)?"s":p==="stroke"?"k":/text|tspan/.test(sel)?"t":"f";
function split(css){const o=[];let d=0,q="",s=0;for(let i=0;i<=css.length;i++){const c=css[i];if(q){if(c===q)q="";continue;}if(c==='"'||c==="'")q=c;else if(c==="(")d++;else if(c===")")d--;else if((c===";"&&!d)||i===css.length){const t=css.slice(s,i),k=t.indexOf(":");if(k>0)o.push([t.slice(0,k).trim(),t.slice(k+1).trim()]);s=i+1;}}return o;}
const HASC=/#[0-9a-f]{3,8}\b|rgba?\(|hsla?\(|color|var\(--|(?<![\w-])(?:white|black)(?![\w-])/i;
/* จอภาพเคลื่อนไหวที่มืดอยู่แล้วไม่แตะ */
const STAGE=".an-stage,.sg,[data-dark],canvas",SKIP=/\.an-(?:stage|svg)|\.sg\b|\.kt-x/;
function decls(css,sel,E,imp){let o="";for(const[p,v0]of split(css)){if(!PROP.test(p))continue;let v=v0,im=imp||"";if(/!important\s*$/.test(v)){v=v.replace(/\s*!important\s*$/,"");im=" !important";}
    if(p.startsWith("--")){if(HASC.test(v)&&!/^--(?:font|mono|serif|fd|fb|fm)/.test(p)&&!/url\(/.test(v))for(const r of"btlsfk")o+=`--n${r}-${p.slice(2)}:${E.val(v,r)}${im};`;continue;}
    o+=`${p}:${E.val(v,roleOf(p,sel))}${im};`;}return o;}
/* อ่านจากข้อความ CSS จริง เพราะ cssText ของเบราว์เซอร์ทำค่า border ที่ใช้ var() หาย */
function rules(css,E,keep){let o="",i=0;const n=css.length;while(i<n){let a=i,q="";for(;i<n;i++){const c=css[i];if(q){if(c==="\\")i++;else if(c===q)q="";continue;}if(c==='"'||c==="'")q=c;else if(c==="{"||c===";")break;}
    if(i>=n)break;const sel=css.slice(a,i).trim();if(css[i]===";"){i++;continue;}let d=1,b=++i;q="";for(;i<n&&d;i++){const c=css[i];if(q){if(c==="\\")i++;else if(c===q)q="";continue;}if(c==='"'||c==="'")q=c;else if(c==="{")d++;else if(c==="}")d--;}
    const body=css.slice(b,i-1);if(sel[0]==="@"){if(/^@(?:media|supports|container|layer)/.test(sel)&&!/print|prefers-color-scheme/.test(sel)){const x=rules(body,E,keep);if(x)o+=sel+"{"+x+"}\n";}continue;}
    if(SKIP.test(sel)||(keep&&!keep.test(sel)))continue;const x=decls(body,sel,E);if(x)o+=sel+"{"+x+"}\n";
    /* คลาสเดียวกันอาจใช้กับตัวหนังสือในรูป ซึ่งต้องสว่างกว่าพื้นรูปทรง */
    const m=!/text|tspan|:(?:before|after)/.test(sel)&&body.match(/(?:^|[;{\s])fill\s*:\s*([^;}]+)/);if(m&&HASC.test(m[1])){const im=/!important/.test(m[1])?"!important":"";o+=cut(sel).map(q=>q+":is(text,tspan)").join(",")+"{fill:"+E.val(m[1].replace("!important","").trim(),"t")+im+"}\n";}}return o;}
function cut(q){const o=[];let d=0,s=0;for(let i=0;i<=q.length;i++){const c=q[i];if(c==="("||c==="[")d++;else if(c===")"||c==="]")d--;else if((c===","&&!d)||i===q.length){o.push(q.slice(s,i).trim());s=i+1;}}return o;}
const RAW={};
function raw(x){const e=x.ownerNode;let t="";if(e&&e.tagName==="STYLE")t=e.textContent;else if(x.href){if(RAW[x.href]===undefined){RAW[x.href]="";if(new URL(x.href).origin===location.origin)try{const r=new XMLHttpRequest();r.open("GET",x.href,false);r.send();if(r.status<400)RAW[x.href]=r.responseText;}catch(z){}}t=RAW[x.href];}return t.replace(/\/\*[\s\S]*?\*\//g,"");}
/* รายละเอียดที่เลือกเอง: ไฮไลต์เป็นตัวหนังสือสีทอง จุดนำหน้าเป็นสีประจำบท */
const EXTRA=`html:root:root{color-scheme:dark!important}body{-webkit-font-smoothing:antialiased}img{filter:brightness(.93)}`+
  `html body :is(.hk,mark,.hl):not(#z){background:none!important;box-shadow:none!important;color:#FFD877!important;font-weight:600}html .ln-i::before{background:var(--nt-sk,var(--nt-a,#8FD8FA))!important;opacity:1!important}`;
/* รูปที่ไม่ได้ระบุสี เบราว์เซอร์ใช้สีดำ จึงตั้งสีเริ่มต้นเป็นขาวนวล (ความสำคัญต่ำสุด สีที่ระบุไว้ชนะเสมอ) */
const BASE=`:where(svg:not([fill],.an-svg,.an-stage *,.sg,.sg *,[data-dark] *)){fill:#F3F7FC}:where(mask,clipPath){fill:#000}\n`;
const S=new WeakMap();
window.NIGHTINK=function(d,on,keep){let s=S.get(d);const w=d.defaultView;if(!w)return;
  if(!on){if(s){s.on=false;s.mo.disconnect();s.a.disabled=s.b.disabled=true;}return;}
  if(!s){s={ids:{},n:0};s.a=d.createElement("style");s.b=d.createElement("style");s.a.id="nxa";s.b.id="nxb";
    s.mo=new MutationObserver(ms=>{let css=false;for(const m of ms){if(m.type==="attributes"){inline(m.target);continue;}m.addedNodes.forEach(n=>{if(n.nodeType!==1||n===s.a||n===s.b)return;if(/^(STYLE|LINK)$/.test(n.tagName)){css=true;if(n.tagName==="LINK")n.addEventListener("load",later);}else{inline(n);n.querySelectorAll("[style],[fill],[stroke],[stop-color]").forEach(inline);if(n.querySelector("style"))css=true;}});if(m.target.tagName==="STYLE"&&m.target!==s.a&&m.target!==s.b)css=true;}if(css)later();});
    let t;const later=()=>{clearTimeout(t);t=setTimeout(()=>{if(s.on)sheet();},30);};s.later=later;S.set(d,s);
    /* สีพื้นหน้าเดิม ใช้แยกพื้นหน้าออกจากการ์ด */
    const bg=x=>{const p=parse(w.getComputedStyle(x).backgroundColor);return p&&p[3]>.5?p:null;};const ap=d.getElementById("app");s.E=engine((ap&&bg(ap))||bg(d.body)||bg(d.documentElement));}
  s.keep=keep;const E=s.E;
  function sheet(){let o="";for(const x of d.styleSheets){if(x.ownerNode===s.a||x.ownerNode===s.b)continue;const c=rules(raw(x),E,s.keep);o+=x.media&&x.media.mediaText?`@media ${x.media.mediaText}{${c}}`:c;}s.a.textContent=(s.keep?"":BASE)+o+EXTRA;if(d.documentElement.lastChild!==s.b)d.documentElement.append(s.a,s.b);/* ท้ายสุด เพราะบางหน้ามีสไตล์ใน body */}
  function inline(e){if(s.keep||!e.getAttribute)return;const st=e.getAttribute("style")||"",at=["fill","stroke","stop-color"].map(k=>[k,e.getAttribute(k)]).filter(x=>x[1]&&x[1]!=="none"&&!/^url|currentcolor|transparent/i.test(x[1]));let k="";
    if((HASC.test(st)||at.length)&&!e.closest(STAGE+",mask")){const sel=e.tagName.toLowerCase(),big=(sel==="rect"&&+e.getAttribute("height")>=16&&+e.getAttribute("width")>=16)||(/circle|ellipse/.test(sel)&&+(e.getAttribute("r")||e.getAttribute("rx"))>=9),a=at.map(([p,v])=>{const inS=new RegExp("(^|;)\\s*"+p+"\\s*:").test(st);return inS?"":`${p}:${E.val(v,p==="stroke"?"k":/text|tspan/.test(sel)?"u":big?"r":"f")};`}).join(""),b=decls(st,sel,E," !important");k=a+"|"+b+(b||a?"|"+/^(?:g|svg|a)$/.test(sel):"");if(k==="|")k="";
      if(k&&!s.ids[k]){const id=s.ids[k]=++s.n,gf=/^(?:g|svg|a)$/.test(sel)&&((split(st).find(x=>x[0]==="fill")||[])[1]||e.getAttribute("fill")),gt=gf&&HASC.test(gf)?`:where([data-nx="${id}"]) :where(text:not([fill],[style*="fill"])){fill:${E.val(gf.replace(/!important/,""),"t")}}`:"";s.b.append(d.createTextNode((a?`:where([data-nx="${id}"]){${a}}`:"")+(b?`[data-nx="${id}"]{${b}}`:"")+gt+"\n"));}}
    const v=k?String(s.ids[k]):null;if(v!==e.getAttribute("data-nx")){if(v)e.setAttribute("data-nx",v);else e.removeAttribute("data-nx");}}
  s.a.disabled=s.b.disabled=false;s.on=true;sheet();d.querySelectorAll("[style],[fill],[stroke],[stop-color]").forEach(inline);
  s.mo.observe(d.documentElement,{subtree:true,childList:true,attributes:true,attributeFilter:["style","fill","stroke"]});s.a.disabled=false;s.b.disabled=!!keep;};
})();
