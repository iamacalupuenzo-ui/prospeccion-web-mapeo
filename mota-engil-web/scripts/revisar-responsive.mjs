import { chromium } from 'playwright';
import { mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';
process.chdir(fileURLToPath(new URL('../',import.meta.url)));
const url=process.argv[2] || 'http://127.0.0.1:4322/';
const salida=process.argv[3] || 'referencia/propio/responsive';
const browser=await chromium.launch({channel:'chrome',headless:true});
const informe={url,fecha:new Date().toISOString(),anchos:[],fallas:[]};
const secciones=['#inicio','#nosotros','#areas','#obras','#ingenieria','#certificaciones','#valor','#sostenibilidad','#empleo','#contacto','#pie'];
for(const width of [320,365,390,820,1440]){
  const page=await browser.newPage({viewport:{width,height:960},reducedMotion:'reduce'});
  const errores=[];
  page.on('pageerror',e=>errores.push(e.message));
  page.on('response',r=>{if(r.status()>=400) errores.push(`${r.status()} ${r.url()}`);});
  const dir=`${salida}/${width}`;
  await mkdir(dir,{recursive:true});
  try{
    await page.goto(url,{waitUntil:'networkidle'});
    await page.evaluate(()=>document.fonts.ready);
    await page.locator('img').evaluateAll(imgs=>imgs.forEach(img=>img.loading='eager'));
    await page.locator('img').evaluateAll(imgs=>Promise.all(imgs.map(img=>img.decode())));
    await page.screenshot({path:`${dir}/portada.png`});
    const estado=await page.evaluate(()=>({
      ancho:innerWidth,documento:document.documentElement.scrollWidth,
      h1:document.querySelectorAll('h1').length,
      anclas:Array.from(document.querySelectorAll('a[href^="#"]')).filter(a=>!document.getElementById(a.getAttribute('href').slice(1))).map(a=>a.outerHTML),
      enlacesVacios:Array.from(document.querySelectorAll('a')).filter(a=>!a.getAttribute('href')||a.getAttribute('href')==='#').map(a=>a.textContent),
      imagenesRotas:Array.from(document.images).filter(i=>!i.complete||i.naturalWidth===0).map(i=>i.src),
      animaciones:document.getAnimations().filter(a=>a.playState==='running').length,
      fuente:getComputedStyle(document.querySelector('h1')).fontFamily,
      textoHero:getComputedStyle(document.querySelector('h1')).fontSize,
      logo:(()=>{const r=document.querySelector('.logo img').getBoundingClientRect();return {ancho:r.width,alto:r.height};})(),
      robots:document.querySelector('meta[name="robots"]')?.getAttribute('content'),
      campos:Array.from(document.querySelectorAll('[data-demo] input,[data-demo] textarea')).map(e=>({tipo:e.getAttribute('type'),nombre:e.getAttribute('name')})),
    }));
    assert(estado.documento<=width,`Desborde de ${estado.documento-width}px`);
    assert.equal(estado.h1,1);assert.equal(estado.anclas.length,0);assert.equal(estado.enlacesVacios.length,0);
    assert.equal(estado.imagenesRotas.length,0);assert.equal(estado.animaciones,0);
    assert.equal(estado.logo.ancho,estado.logo.alto);assert.equal(estado.robots,'noindex');
    assert(estado.campos.every(c=>c.nombre===null),'Hay campos con nombre que podrían enviarse');
    const medidas=[];
    for(let i=0;i<secciones.length;i++){
      const el=page.locator(secciones[i]);
      await el.scrollIntoViewIfNeeded();
      const medida=await el.evaluate(el=>{
        const r=el.getBoundingClientRect();
        const titulo=el.querySelector('h1,h2');
        const invisibles=Array.from(el.querySelectorAll('[data-revelar],[data-palabra],[data-foto-metodo]')).filter(e=>getComputedStyle(e).opacity!=='1'||getComputedStyle(e).transform!=='none');
        return {id:el.id,ancho:r.width,alto:r.height,titulo:titulo?getComputedStyle(titulo).fontSize:null,invisibles:invisibles.length,desborde:document.documentElement.scrollWidth-innerWidth};
      });
      assert.equal(medida.invisibles,0,`Elementos invisibles con movimiento reducido en ${medida.id}`);
      assert(medida.desborde<=0,`Desborde en ${medida.id}`);
      medidas.push(medida);
      await el.screenshot({path:`${dir}/${String(i+1).padStart(2,'0')}.png`,style:'.cabecera,.saltar{visibility:hidden!important}'});
    }
    await page.getByRole('button',{name:'Edificaciones',exact:true}).click();
    assert.equal(await page.locator('.ficha:visible').count(),1);
    assert.equal(await page.getByRole('button',{name:'Edificaciones',exact:true}).getAttribute('aria-pressed'),'true');
    await page.locator('#obras').screenshot({path:`${dir}/filtro.png`,style:'.cabecera,.saltar{visibility:hidden!important}'});
    await page.getByRole('button',{name:'Infraestructura',exact:true}).click();
    assert.equal(await page.locator('.ficha:visible').count(),5);
    await page.getByRole('button',{name:'Todas',exact:true}).click();
    assert.equal(await page.locator('.ficha:visible').count(),6);
    if(width<810){
      await page.locator('.menu-boton').click();
      assert.equal(await page.locator('.menu-boton').getAttribute('aria-expanded'),'true');
      await page.screenshot({path:`${dir}/menu.png`});
      await page.keyboard.press('Escape');
      assert.equal(await page.locator('.menu-boton').getAttribute('aria-expanded'),'false');
      await page.locator('.menu-boton').click();
      await page.locator('#navegacion').getByRole('link',{name:'Empleo',exact:true}).click();
      assert.equal(await page.locator('.menu-boton').getAttribute('aria-expanded'),'false');
    }
    await page.locator('#nombre').fill('Prueba');
    await page.locator('#correo').fill('prueba@example.com');
    let peticiones=0;
    const contar=()=>peticiones++;
    page.on('request',contar);
    await page.getByRole('button',{name:'Probar formulario',exact:true}).click();
    await page.waitForTimeout(150);
    assert.equal(peticiones,0,'El formulario inició una petición');
    assert(await page.locator('[data-respuesta]').isVisible());
    assert.equal(await page.evaluate(()=>localStorage.length+sessionStorage.length),0);
    page.off('request',contar);
    await page.locator('#contacto').screenshot({path:`${dir}/demo.png`,style:'.cabecera,.saltar{visibility:hidden!important}'});
    assert.equal(errores.length,0,errores.join('\n'));
    informe.anchos.push({width,estado,medidas,consola:errores,resultado:'correcto'});
    console.log(`${width}px: correcto; sin desborde; 11 secciones; filtros, menú y demo verificados.`);
  }catch(error){informe.fallas.push({width,error:error.message});console.error(`${width}px: ${error.message}`);}
  await page.close();
}
await browser.close();
await writeFile(`${salida}/informe.json`,JSON.stringify(informe,null,2));
if(informe.fallas.length) process.exitCode=1;
