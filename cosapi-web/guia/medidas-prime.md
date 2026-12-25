# Medidas de Prime frente a Cosapi (1440 px)

Medido con `scripts/medir-secciones.mjs` y `scripts/arbol.mjs` sobre primes.com.au y sobre el sitio local.

| Sección | Prime (alto) | Cosapi (alto) | Nota |
|---|---|---|---|
| Portada | 900 | 900 | Barra en L 10×620 + 42×79; titular en 3 líneas (el texto es más largo) |
| Cifras | 493 | 493 | Cifra 58 px, relleno 23/24, borde 1 px |
| Líneas / divisiones | 989 | 989 | Tarjeta 335×479, icono 289×274, controles 53×54 |
| Socios / obras | 854 | 852 | Tarjetas 222×139, separación 9 |
| Certificaciones | 694 | 692 | Tarjetas 200×68, separación 22 |
| Noticias | 307 | 307 | Columnas 578/505/341 |
| Contacto | 1191 | 1191 | Panel 517, campos 67 px, área de texto 308 |
| Pie | 835 | 835 | Pestañas blancas de 36 px por columna |

Diferencias asumidas: Prime usa una grotesca propietaria ~7 % más angosta que Inter Tight; los títulos se escalan 0,94 y el interlineado se compensa (`--lh-t`). Intro de proyectos y empleo miden menos/más por la longitud del texto en español.

Tipografía medida (px a 1440): h1 107,9 · h2 87,7 · h2 medio 71,3 · cifra 58,1 · fila 47,5 · cuerpo grande 21,5 · cuerpo 17,7 · base 14,7.
Efecto de títulos: 1,3 s por línea, 0,27 s entre líneas, banda del 25 %, curva .43,.195,.02,1.
