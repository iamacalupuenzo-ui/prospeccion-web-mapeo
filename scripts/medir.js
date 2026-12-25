const { chromium } = require('playwright');
const fs = require('fs');
const rows = fs.readFileSync(process.argv[2],'utf8').trim().split('\n').slice(1).map(l=>{const [empresa,sector,ciudad,url,rep,desc]=l.split(',');return {empresa,sector,ciudad,url,rep:+rep,desc};});
const out = process.argv[3]; const capdir = process.argv[4];
const slug = s=>s.normalize('NFD').replace(/[^\w]+/g,'-').toLowerCase();
async function medir(browser, r){
  const res = {...r, ok:false};
  const ctx = await browser.newContext({viewport:{width:1366,height:800}, ignoreHTTPSErrors:true, userAgent:'Mozilla/5.0 (X11; Linux x86_64) Chrome/120 PruebaLecturaPublica'});
  const page = await ctx.newPage(); await page.route('**/*',rt=>['media'].includes(rt.request().resourceType())?rt.abort():rt.continue()); let bytes=0, reqs=0;
  page.on('response', async resp=>{reqs++; try{const h=resp.headers()['content-length']; if(h) bytes+=+h; else {const b=await resp.body(); bytes+=b.length;}}catch{}});
  const t0=Date.now(); let certErr=false; try{await require('https').get(r.url,{timeout:8000},()=>{}).on('error',e=>{if(/cert|CERT|altnames|self.signed/.test(e.message))certErr=true;}); await new Promise(z=>setTimeout(z,3000));}catch{}
  try{
    const resp = await page.goto(r.url,{waitUntil:'load',timeout:40000});
    res.ms = Date.now()-t0; res.status = resp.status(); res.finalUrl = page.url(); res.https = page.url().startsWith('https'); res.certErr = certErr;
    await page.waitForTimeout(1500);
    res.kb = Math.round(bytes/1024); res.reqs=reqs;
    const d = await page.evaluate(()=>{
      const q=s=>document.querySelectorAll(s).length;
      const html=document.documentElement.outerHTML;
      const years=[...document.body.innerText.matchAll(/(?:©|copyright|derechos reservados)[^\d]{0,40}((?:19|20)\d\d)(?:\s*[-–]\s*((?:19|20)\d\d))?/gi)].map(m=>+(m[2]||m[1]));
      const nested=[...document.querySelectorAll('table table')].length;
      const emails=[...new Set([...document.body.innerText.matchAll(/[\w.+-]+@[\w-]+(?:\.[\w-]+)+/g)].map(m=>m[0].toLowerCase()).concat([...document.querySelectorAll('a[href^="mailto:"]')].map(a=>a.href.replace('mailto:','').split('?')[0].toLowerCase())))];
      const jq=(html.match(/jquery[-.]?(\d+\.\d+)/i)||[])[1];
      return {title:document.title, viewportMeta:!!document.querySelector('meta[name=viewport]'), tables:q('table'), nested, obsolete:q('font,center,marquee,frameset,frame,blink,applet,embed[src*=".swf"],object[type*="flash"]'), copyYear:years.length?Math.max(...years):null, emails, jq, gen:(document.querySelector('meta[name=generator]')||{}).content||''};
    });
    Object.assign(res,d);
    await page.screenshot({path:`${capdir}/${slug(r.empresa)}-desktop.png`});
    const m = await browser.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,isMobile:true,ignoreHTTPSErrors:true,hasTouch:true});
    const mp = await m.newPage();
    await mp.goto(r.url,{waitUntil:'load',timeout:40000}).catch(()=>{});
    await mp.waitForTimeout(1500);
    res.overflow = await mp.evaluate(()=>document.documentElement.scrollWidth - window.innerWidth);
    res.smallFont = await mp.evaluate(()=>{let t=0,s=0;document.querySelectorAll('p,li,a,span,td').forEach(e=>{if(e.children.length||!e.textContent.trim())return;t++;if(parseFloat(getComputedStyle(e).fontSize)<12)s++;});return t?+(s/t).toFixed(2):0;});
    await mp.screenshot({path:`${capdir}/${slug(r.empresa)}-movil.png`});
    await m.close();
    res.ok=true;
  }catch(e){res.err=String(e.message).split('\n')[0].slice(0,120);}
  await ctx.close(); return res;
}
(async()=>{
  const browser=await chromium.launch(); const results=[]; let i=0;
  const worker=async()=>{while(i<rows.length){const r=rows[i++];const x=await medir(browser,r);results.push(x);console.log(x.ok?'ok ':'ERR',r.empresa,x.err||'');}};
  await Promise.all([worker(),worker()]);
  fs.writeFileSync(out,JSON.stringify(results,null,1)); await browser.close();
})();
