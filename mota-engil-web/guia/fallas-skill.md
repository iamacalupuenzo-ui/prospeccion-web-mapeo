# Fallas y faltantes de em-sitio-web-copiar 2.0.0 (primera prueba real)

1. La copia instalada en Codex está desactualizada: faltan `references/lecciones-cosapi.md` y `scripts/revisar-responsive.mjs`.
2. `revisar-responsive.mjs` usa `channel: 'chromium'`, que no estaba instalado; con `'chrome'` funciona. Los demás pasos del skill piden Chrome.
3. El control de contraste lee solo `background-color`: una sección con `background: linear-gradient(...)` sin color de respaldo da falsos positivos (250 en este sitio). Poner el color de respaldo lo arregla.
4. No hay script para capturar las referencias candidatas en PLANEAR.
5. La verificación de arranque supone un proyecto con Playwright; en PLANEAR todavía no existe.
6. `astro check` revisa el código archivado en `referencia/` (119 errores ajenos) si `tsconfig.json` no lo excluye.
7. Un componente nuevo con el servidor de desarrollo abierto quedó sin CSS hasta reiniciarlo (Astro 7.5.3).
8. Las capturas largas muestran fotos vacías si no se fuerza la carga diferida y se espera `decode()`.
9. Las capturas por sección ocultan la cabecera fija: hay que mirar además la primera pantalla real. Así se vio que el título no entraba y la foto de portada casi no se veía.
