# Mejoras para el video antes/después · Mota-Engil Perú

- **ANTES (A):** https://www.mota-engil.pe
- **DESPUÉS (D):** https://iamacalupuenzo-ui.github.io/prospeccion-web-mapeo/mota-engil/
- **Marca:** azul `#005EC4`, azul oscuro `#003D93`, amarillo `#F7A30A`, carbón `#16181A`. Letra: Mona Sans. Logo para fondo oscuro: `mota-engil-web/src/assets/logo-oscuro.svg`.
- **v2 (2026-12-27):** portada con título corto, logo horizontal, textos más pequeños y entradas que corren una sola vez.
- **Estado de la lista:** comprobada contra ambos sitios el 2026-12-27. Enzo aprobó la web; esta lista no la ha revisado.

## Orden sugerido

| # · Mejora y porqué | ANTES | DESPUÉS y microinteracción |
|---|---|---|
| 1. **Portada sin interrupción.** El mensaje se lee al entrar; hoy lo tapa una ventana emergente. | A, al cargar: `#myModal`; se cierra con «Cerrar» (`#myModal [data-dismiss=modal]`) | D `#inicio`, recargar: el título entra palabra por palabra. Hover en «Ver obras» |
| 2. **Se ve bien en el celular.** Hoy el inicio mide 580 px en una pantalla de 390 y se desplaza de costado. | A a 390 px: deslizar en horizontal | D a 390 px: scroll; menú con `.menu-boton` |
| 3. **Trayectoria en cifras.** 1986, ≈3 000 y +50 000 de un vistazo; hoy están en páginas internas o no salen en el inicio. | A inicio; https://www.mota-engil.pe/nosotros-quienes-somos-quienes-somos.html | D `#nosotros`: entrada al hacer scroll |
| 4. **Áreas claras.** Las cuatro a la vista; hoy rotan en un carrusel. | A inicio, bloque «Ingeniería y Construcción» con flechas ← → | D `#areas`: hover en `.sector` (aparece la foto) |
| 5. **Obras en el inicio.** Los proyectos son la prueba de la capacidad y hoy el inicio no los muestra. | https://www.mota-engil.pe/areas-de-negocio-principales-obras.html (menú Áreas de negocio) | D `#obras`: clic en los filtros `[data-filtro]`; hover en `.ficha` (zoom) |
| 6. **Proceso completo.** Diseño, procura, construcción y mantenimiento en un solo recorrido. | A inicio (no lo muestra) | D `#ingenieria`: scroll; columna fija y fotos que se revelan |
| 7. **Certificaciones visibles.** Respaldan a la empresa sin necesidad de una ventana emergente. | https://www.mota-engil.pe/sostenibilidad-certificaciones.html | D `#certificaciones`: entrada al hacer scroll |
| 8. **Empleo y contacto en el inicio.** Postular o escribir sin buscar en el menú. | A: menú «Trabaja con nosotros» y https://www.mota-engil.pe/contactenos.html | D `#empleo` y `#contacto`: hover en el botón |

Si hay poco tiempo: 1, 2, 5 y 4.

## No afirmar en el video

- Es una **propuesta no oficial**; decirlo en pantalla.
- El sitio actual sí tiene obras, certificaciones y contacto: están en páginas internas, no en el inicio.
- El inicio actual muestra noticias; la propuesta solo las enlaza en el pie.
- El formulario de la propuesta es de demostración: no mostrar un envío como real.
- No presentar la ventana de cumplimiento como un error de contenido; lo que se mejora es que no tape la portada.
