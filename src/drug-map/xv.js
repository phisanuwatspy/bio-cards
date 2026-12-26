const { chromium } = require('playwright');(async()=>{const b=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required']});const W=t=>new Promise(r=>setTimeout(r,t));
const p=await b.newPage({viewport:{width:390,height:844}});p.on('pageerror',e=>console.log('ERR',e.message));p.on('response',r=>r.status()>=400&&console.log(r.status(),r.url()));await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(1500);await p.mouse.click(5,5);
await p.evaluate(()=>{window.LOG=[];const o=voSay;voSay=(r,s)=>{LOG.push(r.join('+'));const q=o(r,s);q.then(x=>LOG.push('='+x));return q};window.ROW=[];new MutationObserver(()=>{const n=[...document.querySelectorAll('.exam .now')].map(e=>e.dataset.exr||'c').join();if(n!==ROW[ROW.length-1])ROW.push(n)}).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['class']});
 VO.rate=4;SEEN.add('Losartan');openDrug('Losartan',{deep:true});HTML.classList.add('up')});
let sh=0;for(let i=0;i<120;i++){await W(500);const s=await p.evaluate(()=>[ROW[ROW.length-1],VO.src]);if(s[0]==='a'&&!sh){sh=1;await p.evaluate(()=>document.querySelector('.exam').scrollIntoView());await W(200);await p.screenshot({path:'xv0.png'})}if(i>20&&!s[1])break}
console.log('auto',await p.evaluate(()=>JSON.stringify([LOG.splice(0),ROW.splice(0)])));
await p.click('[data-exr=k]');await W(900);console.log('tap k',await p.evaluate(()=>JSON.stringify([LOG.splice(0),ROW.splice(0),VO.src])));
await p.click('[data-exr=k]');await W(400);console.log('tap again',await p.evaluate(()=>[VO.src,ROW.splice(0)]));
await p.click('[data-exself]');await W(200);await p.click('[data-exr=d]');await W(900);console.log('self d',await p.evaluate(()=>JSON.stringify([LOG.splice(0),VO.src])));await p.screenshot({path:'xv1.png'});
await p.click('[data-exself]');await p.evaluate(()=>{SEEN.add('Prednisolone');openDrug('Prednisolone',{deep:true})});await W(500);await p.evaluate(()=>voExam());await W(900);await p.click('[data-exsys=RESP]');await W(900);console.log('sys',await p.evaluate(()=>JSON.stringify(LOG.splice(0))));
await p.evaluate(()=>go(null));await W(300);console.log('leave',await p.evaluate(()=>[VO.src,VO.el.paused]));
console.log(await p.evaluate(()=>{let bad=[],n=0;for(const k in EXAM){for(const e of EXAM[k]){EXSYS=e[0];const q=exPack(k);n++;if(q!=='x'+String(n-1).padStart(3,'0')||[...XC].some(c=>!cue(q+'/'+c)))bad.push(k)}}EXSYS=null;return [n,bad]}));
await p.evaluate(()=>{EXSELF=false;document.querySelector('#l-en').click();LOG.length=0;openDrug('Losartan',{deep:true})});await W(6000);console.log('en',await p.evaluate(()=>JSON.stringify([LOG,!!document.querySelector('.hear')])));
await b.close()})()
