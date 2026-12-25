import {chromium} from 'playwright';
const b=await chromium.launch({channel:'chromium'});const p=await b.newPage({viewport:{width:1440,height:900}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>m.type()==='error'&&errs.push(m.text()));
await p.goto('http://localhost:4321/',{waitUntil:'networkidle'});
await p.evaluate(()=>document.querySelector('.uni .lista').scrollIntoView({block:'center'}));await p.waitForTimeout(1500);
const r=await p.evaluate(()=>{const l=document.querySelectorAll('.uni li')[1].getBoundingClientRect();return {x:l.left,y:l.top,w:l.width,h:l.height}});
let x=r.x+200,y=r.y+r.h/2;await p.mouse.move(x,y);
for(let i=0;i<60;i++){x+=14;y+=Math.sin(i/6)*4;await p.mouse.move(x,y);await p.waitForTimeout(16)}
await p.screenshot({path:process.argv[2]});
console.log('imgs',await p.evaluate(()=>document.querySelectorAll('.uni .traza img').length),'err',errs.join('|')||'ninguno');
await p.waitForTimeout(2500);console.log('tras 2.5s',await p.evaluate(()=>document.querySelectorAll('.uni .traza img').length));
// reduced motion
const c=await b.newContext({viewport:{width:1440,height:900},reducedMotion:'reduce'});const q=await c.newPage();await q.goto('http://localhost:4321/',{waitUntil:'networkidle'});
await q.evaluate(()=>document.querySelector('.uni .lista').scrollIntoView({block:'center'}));
const r2=await q.evaluate(()=>{const l=document.querySelectorAll('.uni li')[1].getBoundingClientRect();return {x:l.left,y:l.top,h:l.height}});
let a=r2.x+200;await q.mouse.move(a,r2.y+30);for(let i=0;i<40;i++){a+=14;await q.mouse.move(a,r2.y+30);}
console.log('reducido',await q.evaluate(()=>document.querySelectorAll('.uni .traza img').length));
await b.close();
