import { chromium } from 'playwright';
const b=await chromium.launch({channel:'chrome'});
const p=await b.newPage({viewport:{width:1440,height:960}});
p.on('console',m=>{if(m.type()==='error') console.log(m.text());});
p.on('requestfailed',r=>console.log('Falla',r.url(),r.failure()));
await p.goto('http://127.0.0.1:4322/',{waitUntil:'networkidle'});
console.log(await p.locator('.grilla-obras,.ficha,.foto-ficha').evaluateAll(els=>els.slice(0,5).map(el=>({cl:el.className,display:getComputedStyle(el).display,grid:getComputedStyle(el).gridTemplateColumns,r:el.getBoundingClientRect().toJSON()}))));
console.log(await p.locator('style').evaluateAll(els=>els.map(e=>({id:e.getAttribute('data-vite-dev-id'),css:e.textContent?.slice(0,80)}))));
await b.close();
