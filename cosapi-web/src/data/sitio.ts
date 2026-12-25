// Todo el contenido sale del sitio público actual de Cosapi (cosapi.com.pe); validar con el cliente antes de publicar.
const OFICIAL = 'https://www.cosapi.com.pe/Site/Index.aspx?aID=';
export const marca = { nombre: 'COSAPI', correo: 'comunicaciones@cosapi.com.pe', oficial: 'https://www.cosapi.com.pe/' };

export const nav = [
  { texto: 'Líneas de negocio', href: '#lineas' },
  { texto: 'Obras', href: '#obras' },
  { texto: 'Unidades', href: '#unidades' },
  { texto: 'Novedades', href: '#novedades' },
  { texto: 'Empleo', href: '#empleo' },
];

export const slides = [
  { id: 'mina', etq: 'Minería', alt: 'Vista aérea de una mina a tajo abierto en los Andes' },
  { id: 'aeropuerto', foco: '38% 50%', etq: 'Infraestructura', alt: 'Terminal de aeropuerto con un avión al amanecer' },
  { id: 'carretera', foco: '62% 40%', etq: 'Concesiones', alt: 'Carretera de montaña sinuosa con un puente' },
  { id: 'vivienda', foco: '66% 50%', etq: 'Edificaciones', alt: 'Edificios de vivienda y oficinas al atardecer' },
];

export const portada = {
  titulo: 'Ingeniería y construcción peruana.',
  texto: 'Más de 60 años construyendo minas, aeropuertos, carreteras, hospitales y vivienda en el Perú y en el exterior. Ingeniería, procura y construcción en un solo equipo.',
};

export const cifras = [
  { n: '60+', t: 'años de trayectoria', h: 'Trayectoria sostenida.', d: 'Empresa de ingeniería y construcción líder de capital nacional.' },
  { n: '13', t: 'países', h: 'Presencia internacional.', d: 'Proyectos desarrollados en el Perú y en el exterior.' },
  { n: '26 M', t: 'horas hombre al año', h: 'Capacidad de ejecución.', d: 'Capacidad operativa real de Cosapi Ingeniería y Construcción.' },
  { n: '5', t: 'unidades de negocio', h: 'Un solo equipo.', d: 'Edificaciones, infraestructura, plantas industriales, ingeniería e internacional.' },
];

export const lineas = {
  titulo: 'Cuatro negocios. Un solo equipo.',
  texto: 'Cosapi integra ingeniería y construcción, servicios mineros, concesiones de infraestructura y desarrollo inmobiliario, y opera también en Chile.',
  items: [
    { id: 'ingenieria', nombre: 'Ingeniería y Construcción', texto: 'Equipos de ingeniería, procura y construcción integrados desde el inicio del ciclo de vida del proyecto.', href: OFICIAL + '11' },
    { id: 'mineria', nombre: 'Minería', texto: 'Grandes movimientos de tierra y explotación de minas a tajo abierto, con vínculos de largo plazo.', href: OFICIAL + '974' },
    { id: 'concesiones', nombre: 'Concesiones', texto: 'Proyectos de infraestructura y servicios públicos mediante asociaciones público-privadas.', href: OFICIAL + '973' },
    { id: 'inmobiliaria', nombre: 'Inmobiliaria', texto: 'Promueve y administra proyectos de vivienda en Lima: Duplo, Nesta y Velia.', href: OFICIAL + '971' },
    { id: 'chile', nombre: 'Cosapi Chile', texto: 'Proyectos mineros como Quebrada Blanca I y II y edificaciones de alta complejidad.', href: OFICIAL + '2505' },
  ],
};

export const obras = {
  titulo: 'Obras que ya conoces',
  texto: 'Minas, aeropuertos, hospitales y centros comerciales.',
  items: [
    { n: 'Antamina', t: 'Minería', img: 'obra-antamina' },
    { n: 'Jockey Plaza', t: 'Edificaciones', img: 'obra-jockey' },
    { n: 'Aeropuerto Internacional de Lima', t: 'Infraestructura', img: 'obra-aeropuerto' },
    { n: 'Sede del Banco Interbank', t: 'Edificaciones', img: 'obra-interbank' },
    { n: 'Línea 2 del Metro de Lima y Callao', t: 'Concesiones', img: 'proyecto-metro' },
    { n: 'Majes Siguas', t: 'Infraestructura', img: 'obra-majes' },
    { n: 'Quebrada Blanca I y II', t: 'Minería · Chile', img: 'obra-quebrada-blanca' },
    { n: 'Hospital de Huarmey', t: 'Edificaciones', img: 'proyecto-hospital' },
  ],
};

