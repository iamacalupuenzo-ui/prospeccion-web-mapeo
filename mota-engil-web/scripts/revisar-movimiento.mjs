import { chromium } from 'playwright';
import { mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';
process.chdir(fileURLToPath(new URL('../',import.meta.url)));
const url=process.argv[2] || 'http://127.0.0.1:4322/';
const salida='referencia/propio/movimiento';
await mkdir(salida,{recursive:true});
const browser=await chromium.launch({channel:'chrome'});
const informe=[];
for(const width of [1440,390]){
  const page=await browser.newPage({viewport:{width,height:960}});
  const errores=[];page.on('pageerror',e=>errores.push(e.message));
  await page.goto(url,{waitUntil:'networkidle'});
  await page.evaluate(()=>document.fonts.ready);
  const palabras=page.locator('[data-palabra]');
  const tiempos=await palabras.evaluateAll(els=>els.map(el=>{
    const a=el.getAnimations()[0];return a?{tiempo:a.effect.getTiming(),keyframes:a.effect.getKeyframes()}:null;
  }));
  // Repetir la línea de tiempo ya cargada permite capturar tiempos exactos sin depender de la red.
  for(const tiempo of [200,600,1200,2600]){
    await page.evaluate(t=>document.querySelectorAll('[data-palabra],[data-hero-entrada]').forEach(el=>el.getAnimations().forEach(a=>{a.pause();a.currentTime=t;})),tiempo);
    await page.screenshot({path:`${salida}/${width}-titulo-${tiempo}.png`});
  }
  const entrada=await page.locator('#nosotros').evaluate(el=>el.getBoundingClientRect().top+scrollY);
  await page.evaluate(y=>scrollTo({top:y,behavior:'instant'}),entrada-600);
  await page.waitForTimeout(80);
  await page.screenshot({path:`${salida}/${width}-entrada-inicio.png`});
  await page.waitForTimeout(240);
  await page.screenshot({path:`${salida}/${width}-entrada-mitad.png`});
  await page.waitForTimeout(700);
  await page.screenshot({path:`${salida}/${width}-entrada-final.png`});
  const foto=page.locator('[data-foto-metodo]').first();
  await foto.evaluate(el=>{el.loading='eager';return el.decode();});
  const top=await foto.evaluate(el=>el.parentElement.getBoundingClientRect().top+scrollY);
  const estados=[];
  for(const [nombre,progreso] of [['inicio',0],['mitad',.5],['final',1]]){
    await page.evaluate(({top,progreso})=>scrollTo({top:top-innerHeight+innerHeight*.8*progreso,behavior:'instant'}),{top,progreso});
    await page.waitForTimeout(70);
    const estilo=await foto.evaluate(el=>({opacidad:Number(getComputedStyle(el).opacity),transformacion:getComputedStyle(el).transform}));
    estados.push({nombre,...estilo});
    assert(Math.abs(estilo.opacidad-progreso)<.02,`Revelado incorrecto ${width}: ${nombre}`);
    await page.screenshot({path:`${salida}/${width}-metodo-${nombre}.png`});
  }
  const sectores=page.locator('.sector');
  await sectores.first().scrollIntoViewIfNeeded();
  await page.waitForTimeout(700);
  await page.mouse.move(0,0);
  await page.waitForTimeout(500);
  await page.locator('#areas').screenshot({path:`${salida}/${width}-sector-antes.png`,style:'.cabecera,.saltar{visibility:hidden!important}'});
  await sectores.first().hover();await page.waitForTimeout(200);
  await page.locator('#areas').screenshot({path:`${salida}/${width}-sector-mitad.png`,style:'.cabecera,.saltar{visibility:hidden!important}'});
  await page.waitForTimeout(250);
  const opacidad=await sectores.first().locator('img').evaluate(el=>Number(getComputedStyle(el).opacity));
  assert(Math.abs(opacidad-.55)<.01);
  await page.locator('#areas').screenshot({path:`${salida}/${width}-sector-despues.png`,style:'.cabecera,.saltar{visibility:hidden!important}'});
  for(const columna of [0,1]){
    const ficha=page.locator('.foto-ficha').nth(columna);
    await ficha.scrollIntoViewIfNeeded();await page.waitForTimeout(800);await page.mouse.move(0,0);await page.waitForTimeout(450);
    await ficha.screenshot({path:`${salida}/${width}-ficha-${columna}-antes.png`});
    await ficha.hover();await page.waitForTimeout(450);
    const escala=await ficha.locator('img').evaluate(el=>new DOMMatrix(getComputedStyle(el).transform).a);
    assert(Math.abs(escala-1.04)<.001);
    await ficha.screenshot({path:`${salida}/${width}-ficha-${columna}-despues.png`});
    await page.mouse.move(0,0);await page.waitForTimeout(450);
    assert.equal(await ficha.locator('img').evaluate(el=>getComputedStyle(el).transform),'none');
  }
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.waitForTimeout(80);
  assert.equal(await page.evaluate(()=>document.getAnimations().filter(a=>a.playState==='running').length),0);
  assert.equal(errores.length,0,errores.join('\n'));
  informe.push({width,tiempos,estados,opacidadSector:opacidad,errores});
  console.log(`${width}px: título, entrada, revelado 0/50/100 %, hover de sector y zoom correctos.`);
  await page.close();
}
await browser.close();
await writeFile(`${salida}/informe.json`,JSON.stringify(informe,null,2));
