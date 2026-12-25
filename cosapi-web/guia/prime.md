# Guía de diseño · referencia Prime (primes.com.au)

Referencia: sitio de Prime (servicios eléctricos, hidráulicos y de edificación; Australia). Awwwards, mención honorífica. Solo guía: no se copian textos, fotos, logotipo ni íconos.
Capturas y medidas en `referencia/` (ignorada por Git). Motor: Next.js, sin GSAP; movimiento con CSS (@keyframes) y transiciones.

## Tokens medidos
- Fondo oscuro `#212123`, fondo claro `#d9d9d9`, texto sobre claro `#373739`, acento rojo `#fe0e0e`, blanco `#fff`.
- Titulares: grotesca condensada media (peso 500). H1 portada 108 px (1440) / 46 px (390), interlínea 0.94, sin tracking. H2 88 px / 32 px, tracking -0.01em. H2 secundario 71 px / 36 px.
- Cuerpo 14.7 px / 22 px. Etiquetas en Space Mono, mayúsculas, 11-12 px, tracking 0.1em.
- Navegación alta 72 px; bloque de marca rojo cuadrado a la izquierda (144 px de ancho).
- Easings: `.14,.9,.34,.94` (entradas), `.625,.05,0,1` (in-out). Transiciones .2 a .7 s.

## Secciones en orden (1440 px de ancho)
1. Portada oscura 900 px: medio (foto/video) a pantalla completa, bloque rojo de 40x80 px pegado al borde izquierdo, H1 abajo a la izquierda y párrafo a la derecha.
2. Franja de cifras (4 columnas, números grandes con «+», línea fina entre columnas).
3. «Five divisions. One delivery team.»: H2 a la izquierda, párrafo a la derecha; carrusel horizontal de tarjetas con ícono de líneas rojas y «Read more»; flechas abajo a la izquierda.
4. Aliados: H2 centrado y cinta infinita de logos.
5. Introducción clara + proyecto destacado: imagen 1440x760 con título blanco arriba y panel claro a la derecha con lista (barra roja); debajo, bloque rojo «ver todos» y tarjeta secundaria.
6. Lista de sectores: filas con ícono, nombre grande, descripción y «Read more».
7. Cinta de certificaciones ISO.
8. Bloque claro con llamada a empleo.
9. Noticias: 3 columnas, la última roja.
10. Contacto: panel rojo con marca gigante + formulario sobre oscuro.
11. Pie oscuro con mapa del sitio.

## Efectos firma (estado)
| Efecto | Sección | Estado |
|---|---|---|
| Medio de la portada que aparece con fundido (`HeroMediaBoxReveal`) | 1 | hecho (capturas 1440/820/390) |
| Bloque de acento pegado al borde junto al H1 | 1 | hecho (capturas 1440/820/390) |
| Titulares gigantes en dos líneas | 1, 3, 5 | hecho (capturas 1440/820/390) |
| Carrusel con flechas y tarjetas en rejilla de líneas finas | 3 | hecho (capturas 1440/820/390) |
| Cinta infinita (`marquee`) | 4, 7 | hecho (capturas 1440/820/390) |
| Imagen destacada con panel lateral de entregables | 5 | hecho (capturas 1440/820/390) |
| Botón blanco con flecha en cuadro de acento | 5, 9 | hecho (capturas 1440/820/390) |
| Bloque de acento a ancho completo con marca gigante | 10 | hecho (capturas 1440/820/390) |

## Qué copiar y qué no
- Copiar: composición, jerarquía, medidas, ritmo oscuro/claro, comportamiento de carrusel y cintas.
- No copiar: fotos, videos, textos, logotipo, íconos de las divisiones ni la tipografía propietaria (se usa Hanken Grotesk + Space Mono).
- Color de marca: se cambia el rojo por el azul de Cosapi `#00a4e4` (medido en su sitio actual).
