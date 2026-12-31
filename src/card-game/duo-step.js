// คอนโซลของเกม: ให้หน้านี้เล่นเองทีละก้าว (ใช้ทดสอบห้องแบบลิงก์สองแท็บคนละ origin: localhost กับ 127.0.0.1)  autoplay(.75)
window.autoplay=acc=>{window.AE=[];addEventListener('error',e=>AE.push(e.message));addEventListener('unhandledrejection',e=>AE.push(String(e.reason&&e.reason.stack||e.reason)));const $=i=>document.getElementById(i),T=window.setTimeout.bind(window);window.setTimeout=(f,m)=>T(f,m<3000?m/20:m>9000?m:m/3);
 return setInterval(()=>{const sh=$('sheet');if($('cont'))return $('cont').click();const j=document.querySelector('[data-pr]:not([hidden])');if(j)return j.click();if(!sh||$('ag'))return;
  if(!sh.hidden){if($('cl'))return $('cl').click();if($('nx'))return $('nx').click();const o=[...sh.querySelectorAll('[data-a]')];if(o.length)(Math.random()<acc?o.find(x=>x.dataset.a==='0'):o.find(x=>x.dataset.a!=='0')).click();return}
  if(!$('hand'))return;if($('bt'))return $('bt').click();const u=$('use');if(u&&!u.disabled)return u.click();
  const c=[...document.querySelectorAll('.hand .card:not(.dim):not(.sel)')];if(c.length)c[Math.floor(Math.random()*c.length)].click();else if($('end')&&!$('end').disabled)$('end').click()},60)};
