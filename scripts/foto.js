const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
for(const [n,w,h,m] of [['desk',1366,850,false],['mov',390,844,true]]){
 const c=await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:m?2:1,isMobile:m});const p=await c.newPage();
 const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',x=>x.type()==='error'&&errs.push(x.text()));
 await p.goto('file://'+process.argv[2]);await p.waitForTimeout(1200);
 await p.evaluate(async()=>{for(let y=0;y<document.body.scrollHeight;y+=600){scrollTo(0,y);await new Promise(r=>setTimeout(r,120))}scrollTo(0,0)});await p.waitForTimeout(900);
 await p.screenshot({path:process.argv[3]+'/'+n+'-full.png',fullPage:true});
 console.log(n,'overflowX',await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth),'errs',errs.join('|'));
 await c.close();}
await b.close();})();
