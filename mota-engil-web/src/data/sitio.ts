import presa from '../assets/PRESA_DE_RELAVES_1.jpg';
import puerto from '../assets/DJI_0232-2.jpg';
import hospital from '../assets/02-2.jpg';
import sidehill from '../assets/Sidehill_-_antamina.png';
import chancay from '../assets/Chancay.jpg';
import carretera from '../assets/20200227_173827-2_1.jpg';
import empleo from '../assets/Pad-de-LixiviaciAn-6---Lagunas-Norte.jpg';
import conservacion from '../assets/4.png';
import logo from '../assets/logo.jpg';

export const oficial = 'https://www.mota-engil.pe/';
export const ruta = (p: string) => oficial + p + '.html';
export const sitio = {
  nombre: 'Mota-Engil Perú', logo,
  tituloDocumento: 'Mota-Engil Perú · Ingeniería y construcción',
  titulo: 'Más de 40 años ejecutando los proyectos que construyen el futuro de nuestro país',
  portada: presa,
  portadaAlt: 'Presa de relaves Toromocho en Junín, obra de Mota-Engil Perú',
  portadaDatos: ['1986 · Perú','≈ 3 000 trabajadores'],
  entrada: 'Ingeniería y construcción · Desde 1986',
  descripcion: 'Experiencia global. Conocimiento del Perú. Ingeniería para los desafíos del futuro.',
  contacto: 'Contáctanos', verObras: 'Ver obras',
  direccion: 'Av. Javier Prado Este 444, Torre Prado, pisos 22 y 23. San Isidro, Lima, Perú.',
  telefono: '+51 1 414 3665', anexos: 'Anexos 1003 y 1114',
  aviso: 'Propuesta de diseño no oficial. Contenido y fotografías de Mota-Engil Perú, tomados de su web pública',
  saltar: 'Saltar al contenido', menu: 'Abrir menú', cerrarMenu: 'Cerrar menú',
};
export const navegacion = [
  ['Nosotros', '#nosotros'], ['Áreas', '#areas'], ['Obras', '#obras'],
  ['Ingeniería', '#ingenieria'], ['Sostenibilidad', '#sostenibilidad'], ['Empleo', '#empleo'],
];
export const trayectoria = {
  etiqueta: 'Trayectoria', titulo: 'Experiencia global.\nUna historia en el Perú.',
  cifras: [ ['1986', 'El inicio de nuestra historia'], ['≈ 3 000', 'Trabajadores en el Perú'], ['+50 000', 'Trabajadores en el grupo'] ],
  texto: 'Un equipo que combina experiencia, capacidad tecnológica y un profundo conocimiento del mercado peruano. Cada obra lleva nuestro compromiso con la calidad, la seguridad y el entorno.',
  cinta: ['Minería', 'Carreteras', 'Obras marítimas', 'Edificaciones', 'Energía', 'Ferrovías'],
  enlace: 'Conoce nuestra historia', url: ruta('nosotros-quienes-somos-historia'),
};
export const areas = {
  etiqueta: 'Áreas de negocio', titulo: 'Distintos desafíos.\nUna misma capacidad.',
  items: [
    { nombre:'Infraestructura', texto:'Minería, carreteras, obras marítimas, ferrovías, energía y Oil & Gas.', imagen:puerto, url:ruta('areas-de-negocio-ingenieria-y-construccion-infraestructura') },
    { nombre:'Edificaciones', texto:'Proyectos de edificación en Lima y provincias.', imagen:hospital, url:ruta('areas-de-negocio-ingenieria-y-construccion-edificaciones-1') },
    { nombre:'Especialidades técnicas', texto:'Cimentaciones y geotecnia para responder a desafíos complejos.', imagen:sidehill, url:ruta('areas-de-negocio-ingenieria-y-construccion-especificaciones-tecnicas') },
    { nombre:'Medio ambiente y servicios', texto:'Gestión de residuos y soluciones de energía.', imagen:carretera, url:ruta('areas-de-negocio-medio-ambiente-y-servicios-residuos') },
  ],
};

