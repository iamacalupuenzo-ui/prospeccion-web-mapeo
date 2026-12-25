const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage();
for(const id of process.argv.slice(2)){try{await p.goto('https://www.cosapi.com.pe/Site/Index.aspx?aID='+id,{waitUntil:'load',timeout:40000});
const t=await p.evaluate(()=>{const c=document.querySelector('#contenido,.contenido,#content,.content,main')||document.body;return c.innerText});
console.log('=== aID',id,'\n'+t.replace(/\n{2,}/g,'\n').split("NOSOTROS\nQUIÉNES")[0].slice(0,2600));}catch(e){console.log(id,'err')}}
await b.close();})();
