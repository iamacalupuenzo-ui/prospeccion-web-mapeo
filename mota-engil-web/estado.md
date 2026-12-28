# Estado · Mota-Engil Perú (propuesta, solo inicio)

**Qué se hizo (2026-12-27).** Inicio construido en Astro 7 + Tailwind 4 con referencia Northfield, fotos y textos públicos de Mota-Engil Perú. `npm run build` y `npx astro check` en verde; control oficial del skill en 0 fallos a 320, 365, 390, 820 y 1440 px. Publicado: https://iamacalupuenzo-ui.github.io/prospeccion-web-mapeo/mota-engil/

**Qué sigue.** Ajustar lo que Enzo marque como «se nota hecho con IA».

**Qué se necesita de Enzo.** La lista de puntos que no le gustan.

## Ver en local

`npm install`, `npm run build`, `npm run preview -- --port 4329` → http://localhost:4329/

## Diferencias con la referencia

- Título de portada más chico que Northfield (88 px y no 112 px a 1440): el titular del cliente es largo y a 112 px no entraba en pantalla.
- Ingeniería de valor reemplaza al equipo; Sostenibilidad reemplaza a los testimonios.
- El formulario es de demostración: no envía ni guarda datos.

## Falta confirmar con la empresa

Antigüedad (1986), cifras de trabajadores, etapas de las obras, certificaciones y derechos de las fotos. Falta un logo vectorial (el actual es un JPG con fondo blanco).

## No verificado

Safari, Firefox, dispositivos físicos, lector de pantalla y Lighthouse. `npm audit` marca 5 avisos transitivos (2 altos) en herramientas de compilación de Astro.

## Ronda 2 (2026-12-27)

- Logo para fondo oscuro trazado desde el JPG oficial (`scripts/trazar-logo.cjs`, usa sharp y potrace): negro y gris pasan a blanco y el texto va al costado del símbolo. Es una versión derivada, no un archivo oficial.
- Una sola familia (Mona Sans); título de portada de 5 palabras; textos más pequeños; entradas una sola vez. Publicado.