// Las fichas se transcriben del catálogo local verificado; la etapa es la publicada.
export const obras = [
  {nombre:'Port of Callao - Phase 2B Expansion - Design & Build Project', area:'Infraestructura', tipo:'Obras marítimas', etapa:'En ejecución', ubicacion:'Callao - Perú', cliente:'DP World Callao S.R.L.', imagen:puerto, url:ruta('areas-de-negocio-ingenieria-y-construccion-infraestructura-obras-maritimas-port-of-callao-phase-2b-expansion-design-build-project')},
  {nombre:'Mejoramiento de los Servicios de Salud del Establecimiento de Salud Huari', area:'Edificaciones', tipo:'Edificaciones', etapa:'En ejecución', ubicacion:'Ancash - Perú', cliente:'Compañía Minera Antamina S.A', imagen:hospital, url:ruta('areas-de-negocio-ingenieria-y-construccion-edificaciones-1-edificaciones-mejoramiento-de-los-servicios-de-salud-del-establecimiento-de-salud-huari')},
  {nombre:'Construcción de la 5ta Etapa de Presa de Relaves Toromocho', area:'Infraestructura', tipo:'Minería', etapa:'Finalizada', ubicacion:'Junín - Perú', cliente:'Minera Chinalco Perú S.A.', imagen:presa, url:ruta('areas-de-negocio-ingenieria-y-construccion-infraestructura-mineria-construccion-de-la-5ta-etapa-de-presa-de-relaves-toromocho')},
  {nombre:'Nueva Estructura de Decantación Sidehill 3 y Tapón del Túnel MCD', area:'Infraestructura', tipo:'Minería', etapa:'En ejecución', ubicacion:'Ancash - Perú', cliente:'Compañía Minera Antamina S.A', imagen:sidehill, url:ruta('areas-de-negocio-ingenieria-y-construccion-infraestructura-mineria-nueva-estructura-de-decantacion-sidehill-3-y-tapon-del-tunel-mcd')},
  {nombre:'Mountain Blasting and Excavation for the ZOP - Chancay Multipurpose Terminal New First Stage', area:'Infraestructura', tipo:'Obras marítimas', etapa:'En ejecución', ubicacion:'Lima - Perú', cliente:'Consorcio CHECSAC-CCCC4TH', imagen:chancay, url:ruta('areas-de-negocio-ingenieria-y-construccion-infraestructura-obras-maritimas-mountain-blasting-and-excavation-for-the-zop-chancay-multipurpose-terminal-new-first-stage')},
  {nombre:'Servicio de Gestion y Conservacion Por Niveles de Servicio del Corredor Vial: Puente Pumahuasi-Pucallpa', area:'Infraestructura', tipo:'Carreteras', etapa:'En ejecución', ubicacion:'Ucayali - Perú', cliente:'Ministerio Transportes y Comunicaciones / PROVIAS Nacional', imagen:carretera, url:ruta('areas-de-negocio-ingenieria-y-construccion-infraestructura-carreteras-servicio-de-gestion-y-conservacion-por-niveles-de-servicio-del-corredor-vial-puente-pumahuasi-puente-chino-aguaytia-san-alejandro-neshuya-pucallpa')},
];
export const proyectos = {
  etiqueta:'Obras seleccionadas', titulo:'La experiencia,\nllevada a obra.',
  descripcion:'Una selección de proyectos publicados por Mota-Engil Perú.',
  catalogo:'Ver todas las obras', url:ruta('areas-de-negocio-principales-obras'),
  filtros:['Todas','Infraestructura','Edificaciones'], filtroLabel:'Filtrar obras por área',
  ficha:'Ver ficha de obra', cliente:'Cliente', estado:'Etapa según la ficha pública de la empresa.',
  resultados:(cantidad:number) => `${cantidad} obras en esta selección`,
};
export const proceso = {
  etiqueta:'Del diseño al mantenimiento', titulo:'Todas las fases.\nUn mismo compromiso.',
  descripcion:'Integramos las fases del ciclo de vida del proyecto para ofrecer soluciones optimizadas.',
  items:[
    {nombre:'Diseño', texto:'Conocimiento técnico y soluciones adaptadas a las necesidades de cada cliente.', detalle:'Ingeniería y soluciones técnicas', imagen:sidehill},
    {nombre:'Procura', texto:'Selección y evaluación de proveedores para cumplir los requerimientos del proyecto.', detalle:'Materiales, bienes y servicios', imagen:puerto},
    {nombre:'Construcción', texto:'Experiencia y capacidad de gestión para ejecutar proyectos de gran envergadura.', detalle:'Calidad y seguridad en obra', imagen:hospital},
    {nombre:'Mantenimiento', texto:'Gestión y conservación de infraestructura a lo largo de su vida útil.', detalle:'Continuidad del proyecto', imagen:conservacion},
  ],
};
export const certificaciones = {
  etiqueta:'Certificaciones y acreditaciones', titulo:'El compromiso también\nse acredita.',
  descripcion:'Sistemas de gestión y competencia técnica publicados por la empresa.',
  items:[ ['ISO 37001','Sistema de gestión antisoborno'], ['ISO 37301','Sistema de gestión de compliance'], ['Bureau Veritas','Sistema Integrado de Gestión'], ['INACAL','Acreditación del laboratorio · LE-076'] ],
  normas:['ISO 9001:2015 · Calidad','ISO 14001:2015 · Medio ambiente','ISO 45001:2018 · Seguridad y salud'],
  enlace:'Ver certificaciones', url:ruta('sostenibilidad-certificaciones'),
};
export const ingenieria = {
  etiqueta:'Ingeniería de valor', titulo:'Conocimiento que\nmejora cada proyecto.',
  descripcion:'Investigación, desarrollo e innovación al servicio de la construcción.',
  items:[
    {nombre:'Laboratorio Central · LABMEP', texto:'Ensayos de suelos, agregados, rocas, asfalto y concreto. Competencia técnica acreditada por INACAL.', imagen:presa, url:ruta('ingenieria-de-valor-laboratorio-1'), accion:'Conoce LABMEP'},
    {nombre:'Soluciones técnicas', texto:'Optimización y estudios de ingeniería adaptados a cada cliente, con soporte activo a la producción.', imagen:hospital, url:ruta('ingenieria-de-valor-soluciones-tecnicas'), accion:'Explora las soluciones'},
    {nombre:'Cimentaciones y geotecnia', texto:'Experiencia especializada para los desafíos que comienzan desde el terreno.', imagen:sidehill, url:ruta('areas-de-negocio-ingenieria-y-construccion-especificaciones-tecnicas'), accion:'Ver especialidades'},
  ],
};
export const sostenibilidad = {
  etiqueta:'Sostenibilidad', titulo:'Crecer junto\na nuestro entorno.',
  descripcion:'El verdadero crecimiento va de la mano con nuestros colaboradores y con nuestro entorno más cercano.',
  items:[
    {nombre:'Seguridad', texto:'Una cultura de prevención y cuidado en nuestras actividades.', url:ruta('sostenibilidad-seguridad')},
    {nombre:'Medio ambiente', texto:'Buenas prácticas ambientales dentro y fuera de la organización.', url:ruta('sostenibilidad-medio-ambiente')},
    {nombre:'Comunidades', texto:'Relaciones responsables con las comunidades de nuestro entorno.', url:ruta('sostenibilidad-compromiso-con-comunidades')},
  ],
  fundacion:'Fundación Manuel Antonio da Mota', textoFundacion:'Conoce la labor social de la Fundación.', urlFundacion:ruta('fundacion-manuel-antonio-da-mota'),
  reporte:'Ver reporte de sostenibilidad', urlReporte:ruta('media-reporte-de-sostenibilidad'),
};
export const trabajo = {
  etiqueta:'Trabaja con nosotros', titulo:'Tu talento también\nconstruye el futuro.',
  descripcion:'En Mota-Engil Perú el trabajo se basa en el talento y en la capacidad integral de gestión de nuestros profesionales.',
  imagen:empleo, alt:'Profesional con equipo de protección en una obra de Mota-Engil Perú',
  valores:['Talento y experiencia','Desarrollo profesional','Un equipo con alcance internacional'],
  accion:'Ver convocatorias y postular', url: 'https://careers.mota-engil.com/go/Mota-Engil-Peru-ES/2956801/',
};
export const contacto = {
  etiqueta:'Contacto', titulo:'Conversemos sobre\ntu próximo proyecto.',
  descripcion:'Comunícate con Mota-Engil Perú a través de sus canales oficiales.',
  demo:'Formulario de demostración. No envía, recopila ni almacena datos. Usa información ficticia para probarlo.',
  campos:[ ['nombre','Nombre','text'], ['apellido','Apellido','text'], ['correo','Correo electrónico','email'], ['asunto','Asunto','text'] ] as const,
  mensaje:'Mensaje', boton:'Probar formulario',
  resultado:'Demostración completada. No se envió ni guardó ningún dato.',
  canal:'Ir al contacto oficial', url:ruta('contactenos'),
  direccion:'Oficina principal', telefono:'Teléfono',
};
export const pie = {
  inicio:'Inicio', mapa:'Mapa del sitio', grupo:'Grupo Mota-Engil', empresa:'Información corporativa',
  enlaces:[ ['Línea ética',ruta('contactenos-linea-etica-1')], ['Políticas de la empresa',ruta('nosotros-nuestras-politicas-politica-del-sistema-integrado-de-gestion')], ['Noticias',ruta('media-noticias')], ['Memoria anual',ruta('media-memoria-anual')], ['Grupo Mota-Engil','https://www.mota-engil.com/'] ],
  nombreGrande:'MOTA-ENGIL', pais:'PERÚ', arriba:'Volver arriba',
};
