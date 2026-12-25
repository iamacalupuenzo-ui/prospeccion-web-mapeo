import {chromium} from 'playwright';
const b=await chromium.launch({channel:'chromium'});const p=await b.newPage({viewport:{width:1440,height:900}});
await p.goto('https://www.primes.com.au/',{waitUntil:'commit'});
const t0=Date.now();
for(const ms of [200,600,1000,1600,2600,4000]){await p.waitForTimeout(Math.max(0,ms-(Date.now()-t0)));await p.screenshot({path:`referencia/capturas/hero-${ms}.png`,timeout:15000}).catch(()=>{});}
await b.close();
