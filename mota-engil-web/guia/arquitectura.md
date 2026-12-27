# Arquitectura · Mota-Engil Perú

**Tipo de sitio:** corporativo. En esta entrega, solo la página de inicio; las internas quedan «pendiente».
**Referencia:** Northfield (plantilla de Framer), elegida por Enzo el 2026-12-27. Se toman composición y movimiento; no sus fotos, textos ni marca.
**Marca:** logo y colores actuales de Mota-Engil Perú (azul, amarillo y verde del logo; los valores exactos salen de la extracción).

## Secciones del inicio

| Sección y ancla | Contenido real | Medio y equivalente en Northfield |
|---|---|---|
| Cabecera | Logo, menú, botón «Contáctanos» | Barra superior |
| Portada | «Más de 40 años ejecutando los proyectos que construyen el futuro de nuestro país»; botones «Ver obras» y «Contáctanos» | Foto de obra a todo el ancho |
| Trayectoria `#nosotros` | Desde 1986, cerca de 3 000 trabajadores, grupo con más de 50 000 | Cifras; la cinta lleva los sectores, no clientes |
| Áreas `#areas` | Infraestructura, Edificaciones, Especialidades técnicas, Medio ambiente y servicios | Lista de cuatro sectores |
| Obras `#obras` | Obras publicadas, con filtro por área | Rejilla de fichas con foto |
| Proceso `#ingenieria` | Diseño, procura, construcción, mantenimiento (fases que declara la empresa) | Pasos con desplazamiento |
| Certificaciones `#certificaciones` | ISO 37001, ISO 37301, sistema integrado (Bureau Veritas), ISO 14001, INACAL | Cifras y sellos en texto |
| Ingeniería de valor | Laboratorio LABMEP, Soluciones técnicas, Cimentaciones y geotecnia | En el lugar del equipo (no se muestran personas) |
| Sostenibilidad `#sostenibilidad` | Seguridad, medio ambiente, comunidades, Fundación Manuel Antonio da Mota | En el lugar de los testimonios (no se inventan citas) |
| Empleo `#empleo` | Trabaja con nosotros | Bloque con foto y lista |
| Contacto `#contacto` | Nombre, apellido, correo, asunto, mensaje; dirección y teléfono | Formulario |
| Pie | Mapa, línea ética, grupo, nombre en grande | Pie con marca gigante |

## Destinos

| Botón o enlace | Destino |
|---|---|
| Menú: Nosotros, Áreas, Obras, Ingeniería, Sostenibilidad, Empleo | Su ancla |
| Contáctanos | `#contacto` |
| Ver obras | `#obras` |
| Ficha de obra | Página de la obra en mota-engil.pe (externo) |
| Línea ética, políticas, noticias, memoria | Página actual en mota-engil.pe (externo) |
| Postular | El enlace «Postula Aquí» del sitio actual (externo) |
| Grupo Mota-Engil | mota-engil.com (externo) |
| Enviar formulario | Demostración: no envía nada y lo dice |

## Flujos del visitante

1. **Conocer la capacidad:** portada → trayectoria → áreas → certificaciones → «Contáctanos».
2. **Ver obras:** «Ver obras» → filtro por área → ficha.
3. **Postular:** menú «Empleo» → «Postular».
4. **Denunciar o consultar:** pie → Línea ética o formulario.

## Sistema de diseño

- **Botones:** principal relleno (amarillo con tinta oscura), secundario de contorno, enlace de texto con flecha.
- **Color:** blanco o hueso de fondo, secciones oscuras, azul y amarillo de marca. Todo texto a 4,5:1 como mínimo (3:1 si es grande); nunca blanco sobre amarillo. Los pares se miden al volcar los tokens.
- **Tipografía:** Mona Sans (la de la referencia, con licencia abierta OFL).
- **Movimiento:** el de Northfield según la extracción; con `prefers-reduced-motion` todo queda visible y quieto.

## Datos por validar con la empresa

| Dato | Fuente pública | Observación |
|---|---|---|
| Fundada en 1986, 40 años | Quiénes somos | Validar |
| Cerca de 3 000 trabajadores | Quiénes somos | Validar |
| Grupo: 50 000 trabajadores, 20 países | Mota-Engil en el mundo | «Trabaja con nosotros» dice 28 países: se omite hasta confirmar |
