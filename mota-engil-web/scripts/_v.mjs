import {chromium} from 'playwright';
const b=await chromium.launch({channel:'chrome'}); const out=process.argv[2];
for (const [w,h] of [[1440,900],[390,844],[320,700]]){
  const p=await b.newPage({viewport:{width:w,height:h}}); await p.goto(process.argv[3],{waitUntil:'networkidle'}); await p.waitForTimeout(1800);
  await p.screenshot({path:`${out}/${w}-portada.png`});
  const rep=[];
  for(let y=0;;y+=Math.round(h*.6)){ await p.evaluate(v=>scrollTo({top:v,behavior:'instant'}),y); await p.waitForTimeout(40);
    // visibles que arrancan una animación desde 0 estando ya en la mitad superior
    rep.push(...await p.evaluate(()=>[...document.querySelectorAll('[data-revelar]')].filter(e=>e.getAnimations().some(a=>a.playState==='running'&&a.currentTime<20)&&e.getBoundingClientRect().top<innerHeight*.5).map(e=>e.className)));
    await p.waitForTimeout(700); if(y>await p.evaluate(()=>document.body.scrollHeight)) break; }
  await p.screenshot({path:`${out}/${w}-total.png`,fullPage:true});
  await p.evaluate(()=>scrollTo({top:0,behavior:'instant'})); await p.waitForTimeout(200);
  console.log(w, await p.evaluate(()=>({sw:document.documentElement.scrollWidth,anim:document.getAnimations().filter(a=>a.playState==='running').length})), rep.length);
}
await b.close();