export const proyectos = {
  intro: 'Proyectos en acción',
  introTexto: 'Del movimiento de tierras al hospital, la misma disciplina de ejecución.',
  destacado: {
    titulo: 'Nuevo Hospital de Huarmey',
    etiqueta: 'Proyecto en marcha',
    clave: 'Aspectos clave:',
    lista: ['Hospital categoría II-1', 'Ejecución bajo el mecanismo de obras por impuestos', 'Metodología de diseño y construcción virtual (VDC)'],
    href: OFICIAL + '2541',
  },
  segundo: { titulo: 'Línea 2 del Metro de Lima y Callao', texto: 'Cosapi forma parte del consorcio de la concesión de infraestructura de transporte más relevante de la historia del país.', href: OFICIAL + '973' },
  todos: OFICIAL + '11',
};

export const unidades = {
  titulo: 'Construimos para cada sector.',
  texto: 'Cinco unidades de negocio dentro de Cosapi Ingeniería y Construcción.',
  items: [
    { nombre: 'Edificaciones', texto: 'Centros comerciales, sedes corporativas y hospitales, como el Jockey Plaza y la sede del Banco Interbank.' },
    { nombre: 'Infraestructura', texto: 'Carreteras y aeropuertos: 1,187 km construidos, 1,975 km conservados y la modernización del aeropuerto de Lima.' },
    { nombre: 'Plantas industriales', texto: 'Instalaciones industriales ejecutadas con la misma integración entre ingeniería, procura y construcción.' },
    { nombre: 'Ingeniería', texto: 'Diseños de alto valor agregado, enfocados en una ejecución más productiva y eficiente.' },
    { nombre: 'Internacional', texto: 'Proyectos en 13 países, con Cosapi Chile como filial.' },
  ],
  href: OFICIAL + '11',
};

export const certificaciones = {
  titulo: 'Certificada internacionalmente',
  texto: 'Sistemas de gestión de calidad, ambiente, seguridad, antisoborno y compliance.',
  items: [
    { id: 'calidad', c: 'ISO 9001', n: 'Gestión de la calidad' },
    { id: 'ambiente', c: 'ISO 14001', n: 'Gestión ambiental' },
    { id: 'seguridad', c: 'ISO 45001', n: 'Seguridad y salud en el trabajo' },
    { id: 'antisoborno', c: 'ISO 37001', n: 'Sistema antisoborno' },
    { id: 'compliance', c: 'ISO 37301', n: 'Gestión de compliance' },
  ],
};

export const empleo = {
  titulo: 'Construye tu carrera en Cosapi.',
  texto: 'Su gente es su principal activo. Conoce las posiciones abiertas.',
  boton: 'Ver posiciones',
  href: 'https://unete.cosapi.com.pe/search/?createNewAlert=false&q=',
};

export const noticias = {
  etiqueta: 'Novedades',
  items: [
    { etiqueta: 'Novedades', fecha: '16 NOV', titulo: 'AutoSUN: de la innovación a la operación en Cosapi', texto: 'La iniciativa financiada por la Aceleradora de Cosapiens ya está operativa en las cuatro sociedades de Cosapi.', href: OFICIAL + '2749' },
    { etiqueta: 'Novedades', fecha: '23 OCT', titulo: 'Manos maestras que construyen grandes proyectos', texto: 'Doble celebración en el proyecto Bosqo de Cosapi Inmobiliaria.', href: OFICIAL + '2748' },
  ],
  ultimas: { titulo: 'Memoria integrada 2025', texto: 'Descarga la memoria anual y la revista Cuadrilla.', links: [
    { t: 'Memoria 2025 (PDF)', href: 'https://www.cosapi.com.pe/Upload/revista/archivo/memoria_integrada_2025.pdf' },
    { t: 'Cuadrilla 193 (PDF)', href: 'https://www.cosapi.com.pe/Upload/boletin/archivo/cuadrilla_193_redes.pdf' } ] },
};

export const contacto = {
  titulo: 'Listos para construir lo que sigue. Hablemos.',
  texto: 'Cuéntanos tu proyecto y te derivamos con la línea de negocio correcta.',
};

export const pie = [
  { titulo: 'Compañía', links: [['Quiénes somos', OFICIAL + '7'], ['Propósito y valores', OFICIAL + '2478'], ['Directorio', OFICIAL + '2249'], ['Gerencia', OFICIAL + '2252']] },
  { titulo: 'Inversionistas', links: [['Memoria anual', OFICIAL + '2312'], ['Estados financieros', OFICIAL + '2318'], ['Clasificación de riesgo', OFICIAL + '2696'], ['Gobierno corporativo', OFICIAL + '2416']] },
  { titulo: 'Ética y sostenibilidad', links: [['Ética y buenas prácticas', OFICIAL + '2301'], ['Políticas corporativas', OFICIAL + '2305'], ['Canal ético', 'https://www.cosapiteescucha.com/'], ['Sostenibilidad', OFICIAL + '77']] },
  { titulo: 'Accesos', links: [['Trabaja con nosotros', 'https://unete.cosapi.com.pe/search/?createNewAlert=false&q='], ['Proveedores', OFICIAL + '21'], ['Comprobantes electrónicos', 'http://docelectronicos.cosapi.com.pe/webcomprobantes/Formularios/frmInicio.aspx'], ['Intranet', 'http://intranet.cosapi.com.pe/intranet']] },
];
