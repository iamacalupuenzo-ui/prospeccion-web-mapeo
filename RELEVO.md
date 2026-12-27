# Relevo · Prospección web (2026-12-27, servidor → laptop)

## Cómo descargarlo en la laptop
Repo `iamacalupuenzo-ui/prospeccion-web-mapeo`, **rama `Prospeccion-Mapeo`** (ahí está todo; no está fusionada a `main`):

    git clone -b Prospeccion-Mapeo https://github.com/iamacalupuenzo-ui/prospeccion-web-mapeo.git
    cd prospeccion-web-mapeo/cosapi-web && npm ci && npm run dev

## Qué hay
- Investigación: `ranking.html`, `mapeo.csv`, `data/` (mediciones) y `scripts/` (cómo se midió).
- Web de Cosapi: código en `cosapi-web/`, publicada en `cosapi/`
  (https://iamacalupuenzo-ui.github.io/prospeccion-web-mapeo/cosapi/). Referencia de diseño: Prime (primes.com.au); guía en `cosapi-web/guia/`.
- Proceso: skill `em-sitio-web-copiar` 2.0.0 (repo Skills-Privado; instalarlo en la laptop antes de construir).

## Qué no viaja por Git
- `cosapi-web/referencia/` (13 MB: capturas y medidas de Prime, lista para el video). Está en el servidor; la lista ya la tiene Visión.
- `data/caps/` y `data/caps2/` (88 MB de capturas de candidatas). Se regeneran con `scripts/`.

## Estado
- Cosapi terminada como propuesta: fotos ilustrativas (IA), formulario de demostración sin casilla de privacidad, sin páginas internas ni buscador.
- Video antes/después: lo lleva el agente de videos de la laptop, con la lista validada.
- No se envió ningún correo ni se contactó a nadie. Solo datos corporativos públicos y lectura de los sitios.

## Qué sigue
- Siguiente por ranking: Mota-Engil Perú (https://www.mota-engil.pe). Falta que Enzo lo confirme.
- Sería la primera prueba real del skill 2.0.0, empezando por el modo PLANEAR.
- El skill pide elegir referencia de diseño antes de construir.

## Mota-Engil Perú (2026-12-27, laptop, rama `Mota-Engil`)

- Propuesta en `mota-engil-web/` (solo inicio, referencia Northfield, arquitectura aprobada por Enzo). Estado y cómo verla: `mota-engil-web/estado.md`.
- Falta publicar en Pages `mota-engil/`: Pages sale de `Prospeccion-Mapeo`, se coordina antes con Visión. Comando: `publicar-pages.sh mota-engil-web mota-engil <base-url> "<mensaje>"` (hace commit y push en la rama actual).
- `mota-engil-web/referencia/` está ignorada por Git: capturas y medidas solo están en el espacio de la laptop.
- Fallas del skill: `mota-engil-web/guia/fallas-skill.md`.
