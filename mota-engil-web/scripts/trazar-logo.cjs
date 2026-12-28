const sharp=require('sharp'),potrace=require('potrace'),fs=require('fs');
const [src,out]=process.argv.slice(2),K=8;
(async()=>{
 const {data,info}=await sharp(src).resize(556*K,null,{kernel:'lanczos3'}).blur(3).removeAlpha().raw().toBuffer({resolveWithObject:true});
 const W=info.width,H=info.height;
 const trazar=async(f)=>{const m=Buffer.alloc(W*H,255);for(let i=0;i<W*H;i++){const r=data[i*3],g=data[i*3+1],b=data[i*3+2];if(f(r,g,b,(i/W|0)/K))m[i]=0;}
  const png=await sharp(m,{raw:{width:W,height:H,channels:1}}).png().toBuffer();
  const svg=await new Promise((ok,no)=>potrace.trace(png,{threshold:128,turdSize:160,optTolerance:.2},(e,s)=>e?no(e):ok(s)));
  return svg.match(/ d="([^"]+)"/)[1];};
 const sat=(r,g,b)=>Math.max(r,g,b)-Math.min(r,g,b);
 const azul=await trazar((r,g,b,y)=>y<365&&b>130&&r<90);
 const naranja=await trazar((r,g,b,y)=>y<365&&r>200&&g>120&&b<130);
 const negro=await trazar((r,g,b,y)=>y<365&&Math.max(r,g,b)<85);
 const palabra=await trazar((r,g,b,y)=>y>365&&y<440&&r+g+b<480);
 const verde=await trazar((r,g,b,y)=>y>440&&g-b>28&&g-r>8);
 const p=(d,c)=>`<path fill="${c}" fill-rule="evenodd" d="${d}"/>`;
 // Versión horizontal para fondo oscuro: mismas formas; las líneas negras y el gris pasan a blanco.
 const x0=128*K,y0=58*K,alto=300*K,anchoSim=328*K,tx=anchoSim+44*K,s=2;
 const ty=(alto-(497-372)*K*s)/2;
 fs.writeFileSync(out,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${tx+290*K*s} ${alto}" role="img" aria-label="Mota-Engil Perú">`+
 `<g transform="translate(${-x0} ${-y0})">${p(azul,'#0078bd')}${p(naranja,'#f9ae40')}${p(negro,'#fff')}</g>`+
 `<g transform="translate(${tx} ${ty}) scale(${s}) translate(${-x0} ${-372*K})">${p(palabra,'#fff')}${p(verde,'#7cbb4c')}</g></svg>`);
})();
