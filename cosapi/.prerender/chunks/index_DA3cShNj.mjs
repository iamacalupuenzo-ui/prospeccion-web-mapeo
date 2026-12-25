import { C as addAttribute, E as createRenderInstruction, O as getAssetsPrefix, T as unescapeHTML, b as maybeRenderHead, d as shorthash, g as renderSlot, i as spreadAttributes, t as createConsoleLogger, u as renderComponent, x as renderHead, y as renderTemplate } from "./console_Dou0SysS.mjs";
import { B as InvalidImageService, D as ExpectedImageOptions, E as ExpectedImage, F as ImageMissingAlt, I as IncompatibleDescriptorOptions, K as MissingImageDimension, L as InvalidComponentArgs, O as ExpectedNotESMImage, V as LocalImageUsedWrongly, X as NoImageMetadata, at as RemoteImageNotAllowed, d as joinPaths, dt as UnsupportedImageConversion, f as prependForwardSlash, ft as UnsupportedImageFormat, h as removeQueryString, k as FailedToFetchRemoteImageDimensions, p as removeBase, pt as AstroError, s as fileExtension, t as isRemoteAllowed, u as isRemotePath } from "./remote_DmSEu48t.mjs";
import "mrmime";
// \0rolldown/runtime.js
var __defProp = Object.defineProperty;
var __exportAll = (all, flags) => {
	let target = Object.setPrototypeOf({}, null);
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!(flags & 1)) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return flags & 2 ? target : Object.preventExtensions(target);
};
// cosapi-web/node_modules/@astrojs/runtime/dist/internal/server/astro-component.js
function baseCreateComponent(cb, moduleId, propagation) {
	const name = moduleId?.split("/").pop()?.replace(".astro", "") ?? "";
	const fn = function(result, props, slots) {
		if (arguments.length !== 3 || !result || typeof result !== "object") throw new AstroError({
			...InvalidComponentArgs,
			message: InvalidComponentArgs.message(name)
		});
		return cb(result, props, slots);
	};
	Object.defineProperty(fn, "name", {
		value: name,
		writable: false
	});
	fn.isAstroComponentFactory = true;
	fn.moduleId = moduleId;
	fn.propagation = propagation;
	return fn;
}
function createComponentWithOptions(opts) {
	return baseCreateComponent(opts.factory, opts.moduleId, opts.propagation);
}
function createComponent(arg1, moduleId, propagation) {
	if (typeof arg1 === "function") return baseCreateComponent(arg1, moduleId, propagation);
	else return createComponentWithOptions(arg1);
}
// cosapi-web/node_modules/@astrojs/runtime/dist/internal/server/render/script.js
/**
* Relies on the `renderScript: true` compiler option
* @experimental
*/
async function renderScript(result, id) {
	const inlined = result.inlinedScripts.get(id);
	let content = "";
	if (inlined != null) {
		if (inlined) content = `<script type="module">${inlined}<\/script>`;
	} else {
		const resolved = await result.resolve(id);
		content = `<script type="module" src="${result.userAssetsBase ? (result.base === "/" ? "" : result.base) + result.userAssetsBase : ""}${resolved}"><\/script>`;
	}
	return createRenderInstruction({
		type: "script",
		id,
		content
	});
}
// cosapi-web/node_modules/@astrojs/runtime/dist/internal/core/render-scope/scope.js
/**
* The channel is a write-once immutable *conduit* shared so every compiled copy
* of this module resolves the same AsyncLocalStorage instance (the prerender
* runtime is bundled, so the build orchestrator and the bundled runtime hold
* different module instances of this file); all mutable per-render state lives
* in stores reachable only through async execution context. Never installed in
* dev or production SSR runtimes. It holds no state, so it stays installed across builds.
*/
var SCOPE_KEY = Symbol.for("astro:render-scope");
/** The installed render scope, or `undefined` when none was installed. */
function getInstalledRenderScope() {
	return globalThis[SCOPE_KEY];
}
/** The current render's collectors store, or `undefined` when not collecting. */
function getRenderCollectors() {
	return getInstalledRenderScope()?.getStore();
}
// cosapi-web/node_modules/@astrojs/runtime/dist/internal/core/render-scope/record.js
function isCollectingStaticImages() {
	return getRenderCollectors()?.staticImages !== void 0;
}
/** Keeps repeats; `collectPrerenderMetadata()` dedupes them. */
function recordStaticImage(image) {
	getRenderCollectors()?.staticImages?.push(image);
}
/** Records an untransformed image reference against the active render. */
function recordReferencedImage(fsPath) {
	getRenderCollectors()?.referencedImages?.add(fsPath);
}
// cosapi-web/src/data/sitio.ts
var OFICIAL = "https://www.cosapi.com.pe/Site/Index.aspx?aID=";
var marca = {
	nombre: "COSAPI",
	correo: "comunicaciones@cosapi.com.pe",
	oficial: "https://www.cosapi.com.pe/"
};
var nav = [
	{
		texto: "Líneas de negocio",
		href: "#lineas"
	},
	{
		texto: "Obras",
		href: "#obras"
	},
	{
		texto: "Unidades",
		href: "#unidades"
	},
	{
		texto: "Novedades",
		href: "#novedades"
	},
	{
		texto: "Empleo",
		href: "#empleo"
	}
];
var slides = [
	{
		id: "mina",
		etq: "Minería",
		alt: "Vista aérea de una mina a tajo abierto en los Andes"
	},
	{
		id: "aeropuerto",
		foco: "38% 50%",
		etq: "Infraestructura",
		alt: "Terminal de aeropuerto con un avión al amanecer"
	},
	{
		id: "carretera",
		foco: "62% 40%",
		etq: "Concesiones",
		alt: "Carretera de montaña sinuosa con un puente"
	},
	{
		id: "vivienda",
		foco: "66% 50%",
		etq: "Edificaciones",
		alt: "Edificios de vivienda y oficinas al atardecer"
	}
];
var portada = {
	titulo: "Ingeniería y construcción peruana.",
	texto: "Más de 60 años construyendo minas, aeropuertos, carreteras, hospitales y vivienda en el Perú y en el exterior. Ingeniería, procura y construcción en un solo equipo."
};
var cifras = [
	{
		n: "60+",
		t: "años de trayectoria",
		h: "Trayectoria sostenida.",
		d: "Empresa de ingeniería y construcción líder de capital nacional."
	},
	{
		n: "13",
		t: "países",
		h: "Presencia internacional.",
		d: "Proyectos desarrollados en el Perú y en el exterior."
	},
	{
		n: "26 M",
		t: "horas hombre al año",
		h: "Capacidad de ejecución.",
		d: "Capacidad operativa real de Cosapi Ingeniería y Construcción."
	},
	{
		n: "5",
		t: "unidades de negocio",
		h: "Un solo equipo.",
		d: "Edificaciones, infraestructura, plantas industriales, ingeniería e internacional."
	}
];
var lineas = {
	titulo: "Cuatro negocios. Un solo equipo.",
	texto: "Cosapi integra ingeniería y construcción, servicios mineros, concesiones de infraestructura y desarrollo inmobiliario, y opera también en Chile.",
	items: [
		{
			id: "ingenieria",
			nombre: "Ingeniería y Construcción",
			texto: "Equipos de ingeniería, procura y construcción integrados desde el inicio del ciclo de vida del proyecto.",
			href: OFICIAL + "11"
		},
		{
			id: "mineria",
			nombre: "Minería",
			texto: "Grandes movimientos de tierra y explotación de minas a tajo abierto, con vínculos de largo plazo.",
			href: OFICIAL + "974"
		},
		{
			id: "concesiones",
			nombre: "Concesiones",
			texto: "Proyectos de infraestructura y servicios públicos mediante asociaciones público-privadas.",
			href: OFICIAL + "973"
		},
		{
			id: "inmobiliaria",
			nombre: "Inmobiliaria",
			texto: "Promueve y administra proyectos de vivienda en Lima: Duplo, Nesta y Velia.",
			href: OFICIAL + "971"
		},
		{
			id: "chile",
			nombre: "Cosapi Chile",
			texto: "Proyectos mineros como Quebrada Blanca I y II y edificaciones de alta complejidad.",
			href: OFICIAL + "2505"
		}
	]
};
var obras = {
	titulo: "Obras que ya conoces",
	texto: "Minas, aeropuertos, hospitales y centros comerciales.",
	items: [
		{
			n: "Antamina",
			t: "Minería",
			img: "obra-antamina"
		},
		{
			n: "Jockey Plaza",
			t: "Edificaciones",
			img: "obra-jockey"
		},
		{
			n: "Aeropuerto Internacional de Lima",
			t: "Infraestructura",
			img: "obra-aeropuerto"
		},
		{
			n: "Sede del Banco Interbank",
			t: "Edificaciones",
			img: "obra-interbank"
		},
		{
			n: "Línea 2 del Metro de Lima y Callao",
			t: "Concesiones",
			img: "proyecto-metro"
		},
		{
			n: "Majes Siguas",
			t: "Infraestructura",
			img: "obra-majes"
		},
		{
			n: "Quebrada Blanca I y II",
			t: "Minería · Chile",
			img: "obra-quebrada-blanca"
		},
		{
			n: "Hospital de Huarmey",
			t: "Edificaciones",
			img: "proyecto-hospital"
		}
	]
};
var proyectos = {
	intro: "Proyectos en acción",
	introTexto: "Del movimiento de tierras al hospital, la misma disciplina de ejecución.",
	destacado: {
		titulo: "Nuevo Hospital de Huarmey",
		etiqueta: "Proyecto en marcha",
		clave: "Aspectos clave:",
		lista: [
			"Hospital categoría II-1",
			"Ejecución bajo el mecanismo de obras por impuestos",
			"Metodología de diseño y construcción virtual (VDC)"
		],
		href: OFICIAL + "2541"
	},
	segundo: {
		titulo: "Línea 2 del Metro de Lima y Callao",
		texto: "Cosapi forma parte del consorcio de la concesión de infraestructura de transporte más relevante de la historia del país.",
		href: OFICIAL + "973"
	},
	todos: OFICIAL + "11"
};
var unidades = {
	titulo: "Construimos para cada sector.",
	texto: "Cinco unidades de negocio dentro de Cosapi Ingeniería y Construcción.",
	items: [
		{
			nombre: "Edificaciones",
			texto: "Centros comerciales, sedes corporativas y hospitales, como el Jockey Plaza y la sede del Banco Interbank."
		},
		{
			nombre: "Infraestructura",
			texto: "Carreteras y aeropuertos: 1,187 km construidos, 1,975 km conservados y la modernización del aeropuerto de Lima."
		},
		{
			nombre: "Plantas industriales",
			texto: "Instalaciones industriales ejecutadas con la misma integración entre ingeniería, procura y construcción."
		},
		{
			nombre: "Ingeniería",
			texto: "Diseños de alto valor agregado, enfocados en una ejecución más productiva y eficiente."
		},
		{
			nombre: "Internacional",
			texto: "Proyectos en 13 países, con Cosapi Chile como filial."
		}
	],
	href: OFICIAL + "11"
};
var certificaciones = {
	titulo: "Certificada internacionalmente",
	texto: "Sistemas de gestión de calidad, ambiente, seguridad y antisoborno.",
	items: [
		{
			id: "calidad",
			c: "ISO 9001",
			n: "Gestión de la calidad"
		},
		{
			id: "ambiente",
			c: "ISO 14001",
			n: "Gestión ambiental"
		},
		{
			id: "seguridad",
			c: "ISO 45001",
			n: "Seguridad y salud en el trabajo"
		},
		{
			id: "antisoborno",
			c: "ISO 37001",
			n: "Sistema antisoborno"
		}
	]
};
var empleo = {
	titulo: "Construye tu carrera en Cosapi.",
	texto: "Su gente es su principal activo. Conoce las posiciones abiertas.",
	boton: "Ver posiciones",
	href: "https://unete.cosapi.com.pe/search/?createNewAlert=false&q="
};
var noticias = {
	etiqueta: "Novedades",
	items: [{
		etiqueta: "Novedades",
		fecha: "16 NOV",
		titulo: "AutoSUN: de la innovación a la operación en Cosapi",
		texto: "La iniciativa financiada por la Aceleradora de Cosapiens ya está operativa en las cuatro sociedades de Cosapi.",
		href: OFICIAL + "2749"
	}, {
		etiqueta: "Novedades",
		fecha: "23 OCT",
		titulo: "Manos maestras que construyen grandes proyectos",
		texto: "Doble celebración en el proyecto Bosqo de Cosapi Inmobiliaria.",
		href: OFICIAL + "2748"
	}],
	ultimas: {
		titulo: "Memoria integrada 2025",
		texto: "Descarga la memoria anual y la revista Cuadrilla.",
		links: [{
			t: "Memoria 2025 (PDF)",
			href: "https://www.cosapi.com.pe/Upload/revista/archivo/memoria_integrada_2025.pdf"
		}, {
			t: "Cuadrilla 193 (PDF)",
			href: "https://www.cosapi.com.pe/Upload/boletin/archivo/cuadrilla_193_redes.pdf"
		}]
	}
};
var contacto = {
	titulo: "Listos para construir lo que sigue. Hablemos.",
	texto: "Cuéntanos tu proyecto y te derivamos con la línea de negocio correcta."
};
var pie = [
	{
		titulo: "Compañía",
		links: [
			["Quiénes somos", OFICIAL + "7"],
			["Propósito y valores", OFICIAL + "2478"],
			["Directorio", OFICIAL + "2249"],
			["Gerencia", OFICIAL + "2252"]
		]
	},
	{
		titulo: "Inversionistas",
		links: [
			["Memoria anual", OFICIAL + "2312"],
			["Estados financieros", OFICIAL + "2318"],
			["Clasificación de riesgo", OFICIAL + "2696"],
			["Gobierno corporativo", OFICIAL + "2416"]
		]
	},
	{
		titulo: "Ética y sostenibilidad",
		links: [
			["Ética y buenas prácticas", OFICIAL + "2301"],
			["Políticas corporativas", OFICIAL + "2305"],
			["Canal ético", "https://www.cosapiteescucha.com/"],
			["Sostenibilidad", OFICIAL + "77"]
		]
	},
	{
		titulo: "Accesos",
		links: [
			["Trabaja con nosotros", "https://unete.cosapi.com.pe/search/?createNewAlert=false&q="],
			["Proveedores", OFICIAL + "21"],
			["Comprobantes electrónicos", "http://docelectronicos.cosapi.com.pe/webcomprobantes/Formularios/frmInicio.aspx"],
			["Intranet", "http://intranet.cosapi.com.pe/intranet"]
		]
	}
];
// cosapi-web/src/components/Flecha.astro
var $$Flecha = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${maybeRenderHead($$result)}<span class="btn__i" aria-hidden="true"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 8h11M9 3.5 13.5 8 9 12.5"></path></svg><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 8h11M9 3.5 13.5 8 9 12.5"></path></svg></span>`;
}, "/src/components/Flecha.astro", void 0);
var $$Boton = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Boton;
	const { href, variante = "oscuro", grande = false, class: c = "" } = Astro.props;
	const cl = [
		"btn",
		variante === "blanco" ? "btn--blanco" : variante === "texto" ? "btn--texto" : "",
		grande ? "btn--grande" : "",
		c
	].filter(Boolean).join(" ");
	return renderTemplate`${maybeRenderHead($$result)}<a${addAttribute(cl, "class")}${addAttribute(href, "href")}><span>${renderSlot($$result, $$slots["default"])}</span>${renderComponent($$result, "Flecha", $$Flecha, {})}</a>`;
}, "/src/components/Boton.astro", void 0);
// cosapi-web/src/components/Nav.astro
var $$Nav = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${maybeRenderHead($$result)}<header class="nav" data-nav data-astro-cid-wpvy4v7s><a class="nav__marca" href="#top"${addAttribute(`${marca.nombre}, inicio`, "aria-label")} data-astro-cid-wpvy4v7s><span class="nav__logo" aria-hidden="true" data-astro-cid-wpvy4v7s></span><span class="nav__nombre" data-astro-cid-wpvy4v7s>${marca.nombre}</span></a><nav class="nav__links" aria-label="Principal" data-astro-cid-wpvy4v7s><ul data-astro-cid-wpvy4v7s>${nav.map((n) => renderTemplate`<li data-astro-cid-wpvy4v7s><a${addAttribute(n.href, "href")} data-astro-cid-wpvy4v7s>${n.texto}</a></li>`)}</ul></nav>${renderComponent($$result, "Boton", $$Boton, {
		"class": "nav__cta",
		"href": "#contacto",
		"data-astro-cid-wpvy4v7s": true
	}, { "default": ($$result) => renderTemplate`Contacto` })}<button class="nav__burger" aria-expanded="false" aria-controls="menu-movil" data-astro-cid-wpvy4v7s>Menú</button><div class="nav__movil" id="menu-movil" hidden data-astro-cid-wpvy4v7s><ul data-astro-cid-wpvy4v7s>${nav.map((n) => renderTemplate`<li data-astro-cid-wpvy4v7s><a${addAttribute(n.href, "href")} data-astro-cid-wpvy4v7s>${n.texto}</a></li>`)}<li data-astro-cid-wpvy4v7s><a href="#contacto" data-astro-cid-wpvy4v7s>Contacto</a></li></ul></div></header>`;
}, "/src/components/Nav.astro", void 0);
// cosapi-web/node_modules/astro/dist/assets/utils/image-asset.js
var RAW_SRC = Symbol.for("astro:image-asset:raw-src");
function createImageAsset(metadata, fsPath, track) {
	const asset = { ...metadata };
	Object.defineProperty(asset, "fsPath", {
		value: fsPath,
		enumerable: false
	});
	if (track) {
		let src = metadata.src;
		Object.defineProperty(asset, RAW_SRC, { get: () => src });
		Object.defineProperty(asset, "src", {
			enumerable: true,
			configurable: true,
			get() {
				recordReferencedImage(fsPath);
				return src;
			},
			set(value) {
				src = value;
			}
		});
	} else Object.defineProperty(asset, RAW_SRC, { get: () => asset.src });
	return asset;
}
function getUntrackedImage(image) {
	if (typeof image !== "object" || image === null || !(RAW_SRC in image)) return image;
	const asset = image;
	const copy = {};
	for (const key of Object.keys(asset)) copy[key] = key === "src" ? asset[RAW_SRC] : asset[key];
	Object.defineProperty(copy, "fsPath", {
		value: asset.fsPath,
		enumerable: false
	});
	return copy;
}
// cosapi-web/src/assets/img/hero-aeropuerto.webp
var hero_aeropuerto_exports = /* @__PURE__ */ __exportAll({ default: () => hero_aeropuerto_default });
var hero_aeropuerto_default = createImageAsset({
	"src": "/prospeccion-web-mapeo/cosapi/_astro/hero-aeropuerto.DLbXHMVG.webp",
	"width": 2880,
	"height": 1620,
	"format": "webp"
}, "/home/ubuntu/orca/workspaces/prospeccion-web/Prospeccion-Mapeo/cosapi-web/src/assets/img/hero-aeropuerto.webp", true);
// cosapi-web/src/assets/img/hero-carretera.webp
var hero_carretera_exports = /* @__PURE__ */ __exportAll({ default: () => hero_carretera_default });
var hero_carretera_default = createImageAsset({
	"src": "/prospeccion-web-mapeo/cosapi/_astro/hero-carretera.CdwpFwDy.webp",
	"width": 2880,
	"height": 1620,
	"format": "webp"
}, "/home/ubuntu/orca/workspaces/prospeccion-web/Prospeccion-Mapeo/cosapi-web/src/assets/img/hero-carretera.webp", true);
// cosapi-web/src/assets/img/hero-mina-movil.webp
var hero_mina_movil_exports = /* @__PURE__ */ __exportAll({ default: () => hero_mina_movil_default });
var hero_mina_movil_default = createImageAsset({
	"src": "/prospeccion-web-mapeo/cosapi/_astro/hero-mina-movil._hma2rJa.webp",
	"width": 1620,
	"height": 2880,
	"format": "webp"
}, "/home/ubuntu/orca/workspaces/prospeccion-web/Prospeccion-Mapeo/cosapi-web/src/assets/img/hero-mina-movil.webp", true);
// cosapi-web/src/assets/img/hero-mina.webp
var hero_mina_exports = /* @__PURE__ */ __exportAll({ default: () => hero_mina_default });
var hero_mina_default = createImageAsset({
	"src": "/prospeccion-web-mapeo/cosapi/_astro/hero-mina.Bz9fad9e.webp",
	"width": 2880,
	"height": 1620,
	"format": "webp"
}, "/home/ubuntu/orca/workspaces/prospeccion-web/Prospeccion-Mapeo/cosapi-web/src/assets/img/hero-mina.webp", true);
// cosapi-web/src/assets/img/hero-vivienda.webp
var hero_vivienda_exports = /* @__PURE__ */ __exportAll({ default: () => hero_vivienda_default });
var hero_vivienda_default = createImageAsset({
	"src": "/prospeccion-web-mapeo/cosapi/_astro/hero-vivienda.Ba9Vu7R7.webp",
	"width": 2880,
	"height": 1620,
	"format": "webp"
}, "/home/ubuntu/orca/workspaces/prospeccion-web/Prospeccion-Mapeo/cosapi-web/src/assets/img/hero-vivienda.webp", true);
// \0virtual:astro:logger
var level = "info";
// cosapi-web/node_modules/astro/dist/assets/consts.js
/**
* Valid formats that our base services support.
* Certain formats can be imported (namely SVGs) but will not be processed.
*/
var VALID_SUPPORTED_FORMATS = [
	"jpeg",
	"jpg",
	"png",
	"tiff",
	"webp",
	"gif",
	"svg",
	"avif"
];
var DEFAULT_OUTPUT_FORMAT = "webp";
var DEFAULT_HASH_PROPS = [
	"src",
	"width",
	"height",
	"format",
	"quality",
	"fit",
	"position",
	"background"
];
// cosapi-web/node_modules/astro/dist/assets/layout.js
var DEFAULT_RESOLUTIONS = [
	640,
	750,
	828,
	960,
	1080,
	1280,
	1668,
	1920,
	2048,
	2560,
	3200,
	3840,
	4480,
	5120,
	6016
];
var LIMITED_RESOLUTIONS = [
	640,
	750,
	828,
	1080,
	1280,
	1668,
	2048,
	2560
];
/**
* Gets the breakpoints for an image, based on the layout and width
*
* The rules are as follows:
*
* - For full-width layout we return all breakpoints smaller than the original image width
* - For fixed layout we return 1x and 2x the requested width, unless the original image is smaller than that.
* - For responsive layout we return all breakpoints smaller than 2x the requested width, unless the original image is smaller than that.
*/
var getWidths = ({ width, layout, breakpoints = DEFAULT_RESOLUTIONS, originalWidth }) => {
	const smallerThanOriginal = (w) => !originalWidth || w <= originalWidth;
	if (layout === "full-width") return breakpoints.filter(smallerThanOriginal);
	if (!width) return [];
	const doubleWidth = width * 2;
	const maxSize = originalWidth ? Math.min(doubleWidth, originalWidth) : doubleWidth;
	if (layout === "fixed") return originalWidth && width > originalWidth ? [originalWidth] : [width, maxSize];
	if (layout === "constrained") return [
		width,
		doubleWidth,
		...breakpoints
	].filter((w) => w <= maxSize).sort((a, b) => a - b);
	return [];
};
/**
* Gets the `sizes` attribute for an image, based on the layout and width
*/
var getSizesAttribute = ({ width, layout }) => {
	if (!width || !layout) return;
	switch (layout) {
		case "constrained": return `(min-width: ${width}px) ${width}px, 100vw`;
		case "fixed": return `${width}px`;
		case "full-width": return `100vw`;
		default: return;
	}
};
// cosapi-web/node_modules/astro/dist/assets/utils/imageKind.js
/**
* Determines if the given source is an ECMAScript Module (ESM) imported image.
*
* @param {ImageMetadata | string} src - The source to check. It can be an `ImageMetadata` object or a string.
* @return {boolean} Returns `true` if the source is an `ImageMetadata` object; otherwise, `false`.
*/
function isESMImportedImage(src) {
	return typeof src === "object" || typeof src === "function" && "src" in src;
}
/**
* Determines if the provided source is a remote image URL in the form of a string.
*
* @param {ImageMetadata | string} src - The source to check, which can either be an `ImageMetadata` object or a string.
* @return {boolean} Returns `true` if the source is a string; otherwise, `false`.
*/
function isRemoteImage(src) {
	return typeof src === "string";
}
/**
* Resolves the source of an image transformation by handling asynchronous or synchronous inputs.
*
* @param {UnresolvedImageTransform['src']} src - The source of the image transformation.
* @return {Promise<string | ImageMetadata>} A promise that resolves to the image source. It returns either the default export of the resolved source or the resolved source itself if the default export doesn't exist.
*/
async function resolveSrc(src) {
	if (typeof src === "object" && "then" in src) {
		const resource = await src;
		return resource.default ?? resource;
	}
	return src;
}
// cosapi-web/node_modules/astro/dist/assets/utils/inferSourceFormat.js
var DATA_PREFIX = "data:";
/**
* Infer the image format from a source path or URL.
*
* For `data:` URIs the MIME is read up to the first `;` or `,` (whichever comes first),
* so both `data:image/svg+xml;base64,...` and `data:image/svg+xml,<svg>...` work.
* `image/svg+xml` normalizes to `svg`; otherwise the subtype after the slash is returned.
*
* Returns undefined when the format cannot be determined.
*/
function inferSourceFormat(src) {
	if (src.startsWith(DATA_PREFIX)) {
		const sepIndex = src.indexOf(";");
		const commaIndex = src.indexOf(",");
		const mimeEnd = sepIndex === -1 ? commaIndex : commaIndex === -1 ? sepIndex : Math.min(sepIndex, commaIndex);
		if (mimeEnd === -1) return void 0;
		const mime = src.slice(5, mimeEnd);
		if (mime === "image/svg+xml") return "svg";
		return mime.split("/")[1] || void 0;
	}
	try {
		const cleanSrc = removeQueryString(src).split("#")[0];
		const lastSlash = cleanSrc.lastIndexOf("/");
		const basename = lastSlash === -1 ? cleanSrc : cleanSrc.slice(lastSlash + 1);
		const lastDot = basename.lastIndexOf(".");
		if (lastDot === -1) return void 0;
		return basename.slice(lastDot + 1).toLowerCase();
	} catch {
		return;
	}
}
function resolveDefaultOutputFormat(sourceFormat) {
	return sourceFormat === "svg" ? "svg" : DEFAULT_OUTPUT_FORMAT;
}
// cosapi-web/node_modules/astro/dist/assets/utils/vendor/image-size/types/utils.js
var decoder = new TextDecoder();
var toUTF8String = (input, start = 0, end = input.length) => decoder.decode(input.slice(start, end));
var toHexString = (input, start = 0, end = input.length) => input.slice(start, end).reduce((memo, i) => memo + `0${i.toString(16)}`.slice(-2), "");
var getView = (input, offset) => new DataView(input.buffer, input.byteOffset + offset);
var readInt16LE = (input, offset = 0) => getView(input, offset).getInt16(0, true);
var readUInt16BE = (input, offset = 0) => getView(input, offset).getUint16(0, false);
var readUInt16LE = (input, offset = 0) => getView(input, offset).getUint16(0, true);
var readUInt24LE = (input, offset = 0) => {
	const view = getView(input, offset);
	return view.getUint16(0, true) + (view.getUint8(2) << 16);
};
var readInt32LE = (input, offset = 0) => getView(input, offset).getInt32(0, true);
var readUInt32BE = (input, offset = 0) => getView(input, offset).getUint32(0, false);
var readUInt32LE = (input, offset = 0) => getView(input, offset).getUint32(0, true);
var readUInt64 = (input, offset, isBigEndian) => getView(input, offset).getBigUint64(0, !isBigEndian);
var methods = {
	readUInt16BE,
	readUInt16LE,
	readUInt32BE,
	readUInt32LE
};
function readUInt(input, bits, offset = 0, isBigEndian = false) {
	return methods[`readUInt${bits}${isBigEndian ? "BE" : "LE"}`](input, offset);
}
var MIN_BOX_HEADER = 8;
function readBox(input, offset) {
	if (input.length - offset < MIN_BOX_HEADER) return;
	const boxSize = readUInt32BE(input, offset);
	if (boxSize === 0) return {
		name: toUTF8String(input, offset + 4, offset + 8),
		offset,
		size: input.length - offset
	};
	if (boxSize === 1) return;
	if (boxSize < MIN_BOX_HEADER) return;
	if (input.length - offset < boxSize) return;
	return {
		name: toUTF8String(input, offset + 4, offset + 8),
		offset,
		size: boxSize
	};
}
function findBox(input, boxName, startOffset) {
	let offset = startOffset;
	while (offset < input.length) {
		const box = readBox(input, offset);
		if (!box) break;
		if (box.name === boxName) return box;
		if (box.size < MIN_BOX_HEADER) break;
		const nextOffset = offset + box.size;
		if (nextOffset <= offset) break;
		offset = nextOffset;
	}
}
// cosapi-web/node_modules/astro/dist/assets/utils/vendor/image-size/types/bmp.js
var BMP = {
	validate: (input) => toUTF8String(input, 0, 2) === "BM",
	calculate: (input) => ({
		height: Math.abs(readInt32LE(input, 22)),
		width: readUInt32LE(input, 18)
	})
};
// cosapi-web/node_modules/astro/dist/assets/utils/vendor/image-size/types/ico.js
var TYPE_ICON = 1;
/**
* ICON Header
*
* | Offset | Size | Purpose |
* | 0	    | 2    | Reserved. Must always be 0.  |
* | 2      | 2    | Image type: 1 for icon (.ICO) image, 2 for cursor (.CUR) image. Other values are invalid. |
* | 4      | 2    | Number of images in the file. |
*
*/
var SIZE_HEADER$1 = 6;
/**
* Image Entry
*
* | Offset | Size | Purpose |
* | 0	    | 1    | Image width in pixels. Can be any number between 0 and 255. Value 0 means width is 256 pixels. |
* | 1      | 1    | Image height in pixels. Can be any number between 0 and 255. Value 0 means height is 256 pixels. |
* | 2      | 1    | Number of colors in the color palette. Should be 0 if the image does not use a color palette. |
* | 3      | 1    | Reserved. Should be 0. |
* | 4      | 2    | ICO format: Color planes. Should be 0 or 1. |
* |        |      | CUR format: The horizontal coordinates of the hotspot in number of pixels from the left. |
* | 6      | 2    | ICO format: Bits per pixel. |
* |        |      | CUR format: The vertical coordinates of the hotspot in number of pixels from the top. |
* | 8      | 4    | The size of the image's data in bytes |
* | 12     | 4    | The offset of BMP or PNG data from the beginning of the ICO/CUR file |
*
*/
var SIZE_IMAGE_ENTRY = 16;
function getSizeFromOffset(input, offset) {
	const value = input[offset];
	return value === 0 ? 256 : value;
}
function getImageSize$1(input, imageIndex) {
	const offset = SIZE_HEADER$1 + imageIndex * SIZE_IMAGE_ENTRY;
	return {
		height: getSizeFromOffset(input, offset + 1),
		width: getSizeFromOffset(input, offset)
	};
}
var ICO = {
	validate(input) {
		const reserved = readUInt16LE(input, 0);
		const imageCount = readUInt16LE(input, 4);
		if (reserved !== 0 || imageCount === 0) return false;
		return readUInt16LE(input, 2) === TYPE_ICON;
	},
	calculate(input) {
		const nbImages = readUInt16LE(input, 4);
		const imageSize = getImageSize$1(input, 0);
		if (nbImages === 1) return imageSize;
		const images = [];
		for (let imageIndex = 0; imageIndex < nbImages; imageIndex += 1) images.push(getImageSize$1(input, imageIndex));
		return {
			width: imageSize.width,
			height: imageSize.height,
			images
		};
	}
};
// cosapi-web/node_modules/astro/dist/assets/utils/vendor/image-size/types/cur.js
var TYPE_CURSOR = 2;
var CUR = {
	validate(input) {
		const reserved = readUInt16LE(input, 0);
		const imageCount = readUInt16LE(input, 4);
		if (reserved !== 0 || imageCount === 0) return false;
		return readUInt16LE(input, 2) === TYPE_CURSOR;
	},
	calculate: (input) => ICO.calculate(input)
};
// cosapi-web/node_modules/astro/dist/assets/utils/vendor/image-size/types/dds.js
var DDS = {
	validate: (input) => readUInt32LE(input, 0) === 542327876,
	calculate: (input) => ({
		height: readUInt32LE(input, 12),
		width: readUInt32LE(input, 16)
	})
};
// cosapi-web/node_modules/astro/dist/assets/utils/vendor/image-size/types/gif.js
var gifRegexp = /^GIF8[79]a/;
var GIF = {
	validate: (input) => gifRegexp.test(toUTF8String(input, 0, 6)),
	calculate: (input) => ({
		height: readUInt16LE(input, 8),
		width: readUInt16LE(input, 6)
	})
};
// cosapi-web/node_modules/astro/dist/assets/utils/vendor/image-size/types/heif.js
var brandMap = {
	avif: "avif",
	avis: "avif",
	mif1: "heif",
	msf1: "heif",
	heic: "heic",
	heix: "heic",
	hevc: "heic",
	hevx: "heic"
};
function detectType(input, start, end) {
	let hasAvif = false;
	let hasHeic = false;
	let hasHeif = false;
	for (let i = start; i <= end; i += 4) {
		const brand = toUTF8String(input, i, i + 4);
		if (brand === "avif" || brand === "avis") hasAvif = true;
		else if (brand === "heic" || brand === "heix" || brand === "hevc" || brand === "hevx") hasHeic = true;
		else if (brand === "mif1" || brand === "msf1") hasHeif = true;
	}
	if (hasAvif) return "avif";
	if (hasHeic) return "heic";
	if (hasHeif) return "heif";
}
var HEIF = {
	validate(input) {
		if (toUTF8String(input, 4, 8) !== "ftyp") return false;
		const ftypBox = findBox(input, "ftyp", 0);
		if (!ftypBox) return false;
		return toUTF8String(input, ftypBox.offset + 8, ftypBox.offset + 12) in brandMap;
	},
	calculate(input) {
		const metaBox = findBox(input, "meta", 0);
		const iprpBox = metaBox && findBox(input, "iprp", metaBox.offset + 12);
		const ipcoBox = iprpBox && findBox(input, "ipco", iprpBox.offset + 8);
		if (!ipcoBox) throw new TypeError("Invalid HEIF, no ipco box found");
		const type = detectType(input, 8, metaBox.offset);
		const images = [];
		let currentOffset = ipcoBox.offset + 8;
		const ipcoEnd = ipcoBox.offset + ipcoBox.size;
		while (currentOffset < ipcoEnd) {
			const ispeBox = findBox(input, "ispe", currentOffset);
			if (!ispeBox) break;
			if (ispeBox.size < 8) break;
			if (ispeBox.offset + ispeBox.size > ipcoEnd) break;
			const rawWidth = readUInt32BE(input, ispeBox.offset + 12);
			const rawHeight = readUInt32BE(input, ispeBox.offset + 16);
			const clapBox = findBox(input, "clap", currentOffset);
			let width = rawWidth;
			let height = rawHeight;
			if (clapBox && clapBox.offset < ipcoEnd && clapBox.size >= 8) width = rawWidth - readUInt32BE(input, clapBox.offset + 12);
			images.push({
				height,
				width
			});
			const nextOffset = ispeBox.offset + ispeBox.size;
			if (nextOffset <= currentOffset) break;
			currentOffset = nextOffset;
		}
		if (images.length === 0) throw new TypeError("Invalid HEIF, no sizes found");
		return {
			width: images[0].width,
			height: images[0].height,
			type,
			...images.length > 1 ? { images } : {}
		};
	}
};
// cosapi-web/node_modules/astro/dist/assets/utils/vendor/image-size/types/icns.js
/**
* ICNS Header
*
* | Offset | Size | Purpose                                                |
* | 0	    | 4    | Magic literal, must be "icns" (0x69, 0x63, 0x6e, 0x73) |
* | 4      | 4    | Length of file, in bytes, msb first.                   |
*
*/
var SIZE_HEADER = 8;
var FILE_LENGTH_OFFSET = 4;
var MIN_ENTRY_LENGTH = 8;
/**
* Image Entry
*
* | Offset | Size | Purpose                                                          |
* | 0	    | 4    | Icon type, see OSType below.                                     |
* | 4      | 4    | Length of data, in bytes (including type and length), msb first. |
* | 8      | n    | Icon data                                                        |
*/
var ENTRY_LENGTH_OFFSET = 4;
var ICON_TYPE_SIZE = {
	ICON: 32,
	"ICN#": 32,
	"icm#": 16,
	icm4: 16,
	icm8: 16,
	"ics#": 16,
	ics4: 16,
	ics8: 16,
	is32: 16,
	s8mk: 16,
	icp4: 16,
	icl4: 32,
	icl8: 32,
	il32: 32,
	l8mk: 32,
	icp5: 32,
	ic11: 32,
	ich4: 48,
	ich8: 48,
	ih32: 48,
	h8mk: 48,
	icp6: 64,
	ic12: 32,
	it32: 128,
	t8mk: 128,
	ic07: 128,
	ic08: 256,
	ic13: 256,
	ic09: 512,
	ic14: 512,
	ic10: 1024
};
function readImageHeader(input, imageOffset) {
	const imageLengthOffset = imageOffset + ENTRY_LENGTH_OFFSET;
	return [toUTF8String(input, imageOffset, imageLengthOffset), readUInt32BE(input, imageLengthOffset)];
}
function getImageSize(type) {
	const size = ICON_TYPE_SIZE[type];
	return {
		width: size,
		height: size,
		type
	};
}
var ICNS = {
	validate: (input) => toUTF8String(input, 0, 4) === "icns",
	calculate(input) {
		const inputLength = input.length;
		const fileLength = readUInt32BE(input, FILE_LENGTH_OFFSET);
		let imageOffset = SIZE_HEADER;
		const images = [];
		while (imageOffset < fileLength && imageOffset < inputLength) {
			if (inputLength - imageOffset < MIN_ENTRY_LENGTH) break;
			const imageHeader = readImageHeader(input, imageOffset);
			const entryLength = imageHeader[1];
			if (entryLength < MIN_ENTRY_LENGTH) break;
			const imageSize = getImageSize(imageHeader[0]);
			if (imageSize.width && imageSize.height) images.push(imageSize);
			const nextOffset = imageOffset + entryLength;
			if (nextOffset <= imageOffset) break;
			imageOffset = nextOffset;
		}
		if (images.length === 0) throw new TypeError("Invalid ICNS, no sizes found");
		return {
			width: images[0].width,
			height: images[0].height,
			...images.length > 1 ? { images } : {}
		};
	}
};
// cosapi-web/node_modules/astro/dist/assets/utils/vendor/image-size/types/j2c.js
var J2C = {
	validate: (input) => readUInt32BE(input, 0) === 0xff4fff51,
	calculate: (input) => ({
		height: readUInt32BE(input, 12),
		width: readUInt32BE(input, 8)
	})
};
// cosapi-web/node_modules/astro/dist/assets/utils/vendor/image-size/types/jp2.js
var JP2 = {
	validate(input) {
		if (toUTF8String(input, 4, 8) !== "jP  ") return false;
		const ftypBox = findBox(input, "ftyp", 0);
		if (!ftypBox) return false;
		return toUTF8String(input, ftypBox.offset + 8, ftypBox.offset + 12) === "jp2 ";
	},
	calculate(input) {
		const jp2hBox = findBox(input, "jp2h", 0);
		const ihdrBox = jp2hBox && jp2hBox.size >= 8 && findBox(input, "ihdr", jp2hBox.offset + 8);
		if (ihdrBox && ihdrBox.size >= 8) return {
			height: readUInt32BE(input, ihdrBox.offset + 8),
			width: readUInt32BE(input, ihdrBox.offset + 12)
		};
		throw new TypeError("Unsupported JPEG 2000 format");
	}
};
// cosapi-web/node_modules/astro/dist/assets/utils/vendor/image-size/types/jpg.js
var EXIF_MARKER = "45786966";
var APP1_DATA_SIZE_BYTES = 2;
var EXIF_HEADER_BYTES = 6;
var BIG_ENDIAN_BYTE_ALIGN = "4d4d";
var LITTLE_ENDIAN_BYTE_ALIGN = "4949";
var IDF_ENTRY_BYTES = 12;
function isEXIF(input) {
	return toHexString(input, 2, 6) === EXIF_MARKER;
}
function extractSize(input, index) {
	return {
		height: readUInt16BE(input, index),
		width: readUInt16BE(input, index + 2)
	};
}
function extractOrientation(exifBlock, isBigEndian) {
	const idfDirectoryEntries = readUInt(exifBlock, 16, 14, isBigEndian);
	for (let directoryEntryNumber = 0; directoryEntryNumber < idfDirectoryEntries; directoryEntryNumber++) {
		const start = 16 + directoryEntryNumber * IDF_ENTRY_BYTES;
		const end = start + IDF_ENTRY_BYTES;
		if (start > exifBlock.length) return;
		const block = exifBlock.slice(start, end);
		if (readUInt(block, 16, 0, isBigEndian) === 274) {
			if (readUInt(block, 16, 2, isBigEndian) !== 3) return;
			if (readUInt(block, 32, 4, isBigEndian) !== 1) return;
			return readUInt(block, 16, 8, isBigEndian);
		}
	}
}
function validateExifBlock(input, index) {
	const exifBlock = input.slice(APP1_DATA_SIZE_BYTES, index);
	const byteAlign = toHexString(exifBlock, EXIF_HEADER_BYTES, 8);
	const isBigEndian = byteAlign === BIG_ENDIAN_BYTE_ALIGN;
	if (isBigEndian || byteAlign === LITTLE_ENDIAN_BYTE_ALIGN) return extractOrientation(exifBlock, isBigEndian);
}
function validateInput(input, index) {
	if (index > input.length) throw new TypeError("Corrupt JPG, exceeded buffer limits");
}
var JPG = {
	validate: (input) => toHexString(input, 0, 2) === "ffd8",
	calculate(_input) {
		let input = _input.slice(4);
		let orientation;
		let next;
		while (input.length) {
			const i = readUInt16BE(input, 0);
			validateInput(input, i);
			if (input[i] !== 255) {
				input = input.slice(1);
				continue;
			}
			if (isEXIF(input)) orientation = validateExifBlock(input, i);
			next = input[i + 1];
			if (next === 192 || next === 193 || next === 194) {
				const size = extractSize(input, i + 5);
				if (!orientation) return size;
				return {
					height: size.height,
					orientation,
					width: size.width
				};
			}
			input = input.slice(i + 2);
		}
		throw new TypeError("Invalid JPG, no size found");
	}
};
// cosapi-web/node_modules/astro/dist/assets/utils/vendor/image-size/utils/bit-reader.js
/** This class helps read Uint8Array bit-by-bit */
var BitReader = class {
	byteOffset = 2;
	bitOffset = 0;
	input;
	endianness;
	constructor(input, endianness) {
		this.input = input;
		this.endianness = endianness;
	}
	/** Reads a specified number of bits, and move the offset */
	getBits(length = 1) {
		let result = 0;
		let bitsRead = 0;
		while (bitsRead < length) {
			if (this.byteOffset >= this.input.length) throw new Error("Reached end of input");
			const currentByte = this.input[this.byteOffset];
			const bitsLeft = 8 - this.bitOffset;
			const bitsToRead = Math.min(length - bitsRead, bitsLeft);
			if (this.endianness === "little-endian") {
				const mask = (1 << bitsToRead) - 1;
				const bits = currentByte >> this.bitOffset & mask;
				result |= bits << bitsRead;
			} else {
				const bits = (currentByte & (1 << bitsToRead) - 1 << 8 - this.bitOffset - bitsToRead) >> 8 - this.bitOffset - bitsToRead;
				result = result << bitsToRead | bits;
			}
			bitsRead += bitsToRead;
			this.bitOffset += bitsToRead;
			if (this.bitOffset === 8) {
				this.byteOffset++;
				this.bitOffset = 0;
			}
		}
		return result;
	}
};
// cosapi-web/node_modules/astro/dist/assets/utils/vendor/image-size/types/jxl-stream.js
function calculateImageDimension(reader, isSmallImage) {
	if (isSmallImage) return 8 * (1 + reader.getBits(5));
	const extraBits = [
		9,
		13,
		18,
		30
	][reader.getBits(2)];
	return 1 + reader.getBits(extraBits);
}
function calculateImageWidth(reader, isSmallImage, widthMode, height) {
	if (isSmallImage && widthMode === 0) return 8 * (1 + reader.getBits(5));
	if (widthMode === 0) return calculateImageDimension(reader, false);
	return Math.floor(height * [
		1,
		1.2,
		4 / 3,
		1.5,
		16 / 9,
		5 / 4,
		2
	][widthMode - 1]);
}
var JXLStream = {
	validate: (input) => {
		return toHexString(input, 0, 2) === "ff0a";
	},
	calculate(input) {
		const reader = new BitReader(input, "little-endian");
		const isSmallImage = reader.getBits(1) === 1;
		const height = calculateImageDimension(reader, isSmallImage);
		return {
			width: calculateImageWidth(reader, isSmallImage, reader.getBits(3), height),
			height
		};
	}
};
// cosapi-web/node_modules/astro/dist/assets/utils/vendor/image-size/types/jxl.js
/** Extracts the codestream from a containerized JPEG XL image */
function extractCodestream(input) {
	const jxlcBox = findBox(input, "jxlc", 0);
	if (jxlcBox && jxlcBox.size >= 8) return input.slice(jxlcBox.offset + 8, jxlcBox.offset + jxlcBox.size);
	const partialStreams = extractPartialStreams(input);
	if (partialStreams.length > 0) return concatenateCodestreams(partialStreams);
}
/** Extracts partial codestreams from jxlp boxes */
function extractPartialStreams(input) {
	const partialStreams = [];
	let offset = 0;
	while (offset < input.length) {
		const jxlpBox = findBox(input, "jxlp", offset);
		if (!jxlpBox) break;
		if (jxlpBox.size < 12) break;
		partialStreams.push(input.slice(jxlpBox.offset + 12, jxlpBox.offset + jxlpBox.size));
		const nextOffset = jxlpBox.offset + jxlpBox.size;
		if (nextOffset <= offset) break;
		offset = nextOffset;
	}
	return partialStreams;
}
/** Concatenates partial codestreams into a single codestream */
function concatenateCodestreams(partialCodestreams) {
	const totalLength = partialCodestreams.reduce((acc, curr) => acc + curr.length, 0);
	const codestream = new Uint8Array(totalLength);
	let position = 0;
	for (const partial of partialCodestreams) {
		codestream.set(partial, position);
		position += partial.length;
	}
	return codestream;
}
var JXL = {
	validate: (input) => {
		if (toUTF8String(input, 4, 8) !== "JXL ") return false;
		const ftypBox = findBox(input, "ftyp", 0);
		if (!ftypBox) return false;
		return toUTF8String(input, ftypBox.offset + 8, ftypBox.offset + 12) === "jxl ";
	},
	calculate(input) {
		const codestream = extractCodestream(input);
		if (codestream) return JXLStream.calculate(codestream);
		throw new Error("No codestream found in JXL container");
	}
};
// cosapi-web/node_modules/astro/dist/assets/utils/vendor/image-size/types/ktx.js
var KTX = {
	validate: (input) => {
		const signature = toUTF8String(input, 1, 7);
		return ["KTX 11", "KTX 20"].includes(signature);
	},
	calculate: (input) => {
		const type = input[5] === 49 ? "ktx" : "ktx2";
		const offset = type === "ktx" ? 36 : 20;
		return {
			height: readUInt32LE(input, offset + 4),
			width: readUInt32LE(input, offset),
			type
		};
	}
};
// cosapi-web/node_modules/astro/dist/assets/utils/vendor/image-size/types/png.js
var pngSignature = "PNG\r\n\n";
var pngImageHeaderChunkName = "IHDR";
var pngFriedChunkName = "CgBI";
var PNG = {
	validate(input) {
		if (pngSignature === toUTF8String(input, 1, 8)) {
			let chunkName = toUTF8String(input, 12, 16);
			if (chunkName === pngFriedChunkName) chunkName = toUTF8String(input, 28, 32);
			if (chunkName !== pngImageHeaderChunkName) throw new TypeError("Invalid PNG");
			return true;
		}
		return false;
	},
	calculate(input) {
		if (toUTF8String(input, 12, 16) === pngFriedChunkName) return {
			height: readUInt32BE(input, 36),
			width: readUInt32BE(input, 32)
		};
		return {
			height: readUInt32BE(input, 20),
			width: readUInt32BE(input, 16)
		};
	}
};
// cosapi-web/node_modules/astro/dist/assets/utils/vendor/image-size/types/pnm.js
var PNMTypes = {
	P1: "pbm/ascii",
	P2: "pgm/ascii",
	P3: "ppm/ascii",
	P4: "pbm",
	P5: "pgm",
	P6: "ppm",
	P7: "pam",
	PF: "pfm"
};
var handlers = {
	default: (lines) => {
		let dimensions = [];
		while (lines.length > 0) {
			const line = lines.shift();
			if (line[0] === "#") continue;
			dimensions = line.split(" ");
			break;
		}
		if (dimensions.length === 2) return {
			height: Number.parseInt(dimensions[1], 10),
			width: Number.parseInt(dimensions[0], 10)
		};
		throw new TypeError("Invalid PNM");
	},
	pam: (lines) => {
		const size = {};
		while (lines.length > 0) {
			const line = lines.shift();
			if (line.length > 16 || line.charCodeAt(0) > 128) continue;
			const [key, value] = line.split(" ");
			if (key && value) size[key.toLowerCase()] = Number.parseInt(value, 10);
			if (size.height && size.width) break;
		}
		if (size.height && size.width) return {
			height: size.height,
			width: size.width
		};
		throw new TypeError("Invalid PAM");
	}
};
var PNM = {
	validate: (input) => toUTF8String(input, 0, 2) in PNMTypes,
	calculate(input) {
		const type = PNMTypes[toUTF8String(input, 0, 2)];
		const lines = toUTF8String(input, 3).split(/[\r\n]+/);
		return (handlers[type] || handlers.default)(lines);
	}
};
// cosapi-web/node_modules/astro/dist/assets/utils/vendor/image-size/types/psd.js
var PSD = {
	validate: (input) => toUTF8String(input, 0, 4) === "8BPS",
	calculate: (input) => ({
		height: readUInt32BE(input, 14),
		width: readUInt32BE(input, 18)
	})
};
// cosapi-web/node_modules/astro/dist/assets/utils/vendor/image-size/types/svg.js
var svgReg = /<svg\s([^>"']|"[^"]*"|'[^']*')*>/;
var extractorRegExps = {
	height: /\sheight=(['"])([^%]+?)\1/,
	root: svgReg,
	viewbox: /\sviewBox=(['"])(.+?)\1/i,
	width: /\swidth=(['"])([^%]+?)\1/
};
var INCH_CM = 2.54;
var units = {
	in: 96,
	cm: 96 / INCH_CM,
	em: 16,
	ex: 8,
	m: 96 / INCH_CM * 100,
	mm: 96 / INCH_CM / 10,
	pc: 96 / 72 / 12,
	pt: 96 / 72,
	px: 1
};
var unitsReg = new RegExp(`^([0-9.]+(?:e\\d+)?)(${Object.keys(units).join("|")})?$`);
function parseLength(len) {
	const m = unitsReg.exec(len);
	if (!m) return;
	return Math.round(Number(m[1]) * (units[m[2]] || 1));
}
function parseViewbox(viewbox) {
	const bounds = viewbox.split(" ");
	return {
		height: parseLength(bounds[3]),
		width: parseLength(bounds[2])
	};
}
function parseAttributes(root) {
	const width = extractorRegExps.width.exec(root);
	const height = extractorRegExps.height.exec(root);
	const viewbox = extractorRegExps.viewbox.exec(root);
	return {
		height: height && parseLength(height[2]),
		viewbox: viewbox && parseViewbox(viewbox[2]),
		width: width && parseLength(width[2])
	};
}
function calculateByDimensions(attrs) {
	return {
		height: attrs.height,
		width: attrs.width
	};
}
function calculateByViewbox(attrs, viewbox) {
	const ratio = viewbox.width / viewbox.height;
	if (attrs.width) return {
		height: Math.floor(attrs.width / ratio),
		width: attrs.width
	};
	if (attrs.height) return {
		height: attrs.height,
		width: Math.floor(attrs.height * ratio)
	};
	return {
		height: viewbox.height,
		width: viewbox.width
	};
}
var SVG = {
	validate: (input) => svgReg.test(toUTF8String(input, 0, 1e3)),
	calculate(input) {
		const root = extractorRegExps.root.exec(toUTF8String(input));
		if (root) {
			const attrs = parseAttributes(root[0]);
			if (attrs.width != null && attrs.height != null) return calculateByDimensions(attrs);
			if (attrs.viewbox) return calculateByViewbox(attrs, attrs.viewbox);
		}
		throw new TypeError("Invalid SVG");
	}
};
// cosapi-web/node_modules/astro/dist/assets/utils/vendor/image-size/types/tga.js
var TGA = {
	validate(input) {
		return readUInt16LE(input, 0) === 0 && readUInt16LE(input, 4) === 0;
	},
	calculate(input) {
		return {
			height: readUInt16LE(input, 14),
			width: readUInt16LE(input, 12)
		};
	}
};
// cosapi-web/node_modules/astro/dist/assets/utils/vendor/image-size/types/tiff.js
var CONSTANTS = {
	TAG: {
		WIDTH: 256,
		HEIGHT: 257,
		COMPRESSION: 259
	},
	TYPE: {
		SHORT: 3,
		LONG: 4,
		LONG8: 16
	},
	ENTRY_SIZE: {
		STANDARD: 12,
		BIG: 20
	},
	COUNT_SIZE: {
		STANDARD: 2,
		BIG: 8
	}
};
function readIFD(input, { isBigEndian, isBigTiff }) {
	const ifdOffset = isBigTiff ? Number(readUInt64(input, 8, isBigEndian)) : readUInt(input, 32, 4, isBigEndian);
	const entryCountSize = isBigTiff ? CONSTANTS.COUNT_SIZE.BIG : CONSTANTS.COUNT_SIZE.STANDARD;
	return input.slice(ifdOffset + entryCountSize);
}
function readTagValue(input, type, offset, isBigEndian) {
	switch (type) {
		case CONSTANTS.TYPE.SHORT: return readUInt(input, 16, offset, isBigEndian);
		case CONSTANTS.TYPE.LONG: return readUInt(input, 32, offset, isBigEndian);
		case CONSTANTS.TYPE.LONG8: {
			const value = Number(readUInt64(input, offset, isBigEndian));
			if (value > Number.MAX_SAFE_INTEGER) throw new TypeError("Value too large");
			return value;
		}
		default: return 0;
	}
}
function nextTag(input, isBigTiff) {
	const entrySize = isBigTiff ? CONSTANTS.ENTRY_SIZE.BIG : CONSTANTS.ENTRY_SIZE.STANDARD;
	if (input.length > entrySize) return input.slice(entrySize);
}
function extractTags(input, { isBigEndian, isBigTiff }) {
	const tags = {};
	let temp = input;
	while (temp?.length) {
		const code = readUInt(temp, 16, 0, isBigEndian);
		const type = readUInt(temp, 16, 2, isBigEndian);
		const length = isBigTiff ? Number(readUInt64(temp, 4, isBigEndian)) : readUInt(temp, 32, 4, isBigEndian);
		if (code === 0) break;
		if (length === 1 && (type === CONSTANTS.TYPE.SHORT || type === CONSTANTS.TYPE.LONG || isBigTiff && type === CONSTANTS.TYPE.LONG8)) tags[code] = readTagValue(temp, type, isBigTiff ? 12 : 8, isBigEndian);
		temp = nextTag(temp, isBigTiff);
	}
	return tags;
}
function determineFormat(input) {
	const signature = toUTF8String(input, 0, 2);
	const version = readUInt(input, 16, 2, signature === "MM");
	return {
		isBigEndian: signature === "MM",
		isBigTiff: version === 43
	};
}
function validateBigTIFFHeader(input, isBigEndian) {
	const byteSize = readUInt(input, 16, 4, isBigEndian);
	const reserved = readUInt(input, 16, 6, isBigEndian);
	if (byteSize !== 8 || reserved !== 0) throw new TypeError("Invalid BigTIFF header");
}
var signatures = /* @__PURE__ */ new Set([
	"49492a00",
	"4d4d002a",
	"49492b00",
	"4d4d002b"
]);
// cosapi-web/node_modules/astro/dist/assets/utils/vendor/image-size/types/webp.js
function calculateExtended(input) {
	return {
		height: 1 + readUInt24LE(input, 7),
		width: 1 + readUInt24LE(input, 4)
	};
}
function calculateLossless(input) {
	return {
		height: 1 + ((input[4] & 15) << 10 | input[3] << 2 | (input[2] & 192) >> 6),
		width: 1 + ((input[2] & 63) << 8 | input[1])
	};
}
function calculateLossy(input) {
	return {
		height: readInt16LE(input, 8) & 16383,
		width: readInt16LE(input, 6) & 16383
	};
}
// cosapi-web/node_modules/astro/dist/assets/utils/vendor/image-size/types/index.js
var typeHandlers = /* @__PURE__ */ new Map([
	["bmp", BMP],
	["cur", CUR],
	["dds", DDS],
	["gif", GIF],
	["heif", HEIF],
	["icns", ICNS],
	["ico", ICO],
	["j2c", J2C],
	["jp2", JP2],
	["jpg", JPG],
	["jxl", JXL],
	["jxl-stream", JXLStream],
	["ktx", KTX],
	["png", PNG],
	["pnm", PNM],
	["psd", PSD],
	["svg", SVG],
	["tga", TGA],
	["tiff", {
		validate: (input) => {
			const signature = toHexString(input, 0, 4);
			return signatures.has(signature);
		},
		calculate(input) {
			const format = determineFormat(input);
			if (format.isBigTiff) validateBigTIFFHeader(input, format.isBigEndian);
			const tags = extractTags(readIFD(input, format), format);
			const info = {
				height: tags[CONSTANTS.TAG.HEIGHT],
				width: tags[CONSTANTS.TAG.WIDTH],
				type: format.isBigTiff ? "bigtiff" : "tiff"
			};
			if (tags[CONSTANTS.TAG.COMPRESSION]) info.compression = tags[CONSTANTS.TAG.COMPRESSION];
			if (!info.width || !info.height) throw new TypeError("Invalid Tiff. Missing tags");
			return info;
		}
	}],
	["webp", {
		validate(input) {
			const riffHeader = "RIFF" === toUTF8String(input, 0, 4);
			const webpHeader = "WEBP" === toUTF8String(input, 8, 12);
			const vp8Header = "VP8" === toUTF8String(input, 12, 15);
			return riffHeader && webpHeader && vp8Header;
		},
		calculate(_input) {
			const chunkHeader = toUTF8String(_input, 12, 16);
			const input = _input.slice(20, 30);
			if (chunkHeader === "VP8X") {
				const extendedHeader = input[0];
				const validStart = (extendedHeader & 192) === 0;
				const validEnd = (extendedHeader & 1) === 0;
				if (validStart && validEnd) return calculateExtended(input);
				throw new TypeError("Invalid WebP");
			}
			if (chunkHeader === "VP8 " && input[0] !== 47) return calculateLossy(input);
			const signature = toHexString(input, 3, 6);
			if (chunkHeader === "VP8L" && signature !== "9d012a") return calculateLossless(input);
			throw new TypeError("Invalid WebP");
		}
	}]
]);
var types = Array.from(typeHandlers.keys());
// cosapi-web/node_modules/astro/dist/assets/utils/vendor/image-size/detector.js
var firstBytes = /* @__PURE__ */ new Map([
	[0, "heif"],
	[56, "psd"],
	[66, "bmp"],
	[68, "dds"],
	[71, "gif"],
	[73, "tiff"],
	[77, "tiff"],
	[82, "webp"],
	[105, "icns"],
	[137, "png"],
	[255, "jpg"]
]);
function detector(input) {
	const byte = input[0];
	const type = firstBytes.get(byte);
	if (type && typeHandlers.get(type).validate(input)) return type;
	return types.find((imageType) => typeHandlers.get(imageType).validate(input));
}
// cosapi-web/node_modules/astro/dist/assets/utils/vendor/image-size/lookup.js
/**
* Return size information based on an Uint8Array
*
* @param {Uint8Array} input
* @returns {ISizeCalculationResult}
*/
function lookup(input) {
	const type = detector(input);
	if (typeof type !== "undefined") {
		const size = typeHandlers.get(type).calculate(input);
		if (size !== void 0) {
			size.type = size.type ?? type;
			return size;
		}
	}
	throw new TypeError("unsupported file type: " + type);
}
// cosapi-web/node_modules/astro/dist/assets/utils/metadata.js
/**
* Extracts image metadata such as dimensions, format, and orientation from the provided image data.
*
* @param {Uint8Array} data - The binary data of the image.
* @param {string} [src] - The source path or URL of the image, used for error messages. Optional.
* @return {Promise<Omit<ImageMetadata, 'src' | 'fsPath'>>} A promise that resolves with the extracted metadata, excluding `src` and `fsPath`.
* @throws {AstroError} Throws an error if the image metadata cannot be extracted.
*/
async function imageMetadata(data, src) {
	let result;
	try {
		result = lookup(data);
	} catch {
		throw new AstroError({
			...NoImageMetadata,
			message: NoImageMetadata.message(src)
		});
	}
	if (result.height == null || result.width == null || !result.type) throw new AstroError({
		...NoImageMetadata,
		message: NoImageMetadata.message(src)
	});
	const { width, height, type, orientation } = result;
	const isPortrait = (orientation || 0) >= 5;
	return {
		width: isPortrait ? height : width,
		height: isPortrait ? width : height,
		format: type,
		orientation
	};
}
// cosapi-web/node_modules/astro/dist/assets/utils/redirectValidation.js
/**
* Recursively follows HTTP redirects with validation according to the image configuration.
*
* If any of the domains in the redirect chain are not allowed by either `image.remotePatterns`
* or `image.domains`, this function will throw an error for a disallowed redirect.
*
* @param options The options for this fetch call.
*/
async function fetchWithRedirects(options) {
	const { url, headers, imageConfig, fetchFn = globalThis.fetch, redirectLimit = 10, onMaxRedirectsExceeded = (_u) => /* @__PURE__ */ new Error("Maximum redirect depth exceeded"), onMissingLocationHeader = (_s, _u) => /* @__PURE__ */ new Error(`Redirect response ${_s} missing Location header`), onDisallowedRedirect = (_current, _target) => /* @__PURE__ */ new Error(`The image at ${_current} redirected to ${_target}, which is not an allowed remote location.`) } = options;
	if (redirectLimit <= 0) throw onMaxRedirectsExceeded(typeof url === "string" ? url : url.toString());
	const urlString = typeof url === "string" ? url : url.toString();
	const res = await fetchFn(new Request(url, { headers }), { redirect: "manual" });
	if ([
		301,
		302,
		303,
		307,
		308
	].includes(res.status)) {
		const location = res.headers.get("Location");
		if (!location) throw onMissingLocationHeader(res.status, urlString);
		const redirectUrl = new URL(location, urlString).toString();
		if (!isRemoteAllowed(redirectUrl, {
			domains: imageConfig.domains ?? [],
			remotePatterns: imageConfig.remotePatterns ?? []
		})) throw onDisallowedRedirect(urlString, redirectUrl);
		return fetchWithRedirects({
			url: redirectUrl,
			headers,
			imageConfig,
			fetchFn,
			redirectLimit: redirectLimit - 1,
			onMaxRedirectsExceeded,
			onMissingLocationHeader,
			onDisallowedRedirect
		});
	}
	return res;
}
// cosapi-web/node_modules/astro/dist/assets/utils/remoteProbe.js
/**
* Infers the dimensions of a remote image by streaming its data and analyzing it progressively until sufficient metadata is available.
*
* @param {string} url - The URL of the remote image from which to infer size metadata.
* @param {RemoteImageConfig} [imageConfig] - Optional image config used to validate remote allowlists.
* @return {Promise<Omit<ImageMetadata, 'src' | 'fsPath'>>} Returns a promise that resolves to an object containing the image dimensions metadata excluding `src` and `fsPath`.
* @throws {AstroError} Thrown when the fetching fails or metadata cannot be extracted.
*/
async function inferRemoteSize(url, imageConfig) {
	if (!URL.canParse(url)) throw new AstroError({
		...FailedToFetchRemoteImageDimensions,
		message: FailedToFetchRemoteImageDimensions.message(url)
	});
	const allowlistConfig = imageConfig ? {
		domains: imageConfig.domains ?? [],
		remotePatterns: imageConfig.remotePatterns ?? []
	} : void 0;
	if (!allowlistConfig) {
		const parsedUrl = new URL(url);
		if (!["http:", "https:"].includes(parsedUrl.protocol)) throw new AstroError({
			...FailedToFetchRemoteImageDimensions,
			message: FailedToFetchRemoteImageDimensions.message(url)
		});
	}
	if (allowlistConfig && !isRemoteAllowed(url, allowlistConfig)) throw new AstroError({
		...RemoteImageNotAllowed,
		message: RemoteImageNotAllowed.message(url)
	});
	let response;
	try {
		response = await fetchWithRedirects({
			url,
			onMaxRedirectsExceeded: (u) => new AstroError({
				...FailedToFetchRemoteImageDimensions,
				message: FailedToFetchRemoteImageDimensions.message(u)
			}),
			onMissingLocationHeader: (_status, u) => new AstroError({
				...FailedToFetchRemoteImageDimensions,
				message: FailedToFetchRemoteImageDimensions.message(u)
			}),
			imageConfig: imageConfig ?? {
				remotePatterns: [],
				domains: []
			}
		});
	} catch (_err) {
		throw new AstroError({
			...FailedToFetchRemoteImageDimensions,
			message: FailedToFetchRemoteImageDimensions.message(url)
		});
	}
	if (allowlistConfig && !isRemoteAllowed(response.url, allowlistConfig)) throw new AstroError({
		...RemoteImageNotAllowed,
		message: RemoteImageNotAllowed.message(url)
	});
	if (!response.body || !response.ok) throw new AstroError({
		...FailedToFetchRemoteImageDimensions,
		message: FailedToFetchRemoteImageDimensions.message(url)
	});
	const reader = response.body.getReader();
	let done, value;
	let accumulatedChunks = /* @__PURE__ */ new Uint8Array();
	while (!done) {
		const readResult = await reader.read();
		done = readResult.done;
		if (done) break;
		if (readResult.value) {
			value = readResult.value;
			let tmp = new Uint8Array(accumulatedChunks.length + value.length);
			tmp.set(accumulatedChunks, 0);
			tmp.set(value, accumulatedChunks.length);
			accumulatedChunks = tmp;
			try {
				const dimensions = await imageMetadata(accumulatedChunks, url);
				if (dimensions) {
					await reader.cancel();
					return dimensions;
				}
			} catch {}
		}
	}
	throw new AstroError({
		...NoImageMetadata,
		message: NoImageMetadata.message(url)
	});
}
// cosapi-web/node_modules/astro/dist/assets/services/service.js
function isLocalService(service) {
	if (!service) return false;
	return "transform" in service;
}
function parseQuality(quality) {
	let result = Number.parseInt(quality);
	if (Number.isNaN(result)) return quality;
	return result;
}
var sortNumeric = (a, b) => a - b;
function verifyOptions(options) {
	if (!options.src || !isRemoteImage(options.src) && !isESMImportedImage(options.src)) throw new AstroError({
		...ExpectedImage,
		message: ExpectedImage.message(JSON.stringify(options.src), typeof options.src, JSON.stringify(options, (_, v) => v === void 0 ? null : v))
	});
	if (!isESMImportedImage(options.src)) {
		if (options.src.startsWith("/@fs/") || !isRemotePath(options.src) && !options.src.startsWith("/")) throw new AstroError({
			...LocalImageUsedWrongly,
			message: LocalImageUsedWrongly.message(options.src)
		});
		let missingDimension;
		if (!options.width && !options.height) missingDimension = "both";
		else if (!options.width && options.height) missingDimension = "width";
		else if (options.width && !options.height) missingDimension = "height";
		if (missingDimension) throw new AstroError({
			...MissingImageDimension,
			message: MissingImageDimension.message(missingDimension, options.src)
		});
	} else {
		if (!VALID_SUPPORTED_FORMATS.includes(options.src.format)) throw new AstroError({
			...UnsupportedImageFormat,
			message: UnsupportedImageFormat.message(options.src.format, options.src.src, VALID_SUPPORTED_FORMATS)
		});
		if (options.widths && options.densities) throw new AstroError(IncompatibleDescriptorOptions);
		if (options.src.format !== "svg" && options.format === "svg") throw new AstroError(UnsupportedImageConversion);
	}
}
/**
* Basic local service using the included `_image` endpoint.
* This service intentionally does not implement `transform`.
*
* Example usage:
* ```ts
* const service = {
*  getURL: baseService.getURL,
*  parseURL: baseService.parseURL,
*  getHTMLAttributes: baseService.getHTMLAttributes,
*  async transform(inputBuffer, transformOptions) {...}
* }
* ```
*
* This service adhere to the included services limitations:
* - Only a limited amount of formats are supported.
* - For remote images, `width` and `height` are always required.
*
*/
var baseService = {
	propertiesToHash: DEFAULT_HASH_PROPS,
	validateOptions(options) {
		verifyOptions(options);
		if (!options.format) {
			if (isESMImportedImage(options.src)) options.format = resolveDefaultOutputFormat(options.src.format);
			else {
				const inferred = inferSourceFormat(options.src);
				if (inferred) options.format = resolveDefaultOutputFormat(inferred);
			}
		}
		if (options.width) options.width = Math.round(options.width);
		if (options.height) options.height = Math.round(options.height);
		if (options.layout) delete options.layout;
		if (options.fit === "none") delete options.fit;
		return options;
	},
	getHTMLAttributes(options) {
		const { targetWidth, targetHeight } = getTargetDimensions(options);
		const { src, width, height, format, quality, densities, widths, formats, layout, priority, fit, position, background, ...attributes } = options;
		return {
			...attributes,
			width: targetWidth,
			height: targetHeight,
			loading: attributes.loading ?? "lazy",
			decoding: attributes.decoding ?? "async"
		};
	},
	getSrcSet(options) {
		const { targetWidth, targetHeight } = getTargetDimensions(options);
		const aspectRatio = targetWidth / targetHeight;
		const { widths, densities } = options;
		const targetFormat = options.format;
		let transformedWidths = (widths ?? []).sort(sortNumeric);
		let imageWidth = options.width;
		let maxWidth = Number.POSITIVE_INFINITY;
		if (isESMImportedImage(options.src)) {
			imageWidth = options.src.width;
			maxWidth = imageWidth;
			if (transformedWidths.length > 0 && transformedWidths.at(-1) > maxWidth) {
				transformedWidths = transformedWidths.filter((width) => width <= maxWidth);
				transformedWidths.push(maxWidth);
			}
		}
		transformedWidths = Array.from(new Set(transformedWidths));
		const { width: transformWidth, height: transformHeight, ...transformWithoutDimensions } = options;
		let allWidths = [];
		if (densities) {
			const densityValues = Array.from(new Set(densities.map((density) => {
				if (typeof density === "number") return density;
				else return Number.parseFloat(density);
			})));
			allWidths = densityValues.sort(sortNumeric).map((density) => Math.round(targetWidth * density)).map((width, index) => ({
				width,
				descriptor: `${densityValues[index]}x`
			}));
		} else if (transformedWidths.length > 0) allWidths = transformedWidths.map((width) => ({
			width,
			descriptor: `${width}w`
		}));
		return allWidths.map(({ width, descriptor }) => {
			const height = Math.round(width / aspectRatio);
			return {
				transform: {
					...transformWithoutDimensions,
					width,
					height
				},
				descriptor,
				attributes: targetFormat ? { type: `image/${targetFormat}` } : {}
			};
		});
	},
	getURL(options, imageConfig) {
		const searchParams = new URLSearchParams();
		if (isESMImportedImage(options.src)) searchParams.append("href", options.src.src);
		else if (isRemoteAllowed(options.src, imageConfig)) searchParams.append("href", options.src);
		else return options.src;
		Object.entries({
			w: "width",
			h: "height",
			q: "quality",
			f: "format",
			fit: "fit",
			position: "position",
			background: "background"
		}).forEach(([param, key]) => {
			options[key] && searchParams.append(param, options[key].toString());
		});
		let url = `${joinPaths("/prospeccion-web-mapeo/cosapi/", imageConfig.endpoint.route)}?${searchParams}`;
		if (imageConfig.assetQueryParams) {
			const assetQueryString = imageConfig.assetQueryParams.toString();
			if (assetQueryString) url += "&" + assetQueryString;
		}
		return url;
	},
	parseURL(url) {
		const params = url.searchParams;
		if (!params.has("href")) return;
		return {
			src: params.get("href"),
			width: params.has("w") ? Number.parseInt(params.get("w")) : void 0,
			height: params.has("h") ? Number.parseInt(params.get("h")) : void 0,
			format: params.has("f") ? params.get("f") : void 0,
			quality: params.get("q"),
			fit: params.get("fit"),
			position: params.get("position") ?? void 0,
			background: params.get("background") ?? void 0
		};
	},
	getRemoteSize(url, imageConfig) {
		return inferRemoteSize(url, imageConfig);
	}
};
/**
* Returns the final dimensions of an image based on the user's options.
*
* For local images:
* - If the user specified both width and height, we'll use those.
* - If the user specified only one of them, we'll use the original image's aspect ratio to calculate the other.
* - If the user didn't specify either, we'll use the original image's dimensions.
*
* For remote images:
* - Widths and heights are always required, so we'll use the user's specified width and height.
*/
function getTargetDimensions(options) {
	let targetWidth = options.width;
	let targetHeight = options.height;
	if (isESMImportedImage(options.src)) {
		const aspectRatio = options.src.width / options.src.height;
		if (targetHeight && !targetWidth) targetWidth = Math.round(targetHeight * aspectRatio);
		else if (targetWidth && !targetHeight) targetHeight = Math.round(targetWidth / aspectRatio);
		else if (!targetWidth && !targetHeight) {
			targetWidth = options.src.width;
			targetHeight = options.src.height;
		}
	}
	return {
		targetWidth,
		targetHeight
	};
}
// cosapi-web/node_modules/astro/dist/assets/types.js
function isImageMetadata(src) {
	return !!src.fsPath && !Object.prototype.propertyIsEnumerable.call(src, "fsPath");
}
// cosapi-web/node_modules/astro/dist/assets/utils/deterministic-string.js
/**
* Vendored from deterministic-object-hash@2.0.2 (MIT)
* https://github.com/nicholasgasior/deterministic-object-hash
*
* Only `deterministicString` is needed - the async `deterministicHash` (which
* pulls in `node:crypto`) is intentionally excluded so this module stays
* runtime-agnostic (works in Node, workerd, browsers, etc.).
*/
var objConstructorString = Function.prototype.toString.call(Object);
function isPlainObject(value) {
	if (typeof value !== "object" || value === null || Object.prototype.toString.call(value) !== "[object Object]") return false;
	const proto = Object.getPrototypeOf(value);
	if (proto === null) return true;
	if (!Object.prototype.hasOwnProperty.call(proto, "constructor")) return false;
	return typeof proto.constructor === "function" && proto.constructor instanceof proto.constructor && Function.prototype.toString.call(proto.constructor) === objConstructorString;
}
/** Recursively serializes any JS value into a deterministic string. */
function deterministicString(input) {
	if (typeof input === "string") return JSON.stringify(input);
	else if (typeof input === "symbol" || typeof input === "function") return input.toString();
	else if (typeof input === "bigint") return `${input}n`;
	else if (input === globalThis || input === void 0 || input === null || typeof input === "boolean" || typeof input === "number" || typeof input !== "object") return `${input}`;
	else if (input instanceof Date) return `(${input.constructor.name}:${input.getTime()})`;
	else if (input instanceof RegExp || input instanceof Error || input instanceof WeakMap || input instanceof WeakSet) return `(${input.constructor.name}:${input.toString()})`;
	else if (input instanceof Set) {
		let ret = `(${input.constructor.name}:[`;
		for (const val of input.values()) ret += `${deterministicString(val)},`;
		ret += "])";
		return ret;
	} else if (Array.isArray(input) || input instanceof Int8Array || input instanceof Uint8Array || input instanceof Uint8ClampedArray || input instanceof Int16Array || input instanceof Uint16Array || input instanceof Int32Array || input instanceof Uint32Array || input instanceof Float32Array || input instanceof Float64Array || input instanceof BigInt64Array || input instanceof BigUint64Array) {
		let ret = `(${input.constructor.name}:[`;
		for (const [k, v] of input.entries()) ret += `(${k}:${deterministicString(v)}),`;
		ret += "])";
		return ret;
	} else if (input instanceof ArrayBuffer || input instanceof SharedArrayBuffer) {
		if (input.byteLength % 8 === 0) return deterministicString(new BigUint64Array(input));
		else if (input.byteLength % 4 === 0) return deterministicString(new Uint32Array(input));
		else if (input.byteLength % 2 === 0) return deterministicString(new Uint16Array(input));
		else {
			let ret = "(";
			for (let i = 0; i < input.byteLength; i++) ret += `${deterministicString(new Uint8Array(input.slice(i, i + 1)))},`;
			ret += ")";
			return ret;
		}
	} else if (input instanceof Map || isPlainObject(input)) {
		const sortable = [];
		const entries = input instanceof Map ? input.entries() : Object.entries(input);
		for (const [k, v] of entries) sortable.push([deterministicString(k), deterministicString(v)]);
		if (!(input instanceof Map)) {
			const symbolKeys = Object.getOwnPropertySymbols(input);
			for (let i = 0; i < symbolKeys.length; i++) sortable.push([deterministicString(symbolKeys[i]), deterministicString(input[symbolKeys[i]])]);
		}
		sortable.sort(([a], [b]) => a.localeCompare(b));
		let ret = `(${input.constructor.name}:[`;
		for (const [k, v] of sortable) ret += `(${k}:${v}),`;
		ret += "])";
		return ret;
	}
	const allEntries = [];
	for (const k in input) allEntries.push([deterministicString(k), deterministicString(input[k])]);
	const symbolKeys = Object.getOwnPropertySymbols(input);
	for (let i = 0; i < symbolKeys.length; i++) allEntries.push([deterministicString(symbolKeys[i]), deterministicString(input[symbolKeys[i]])]);
	allEntries.sort(([a], [b]) => a.localeCompare(b));
	let ret = `(${input.constructor.name}:[`;
	for (const [k, v] of allEntries) ret += `(${k}:${v}),`;
	ret += "])";
	return ret;
}
// cosapi-web/node_modules/astro/dist/assets/utils/hash.js
var INVALID_CHAR_REGEX = /[\u0000-\u001F"#$%&*+,:;<=>?[\]^`{|}\u007F]/g;
/** Pure-string replacement for `path.posix.basename` (no node: import). */
function basename(filePath, ext) {
	let end = filePath.length;
	while (end > 0 && filePath[end - 1] === "/") end--;
	const stripped = filePath.slice(0, end);
	const lastSlash = stripped.lastIndexOf("/");
	const base = lastSlash === -1 ? stripped : stripped.slice(lastSlash + 1);
	if (ext && base.endsWith(ext)) return base.slice(0, base.length - ext.length);
	return base;
}
/** Pure-string replacement for `path.posix.dirname` (no node: import). */
function dirname(filePath) {
	const lastSlash = filePath.lastIndexOf("/");
	if (lastSlash === -1) return ".";
	if (lastSlash === 0) return "/";
	return filePath.slice(0, lastSlash);
}
/** Pure-string replacement for `path.posix.extname` (no node: import). */
function extname(filePath) {
	const base = basename(filePath);
	const dotIndex = base.lastIndexOf(".");
	if (dotIndex <= 0) return "";
	return base.slice(dotIndex);
}
var MAX_FILENAME_BYTES = 250;
var encoder = new TextEncoder();
/** Truncates `str` to at most `maxBytes` UTF-8 bytes without splitting a character. */
function truncateToBytes(str, maxBytes) {
	if (encoder.encode(str).length <= maxBytes) return str;
	let result = "";
	let bytes = 0;
	for (const char of str) {
		const charBytes = encoder.encode(char).length;
		if (bytes + charBytes > maxBytes) break;
		result += char;
		bytes += charBytes;
	}
	return result;
}
/**
* Converts a file path and transformation properties into a formatted filename.
*
* `<prefixDirname>/<baseFilename>_<hash><outputExtension>`
*
* `baseFilename` is truncated when needed so that the final path component, plus a `.json`
* suffix, fits within 255 UTF-8 bytes.
*/
function propsToFilename(filePath, transform, hash) {
	let filename = decodeURIComponent(removeQueryString(filePath));
	const ext = extname(filename);
	if (filePath.startsWith("data:")) filename = shorthash(filePath);
	else filename = basename(filename, ext).replace(INVALID_CHAR_REGEX, "_");
	const prefixDirname = isESMImportedImage(transform.src) ? dirname(filePath) : "";
	const suffix = `_${hash}${transform.format ? `.${transform.format}` : ext}`;
	filename = truncateToBytes(filename, MAX_FILENAME_BYTES - encoder.encode(suffix).length);
	return `${prefixDirname}/${filename}${suffix}`;
}
/** Hashes the subset of transform properties that affect the output image. */
function hashTransform(transform, imageService, propertiesToHash) {
	const hashFields = propertiesToHash.reduce((acc, prop) => {
		acc[prop] = transform[prop];
		return acc;
	}, { imageService });
	return shorthash(deterministicString(hashFields));
}
// cosapi-web/node_modules/astro/dist/assets/utils/url.js
/**
* Placeholder base URL used when creating URL objects from relative paths.
* This avoids collisions with actual URLs (e.g., absolute asset prefixes like 'http://localhost:4321')
*/
var PLACEHOLDER_BASE = "astro://placeholder";
/**
* Creates a URL object from a path or URL string, using a placeholder base for relative paths.
* This allows safe manipulation of URLs using the native URL API.
*
* @param pathOrUrl - A relative path (e.g., '/_astro/image.png') or absolute URL (e.g., 'https://cdn.example.com/...')
* @returns A URL object that can be safely manipulated
*/
function createPlaceholderURL(pathOrUrl) {
	return new URL(pathOrUrl, PLACEHOLDER_BASE);
}
/**
* Extracts the pathname and search parameters from a URL created with `createPlaceholderURL`.
* Removes the placeholder base, returning just the path and query string.
*
* @param url - A URL object created with `createPlaceholderURL`
* @returns The URL string without the placeholder base
*/
function stringifyPlaceholderURL(url) {
	return url.href.replace(PLACEHOLDER_BASE, "");
}
// cosapi-web/node_modules/astro/dist/assets/utils/static-image.js
function resolveStaticImage(options, hashProperties, originalFSPath, config) {
	const ESMImportedImageSrc = isESMImportedImage(options.src) ? options.src.src : options.src;
	const assetPrefix = getAssetsPrefix(fileExtension(ESMImportedImageSrc), config.assetsPrefix);
	const finalOriginalPath = removeBase(removeBase(ESMImportedImageSrc, config.base), assetPrefix);
	const hash = hashTransform(options, config.serviceEntrypoint, hashProperties);
	const finalFilePath = prependForwardSlash(joinPaths(isESMImportedImage(options.src) ? "" : config.assetsDir, prependForwardSlash(propsToFilename(finalOriginalPath, options, hash))));
	const url = createPlaceholderURL(config.assetsPrefix ? encodeURI(joinPaths(assetPrefix, finalFilePath)) : encodeURI(prependForwardSlash(joinPaths(config.base, finalFilePath))));
	if (config.assetQueryParams) config.assetQueryParams.forEach((value, key) => {
		url.searchParams.set(key, value);
	});
	return {
		url: stringifyPlaceholderURL(url),
		image: {
			originalPath: finalOriginalPath,
			hash,
			finalPath: finalFilePath,
			originalSrcPath: originalFSPath,
			transform: typeof options.src === "function" ? {
				...options,
				src: { ...options.src }
			} : options
		}
	};
}
// cosapi-web/node_modules/astro/dist/assets/internal.js
var cssFitValues = [
	"fill",
	"contain",
	"cover",
	"scale-down"
];
var configuredImageService;
async function getConfiguredImageService() {
	if (!configuredImageService) {
		const { default: service } = await import("./sharp_CRNgEtM4.mjs").catch((e) => {
			const error = new AstroError(InvalidImageService);
			error.cause = e;
			throw error;
		});
		configuredImageService = service;
	}
	return configuredImageService;
}
function getStaticImageConfig(imageConfig) {
	return isCollectingStaticImages() ? imageConfig.staticImageConfig : void 0;
}
async function getImage$1(options, imageConfig, logger) {
	if (!options || typeof options !== "object") throw new AstroError({
		...ExpectedImageOptions,
		message: ExpectedImageOptions.message(JSON.stringify(options))
	});
	if (typeof options.src === "undefined") throw new AstroError({
		...ExpectedImage,
		message: ExpectedImage.message(options.src, "undefined", JSON.stringify(options))
	});
	if (isImageMetadata(options)) throw new AstroError(ExpectedNotESMImage);
	const service = await getConfiguredImageService();
	const resolvedOptions = {
		...options,
		src: await resolveSrc(options.src)
	};
	let originalWidth;
	let originalHeight;
	if (resolvedOptions.inferSize) {
		delete resolvedOptions.inferSize;
		if (isRemoteImage(resolvedOptions.src) && isRemotePath(resolvedOptions.src)) {
			if (!isRemoteAllowed(resolvedOptions.src, imageConfig)) throw new AstroError({
				...RemoteImageNotAllowed,
				message: RemoteImageNotAllowed.message(resolvedOptions.src)
			});
			const getRemoteSize = (url) => service.getRemoteSize?.(url, imageConfig, logger) ?? inferRemoteSize(url, imageConfig);
			const result = await getRemoteSize(resolvedOptions.src);
			resolvedOptions.width ??= result.width;
			resolvedOptions.height ??= result.height;
			if (result.format) resolvedOptions.format ??= resolveDefaultOutputFormat(result.format);
			originalWidth = result.width;
			originalHeight = result.height;
		}
	}
	const originalFilePath = isESMImportedImage(resolvedOptions.src) ? resolvedOptions.src.fsPath : void 0;
	const clonedSrc = getUntrackedImage(resolvedOptions.src);
	if (isESMImportedImage(clonedSrc)) {
		originalWidth = clonedSrc.width;
		originalHeight = clonedSrc.height;
	}
	if (originalWidth && originalHeight) {
		const aspectRatio = originalWidth / originalHeight;
		if (resolvedOptions.height && !resolvedOptions.width) resolvedOptions.width = Math.round(resolvedOptions.height * aspectRatio);
		else if (resolvedOptions.width && !resolvedOptions.height) resolvedOptions.height = Math.round(resolvedOptions.width / aspectRatio);
		else if (!resolvedOptions.width && !resolvedOptions.height) {
			resolvedOptions.width = originalWidth;
			resolvedOptions.height = originalHeight;
		}
	}
	resolvedOptions.src = clonedSrc;
	const layout = options.layout ?? imageConfig.layout ?? "none";
	if (resolvedOptions.priority) {
		resolvedOptions.loading ??= "eager";
		resolvedOptions.decoding ??= "sync";
		resolvedOptions.fetchpriority ??= "high";
		delete resolvedOptions.priority;
	} else {
		resolvedOptions.loading ??= "lazy";
		resolvedOptions.decoding ??= "async";
		resolvedOptions.fetchpriority ??= void 0;
	}
	if (layout !== "none") {
		resolvedOptions.widths ||= getWidths({
			width: resolvedOptions.width,
			layout,
			originalWidth,
			breakpoints: imageConfig.breakpoints?.length ? imageConfig.breakpoints : isLocalService(service) ? LIMITED_RESOLUTIONS : DEFAULT_RESOLUTIONS
		});
		resolvedOptions.sizes ||= getSizesAttribute({
			width: resolvedOptions.width,
			layout
		});
		delete resolvedOptions.densities;
		resolvedOptions["data-astro-image"] = layout;
		if (resolvedOptions.fit && cssFitValues.includes(resolvedOptions.fit)) resolvedOptions["data-astro-image-fit"] = resolvedOptions.fit;
		resolvedOptions["data-astro-image-pos"] = (resolvedOptions.position || "center").replace(/\s+/g, "-");
	}
	const validatedOptions = service.validateOptions ? await service.validateOptions(resolvedOptions, imageConfig, logger) : resolvedOptions;
	validatedOptions.format ??= await peekRemoteFormatForStaticEmit(validatedOptions, imageConfig, service, logger);
	const srcSetTransforms = service.getSrcSet ? await service.getSrcSet(validatedOptions, imageConfig, logger) : [];
	const lazyImageURLFactory = (getValue) => {
		let cached = null;
		return () => cached ??= getValue();
	};
	const initialImageURL = await service.getURL(validatedOptions, imageConfig, logger);
	let lazyImageURL = lazyImageURLFactory(() => initialImageURL);
	const matchesValidatedTransform = (transform) => transform.width === validatedOptions.width && transform.height === validatedOptions.height && transform.format === validatedOptions.format;
	let srcSets = await Promise.all(srcSetTransforms.map(async (srcSet) => {
		return {
			transform: srcSet.transform,
			url: matchesValidatedTransform(srcSet.transform) ? initialImageURL : await service.getURL(srcSet.transform, imageConfig, logger),
			descriptor: srcSet.descriptor,
			attributes: srcSet.attributes
		};
	}));
	const staticImageConfig = getStaticImageConfig(imageConfig);
	const generatesStaticImage = isLocalService(service) && !!staticImageConfig && !(isRemoteImage(validatedOptions.src) && initialImageURL === validatedOptions.src);
	if (originalFilePath && !generatesStaticImage) recordReferencedImage(originalFilePath);
	if (generatesStaticImage && staticImageConfig) {
		const propsToHash = service.propertiesToHash ?? DEFAULT_HASH_PROPS;
		const addStaticImage = (transform) => {
			const { url, image } = resolveStaticImage(transform, propsToHash, originalFilePath, {
				...staticImageConfig,
				serviceEntrypoint: imageConfig.service.entrypoint,
				assetQueryParams: imageConfig.assetQueryParams
			});
			recordStaticImage(image);
			return url;
		};
		lazyImageURL = lazyImageURLFactory(() => addStaticImage(validatedOptions));
		srcSets = srcSetTransforms.map((srcSet) => {
			return {
				transform: srcSet.transform,
				url: matchesValidatedTransform(srcSet.transform) ? lazyImageURL() : addStaticImage(srcSet.transform),
				descriptor: srcSet.descriptor,
				attributes: srcSet.attributes
			};
		});
	} else if (imageConfig.assetQueryParams) {
		const imageURLObj = createPlaceholderURL(initialImageURL);
		imageConfig.assetQueryParams.forEach((value, key) => {
			imageURLObj.searchParams.set(key, value);
		});
		lazyImageURL = lazyImageURLFactory(() => stringifyPlaceholderURL(imageURLObj));
		srcSets = srcSets.map((srcSet) => {
			const urlObj = createPlaceholderURL(srcSet.url);
			imageConfig.assetQueryParams.forEach((value, key) => {
				urlObj.searchParams.set(key, value);
			});
			return {
				...srcSet,
				url: stringifyPlaceholderURL(urlObj)
			};
		});
	}
	return {
		rawOptions: resolvedOptions,
		options: validatedOptions,
		get src() {
			return lazyImageURL();
		},
		srcSet: {
			values: srcSets,
			attribute: srcSets.map((srcSet) => `${srcSet.url} ${srcSet.descriptor}`).join(", ")
		},
		attributes: service.getHTMLAttributes !== void 0 ? await service.getHTMLAttributes(validatedOptions, imageConfig, logger) : {}
	};
}
/**
* Build-time only: probes the remote URL via `getRemoteSize` so we can commit a real `format`
* before the filename is hashed. Returns undefined when no peek applies (SSR, non-remote,
* disallowed remote, external service, missing `getRemoteSize`, or probe failure) — the
* transform service handles those by detecting from the actual buffer.
*/
async function peekRemoteFormatForStaticEmit(options, imageConfig, service, logger) {
	if (!isRemoteImage(options.src) || !isRemoteAllowed(options.src, imageConfig) || !getStaticImageConfig(imageConfig) || !isLocalService(service) || !service.getRemoteSize) return;
	try {
		return resolveDefaultOutputFormat((await service.getRemoteSize(options.src, imageConfig, logger)).format);
	} catch {
		return;
	}
}
var $$Image = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Image;
	const props = Astro.props;
	if (props.alt === void 0 || props.alt === null) throw new AstroError(ImageMissingAlt);
	if (typeof props.width === "string") props.width = Number.parseInt(props.width);
	if (typeof props.height === "string") props.height = Number.parseInt(props.height);
	const layout = props.layout ?? imageConfig.layout ?? "none";
	if (layout !== "none") {
		props.layout ??= layout;
		props.fit ??= imageConfig.objectFit ?? "cover";
		props.position ??= imageConfig.objectPosition ?? "center";
	} else if (imageConfig.objectFit || imageConfig.objectPosition) {
		if (imageConfig.objectFit) props.fit ??= imageConfig.objectFit;
		if (imageConfig.objectPosition) props.position ??= imageConfig.objectPosition;
	}
	const image = await getImage(props);
	const additionalAttributes = {};
	if (image.srcSet.values.length > 0) additionalAttributes.srcset = image.srcSet.attribute;
	const { class: className, ...attributes } = {
		...additionalAttributes,
		...image.attributes
	};
	return renderTemplate`${maybeRenderHead($$result)}<img${addAttribute(image.src, "src")}${spreadAttributes(attributes)}${addAttribute(className, "class")}>`;
}, "/node_modules/astro/components/Image.astro", void 0);
// cosapi-web/node_modules/astro/dist/assets/fonts/infra/remote-runtime-font-file-url-resolver.js
/**
* In development, font files are served through a Vite middleware.
* During prerendering, a temporary Node HTTP server is started to
* serve font files.
*
* When possible, the resolver uses a statically known server
* {@link address}. When the address is not yet available (e.g. the
* virtual module was evaluated before the HTTP server started
* listening — see #17722), the resolver falls back to deriving the
* origin from the caller-supplied {@link requestUrl}.
*/
var RemoteRuntimeFontFileUrlResolver = class {
	#urls;
	#address;
	constructor({ urls, address }) {
		this.#urls = urls;
		this.#address = address;
	}
	resolve(url, requestUrl) {
		if (!this.#urls.has(url)) return null;
		if (!url.startsWith("/")) {
			if (this.#address) url = new URL(url).pathname;
			else return url;
		}
		if (this.#address) return `http://${this.#address.family === "IPv6" ? `[${this.#address.address}]` : this.#address.address}:${this.#address.port}${url}`;
		if (requestUrl) return `${requestUrl.origin}${url}`;
		throw new Error("Server address unavailable, this should not happen. Open an issue.");
	}
};
new RemoteRuntimeFontFileUrlResolver({
	urls: /* @__PURE__ */ new Set(null),
	address: null
});
// \0astro:assets
var _astroLogger = createConsoleLogger({ level });
var _runtimeLogger = {
	info: (message) => _astroLogger.info(null, message),
	warn: (message) => _astroLogger.warn(null, message),
	error: (message) => _astroLogger.error(null, message)
};
var imageConfig = {
	"endpoint": { "route": "/_image" },
	"service": {
		"entrypoint": "astro/assets/services/sharp",
		"config": {}
	},
	"dangerouslyProcessSVG": false,
	"domains": [],
	"remotePatterns": [],
	"responsiveStyles": false
};
Object.defineProperties(imageConfig, {
	assetQueryParams: {
		value: void 0,
		enumerable: false,
		configurable: true
	},
	staticImageConfig: {
		value: {
			"base": "/prospeccion-web-mapeo/cosapi/",
			"assetsDir": "_astro"
		},
		enumerable: false,
		configurable: true
	}
});
var getImage = async (options) => await getImage$1(options, imageConfig, _runtimeLogger);
// cosapi-web/src/components/Portada.astro
var $$Portada = createComponent(async ($$result, $$props, $$slots) => {
	const mods = /* #__PURE__ */ Object.assign({
		"../assets/img/hero-aeropuerto.webp": hero_aeropuerto_exports,
		"../assets/img/hero-carretera.webp": hero_carretera_exports,
		"../assets/img/hero-mina-movil.webp": hero_mina_movil_exports,
		"../assets/img/hero-mina.webp": hero_mina_exports,
		"../assets/img/hero-vivienda.webp": hero_vivienda_exports
	});
	const act = (await Promise.all(slides.map(async (s) => {
		const d = mods[`../assets/img/hero-${s.id}.webp`]?.default;
		const m = mods[`../assets/img/hero-${s.id}-movil.webp`]?.default;
		if (!d) return null;
		const movil = m ? await getImage({
			src: m,
			width: 900,
			format: "webp",
			quality: 78
		}) : null;
		return {
			...s,
			d,
			movil
		};
	}))).filter((x) => !!x);
	return renderTemplate`${maybeRenderHead($$result)}<section class="portada" id="top" aria-labelledby="h1" aria-roledescription="carrusel" data-slider data-astro-cid-vyevxk66><div class="portada__medio" data-astro-cid-vyevxk66>${act.map((s, i) => renderTemplate`<picture${addAttribute(["sl", i === 0 && "on"], "class:list")} data-slide${addAttribute(i === 0 ? "false" : "true", "aria-hidden")}${addAttribute(s.foco ? `--foco:${s.foco}` : void 0, "style")} data-astro-cid-vyevxk66>${s.movil && renderTemplate`<source media="(max-width: 820px)"${addAttribute(s.movil.src, "srcset")}${addAttribute(s.movil.attributes.width, "width")}${addAttribute(s.movil.attributes.height, "height")} data-astro-cid-vyevxk66>`}${renderComponent($$result, "Image", $$Image, {
		"src": s.d,
		"alt": s.alt,
		"widths": [
			1280,
			1920,
			2560
		],
		"sizes": "100vw",
		"quality": 78,
		"loading": i === 0 ? "eager" : "lazy",
		"fetchpriority": i === 0 ? "high" : "auto",
		"data-astro-cid-vyevxk66": true
	})}</picture>`)}</div><span class="portada__barra" aria-hidden="true" data-astro-cid-vyevxk66></span><span class="portada__bloque" aria-hidden="true" data-astro-cid-vyevxk66></span><div class="portada__contenido" data-astro-cid-vyevxk66><h1 id="h1" data-lineas data-astro-cid-vyevxk66>${portada.titulo}</h1><p data-astro-cid-vyevxk66>${portada.texto}</p></div>${act.length > 1 && renderTemplate`<div class="ctrl" role="group" aria-label="Imágenes de portada" data-astro-cid-vyevxk66><span class="mono cuenta" aria-live="polite" data-astro-cid-vyevxk66><b data-cuenta data-astro-cid-vyevxk66>${act[0].etq}</b></span><div class="seg" data-astro-cid-vyevxk66>${act.map((s, i) => renderTemplate`<button type="button"${addAttribute(["punto", i === 0 && "on"], "class:list")}${addAttribute(i, "data-ir")}${addAttribute(`Ver imagen ${i + 1}: ${s.etq}`, "aria-label")} data-astro-cid-vyevxk66><i data-astro-cid-vyevxk66></i></button>`)}</div><button type="button" class="pp" data-pausa aria-label="Pausar presentación" data-astro-cid-vyevxk66><svg viewBox="0 0 16 16" aria-hidden="true" data-astro-cid-vyevxk66><path class="p" d="M5 3v10M11 3v10" stroke="currentColor" stroke-width="1.6" data-astro-cid-vyevxk66></path><path class="r" d="M5 3l8 5-8 5z" fill="currentColor" data-astro-cid-vyevxk66></path></svg></button></div>`}</section>`;
}, "/src/components/Portada.astro", void 0);
// cosapi-web/src/components/Cifras.astro
var $$Cifras = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${maybeRenderHead($$result)}<section class="cifras" aria-label="Cosapi en cifras" data-astro-cid-2ywjjm2p><ul data-astro-cid-2ywjjm2p>${cifras.map((c) => renderTemplate`<li data-entrada data-astro-cid-2ywjjm2p><span class="n" data-astro-cid-2ywjjm2p>${c.n}</span><span class="t mono" data-astro-cid-2ywjjm2p>${c.t}</span><h3 data-astro-cid-2ywjjm2p>${c.h}</h3><p data-astro-cid-2ywjjm2p>${c.d}</p></li>`)}</ul></section>`;
}, "/src/components/Cifras.astro", void 0);
var $$Iconos = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Iconos;
	const { id } = Astro.props;
	return renderTemplate`${id === "ingenieria" && renderTemplate`${maybeRenderHead($$result)}<svg viewBox="0 0 120 120" aria-hidden="true" data-astro-cid-kadgu6xf><g fill="none" stroke="currentColor" stroke-width="1.5" data-astro-cid-kadgu6xf><path d="M10 100h100M20 100V60l20-20h40l20 20v40" data-astro-cid-kadgu6xf></path><path d="M40 40v60M60 40v60M80 40v60M20 60h80" data-astro-cid-kadgu6xf></path><path d="M60 14v26M48 26h24" data-astro-cid-kadgu6xf></path></g></svg>`}${id === "mineria" && renderTemplate`<svg viewBox="0 0 120 120" aria-hidden="true" data-astro-cid-kadgu6xf><g fill="none" stroke="currentColor" stroke-width="1.5" data-astro-cid-kadgu6xf><path d="M8 100h104" data-astro-cid-kadgu6xf></path><path d="M8 100 40 56l16 18 24-40 32 66" data-astro-cid-kadgu6xf></path><path d="M26 100l14-20 14 20M64 100l16-26 16 26" data-astro-cid-kadgu6xf></path><path d="M40 56V30l10-6" data-astro-cid-kadgu6xf></path></g></svg>`}${id === "concesiones" && renderTemplate`<svg viewBox="0 0 120 120" aria-hidden="true" data-astro-cid-kadgu6xf><g fill="none" stroke="currentColor" stroke-width="1.5" data-astro-cid-kadgu6xf><path d="M6 80h108M6 92h108" data-astro-cid-kadgu6xf></path><path d="M10 80c0-36 30-56 50-56s50 20 50 56" data-astro-cid-kadgu6xf></path><path d="M26 80c0-26 20-40 34-40s34 14 34 40M42 80c0-14 8-22 18-22s18 8 18 22" data-astro-cid-kadgu6xf></path><path d="M60 24v56" data-astro-cid-kadgu6xf></path></g></svg>`}${id === "inmobiliaria" && renderTemplate`<svg viewBox="0 0 120 120" aria-hidden="true" data-astro-cid-kadgu6xf><g fill="none" stroke="currentColor" stroke-width="1.5" data-astro-cid-kadgu6xf><path d="M24 104V28h42v76M66 104V54h30v50M12 104h96" data-astro-cid-kadgu6xf></path><path d="M34 40h8M50 40h8M34 56h8M50 56h8M34 72h8M50 72h8M34 88h8M50 88h8M76 66h8M76 82h8" data-astro-cid-kadgu6xf></path></g></svg>`}${id === "chile" && renderTemplate`<svg viewBox="0 0 120 120" aria-hidden="true" data-astro-cid-kadgu6xf><g fill="none" stroke="currentColor" stroke-width="1.5" data-astro-cid-kadgu6xf><circle cx="60" cy="60" r="44" data-astro-cid-kadgu6xf></circle><ellipse cx="60" cy="60" rx="20" ry="44" data-astro-cid-kadgu6xf></ellipse><path d="M16 60h88M22 38h76M22 82h76" data-astro-cid-kadgu6xf></path></g></svg>`}`;
}, "/src/components/Iconos.astro", void 0);
// cosapi-web/src/components/Lineas.astro
var $$Lineas = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${maybeRenderHead($$result)}<section class="lineas" id="lineas" aria-labelledby="t-lineas" data-astro-cid-oc4dbfi6><div class="cab" data-astro-cid-oc4dbfi6><h2 id="t-lineas" data-lineas data-astro-cid-oc4dbfi6>${lineas.titulo}</h2><p data-entrada data-astro-cid-oc4dbfi6>${lineas.texto}</p></div><div class="pista" data-carrusel tabindex="0" role="group" aria-label="Líneas de negocio" data-astro-cid-oc4dbfi6>${lineas.items.map((l) => renderTemplate`<article class="tarjeta" data-astro-cid-oc4dbfi6><h3 data-astro-cid-oc4dbfi6>${l.nombre}</h3><div class="icono" data-astro-cid-oc4dbfi6>${renderComponent($$result, "Iconos", $$Iconos, {
		"id": l.id,
		"data-astro-cid-oc4dbfi6": true
	})}</div><p data-astro-cid-oc4dbfi6>${l.texto}</p><a${addAttribute(l.href, "href")} class="btn btn--texto mas" data-astro-cid-oc4dbfi6>Ver más${renderComponent($$result, "Flecha", $$Flecha, { "data-astro-cid-oc4dbfi6": true })}<span class="sr" data-astro-cid-oc4dbfi6> sobre ${l.nombre}</span></a></article>`)}</div><div class="flechas" data-astro-cid-oc4dbfi6><button type="button" data-prev aria-label="Anterior" data-astro-cid-oc4dbfi6><svg viewBox="0 0 22 22" aria-hidden="true" data-astro-cid-oc4dbfi6><path d="M17 11H5M10 6l-5 5 5 5" fill="none" stroke="currentColor" stroke-width="1.4" data-astro-cid-oc4dbfi6></path></svg></button><button type="button" data-next aria-label="Siguiente" data-astro-cid-oc4dbfi6><svg viewBox="0 0 22 22" aria-hidden="true" data-astro-cid-oc4dbfi6><path d="M5 11h12M12 6l5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.4" data-astro-cid-oc4dbfi6></path></svg></button></div></section>`;
}, "/src/components/Lineas.astro", void 0);
// cosapi-web/src/assets/img/obra-aeropuerto.webp
var obra_aeropuerto_exports = /* @__PURE__ */ __exportAll({ default: () => obra_aeropuerto_default });
var obra_aeropuerto_default = createImageAsset({
	"src": "/prospeccion-web-mapeo/cosapi/_astro/obra-aeropuerto.i374AiA4.webp",
	"width": 1400,
	"height": 1050,
	"format": "webp"
}, "/home/ubuntu/orca/workspaces/prospeccion-web/Prospeccion-Mapeo/cosapi-web/src/assets/img/obra-aeropuerto.webp", true);
// cosapi-web/src/assets/img/obra-antamina.webp
var obra_antamina_exports = /* @__PURE__ */ __exportAll({ default: () => obra_antamina_default });
var obra_antamina_default = createImageAsset({
	"src": "/prospeccion-web-mapeo/cosapi/_astro/obra-antamina.DQe7SVQ5.webp",
	"width": 1400,
	"height": 1050,
	"format": "webp"
}, "/home/ubuntu/orca/workspaces/prospeccion-web/Prospeccion-Mapeo/cosapi-web/src/assets/img/obra-antamina.webp", true);
// cosapi-web/src/assets/img/obra-interbank.webp
var obra_interbank_exports = /* @__PURE__ */ __exportAll({ default: () => obra_interbank_default });
var obra_interbank_default = createImageAsset({
	"src": "/prospeccion-web-mapeo/cosapi/_astro/obra-interbank.9DIiNLSr.webp",
	"width": 1400,
	"height": 1050,
	"format": "webp"
}, "/home/ubuntu/orca/workspaces/prospeccion-web/Prospeccion-Mapeo/cosapi-web/src/assets/img/obra-interbank.webp", true);
// cosapi-web/src/assets/img/obra-jockey.webp
var obra_jockey_exports = /* @__PURE__ */ __exportAll({ default: () => obra_jockey_default });
var obra_jockey_default = createImageAsset({
	"src": "/prospeccion-web-mapeo/cosapi/_astro/obra-jockey.CMK7tyEe.webp",
	"width": 1400,
	"height": 1050,
	"format": "webp"
}, "/home/ubuntu/orca/workspaces/prospeccion-web/Prospeccion-Mapeo/cosapi-web/src/assets/img/obra-jockey.webp", true);
// cosapi-web/src/assets/img/obra-majes.webp
var obra_majes_exports = /* @__PURE__ */ __exportAll({ default: () => obra_majes_default });
var obra_majes_default = createImageAsset({
	"src": "/prospeccion-web-mapeo/cosapi/_astro/obra-majes.BozWT5Uf.webp",
	"width": 1400,
	"height": 1050,
	"format": "webp"
}, "/home/ubuntu/orca/workspaces/prospeccion-web/Prospeccion-Mapeo/cosapi-web/src/assets/img/obra-majes.webp", true);
// cosapi-web/src/assets/img/obra-quebrada-blanca.webp
var obra_quebrada_blanca_exports = /* @__PURE__ */ __exportAll({ default: () => obra_quebrada_blanca_default });
var obra_quebrada_blanca_default = createImageAsset({
	"src": "/prospeccion-web-mapeo/cosapi/_astro/obra-quebrada-blanca.aihU7l2y.webp",
	"width": 1400,
	"height": 1050,
	"format": "webp"
}, "/home/ubuntu/orca/workspaces/prospeccion-web/Prospeccion-Mapeo/cosapi-web/src/assets/img/obra-quebrada-blanca.webp", true);
// cosapi-web/src/assets/img/proyecto-hospital.webp
var proyecto_hospital_exports = /* @__PURE__ */ __exportAll({ default: () => proyecto_hospital_default });
var proyecto_hospital_default = createImageAsset({
	"src": "/prospeccion-web-mapeo/cosapi/_astro/proyecto-hospital.Bbn-AsAw.webp",
	"width": 2880,
	"height": 1520,
	"format": "webp"
}, "/home/ubuntu/orca/workspaces/prospeccion-web/Prospeccion-Mapeo/cosapi-web/src/assets/img/proyecto-hospital.webp", true);
// cosapi-web/src/assets/img/proyecto-metro.webp
var proyecto_metro_exports = /* @__PURE__ */ __exportAll({ default: () => proyecto_metro_default });
var proyecto_metro_default = createImageAsset({
	"src": "/prospeccion-web-mapeo/cosapi/_astro/proyecto-metro.Cgn4ha1H.webp",
	"width": 1600,
	"height": 1600,
	"format": "webp"
}, "/home/ubuntu/orca/workspaces/prospeccion-web/Prospeccion-Mapeo/cosapi-web/src/assets/img/proyecto-metro.webp", true);
// cosapi-web/src/components/Obras.astro
var $$Obras = createComponent(($$result, $$props, $$slots) => {
	const fotos = /* #__PURE__ */ Object.assign({
		"../assets/img/hero-aeropuerto.webp": hero_aeropuerto_exports,
		"../assets/img/hero-carretera.webp": hero_carretera_exports,
		"../assets/img/hero-mina-movil.webp": hero_mina_movil_exports,
		"../assets/img/hero-mina.webp": hero_mina_exports,
		"../assets/img/hero-vivienda.webp": hero_vivienda_exports,
		"../assets/img/obra-aeropuerto.webp": obra_aeropuerto_exports,
		"../assets/img/obra-antamina.webp": obra_antamina_exports,
		"../assets/img/obra-interbank.webp": obra_interbank_exports,
		"../assets/img/obra-jockey.webp": obra_jockey_exports,
		"../assets/img/obra-majes.webp": obra_majes_exports,
		"../assets/img/obra-quebrada-blanca.webp": obra_quebrada_blanca_exports,
		"../assets/img/proyecto-hospital.webp": proyecto_hospital_exports,
		"../assets/img/proyecto-metro.webp": proyecto_metro_exports
	});
	const foto = (id) => fotos[`../assets/img/${id}.webp`]?.default;
	return renderTemplate`${maybeRenderHead($$result)}<section class="obras" id="obras" aria-labelledby="t-obras" data-astro-cid-4xcgjbgx><div class="cab" data-astro-cid-4xcgjbgx><h2 id="t-obras" data-lineas class="centrado" data-astro-cid-4xcgjbgx>${obras.titulo}</h2><p data-entrada data-astro-cid-4xcgjbgx>${obras.texto}</p></div><div class="cinta" aria-hidden="true" data-astro-cid-4xcgjbgx>${[0, 1].map(() => renderTemplate`<ul class="fila" data-astro-cid-4xcgjbgx>${obras.items.map((o) => {
		const f = foto(o.img);
		return renderTemplate`<li data-astro-cid-4xcgjbgx>${f ? renderTemplate`${renderComponent($$result, "Image", $$Image, {
			"src": f,
			"alt": "",
			"widths": [480, 720],
			"sizes": "320px",
			"quality": 72,
			"loading": "lazy",
			"data-astro-cid-4xcgjbgx": true
		})}` : renderTemplate`<span class="vacio" data-astro-cid-4xcgjbgx></span>`}<span class="etq" data-astro-cid-4xcgjbgx><small class="mono" data-astro-cid-4xcgjbgx>${o.t}</small><b data-astro-cid-4xcgjbgx>${o.n}</b></span></li>`;
	})}</ul>`)}</div><ul class="sr-lista" data-astro-cid-4xcgjbgx>${obras.items.map((o) => renderTemplate`<li data-astro-cid-4xcgjbgx>${o.n}</li>`)}</ul></section>`;
}, "/src/components/Obras.astro", void 0);
// cosapi-web/src/components/Proyectos.astro
var $$Proyectos = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${maybeRenderHead($$result)}<section class="proy" aria-labelledby="t-proy" data-astro-cid-husxckki><div class="intro" data-astro-cid-husxckki><h2 id="t-proy" data-lineas data-astro-cid-husxckki>${proyectos.intro}</h2><p data-entrada data-astro-cid-husxckki>${proyectos.introTexto}</p></div><div class="destacado" data-astro-cid-husxckki><div class="medio" data-astro-cid-husxckki>${renderComponent($$result, "Image", $$Image, {
		"src": proyecto_hospital_default,
		"alt": "Obra de un hospital de varios pisos en construcción, con grúas torre, al atardecer en el desierto costero",
		"widths": [
			1e3,
			1600,
			2400
		],
		"sizes": "(max-width: 820px) 100vw, 75vw",
		"quality": 78,
		"loading": "lazy",
		"data-astro-cid-husxckki": true
	})}<h3 data-astro-cid-husxckki>${proyectos.destacado.titulo}</h3><span class="mono pie" data-astro-cid-husxckki>${proyectos.destacado.etiqueta}: ${proyectos.destacado.titulo} · imagen ilustrativa</span></div><aside class="panel" data-astro-cid-husxckki><span class="mono" data-astro-cid-husxckki>${proyectos.destacado.clave}</span>${renderComponent($$result, "Boton", $$Boton, {
		"href": proyectos.destacado.href,
		"variante": "blanco",
		"data-astro-cid-husxckki": true
	}, { "default": ($$result) => renderTemplate`Ver proyecto` })}<ul data-astro-cid-husxckki>${proyectos.destacado.lista.map((i) => renderTemplate`<li data-astro-cid-husxckki>${i}</li>`)}</ul></aside></div><div class="fila" data-astro-cid-husxckki><a class="todos"${addAttribute(proyectos.todos, "href")} data-astro-cid-husxckki><span data-astro-cid-husxckki>Ver todas las obras</span><span class="btn golpe oscuro-sobre" data-astro-cid-husxckki>Ver más<span class="btn__i" aria-hidden="true" data-astro-cid-husxckki><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" data-astro-cid-husxckki><path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" data-astro-cid-husxckki></path></svg><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" data-astro-cid-husxckki><path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" data-astro-cid-husxckki></path></svg></span></span></a><div class="otro" data-astro-cid-husxckki><div class="mini" data-astro-cid-husxckki>${renderComponent($$result, "Image", $$Image, {
		"src": proyecto_metro_default,
		"alt": "Excavación profunda de una estación de metro entre edificios de una avenida",
		"widths": [360, 720],
		"sizes": "180px",
		"quality": 75,
		"loading": "lazy",
		"data-astro-cid-husxckki": true
	})}</div><div class="otro__t" data-astro-cid-husxckki><h3 data-astro-cid-husxckki>${proyectos.segundo.titulo}</h3><p data-astro-cid-husxckki>${proyectos.segundo.texto}</p>${renderComponent($$result, "Boton", $$Boton, {
		"href": proyectos.segundo.href,
		"variante": "texto",
		"data-astro-cid-husxckki": true
	}, { "default": ($$result) => renderTemplate`Ver proyecto` })}<span class="mono etq" data-astro-cid-husxckki>Proyecto: ${proyectos.segundo.titulo}</span></div></div></div></section>`;
}, "/src/components/Proyectos.astro", void 0);
// cosapi-web/src/components/Unidades.astro
var $$Unidades = createComponent(($$result, $$props, $$slots) => {
	const ico = {
		Edificaciones: "<path d=\"M8 35V9h16v26M24 35V17h8v18M5 35h30M12 14h4M12 20h4M12 26h4M28 23h0\"/>",
		Infraestructura: "<path d=\"M3 31h34M7 31V18M33 31V18M7 18c4-9 22-9 26 0M13 31V15M20 31V13M27 31V15\"/>",
		"Plantas industriales": "<path d=\"M5 35V19l9 6v-6l9 6v-6l9 6V9h4v26H5ZM28 9v-4\"/>",
		"Ingeniería": "<circle cx=\"20\" cy=\"20\" r=\"6\"/><path d=\"M20 5v5M20 30v5M5 20h5M30 20h5M9.4 9.4l3.5 3.5M27.1 27.1l3.5 3.5M9.4 30.6l3.5-3.5M27.1 12.9l3.5-3.5\"/>",
		Internacional: "<circle cx=\"20\" cy=\"20\" r=\"14\"/><ellipse cx=\"20\" cy=\"20\" rx=\"6\" ry=\"14\"/><path d=\"M6 20h28M8 12h24M8 28h24\"/>"
	};
	return renderTemplate`${maybeRenderHead($$result)}<section class="uni" id="unidades" aria-labelledby="t-uni" data-astro-cid-32ff65ea><div class="cab" data-astro-cid-32ff65ea><h2 id="t-uni" data-lineas data-astro-cid-32ff65ea>${unidades.titulo}</h2><p data-entrada data-astro-cid-32ff65ea>${unidades.texto}</p></div><ul class="lista" data-astro-cid-32ff65ea>${unidades.items.map((i) => renderTemplate`<li data-astro-cid-32ff65ea><a class="fila"${addAttribute(unidades.href, "href")} data-astro-cid-32ff65ea><span class="ico" aria-hidden="true" data-astro-cid-32ff65ea><svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" data-astro-cid-32ff65ea>${unescapeHTML(ico[i.nombre])}</svg></span><h3 data-astro-cid-32ff65ea>${i.nombre}</h3><p data-astro-cid-32ff65ea>${i.texto}</p><span class="btn btn--texto golpe" data-astro-cid-32ff65ea>Ver más${renderComponent($$result, "Flecha", $$Flecha, { "data-astro-cid-32ff65ea": true })}<span class="sr" data-astro-cid-32ff65ea> sobre ${i.nombre}</span></span></a></li>`)}</ul></section>`;
}, "/src/components/Unidades.astro", void 0);
// cosapi-web/src/components/Certificaciones.astro
var $$Certificaciones = createComponent(($$result, $$props, $$slots) => {
	const dib = {
		calidad: "<circle cx=\"60\" cy=\"48\" r=\"30\"/><circle cx=\"60\" cy=\"48\" r=\"22\"/><path d=\"M48 48l8 9 17-18M44 74l-8 30 24-12 24 12-8-30\"/>",
		ambiente: "<circle cx=\"60\" cy=\"60\" r=\"42\"/><path d=\"M60 92V52M60 74c-18 0-24-14-24-24 18 0 24 10 24 24ZM60 64c14 0 20-10 20-20-14 0-20 8-20 20Z\"/><path d=\"M30 96c18-8 42-8 60 0\"/>",
		seguridad: "<path d=\"M22 74a38 38 0 0 1 76 0M12 74h96v14H12zM60 36v38M44 42v32M76 42v32\"/><path d=\"M46 100h28\"/>",
		antisoborno: "<path d=\"M60 18v82M34 100h52M32 32h56\"/><path d=\"M32 32 16 68h32zM88 32 72 68h32z\"/><path d=\"M16 68a16 10 0 0 0 32 0M72 68a16 10 0 0 0 32 0\"/><circle cx=\"60\" cy=\"22\" r=\"4\"/>"
	};
	return renderTemplate`${maybeRenderHead($$result)}<section class="cert" aria-labelledby="t-cert" data-astro-cid-vevv2dxf><h2 id="t-cert" data-lineas class="centrado" data-astro-cid-vevv2dxf>${certificaciones.titulo}</h2><p data-entrada data-astro-cid-vevv2dxf>${certificaciones.texto}</p><ul class="rej" data-astro-cid-vevv2dxf>${certificaciones.items.map((i) => renderTemplate`<li data-astro-cid-vevv2dxf><svg viewBox="0 0 120 120" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" data-astro-cid-vevv2dxf>${unescapeHTML(dib[i.id])}</svg><span class="mono" data-astro-cid-vevv2dxf>${i.c}</span><b data-astro-cid-vevv2dxf>${i.n}</b></li>`)}</ul></section>`;
}, "/src/components/Certificaciones.astro", void 0);
// cosapi-web/src/components/Empleo.astro
var $$Empleo = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${maybeRenderHead($$result)}<section class="empleo" id="empleo" aria-labelledby="t-emp" data-astro-cid-bndkuk33><span class="mono" data-lineas style="--banda:var(--color-acento)" data-astro-cid-bndkuk33>Empleo</span><h2 id="t-emp" data-lineas class="centrado" data-astro-cid-bndkuk33>${empleo.titulo}</h2><p data-entrada data-astro-cid-bndkuk33>${empleo.texto}</p>${renderComponent($$result, "Boton", $$Boton, {
		"href": empleo.href,
		"grande": true,
		"data-astro-cid-bndkuk33": true
	}, { "default": ($$result) => renderTemplate`${empleo.boton}` })}</section>`;
}, "/src/components/Empleo.astro", void 0);
// cosapi-web/src/components/Novedades.astro
var $$Novedades = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${maybeRenderHead($$result)}<section class="nov" id="novedades" aria-labelledby="t-nov" data-astro-cid-7dwjij52><h2 id="t-nov" class="sr" data-astro-cid-7dwjij52>Novedades</h2>${noticias.items.map((i, k) => renderTemplate`<article${addAttribute([k === 0 ? "grande" : "chica"], "class:list")} data-astro-cid-7dwjij52><span class="etq mono" data-astro-cid-7dwjij52>${i.etiqueta ?? "Novedades"} · ${i.fecha}</span><h3 data-astro-cid-7dwjij52>${i.titulo}</h3><p class="sr" data-astro-cid-7dwjij52>${i.texto}</p>${renderComponent($$result, "Boton", $$Boton, {
		"href": i.href,
		"variante": "texto",
		"data-astro-cid-7dwjij52": true
	}, { "default": ($$result) => renderTemplate`Leer más` })}</article>`)}<article class="acento sobre-acento" data-astro-cid-7dwjij52><span class="mono" data-astro-cid-7dwjij52>Publicaciones</span><h3 data-astro-cid-7dwjij52>${noticias.ultimas.titulo}</h3><p data-astro-cid-7dwjij52>${noticias.ultimas.texto}</p><div class="links" data-astro-cid-7dwjij52>${noticias.ultimas.links.map((l) => renderTemplate`${renderComponent($$result, "Boton", $$Boton, {
		"href": l.href,
		"variante": "blanco",
		"data-astro-cid-7dwjij52": true
	}, { "default": ($$result) => renderTemplate`${l.t}` })}`)}</div></article></section>`;
}, "/src/components/Novedades.astro", void 0);
// cosapi-web/src/components/Contacto.astro
var $$Contacto = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${maybeRenderHead($$result)}<section class="contacto" id="contacto" aria-labelledby="t-con" data-astro-cid-7b4tjujo><div class="izq" data-astro-cid-7b4tjujo><span class="mono" data-astro-cid-7b4tjujo><span aria-hidden="true" data-astro-cid-7b4tjujo>// </span>Contacto</span><h2 id="t-con" data-lineas style="--banda:#fff" data-astro-cid-7b4tjujo>${contacto.titulo}</h2><svg class="logo" viewBox="0 0 400 400" aria-hidden="true" data-astro-cid-7b4tjujo><circle cx="200" cy="200" r="178" fill="none" stroke="#04212e" stroke-opacity=".14" stroke-width="38" data-astro-cid-7b4tjujo></circle><circle cx="200" cy="200" r="78" fill="#04212e" fill-opacity=".14" data-astro-cid-7b4tjujo></circle></svg></div><form class="der"${addAttribute(`mailto:${marca.correo}`, "action")} method="post" enctype="text/plain" data-astro-cid-7b4tjujo><p data-astro-cid-7b4tjujo>${contacto.texto}</p><input name="nombre" placeholder="Nombre" aria-label="Nombre" autocomplete="name" required data-astro-cid-7b4tjujo><input name="empresa" placeholder="Empresa" aria-label="Empresa" autocomplete="organization" data-astro-cid-7b4tjujo><input name="correo" type="email" placeholder="Correo electrónico" aria-label="Correo electrónico" autocomplete="email" required data-astro-cid-7b4tjujo><input name="telefono" type="tel" placeholder="Teléfono" aria-label="Teléfono" autocomplete="tel" data-astro-cid-7b4tjujo><textarea name="mensaje" placeholder="Tu mensaje" aria-label="Tu mensaje" required data-astro-cid-7b4tjujo></textarea><button type="submit" class="btn enviar golpe" data-astro-cid-7b4tjujo>Enviar${renderComponent($$result, "Flecha", $$Flecha, { "data-astro-cid-7b4tjujo": true })}</button><small data-astro-cid-7b4tjujo>Formulario de demostración: abre tu correo con el mensaje dirigido a ${marca.correo}.</small></form></section>`;
}, "/src/components/Contacto.astro", void 0);
// cosapi-web/src/components/Pie.astro
var $$Pie = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${maybeRenderHead($$result)}<footer class="pie" data-astro-cid-kb2vq6wp><div class="cab" data-astro-cid-kb2vq6wp><div data-astro-cid-kb2vq6wp><p class="titulo" data-lineas data-astro-cid-kb2vq6wp>Ingeniería y construcción peruana.</p><p class="copy" data-astro-cid-kb2vq6wp>© 2026 Propuesta de rediseño de demostración.</p></div><a class="marca" href="#top"${addAttribute(`${marca.nombre}, inicio`, "aria-label")} data-astro-cid-kb2vq6wp><span class="anillo" aria-hidden="true" data-astro-cid-kb2vq6wp></span><strong data-astro-cid-kb2vq6wp>${marca.nombre}</strong></a></div><div class="base" data-astro-cid-kb2vq6wp><p class="credito" data-astro-cid-kb2vq6wp>Propuesta de rediseño · no oficial</p><p class="legal" data-astro-cid-kb2vq6wp>No es el sitio oficial de Cosapi, que es marca de sus titulares. Textos tomados de su sitio público. Las imágenes son ilustrativas, generadas con IA, y no corresponden a obras reales de Cosapi. <a${addAttribute(marca.oficial, "href")} data-astro-cid-kb2vq6wp>Ir al sitio oficial</a></p><nav class="cols" aria-label="Mapa del sitio" data-astro-cid-kb2vq6wp>${pie.map((c) => renderTemplate`<div class="col" data-astro-cid-kb2vq6wp><h2 data-astro-cid-kb2vq6wp>${c.titulo}</h2><ul data-astro-cid-kb2vq6wp>${c.links.map(([t, h]) => renderTemplate`<li data-astro-cid-kb2vq6wp><a${addAttribute(h, "href")} data-astro-cid-kb2vq6wp>${t}</a></li>`)}</ul></div>`)}</nav></div></footer>`;
}, "/src/components/Pie.astro", void 0);
// cosapi-web/src/pages/index.astro
var pages_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Index,
	file: () => $$file,
	url: () => $$url
});
var $$Index = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><script>if(!matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.classList.add("anim")<\/script><title>Cosapi · Propuesta de rediseño</title><link rel="icon"${addAttribute(`/prospeccion-web-mapeo/cosapi/favicon.svg`, "href")} type="image/svg+xml"><meta property="og:type" content="website"><meta property="og:title" content="Cosapi · Propuesta de rediseño"><meta property="og:description" content="Ingeniería y construcción peruana. Propuesta de rediseño de demostración."><meta property="og:image"${addAttribute(`https://iamacalupuenzo-ui.github.io/prospeccion-web-mapeo/cosapi/og-cosapi.jpg`, "content")}><meta name="twitter:card" content="summary_large_image"><meta name="description" content="Propuesta de rediseño del sitio de Cosapi. Demostración no oficial.">${renderHead($$result)}</head><body><a class="skip" href="#principal">Saltar al contenido</a>${renderComponent($$result, "Nav", $$Nav, {})}<main id="principal">${renderComponent($$result, "Portada", $$Portada, {})}${renderComponent($$result, "Cifras", $$Cifras, {})}${renderComponent($$result, "Lineas", $$Lineas, {})}${renderComponent($$result, "Obras", $$Obras, {})}${renderComponent($$result, "Proyectos", $$Proyectos, {})}${renderComponent($$result, "Unidades", $$Unidades, {})}${renderComponent($$result, "Certificaciones", $$Certificaciones, {})}${renderComponent($$result, "Empleo", $$Empleo, {})}${renderComponent($$result, "Novedades", $$Novedades, {})}${renderComponent($$result, "Contacto", $$Contacto, {})}</main>${renderComponent($$result, "Pie", $$Pie, {})}${renderScript($$result, "/src/pages/index.astro?astro&type=script&index=0&lang.ts")}</body></html>`;
}, "/src/pages/index.astro", void 0);
var $$file = "/home/ubuntu/orca/workspaces/prospeccion-web/Prospeccion-Mapeo/cosapi-web/src/pages/index.astro";
var $$url = "/prospeccion-web-mapeo/cosapi";
// \0virtual:astro:page:src/pages/index@_@astro
var index___astro_exports = /* @__PURE__ */ __exportAll({ page: () => page });
var page = () => pages_exports;
export { resolveDefaultOutputFormat as a, detector as i, baseService as n, page, parseQuality as r, index___astro_exports as t };
