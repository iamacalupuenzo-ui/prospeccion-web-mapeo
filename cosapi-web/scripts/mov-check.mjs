import {chromium} from 'playwright';
const b=await chromium.launch({channel:'chromium'});
for(const rm of ['no-preference','reduce']){
 const p=await b.newPage({viewport:{width:1440,height:900},reducedMotion:rm});
 await p.goto('http://localhost:4321/',{waitUntil:'commit'});
 const t=[];for(const ms of [150,700,1600,3000]){await p.waitForTimeout(ms-(t.at(-1)?.ms||0));t.push({ms,op:await p.evaluate(()=>{const m=document.querySelector('.portada__medio'),h=document.querySelector('h1');return m&&h?[(+getComputedStyle(m).opacity).toFixed(2),(+getComputedStyle(h).opacity).toFixed(2)].join('/'):'-'})});}
 await p.waitForLoadState('networkidle');
 await p.evaluate(()=>document.querySelector('#obras').scrollIntoView());
 const a=await p.evaluate(()=>getComputedStyle(document.querySelector('.obras .fila')).transform);await p.waitForTimeout(1500);
 const c=await p.evaluate(()=>getComputedStyle(document.querySelector('.obras .fila')).transform);
 console.log(rm,'portada(medio/h1):',JSON.stringify(t.map(x=>x.ms+'ms '+x.op)),'| cinta se mueve:',a!==c);
 await p.close();}
await b.close();
