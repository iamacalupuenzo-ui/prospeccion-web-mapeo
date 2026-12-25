const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1366,height:800}});
await p.goto(process.argv[2],{waitUntil:'load',timeout:40000});await p.waitForTimeout(1500);
const nav=await p.evaluate(()=>[...document.querySelectorAll('a')].filter(a=>a.innerText.trim()&&a.href.startsWith('http')).map(a=>a.innerText.trim().replace(/\s+/g,' ')+' | '+a.href));
console.log([...new Set(nav)].slice(0,90).join('\n'));
console.log('---TEXT---\n'+(await p.innerText('body')).replace(/\n{2,}/g,'\n').slice(0,3500));
await b.close();})();
