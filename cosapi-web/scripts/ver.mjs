import {chromium} from 'playwright';
// uso: node scripts/ver.mjs <ancho> <salida.png> [scrollY] [alto]
const [w,out,y='0',h='900']=process.argv.slice(2);
const b=await chromium.launch({channel:'chromium'});const p=await b.newPage({viewport:{width:+w,height:+h},isMobile:+w<=480,deviceScaleFactor:1});
const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>m.type()==='error'&&errs.push(m.text()));
await p.goto('http://localhost:4321/',{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);
await p.evaluate(y=>scrollTo(0,+y),y);await p.waitForTimeout(2200);
await p.screenshot({path:out});
console.log('desborde',await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth),'errores',errs.join('|')||'ninguno');
await b.close();
