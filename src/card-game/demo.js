// เล่นอัตโนมัติจนมีตัวละครในสนาม n ตัว ไว้ถ่ายจอ: await demo(3)
window.demo=async n=>{const z=ms=>new Promise(r=>setTimeout(r,ms)),$=i=>document.getElementById(i);if($('out'))$('out').click();$('new').click();
 for(let k=0;k<200&&document.querySelectorAll('.unit').length<n;k++){await z(120);const sh=$('sheet');if(!sh.hidden){if($('cl'))$('cl').click();else if($('nx'))$('nx').click();else{if($('ff'))$('ff').click();sh.querySelector('[data-a="0"]').click()}continue}
  const u=$('use');if(u&&!u.disabled){u.click();continue}const c=document.querySelector('.hand .k-ch:not(.dim):not(.sel)');if(c)c.click();else if($('end')&&!$('end').disabled)$('end').click()}
 await z(1300);return document.querySelectorAll('.unit').length};
// ดวลอัตโนมัติจนสองฝั่งมีตัวละครรวมกัน n ตัว
window.demoD=async(n,bl=2)=>{const z=ms=>new Promise(r=>setTimeout(r,ms)),$=i=>document.getElementById(i);if($('out'))$('out').click();document.querySelector('[data-m=duel]').click();document.querySelector(`[data-bl="${bl}"]`).click();$('new').click();
 for(let k=0;k<300&&document.querySelectorAll('.unit').length<n;k++){await z(90);if($('ag'))$('ag').click();if($('bt')){$('bt').click();continue}const sh=$('sheet');if(!sh.hidden){if($('cl'))$('cl').click();else if($('nx'))$('nx').click();else sh.querySelector('[data-a="0"]').click();continue}
  const u=$('use');if(u&&!u.disabled){u.click();continue}const c=document.querySelector('.hand .k-ch:not(.dim):not(.sel)');if(c&&document.querySelectorAll('#team .unit').length<3)c.click();else if($('end')&&!$('end').disabled)$('end').click()}
 return document.querySelectorAll('.unit').length};
