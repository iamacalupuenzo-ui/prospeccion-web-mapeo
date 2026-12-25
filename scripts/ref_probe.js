const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
for(const u of process.argv.slice(2)){const c=await b.newContext({viewport:{width:1440,height:900}});const p=await c.newPage();
 try{await p.goto(u,{waitUntil:'load',timeout:30000});await p.waitForTimeout(3000);
 const n=u.replace(/\W+/g,'_').slice(0,40);await p.screenshot({path:'/tmp/claude-1000/s/051823361089/scratchpad/ref/'+n+'.png'});
 const info=await p.evaluate(()=>({t:document.title,out:[...document.querySelectorAll('a')].map(a=>a.href).filter(h=>/visit|http/.test(h)&&!/awwwards/.test(h)).slice(0,5),scripts:[...document.scripts].map(s=>s.src).filter(s=>/gsap|lenis|scrolltrigger|webflow|framer|three/i.test(s)).slice(0,5)}));console.log(u,JSON.stringify(info).slice(0,400));}catch(e){console.log(u,'ERR',e.message.split('\n')[0])}
 await c.close();}
await b.close();})();
