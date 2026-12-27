import { chromium } from 'playwright';
import { mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
process.chdir(fileURLToPath(new URL('../',import.meta.url)));
const url=process.argv[2] || 'http://127.0.0.1:4322/';
const selector=process.argv[3] || '.portada';
const nombre=process.argv[4] || '01';
const browser=await chromium.launch({channel:'chrome',headless:true});
for(const width of [1440,390]){
  const page=await browser.newPage({viewport:{width,height:960},reducedMotion:'reduce'});
  await page.goto(url,{waitUntil:'networkidle'});
  await page.evaluate(()=>document.fonts.ready);
  const el=page.locator(selector);
  await el.locator('img').evaluateAll(imgs=>imgs.forEach(img=>img.loading='eager'));
  await el.locator('img').evaluateAll(imgs=>Promise.all(imgs.map(img=>img.decode().catch(()=>{}))));
  await el.scrollIntoViewIfNeeded();
  await mkdir(`referencia/propio/${width}`,{recursive:true});
  await el.screenshot({path:`referencia/propio/${width}/${nombre}.png`,style:'.cabecera,.saltar{visibility:hidden!important}'});
  const medida=await el.evaluate(el=>{const r=el.getBoundingClientRect();const h=el.querySelector('h1,h2');return {x:r.x,y:r.y,ancho:r.width,alto:r.height,titulo:h?getComputedStyle(h).fontSize:null,fuente:h?getComputedStyle(h).fontFamily:null};});
  await writeFile(`referencia/propio/${width}/${nombre}.json`,JSON.stringify(medida,null,2));
  console.log(width,nombre,medida);
  await page.close();
}
await browser.close();
