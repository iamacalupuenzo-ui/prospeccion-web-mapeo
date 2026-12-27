import { chromium } from 'playwright';
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
process.chdir(fileURLToPath(new URL('../',import.meta.url)));
const nombres=['Portada','Trayectoria','Áreas','Obras','Proceso','Certificaciones','Ingeniería de valor','Sostenibilidad','Empleo','Contacto','Pie'];
const dato=async p=>'data:image/png;base64,'+(await readFile(p)).toString('base64');
const browser=await chromium.launch({channel:'chrome'});
for(const ancho of [320,365,390,820,1440]){
  const tarjetas=await Promise.all(nombres.map(async(n,i)=>`<article><h3>${String(i+1).padStart(2,'0')} · ${n}</h3><img src="${await dato(`referencia/propio/responsive/${ancho}/${String(i+1).padStart(2,'0')}.png`)}"></article>`));
  const pagina=await browser.newPage({viewport:{width:1100,height:960}});
  await pagina.setContent(`<html lang="es"><style>body{background:#bbb;font:14px Arial;margin:20px}main{display:grid;grid-template-columns:repeat(4,1fr);gap:18px;align-items:start}img{width:100%;display:block}h3{font-size:13px;margin:0;padding:10px;background:white}article{background:white}</style><h2>Capturas revisadas · ${ancho} px</h2><main>${tarjetas.join('')}</main></html>`);
  await pagina.screenshot({path:`referencia/propio/responsive/hoja-${ancho}.png`,fullPage:true});
  await pagina.close();
}
let secciones='';
for(const ancho of [1440,820,390]){
  for(let i=0;i<nombres.length;i++){
    const n=String(i+1).padStart(2,'0');
    secciones+=`<details><summary>${ancho} px · ${n} · ${nombres[i]}</summary><div class="comparar"><figure><figcaption>Northfield · referencia local</figcaption><img alt="Referencia de ${nombres[i]}" src="${await dato(`referencia/capturas/${ancho}/${n}.png`)}"></figure><figure><figcaption>Mota-Engil Perú · propuesta</figcaption><img alt="Propuesta de ${nombres[i]}" src="${await dato(`referencia/propio/responsive/${ancho}/${n}.png`)}"></figure></div></details>`;
  }
}
await writeFile('referencia/propio/comparacion.html',`<!doctype html><html lang="es-PE"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Comparación visual · Mota-Engil Perú</title><style>body{font:16px system-ui;background:#f4f3f0;color:#16181a;margin:0;padding:32px;max-width:1600px;margin:auto}h2{font-size:26px}p{max-width:760px;line-height:1.6}summary{padding:20px;border-top:1px solid #aaa;cursor:pointer;font-weight:600}figure{margin:0}figcaption{padding:12px;background:#16181a;color:#fff}img{width:100%;height:auto;display:block}.comparar{display:grid;grid-template-columns:1fr 1fr;gap:20px;align-items:start}details{margin-block:8px}@media(max-width:700px){body{padding:16px}.comparar{grid-template-columns:1fr}}</style><p><strong>¿Qué cambia al conservar la composición con el contenido real de Mota-Engil Perú?</strong></p><h2>En 30 segundos</h2><p>La propuesta conserva la tipografía, la estructura de secciones y las proporciones principales. El texto más largo cambia alturas; las obras, certificaciones y bloques corporativos responden al catálogo del cliente. Abre cada sección para ver ambas capturas.</p><p>Archivo local autocontenido. Las imágenes de Northfield se incluyen únicamente como evidencia de comparación y no forman parte de la página construida. Los fotogramas de movimiento y las diferencias están en esta misma carpeta.</p>${secciones}<p><strong>Pregunta de comprobación:</strong> ¿Qué diferencias responden al contenido del cliente y cuáles requieren todavía una decisión visual?</p></html>`);
await browser.close();
console.log('Comparación autocontenida y cinco hojas de revisión generadas.');
