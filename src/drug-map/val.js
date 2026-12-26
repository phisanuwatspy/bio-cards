const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const p=await b.newPage({viewport:{width:900,height:600}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));await p.goto((process.argv[2].startsWith('http')?'':'file://')+process.argv[2]);await p.waitForTimeout(1200);
console.log(await p.evaluate(async()=>{const out={bad:[],ways:{},steps:{}};const w=ms=>new Promise(r=>setTimeout(r,ms));
 for(const k in WAY)for(const n of WAY[k])if(!DATA.cats[n])out.bad.push('way? '+n);for(const n in ALSO)if(!DATA.cats[n])out.bad.push('also? '+n);
 for(const n of ALL){const J=journey(n);out.ways[J.w]=(out.ways[J.w]||0)+1;for(const s of J.S)if(!s.t||!s.c||/undefined|null/.test(s.t+s.c)||s.p.some(q=>q.some(v=>!isFinite(v))))out.bad.push('j '+n);if(J.s&&!DATA.cats[n].some(c=>SYS[c].organ===J.org))out.bad.push('org '+n);}
 // whole film for a spread of drugs
 for(const n of ['Aspirin','Prednisolone','Vitamin D3','Regular insulin','Salbutamol','Latanoprost','Permethrin','Trastuzumab','Lithium','Probiotics','NAC bladder','Loperamide','Naloxone']){startFilm(n);const N=FILM.steps.length;out.steps[n]=N;for(let k=1;k<N;k++){filmStep(k);await w(30);if(!FILM.on)out.bad.push('film '+n+k)}leaveFilm();await w(20);if(FILM.on||QZ.on)out.bad.push('end '+n);}
 go(null);
 // quiz all drugs
 for(const n of ALL){startQuiz(n);const o=[...document.querySelectorAll('[data-w]')].map(x=>x.dataset.w);if(o.length!==4||!DATA.cats[n].includes(o.find(s=>DATA.cats[n].includes(s)))||o.filter(s=>DATA.cats[n].includes(s)).length!==1)out.bad.push('q '+n);document.querySelector('[data-w="'+DATA.cats[n][0]+'"]').click();if(QZ.step===1)document.querySelector('[data-how="'+modeOf(n)+'"]').click();if(QZ.step!==2||QZ.miss)out.bad.push('qa '+n);if(/undefined|null/.test(document.querySelector('#qz').innerText))out.bad.push('txt '+n);endQuiz();}
 for(let i=0;i<STORIES.length;i++){startStory(i);for(let k=0;k<=STORIES[i].s.length;k++){STORY.k=k;runStep();await w(15);if(!STORY.on)out.bad.push('st '+i+k);const x=STORIES[i].s[k];if(x&&depthOf(st)!==STLV[x.lv][0])out.bad.push('sd '+i+k)}}endStory();
 // tap body in quiz, zoom drilling must not answer
 go(null);startQuiz('Metoprolol');for(let i=0;i<20;i++)drillFeed(1,100,300,200);if(QZ.step!==0)out.bad.push('drill answered');go('heart');out.tap=[QZ.step,QZ.miss,st.org];document.querySelector('[data-a=x]').click();
 LANG='en';render();for(const n of ['Aspirin','Tramadol','Imatinib']){startQuiz(n);if(/[ก-๙]/.test(document.querySelector('#qz').innerText))out.bad.push('th in en '+n);endQuiz();startFilm(n);if(/[ก-๙]/.test($('#fc').innerText))out.bad.push('fth '+n);leaveFilm();}
 return JSON.stringify(out)}));console.log(errs);await b.close();})();
