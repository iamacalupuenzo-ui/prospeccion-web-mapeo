import { chromium } from 'playwright';
import { writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';
process.chdir(fileURLToPath(new URL('../',import.meta.url)));
const url=process.argv[2]||'http://127.0.0.1:4323/prospeccion-web-mapeo/mota-engil/';
const browser=await chromium.launch({channel:'chrome'});
const page=await browser.newPage({viewport:{width:1440,height:960},reducedMotion:'reduce'});
await page.goto(url,{waitUntil:'networkidle'});
const enlaces=await page.locator('a[href^="https:"]').evaluateAll(els=>[...new Set(els.map(el=>el.href))]);
const resultados=[];
for(let i=0;i<enlaces.length;i+=4){
  resultados.push(...await Promise.all(enlaces.slice(i,i+4).map(async url=>{
    try{const r=await page.request.get(url,{timeout:25000});return {url,estado:r.status(),destino:r.url()};}
    catch(e){return {url,error:e.message};}
  })));
}
const pares=[
  ['Tinta / amarillo','#16181a','#f7a30a'],['Principal / papel','#16181a','#e4e3de'],
  ['Secundario / papel','#585c62','#e4e3de'],['Principal / claro','#16181a','#f4f3f0'],
  ['Secundario / claro','#585c62','#f4f3f0'],['Papel / carbón','#e4e3de','#16181a'],
  ['Secundario oscuro / carbón','#a9adb0','#16181a'],['Amarillo / carbón','#f7a30a','#16181a'],
  ['Azul oscuro / claro','#003d93','#f4f3f0'],['Azul / papel','#005ec4','#e4e3de'],
];
const luminancia=hex=>{const c=hex.match(/\w\w/g).map(v=>parseInt(v,16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);return c[0]*.2126+c[1]*.7152+c[2]*.0722;};
const contraste=pares.map(([nombre,a,b])=>{const l=[luminancia(a),luminancia(b)].sort((a,b)=>b-a);const ratio=(l[0]+.05)/(l[1]+.05);return {nombre,a,b,ratio:Number(ratio.toFixed(2)),cumple:ratio>=4.5};});
assert(contraste.every(c=>c.cumple),'Hay pares de texto bajo 4.5:1');
const origen=new URL(url);
const recursos=await page.evaluate(()=>performance.getEntriesByType('resource').map(r=>r.name));
const fueraBase=recursos.filter(r=>new URL(r).origin===origen.origin&&!new URL(r).pathname.startsWith(origen.pathname));
assert.equal(fueraBase.length,0,'Hay recursos fuera de BASE');
await page.locator('.foto-ficha').first().hover();
assert.equal(await page.locator('.foto-ficha img').first().evaluate(e=>getComputedStyle(e).transform),'none','Hay zoom con movimiento reducido');
const tactil=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
await tactil.goto(url,{waitUntil:'networkidle'});
assert.equal(await tactil.evaluate(()=>matchMedia('(hover:none)').matches),true);
assert.equal(await tactil.locator('.sector img').first().evaluate(e=>Number(getComputedStyle(e).opacity)),.18);
await tactil.locator('.menu-boton').tap();
assert.equal(await tactil.locator('.menu-boton').getAttribute('aria-expanded'),'true');
await tactil.locator('#navegacion a').first().tap();
assert.equal(await tactil.locator('.menu-boton').getAttribute('aria-expanded'),'false');
await tactil.close();
const sinJS=await browser.newPage({javaScriptEnabled:false,viewport:{width:390,height:844}});
await sinJS.goto(url,{waitUntil:'networkidle'});
assert.equal(await sinJS.locator('[data-palabra]').first().evaluate(e=>getComputedStyle(e).opacity),'1');
assert.equal(await sinJS.locator('[data-foto-metodo]').first().evaluate(e=>getComputedStyle(e).opacity),'1');
await sinJS.close();
await writeFile('referencia/propio/contenido.json',JSON.stringify({enlaces:resultados,contraste,fueraBase,recursos,tactil:'correcto',sinJS:'contenido visible',zoomReducido:'desactivado'},null,2));
console.log(JSON.stringify({enlaces:resultados.length,fallasEnlaces:resultados.filter(r=>r.error||r.estado>=400),contraste,fueraBase},null,2));
await browser.close();
if(resultados.some(r=>r.error||r.estado>=400))process.exitCode=1;
