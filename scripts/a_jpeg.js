const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();const p=await b.newPage();
for(const f of process.argv.slice(2)){await p.goto('file://'+require('path').resolve(f));const el=await p.$('img');await el.screenshot({path:f.replace('.png','.jpg'),type:'jpeg',quality:60});}
await b.close();})();
