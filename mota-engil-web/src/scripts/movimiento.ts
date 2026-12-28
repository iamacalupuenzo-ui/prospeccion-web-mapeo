const preferencia = matchMedia('(prefers-reduced-motion: reduce)');
const animaciones: Animation[] = [];
const curva = 'cubic-bezier(.22,1,.36,1)';
if (!preferencia.matches) {
  document.querySelectorAll<HTMLElement>('[data-palabra]').forEach((el,i) => {
    animaciones.push(el.animate([{filter:'blur(10px)',opacity:0},{filter:'blur(0px)',opacity:1}],{duration:640,delay:180+i*50,easing:curva,fill:'backwards'}));
  });
  document.querySelectorAll<HTMLElement>('[data-hero-entrada]').forEach((el,i) => {
    animaciones.push(el.animate([{opacity:0,transform:'translateY(16px)'},{opacity:1,transform:'none'}],{duration:640,delay:500+i*120,easing:curva,fill:'backwards'}));
  });
}
preferencia.addEventListener('change', () => { if(preferencia.matches) animaciones.forEach(a=>a.finish()); });
const boton = document.querySelector<HTMLButtonElement>('.menu-boton');
const nav = document.querySelector<HTMLElement>('#navegacion');
function cerrarMenu(){ boton?.setAttribute('aria-expanded','false'); boton?.setAttribute('aria-label',boton.dataset.abrir || ''); nav?.classList.remove('abierto'); }
boton?.addEventListener('click',()=>{
  const abierto = boton.getAttribute('aria-expanded') !== 'true';
  boton.setAttribute('aria-expanded',String(abierto));
  boton.setAttribute('aria-label',(abierto?boton.dataset.cerrar:boton.dataset.abrir)||'');
  nav?.classList.toggle('abierto',abierto);
});
nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',cerrarMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape' && boton?.getAttribute('aria-expanded')==='true'){cerrarMenu();boton.focus();}});

// Cada entrada corre una sola vez y arranca apenas el bloque asoma: lo que ya se ve no vuelve a ocultarse.
let primera=true;
const observador = new IntersectionObserver(entradas=>{
  for(const entrada of entradas){
    if(!entrada.isIntersecting) continue;
    const el=entrada.target as HTMLElement;
    observador.unobserve(el);
    // Lo visible al cargar (o ya pasado) se deja como está.
    if(primera || preferencia.matches || entrada.boundingClientRect.top<innerHeight*.5) continue;
    const movil=innerWidth<810;
    const cifra=el.dataset.revelar==='cifra';
    const tarjeta=el.dataset.revelar==='tarjeta';
    const y=(cifra?14:tarjeta?20:24)*(movil?.5:1);
    animaciones.push(el.animate([
      {opacity:0,transform:`translateY(${y}px)`},
      {opacity:1,transform:'none'},
    ],{duration:cifra?480:560,easing:curva,fill:'backwards'}));
  }
  primera=false;
});
document.querySelectorAll('[data-revelar]').forEach(el=>observador.observe(el));

// Revelado lineal vinculado al desplazamiento; sin fijar ni secuestrar el scroll.
const fotos=Array.from(document.querySelectorAll<HTMLElement>('[data-foto-metodo]'));
const paneles=Array.from(document.querySelectorAll<HTMLElement>('[data-panel]'));
let pendiente=false;
function actualizarProceso(){
  pendiente=false;
  if(preferencia.matches){fotos.forEach(el=>{el.style.removeProperty('opacity');el.style.removeProperty('transform');});return;}
  for(const foto of fotos){
    const rect=foto.parentElement!.getBoundingClientRect();
    const progreso=Math.max(0,Math.min(1,(innerHeight-rect.top)/(innerHeight*.8)));
    // La foto no se vuelve a ocultar al subir.
    const visto=Math.max(progreso,Number(foto.dataset.visto||0));
    foto.dataset.visto=String(visto);
    foto.style.opacity=String(visto);
    foto.style.transform=`scale(${1.06-.06*visto})`;
  }
  const activo=paneles.reduce<HTMLElement | undefined>((prev,p)=>p.getBoundingClientRect().top<innerHeight*.6?p:prev,undefined);
  document.querySelectorAll<HTMLElement>('[data-paso]').forEach(a=>{
    if(a.dataset.paso===activo?.dataset.panel) a.setAttribute('aria-current','step');
    else a.removeAttribute('aria-current');
  });
}
function solicitarActualizacion(){if(!pendiente){pendiente=true;requestAnimationFrame(actualizarProceso);}}
addEventListener('scroll',solicitarActualizacion,{passive:true});
addEventListener('resize',solicitarActualizacion,{passive:true});
preferencia.addEventListener('change',actualizarProceso);
actualizarProceso();

const filtros=document.querySelectorAll<HTMLButtonElement>('[data-filtro]');
const fichas=document.querySelectorAll<HTMLElement>('[data-area]');
filtros.forEach(f=>f.addEventListener('click',()=>{
  filtros.forEach(b=>b.setAttribute('aria-pressed',String(b===f)));
  let cantidad=0;
  fichas.forEach(ficha=>{
    ficha.hidden=f.dataset.filtro!=='Todas'&&ficha.dataset.area!==f.dataset.filtro;
    if(!ficha.hidden){cantidad++;ficha.getAnimations().forEach(a=>a.finish());}
  });
  const resultado=document.querySelector<HTMLElement>('[data-resultados]');
  if(resultado) resultado.textContent=resultado.dataset.formato?.replace('{n}',String(cantidad)) || '';
}));

const formulario=document.querySelector<HTMLFormElement>('[data-demo]');
formulario?.addEventListener('submit',e=>e.preventDefault());
document.querySelector('[data-probar]')?.addEventListener('click',()=>{
  const respuesta=document.querySelector<HTMLElement>('[data-respuesta]');
  if(respuesta) respuesta.hidden=false;
});
