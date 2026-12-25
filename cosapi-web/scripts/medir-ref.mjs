import {chromium} from 'playwright';import fs from 'node:fs';
const url='https://www.primes.com.au/';const out={};
const b=await chromium.launch({channel:'chromium'});
const scripts=new Set(),css=[];
for(const w of [1440,390]){
 const p=await b.newPage({viewport:{width:w,height:900}});
 p.on('response',async r=>{const u=r.url(),t=r.headers()['content-type']||'';if(w===1440&&/primes\.com\.au/.test(u)&&/javascript|css/.test(t)){fs.writeFileSync('referencia/src/'+u.split('/').pop().split('?')[0].slice(-60),await r.text().catch(()=>''));}});
 await p.goto(url,{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(2500);
 out[w]=await p.evaluate(()=>{
  const q=(s,n=6)=>[...document.querySelectorAll(s)].slice(0,n).map(e=>{const c=getComputedStyle(e),r=e.getBoundingClientRect();return {tag:e.tagName,cls:(e.className+'').slice(0,50),txt:(e.innerText||'').trim().slice(0,40),ff:c.fontFamily.slice(0,40),fs:c.fontSize,fw:c.fontWeight,lh:c.lineHeight,ls:c.letterSpacing,color:c.color,bg:c.backgroundColor,pad:c.padding,rect:[Math.round(r.x),Math.round(r.y+scrollY),Math.round(r.width),Math.round(r.height)]}});
  const root=getComputedStyle(document.documentElement);const vars={};
  for(const sh of document.styleSheets){try{for(const rule of sh.cssRules){if(rule.selectorText===':root'){for(const n of rule.style){if(n.startsWith('--'))vars[n]=rule.style.getPropertyValue(n).trim()}}}}catch{}}
  return {body:q('body',1),h1:q('h1'),h2:q('h2',8),h3:q('h3',6),p:q('p',5),a:q('header a,nav a',8),btn:q('a[class*=btn],button',6),sections:q('section',14),vars:Object.fromEntries(Object.entries(vars).slice(0,60)),libs:{gsap:!!window.gsap,ScrollTrigger:!!window.ScrollTrigger,lenis:!!window.Lenis,swiper:!!window.Swiper,splide:!!window.Splide,jquery:!!window.jQuery,alpine:!!window.Alpine},scripts:[...document.scripts].map(s=>s.src).filter(Boolean),fonts:[...document.fonts].map(f=>f.family+' '+f.weight).slice(0,12)};});
 await p.close();}
fs.writeFileSync('referencia/estilos-medidos.json',JSON.stringify(out,null,1));
console.log(JSON.stringify({libs:out[1440].libs,scripts:out[1440].scripts.map(s=>s.split('/').slice(-2).join('/')).slice(0,15),fonts:out[1440].fonts,vars:Object.keys(out[1440].vars).length}));
await b.close();
