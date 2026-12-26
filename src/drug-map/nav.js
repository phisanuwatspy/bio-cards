const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--autoplay-policy=document-user-activation-required']});
const c=await b.newContext({viewport:{width:390,height:760},hasTouch:true,isMobile:true});const p=await c.newPage();p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(2000);await p.screenshot({path:'n0.png'});
await p.evaluate(()=>{window.LOG=[];const s=voSay;['playing'].forEach(k=>VO.el.addEventListener(k,()=>LOG.push(VO.src+' '+VO.el.duration.toFixed(1))));});
const L=async t=>console.log(t,await p.evaluate(()=>[JSON.stringify(LOG.splice(0)),VO.src,VO.bad,$('#voask').hidden]));
await p.tap('#votop');await p.waitForTimeout(700);await L('mute');await p.tap('#votop');await p.waitForTimeout(1200);await L('unmute');
await p.evaluate(()=>go('heart'));await p.waitForTimeout(1500);await L('organ');
await p.evaluate(()=>go('heart',null,null,{deep:true}));await p.waitForTimeout(1500);await L('inside');await p.screenshot({path:'n1.png'});
await p.evaluate(()=>go('heart',null,null,{deep:true,site:'h1'}));await p.waitForTimeout(1500);await L('site');
await p.evaluate(()=>openDrug('Bisoprolol'));await p.waitForTimeout(1500);await L('drug gate');
await p.evaluate(()=>HTML.classList.add('up'));await p.waitForTimeout(600);await p.tap('#dcard [data-guess="-"]');await p.waitForTimeout(1500);await L("guessed");await p.tap("[data-listen]");await p.waitForTimeout(200);await p.tap("[data-listen]");await p.waitForTimeout(1200);await L("listen");await p.screenshot({path:'n2.png'});
await p.evaluate(()=>go('heart',st.sys,st.drug,here({mol:true,chem:true})));await p.waitForTimeout(1500);await L('atoms');
await p.evaluate(()=>go(null));await p.waitForTimeout(800);await L('home');
// ถูกบล็อก
await p.evaluate(()=>{window.BL=true;const o=HTMLMediaElement.prototype.play;HTMLMediaElement.prototype.play=function(){return BL?Promise.reject(new DOMException('x','NotAllowedError')):o.call(this)};VO.open=false;startFilm('Aspirin')});await p.waitForTimeout(1500);await L('blocked');await p.screenshot({path:'n3.png'});
await p.evaluate(()=>BL=false);{const r=await p.locator('#voask').boundingBox();await p.touchscreen.tap(r.x+r.width/2,r.y+20)};await p.waitForTimeout(1500);await L('after tap');console.log(await p.evaluate(()=>[FILM.on,FILM.k]));
await b.close();})();
