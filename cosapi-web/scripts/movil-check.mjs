import {chromium} from 'playwright';
// uso: node scripts/movil-check.mjs <ancho> <dir>  -> capturas por tramos + elementos cortados + contraste
const [w='365',dir='.']=process.argv.slice(2);
const b=await chromium.launch({channel:'chromium'});const p=await b.newPage({viewport:{width:+w,height:740},isMobile:true,hasTouch:true});
await p.goto('http://localhost:4321/',{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);
const H=await p.evaluate(()=>document.documentElement.scrollHeight);
for(let y=0,i=0;y<H;y+=700,i++){await p.evaluate(y=>scrollTo(0,y),y);await p.waitForTimeout(700);await p.screenshot({path:`${dir}/m${w}-${String(i).padStart(2,'0')}.png`});}
const r=await p.evaluate(()=>{
 const W=innerWidth,out=[];
 const lum=c=>{const m=c.match(/[\d.]+/g).map(Number);const f=v=>{v/=255;return v<=.03928?v/12.92:((v+.055)/1.055)**2.4};return .2126*f(m[0])+.7152*f(m[1])+.0722*f(m[2])};
 const bg=e=>{while(e){const c=getComputedStyle(e).backgroundColor;const m=c.match(/[\d.]+/g);if(m&&(m.length<4||+m[3]>.5))return c;e=e.parentElement}return 'rgb(255,255,255)'};
 for(const e of document.querySelectorAll('body *')){
  const s=getComputedStyle(e);if(s.display==='none'||s.visibility==='hidden')continue;
  const r=e.getBoundingClientRect();if(!r.width||!r.height)continue;
  if(e.closest('[data-marquee],.obras__pista,.lineas__pista,svg'))continue;
  if((r.right>W+1||r.left<-1)&&!e.closest('.lineas,.obras')) out.push(['fuera',e.tagName+'.'+e.className,Math.round(r.left),Math.round(r.right)]);
  if(e.children.length===0&&e.textContent.trim()&&e.scrollWidth>e.clientWidth+1&&s.overflow!=='visible') out.push(['recorta',e.tagName+'.'+e.className,e.textContent.trim().slice(0,30)]);
  if(e.children.length===0&&e.textContent.trim()){
   const a=lum(s.color),c=lum(bg(e));const k=(Math.max(a,c)+.05)/(Math.min(a,c)+.05);
   if(k<4.5&&(e.offsetParent||s.position==='fixed')) out.push(['contraste',k.toFixed(2),e.tagName+'.'+e.className,e.textContent.trim().slice(0,25),s.color,bg(e)]);
  }
 }
 return out;});
console.log('alto',H);r.forEach(x=>console.log(x.join(' | ')));await b.close();
